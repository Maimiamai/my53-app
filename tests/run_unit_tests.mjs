// Independent black-box unit tests for MY53 Tracks 1-3 shared ES modules.
// Pure ES modules only (no Node built-ins) so it runs under both `jsc -m` and Node ESM.

import {
  SUPPLIER_TIERS,
  SUPPLIER_SOURCES,
  ONBOARDING_COMPARISON,
  VERIFICATION_FIELD_CHECKLIST,
  VENDOR_INQUIRY_SCRIPT,
  INVENTORY_CSV_HEADERS,
  classifyActivationExpiry,
  buildInventoryCsv,
  parseInventoryCsv,
  filterSuppliers,
  estimateSupplierCost,
} from '../shared/suppliers_data.js';

import {
  THAKSA_DAYS,
  SUM_MEANINGS,
  PAIR_MEANINGS,
  CAREER_PRESETS,
  normalizeThaiPhone,
  getThaksaDayFromBirthDate,
  calculatePhoneSums,
  extractLast7Pairs,
  analyzeThaksaCompatibility,
  scorePhoneNumber,
  buildLineCustomerSummary,
  batchFilterNumbers,
} from '../shared/numerology.js';

import {
  TIKTOK_LIVE_PLAYBOOK,
  LINE_OA_PLAYBOOK,
  OCPB_FORBIDDEN_PATTERNS,
  AD_COPY_TEMPLATES,
  lintAdCopy,
} from '../shared/marketing_compliance.js';

import {
  ENTITY_MODES,
  TEMPLATE_DEFINITIONS,
  validateTemplateInputs,
  buildDownloadFilename,
  renderTemplateText,
} from '../shared/legal_templates.js';

const logOut = (typeof console !== 'undefined' && typeof console.log === 'function')
  ? (...args) => console.log(...args)
  : (...args) => print(args.map((a) => String(a)).join(' '));

const logErr = (typeof console !== 'undefined' && typeof console.error === 'function')
  ? (...args) => console.error(...args)
  : (...args) => print('ERR: ' + args.map((a) => String(a)).join(' '));

const EMOJI_DINGBAT_RE = /[\u2600-\u27BF\uFE00-\uFE0F]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|\uD83E[\uDC00-\uDFFF]|\uD83F[\uDC00-\uDFFF]/;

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
  if (!cond) {
    throw new Error(msg || 'Assertion failed');
  }
}

function assertEqual(actual, expected, msg) {
  if (actual !== expected) {
    throw new Error((msg ? msg + ' — ' : '') + 'expected ' + JSON.stringify(expected) + ', got ' + JSON.stringify(actual));
  }
}

function assertNear(actual, expected, tolerance, msg) {
  assert(typeof actual === 'number' && Number.isFinite(actual), (msg || 'Expected finite number') + ', got ' + String(actual));
  if (Math.abs(actual - expected) > tolerance) {
    throw new Error((msg ? msg + ' — ' : '') + 'expected ~' + expected + ' (+/-' + tolerance + '), got ' + actual);
  }
}

function assertIncludes(haystack, needle, msg) {
  assert(typeof haystack === 'string' && haystack.includes(needle),
    (msg ? msg + ' — ' : '') + 'expected text to include ' + JSON.stringify(needle));
}

function assertNoEmojiOrLeak(text, label) {
  const s = String(text);
  assert(!EMOJI_DINGBAT_RE.test(s), label + ' contains forbidden emoji/dingbat');
  assert(!/\bundefined\b/.test(s), label + ' contains unresolved "undefined"');
  assert(!/\bnull\b/.test(s), label + ' contains unresolved "null"');
  assert(!s.includes('/' + 'Users/'), label + ' contains local machine path');
}

// ============================================================================
// Track 1: shared/suppliers_data.js
// ============================================================================

test('Track 1: SUPPLIER_TIERS defines all 5 expected capital/MOQ tiers', () => {
  const expectedTiers = [
    'consignment_zero',
    'low_moq_entry',
    'subdealer_retailer',
    'mid_wholesale',
    'bulk_master_dealer',
  ];
  const serialized = JSON.stringify(SUPPLIER_TIERS);
  assert(SUPPLIER_TIERS && typeof SUPPLIER_TIERS === 'object', 'SUPPLIER_TIERS must be defined');
  for (const key of expectedTiers) {
    assertIncludes(serialized, key, 'Missing tier key ' + key);
  }
  assertNoEmojiOrLeak(serialized, 'SUPPLIER_TIERS');
});

test('Track 1: SUPPLIER_SOURCES has >= 10 complete records with required fields & citations', () => {
  assert(Array.isArray(SUPPLIER_SOURCES) && SUPPLIER_SOURCES.length >= 10, 'Expected >= 10 supplier sources');
  const ids = new Set();
  const validStatuses = new Set(['official_public', 'market_estimate', 'verify_with_vendor']);

  for (const s of SUPPLIER_SOURCES) {
    assert(s && typeof s === 'object', 'Supplier entry must be an object');
    assert(typeof s.id === 'string' && s.id.length > 0, 'Supplier missing id');
    assert(!ids.has(s.id), 'Duplicate supplier id: ' + s.id);
    ids.add(s.id);

    assert(typeof s.name === 'string' && s.name.length > 0, s.id + ' missing name');
    assert(typeof s.channelType === 'string' && s.channelType.length > 0, s.id + ' missing channelType');
    assert(typeof s.tier === 'string' && s.tier.length > 0, s.id + ' missing tier');
    assert(s.entitySupport && typeof s.entitySupport.individual === 'boolean' && typeof s.entitySupport.juristic === 'boolean',
      s.id + ' missing entitySupport booleans');
    assert(typeof s.moqLabel === 'string' && s.moqLabel.length > 0, s.id + ' missing moqLabel');
    assert(typeof s.wholesalePriceRange === 'string' && s.wholesalePriceRange.length > 0, s.id + ' missing wholesalePriceRange');
    assert(typeof s.consignmentTerms === 'string' && s.consignmentTerms.length > 0, s.id + ' missing consignmentTerms');
    assert(s.estimatedCapitalThb !== undefined && s.estimatedCapitalThb !== null, s.id + ' missing estimatedCapitalThb');
    assert(validStatuses.has(s.verificationStatus), s.id + ' invalid verificationStatus: ' + s.verificationStatus);
    assert(Array.isArray(s.sourceRefs) && s.sourceRefs.length >= 1, s.id + ' must have >= 1 sourceRefs');
    for (const ref of s.sourceRefs) {
      assert(ref && typeof ref.label === 'string' && ref.label.length > 0, s.id + ' sourceRef missing label');
      assert(typeof ref.url === 'string', s.id + ' sourceRef url must be string');
      if (ref.kind === 'official') {
        assert(ref.url.length > 0, s.id + ' official sourceRef missing url');
      }
      assert(['official', 'market_estimate', 'verify_with_vendor'].includes(ref.kind), s.id + ' invalid sourceRef.kind: ' + ref.kind);
    }
    assert(Array.isArray(s.individualDocs), s.id + ' missing individualDocs array');
    assert(Array.isArray(s.juristicDocs), s.id + ' missing juristicDocs array');
    assert(Array.isArray(s.pros) && s.pros.length >= 1, s.id + ' missing pros');
    assert(Array.isArray(s.risksAndRules) && s.risksAndRules.length >= 1, s.id + ' missing risksAndRules');
    assert(Array.isArray(s.verifyBeforePaying) && s.verifyBeforePaying.length >= 1, s.id + ' missing verifyBeforePaying');

    assertNoEmojiOrLeak(JSON.stringify(s), 'supplier:' + s.id);
  }

  for (const requiredId of ['ais_partner', 'ais_telewiz', 'true_smart_merchant', 'my_by_nt', 'mbk_wholesale', 'fortune_wholesale', 'consignment_zero', 'nbtc_auction']) {
    assert(ids.has(requiredId), 'Expected supplier id: ' + requiredId);
  }
});

test('Track 1: AIS Partner, True Smart Merchant, and NBTC Auction public details match spec', () => {
  const ais = SUPPLIER_SOURCES.find((s) => s.id === 'ais_partner');
  const aisJson = JSON.stringify(ais);
  assertIncludes(aisJson, 'AIS Easy App', 'ais_partner must reference AIS Easy App');
  assertIncludes(aisJson, '8700', 'ais_partner must reference dealer hotline 8700');
  assertIncludes(aisJson, '02-700-9933', 'ais_partner must reference 02-700-9933');

  const trueSm = SUPPLIER_SOURCES.find((s) => s.id === 'true_smart_merchant');
  const trueJson = JSON.stringify(trueSm);
  assertIncludes(trueJson, 'True Smart Merchant', 'true_smart_merchant name');
  assertIncludes(trueJson, '1326', 'true_smart_merchant hotline 1326');

  const nbtc = SUPPLIER_SOURCES.find((s) => s.id === 'nbtc_auction');
  assertIncludes(JSON.stringify(nbtc), 'auction.nbtc.go.th', 'nbtc_auction official URL');
});

test('Track 1: ONBOARDING_COMPARISON and VERIFICATION_FIELD_CHECKLIST are populated', () => {
  assert(ONBOARDING_COMPARISON && (Array.isArray(ONBOARDING_COMPARISON) ? ONBOARDING_COMPARISON.length >= 5 : Object.keys(ONBOARDING_COMPARISON).length >= 2),
    'ONBOARDING_COMPARISON must be populated');
  assert(Array.isArray(VERIFICATION_FIELD_CHECKLIST) && VERIFICATION_FIELD_CHECKLIST.length >= 4,
    'VERIFICATION_FIELD_CHECKLIST must have >= 4 checklist items');
  const onboardingStr = JSON.stringify(ONBOARDING_COMPARISON);
  assertIncludes(onboardingStr, '40(8)', 'ONBOARDING_COMPARISON must cover M.40(8)');
  assertIncludes(onboardingStr, '1,800,000', 'ONBOARDING_COMPARISON must cover 1.8M THB VAT threshold');
  assertNoEmojiOrLeak(onboardingStr, 'ONBOARDING_COMPARISON');
  assertNoEmojiOrLeak(JSON.stringify(VERIFICATION_FIELD_CHECKLIST), 'VERIFICATION_FIELD_CHECKLIST');
});

test('Track 1: filterSuppliers filters by tier, entityType, search, and consignmentOnly', () => {
  const all = filterSuppliers({});
  assertEqual(all.length, SUPPLIER_SOURCES.length, 'Default filter returns all sources');

  const tierZero = filterSuppliers({ tier: 'consignment_zero' });
  assert(tierZero.length >= 1 && tierZero.every((s) => s.tier === 'consignment_zero'), 'Tier filter mismatch');

  const indiv = filterSuppliers({ entityType: 'individual' });
  assert(indiv.length >= 1 && indiv.every((s) => s.entitySupport.individual === true), 'Individual filter mismatch');

  const juris = filterSuppliers({ entityType: 'juristic' });
  assert(juris.length >= 1 && juris.every((s) => s.entitySupport.juristic === true), 'Juristic filter mismatch');

  const mbk = filterSuppliers({ search: 'mbk' });
  assert(mbk.some((s) => s.id === 'mbk_wholesale'), 'Search for "mbk" must return mbk_wholesale');

  const consign = filterSuppliers({ consignmentOnly: true });
  assert(consign.length >= 1 && consign.some((s) => s.id === 'consignment_zero'), 'consignmentOnly must include consignment_zero');
  assert(consign.length <= all.length, 'consignmentOnly cannot exceed total');
});

test('Track 1: estimateSupplierCost computes accurate unit economics and guards invalid inputs', () => {
  const res = estimateSupplierCost({
    unitCost: 50,
    qty: 100,
    shippingPerUnit: 5,
    expectedSellableRate: 0.8,
    avgSellPrice: 300,
    platformGpPct: 10,
  });
  assert(res && typeof res === 'object', 'estimateSupplierCost must return an object');
  assert(res.ok !== false, 'Valid estimateSupplierCost input should not fail');
  assertNear(res.totalCost, 5500, 0.01, 'totalCost');
  assertNear(res.sellableUnits, 80, 0.01, 'sellableUnits');
  assertNear(res.effectiveCostPerSellable, 68.75, 0.01, 'effectiveCostPerSellable');
  assertNear(res.grossRevenue, 24000, 0.01, 'grossRevenue');
  assertNear(res.platformFeeTotal, 2400, 0.01, 'platformFeeTotal');
  assertNear(res.netRevenueAfterGp, 21600, 0.01, 'netRevenueAfterGp');
  assertNear(res.netProfit, 16100, 0.01, 'netProfit');
  assertNear(res.roiPct, (16100 / 5500) * 100, 0.1, 'roiPct');
  assert(Number.isFinite(res.breakEvenUnits) && res.breakEvenUnits >= 20 && res.breakEvenUnits <= 21, 'breakEvenUnits expected ~21');

  const zeroSell = estimateSupplierCost({
    unitCost: 50,
    qty: 10,
    shippingPerUnit: 0,
    expectedSellableRate: 0,
    avgSellPrice: 300,
    platformGpPct: 0,
  });
  assert(zeroSell && typeof zeroSell === 'object', 'Zero sellable rate should not crash');

  const badInputs = [
    { unitCost: 50, qty: 0, avgSellPrice: 300 },
    { unitCost: -10, qty: 10, avgSellPrice: 300 },
    { unitCost: 50, qty: 10, expectedSellableRate: 1.5, avgSellPrice: 300 },
    { unitCost: 50, qty: 10, avgSellPrice: 300, platformGpPct: 100 },
    { unitCost: Number.NaN, qty: 10, avgSellPrice: 300 },
  ];
  for (const bad of badInputs) {
    let rejected = false;
    try {
      const out = estimateSupplierCost(bad);
      if (!out || out.ok === false || typeof out.error === 'string') {
        rejected = true;
      }
    } catch {
      rejected = true;
    }
    assert(rejected, 'Invalid input must be rejected: ' + JSON.stringify(bad));
  }
});

// ============================================================================
// Track 2: shared/numerology.js
// ============================================================================

test('Track 2: THAKSA_DAYS matches exact 8 traditional cycles and Kalakini digits', () => {
  const expectedKalakini = {
    sunday: 6,
    monday: 1,
    tuesday: 2,
    wednesday_day: 3,
    wednesday_night: 5,
    thursday: 7,
    friday: 8,
    saturday: 4,
  };
  for (const [dayKey, kalakiniDigit] of Object.entries(expectedKalakini)) {
    assert(THAKSA_DAYS[dayKey], 'Missing THAKSA_DAYS.' + dayKey);
    assertEqual(THAKSA_DAYS[dayKey].kalakini, kalakiniDigit, dayKey + ' kalakini');
  }
  assertEqual(THAKSA_DAYS.sunday.si, 4, 'sunday si');
  assertEqual(THAKSA_DAYS.sunday.det, 3, 'sunday det');
  assertEqual(THAKSA_DAYS.sunday.montri, 8, 'sunday montri');
  assertEqual(THAKSA_DAYS.wednesday_night.boriwan, 8, 'wednesday_night boriwan');
  assertEqual(THAKSA_DAYS.wednesday_night.si, 2, 'wednesday_night si');
});

test('Track 2: normalizeThaiPhone handles formatting, +66/66 country code, and rejects invalid numbers', () => {
  const p1 = normalizeThaiPhone('081-234-5678');
  assertEqual(p1.ok, true, '081-234-5678 should pass');
  assertEqual(p1.digits, '0812345678');
  assertEqual(p1.prefix3, '081');
  assertEqual(p1.last7, '2345678');

  const p2 = normalizeThaiPhone('+66812345678');
  assertEqual(p2.ok, true, '+66812345678 should normalize');
  assertEqual(p2.digits, '0812345678');

  const p3 = normalizeThaiPhone('+66 92-345-6789');
  assertEqual(p3.ok, true, '+66 92-345-6789 should normalize');
  assertEqual(p3.digits, '0923456789');

  const p4 = normalizeThaiPhone('66612345678');
  assertEqual(p4.ok, true, '66612345678 should normalize');
  assertEqual(p4.digits, '0612345678');

  for (const invalid of ['081234567', '08123456789', '021234567', '0212345678', '0512345678', '', 'hello']) {
    const res = normalizeThaiPhone(invalid);
    assertEqual(res.ok, false, 'Expected invalid for: ' + JSON.stringify(invalid));
  }
});

test('Track 2: getThaksaDayFromBirthDate enforces 06:00 boundary & Wed Day/Night', () => {
  // 2027-01-03 is Sunday
  assertEqual(getThaksaDayFromBirthDate('2027-01-03', 'day').dayKey, 'sunday', 'Sun day');
  assertEqual(getThaksaDayFromBirthDate('2027-01-04', 'pre_0600').dayKey, 'sunday', 'Mon pre_0600 -> Sun');
  // 2027-01-06 is Wednesday
  assertEqual(getThaksaDayFromBirthDate('2027-01-06', 'day').dayKey, 'wednesday_day', 'Wed day');
  assertEqual(getThaksaDayFromBirthDate('2027-01-06', 'night').dayKey, 'wednesday_night', 'Wed night');
  assertEqual(getThaksaDayFromBirthDate('2027-01-06', 'pre_0600').dayKey, 'tuesday', 'Wed pre_0600 -> Tue');
  // 2027-01-07 is Thursday -> pre_0600 shifts to Wednesday night!
  assertEqual(getThaksaDayFromBirthDate('2027-01-07', 'pre_0600').dayKey, 'wednesday_night', 'Thu pre_0600 -> wednesday_night');
  assertEqual(getThaksaDayFromBirthDate('2027-01-07', 'day').dayKey, 'thursday', 'Thu day');

  for (const badDate of ['', '2027-13-01', '2027-02-30', 'not-a-date']) {
    assertEqual(getThaksaDayFromBirthDate(badDate, 'day').ok, false, 'Bad date rejected: ' + badDate);
  }
});

test('Track 2: calculatePhoneSums computes 10-digit + 7-digit sums and recursive single-digit roots', () => {
  // 081-999-9533 => last7 = 9+9+9+9+5+3+3 = 47 -> 4+7=11 -> 1+1=2; sum10 = 0+8+1+47 = 56 -> 5+6=11 -> 1+1=2
  const r1 = calculatePhoneSums('0819999533');
  assertEqual(r1.sum7, 47, 'sum7 = 47');
  assertEqual(r1.root7, 2, 'root7 recursive 47 -> 11 -> 2');
  assertEqual(r1.sum10, 56, 'sum10 = 56');
  assertEqual(r1.root10, 2, 'root10 recursive 56 -> 11 -> 2');
  assert(r1.sum10Info && typeof r1.sum10Info === 'object', 'sum10Info defined');
  assert(r1.sum7Info && typeof r1.sum7Info === 'object', 'sum7Info defined');
  assertNoEmojiOrLeak(JSON.stringify(r1), 'calculatePhoneSums(0819999533)');

  // 081-456-9515 => sum10 = 44 (root 8), sum7 = 35 (root 8)
  const r2 = calculatePhoneSums('0814569515');
  assertEqual(r2.sum10, 44, 'sum10 = 44');
  assertEqual(r2.root10, 8, 'root10 = 8');
  assertEqual(r2.sum7, 35, 'sum7 = 35');
  assertEqual(r2.root7, 8, 'root7 = 8');
  assert(SUM_MEANINGS && Object.keys(SUM_MEANINGS).length >= 20, 'SUM_MEANINGS populated');
});

test('Track 2: extractLast7Pairs returns 6 overlapping pairs with complete 00-99 fallback', () => {
  const sample = extractLast7Pairs('0814595154');
  assertEqual(sample.length, 6, 'Expected 6 overlapping pairs');
  assertEqual(sample.map((p) => p.pair).join(','), '45,59,95,51,15,54');

  assert(PAIR_MEANINGS && typeof PAIR_MEANINGS === 'object', 'PAIR_MEANINGS defined');
  for (let i = 0; i <= 99; i += 1) {
    const pp = String(i).padStart(2, '0');
    const pairs = extractLast7Pairs('081' + pp + '55555');
    assertEqual(pairs.length, 6, 'Length 6 for pair ' + pp);
    const first = pairs[0];
    assertEqual(first.pair, pp, 'Pair code match for ' + pp);
    assert(['good', 'neutral', 'avoid'].includes(first.grade), 'Valid grade for ' + pp + ': ' + first.grade);
    assert(typeof first.title === 'string' && first.title.length > 0, 'Missing title fallback for ' + pp);
    assert(typeof first.summary === 'string' && first.summary.length > 0, 'Missing summary fallback for ' + pp);
    assertNoEmojiOrLeak(JSON.stringify(first), 'pair:' + pp);
  }
});

test('Track 2: analyzeThaksaCompatibility checks scope (last7 vs all10) and kalakiniInLast4', () => {
  // Sunday kalakini = 6. Phone 0614595145 has '6' only in prefix 061, not in last7.
  const aLast7 = analyzeThaksaCompatibility('0614595145', 'sunday', 'last7');
  assertEqual(aLast7.kalakiniDigit, 6);
  assertEqual(aLast7.kalakiniCount, 0, 'No kalakini in last7');
  assertEqual(aLast7.kalakiniInLast4, 0);

  const aAll10 = analyzeThaksaCompatibility('0614595145', 'sunday', 'all10');
  assertEqual(aAll10.kalakiniCount, 1, '1 kalakini in all10');

  // Phone 0814595164 has '6' in last 4 digits.
  const aTail = analyzeThaksaCompatibility('0814595164', 'sunday', 'last7');
  assertEqual(aTail.kalakiniCount, 1);
  assert(aTail.kalakiniInLast4 >= 1, 'kalakiniInLast4 should be >= 1');
});

test('Track 2: scorePhoneNumber ranks auspicious number above avoid-heavy number', () => {
  const good = scorePhoneNumber('089-459-5145', { dayKey: 'sunday', goal: 'wealth', thaksaScope: 'last7' });
  const bad = scorePhoneNumber('081-001-1776', { dayKey: 'sunday', goal: 'wealth', thaksaScope: 'last7' });

  assert(good && typeof good.score === 'number' && good.score >= 0 && good.score <= 100, 'good score in 0..100');
  assert(['A+', 'B', 'C', 'avoid'].includes(good.tier), 'valid tier');
  assert(Array.isArray(good.reasons) && Array.isArray(good.warnings), 'reasons & warnings arrays');
  assert(typeof good.disclaimer === 'string' && good.disclaimer.length > 0, 'disclaimer required');
  assert(good.score > bad.score, 'Auspicious number (' + good.score + ') must outscore avoid+kalakini number (' + bad.score + ')');
  assertNoEmojiOrLeak(JSON.stringify(good), 'scorePhoneNumber(good)');

  const invalid = scorePhoneNumber('0212345678', { dayKey: 'sunday' });
  assertEqual(invalid.ok, false, 'Invalid phone should return ok: false');
});

test('Track 2: batchFilterNumbers deduplicates, filters Kalakini/avoid pairs, and reports skippedCount > 500', () => {
  const mixed = [
    '089-459-5145',
    '+66894595145', // duplicate after normalization
    '081-001-1776', // contains Sunday kalakini 6 and avoid pairs
    '0212345678',   // invalid landline
    'invalid-line',
  ].join('\n');

  const res = batchFilterNumbers(mixed, {
    dayKey: 'sunday',
    excludeKalakini: true,
    excludeAvoidPairs: true,
  });
  assert(res && Array.isArray(res.results), 'batchFilterNumbers returns results array');
  assertEqual(res.results.length, 1, 'Deduplicated + filtered should leave 1 valid clean number');
  assertEqual(res.results[0].digits, '0894595145');
  assert(Array.isArray(res.invalidLines) && res.invalidLines.length === 2, 'Should report 2 invalid lines');
  assertEqual(res.skippedCount, 0, 'Under 500 lines -> skippedCount 0');

  // Generate 525 unique numbers
  const manyLines = [];
  for (let i = 0; i < 525; i += 1) {
    manyLines.push('081' + String(1000000 + i));
  }
  const bigRes = batchFilterNumbers(manyLines.join('\n'), { dayKey: 'sunday' });
  assertEqual(bigRes.skippedCount, 25, 'Expected skippedCount === 25 for 525 lines');
  assert(bigRes.results.length <= 500, 'Processed results must not exceed 500 cap');
});

// ============================================================================
// Track 2: shared/marketing_compliance.js
// ============================================================================

test('Track 2: Playbook structures and AD_COPY_TEMPLATES are populated and emoji-free', () => {
  assert(TIKTOK_LIVE_PLAYBOOK && typeof TIKTOK_LIVE_PLAYBOOK === 'object', 'TIKTOK_LIVE_PLAYBOOK defined');
  assert(LINE_OA_PLAYBOOK && typeof LINE_OA_PLAYBOOK === 'object', 'LINE_OA_PLAYBOOK defined');
  assert(Array.isArray(OCPB_FORBIDDEN_PATTERNS) && OCPB_FORBIDDEN_PATTERNS.length >= 5, 'OCPB_FORBIDDEN_PATTERNS populated');
  assert(Array.isArray(AD_COPY_TEMPLATES) && AD_COPY_TEMPLATES.length >= 3, 'AD_COPY_TEMPLATES populated');
  assertNoEmojiOrLeak(JSON.stringify(TIKTOK_LIVE_PLAYBOOK), 'TIKTOK_LIVE_PLAYBOOK');
  assertNoEmojiOrLeak(JSON.stringify(LINE_OA_PLAYBOOK), 'LINE_OA_PLAYBOOK');
  assertNoEmojiOrLeak(JSON.stringify(AD_COPY_TEMPLATES), 'AD_COPY_TEMPLATES');
});

test('Track 2: lintAdCopy flags OCPB Section 22 claims, TikTok redirects, and MY53 rule violations', () => {
  const ocpbBad = [
    'เบอร์นี้รวยทันตาแน่นอน',
    'การันตีปลดหนี้ 100% ภายใน 7 วัน',
    'ใช้แล้วถูกหวยแน่นอน',
  ];
  for (const text of ocpbBad) {
    const res = lintAdCopy(text, 'general');
    assertEqual(res.status, 'fail', 'Expected OCPB fail for: ' + text);
    assert(Array.isArray(res.violations) && res.violations.length >= 1, 'Expected violations for: ' + text);
  }

  const tiktokBad = [
    'สนใจทักแอดไลน์ @my53 ได้เลย',
    'ดู line id หน้าโปรไฟล์แล้วทักมา',
  ];
  for (const text of tiktokBad) {
    const res = lintAdCopy(text, 'tiktok');
    assertEqual(res.status, 'fail', 'Expected TikTok redirect fail for: ' + text);
  }

  const policyBad = [
    'ซิมลงทะเบียนแล้วพร้อมใช้งานทันที',
    'กรุณาส่งรูปบัตรประชาชนมาทางแชตเพื่อเปิดเบอร์',
    'ขายแบบโอนลอยได้เลยไม่ต้องไปศูนย์',
  ];
  for (const text of policyBad) {
    const res = lintAdCopy(text, 'line');
    assertEqual(res.status, 'fail', 'Expected MY53 operating rule fail for: ' + text);
  }
});

test('Track 2: lintAdCopy negative-control disclaimers do NOT false-fail and warn when belief disclaimer missing', () => {
  const negControls = [
    'ซิมเปล่าใหม่ยังไม่ลงทะเบียน ไม่ต้องส่งรูปบัตรประชาชนมาทางแชต ลูกค้าเปิดเองผ่านแอปค่าย + ThaiD (เป็นความเชื่อส่วนบุคคล)',
    'ห้ามโอนลอย และห้ามส่งซิมที่ลงทะเบียนล่วงหน้า โอนสิทธิ์เสร็จ 100% ที่ศูนย์ก่อนส่งมอบ',
  ];
  for (const text of negControls) {
    const res = lintAdCopy(text, 'line');
    assert(res.status !== 'fail', 'Negative-control disclaimer must NOT fail: ' + text + ' -> ' + JSON.stringify(res.violations));
  }

  const missingDisclaimer = lintAdCopy('คัดเบอร์มงคลเสริมดวงผลรวมดี ตามหลักศาสตร์', 'line');
  assertEqual(missingDisclaimer.status, 'warn', 'Numerology claim without belief disclaimer should warn');
});

test('Track 2: All AD_COPY_TEMPLATES pass lintAdCopy cleanly', () => {
  for (const tpl of AD_COPY_TEMPLATES) {
    const channel = tpl.channel || 'general';
    const body = tpl.body || tpl.text || tpl.copy || '';
    assert(body.length > 0, 'Template missing copy body: ' + JSON.stringify(tpl));
    const res = lintAdCopy(body, channel);
    assertEqual(res.status, 'pass', 'Template failed lintAdCopy (' + (tpl.id || tpl.title) + '): ' + JSON.stringify(res));
  }
});

// ============================================================================
// Track 3: shared/legal_templates.js
// ============================================================================

test('Track 3: ENTITY_MODES and TEMPLATE_DEFINITIONS cover all required modes and 4 documents', () => {
  const entityStr = JSON.stringify(ENTITY_MODES);
  assertIncludes(entityStr, 'individual_40_8', 'individual_40_8 mode');
  assertIncludes(entityStr, 'juristic_company', 'juristic_company mode');

  const tplStr = JSON.stringify(TEMPLATE_DEFINITIONS);
  for (const id of ['pdpa_privacy_notice', 'sales_agreement_receipt', 'anti_mule_aoc1441_sop', 'self_activation_guide']) {
    assertIncludes(tplStr, id, 'Missing template definition: ' + id);
  }
});

test('Track 3: validateTemplateInputs validates entityType, saleMode, transferRef, taxId, and priceThb', () => {
  const okIndiv = validateTemplateInputs({
    entityType: 'individual_40_8',
    sellerName: 'MY53 Shop',
    saleMode: 'unregistered_prepaid',
    priceThb: 990,
  });
  assertEqual(okIndiv.ok, true, 'Valid individual input should pass');
  assertEqual(okIndiv.normalized.saleMode, 'unregistered_prepaid');

  const okTransfer = validateTemplateInputs({
    entityType: 'juristic_company',
    sellerName: 'MY53 Co., Ltd.',
    taxId: '0105560000001',
    vatRegistered: true,
    saleMode: 'transfer_first',
    transferRef: 'AIS-TRF-20270102-01',
    priceThb: 2500,
  });
  assertEqual(okTransfer.ok, true, 'Valid juristic transfer_first input should pass');
  assertEqual(okTransfer.normalized.saleMode, 'transfer_first');
  assertEqual(okTransfer.normalized.transferRef, 'AIS-TRF-20270102-01');

  const badTax = validateTemplateInputs({ entityType: 'juristic_company', taxId: '12345' });
  assertEqual(badTax.ok, false, 'Short Tax ID must fail validation');

  const badMode = validateTemplateInputs({ entityType: 'individual_40_8', saleMode: 'pre_registered_mule' });
  assertEqual(badMode.ok, false, 'Invalid saleMode must fail validation');

  const badPrice = validateTemplateInputs({ entityType: 'individual_40_8', priceThb: -10 });
  assertEqual(badPrice.ok, false, 'Negative priceThb must fail validation');
});

test('Track 3: buildDownloadFilename produces safe deterministic .txt and .md names', () => {
  assertEqual(
    buildDownloadFilename('pdpa_privacy_notice', 'individual_40_8', 'txt'),
    'my53-pdpa_privacy_notice-individual_40_8.txt'
  );
  assertEqual(
    buildDownloadFilename('sales_agreement_receipt', 'juristic_company', 'md'),
    'my53-sales_agreement_receipt-juristic_company.md'
  );
});

test('Track 3: renderTemplateText renders all 4 templates across both entityModes & saleModes without leaks', () => {
  const templates = ['pdpa_privacy_notice', 'sales_agreement_receipt', 'anti_mule_aoc1441_sop', 'self_activation_guide'];
  const entities = ['individual_40_8', 'juristic_company'];
  const saleModes = ['unregistered_prepaid', 'transfer_first'];

  for (const templateId of templates) {
    for (const entityType of entities) {
      for (const saleMode of saleModes) {
        const out = renderTemplateText(templateId, {
          entityType,
          saleMode,
          transferRef: saleMode === 'transfer_first' ? 'TRF-CASE-88' : '',
          sellerName: entityType === 'juristic_company' ? 'MY53 Telecom Co., Ltd.' : 'MY53 Personal Shop',
          taxId: entityType === 'juristic_company' ? '0105560000001' : '',
          vatRegistered: entityType === 'juristic_company',
          priceThb: 1070,
          phoneNumber: '089-459-5145',
        });

        assert(out && typeof out === 'object', 'renderTemplateText must return object');
        assertEqual(out.id, templateId);
        assert(typeof out.title === 'string' && out.title.length > 0, templateId + ' missing title');
        assert(Array.isArray(out.sections) && out.sections.length >= 1, templateId + ' missing sections');
        assert(typeof out.plainText === 'string' && out.plainText.length > 100, templateId + ' plainText too short');
        assert(typeof out.markdownText === 'string' && out.markdownText.length > 100, templateId + ' markdownText too short');

        assertNoEmojiOrLeak(out.plainText, templateId + ':' + entityType + ':' + saleMode + ':plain');
        assertNoEmojiOrLeak(out.markdownText, templateId + ':' + entityType + ':' + saleMode + ':md');

        if (templateId === 'sales_agreement_receipt' && saleMode === 'transfer_first') {
          assertIncludes(out.plainText, 'TRF-CASE-88', 'sales_agreement_receipt transfer_first must include transferRef');
        }
      }
    }
  }

  // Specific legal/tax differentiations
  const indivReceipt = renderTemplateText('sales_agreement_receipt', {
    entityType: 'individual_40_8',
    vatRegistered: false,
    saleMode: 'unregistered_prepaid',
    priceThb: 1000,
  });
  assertIncludes(indivReceipt.plainText, '40(8)', 'Individual receipt must cite M.40(8)');
  assertIncludes(indivReceipt.plainText, 'ThaiD', 'Unregistered prepaid receipt must cite ThaiD');

  const jurisVatReceipt = renderTemplateText('sales_agreement_receipt', {
    entityType: 'juristic_company',
    vatRegistered: true,
    taxId: '0105560000001',
    saleMode: 'transfer_first',
    transferRef: 'REF-999',
    priceThb: 1070,
  });
  assertIncludes(jurisVatReceipt.plainText, '7%', 'Juristic VAT-registered receipt must reflect 7% VAT');
  assertIncludes(jurisVatReceipt.plainText, 'REF-999', 'Juristic transfer_first receipt must include transferRef');

  const jurisNoVatReceipt = renderTemplateText('sales_agreement_receipt', {
    entityType: 'juristic_company',
    vatRegistered: false,
    taxId: '0105560000001',
    priceThb: 1070,
  });
  assert(!/VAT\s*7%\s*:\s*[1-9]/i.test(jurisNoVatReceipt.plainText), 'Non-VAT juristic receipt must not charge 7% VAT amount');

  const pdpa = renderTemplateText('pdpa_privacy_notice', { entityType: 'individual_40_8' });
  assertIncludes(pdpa.plainText, 'ThaiD', 'PDPA notice must mention ThaiD self-KYC');
  assertIncludes(pdpa.plainText, 'บัตรประชาชน', 'PDPA notice must prohibit chat ID card collection');

  const sop = renderTemplateText('anti_mule_aoc1441_sop', { entityType: 'juristic_company' });
  assertIncludes(sop.plainText, '1441', 'Anti-mule SOP must reference AOC 1441');

  const guide = renderTemplateText('self_activation_guide', { entityType: 'individual_40_8' });
  assertIncludes(guide.plainText, 'myAIS', 'Self-activation guide must include myAIS');
  assertIncludes(guide.plainText, 'True', 'Self-activation guide must include True');
  assertIncludes(guide.plainText, 'ThaiD', 'Self-activation guide must include ThaiD');
  assertIncludes(guide.plainText, 'Liveness', 'Self-activation guide must include Liveness Detection');
  assertIncludes(guide.plainText, '*179*', 'Self-activation guide must include *179* Mobile Banking check');
  assertIncludes(guide.plainText, 'Whoscall', 'Self-activation guide must include Whoscall guidance');
  assertIncludes(guide.plainText, 'LINE', 'Self-activation guide must include LINE guidance');
  assertIncludes(guide.plainText, '1200', 'Self-activation guide must include NBTC 1200 hotline');

  assertIncludes(indivReceipt.plainText, 'เบอร์วน', 'Sales agreement must include recycled number clause');
  assertIncludes(indivReceipt.plainText, '7 วัน', 'Sales agreement must include 7-day claim clause');
  assertIncludes(indivReceipt.plainText, 'Mobile Banking', 'Sales agreement must include Mobile Banking match clause');
});

test('Upgrade Track 1: Checklist 8 items, tax updates, vendor script, expiry classifier & CSV round-trip', () => {
  assert(VERIFICATION_FIELD_CHECKLIST.length >= 8, 'Checklist should have >= 8 items');
  const ids = VERIFICATION_FIELD_CHECKLIST.map((x) => x.id);
  assert(ids.includes('chk_recycled_claim'), 'Checklist missing chk_recycled_claim');
  assert(ids.includes('chk_cost_bill_rule'), 'Checklist missing chk_cost_bill_rule');

  const onboardingText = JSON.stringify(ONBOARDING_COMPARISON);
  assertIncludes(onboardingText, 'ภ.ง.ด.94', 'ONBOARDING_COMPARISON must cite half-year tax filing ภ.ง.ด.94');
  assertIncludes(onboardingText, 'บัญชีพิเศษ', 'ONBOARDING_COMPARISON must cite Special Account platform reporting');

  assert(typeof VENDOR_INQUIRY_SCRIPT === 'string' && VENDOR_INQUIRY_SCRIPT.length > 100, 'VENDOR_INQUIRY_SCRIPT too short');
  assertNoEmojiOrLeak(VENDOR_INQUIRY_SCRIPT, 'VENDOR_INQUIRY_SCRIPT');
  assertIncludes(VENDOR_INQUIRY_SCRIPT, '100%', 'Vendor script must ask unregistered 100% guarantee');
  assertIncludes(VENDOR_INQUIRY_SCRIPT, 'ICCID', 'Vendor script must ask ICCID/Lot invoice');
  assertIncludes(VENDOR_INQUIRY_SCRIPT, 'เบอร์วน', 'Vendor script must ask recycled number claim');

  assertEqual(classifyActivationExpiry('2027-01-01', '2027-01-02').status, 'expired');
  assertEqual(classifyActivationExpiry('2027-01-20', '2027-01-02').status, 'critical');
  assertEqual(classifyActivationExpiry('2027-02-15', '2027-01-02').status, 'warning');
  assertEqual(classifyActivationExpiry('2027-06-01', '2027-01-02').status, 'safe');
  assertEqual(classifyActivationExpiry('not-a-date', '2027-01-02').status, 'unknown');
  assertEqual(classifyActivationExpiry('', '2027-01-02').status, 'unknown');

  assert(INVENTORY_CSV_HEADERS.includes('phone_number'), 'CSV headers missing phone_number');
  const sampleRows = [
    {
      phoneNumber: '089-456-2459',
      carrier: 'AIS',
      simIccid: 'LOT-01',
      ownershipMode: 'consignment',
      vendorName: 'Vendor "A", MBK',
      hasCostInvoice: true,
      costThb: 0,
      targetPriceThb: 2990,
      activationExpiry: '2027-01-25',
      saleStatus: 'in_stock',
      notes: 'Note with, comma and "quote"',
    },
    {
      phoneNumber: '095-645-5956',
      carrier: 'TrueMove H',
      simIccid: 'LOT-02',
      ownershipMode: 'owned',
      vendorName: 'Vendor B',
      hasCostInvoice: false,
      costThb: 1500,
      targetPriceThb: 3900,
      activationExpiry: '2027-08-01',
      saleStatus: 'reserved',
      notes: 'Clean blank SIM',
    },
  ];
  const csv = buildInventoryCsv(sampleRows, '2027-01-02');
  assert(csv.startsWith('\uFEFF'), 'CSV should include UTF-8 BOM for Thai Google Sheets/Excel');
  const parsed = parseInventoryCsv(csv);
  assertEqual(parsed.length, 2);
  assertEqual(parsed[0].phoneNumber, '089-456-2459');
  assertEqual(parsed[0].ownershipMode, 'consignment');
  assertEqual(parsed[0].vendorName, 'Vendor "A", MBK');
  assertEqual(parsed[0].notes, 'Note with, comma and "quote"');
  assertEqual(parsed[0].hasCostInvoice, true);
  assertEqual(parsed[1].hasCostInvoice, false);
  assertEqual(parsed[1].saleStatus, 'reserved');
});

test('Upgrade Track 2: CAREER_PRESETS and OCPB-verified LINE OA summary card', () => {
  const expectedKeys = ['all', 'trade', 'business_owner', 'wealth', 'creator', 'executive'];
  expectedKeys.forEach((k) => {
    assert(Boolean(CAREER_PRESETS[k]), 'Missing CAREER_PRESETS.' + k);
    assertNoEmojiOrLeak(CAREER_PRESETS[k].label, 'CAREER_PRESETS.' + k + '.label');
  });

  const tradeScore = scorePhoneNumber('089-456-2459', {
    dayKey: 'sunday',
    careerPreset: 'trade',
    thaksaScope: 'last7',
  });
  assertEqual(tradeScore.ok, true);
  assertEqual(tradeScore.careerPreset, 'trade');
  assert(tradeScore.score >= 0 && tradeScore.score <= 100, 'Score out of 0..100 range');
  assert(
    tradeScore.reasons.some((r) => r.includes('เด่นเฉพาะสายงาน')),
    'Trade preset should detect matching preferred pairs'
  );

  const summary = buildLineCustomerSummary(tradeScore, {
    carrier: 'AIS',
    priceThb: 2990,
    activationExpiry: '31 ธ.ค. 2570',
    careerPresetKey: 'trade',
  });
  assert(summary.length > 100, 'LINE summary too short');
  assertNoEmojiOrLeak(summary, 'buildLineCustomerSummary');
  assertIncludes(summary, '*179*', 'LINE summary must include *179* Mobile Banking check');
  assertIncludes(summary, 'ThaiD', 'LINE summary must include ThaiD self-activation');
  assertIncludes(summary, '2,990', 'LINE summary must format price');

  const lint = lintAdCopy(summary, 'line_oa');
  assertEqual(lint.passed, true, 'LINE summary must pass lintAdCopy(line_oa): ' + JSON.stringify(lint.violations));
  assertEqual(lint.status, 'pass', 'LINE summary must have status=pass (got ' + lint.status + '): ' + JSON.stringify(lint.warnings));
  assertEqual(lint.violations.length, 0, 'LINE summary must have 0 violations');
});

test('PR #13 Legal Audit: Price Act IB trap, PDPA 72h/ROPA, Minor <20 & Stamp Duty, ABC Scam, 9-item checklist', () => {
  const hiddenPrice = lintAdCopy('เบอร์สวย สนใจทักแชตสอบถามราคาได้เลย', 'general');
  assertEqual(hiddenPrice.passed, false, 'Hidden-price "ทักแชตสอบถามราคา" must fail Price Act rule');
  assert(
    hiddenPrice.violations.some((v) => v.id === 'price_act_hidden_ib'),
    'Expected violation id price_act_hidden_ib, got: ' + JSON.stringify(hiddenPrice.violations)
  );

  const pdpaDoc = renderTemplateText('pdpa_privacy_notice', { entityType: 'individual_40_8' });
  assertIncludes(pdpaDoc.plainText, '72 ชั่วโมง', 'PDPA notice must include 72-hour breach reporting');
  assertIncludes(pdpaDoc.plainText, 'ROPA', 'PDPA notice must include ROPA');
  assertIncludes(pdpaDoc.plainText, 'มาตรา 39', 'PDPA notice must cite PDPA Section 39');

  const receiptTransfer = renderTemplateText('sales_agreement_receipt', {
    entityType: 'juristic_company',
    saleMode: 'transfer_first',
    transferRef: 'TRF-TEST-1',
  });
  assertIncludes(receiptTransfer.plainText, '20 ปี', 'Sales agreement must cite age 20 majority rule');
  assertIncludes(receiptTransfer.plainText, 'อากรแสตมป์', 'Sales agreement transfer_first must cite POA stamp duty');

  const antiMule = renderTemplateText('anti_mule_aoc1441_sop', { entityType: 'individual_40_8' });
  assertIncludes(antiMule.plainText, 'ABC Scam', 'Anti-mule SOP must warn against ABC Scam');
  assertIncludes(antiMule.plainText, 'ลายน้ำ', 'Anti-mule SOP must recommend image watermark');

  assert(VERIFICATION_FIELD_CHECKLIST.length >= 9, 'Checklist should have >= 9 items');
  assert(
    VERIFICATION_FIELD_CHECKLIST.some((item) => item.id === 'chk_blacklist_check'),
    'Checklist must include chk_blacklist_check'
  );
});

logOut('\nSummary: ' + passed + ' passed, ' + failed + ' failed.');
if (failed > 0) {
  if (typeof process !== 'undefined' && typeof process.exit === 'function') {
    process.exit(1);
  }
  throw new Error('Unit tests failed: ' + failed + ' failure(s)');
}
