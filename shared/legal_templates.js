// Pure ES module for MY53 Track 3 legal and operational document templates.
// Zero DOM or Node-only imports so it runs in browser ESM, JavaScriptCore (jsc -m), and Node ESM.

export const ENTITY_MODES = {
  individual_40_8: {
    id: 'individual_40_8',
    label: 'บุคคลธรรมดา (ภาษีเงินได้ ม.40(8))',
    shortLabel: 'บุคคลธรรมดา ม.40(8)',
    registrationNote: 'จดทะเบียนพาณิชย์อิเล็กทรอนิกส์ภายใน 30 วัน (ค่าธรรมเนียม 50 บาท)',
    taxCategoryNote: 'เงินได้พึงประเมินประเภท ม.40(8) (ขายสินค้า: ซิมเปล่า / สิทธิการใช้เลขหมาย) หักค่าใช้จ่ายเหมา 60% หรือตามจริงเมื่อมีบิลต้นทุนครบ — ไม่รวมกับค่านายหน้า ม.40(2)',
    vatDefaultNote: 'ค่าเริ่มต้นไม่จดทะเบียน VAT (รายได้ไม่เกิน 1,800,000 บาท/ปี); หากรายได้เกิน 1.8 ล้านบาท/ปี ต้องจด ภ.พ.01 ภายใน 30 วันและแยก VAT 7%',
    whtNote: 'การขายซิมการ์ด/สิทธิการใช้เลขหมายให้ผู้ซื้อนิติบุคคลถือเป็นการขายสินค้า (หัก ณ ที่จ่าย 0%); กรณีรับค่าบริการหรือค่านายหน้าแยกต่างหากจึงเข้าข่ายหัก ณ ที่จ่าย 3%',
  },
  juristic_company: {
    id: 'juristic_company',
    label: 'นิติบุคคล (บริษัทจำกัด / ห้างหุ้นส่วนจำกัด)',
    shortLabel: 'นิติบุคคล (บจก./หจก.)',
    registrationNote: 'ตรวจสอบวัตถุประสงค์ DBD ข้อ 3 (ค้าปลีก-ส่งอุปกรณ์สื่อสาร/ซิมการ์ด) และเตรียมหนังสือมอบอำนาจ/ผู้มีอำนาจลงนามกรณีโอนสิทธิ์ที่ศูนย์บริการ',
    taxCategoryNote: 'คำนวณกำไรสุทธิเสียภาษีเงินได้นิติบุคคล (CIT ตามเกณฑ์ SME) พร้อมแยกสต็อกและบัญชีรายรับ-รายจ่ายออกจากบริษัทตู้ Vending เดิมอย่างชัดเจน',
    vatDefaultNote: 'หากจดทะเบียนภาษีมูลค่าเพิ่ม (ภ.พ.20) ต้องแสดงมูลค่าฐานภาษี + VAT 7% บนใบกำกับภาษีจากราคาขายเบอร์มงคลเต็มจำนวน',
    whtNote: 'การขายซิมการ์ด/สิทธิการใช้เลขหมายถือเป็นการขายสินค้า (WHT 0%); หากออกบิลเป็นค่าบริการหรือค่านายหน้าให้ระบุแยกชัดเจน (WHT 3%)',
  },
};

export const SALE_MODES = {
  unregistered_prepaid: {
    id: 'unregistered_prepaid',
    label: 'ซิมเปล่าเติมเงินที่ยังไม่ลงทะเบียน (ลูกค้าเปิดเองผ่านแอปค่าย + ThaiD)',
    shortLabel: 'ซิมเปล่า (ลูกค้าเปิดเอง + ThaiD)',
    deliveryRule: 'ส่งมอบซิมเปล่าในซองที่ยังไม่เคยลงทะเบียนในชื่อผู้ขายหรือบุคคลอื่นมาก่อน ให้ลูกค้ายืนยันตัวตนเปิดเบอร์ด้วยตนเองผ่านแอปค่าย + ThaiD หรือหน้าร้านที่มี Smart Card Reader',
  },
  transfer_first: {
    id: 'transfer_first',
    label: 'โอนเปลี่ยนชื่อเสร็จสมบูรณ์ 100% ที่ศูนย์บริการก่อนส่งมอบ (100% Transfer-First)',
    shortLabel: 'โอนชื่อเสร็จ 100% ก่อนส่งมอบ',
    deliveryRule: 'รับชำระเงิน -> ดำเนินการโอนเปลี่ยนชื่อผู้ถือครองเลขหมายเป็นชื่อผู้ซื้อที่ศูนย์บริการค่ายมือถือให้เสร็จสมบูรณ์ 100% -> จึงส่งมอบซิมการ์ดพร้อมเลขอ้างอิงการโอนสิทธิ์',
  },
};

export const TEMPLATE_DEFINITIONS = {
  pdpa_privacy_notice: {
    id: 'pdpa_privacy_notice',
    title: 'ประกาศความเป็นส่วนตัว (PDPA Privacy Notice)',
    shortTitle: '1. ประกาศ PDPA ร้านค้า',
    badge: 'PDPA ม.24 & ม.26',
    summary: 'เก็บข้อมูลเท่าที่จำเป็นสำหรับการจัดส่งและการกันบัญชีม้า พร้อมข้อห้ามเด็ดขาดเรื่องการรับภาพบัตรประชาชน/ใบหน้าลูกค้าทางแชต และกำหนดอายุเก็บรักษา 5 ปี',
    printNote: 'เหมาะสำหรับแนบลิงก์หน้าเว็บ, LINE OA และข้อความยืนยันคำสั่งซื้อ',
  },
  sales_agreement_receipt: {
    id: 'sales_agreement_receipt',
    title: 'สัญญาซื้อขายสิทธิการใช้เลขหมาย & ใบเสร็จรับเงิน / ใบกำกับภาษี',
    shortTitle: '2. สัญญาซื้อขาย & ใบเสร็จ',
    badge: 'ม.40(8) / นิติบุคคล + VAT',
    summary: 'ปรับหัวเอกสารและตารางภาษีอัตโนมัติระหว่างบุคคลธรรมดา ม.40(8) กับนิติบุคคล, แยกฐานภาษี + VAT 7%, หมายเหตุ WHT, และรองรับทั้งซิมเปล่าและ Transfer-First',
    printNote: 'ใช้เป็นหลักฐานประกอบการจัดส่งและการลงบัญชีต้นทุน-รายได้',
  },
  anti_mule_aoc1441_sop: {
    id: 'anti_mule_aoc1441_sop',
    title: 'ขั้นตอนปฏิบัติงาน (SOP) ตรวจชื่อบัญชีผู้โอน กันบัญชีม้า & มาตรการ AOC 1441',
    shortTitle: '3. SOP กันบัญชีม้า & AOC 1441',
    badge: 'ปปง. / AOC 1441 กด 2',
    summary: 'คู่มือปฏิบัติงานภายใน 5 ระยะ: แจ้งเกณฑ์ชื่อบัญชีตรงผู้ซื้อ, ตรวจสลิปและคัดกรองรายการเสี่ยง, แยกบัญชีจากตู้ Vending, เก็บหลักฐาน 5 ปี และขั้นตอนโทร AOC 1441 กด 2',
    printNote: 'ใช้เป็นมาตรฐานปฏิบัติงานประจำร้านและชุดเอกสารชี้แจงกรณีฉุกเฉิน',
  },
  self_activation_guide: {
    id: 'self_activation_guide',
    title: 'คู่มือ 1 หน้า สำหรับลูกค้าเปิดใช้งานซิมเติมเงินด้วยตนเอง (myAIS / True / dtac + ThaiD)',
    shortTitle: '4. คู่มือเปิดซิม 1 หน้า (A4)',
    badge: 'พิมพ์แนบกล่อง A4 1 หน้า',
    summary: 'ใบแนบพัสดุ 1 หน้า A4 สำหรับลูกค้าเปิดใช้งานซิมด้วยตนเองผ่าน myAIS หรือ True App (True & dtac) + ThaiD / Liveness Detection พร้อมโควตา กสทช. และทางเลือกศูนย์บริการ',
    printNote: 'จัดรูปแบบกะทัดรัดสำหรับพิมพ์ A4 แนวตั้ง 1 หน้าแนบในกล่องพัสดุ',
  },
};

export const DEFAULT_TEMPLATE_INPUTS = {
  entityType: 'individual_40_8',
  saleMode: 'unregistered_prepaid',
  transferRef: '',
  sellerName: '',
  taxId: '',
  branchCode: 'สำนักงานใหญ่',
  sellerAddress: '',
  contactChannel: '',
  bankName: '',
  bankAccountName: '',
  vatRegistered: false,
  buyerName: '',
  buyerContact: '',
  buyerAddress: '',
  phoneNumber: '',
  carrier: 'AIS',
  simIccid: '',
  activationExpiry: '',
  priceThb: '',
  docDate: '',
  receiptNo: '',
};

function cleanStr(value, maxLen = 280) {
  if (value === null || value === undefined) return '';
  const s = String(value).replace(/\u0000/g, '').trim();
  return s.length > maxLen ? s.slice(0, maxLen) : s;
}

function parseBool(value, fallback = false) {
  if (typeof value === 'boolean') return value;
  if (value === 'true') return true;
  if (value === 'false') return false;
  return fallback;
}

const MAX_PRICE_THB = 1000000000; // 1e9 THB upper bound prevents Math.round(x * 100) overflow to Infinity

export function validateTemplateInputs(inputs = {}) {
  const src = inputs && typeof inputs === 'object' && !Array.isArray(inputs) ? inputs : {};
  const errors = [];

  let entityType = cleanStr(src.entityType, 40) || 'individual_40_8';
  if (!Object.prototype.hasOwnProperty.call(ENTITY_MODES, entityType)) {
    errors.push('รูปแบบผู้ประกอบการ (entityType) ไม่ถูกต้อง ต้องเป็น individual_40_8 หรือ juristic_company');
    entityType = 'individual_40_8';
  }

  let saleMode = cleanStr(src.saleMode, 40) || 'unregistered_prepaid';
  if (!Object.prototype.hasOwnProperty.call(SALE_MODES, saleMode)) {
    errors.push('รูปแบบการส่งมอบซิม (saleMode) ไม่ถูกต้อง ต้องเป็น unregistered_prepaid หรือ transfer_first');
    saleMode = 'unregistered_prepaid';
  }

  const rawTaxId = cleanStr(src.taxId, 32);
  if (rawTaxId && !/^\d{13}$/.test(rawTaxId)) {
    errors.push('เลขประจำตัวผู้เสียภาษี (Tax ID) ต้องเป็นตัวเลข 13 หลักติดกัน (ไม่ใส่ขีด)');
  }

  let priceThb = null;
  if (src.priceThb !== undefined && src.priceThb !== null && String(src.priceThb).trim() !== '') {
    if (typeof src.priceThb === 'boolean' || Array.isArray(src.priceThb) || typeof src.priceThb === 'object') {
      errors.push('ราคาขาย (บาท) ต้องเป็นตัวเลขระหว่าง 0 ถึง 1,000,000,000');
    } else {
      const parsedPrice = Number(src.priceThb);
      if (!Number.isFinite(parsedPrice) || parsedPrice < 0 || parsedPrice > MAX_PRICE_THB) {
        errors.push('ราคาขาย (บาท) ต้องเป็นตัวเลขระหว่าง 0 ถึง 1,000,000,000');
      } else {
        const rounded = Math.round(parsedPrice * 100) / 100;
        if (!Number.isFinite(rounded)) {
          errors.push('ราคาขาย (บาท) เกินขอบเขตการคำนวณที่รองรับ');
        } else {
          priceThb = rounded;
        }
      }
    }
  }

  let vatRegistered = false;
  if (src.vatRegistered !== undefined && src.vatRegistered !== null && src.vatRegistered !== '') {
    if (typeof src.vatRegistered !== 'boolean' && src.vatRegistered !== 'true' && src.vatRegistered !== 'false') {
      errors.push('สถานะจดทะเบียน VAT (vatRegistered) ต้องเป็นค่า boolean');
    } else {
      vatRegistered = parseBool(src.vatRegistered, false);
    }
  }

  const normalized = {
    entityType,
    saleMode,
    transferRef: cleanStr(src.transferRef, 140),
    sellerName: cleanStr(src.sellerName, 160),
    taxId: rawTaxId,
    branchCode: cleanStr(src.branchCode, 60) || 'สำนักงานใหญ่',
    sellerAddress: cleanStr(src.sellerAddress, 260),
    contactChannel: cleanStr(src.contactChannel, 160),
    bankName: cleanStr(src.bankName, 80),
    bankAccountName: cleanStr(src.bankAccountName, 160),
    vatRegistered,
    buyerName: cleanStr(src.buyerName, 160),
    buyerContact: cleanStr(src.buyerContact, 140),
    buyerAddress: cleanStr(src.buyerAddress, 260),
    phoneNumber: cleanStr(src.phoneNumber, 32),
    carrier: cleanStr(src.carrier, 40) || 'AIS',
    simIccid: cleanStr(src.simIccid, 64),
    activationExpiry: cleanStr(src.activationExpiry, 64),
    priceThb,
    docDate: cleanStr(src.docDate, 40),
    receiptNo: cleanStr(src.receiptNo, 60),
  };

  return {
    ok: errors.length === 0,
    errors,
    normalized,
  };
}

export function buildDownloadFilename(templateId, entityType = 'individual_40_8', ext = 'txt') {
  if (!Object.prototype.hasOwnProperty.call(TEMPLATE_DEFINITIONS, templateId)) {
    throw new Error(`Unknown templateId: ${String(templateId)}`);
  }
  if (!Object.prototype.hasOwnProperty.call(ENTITY_MODES, entityType)) {
    throw new Error(`Unknown entityType: ${String(entityType)}`);
  }
  if (ext !== 'txt' && ext !== 'md') {
    throw new Error(`Unsupported file extension: ${String(ext)}`);
  }
  return `my53-${templateId}-${entityType}.${ext}`;
}

function valOrPlaceholder(value, placeholder) {
  const s = cleanStr(value, 300);
  return s || placeholder;
}

function formatThb(amount) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return '0.00';
  return n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function buildPricingLines(normalized) {
  if (normalized.priceThb === null) {
    if (normalized.vatRegistered) {
      return [
        '- ราคาขายสุทธิรวมภาษีมูลค่าเพิ่ม (VAT 7%): [ระบุจำนวนเงิน (บาท)]',
        '- มูลค่าสินค้าก่อนภาษีมูลค่าเพิ่ม: [คำนวณจากยอดขาย / 1.07]',
        '- ภาษีมูลค่าเพิ่ม (VAT 7%): [คำนวณ 7% จากฐานภาษี]',
        '- ยอดรับชำระสุทธิ: [ระบุจำนวนเงิน (บาท)]',
      ];
    }
    return [
      '- ราคาขายสินค้า (ไม่จดทะเบียน VAT): [ระบุจำนวนเงิน (บาท)]',
      '- ภาษีมูลค่าเพิ่ม (VAT 7%): 0.00 บาท (ผู้ประกอบการยังไม่ได้จดทะเบียน VAT เนื่องจากรายได้ไม่เกินเกณฑ์ 1,800,000 บาท/ปี)',
      '- ยอดรับชำระสุทธิ: [ระบุจำนวนเงิน (บาท)]',
    ];
  }

  const total = normalized.priceThb;
  if (normalized.vatRegistered) {
    const base = Math.round((total / 1.07) * 100) / 100;
    const vat = Math.round((total - base) * 100) / 100;
    return [
      `- มูลค่าสินค้า/สิทธิการใช้เลขหมาย (ก่อน VAT): ${formatThb(base)} บาท`,
      `- ภาษีมูลค่าเพิ่ม (VAT 7%): ${formatThb(vat)} บาท`,
      `- ยอดรับชำระสุทธิรวม VAT 7%: ${formatThb(total)} บาท`,
    ];
  }

  return [
    `- ราคาขายสินค้า/สิทธิการใช้เลขหมาย: ${formatThb(total)} บาท`,
    '- ภาษีมูลค่าเพิ่ม (VAT): ไม่มี (ผู้ประกอบการไม่ได้จดทะเบียนภาษีมูลค่าเพิ่ม)',
    `- ยอดรับชำระสุทธิ: ${formatThb(total)} บาท`,
  ];
}

function renderPdpaTemplate(n, entityMeta, saleMeta) {
  const sellerName = valOrPlaceholder(n.sellerName, '[ระบุชื่อร้าน/ชื่อผู้ประกอบการ/ชื่อบริษัท]');
  const taxId = valOrPlaceholder(n.taxId, '[ระบุเลขประจำตัวผู้เสียภาษี 13 หลัก หรือรอจดทะเบียน]');
  const sellerAddress = valOrPlaceholder(n.sellerAddress, '[ระบุที่อยู่สถานประกอบการ]');
  const contactChannel = valOrPlaceholder(n.contactChannel, '[ระบุ LINE OA / อีเมล / เบอร์ติดต่อร้านค้า]');
  const docDate = valOrPlaceholder(n.docDate, '[ระบุวันที่ประกาศใช้]');
  const transferRef = valOrPlaceholder(n.transferRef, '[ระบุเลขอ้างอิง/วันเวลาโอนสิทธิ์ที่ศูนย์บริการ]');

  const transferClause = n.saleMode === 'transfer_first'
    ? `รูปแบบการส่งมอบปัจจุบันเป็น "โอนเปลี่ยนชื่อเสร็จสมบูรณ์ 100% ที่ศูนย์บริการก่อนส่งมอบ" (เลขอ้างอิงการโอนสิทธิ์: ${transferRef}) โดยขั้นตอนยืนยันตัวตนและบันทึกข้อมูลผู้ถือครองเลขหมายดำเนินการโดยตรงในระบบของศูนย์บริการค่ายมือถือ ร้านค้าเก็บเฉพาะหลักฐานอ้างอิงการโอนสิทธิ์เสร็จสิ้น`
    : 'รูปแบบการส่งมอบปัจจุบันเป็น "ซิมเปล่าเติมเงินที่ยังไม่ลงทะเบียน" ลูกค้าเป็นผู้ดำเนินการยืนยันตัวตน (e-KYC / Liveness Detection) ด้วยตนเองผ่านแอปพลิเคชันของค่ายมือถือร่วมกับ ThaiD หรือที่จุดบริการที่มี Smart Card Reader โดยตรง';

  const sections = [
    {
      heading: '1. ผู้ควบคุมข้อมูลส่วนบุคคล (Data Controller)',
      lines: [
        `ผู้ประกอบการ / ร้านค้า: ${sellerName} (${entityMeta.label})`,
        `เลขประจำตัวผู้เสียภาษี: ${taxId}${n.entityType === 'juristic_company' ? ` · สาขา: ${valOrPlaceholder(n.branchCode, 'สำนักงานใหญ่')}` : ''}`,
        `ที่อยู่ติดต่อ: ${sellerAddress}`,
        `ช่องทางติดต่อด้านข้อมูลส่วนบุคคล: ${contactChannel}`,
        `มีผลบังคับใช้ตั้งแต่วันที่: ${docDate}`,
      ],
    },
    {
      heading: '2. ข้อมูลส่วนบุคคลที่จัดเก็บเท่าที่จำเป็น (Minimal Data Collection)',
      lines: [
        'ร้านค้ายึดหลักการจัดเก็บข้อมูลให้น้อยที่สุดเท่าที่จำเป็นต่อการส่งมอบสินค้าและปฏิบัติตามกฎหมาย ได้แก่:',
        '- ชื่อ-นามสกุลผู้ซื้อและผู้รับพัสดุ, ที่อยู่จัดส่ง, และเบอร์โทรศัพท์หรือบัญชีแชตสำหรับติดต่อ',
        '- รายละเอียดรายการสั่งซื้อ (เลขหมายโทรศัพท์, เครือข่าย, เลขซอง/ICCID และราคาขาย)',
        '- หลักฐานการโอนเงินและชื่อบัญชีธนาคารผู้โอน (ใช้ตรวจสอบความถูกต้องของยอดชำระและคัดกรองป้องกันบัญชีม้าตามแนวทาง ปปง. และศูนย์ AOC 1441)',
        'ฐานกฎหมายในการประมวลผล: ฐานสัญญา (มาตรา 24(3)) และฐานการปฏิบัติตามกฎหมายภาษี/บัญชี/ป้องกันอาชญากรรมทางเทคโนโลยี (มาตรา 24(6)) แห่ง พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562',
      ],
    },
    {
      heading: '3. ข้อห้ามเด็ดขาดด้านยืนยันตัวตน (Zero ID-Card Photo / Selfie Over Chat)',
      lines: [
        '[ข้อบังคับร้านค้า] ร้านค้าไม่มีนโยบายขอรับภาพถ่ายบัตรประชาชน, สำเนาบัตรประชาชน, ภาพถ่ายใบหน้า (Selfie) หรือข้อมูลชีวภาพของลูกค้าผ่านทางแชต (LINE, Messenger, TikTok, เว็บไซต์) ทุกช่องทางโดยเด็ดขาด เพื่อคุ้มครองข้อมูลอ่อนไหวตามมาตรา 26 แห่ง พ.ร.บ. คุ้มครองข้อมูลส่วนบุคคลฯ และปฏิบัติตาม พ.ร.ก. อาชญากรรมทางเทคโนโลยีฯ',
        transferClause,
        'หากลูกค้าพบข้อความแอบอ้างในนามร้านค้าขอให้ส่งรูปบัตรประชาชนหรือหน้าตรงทางแชต กรุณาระงับการส่งข้อมูลทันทีและแจ้งผ่านช่องทางติดต่อทางการของร้าน',
      ],
    },
    {
      heading: '4. ระยะเวลาเก็บรักษา (5 ปี) มาตรการความปลอดภัย & บันทึก ROPA',
      lines: [
        'ร้านค้าเก็บรักษาเอกสารคำสั่งซื้อ สลิปการโอนเงิน หลักฐานต้นทุนจากดีลเลอร์ และหลักฐานการจัดส่ง/การโอนสิทธิ์ไว้เป็นเวลา 5 ปี นับแต่วันสิ้นสุดรายการค้า ตาม พ.ร.บ. การบัญชี พ.ศ. 2543 กฎหมายภาษีอากร และใช้ยืนยันความสุจริตกรณีเกิดข้อพิพาทหรือหมายเรียกจากพนักงานสอบสวน/ศูนย์ AOC 1441',
        'มาตรการรักษาความปลอดภัย (PDPA มาตรา 37(1)): จำกัดสิทธิ์เข้าถึงข้อมูลเฉพาะผู้ดูแลระบบ ไม่ขอรับภาพถ่ายบัตรประชาชนทางแชต และจัดเก็บเอกสารบัญชีในพื้นที่ที่มีการควบคุมสิทธิ์และสำรองข้อมูล',
        'การแจ้งเหตุข้อมูลรั่วไหล (PDPA มาตรา 37(4)): หากเกิดเหตุละเมิดข้อมูลส่วนบุคคลที่มีความเสี่ยงต่อสิทธิเสรีภาพ ร้านค้าจะดำเนินการแจ้งสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.) ภายใน 72 ชั่วโมงนับแต่ทราบเหตุ และแจ้งเจ้าของข้อมูลตามที่กฎหมายกำหนด',
        'บันทึกรายการประมวลผลข้อมูล (ROPA - PDPA มาตรา 39): ร้านค้าจัดทำทะเบียนบันทึกประเภทข้อมูล วัตถุประสงค์ ฐานกฎหมาย ระยะเวลาเก็บ และผู้มีสิทธิ์เข้าถึงให้พร้อมตรวจสอบ',
        'การเปิดเผยข้อมูล: เปิดเผยเท่าที่จำเป็นเฉพาะผู้ให้บริการขนส่งพัสดุ (สำหรับนำส่งซิม), ผู้ให้บริการเครือข่ายกรณีลูกค้าดำเนินการโอนสิทธิ์ที่ศูนย์บริการ, หรือหน่วยงานภาครัฐที่มีอำนาจตามกฎหมายเท่านั้น ร้านค้าไม่ขายหรือนำข้อมูลลูกค้าไปใช้ทำการตลาดกับบุคคลภายนอก',
      ],
    },
    {
      heading: '5. สิทธิของเจ้าของข้อมูลส่วนบุคคล (Data Subject Rights)',
      lines: [
        'ลูกค้ามีสิทธิขอเข้าถึง ขอรับสำเนา ขอแก้ไขข้อมูลให้ถูกต้อง ขอระงับการใช้ หรือขอลบข้อมูลส่วนบุคคล (ภายใต้ขอบเขตที่ไม่ขัดต่อระยะเวลาเก็บรักษาตามกฎหมายภาษีและกฎหมายป้องกันอาชญากรรมทางเทคโนโลยี) รวมถึงสิทธิร้องเรียนต่อสำนักงานคณะกรรมการคุ้มครองข้อมูลส่วนบุคคล (สคส.)',
        `หากต้องการใช้สิทธิดังกล่าว สามารถติดต่อได้ที่: ${contactChannel}`,
      ],
    },
  ];

  return {
    id: 'pdpa_privacy_notice',
    title: TEMPLATE_DEFINITIONS.pdpa_privacy_notice.title,
    subtitle: `${entityMeta.shortLabel} · ${saleMeta.shortLabel}`,
    entityLabel: entityMeta.label,
    saleModeLabel: saleMeta.label,
    badges: [entityMeta.shortLabel, saleMeta.shortLabel, 'ห้ามรับภาพบัตรทางแชต', 'เก็บหลักฐาน 5 ปี'],
    sections,
  };
}

function renderSalesAgreementTemplate(n, entityMeta, saleMeta) {
  const sellerName = valOrPlaceholder(n.sellerName, '[ระบุชื่อร้าน/ชื่อผู้ประกอบการ/ชื่อบริษัท]');
  const taxId = valOrPlaceholder(n.taxId, '[ระบุเลขประจำตัวผู้เสียภาษี 13 หลัก]');
  const sellerAddress = valOrPlaceholder(n.sellerAddress, '[ระบุที่อยู่สถานประกอบการ]');
  const contactChannel = valOrPlaceholder(n.contactChannel, '[ระบุช่องทางติดต่อร้านค้า]');
  const buyerName = valOrPlaceholder(n.buyerName, '[ระบุชื่อ-นามสกุลผู้ซื้อ]');
  const buyerContact = valOrPlaceholder(n.buyerContact, '[ระบุเบอร์ติดต่อ / ชื่อบัญชีแชตผู้ซื้อ]');
  const buyerAddress = valOrPlaceholder(n.buyerAddress, '[ระบุที่อยู่จัดส่งพัสดุ]');
  const phoneNumber = valOrPlaceholder(n.phoneNumber, '[ระบุเลขหมายโทรศัพท์]');
  const carrier = valOrPlaceholder(n.carrier, '[ระบุเครือข่าย]');
  const simIccid = valOrPlaceholder(n.simIccid, '[ระบุเลขหน้าซอง / ICCID / Lot]');
  const activationExpiry = valOrPlaceholder(n.activationExpiry, '[ระบุวันหมดอายุเปิดซิมหน้าซอง]');
  const docDate = valOrPlaceholder(n.docDate, '[ระบุวันที่ออกเอกสาร]');
  const receiptNo = valOrPlaceholder(n.receiptNo, '[ระบุเลขที่เอกสาร]');
  const bankInfo = `${valOrPlaceholder(n.bankName, '[ระบุธนาคาร]')} · ชื่อบัญชี: ${valOrPlaceholder(n.bankAccountName, '[ระบุชื่อบัญชีร้านค้า]')}`;
  const transferRef = valOrPlaceholder(n.transferRef, '[ระบุเลขอ้างอิง/วันเวลาโอนสิทธิ์ที่ศูนย์บริการ]');

  const docTitle = n.entityType === 'juristic_company'
    ? (n.vatRegistered
        ? 'สัญญาซื้อขายสิทธิการใช้เลขหมายโทรศัพท์เคลื่อนที่ และใบเสร็จรับเงิน / ใบกำกับภาษี (นิติบุคคล · จด VAT 7%)'
        : 'สัญญาซื้อขายสิทธิการใช้เลขหมายโทรศัพท์เคลื่อนที่ และใบเสร็จรับเงิน (นิติบุคคล · ไม่จด VAT)')
    : (n.vatRegistered
        ? 'สัญญาซื้อขายสิทธิการใช้เลขหมายโทรศัพท์เคลื่อนที่ และใบเสร็จรับเงิน / ใบกำกับภาษี (บุคคลธรรมดา ม.40(8) · จด VAT 7%)'
        : 'สัญญาซื้อขายสิทธิการใช้เลขหมายโทรศัพท์เคลื่อนที่ และใบเสร็จรับเงิน (บุคคลธรรมดา ม.40(8) · ไม่จด VAT)');

  const deliveryLines = n.saleMode === 'transfer_first'
    ? [
        `- รูปแบบการส่งมอบ: ${saleMeta.label}`,
        `- เลขอ้างอิงการโอนเปลี่ยนชื่อที่ศูนย์บริการ: ${transferRef}`,
        '- ข้อตกลงโอนสิทธิ์ก่อนส่งมอบ (100% Transfer-First): คู่สัญญาได้ดำเนินการชำระราคาและจดทะเบียนโอนเปลี่ยนชื่อผู้ถือครองเลขหมายในระบบของผู้ให้บริการเครือข่ายให้เป็นชื่อผู้ซื้อเสร็จสมบูรณ์ 100% ก่อนการส่งมอบซิมการ์ด',
        '- หมายเหตุอากรแสตมป์ (ประมวลรัษฎากร ม.118): กรณีใช้หนังสือมอบอำนาจไปดำเนินการโอนเปลี่ยนชื่อที่ศูนย์บริการ ต้องติดอากรแสตมป์ 10-30 บาทและขีดฆ่าให้ครบถ้วน เพื่อให้ใช้เป็นพยานหลักฐานในศาลแพ่งได้สมบูรณ์',
        '- ไม่มีการส่งมอบซิมที่ค้างชื่อผู้ขายหรือบุคคลอื่น ("ห้ามโอนลอย" 100%)',
      ]
    : [
        `- รูปแบบการส่งมอบ: ${saleMeta.label}`,
        `- วันหมดอายุเปิดใช้งานหน้าซองซิม: ${activationExpiry}`,
        '- คำรับรองซิมเปล่าบริสุทธิ์: ผู้ขายรับรองว่าซิมการ์ดตามรายการนี้เป็นซิมเปล่าที่ยังไม่เคยลงทะเบียนในชื่อผู้ขายหรือบุคคลอื่นใดมาก่อน',
        '- หน้าที่การลงทะเบียนเปิดเบอร์: ผู้ซื้อดำเนินการลงทะเบียนด้วยตนเองผ่านแอปพลิเคชันทางการของค่าย (myAIS / True App + ThaiD / Liveness Detection) หรือที่เคาน์เตอร์ที่มี Smart Card Reader ภายในวันหมดอายุหน้าซอง โดยผู้ขายไม่ขอรับรูปถ่ายบัตรประชาชนหรือภาพหน้าตรงทางแชต',
      ];

  const entityDetailLines = n.entityType === 'juristic_company'
    ? [
        `ผู้ขาย (นิติบุคคล): ${sellerName}`,
        `เลขประจำตัวผู้เสียภาษี: ${taxId} · สาขา: ${valOrPlaceholder(n.branchCode, 'สำนักงานใหญ่')}`,
        `ที่อยู่: ${sellerAddress} · ติดต่อ: ${contactChannel}`,
        `โครงสร้างกิจการ: ${entityMeta.registrationNote}`,
      ]
    : [
        `ผู้ขาย (บุคคลธรรมดา ม.40(8)): ${sellerName}`,
        `เลขประจำตัวผู้เสียภาษี: ${taxId}`,
        `ที่อยู่: ${sellerAddress} · ติดต่อ: ${contactChannel}`,
        `การจดทะเบียนพาณิชย์: ${entityMeta.registrationNote}`,
      ];

  const sections = [
    {
      heading: '1. หัวเอกสารและข้อมูลคู่สัญญา',
      lines: [
        `ประเภทเอกสาร: ${docTitle}`,
        `เลขที่เอกสาร: ${receiptNo} · วันที่ออกเอกสาร: ${docDate}`,
        ...entityDetailLines,
        `ผู้ซื้อ: ${buyerName} · ช่องทางติดต่อ: ${buyerContact}`,
        `ที่อยู่จัดส่ง: ${buyerAddress}`,
      ],
    },
    {
      heading: '2. รายละเอียดเลขหมายโทรศัพท์และการส่งมอบ',
      lines: [
        `เลขหมายโทรศัพท์ที่ซื้อขาย: ${phoneNumber}`,
        `เครือข่าย: ${carrier} · เลขซอง/ICCID/Lot: ${simIccid}`,
        ...deliveryLines,
      ],
    },
    {
      heading: '3. รายละเอียดการชำระเงิน ภาษีมูลค่าเพิ่ม (VAT) และภาษีหัก ณ ที่จ่าย (WHT)',
      lines: [
        ...buildPricingLines(n),
        `บัญชีรับชำระเงินร้านค้า (แยกจากบัญชีส่วนตัว/บริษัทตู้ Vending): ${bankInfo}`,
        `หลักการจัดประเภทภาษี: ${entityMeta.taxCategoryNote}`,
        `หมายเหตุภาษีหัก ณ ที่จ่าย (WHT): ${entityMeta.whtNote}`,
      ],
    },
    {
      heading: '4. ข้อตกลงทางแพ่งและคำรับรองตามกฎหมายโทรคมนาคม',
      lines: [
        '1) สิทธิการใช้เลขหมาย: คู่สัญญาตกลงรับทราบว่าเลขหมายโทรศัพท์เคลื่อนที่เป็นทรัพยากรโทรคมนาคมภายใต้การกำกับของ กสทช. สัญญาฉบับนี้เป็นการซื้อขายซิมการ์ดและโอนสิทธิการใช้เลขหมายตามประมวลกฎหมายแพ่งและพาณิชย์',
        '2) การโอนความรับผิดชอบหลังส่งมอบ: เมื่อลูกค้ายืนยันตัวตนเปิดเบอร์ด้วยตนเองสำเร็จ หรือค่ายมือถือยืนยันการโอนเปลี่ยนชื่อเสร็จสมบูรณ์แล้ว สิทธิและหน้าที่ตามกฎหมายการใช้เลขหมายเป็นของผู้ซื้อโดยสมบูรณ์',
        '3) ความสุจริตและเกณฑ์ป้องกันบัญชีม้า: ผู้ซื้อรับรองว่าเงินที่โอนชำระมาจากบัญชีที่มีชื่อตรงกับผู้ซื้อ/ผู้รับสิทธิ์ และไม่มีวัตถุประสงค์นำไปใช้ในการกระทำความผิดตาม พ.ร.ก. อาชญากรรมทางเทคโนโลยีฯ',
        '4) เงื่อนไขเบอร์วน (Recycled Number) และการเคลมซิมภายใน 7 วัน: คู่สัญญารับทราบว่าตามหลักเกณฑ์ กสทช. ผู้ให้บริการเครือข่ายอาจนำเลขหมายที่ถูกยกเลิกและพักเบอร์ไว้อย่างน้อย 45 วันกลับมาหมุนเวียนเปิดขายใหม่ หากซิมเปล่าที่ยังไม่เคยเปิดใช้งานไม่สามารถลงทะเบียนได้เนื่องจากตัวซิมชำรุด หรือพบปัญหาเบอร์วนที่มีผลกระทบชัดแจ้ง (เช่น สายทวงหนี้เจ้าของเดิม, บัญชี LINE เดิมค้างอยู่ หรือแท็กสแปม Whoscall) ภายใน 7 วันนับแต่วันรับซิม ผู้ซื้อสามารถแจ้งพร้อมหลักฐานเพื่อให้ผู้ขายช่วยประสานตรวจสอบกับเครือข่ายหรือเปลี่ยนซิมระดับใกล้เคียงตามเงื่อนไขที่ตกลงกัน (เมื่อเปิดใช้งานแล้ว สิทธิการใช้เลขหมายอยู่ภายใต้ข้อกำหนดของเครือข่าย และการคืนเงินสดหลังเปิดเบอร์พิจารณาตามเงื่อนไขการเคลมที่ตกลง)',
        '5) ข้อตกลงกรณีซื้อให้ผู้อื่นและ Mobile Banking (กสทช.-ปปง.-ธนาคาร ปี 2568-2569): ชื่อผู้ลงทะเบียนซิมต้องตรงกับชื่อเจ้าของบัญชี Mobile Banking หากซื้อเป็นของขวัญให้คนในครอบครัวหรือใช้ในนามนิติบุคคล ต้องให้ผู้ใช้งานจริงลงทะเบียนด้วยบัตรประชาชนของตนเอง หรือเตรียมเอกสารแสดงความสัมพันธ์ครอบครัว/หนังสือรับรองนิติบุคคลไปยื่นยืนยันที่สาขาธนาคาร',
        '6) ความสามารถตามกฎหมายของผู้ซื้อ (ป.พ.พ. ม.19 และ ม.21): ผู้ซื้อรับรองว่ามีอายุครบ 20 ปีบริบูรณ์ (หรือได้รับความยินยอมจากผู้แทนโดยชอบธรรมแล้ว) เพื่อป้องกันนิติกรรมซื้อขายเป็นโมฆียะ (แม้อายุ 18-19 ปีจะลงทะเบียนซิมเองตามเกณฑ์ กสทช. ได้ แต่การซื้อเบอร์ราคาสูงยังต้องระวังความยินยอมผู้ปกครองตาม ป.พ.พ.)',
        'ลงชื่อผู้ขาย: ............................................   ลงชื่อผู้ซื้อ: ............................................',
      ],
    },
  ];

  return {
    id: 'sales_agreement_receipt',
    title: docTitle,
    subtitle: `${entityMeta.shortLabel} · ${n.vatRegistered ? 'VAT 7%' : 'ไม่รวม VAT'} · ${saleMeta.shortLabel}`,
    entityLabel: entityMeta.label,
    saleModeLabel: saleMeta.label,
    badges: [
      entityMeta.shortLabel,
      n.vatRegistered ? 'แยก VAT 7%' : 'ไม่จด VAT',
      saleMeta.shortLabel,
    ],
    sections,
  };
}

function renderAntiMuleSopTemplate(n, entityMeta, saleMeta) {
  const sellerName = valOrPlaceholder(n.sellerName, '[ระบุชื่อร้าน/ชื่อบริษัท]');
  const bankInfo = `${valOrPlaceholder(n.bankName, '[ระบุธนาคาร]')} · ชื่อบัญชี: ${valOrPlaceholder(n.bankAccountName, '[ระบุชื่อบัญชีร้านค้า]')}`;
  const transferRef = valOrPlaceholder(n.transferRef, '[ระบุเลขอ้างอิง/วันเวลาโอนสิทธิ์ที่ศูนย์บริการ]');

  const modeEvidence = n.saleMode === 'transfer_first'
    ? `กรณีโอนเปลี่ยนชื่อก่อนส่งมอบ (100% Transfer-First): เก็บเอกสารยืนยันการโอนสิทธิ์จากศูนย์บริการค่ายมือถือ (เลขอ้างอิง: ${transferRef}) คู่กับชื่อผู้ซื้อและสลิปโอนเงิน`
    : 'กรณีขายซิมเปล่าที่ยังไม่ลงทะเบียน: เก็บบิลรับซื้อซิมเปล่าจากดีลเลอร์/ยี่ปั๊วที่มีเลข ICCID/Lot และคำยืนยันว่าเป็นซิมใหม่ยังไม่เคยลงทะเบียน คู่กับรูปซองซิมก่อนปิดกล่อง';

  const sections = [
    {
      heading: 'ระยะที่ 1 · แจ้งเงื่อนไขบัญชีผู้โอนก่อนรับชำระเงิน (Pre-Payment Disclosure)',
      lines: [
        `ผู้ประกอบการ: ${sellerName} (${entityMeta.shortLabel})`,
        `บัญชีรับชำระเงินทางการของร้าน: ${bankInfo}`,
        '1.1 แจ้งลูกค้าเป็นลายลักษณ์อักษรในแชตทุกครั้งก่อนโอนว่า "กรุณาโอนเงินจากบัญชีธนาคารที่ชื่อตรงกับชื่อผู้ซื้อ/ผู้รับพัสดุหรือผู้รับโอนสิทธิ์เท่านั้น"',
        '1.2 ป้องกันกลโกงสามเหลี่ยม (ABC Scam): ใส่ลายน้ำชื่อร้านและชื่อบัญชีรับเงินทางการบนรูปเบอร์มงคลทุกภาพที่โพสต์ กันมิจฉาชีพคัดลอกภาพไปหลอกเหยื่อโอนเข้าบัญชีร้านเรา แล้วให้ผู้ซื้อระบุบันทึกช่วยจำ (Memo) ในสลิป เช่น "ซื้อซิม 4 ตัวท้าย ร้าน..."',
        '1.3 ห้ามรับโอนเงินจากบัญชีบุคคลที่สาม (เช่น แฟน/เพื่อน/ญาติโอนแทน) ระวังออเดอร์เร่งรีบไม่ต่อรองราคา และห้ามรับข้อเสนอจ้างเปิดซิมก่อนส่งทุกกรณี (เสี่ยงถูกดำเนินคดีฐานซิมม้าหรือโดนสายลับล่อซื้อ)',
        '1.4 ห้ามใช้สลิปที่ตัดแต่ง ปิดบังชื่อผู้โอน หรือไม่มี QR Code ตรวจสอบได้',
      ],
    },
    {
      heading: 'ระยะที่ 2 · ตรวจสลิปและชื่อบัญชีผู้โอน (Slip & Payer-Name Verification)',
      lines: [
        '2.1 สแกน QR Code บนสลิปด้วยแอปธนาคารเพื่อตรวจยอดเงิน วันเวลา และชื่อบัญชีผู้โอนจริงเทียบกับชื่อผู้ซื้อในคำสั่งซื้อ',
        '2.2 หากพบชื่อบัญชีผู้โอนไม่ตรงกับผู้ซื้อ: ให้ระงับการส่งซิมและระงับการโอนสิทธิ์ทันที ห้ามส่งมอบสินค้า และให้โอนเงินคืนเฉพาะบัญชีต้นทางที่โอนเข้ามาเท่านั้น (ห้ามโอนคืนไปบัญชีปลายทางอื่น)',
        '2.3 รายการมูลค่าสูง (ตั้งแต่ 5,000 บาทขึ้นไป หรือเบอร์ VIP): ตรวจชื่อผู้ขาย/เลขบัญชีผ่าน BlacklistSeller และตรวจ *179*เลขบัตร# หลังโอนสิทธิ์เพื่อกันปัญหา "เบอร์โดนดึงกลับ" พร้อมยืนยันตัวตนผู้รับสิทธิ์ให้ตรงกับผู้ชำระเงิน 100%',
        '2.4 ข้อห้ามคู่ขนาน: ห้ามขอรูปถ่ายบัตรประชาชนหรือภาพหน้าตรงของลูกค้าทางแชตไปเปิดซิมให้โดยเด็ดขาด',
      ],
    },
    {
      heading: 'ระยะที่ 3 · แยกบัญชีธนาคารและเฝ้าระวังเกณฑ์ e-Payment (Account Isolation)',
      lines: [
        '3.1 แยกบัญชีธนาคารสำหรับธุรกิจขายซิม/เบอร์มงคลออกจากบัญชีใช้จ่ายส่วนตัว และแยกขาดจากบัญชีบริษัทตู้ Vending เดิม เพื่อป้องกันความเสี่ยงบัญชีม้าลามไปกระทบการดำเนินงานของฟลีตตู้ Vending',
        `3.2 โครงสร้างภาษี: ${entityMeta.taxCategoryNote}`,
        '3.3 เกณฑ์ภาษี e-Payment (มาตรา 3 สัตตรส): ธนาคารรายงานข้อมูลอัตโนมัติเมื่อรับโอน >= 3,000 ครั้ง/ปี หรือ (>= 400 ครั้ง/ปี และมียอดรวม >= 2,000,000 บาท/ปี) จึงต้องออกใบเสร็จและเก็บบิลต้นทุนครบทุกรายการ',
      ],
    },
    {
      heading: 'ระยะที่ 4 · จัดเก็บชุดหลักฐานความสุจริต 5 ปี (5-Year Evidence Bundle)',
      lines: [
        'จัดเก็บชุดหลักฐานแยกตามคำสั่งซื้อเป็นเวลา 5 ปี เพื่อพิสูจน์ความสุจริตในการค้าขายสินค้าปกติ:',
        '4.1 บันทึกแชตคำสั่งซื้อที่แสดงเลขเบอร์ ราคา และเงื่อนไขการส่งมอบที่ถูกต้องตามกฎหมาย',
        '4.2 สลิปการโอนเงินจริงที่แสดงวันเวลา ชื่อบัญชีผู้โอน และบัญชีรับเงินของร้าน',
        `4.3 หลักฐานต้นทางสินค้าและการส่งมอบ: ${modeEvidence}`,
        '4.4 หลักฐานการจัดส่งพัสดุ + คลิปวิดีโอตอนแพ็กกล่องเห็นซองซิมและใบปะหน้าชัดเจน (สอดคล้องมาตรการ สคบ. "ส่งดี" Dee-Delivery กรณีเก็บเงินปลายทางและใช้ยืนยันการส่งมอบจริง)',
      ],
    },
    {
      heading: 'ระยะที่ 5 · แผนรับมือฉุกเฉินเมื่อบัญชีถูกระงับชั่วคราว (AOC 1441 กด 2)',
      lines: [
        '5.1 หากพบว่าบัญชีธนาคารถูกระงับธุรกรรมชั่วคราว ให้ตั้งสติและติดต่อสายด่วนศูนย์ปฏิบัติการแก้ไขปัญหาอาชญากรรมออนไลน์: โทร AOC 1441 กด 2 (ให้บริการตลอด 24 ชั่วโมง) ทันที',
        '5.2 ขอทราบเลขรับแจ้งเหตุ (Case ID), สถานีตำรวจ/ชื่อพนักงานสอบสวนผู้รับผิดชอบ, และรายการธุรกรรมที่ถูกอ้างอิง',
        '5.3 ห้ามโอนย้ายเงินผิดปกติหรือลบแชตลูกค้า ให้รวบรวม "ชุดหลักฐานความสุจริต 5 ปี" จากระยะที่ 4 ส่งให้ธนาคารและพนักงานสอบสวนโดยเร็วที่สุด เพื่อชี้แจงว่าเป็นธุรกรรมซื้อขายสินค้าโดยสุจริต',
      ],
    },
  ];

  return {
    id: 'anti_mule_aoc1441_sop',
    title: TEMPLATE_DEFINITIONS.anti_mule_aoc1441_sop.title,
    subtitle: `${entityMeta.shortLabel} · 5-Phase SOP & AOC 1441`,
    entityLabel: entityMeta.label,
    saleModeLabel: saleMeta.label,
    badges: ['5-Phase Anti-Mule', 'AOC 1441 กด 2', 'แยกบัญชี Vending', 'เก็บหลักฐาน 5 ปี'],
    sections,
  };
}

function renderSelfActivationGuideTemplate(n, entityMeta, saleMeta) {
  const sellerName = valOrPlaceholder(n.sellerName, '[ระบุชื่อร้านค้า]');
  const contactChannel = valOrPlaceholder(n.contactChannel, '[ระบุ LINE OA / ช่องทางติดต่อร้านค้า]');
  const phoneNumber = valOrPlaceholder(n.phoneNumber, '[เลขหมายตามหน้าซองซิม]');
  const activationExpiry = valOrPlaceholder(n.activationExpiry, '[ดูวันหมดอายุบนซองซิม]');
  const transferRef = valOrPlaceholder(n.transferRef, '[ระบุเลขอ้างอิงการโอนสิทธิ์]');

  const modeBanner = n.saleMode === 'transfer_first'
    ? `หมายเหตุสำหรับรายการโอนสิทธิ์ล่วงหน้า (Transfer-First · อ้างอิง ${transferRef}): หากศูนย์บริการโอนเปลี่ยนชื่อเป็นชื่อของท่านเรียบร้อยแล้ว ท่านสามารถใส่ซิมใช้งานได้ทันที (ไม่ต้องลงทะเบียนซ้ำ)`
    : `ซิมนี้เป็นซิมเปล่าเติมเงินที่ยังไม่ลงทะเบียน · กรุณาเปิดใช้งานด้วยตนเองก่อนวันหมดอายุหน้าซอง (${activationExpiry})`;

  const sections = [
    {
      heading: '[สำคัญ] ข้อห้ามเด็ดขาดเพื่อความปลอดภัยของท่าน',
      lines: [
        'ห้ามส่งภาพถ่ายบัตรประชาชน, สำเนาบัตร, หรือภาพถ่ายหน้าตรงให้ร้านค้าทางแชตทุกช่องทางโดยเด็ดขาด — ร้านค้าไม่มีนโยบายลงทะเบียนซิมแทนลูกค้า',
        modeBanner,
      ],
    },
    {
      heading: 'เตรียมพร้อม 4 อย่างก่อนเริ่มลงทะเบียน',
      lines: [
        `1) ซองซิมการ์ดฉบับสมบูรณ์ที่มีบาร์โค้ดและเลขซิมชัดเจน (เลขหมาย: ${phoneNumber})`,
        '2) บัตรประจำตัวประชาชนตัวจริงที่ยังไม่หมดอายุ',
        '3) สมาร์ทโฟนที่กล้องหน้า-หลังใช้งานได้ปกติและเชื่อมต่ออินเทอร์เน็ตแล้ว',
        '4) แอปพลิเคชัน ThaiD ที่ลงทะเบียนยืนยันตัวตนไว้เรียบร้อยแล้ว',
      ],
    },
    {
      heading: 'ขั้นตอน 1A · ซิมเครือข่าย AIS (เปิดผ่านแอป myAIS)',
      lines: [
        '1. เปิดแอป myAIS -> เลือกเมนู "เปิดใช้ซิม" (Activate SIM)',
        '2. สแกนบาร์โค้ดบนซองซิม หรือกรอกเลขเบอร์โทรศัพท์และเลขซิมการ์ด',
        '3. ยืนยันตัวตนผ่านแอป ThaiD และสแกนใบหน้า (Liveness Detection) ตามคำแนะนำบนหน้าจอ',
        '4. รอรับ SMS ยืนยันการลงทะเบียนสำเร็จ แล้วจึงนำซิมใส่เครื่องใช้งาน',
      ],
    },
    {
      heading: 'ขั้นตอน 1B · ซิมเครือข่าย True และ dtac (เปิดผ่านแอป True App)',
      lines: [
        '1. เปิดแอป True App (รองรับทั้งเบอร์ TrueMove H และ dtac) -> เลือกเมนู "ลงทะเบียนซิมเติมเงิน"',
        '2. สแกนบาร์โค้ดบนซองซิม หรือกรอกเลขหมายโทรศัพท์และรหัสซิม 18-19 หลัก',
        '3. ยืนยันตัวตนผ่านแอป ThaiD และสแกนใบหน้า (Liveness Detection) ตามคำแนะนำบนหน้าจอ',
        '4. รอรับ SMS ยืนยันการลงทะเบียนสำเร็จ แล้วจึงนำซิมใส่เครื่องใช้งาน',
      ],
    },
    {
      heading: 'ขั้นตอน 2 · โควตา กสทช. และทางออกกรณีสแกนใบหน้าไม่ผ่าน',
      lines: [
        'โควตา กสทช.: บุคคลทั่วไปลงทะเบียนออนไลน์ได้ 1-5 ซิม/ค่าย (อายุต่ำกว่า 18 ปี ต้องมีผู้ปกครองยืนยัน; ชาวต่างชาติไม่เกิน 3 ซิม/ค่าย)',
        'กรณีสแกนใบหน้าไม่ผ่าน / บัตรชำรุด / เกินโควตา: ให้นำ "ซองซิมตัวจริง + บัตรประชาชนตัวจริง" ไปลงทะเบียนที่ AIS Shop / True Shop / dtac Shop หรือร้านตัวแทนที่มีเครื่องอ่านบัตรสมาร์ทการ์ด (Smart Card Reader)',
      ],
    },
    {
      heading: 'ขั้นตอน 3 · เช็กชื่อ Mobile Banking (*179*) & จัดการกรณีเจอเบอร์วน',
      lines: [
        'เช็กชื่อซิมตรงแอปธนาคาร: หลังเปิดซิมเสร็จ กด *179*เลขบัตรประชาชน 13 หลัก# แล้วโทรออก เพื่อยืนยันว่าเป็นชื่อเดียวกับเจ้าของบัญชี Mobile Banking (หากซื้อเป็นของขวัญให้ครอบครัว ต้องใช้บัตรประชาชนของผู้ใช้งานจริงลงทะเบียน หรือยื่นหลักฐานความสัมพันธ์/หนังสือรับรองบริษัทที่สาขาธนาคาร)',
        'วิธีแก้หากเจอเบอร์วน (ค่ายพักเบอร์ 45 วัน): (1) LINE: ตั้งค่า -> เพื่อน -> ปิด "อนุญาตให้ผู้อื่นเพิ่มเพื่อนด้วยหมายเลขโทรศัพท์", (2) Whoscall: กดแจ้งแก้ไข/ลบแท็กชื่อเจ้าของเก่าในแอป, (3) สายทวงหนี้เดิม: แจ้งว่าเพิ่งเปิดเบอร์ใหม่และขอให้ลบเบอร์ออกจากฐานข้อมูลติดตามหนี้, (4) หากกระทบหนัก: ติดต่อร้านภายใน 7 วัน หรือแจ้งค่าย / กสทช. 1200 เพื่อขอเปลี่ยนเบอร์สะอาด',
        `สอบถามปัญหาซองซิม การเปิดเบอร์ หรือแจ้งเคลมภายใน 7 วันติดต่อ: ${sellerName} (${contactChannel}) · ${entityMeta.shortLabel}`,
      ],
    },
  ];

  return {
    id: 'self_activation_guide',
    title: TEMPLATE_DEFINITIONS.self_activation_guide.title,
    subtitle: `ใบแนบคู่มือ 1 หน้า A4 · ${saleMeta.shortLabel}`,
    entityLabel: entityMeta.label,
    saleModeLabel: saleMeta.label,
    badges: ['1 หน้า A4 แนวตั้ง', 'myAIS / True App + ThaiD', 'ไม่ขอภาพบัตรทางแชต'],
    sections,
  };
}

function serializePlainText(doc) {
  const divider = '================================================================';
  const lines = [
    divider,
    doc.title,
    `รูปแบบผู้ประกอบการ: ${doc.entityLabel}`,
    `รูปแบบการส่งมอบ: ${doc.saleModeLabel}`,
    divider,
    '',
  ];

  for (let i = 0; i < doc.sections.length; i += 1) {
    const sec = doc.sections[i];
    lines.push(sec.heading);
    lines.push('----------------------------------------------------------------');
    for (let j = 0; j < sec.lines.length; j += 1) {
      lines.push(sec.lines[j]);
    }
    lines.push('');
  }

  lines.push('หมายเหตุ: เอกสารชุดนี้จัดทำขึ้นสำหรับระบบงาน MY53 เพื่อช่วยจัดการเอกสารพื้นฐาน ไม่ใช่คำปรึกษากฎหมายเฉพาะรายจากทนายความ');
  return lines.join('\n');
}

function serializeMarkdown(doc) {
  const lines = [
    `# ${doc.title}`,
    '',
    `- **รูปแบบผู้ประกอบการ:** ${doc.entityLabel}`,
    `- **รูปแบบการส่งมอบ:** ${doc.saleModeLabel}`,
    '',
  ];

  for (let i = 0; i < doc.sections.length; i += 1) {
    const sec = doc.sections[i];
    lines.push(`## ${sec.heading}`);
    lines.push('');
    for (let j = 0; j < sec.lines.length; j += 1) {
      lines.push(sec.lines[j]);
    }
    lines.push('');
  }

  lines.push('> หมายเหตุ: เอกสารชุดนี้จัดทำขึ้นสำหรับระบบงาน MY53 เพื่อช่วยจัดการเอกสารพื้นฐาน ไม่ใช่คำปรึกษากฎหมายเฉพาะรายจากทนายความ');
  return lines.join('\n');
}

export function renderTemplateText(templateId, inputs = {}) {
  if (!Object.prototype.hasOwnProperty.call(TEMPLATE_DEFINITIONS, templateId)) {
    throw new Error(`Unknown templateId: ${String(templateId)}`);
  }

  const { normalized } = validateTemplateInputs(inputs);
  const entityMeta = ENTITY_MODES[normalized.entityType];
  const saleMeta = SALE_MODES[normalized.saleMode];

  let doc;
  if (templateId === 'pdpa_privacy_notice') {
    doc = renderPdpaTemplate(normalized, entityMeta, saleMeta);
  } else if (templateId === 'sales_agreement_receipt') {
    doc = renderSalesAgreementTemplate(normalized, entityMeta, saleMeta);
  } else if (templateId === 'anti_mule_aoc1441_sop') {
    doc = renderAntiMuleSopTemplate(normalized, entityMeta, saleMeta);
  } else {
    doc = renderSelfActivationGuideTemplate(normalized, entityMeta, saleMeta);
  }

  return {
    ...doc,
    plainText: serializePlainText(doc),
    markdownText: serializeMarkdown(doc),
  };
}
