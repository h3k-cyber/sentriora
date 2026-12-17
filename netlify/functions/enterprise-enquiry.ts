import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface EnterpriseRequest {
  email: string;
  full_name: string;
  business_name: string;
  website_url: string;
  business_type: string;
  service_interest: string;
  requirements?: string;
  consent: boolean;
}

const handler: Handler = async (event: HandlerEvent, _context: HandlerContext) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const data: EnterpriseRequest = JSON.parse(event.body || '{}');

    // Validate required fields
    if (!data.email || !data.full_name || !data.business_name || !data.website_url ||
        !data.business_type || !data.service_interest || !data.consent) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' })
      };
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid email format' }) };
    }

    // URL validation
    try {
      new URL(data.website_url);
    } catch {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid website URL' }) };
    }

    // Insert into enterprise_requests
    const { data: request, error } = await supabase
      .from('enterprise_requests')
      .insert({
        email: data.email.toLowerCase(),
        full_name: data.full_name.trim(),
        business_name: data.business_name.trim(),
        website_url: data.website_url.trim(),
        business_type: data.business_type,
        service_interest: data.service_interest,
        requirements: data.requirements?.trim() || null,
        consent: data.consent,
        status: 'new'
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      return { statusCode: 500, body: JSON.stringify({ error: 'Failed to submit enquiry' }) };
    }

    // Log audit event
    await supabase.from('audit_logs').insert({
      user_id: null,
      action: 'enterprise_enquiry_submitted',
      resource_type: 'enterprise_request',
      resource_id: request.id,
      metadata: { email: data.email, business: data.business_name, service: data.service_interest }
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Enterprise enquiry submitted successfully. Our team will contact you to discuss scope and requirements.',
        requestId: request.id
      })
    };
  } catch (err) {
    console.error('Handler error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) };
  }
};

export { handler };