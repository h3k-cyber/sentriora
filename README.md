# Sentriora Pre-Launch Website

Sentriora is an AI-powered website security assessment and certification platform.

## Pre-Launch Phase
This repository contains the pre-launch marketing website for Sentriora. It is designed to validate customer demand for the full platform before development.

## Technology Stack
- Semantic HTML5
- Vanilla CSS
- Vanilla JavaScript
- Netlify Forms

## Repository Structure
- `public/`: Website source files
- `docs/`: Product and launch documentation

## Local Preview
You can preview the website locally using Python:
`python -m http.server 8000 --directory public`

*Note: Netlify Forms are not functional in local preview.*

## Deployment Instructions
1. Import this repository into Netlify.
2. Ensure the base directory is empty.
3. Ensure the publish directory is set to `public`.
4. Netlify will automatically detect and configure the `early-access` form.

## Security
- No secrets committed.
- Security headers configured in `public/_headers`.
- Built for static hosting.
