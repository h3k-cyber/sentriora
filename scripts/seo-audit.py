#!/usr/bin/env python3
"""
SEO Audit Script for Sentriora Website
Checks local HTML files for common SEO issues.
"""

import os
import re
import sys
from pathlib import Path
from urllib.parse import urljoin, urlparse
from bs4 import BeautifulSoup

class SEOAuditor:
    def __init__(self, base_dir="public", base_url="https://sentriora.netlify.app"):
        self.base_dir = Path(base_dir)
        self.base_url = base_url
        self.errors = []
        self.warnings = []
        self.info = []

    def add_error(self, file, message):
        self.errors.append({"file": str(file), "message": message})

    def add_warning(self, file, message):
        self.warnings.append({"file": str(file), "message": message})

    def add_info(self, file, message):
        self.info.append({"file": str(file), "message": message})

    def get_html_files(self):
        """Get all HTML files in the public directory."""
        html_files = []
        for root, dirs, files in os.walk(self.base_dir):
            for file in files:
                if file.endswith('.html'):
                    html_files.append(Path(root) / file)
        return html_files

    def get_url_from_path(self, file_path):
        """Convert file path to URL."""
        rel_path = file_path.relative_to(self.base_dir)
        if rel_path.name == 'index.html':
            rel_path = rel_path.parent
        url_path = str(rel_path).replace('\\', '/')
        if url_path == '.':
            url_path = '/'
        elif not url_path.endswith('/'):
            url_path += '/'
        return urljoin(self.base_url, url_path)

    def check_title(self, soup, file):
        title = soup.find('title')
        if not title or not title.string or not title.string.strip():
            self.add_error(file, "Missing or empty <title> tag")
        else:
            title_text = title.string.strip()
            if len(title_text) > 60:
                self.add_warning(file, f"Title too long ({len(title_text)} chars): {title_text}")
            if len(title_text) < 30:
                self.add_warning(file, f"Title very short ({len(title_text)} chars): {title_text}")

    def check_meta_description(self, soup, file):
        meta_desc = soup.find('meta', attrs={'name': 'description'})
        if not meta_desc or not meta_desc.get('content', '').strip():
            self.add_error(file, "Missing or empty meta description")
        else:
            desc = meta_desc.get('content', '').strip()
            if len(desc) > 160:
                self.add_warning(file, f"Meta description too long ({len(desc)} chars)")
            if len(desc) < 70:
                self.add_warning(file, f"Meta description very short ({len(desc)} chars)")

    def check_h1(self, soup, file):
        h1s = soup.find_all('h1')
        if len(h1s) == 0:
            self.add_error(file, "Missing H1 heading")
        elif len(h1s) > 1:
            self.add_warning(file, f"Multiple H1 headings ({len(h1s)})")
        for h1 in h1s:
            if not h1.get_text(strip=True):
                self.add_error(file, "Empty H1 heading")

    def check_canonical(self, soup, file, expected_url):
        canonical = soup.find('link', rel='canonical')
        if not canonical or not canonical.get('href'):
            self.add_error(file, "Missing canonical tag")
        else:
            href = canonical.get('href').strip()
            if href != expected_url:
                self.add_warning(file, f"Canonical mismatch: expected {expected_url}, got {href}")

    def check_og_tags(self, soup, file):
        og_tags = ['og:title', 'og:description', 'og:url', 'og:type']
        for tag in og_tags:
            meta = soup.find('meta', property=tag)
            if not meta or not meta.get('content', '').strip():
                self.add_warning(file, f"Missing Open Graph tag: {tag}")

    def check_twitter_cards(self, soup, file):
        twitter_tags = ['twitter:card', 'twitter:title', 'twitter:description']
        for tag in twitter_tags:
            meta = soup.find('meta', attrs={'name': tag})
            if not meta or not meta.get('content', '').strip():
                self.add_warning(file, f"Missing Twitter Card tag: {tag}")

    def check_images_alt(self, soup, file):
        images = soup.find_all('img')
        for img in images:
            alt = img.get('alt', '')
            if alt is None:
                self.add_warning(file, f"Image missing alt attribute: {img.get('src', 'unknown')}")
            elif alt == '' and img.get('src', '').endswith('.svg'):
                pass  # SVG icons often decorative
            elif alt == '':
                self.add_warning(file, f"Image has empty alt attribute: {img.get('src', 'unknown')}")

    def check_internal_links(self, soup, file, all_urls):
        links = soup.find_all('a', href=True)
        for link in links:
            href = link['href']
            if href.startswith('#') or href.startswith('mailto:') or href.startswith('tel:'):
                continue
            if href.startswith('http'):
                continue  # External link
            # Normalize internal link
            if not href.startswith('/'):
                href = '/' + href
            if not href.endswith('/') and '.' not in href.split('/')[-1]:
                href += '/'
            if href not in all_urls and href != '/404.html':
                self.add_warning(file, f"Potential broken internal link: {href}")

    def check_structured_data(self, soup, file):
        scripts = soup.find_all('script', type='application/ld+json')
        for script in scripts:
            if script.string:
                try:
                    import json
                    json.loads(script.string)
                except json.JSONDecodeError as e:
                    self.add_error(file, f"Invalid JSON-LD: {e}")

    def check_robots_noindex(self, soup, file):
        robots = soup.find('meta', attrs={'name': 'robots'})
        if robots and 'noindex' in robots.get('content', '').lower():
            self.add_info(file, "Page has noindex directive")

    def audit_file(self, file_path, all_urls):
        expected_url = self.get_url_from_path(file_path)
        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
        except Exception as e:
            self.add_error(file_path, f"Failed to read file: {e}")
            return

        soup = BeautifulSoup(content, 'html.parser')

        self.check_title(soup, file_path)
        self.check_meta_description(soup, file_path)
        self.check_h1(soup, file_path)
        self.check_canonical(soup, file_path, expected_url)
        self.check_og_tags(soup, file_path)
        self.check_twitter_cards(soup, file_path)
        self.check_images_alt(soup, file_path)
        self.check_internal_links(soup, file_path, all_urls)
        self.check_structured_data(soup, file_path)
        self.check_robots_noindex(soup, file_path)

    def check_sitemap(self):
        sitemap_path = self.base_dir / 'sitemap.xml'
        if not sitemap_path.exists():
            self.add_error(sitemap_path, "sitemap.xml not found")
            return

        try:
            with open(sitemap_path, 'r', encoding='utf-8') as f:
                content = f.read()
            soup = BeautifulSoup(content, 'xml')
            urls = soup.find_all('url')
            if not urls:
                self.add_warning(sitemap_path, "Sitemap has no URLs")
            for url in urls:
                loc = url.find('loc')
                if loc and loc.string:
                    url_str = loc.string.strip()
                    if not url_str.startswith(self.base_url):
                        self.add_warning(sitemap_path, f"Sitemap URL doesn't match base URL: {url_str}")
        except Exception as e:
            self.add_error(sitemap_path, f"Invalid sitemap.xml: {e}")

    def check_robots_txt(self):
        robots_path = self.base_dir / 'robots.txt'
        if not robots_path.exists():
            self.add_error(robots_path, "robots.txt not found")
            return

        try:
            with open(robots_path, 'r', encoding='utf-8') as f:
                content = f.read()
            if 'Sitemap:' not in content:
                self.add_warning(robots_path, "robots.txt missing Sitemap directive")
            if 'Disallow: /registered/' not in content:
                self.add_warning(robots_path, "robots.txt should disallow /registered/")
        except Exception as e:
            self.add_error(robots_path, f"Failed to read robots.txt: {e}")

    def run(self):
        print("Starting SEO audit...")
        html_files = self.get_html_files()
        all_urls = set(self.get_url_from_path(f) for f in html_files)
        all_urls.add(self.base_url + '/404.html')

        print(f"Found {len(html_files)} HTML files")
        print(f"Total URLs to check: {len(all_urls)}")

        for file_path in html_files:
            self.audit_file(file_path, all_urls)

        self.check_sitemap()
        self.check_robots_txt()

        print("\n" + "="*60)
        print("SEO AUDIT RESULTS")
        print("="*60)

        if self.errors:
            print(f"\nERRORS ({len(self.errors)}):")
            for e in self.errors:
                print(f"  {e['file']}: {e['message']}")

        if self.warnings:
            print(f"\nWARNINGS ({len(self.warnings)}):")
            for w in self.warnings:
                print(f"  {w['file']}: {w['message']}")

        if self.info:
            print(f"\nINFO ({len(self.info)}):")
            for i in self.info:
                print(f"  {i['file']}: {i['message']}")

        if not self.errors and not self.warnings:
            print("\nAll checks passed!")

        return len(self.errors) == 0

if __name__ == "__main__":
    auditor = SEOAuditor()
    success = auditor.run()
    sys.exit(0 if success else 1)