import {
  RETENTION_DAYS,
  clampString,
  extractCfNetworkMeta,
  hashIp,
  isSameOrigin,
  jsonResponse,
  readBoundedJson,
} from '../../shared/security.js';

const ALLOWED_PATHS = new Map([
  ['/', '/'],
  ['/index.html', '/'],
  ['/survey', '/survey'],
  ['/survey.html', '/survey'],
  ['/market', '/market'],
  ['/market.html', '/market'],
  ['/questions', '/questions'],
  ['/questions.html', '/questions'],
  ['/venn', '/venn'],
  ['/venn.html', '/venn'],
  ['/suppliers', '/suppliers'],
  ['/suppliers.html', '/suppliers'],
  ['/numerology', '/numerology'],
  ['/numerology.html', '/numerology'],
  ['/templates', '/templates'],
  ['/templates.html', '/templates'],
]);

function normalizePath(rawPath) {
  const cleaned = clampString(rawPath, 64).split('?')[0].split('#')[0];
  if (!cleaned) return null;
  const trimmed = cleaned.length > 1 && cleaned.endsWith('/') ? cleaned.slice(0, -1) : cleaned;
  return ALLOWED_PATHS.get(trimmed) || null;
}

export async function onRequestPost(context) {
  const { request, env, data } = context;
  const requestId = data.requestId || crypto.randomUUID();

  if (!isSameOrigin(request)) {
    return jsonResponse({ ok: false, error: 'Cross-origin request rejected', request_id: requestId }, 403);
  }
  if (!env.DB) {
    return jsonResponse({ ok: false, error: 'Database binding unavailable', request_id: requestId }, 503);
  }

  const bodyRes = await readBoundedJson(request, 4096);
  if (!bodyRes.ok) {
    return jsonResponse({ ok: false, error: bodyRes.error, request_id: requestId }, bodyRes.status);
  }
  const body = bodyRes.data;

  const normPath = normalizePath(body.path);
  if (!normPath) {
    return jsonResponse({ ok: false, error: 'Invalid path', request_id: requestId }, 400);
  }

  const net = extractCfNetworkMeta(request);
  const ipHash = await hashIp(net.ipRaw, env);

  // Per-IP rate limit: max 120 page-visit writes per hour
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const recent = await env.DB
    .prepare('SELECT COUNT(*) AS cnt FROM page_visits WHERE ip_hash = ? AND visited_at >= ?')
    .bind(ipHash, oneHourAgo)
    .first();
  if (recent && Number(recent.cnt) >= 120) {
    return jsonResponse({ ok: false, error: 'Rate limit exceeded', request_id: requestId }, 429);
  }

  const now = new Date();
  const visitedAt = now.toISOString();
  const expiresAt = new Date(now.getTime() + RETENTION_DAYS * 24 * 60 * 60 * 1000).toISOString();

  await env.DB
    .prepare(
      `INSERT INTO page_visits (
        visited_at, expires_at, path, query_ref,
        ip_hash, ip_raw, cf_country, cf_region, cf_city, cf_asn, cf_isp, cf_timezone, cf_colo,
        user_agent, in_app_browser, platform, language, screen, viewport, referrer, request_id
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      visitedAt,
      expiresAt,
      normPath,
      clampString(body.query_ref, 64) || null,
      ipHash,
      net.ipRaw,
      net.cfCountry,
      net.cfRegion,
      net.cfCity,
      net.cfAsn,
      net.cfIsp,
      net.cfTimezone,
      net.cfColo,
      net.userAgent,
      clampString(body.in_app_browser, 32) || null,
      clampString(body.platform, 64) || null,
      clampString(body.language, 32) || null,
      clampString(body.screen, 32) || null,
      clampString(body.viewport, 32) || null,
      clampString(body.referrer, 240) || null,
      requestId
    )
    .run();

  return jsonResponse({ ok: true, path: normPath, visited_at: visitedAt, request_id: requestId }, 201);
}
