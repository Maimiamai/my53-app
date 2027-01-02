import { isPinConfigured, verifyPinRequest } from '../shared/security.js';

const EXEMPT_EXACT_PATHS = new Set([
  '/survey',
  '/survey/',
  '/survey.html',
  '/visit.js',
  '/ui_polish.css',
  '/favicon.svg',
  '/admin',
  '/admin/',
  '/admin.html',
  '/favicon.ico',
  '/robots.txt',
]);

function isExemptPath(pathname) {
  if (EXEMPT_EXACT_PATHS.has(pathname)) return true;
  if (pathname.startsWith('/api/')) return true;
  return false;
}

function renderPinGateHtml(notConfigured) {
  const errorBox = notConfigured
    ? `<div class="banner warn">ยังไม่ได้ตั้งค่ารหัส <code>SITE_PIN</code> ใน Cloudflare Pages Settings → Variables and secrets</div>`
    : `<div id="pin-error" class="banner err" style="display:none"></div>`;

  return `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>ใส่รหัส PIN เพื่อเข้าใช้งาน</title>
  <style>
    :root {
      --bg: #f8fafc;
      --card: #ffffff;
      --content: #f1f5f9;
      --border: #cbd5e1;
      --card-border: #e2e8f0;
      --fg: #0f172a;
      --muted: #475569;
      --primary: #2563eb;
      --primary-fg: #ffffff;
      --secondary: #eff6ff;
      --err: #dc2626;
      --err-bg: #fef2f2;
      --warn: #d97706;
      --warn-bg: #fffbeb;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100dvh;
      background: var(--bg);
      color: var(--fg);
      font-family: "Sukhumvit Set", "Thonburi", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      position: relative;
    }
    .admin-key {
      position: fixed;
      top: 18px;
      right: 18px;
      width: 40px;
      height: 40px;
      border-radius: 12px;
      background: var(--card);
      border: 1px solid var(--border);
      color: var(--muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      text-decoration: none;
      transition: border-color 0.15s ease, color 0.15s ease;
    }
    .admin-key:hover {
      border-color: var(--primary);
      color: var(--primary);
    }
    .card {
      width: 100%;
      max-width: 390px;
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 28px 24px;
      box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
    }
    .icon-wrap {
      width: 52px;
      height: 52px;
      margin: 0 auto 14px;
      border-radius: 16px;
      background: var(--secondary);
      border: 1px solid var(--card-border);
      color: var(--primary);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    h1 {
      margin: 0 0 6px;
      font-size: 20px;
      font-weight: 600;
      text-align: center;
      line-height: 1.35;
    }
    p.sub {
      margin: 0 0 20px;
      font-size: 13px;
      color: var(--muted);
      text-align: center;
      line-height: 1.5;
    }
    .label-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 6px;
      font-size: 12px;
      font-weight: 600;
    }
    .toggle-btn {
      background: none;
      border: none;
      color: var(--primary);
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      padding: 2px 4px;
    }
    input[type="password"], input[type="text"] {
      width: 100%;
      min-height: 50px;
      border-radius: 14px;
      border: 1px solid var(--border);
      background: var(--content);
      color: var(--fg);
      font-size: 20px;
      letter-spacing: 0.22em;
      text-align: center;
      padding: 10px 14px;
      outline: none;
    }
    input:focus {
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);
    }
    button.submit {
      width: 100%;
      min-height: 48px;
      margin-top: 14px;
      border-radius: 14px;
      border: none;
      background: var(--primary);
      color: var(--primary-fg);
      font-size: 15px;
      font-weight: 600;
      cursor: pointer;
    }
    button.submit:disabled {
      opacity: 0.6;
      cursor: default;
    }
    .banner {
      border-radius: 12px;
      padding: 10px 12px;
      font-size: 12px;
      line-height: 1.5;
      margin-bottom: 14px;
      font-weight: 500;
    }
    .banner.err {
      background: var(--err-bg);
      border: 1px solid var(--err);
      color: var(--err);
    }
    .banner.warn {
      background: var(--warn-bg);
      border: 1px solid var(--warn);
      color: var(--warn);
    }
    .foot {
      margin-top: 18px;
      padding-top: 14px;
      border-top: 1px solid var(--card-border);
      font-size: 12px;
      color: var(--muted);
      text-align: center;
    }
    .foot a {
      color: var(--primary);
      text-decoration: none;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <a class="admin-key" href="/admin" title="เข้าสู่ระบบหลังบ้าน (Admin)" aria-label="เข้าสู่ระบบหลังบ้าน (Admin)">
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="8" cy="15" r="4"/>
      <path d="M10.85 12.15L19 4M16 7l3 3M18 5l2 2"/>
    </svg>
  </a>
  <main class="card">
    <div class="icon-wrap">
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect x="4" y="11" width="16" height="10" rx="2.5"/>
        <path d="M8 11V7a4 4 0 0 1 8 0v4"/>
      </svg>
    </div>
    <h1>กรุณาใส่รหัส PIN เพื่อเข้าใช้งาน</h1>
    <p class="sub">หน้านี้จำกัดสิทธิ์การเข้าถึง กรอกรหัส PIN ที่ได้รับเพื่อเปิดดูเนื้อหา</p>
    ${errorBox}
    <form id="pin-form">
      <div class="label-row">
        <label for="pin-input">รหัส PIN</label>
        <button type="button" id="toggle-pin" class="toggle-btn">แสดง</button>
      </div>
      <input id="pin-input" name="pin" type="password" inputmode="numeric" autocomplete="one-time-code" maxlength="32" autofocus required ${notConfigured ? 'disabled' : ''} />
      <button id="pin-submit" class="submit" type="submit" ${notConfigured ? 'disabled' : ''}>ปลดล็อก</button>
    </form>
    <div class="foot">
      ต้องการทำแบบสอบถาม? <a href="/survey">ไปที่ /survey</a>
    </div>
  </main>
  <script>
    (function () {
      var input = document.getElementById('pin-input');
      var toggle = document.getElementById('toggle-pin');
      var form = document.getElementById('pin-form');
      var submit = document.getElementById('pin-submit');
      var errBox = document.getElementById('pin-error');

      if (toggle && input) {
        toggle.addEventListener('click', function () {
          var showing = input.type === 'text';
          input.type = showing ? 'password' : 'text';
          toggle.textContent = showing ? 'แสดง' : 'ซ่อน';
          input.focus();
        });
      }

      function showErr(msg) {
        if (!errBox) return;
        errBox.textContent = msg;
        errBox.style.display = 'block';
      }

      if (form && input && submit) {
        form.addEventListener('submit', function (ev) {
          ev.preventDefault();
          var val = (input.value || '').trim();
          if (!val) {
            showErr('กรุณากรอกรหัส PIN');
            return;
          }
          if (errBox) errBox.style.display = 'none';
          submit.disabled = true;
          submit.textContent = 'กำลังตรวจสอบ...';

          fetch('/api/pin/unlock', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin: val })
          }).then(function (res) {
            return res.json().catch(function () { return {}; }).then(function (data) {
              if (res.ok && data.ok) {
                window.location.reload();
                return;
              }
              showErr(data.error || 'รหัส PIN ไม่ถูกต้อง');
              input.value = '';
              input.focus();
              submit.disabled = false;
              submit.textContent = 'ปลดล็อก';
            });
          }).catch(function () {
            showErr('เชื่อมต่อเซิร์ฟเวอร์ไม่ได้ กรุณาลองอีกครั้ง');
            submit.disabled = false;
            submit.textContent = 'ปลดล็อก';
          });
        });
      }
    })();
  </script>
</body>
</html>`;
}

function pinGateResponse(status, notConfigured) {
  return new Response(renderPinGateHtml(notConfigured), {
    status,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'no-referrer',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (isExemptPath(url.pathname)) {
    return context.next();
  }

  try {
    if (!isPinConfigured(context.env)) {
      return pinGateResponse(503, true);
    }

    const auth = await verifyPinRequest(context.request, context.env);
    if (auth.ok) {
      return context.next();
    }

    return pinGateResponse(401, false);
  } catch (err) {
    console.error(JSON.stringify({
      message: 'pin_gate_error',
      path: url.pathname,
      error: err instanceof Error ? err.message : String(err),
    }));
    return pinGateResponse(500, false);
  }
}
