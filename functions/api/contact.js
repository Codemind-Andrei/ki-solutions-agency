const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const PHONE_REGEX = /^\+?[0-9\s\-()]{7,20}$/;
const MAX_NAME = 120;
const MAX_EMAIL = 180;
const MAX_PHONE = 40;
const MAX_SERVICE = 80;
const MAX_MESSAGE = 5000;

const SERVICE_LABELS = {
  chatbot: 'Chatbot & Terminbuchung',
  webdesign: 'Web Design',
  'web-design': 'Web Design',
  automation: 'Automationen (n8n & KI)',
  automationen: 'Automationen (n8n)',
  b2b: 'Kundenakquise Lösungen (B2B)',
  kundenakquise: 'Kundenakquise Lösungen (B2B)',
  analysis: 'Business Solution Analysis & Adaptionen',
  'business-analysis': 'Business Solution Analysis & Adaptionen',
  other: 'Allgemeine Anfrage',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function clip(value, max) {
  return String(value || '').trim().slice(0, max);
}

function allowedOrigin(request) {
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try {
    const originHost = new URL(origin).hostname;
    const requestHost = new URL(request.url).hostname;
    if (originHost === requestHost) return true;
    const allowed = new Set([
      'ki-solutions.agency',
      'www.ki-solutions.agency',
      'ki-solutions-agency.pages.dev',
      'localhost',
      '127.0.0.1',
    ]);
    return allowed.has(originHost) || originHost.endsWith('.ki-solutions-agency.pages.dev');
  } catch {
    return false;
  }
}

async function readPayload(request) {
  const contentType = request.headers.get('Content-Type') || '';
  if (contentType.includes('application/json')) {
    return await request.json();
  }
  const form = await request.formData();
  return Object.fromEntries(form.entries());
}

function buildBodies(fields) {
  const serviceLabel = SERVICE_LABELS[fields.service] || fields.service;
  const text = [
    'Neue Kontaktanfrage über die Website',
    '',
    `Name: ${fields.name}`,
    `E-Mail: ${fields.email}`,
    `Telefon: ${fields.phone || '—'}`,
    `Service: ${serviceLabel}`,
    '',
    'Nachricht:',
    fields.message,
  ].join('\n');

  const html = `
    <h2>Neue Kontaktanfrage über die Website</h2>
    <p><strong>Name:</strong> ${escapeHtml(fields.name)}</p>
    <p><strong>E-Mail:</strong> ${escapeHtml(fields.email)}</p>
    <p><strong>Telefon:</strong> ${escapeHtml(fields.phone || '—')}</p>
    <p><strong>Service:</strong> ${escapeHtml(serviceLabel)}</p>
    <p><strong>Nachricht:</strong></p>
    <p>${escapeHtml(fields.message).replace(/\n/g, '<br>')}</p>
  `;

  return { text, html, serviceLabel };
}

function toRestAddress(value) {
  if (!value) return value;
  if (typeof value === 'string') return value;
  const address = value.address || value.email;
  if (!address) return value;
  return value.name ? { address, name: value.name } : { address };
}

function summarizeCloudflareErrors(errors) {
  if (!Array.isArray(errors)) return [];
  return errors.map((entry) => ({
    code: entry && entry.code,
    message: entry && entry.message,
  }));
}

async function sendWithBinding(env, message) {
  await env.EMAIL.send(message);
}

async function sendWithRestApi(env, message) {
  const accountId = env.CF_ACCOUNT_ID;
  const token = env.CF_EMAIL_TOKEN;
  if (!accountId || !token) {
    throw new Error('E-Mail-Versand ist nicht konfiguriert.');
  }

  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/email/sending/send`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to: toRestAddress(message.to),
        from: toRestAddress(message.from),
        reply_to: toRestAddress(message.replyTo),
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
    }
  );

  const payload = await response.json().catch(() => ({}));
  if (!response.ok || payload.success === false) {
    const error = new Error(payload?.errors?.[0]?.message || `HTTP ${response.status}`);
    error.cloudflare = {
      status: response.status,
      errors: summarizeCloudflareErrors(payload?.errors),
    };
    throw error;
  }
}

export async function onRequestPost(context) {
  const { request, env } = context;

  if (!allowedOrigin(request)) {
    return json({ success: false, error: 'Ungültige Anfrage.' }, 403);
  }

  let raw;
  try {
    raw = await readPayload(request);
  } catch {
    return json({ success: false, error: 'Die Anfrage konnte nicht gelesen werden.' }, 400);
  }

  // Honeypot: bots often fill hidden fields. Pretend success, send nothing.
  if (clip(raw.website || raw.company_url, 200)) {
    return json({ success: true });
  }

  const name = clip(raw.name, MAX_NAME);
  const email = clip(raw.email, MAX_EMAIL);
  const phone = clip(raw.phone, MAX_PHONE);
  const service = clip(raw.service, MAX_SERVICE);
  const message = clip(raw.message, MAX_MESSAGE);
  const consent = raw.privacyConsent === true || raw.privacyConsent === 'true' || raw.privacyConsent === 'on' || raw.privacyConsent === '1';
  const phoneRequired = raw.phoneRequired === true || raw.phoneRequired === 'true' || raw.phoneRequired === '1';

  if (!name || !EMAIL_REGEX.test(email) || !service || !message || !consent) {
    return json({
      success: false,
      error: 'Bitte prüfen Sie Ihre Eingaben und bestätigen Sie den Datenschutzhinweis.',
    }, 400);
  }

  if (phoneRequired && !PHONE_REGEX.test(phone)) {
    return json({
      success: false,
      error: 'Bitte geben Sie eine gültige Telefonnummer an.',
    }, 400);
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    return json({
      success: false,
      error: 'Bitte geben Sie eine gültige Telefonnummer an.',
    }, 400);
  }

  const to = env.CONTACT_TO;
  const fromAddress = env.CONTACT_FROM || 'website@ki-solutions.agency';
  if (!to) {
    return json({
      success: false,
      error: 'Der Formularversand ist noch nicht konfiguriert. Bitte schreiben Sie an info@ki-solutions.agency.',
    }, 500);
  }

  const bodies = buildBodies({ name, email, phone, service, message });
  const outbound = {
    to,
    from: { email: fromAddress, name: 'KI Solutions Website' },
    replyTo: { email, name },
    subject: `Website-Anfrage: ${bodies.serviceLabel} — ${name}`,
    text: bodies.text,
    html: bodies.html,
  };

  try {
    if (env.EMAIL && typeof env.EMAIL.send === 'function') {
      await sendWithBinding(env, outbound);
    } else {
      await sendWithRestApi(env, outbound);
    }
  } catch (error) {
    console.error('contact form send failed', {
      status: error?.cloudflare?.status || null,
      errors: error?.cloudflare?.errors || [],
      code: error?.code || null,
      message: error?.message || String(error),
    });
    return json({
      success: false,
      error: 'Ihre Anfrage konnte gerade nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie an info@ki-solutions.agency.',
    }, 502);
  }

  return json({ success: true });
}

export async function onRequest(context) {
  if (context.request.method === 'POST') {
    return onRequestPost(context);
  }
  return json({ success: false, error: 'Methode nicht erlaubt.' }, 405);
}
