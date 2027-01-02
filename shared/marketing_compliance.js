// Pure ES Module for MY53 TikTok Live / LINE OA Playbook and OCPB Section 22 Ad Copy Linter.
// Zero DOM or Node-only imports so it runs in browser ESM, jsc -m, and Node ESM.

export const TIKTOK_LIVE_PLAYBOOK = Object.freeze({
  title: 'คู่มือทำตลาด TikTok Live & Short Video (กฎห้ามดึงออกนอกแอป)',
  summary:
    'ใช้คลิปสั้นและไลฟ์สดให้ความรู้เรื่องศาสตร์ตัวเลขเพื่อลดค่า GP Marketplace (~17%-22%+) โดยปิดยอดผ่านตะกร้า TikTok Shop เท่านั้น และไม่ชี้นำให้ออกนอกแพลตฟอร์มระหว่างไลฟ์',
  platformRules: [
    'ห้ามพูด ชูภาพ หรือขึ้นตัวอักษรคำว่า LINE ID, แอดไลน์, ทักแชตนอกแอป, เบอร์ติดต่อส่วนตัว หรือ QR Code ระหว่าง TikTok Live และในคลิปสั้น (เสี่ยงถูกตัดไลฟ์หรือแบนบัญชีถาวร)',
    'ให้ลูกค้ากดสั่งซื้อผ่านตะกร้า TikTok Shop ในไลฟ์หรือหน้าร้านเท่านั้น',
    'แนบการ์ด Thank You + คู่มือ 1 หน้า (วิธีเปิดซิมผ่านแอปค่าย + ThaiD และช่องทางบริการหลังการขาย LINE OA) ไว้ในกล่องพัสดุแทนการบอกกลางไลฟ์',
  ],
  checkoutFlow: [
    { step: 1, title: 'เปิดตะกร้า TikTok Shop', detail: 'ตั้งชื่อสินค้าชัดเจนว่าเป็นซิมเปล่าเติมเงินยังไม่ลงทะเบียน พร้อมวันหมดอายุหน้าซอง' },
    { step: 2, title: 'อธิบายเบอร์ตามหลักความเชื่อส่วนบุคคล', detail: 'วิเคราะห์ผลรวม 10 หลัก 7 หลักท้าย และคู่เลขอย่างโปร่งใส ไม่การันตีผลลัพธ์ทางการเงิน' },
    { step: 3, title: 'แพ็กซิมเปล่า + อัดวิดีโอ', detail: 'ถ่ายคลิปตอนแพ็กและแนบการ์ดคู่มือเปิดซิมผ่าน myAIS / True App + ThaiD ในกล่องทุกออเดอร์' },
    { step: 4, title: 'บริการหลังการขายหลังรับพัสดุ', detail: 'ลูกค้าสแกน QR บนการ์ดในกล่องเข้า LINE OA เพื่อสอบถามขั้นตอนยืนยันตัวตนในแอปค่าย (ห้ามขอรูปบัตรทางแชต)' },
  ],
  safeLiveFormat: [
    'เปิดช่วงไลฟ์ด้วยสาระ: สาธิตวิธีบวกผลรวม 10 หลัก vs 7 หลักท้าย และแยกทักษา 8 รอบวันเกิด',
    'ติดป้ายราคาสุทธิชัดเจนทุกรายการ (รวม VAT หรือระบุชัดตามสถานะภาษีร้านค้า)',
    'ย้ำเงื่อนไขทุกครั้ง: "ซิมเปล่าใหม่ยังไม่ลงทะเบียน ลูกค้าเปิดใช้งานเองผ่านแอปค่าย + ThaiD ปลอดภัย ไม่ต้องส่งรูปบัตรประชาชนมาทางแชต"',
  ],
  forbiddenActions: [
    'โชว์ QR Code หรือพิมพ์ LINE ID บนกระดาน/สติกเกอร์หน้าจอ TikTok Live',
    'อ้างสรรพคุณเกินจริง เช่น รวยทันตา ปลดหนี้ 100% ถูกหวยแน่นอน หรือปั้นยอดจองปลอม',
    'ขายซิมที่ลงทะเบียนชื่อผู้ขายหรือบุคคลอื่นล่วงหน้า หรือรับถ่ายบัตรลูกค้ามาเปิดให้',
  ],
});

export const LINE_OA_PLAYBOOK = Object.freeze({
  title: 'คู่มือปิดการขาย & ดูแลลูกค้าบน LINE OA (O2O & Anti-Mule SOP)',
  summary:
    'ช่องทางสื่อสารหลังการขายและปิดยอดโดยตรงสำหรับลูกค้าจากเว็บ/นามบัตรในกล่องพัสดุ โดยเน้นความโปร่งใส ตรวจชื่อบัญชีผู้โอนกันบัญชีม้า และไม่รับเอกสารบัตรทางแชต',
  richMenuTabs: [
    { id: 'birth_day', title: 'เลือกเบอร์ตามวันเกิด', detail: 'ลิงก์ไปหน้าคัดกรองตามวันเกิดและทักษา 8 รอบวัน (06:00 น.)' },
    { id: 'check_sum', title: 'เช็กผลรวม & คู่เลข', detail: 'ตรวจสอบผลรวม 10 หลัก 7 หลักท้าย และคู่เลข 6 ตำแหน่งก่อนตัดสินใจ' },
    { id: 'thaid_guide', title: 'คู่มือเปิดซิม ThaiD', detail: 'ขั้นตอน 1 หน้าสำหรับเปิดซิมผ่าน myAIS / True App + ThaiD ด้วยตนเอง' },
    { id: 'verify_bank', title: 'ตรวจบัญชีร้านก่อนโอน', detail: 'แสดงชื่อบัญชีทางการของร้านที่แยกขาดจากบัญชีส่วนตัวและบริษัทตู้ Vending' },
  ],
  chatClosingSop: [
    { step: 1, title: 'เช็กสต็อกและวันหมดอายุหน้าซอง', detail: 'ยืนยันหมายเลข เครือข่าย และวันหมดอายุการเปิดใช้งาน (Activation Expiry) ก่อนรับจองทุกครั้ง' },
    { step: 2, title: 'แจ้งราคาสุทธิและโหมดส่งมอบชัดเจน', detail: 'ระบุว่าเป็น "ซิมเปล่าใหม่ยังไม่ลงทะเบียน" หรือกรณีเปลี่ยนชื่อรายเดือนต้อง "โอนกรรมสิทธิ์/สิทธิการใช้เสร็จ 100% ที่ศูนย์บริการก่อนส่งมอบ"' },
    { step: 3, title: 'ตรวจชื่อบัญชีผู้โอนให้ตรงผู้ซื้อ', detail: 'แจ้งลูกค้าล่วงหน้าว่าชื่อบัญชีผู้โอนต้องตรงกับชื่อผู้สั่งซื้อ ปฏิเสธการรับโอนจากบุคคลที่สามที่ไม่มีหลักฐานความสัมพันธ์เพื่อลดความเสี่ยงบัญชีม้า AOC 1441' },
    { step: 4, title: 'ล็อกกฎห้ามส่งรูปบัตรทางแชต', detail: 'ย้ำชัดว่าลูกค้าไม่ต้องส่งรูปบัตรประชาชนหรือหน้าตรงมาทางแชต ให้ลูกค้ายืนยันตัวตนในแอปค่ายมือถือ + ThaiD หรือที่ศูนย์บริการโดยตรง' },
    { step: 5, title: 'ส่งพัสดุ + อัดวิดีโอ + คู่มือ 1 หน้า', detail: 'แพ็กซิมพร้อมคู่มือเปิดซิม 1 หน้า บันทึกวิดีโอตอนแพ็ก (รองรับมาตรการ COD ส่งดี) และเก็บหลักฐานการขายอย่างน้อย 5 ปี' },
  ],
  pdpaGuardrails: [
    'เก็บเฉพาะชื่อ-นามสกุลผู้รับ ที่อยู่จัดส่ง เบอร์ติดต่อ และสลิปยืนยันชื่อผู้โอนตามฐานสัญญา',
    'ห้ามขอภาพถ่ายหน้าบัตรประชาชน ด้านหลังบัตร (Laser Code) หรือวิดีโอ/ภาพใบหน้าลูกค้าทาง LINE OA',
  ],
});

const IMMEDIATE_NEGATION_PREFIXES = [
  'ไม่มีนโยบาย',
  'ไม่มีการ',
  'ไม่ต้อง',
  'ไม่ใช่',
  'ไม่เคย',
  'ไม่ขาย',
  'ไม่มี',
  'ห้าม',
  'อย่า',
  'งด',
  'ปลอด',
  'ไม่',
];

const IMMEDIATE_NEGATION_RE = new RegExp(
  `(?:${IMMEDIATE_NEGATION_PREFIXES.join('|')})[ \\t]?$`
);

const SINGLE_THAI_GRAPHEME =
  '[\\u0E01-\\u0E30\\u0E32\\u0E33\\u0E40-\\u0E46][\\u0E31\\u0E34-\\u0E3A\\u0E47-\\u0E4E]*';
const SINGLE_CHAR_TOKEN = `(?:${SINGLE_THAI_GRAPHEME}|[A-Za-z])`;
const SPACED_TEXT_RUN_RE = new RegExp(
  `(^|[\\s\\n"'(\\[])((?:${SINGLE_CHAR_TOKEN}[ \\t]+){2,}${SINGLE_CHAR_TOKEN})(?=[\\s\\n"'.,!?;\\)\\]]|$)`,
  'g'
);

export const OCPB_FORBIDDEN_PATTERNS = Object.freeze([
  // 1. OCPB Section 22 & Section 47 exaggerated / unprovable claims
  {
    id: 'ocpb_rich_instant',
    category: 'ocpb_exaggerated',
    lawRef: 'พ.ร.บ. คุ้มครองผู้บริโภค พ.ศ. 2522 ม.22 & ม.47',
    label: 'อ้างสรรพคุณร่ำรวยทันที/เกินจริง',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:รวยทันตา|รวยแน่นอน|รวยชัวร์|รวยร้อยเปอร์เซ็นต์|รวย\\s*100\\s*%)',
    suggestion: 'เปลี่ยนเป็นการอธิบายความหมายเชิงสถิติ/ศาสตร์ตัวเลข และระบุว่าเป็นความเชื่อส่วนบุคคล',
  },
  {
    id: 'ocpb_debt_lottery',
    category: 'ocpb_exaggerated',
    lawRef: 'พ.ร.บ. คุ้มครองผู้บริโภค พ.ศ. 2522 ม.22 & ม.47',
    label: 'การันตีปลดหนี้/ถูกหวย/รายได้แน่นอน',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:ปลดหนี้\\s*100\\s*%|ถูกหวยแน่นอน|ถูกหวย\\s*100\\s*%|การันตีรายได้|การันตีผลลัพธ์|รับประกันรวย)',
    suggestion: 'ห้ามรับประกันผลลัพธ์ทางการเงินหรือโชคลาภ ให้ใช้คำอธิบายเชิงแนวโน้มและความเชื่อส่วนบุคคล',
  },
  {
    id: 'ocpb_life_miracle',
    category: 'ocpb_exaggerated',
    lawRef: 'พ.ร.บ. คุ้มครองผู้บริโภค พ.ศ. 2522 ม.22 & ม.47',
    label: 'อ้างพลิกชีวิต/แก้กรรม/รักษาโรค',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:พลิกชีวิต\\s*100\\s*%|เปลี่ยนชีวิตทันที|แก้กรรม|รักษาโรค|หายขาดแน่นอน)',
    suggestion: 'หลีกเลี่ยงข้อความด้านสุขภาพ กฎแห่งกรรม หรือการการันตีเปลี่ยนชีวิต',
  },
  {
    id: 'ocpb_fake_superlative',
    category: 'ocpb_exaggerated',
    lawRef: 'พ.ร.บ. คุ้มครองผู้บริโภค พ.ศ. 2522 ม.22 & พ.ร.บ. คอมฯ ม.14(1)',
    label: 'อ้างอันดับ 1 หรือรีวิว 100% เกินพิสูจน์',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:อันดับ\\s*1\\s*ตลอดกาล|รีวิว\\s*100\\s*%\\s*จริงทุกคน|เห็นผลทุกคน\\s*100\\s*%)',
    suggestion: 'ใช้ข้อเท็จจริงที่พิสูจน์ได้ เช่น จำนวนเลขในสต็อกหรือเงื่อนไขการรับประกันซิมใช้งานได้จริง',
  },

  // 2. TikTok anti-redirect rules (active when channel === 'tiktok')
  {
    id: 'tiktok_line_redirect',
    category: 'tiktok_redirect',
    lawRef: 'กติกา TikTok Live / TikTok Shop Anti-Redirect',
    label: 'ชักชวนแอด LINE หรือแสดง LINE ID บน TikTok',
    severity: 'fail',
    channels: ['tiktok'],
    regexSource: '(?:แอดไลน์|ทักไลน์|ไลน์ไอดี|add\\s*line|line\\s*id|id\\s*line|line\\s*@|@\\s*line|dm\\s*line|ทักแชตนอกแอป|line\\s*official)',
    suggestion: 'บน TikTok ให้ปิดการขายผ่านตะกร้า TikTok Shop และแนบการ์ด LINE OA ในกล่องพัสดุหลังส่งมอบแทน',
  },
  {
    id: 'tiktok_off_platform_pay',
    category: 'tiktok_redirect',
    lawRef: 'กติกา TikTok Live / TikTok Shop Anti-Redirect',
    label: 'ชักชวนโอนตรงหรือสแกน QR นอกระบบในไลฟ์',
    severity: 'fail',
    channels: ['tiktok'],
    regexSource: '(?:qr\\s*ในไลฟ์|โอนตรงนอกระบบ|โอนนอกระบบ|ทักมาซื้อนอกแอป)',
    suggestion: 'ให้ลูกค้าชำระเงินผ่านระบบตะกร้า TikTok Shop เพื่อป้องกันการถูกระงับไลฟ์',
  },

  // 3. MY53 Locked Operating Rules & Thai Telecom / PDPA statutes
  {
    id: 'ops_pre_registered_sim',
    category: 'illegal_sim_ops',
    lawRef: 'พ.ร.ก. อาชญากรรมทางเทคโนโลยี 2566/2568 & กฎเหล็ก MY53',
    label: 'สื่อถึงการขายซิมที่ลงทะเบียนล่วงหน้าแล้ว',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:ซิมลงทะเบียนแล้ว|ลงทะเบียนพร้อมใช้|พร้อมใช้ไม่ต้องเปิด|เปิดเบอร์ให้แล้ว|ลงทะเบียนให้ฟรี)',
    suggestion: 'ต้องขายเป็นซิมเปล่าใหม่ที่ยังไม่ลงทะเบียน ให้ลูกค้าเปิดเองผ่านแอปค่าย + ThaiD หรือโอนชื่อเสร็จ 100% ที่ศูนย์ก่อนส่งมอบ',
  },
  {
    id: 'ops_id_card_over_chat',
    category: 'illegal_sim_ops',
    lawRef: 'PDPA ม.26 & ประกาศ กสทช. e-KYC',
    label: 'ขอรับรูปบัตรประชาชน/ภาพใบหน้าลูกค้าทางแชต',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:ส่งรูปบัตรประชาชนมาทางแชต|ส่งรูปบัตรมาทางแชต|ส่งสำเนาบัตรทางแชต|ถ่ายรูปบัตรมาให้|ส่งรูปหน้าตรงมาให้)',
    suggestion: 'ระบุว่าลูกค้าไม่ต้องส่งรูปบัตรประชาชนมาทางแชต ให้ยืนยันตัวตนผ่านแอปค่าย + ThaiD ด้วยตนเอง',
  },
  {
    id: 'ops_floating_transfer',
    category: 'illegal_sim_ops',
    lawRef: 'พ.ร.ก. อาชญากรรมทางเทคโนโลยี 2566/2568 ม.9 & ม.11',
    label: 'มีข้อความเกี่ยวข้องกับการโอนลอย',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:โอนลอย|ใบมอบอำนาจลอย|เซ็นโอนลอย)',
    suggestion: 'ห้ามโอนลอยทุกกรณี หากเป็นการเปลี่ยนชื่อต้องโอนเสร็จสมบูรณ์ 100% ที่ศูนย์บริการก่อนส่งมอบซิม',
  },
  // 4. Price Act (DIT Notification No. 70 - hidden price / IB trap)
  {
    id: 'price_act_hidden_ib',
    category: 'price_act',
    lawRef: 'พ.ร.บ. ว่าด้วยราคาสินค้าและบริการ พ.ศ. 2542 ม.28/40 & ประกาศ กกร. ฉบับที่ 70 (ปรับสูงสุด 10,000 บาท + สินบนนำจับ 25% สายด่วน 1569)',
    label: 'ห้ามโพสต์ขายโดยไม่แจ้งราคา / ให้ทัก IB สอบถามราคา',
    severity: 'fail',
    channels: ['all'],
    regexSource: '(?:ทัก(?:แชต|แชท|อินบ็อกซ์|ข้อความ|ไลน์|มา)?\\s*(?:สอบถาม|ถาม)?ราคา|ราคา\\s*(?:ทักแชต|ทัก\\s*IB|IB|DM|สอบถามในแชต)|(?:IB|DM|inbox)\\s*(?:สอบถาม|ถาม)?ราคา)',
    suggestion: 'ระบุราคาจำหน่ายและค่าจัดส่งเป็นตัวเลขอารบิคพร้อมหน่วยบาทให้ชัดเจนทุกโพสต์ (ห้ามให้ลูกค้าทักแชตถามราคาอย่างเดียว)',
  },
]);

function isNegatedMatch(text, matchIndex) {
  const before = text.slice(Math.max(0, matchIndex - 20), matchIndex);
  return IMMEDIATE_NEGATION_RE.test(before);
}

function collapseSpacedText(text) {
  return text.replace(SPACED_TEXT_RUN_RE, (_, lead, run) => lead + run.replace(/[ \t]+/g, ''));
}

const NUMEROLOGY_CLAIM_RE = /(?:เบอร์มงคล|เสริมดวง|ผลรวม|ทักษา|เรียกทรัพย์|โชคลาภ|เลขศาสตร์)/;
const DISCLAIMER_RE = /(?:ความเชื่อส่วนบุคคล|ศาสตร์ตัวเลข)/;

export function lintAdCopy(text, channel = 'general') {
  const normalizedChannel = ['general', 'tiktok', 'line_oa', 'marketplace'].includes(channel)
    ? channel
    : 'general';
  const input = typeof text === 'string' ? text : String(text || '');
  const trimmed = input.trim();

  if (!trimmed) {
    return {
      status: 'warn',
      passed: false,
      channel: normalizedChannel,
      violations: [],
      warnings: [
        {
          id: 'empty_text',
          message: 'กรุณากรอกข้อความโฆษณา สคริปต์ไลฟ์ หรือข้อความปิดการขายเพื่อตรวจสอบ',
        },
      ],
      summary: 'ยังไม่มีข้อความสำหรับตรวจสอบ',
    };
  }

  const violations = [];
  const warnings = [];
  const collapsedInput = collapseSpacedText(input);
  const matchedRuleIds = new Set();

  for (const rule of OCPB_FORBIDDEN_PATTERNS) {
    const appliesToChannel =
      rule.channels.includes('all') || rule.channels.includes(normalizedChannel);
    if (!appliesToChannel) continue;

    const re = new RegExp(rule.regexSource, 'gi');
    let match;
    while ((match = re.exec(input)) !== null) {
      if (isNegatedMatch(input, match.index)) {
        continue;
      }
      matchedRuleIds.add(rule.id);
      violations.push({
        id: rule.id,
        category: rule.category,
        lawRef: rule.lawRef,
        label: rule.label,
        matchedText: match[0],
        index: match.index,
        suggestion: rule.suggestion,
      });
    }

    if (
      !matchedRuleIds.has(rule.id) &&
      (rule.category === 'ocpb_exaggerated' || rule.category === 'illegal_sim_ops') &&
      collapsedInput !== input
    ) {
      const collapsedRe = new RegExp(rule.regexSource, 'gi');
      let collapsedMatch;
      while ((collapsedMatch = collapsedRe.exec(collapsedInput)) !== null) {
        if (isNegatedMatch(collapsedInput, collapsedMatch.index)) {
          continue;
        }
        matchedRuleIds.add(rule.id);
        violations.push({
          id: rule.id,
          category: rule.category,
          lawRef: rule.lawRef,
          label: rule.label,
          matchedText: collapsedMatch[0],
          index: collapsedMatch.index,
          suggestion: rule.suggestion,
        });
        break;
      }
    }
  }

  if (NUMEROLOGY_CLAIM_RE.test(input) && !DISCLAIMER_RE.test(input)) {
    warnings.push({
      id: 'missing_belief_disclaimer',
      message:
        'พบคำเกี่ยวกับเลขศาสตร์/เบอร์มงคล แต่ยังไม่พบคำระบุ "ความเชื่อส่วนบุคคล" หรือ "ศาสตร์ตัวเลข" แนะนำให้ใส่กำกับตามแนวทาง สคบ. ม.22',
    });
  }

  let status = 'pass';
  if (violations.length > 0) {
    status = 'fail';
  } else if (warnings.length > 0) {
    status = 'warn';
  }

  const summary =
    status === 'pass'
      ? 'ผ่านเกณฑ์ตรวจสอบ สคบ. ม.22, กติกาช่องทาง และกฎเหล็ก MY53'
      : status === 'warn'
        ? `ไม่มีคำต้องห้ามร้ายแรง แต่มีคำแนะนำเพิ่มเติม ${warnings.length} ข้อ`
        : `พบจุดเสี่ยงที่ต้องแก้ไข ${violations.length} รายการ`;

  return {
    status,
    passed: violations.length === 0,
    channel: normalizedChannel,
    violations,
    warnings,
    summary,
  };
}

export const AD_COPY_TEMPLATES = Object.freeze([
  {
    id: 'tiktok_live_opening',
    channel: 'tiktok',
    channelLabel: 'TikTok Live',
    title: 'สคริปต์เปิดไลฟ์ TikTok (ให้ความรู้เลขศาสตร์ + ปิดยอดผ่านตะกร้า)',
    body:
      'สวัสดีครับ/ค่ะ ไลฟ์นี้มาคัดซิมเบอร์มงคลตามหลักศาสตร์ตัวเลขและทักษาวันเกิดเพื่อเป็นความเชื่อส่วนบุคคล ซิมทุกใบในตะกร้า TikTok Shop เป็นซิมเปล่าเติมเงินใหม่ที่ยังไม่เคยลงทะเบียน ลูกค้าสามารถเปิดใช้งานด้วยตนเองผ่านแอป myAIS หรือ True App ร่วมกับ ThaiD ได้เลย ไม่ต้องส่งรูปบัตรประชาชนมาทางแชต และห้ามโอนลอยทุกกรณี สามารถกดดูรายละเอียดเบอร์และราคาสุทธิในตะกร้าด้านล่างได้เลยครับ/ค่ะ',
  },
  {
    id: 'tiktok_short_caption',
    channel: 'tiktok',
    channelLabel: 'TikTok Short Video',
    title: 'แคปชั่นคลิปสั้น TikTok (สอนอ่านผลรวม 10 หลัก vs 7 หลักท้าย)',
    body:
      'วิธีอ่านผลรวมเบอร์โทรศัพท์แบบเข้าใจง่ายทั้ง 10 หลักและ 7 หลักท้าย ตามศาสตร์ตัวเลขและความเชื่อส่วนบุคคล ใครอยากเช็กเบอร์ที่เหมาะกับวันเกิดหรือเลือกซิมเปล่าใหม่ยังไม่ลงทะเบียนเพื่อเปิดใช้งานเองผ่านแอปค่าย + ThaiD สามารถกดดูรายละเอียดในตะกร้า TikTok Shop ของช่องได้เลย (ไม่ต้องส่งรูปบัตรประชาชนทางแชต)',
  },
  {
    id: 'line_oa_broadcast',
    channel: 'line_oa',
    channelLabel: 'LINE OA',
    title: 'ข้อความปิดการขายและยืนยันความโปร่งใสบน LINE OA',
    body:
      'สรุปรายการเบอร์ที่เลือกตามศาสตร์ตัวเลขและความเชื่อส่วนบุคคล: ซิมชุดนี้เป็นซิมเปล่าเติมเงินใหม่ยังไม่ลงทะเบียน พร้อมวันหมดอายุหน้าซองชัดเจน ลูกค้าไม่ต้องส่งรูปบัตรประชาชนมาทางแชต สามารถเปิดเบอร์ด้วยตนเองผ่านแอปค่ายและ ThaiD ตามคู่มือในกล่องได้ทันที ทั้งนี้เพื่อป้องกันบัญชีม้า ชื่อบัญชีผู้โอนต้องตรงกับชื่อผู้สั่งซื้อ และร้านไม่มีนโยบายโอนลอยทุกกรณีครับ/ค่ะ',
  },
  {
    id: 'marketplace_listing',
    channel: 'marketplace',
    channelLabel: 'Shopee / Lazada / Web',
    title: 'รายละเอียดสินค้าหน้าร้านออนไลน์ (ซิมเปล่าคัดเบอร์)',
    body:
      'ซิมเปล่าเติมเงินใหม่ยังไม่ลงทะเบียน (New Unregistered Prepaid SIM) คัดแยกตามศาสตร์ตัวเลขและทักษาวันเกิดเพื่อความเชื่อส่วนบุคคล แสดงผลรวม 10 หลัก 7 หลักท้าย และวันหมดอายุหน้าซองชัดเจน ลูกค้าสามารถสแกนเปิดใช้งานเองได้ง่ายผ่าน myAIS หรือ True App ร่วมกับ ThaiD ที่บ้าน ไม่ต้องส่งรูปบัตรประชาชนมาทางแชต หากเป็นเบอร์รายเดือนจะนัดโอนสิทธิ์ที่ศูนย์บริการให้เสร็จสมบูรณ์ก่อนส่งมอบ ห้ามโอนลอย 100%',
  },
]);
