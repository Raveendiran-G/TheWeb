import crypto from 'crypto';

interface VercelReq {
  method?: string;
  body?: Record<string, unknown> | string;
}

interface VercelRes {
  status: (code: number) => VercelRes;
  json: (body: unknown) => void;
}

function sanitizeString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default async function handler(req: VercelReq, res: VercelRes) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body: Record<string, unknown> = {};
  if (typeof req.body === 'string') {
    try {
      body = JSON.parse(req.body) as Record<string, unknown>;
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }
  } else if (req.body && typeof req.body === 'object') {
    body = req.body;
  }

  const name = sanitizeString(body.name, 120);
  const email = sanitizeString(body.email, 160);
  const phone = sanitizeString(body.phone, 40);
  const notes = sanitizeString(body.notes, 1500);
  const estimateSummary =
    body.estimateSummary && typeof body.estimateSummary === 'object' ? body.estimateSummary : {};

  if (!name || name.length < 2) {
    return res.status(400).json({ error: 'Please enter your name to request the quotation.' });
  }
  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const referenceId = `EST-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  const entry = {
    referenceId,
    type: 'estimate',
    receivedAt,
    payload: {
      name,
      email,
      phone,
      notes,
      estimateSummary,
    },
  };

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (webhookUrl) {
    try {
      const parsed = new URL(webhookUrl);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
        const forwardRes = await fetch(parsed.toString(), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry),
          signal: AbortSignal.timeout(6000),
        });
        if (forwardRes.ok) {
          return res.status(201).json({
            ok: true,
            referenceId,
            receivedAt,
            deliveryMode: 'webhook-forwarded',
          });
        }
      }
    } catch {
      return res.status(502).json({
        error: 'Configured quotation webhook could not be reached. Please send your estimate via WhatsApp or Email.',
      });
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  if (resendKey && toEmail) {
    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'TheWeb Estimates <onboarding@resend.dev>';
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[TheWeb Estimate ${referenceId}] ${name}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Phone: ${phone || 'N/A'}`,
            `Notes: ${notes || 'N/A'}`,
            '',
            JSON.stringify(estimateSummary, null, 2),
          ].join('\n'),
        }),
        signal: AbortSignal.timeout(6000),
      });
      if (emailRes.ok) {
        return res.status(201).json({
          ok: true,
          referenceId,
          receivedAt,
          deliveryMode: 'email-dispatched',
        });
      }
    } catch {
      return res.status(502).json({
        error: 'Configured email service failed to deliver. Please send your estimate via WhatsApp or Email.',
      });
    }
  }

  return res.status(503).json({
    configurationRequired: true,
    error:
      'No external delivery service (ENQUIRY_WEBHOOK_URL or RESEND_API_KEY) is configured on this deployment yet. Please contact us directly via WhatsApp or Email with your estimate details.',
  });
}
