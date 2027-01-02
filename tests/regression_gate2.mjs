// Gate 2 Empirical Regression Tests for MY53 Tracks 1-3.
// Pure ES module compatible with `jsc -m` and Node ESM.

import { lintAdCopy } from '../shared/marketing_compliance.js';
import { validateTemplateInputs, renderTemplateText } from '../shared/legal_templates.js';

const logOut = (typeof console !== 'undefined' && typeof console.log === 'function')
  ? (...args) => console.log(...args)
  : (...args) => print(args.map((a) => String(a)).join(' '));

const logErr = (typeof console !== 'undefined' && typeof console.error === 'function')
  ? (...args) => console.error(...args)
  : (...args) => print('ERR: ' + args.map((a) => String(a)).join(' '));

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed += 1;
    logOut('[PASS] ' + name);
  } catch (err) {
    failed += 1;
    logErr('[FAIL] ' + name + ': ' + (err && err.message ? err.message : String(err)));
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg || 'Assertion failed');
}

function assertEqual(actual, expected, msg) {
  if (actual !== expected) {
    throw new Error((msg ? msg + ' -- ' : '') + 'expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual));
  }
}

// Bug 1: Unrelated "ไม่..." clause within 12 chars bypasses OCPB / MY53 rules
test('Regression 1a: Unrelated negation word must NOT suppress ID-card-over-chat violation', () => {
  const cases = [
    'สินค้าดีราคาไม่แพง ส่งรูปบัตรประชาชนมาทางแชต',
    'ไม่ต้องรอนาน ส่งรูปบัตรประชาชนมาทางแชตได้เลย',
  ];
  for (const text of cases) {
    const res = lintAdCopy(text, 'line_oa');
    assertEqual(res.status, 'fail', 'Expected fail for: ' + text);
    assert(res.violations.some((v) => v.id === 'ops_id_card_over_chat'), 'Expected ops_id_card_over_chat for: ' + text);
  }
});

test('Regression 1b: Unrelated negation word must NOT suppress OCPB or pre-registered SIM violations', () => {
  const cases = [
    ['ไม่อยากรอช้า รวยทันตาเลยวันนี้!', 'general', 'ocpb_rich_instant'],
    ['ไม่ว่าใครใช้ก็รวยแน่นอน', 'general', 'ocpb_rich_instant'],
    ['ไม่ต้องกลัว ซิมลงทะเบียนแล้วพร้อมใช้งาน', 'line_oa', 'ops_pre_registered_sim'],
  ];
  for (const [text, channel, expectedRule] of cases) {
    const res = lintAdCopy(text, channel);
    assertEqual(res.status, 'fail', 'Expected fail for: ' + text);
    assert(res.violations.some((v) => v.id === expectedRule), 'Expected ' + expectedRule + ' for: ' + text);
  }
});

test('Regression 1c: TikTok anti-redirect must catch English Add LINE and Line@ handles', () => {
  const cases = [
    'Add LINE @my53',
    'Line@my53',
  ];
  for (const text of cases) {
    const res = lintAdCopy(text, 'tiktok');
    assertEqual(res.status, 'fail', 'Expected TikTok redirect fail for: ' + text);
  }
});

// Bug 2: validateTemplateInputs overflows huge finite priceThb (e.g. 1e308) to Infinity
test('Regression 2: validateTemplateInputs must reject priceThb that overflows to Infinity', () => {
  const res = validateTemplateInputs({
    entityType: 'juristic_company',
    vatRegistered: true,
    priceThb: 1e308,
  });
  assert(
    res.ok === false || (Number.isFinite(res.normalized.priceThb)),
    'Expected rejection or finite normalized priceThb, got ok=' + res.ok + ' priceThb=' + String(res.normalized.priceThb)
  );
  if (res.ok) {
    const rendered = renderTemplateText('sales_agreement_receipt', res.normalized);
    assert(!rendered.plainText.includes('ยอดรับชำระสุทธิรวม VAT 7%: 0.00 บาท'), 'Huge priceThb must not silently render as 0.00 THB');
  }
});

logOut('\nGate 2 Regression Summary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed > 0) {
  if (typeof process !== 'undefined' && typeof process.exit === 'function') {
    process.exit(1);
  }
  throw new Error('Regression tests failed: ' + failed + ' failure(s)');
}
