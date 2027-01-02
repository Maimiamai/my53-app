// Shared Web Crypto, validation, network metadata, and audit helpers for MY53 Pages Functions.
// Kept outside /functions so Cloudflare Pages never exposes this file as an HTTP endpoint.

const encoder = new TextEncoder();
const decoder = new TextDecoder();

export const ADMIN_COOKIE_NAME = 'my53_admin';
export const ADMIN_SESSION_TTL_SEC = 43200; // 12 hours
export const PIN_COOKIE_NAME = 'my53_pin';
export const PIN_SESSION_TTL_SEC = 604800; // 7 days
export const RETENTION_DAYS = 90;
export const MAX_BODY_BYTES = 16384;

const ALLOWED_DEVICE_META_KEYS = new Set([
  'platform',
  'language',
  'languages',
  'timezone',
  'screen',
  'viewport',
  'dpr',
  'maxTouchPoints',
  'hardwareConcurrency',
  'deviceMemory',
  'connection',
  'referrer',
  'inAppBrowser',
  'colorScheme',
  'cookieEnabled',
  'doNotTrack',
]);

export function clampString(value, maxLen) {
  if (value === null || value === undefined) return '';
  const str = String(value).replace(/\u0000/g, '').trim();
  return str.length > maxLen ? str.slice(0, maxLen) : str;
}

export function isUuid(value) {
  return typeof value === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function bytesToHex(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let hex = '';
  for (let i = 0; i < arr.length; i += 1) {
    hex += arr[i].toString(16).padStart(2, '0');
  }
  return hex;
}

function bytesToBase64Url(bytes) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let bin = '';
  for (let i = 0; i < arr.length; i += 1) {
    bin += String.fromCharCode(arr[i]);
  }
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function base64UrlToBytes(str) {
  if (typeof str !== 'string' || !/^[A-Za-z0-9_-]+$/.test(str)) {
    return null;
  }
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (str.length % 4)) % 4);
  try {
    const bin = atob(padded);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) {
      out[i] = bin.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
}

// Constant-time string comparison via fixed-size SHA-256 digests (avoids length leakage)
export async function timingSafeStringEqual(a, b) {
  const strA = typeof a === 'string' ? a : '';
  const strB = typeof b === 'string' ? b : '';
  const [hashA, hashB] = await Promise.all([
    crypto.subtle.digest('SHA-256', encoder.encode(strA)),
    crypto.subtle.digest('SHA-256', encoder.encode(strB)),
  ]);
  return crypto.subtle.timingSafeEqual(hashA, hashB);
}

async function hmacSha256Raw(keyBytes, message) {
  const key = await crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(message));
  return new Uint8Array(sig);
}

async function deriveKeyBytes(secretMaterial, purpose) {
  const baseBytes = await crypto.subtle.digest('SHA-256', encoder.encode(String(secretMaterial || '')));
  return hmacSha256Raw(new Uint8Array(baseBytes), purpose);
}

function getMasterSecretMaterial(env) {
  const pass = typeof env.ADMIN_PASSWORD === 'string' ? env.ADMIN_PASSWORD : '';
  const user = typeof env.ADMIN_USERNAME === 'string' ? env.ADMIN_USERNAME : '';
  if (pass && user) {
    return `${pass}:${user}`;
  }
  return '';
}

export function isAdminConfigured(env) {
  return Boolean(
    env &&
    typeof env.ADMIN_USERNAME === 'string' &&
    env.ADMIN_USERNAME.length > 0 &&
    typeof env.ADMIN_PASSWORD === 'string' &&
    env.ADMIN_PASSWORD.length > 0
  );
}

async function getSessionKeyBytes(env) {
  if (typeof env.SESSION_SECRET === 'string' && env.SESSION_SECRET.length >= 16) {
    return deriveKeyBytes(env.SESSION_SECRET, 'work.miary.uk:my53:session:v1');
  }
  const master = getMasterSecretMaterial(env);
  if (!master) return null;
  return deriveKeyBytes(master, 'work.miary.uk:my53:session:v1');
}

async function getSurveyTokenKeyBytes(env) {
  const source = (typeof env.SURVEY_TOKEN_SECRET === 'string' && env.SURVEY_TOKEN_SECRET.length >= 16)
    ? env.SURVEY_TOKEN_SECRET
    : (typeof env.SESSION_SECRET === 'string' && env.SESSION_SECRET.length >= 16)
      ? env.SESSION_SECRET
      : getMasterSecretMaterial(env);
  // If admin secrets are not configured yet, fall back to a deterministic label tied to DB absence check
  // so survey start fails closed before secrets are set unless explicitly allowed.
  if (!source) return null;
  return deriveKeyBytes(source, 'work.miary.uk:my53:survey-token:v1');
}

export async function hashIp(ip, env) {
  const safeIp = clampString(ip, 64) || 'unknown';
  const saltSource = (typeof env.IP_HASH_SALT === 'string' && env.IP_HASH_SALT.length >= 8)
    ? env.IP_HASH_SALT
    : getMasterSecretMaterial(env) || 'work.miary.uk:my53:ip-fallback';
  const saltKey = await deriveKeyBytes(saltSource, 'work.miary.uk:my53:ip-salt:v1');
  const digest = await hmacSha256Raw(saltKey, safeIp);
  return bytesToHex(digest);
}

export async function signSurveyToken(sessionId, env) {
  const keyBytes = await getSurveyTokenKeyBytes(env);
  if (!keyBytes) return null;
  const sig = await hmacSha256Raw(keyBytes, `survey:${sessionId}`);
  return bytesToBase64Url(sig);
}

export async function verifySurveyToken(sessionId, providedToken, env) {
  if (!isUuid(sessionId) || typeof providedToken !== 'string' || providedToken.length < 16) {
    return false;
  }
  const expected = await signSurveyToken(sessionId, env);
  if (!expected) return false;
  return timingSafeStringEqual(providedToken, expected);
}

export async function createAdminCookie(username, env) {
  const keyBytes = await getSessionKeyBytes(env);
  if (!keyBytes) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    sub: username,
    iat: nowSec,
    exp: nowSec + ADMIN_SESSION_TTL_SEC,
    jti: crypto.randomUUID(),
    v: 1,
  };
  const payloadB64 = bytesToBase64Url(encoder.encode(JSON.stringify(payload)));
  const sigBytes = await hmacSha256Raw(keyBytes, payloadB64);
  const sigB64 = bytesToBase64Url(sigBytes);
  const token = `${payloadB64}.${sigB64}`;
  return `${ADMIN_COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${ADMIN_SESSION_TTL_SEC}`;
}

export function clearAdminCookie() {
  return `${ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

function parseCookies(cookieHeader) {
  const out = Object.create(null);
  if (!cookieHeader) return out;
  const parts = cookieHeader.split(';');
  for (let i = 0; i < parts.length; i += 1) {
    const idx = parts[i].indexOf('=');
    if (idx === -1) continue;
    const name = parts[i].slice(0, idx).trim();
    const val = parts[i].slice(idx + 1).trim();
    if (name) out[name] = val;
  }
  return out;
}

export async function verifyAdminRequest(request, env) {
  if (!isAdminConfigured(env)) return { ok: false, reason: 'not_configured' };
  const keyBytes = await getSessionKeyBytes(env);
  if (!keyBytes) return { ok: false, reason: 'not_configured' };

  const cookies = parseCookies(request.headers.get('Cookie') || '');
  const token = cookies[ADMIN_COOKIE_NAME];
  if (!token || typeof token !== 'string') return { ok: false, reason: 'missing_cookie' };

  const parts = token.split('.');
  if (parts.length !== 2) return { ok: false, reason: 'malformed_cookie' };

  const [payloadB64, sigB64] = parts;
  const expectedSigBytes = await hmacSha256Raw(keyBytes, payloadB64);
  const expectedSigB64 = bytesToBase64Url(expectedSigBytes);
  const sigMatch = await timingSafeStringEqual(sigB64, expectedSigB64);
  if (!sigMatch) return { ok: false, reason: 'bad_signature' };

  const payloadBytes = base64UrlToBytes(payloadB64);
  if (!payloadBytes) return { ok: false, reason: 'bad_payload' };

  let payload;
  try {
    payload = JSON.parse(decoder.decode(payloadBytes));
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (!payload || payload.v !== 1 || typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    return { ok: false, reason: 'expired' };
  }
  if (typeof payload.sub !== 'string') {
    return { ok: false, reason: 'invalid_sub' };
  }

  const userMatch = await timingSafeStringEqual(payload.sub, env.ADMIN_USERNAME);
  if (!userMatch) return { ok: false, reason: 'user_mismatch' };

  return { ok: true, username: payload.sub, jti: typeof payload.jti === 'string' ? payload.jti : null };
}

export function isPinConfigured(env) {
  return Boolean(env && typeof env.SITE_PIN === 'string' && env.SITE_PIN.length > 0);
}

async function getPinKeyBytes(env) {
  if (!isPinConfigured(env)) return null;
  const extra = (typeof env.SESSION_SECRET === 'string' && env.SESSION_SECRET.length >= 16) ? env.SESSION_SECRET : '';
  return deriveKeyBytes(`${env.SITE_PIN}:${extra}`, 'work.miary.uk:my53:site-pin:v1');
}

export async function createPinCookie(env) {
  const keyBytes = await getPinKeyBytes(env);
  if (!keyBytes) return null;
  const nowSec = Math.floor(Date.now() / 1000);
  const payload = {
    scope: 'site',
    iat: nowSec,
    exp: nowSec + PIN_SESSION_TTL_SEC,
    jti: crypto.randomUUID(),
    v: 1,
  };
  const payloadB64 = bytesToBase64Url(encoder.encode(JSON.stringify(payload)));
  const sigBytes = await hmacSha256Raw(keyBytes, payloadB64);
  const sigB64 = bytesToBase64Url(sigBytes);
  const token = `${payloadB64}.${sigB64}`;
  return `${PIN_COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${PIN_SESSION_TTL_SEC}`;
}

export function clearPinCookie() {
  return `${PIN_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`;
}

export async function verifyPinRequest(request, env) {
  if (!isPinConfigured(env)) return { ok: false, reason: 'not_configured' };
  const keyBytes = await getPinKeyBytes(env);
  if (!keyBytes) return { ok: false, reason: 'not_configured' };

  const cookies = parseCookies(request.headers.get('Cookie') || '');
  const token = cookies[PIN_COOKIE_NAME];
  if (!token || typeof token !== 'string') return { ok: false, reason: 'missing_cookie' };

  const parts = token.split('.');
  if (parts.length !== 2) return { ok: false, reason: 'malformed_cookie' };

  const [payloadB64, sigB64] = parts;
  const expectedSigBytes = await hmacSha256Raw(keyBytes, payloadB64);
  const expectedSigB64 = bytesToBase64Url(expectedSigBytes);
  const sigMatch = await timingSafeStringEqual(sigB64, expectedSigB64);
  if (!sigMatch) return { ok: false, reason: 'bad_signature' };

  const payloadBytes = base64UrlToBytes(payloadB64);
  if (!payloadBytes) return { ok: false, reason: 'bad_payload' };

  let payload;
  try {
    payload = JSON.parse(decoder.decode(payloadBytes));
  } catch {
    return { ok: false, reason: 'invalid_json' };
  }

  const nowSec = Math.floor(Date.now() / 1000);
  if (!payload || payload.v !== 1 || payload.scope !== 'site' || typeof payload.exp !== 'number' || payload.exp <= nowSec) {
    return { ok: false, reason: 'expired' };
  }

  return { ok: true, jti: typeof payload.jti === 'string' ? payload.jti : null };
}

export function isSameOrigin(request) {
  const secFetchSite = (request.headers.get('Sec-Fetch-Site') || '').toLowerCase();
  if (secFetchSite && secFetchSite !== 'same-origin' && secFetchSite !== 'none') {
    return false;
  }
  const origin = request.headers.get('Origin');
  if (!origin) return true;
  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

export function extractCfNetworkMeta(request) {
  const cf = request.cf && typeof request.cf === 'object' ? request.cf : {};
  const ipRaw = clampString(request.headers.get('CF-Connecting-IP') || '', 64) || null;
  const userAgent = clampString(request.headers.get('User-Agent') || '', 400) || null;
  return {
    ipRaw,
    userAgent,
    cfCountry: clampString(cf.country || '', 16) || null,
    cfRegion: clampString(cf.region || '', 100) || null,
    cfCity: clampString(cf.city || '', 100) || null,
    cfAsn: cf.asn !== undefined && cf.asn !== null ? clampString(String(cf.asn), 32) : null,
    cfIsp: clampString(cf.asOrganization || '', 160) || null,
    cfTimezone: clampString(cf.timezone || '', 80) || null,
    cfColo: clampString(cf.colo || '', 16) || null,
  };
}

export function sanitizeDeviceMeta(raw) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return '{}';
  }
  const clean = Object.create(null);
  const keys = Object.keys(raw);
  for (let i = 0; i < keys.length; i += 1) {
    const key = keys[i];
    if (!ALLOWED_DEVICE_META_KEYS.has(key)) continue;
    const val = raw[key];
    if (typeof val === 'string') {
      clean[key] = clampString(val, 240);
    } else if (typeof val === 'number' && Number.isFinite(val)) {
      clean[key] = val;
    } else if (typeof val === 'boolean') {
      clean[key] = val;
    } else if (Array.isArray(val)) {
      clean[key] = val.slice(0, 8).map((item) => clampString(item, 40));
    } else if (val && typeof val === 'object') {
      const sub = Object.create(null);
      const subKeys = Object.keys(val).slice(0, 8);
      for (let j = 0; j < subKeys.length; j += 1) {
        const sk = subKeys[j];
        const sv = val[sk];
        if (typeof sv === 'string') sub[clampString(sk, 32)] = clampString(sv, 80);
        else if (typeof sv === 'number' && Number.isFinite(sv)) sub[clampString(sk, 32)] = sv;
        else if (typeof sv === 'boolean') sub[clampString(sk, 32)] = sv;
      }
      clean[key] = sub;
    }
  }
  const encoded = JSON.stringify(clean);
  if (encoded.length <= 4096) return encoded;
  return JSON.stringify({ truncated: true, platform: clean.platform || '', language: clean.language || '' });
}

// Stream-safe bounded JSON body reader to avoid unbounded Worker memory buffering
export async function readBoundedJson(request, maxBytes = MAX_BODY_BYTES) {
  const lenHeader = request.headers.get('Content-Length');
  if (lenHeader) {
    const declared = Number(lenHeader);
    if (Number.isFinite(declared) && declared > maxBytes) {
      return { ok: false, status: 413, error: 'Payload too large' };
    }
  }
  if (!request.body) {
    return { ok: true, data: {} };
  }
  const reader = request.body.getReader();
  const chunks = [];
  let total = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel();
      return { ok: false, status: 413, error: 'Payload too large' };
    }
    chunks.push(value);
  }
  if (total === 0) return { ok: true, data: {} };
  const merged = new Uint8Array(total);
  let offset = 0;
  for (let i = 0; i < chunks.length; i += 1) {
    merged.set(chunks[i], offset);
    offset += chunks[i].byteLength;
  }
  try {
    const parsed = JSON.parse(decoder.decode(merged));
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 400, error: 'JSON object required' };
    }
    return { ok: true, data: parsed };
  } catch {
    return { ok: false, status: 400, error: 'Invalid JSON body' };
  }
}

export async function writeAuditLog(db, entry) {
  if (!db) return;
  try {
    const details = entry.details ? clampString(JSON.stringify(entry.details), 1500) : null;
    await db
      .prepare(
        `INSERT INTO audit_logs (
          request_id, occurred_at, actor_type, actor_label, action, outcome, source_channel, ip_hash, details_json
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        clampString(entry.requestId || '', 64) || crypto.randomUUID(),
        entry.occurredAt || new Date().toISOString(),
        clampString(entry.actorType || 'system', 32),
        entry.actorLabel ? clampString(entry.actorLabel, 80) : null,
        clampString(entry.action || 'unknown', 64),
        clampString(entry.outcome || 'success', 24),
        clampString(entry.sourceChannel || 'web', 48),
        entry.ipHash ? clampString(entry.ipHash, 64) : null,
        details
      )
      .run();
  } catch (err) {
    console.error(JSON.stringify({
      message: 'audit_log_write_failed',
      action: entry.action,
      request_id: entry.requestId,
      error: err instanceof Error ? err.message : String(err),
    }));
  }
}

export function jsonResponse(data, status = 200, extraHeaders = {}) {
  const headers = new Headers(extraHeaders);
  headers.set('Content-Type', 'application/json; charset=utf-8');
  headers.set('Cache-Control', 'no-store');
  return new Response(JSON.stringify(data), { status, headers });
}
