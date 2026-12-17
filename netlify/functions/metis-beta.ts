import type { Handler, HandlerEvent, HandlerContext } from "@netlify/functions";
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;
const supabase = createClient(supabaseUrl, supabaseServiceKey);

interface BetaRequest {
  email: string;
  full_name: string;
  organization?: string;
  role: string;
  reason: string;
  consent: boolean;
}

const handler: Handler = async (event: HandlerEvent, _context: HandlerContext) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ error: 'Method not allowed' }) };
  }

  try {
    const data: BetaRequest = JSON.parse(event.body || '{}');

    // Validate required fields
    if (!data.email || !data.full_name || !data.role || !data.reason || !data.consent) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Missing required fields' })
      };
    }

    // Basic email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Invalid email format' }) };
    }

    // Insert into beta_requests
    const { data: request, error } = await supabase
      .from('beta_requests')
      .insert({
        email: data.email.toLowerCase(),
        full_name: data.full_name.trim(),
        organization: data.organization?.trim() || null,
        role: data.role,
        reason: data.reason.trim(),
        consent: data.consent,
        status: 'pending'
      })
      .select()
      .single();

    if (error) {
      console.error('Supabase error:', error);
      // Check for duplicate email
      if (error.code === '23505') {
        return { statusCode: 409, body: JSON.stringify({ error: 'Request already exists for this email' }) };
      }
      return { statusCode: 500, body: JSON.stringify({ error: 'Failed to submit request' }) };
    }

    // Log audit event
    await supabase.from('audit_logs').insert({
      user_id: null,
      action: 'beta_request_submitted',
      resource_type: 'beta_request',
      resource_id: request.id,
      metadata: { email: data.email, role: data.role }
    });

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: 'Beta request submitted successfully. Our team will review and contact you.',
        requestId: request.id
      })
    };
  } catch (err) {
    console.error('Handler error:', err);
    return { statusCode: 500, body: JSON.stringify({ error: 'Internal server error' }) };
  }
};

export { handler };