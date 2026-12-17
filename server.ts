import crypto from 'crypto';
import dotenv from 'dotenv';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

interface StoredSubmission {
  referenceId: string;
  type: 'contact' | 'estimate';
  receivedAt: string;
  payload: Record<string, unknown>;
}

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(SUBMISSIONS_FILE)) {
    fs.writeFileSync(SUBMISSIONS_FILE, '[]', 'utf8');
  }
}

function appendSubmission(entry: StoredSubmission) {
  ensureDataFile();
  const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
  let list: StoredSubmission[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      list = parsed;
    }
  } catch {
    list = [];
  }
  list.push(entry);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(list, null, 2), 'utf8');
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

async function forwardToOptionalWebhook(entry: StoredSubmission): Promise<boolean> {
  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();
  if (!webhookUrl) return false;
  try {
    const parsed = new URL(webhookUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const response = await fetch(parsed.toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry),
      signal: AbortSignal.timeout(5000),
    });
    return response.ok;
  } catch {
    return false;
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'theweb-agency-api' });
  });

  app.post('/api/enquiries', async (req, res) => {
    const body = req.body ?? {};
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
    const entry: StoredSubmission = {
      referenceId,
      type: 'contact',
      receivedAt: new Date().toISOString(),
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

    try {
      appendSubmission(entry);
      const forwarded = await forwardToOptionalWebhook(entry);
      return res.status(201).json({
        ok: true,
        referenceId,
        receivedAt: entry.receivedAt,
        deliveryMode: forwarded ? 'webhook-forwarded' : 'server-recorded',
      });
    } catch {
      return res.status(500).json({ error: 'Unable to record enquiry on the server right now. Please reach us directly via WhatsApp or Email.' });
    }
  });

  app.post('/api/estimates', async (req, res) => {
    const body = req.body ?? {};
    const name = sanitizeString(body.name, 120);
    const email = sanitizeString(body.email, 160);
    const phone = sanitizeString(body.phone, 40);
    const notes = sanitizeString(body.notes, 1500);
    const estimateSummary = body.estimateSummary && typeof body.estimateSummary === 'object' ? body.estimateSummary : {};

    if (!name || name.length < 2) {
      return res.status(400).json({ error: 'Please enter your name to request the quotation.' });
    }
    if (!email || !isValidEmail(email)) {
      return res.status(400).json({ error: 'Please enter a valid email address.' });
    }

    const referenceId = `EST-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const entry: StoredSubmission = {
      referenceId,
      type: 'estimate',
      receivedAt: new Date().toISOString(),
      payload: {
        name,
        email,
        phone,
        notes,
        estimateSummary,
      },
    };

    try {
      appendSubmission(entry);
      const forwarded = await forwardToOptionalWebhook(entry);
      return res.status(201).json({
        ok: true,
        referenceId,
        receivedAt: entry.receivedAt,
        deliveryMode: forwarded ? 'webhook-forwarded' : 'server-recorded',
      });
    } catch {
      return res.status(500).json({ error: 'Unable to save estimate request right now.' });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TheWeb server listening on http://localhost:${PORT}`);
  });
}

startServer();
