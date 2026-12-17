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

function isSafeHttpUrl(rawUrl: string): boolean {
  if (!rawUrl) return true;
  try {
    const parsed = new URL(rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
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

  const fullName = sanitizeString(body.fullName, 120);
  const businessName = sanitizeString(body.businessName, 160);
  const email = sanitizeString(body.email, 160);
  const phone = sanitizeString(body.phone, 40);
  const existingWebsite = sanitizeString(body.existingWebsite, 300);
  const businessCategory = sanitizeString(body.businessCategory, 100);
  const budgetRange = sanitizeString(body.budgetRange, 100);
  const timeline = sanitizeString(body.timeline, 100);
  const description = sanitizeString(body.description, 2500);
  const referenceLinks = sanitizeString(body.referenceLinks, 600);
  const services = Array.isArray(body.services)
    ? body.services.filter((s: unknown): s is string => typeof s === 'string').slice(0, 12)
    : [];

  if (!fullName || fullName.length < 2) {
    return res.status(400).json({ error: 'Please provide your full name.' });
  }
  if (!email || !isValidEmail(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' });
  }
  if (!phone || phone.length < 6) {
    return res.status(400).json({ error: 'Please provide a valid phone or WhatsApp number.' });
  }
  if (existingWebsite && !isSafeHttpUrl(existingWebsite)) {
    return res.status(400).json({ error: 'Existing website URL must be a valid web address.' });
  }
  if (!description || description.length < 10) {
    return res.status(400).json({ error: 'Please include a short description of your project (at least 10 characters).' });
  }

  const referenceId = `TW-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
  const receivedAt = new Date().toISOString();
  const entry = {
    referenceId,
    type: 'contact',
    receivedAt,
    payload: {
      fullName,
      businessName,
      email,
      phone,
      existingWebsite,
      businessCategory,
      services,
      budgetRange,
      timeline,
      description,
      referenceLinks,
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
        error: 'Configured enquiry webhook could not be reached. Please reach us directly via WhatsApp or Email.',
      });
    }
  }

  const resendKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  if (resendKey && toEmail) {
    try {
      const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'TheWeb Enquiries <onboarding@resend.dev>';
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
          subject: `[TheWeb Enquiry ${referenceId}] ${fullName} — ${businessCategory || 'New Project'}`,
          text: [
            `Reference: ${referenceId}`,
            `Name: ${fullName}`,
            `Business: ${businessName || 'N/A'}`,
            `Email: ${email}`,
            `Phone: ${phone}`,
            `Existing Website: ${existingWebsite || 'N/A'}`,
            `Category: ${businessCategory}`,
            `Services: ${services.join(', ') || 'N/A'}`,
            `Budget: ${budgetRange}`,
            `Timeline: ${timeline}`,
            `Reference Links: ${referenceLinks || 'N/A'}`,
            '',
            description,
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
        error: 'Configured email service failed to deliver. Please reach us directly via WhatsApp or Email.',
      });
    }
  }

  return res.status(503).json({
    configurationRequired: true,
    error:
      'No external enquiry service (ENQUIRY_WEBHOOK_URL or RESEND_API_KEY) is configured on this deployment yet. Use the direct WhatsApp or Email links below to send your enquiry.',
  });
}
