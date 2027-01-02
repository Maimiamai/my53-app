// Pure ES Module for Track 1: Wholesale & Carrier Dealer Hub (MY53)
// Zero DOM or Node-only imports so this runs identically in browsers, jsc -m, and Node ESM.

export const SUPPLIER_TIERS = {
  consignment_zero: {
    id: 'consignment_zero',
    level: 0,
    label: 'ระดับ 0 · ฝากขายไร้สต็อก (Consignment / Dropship)',
    shortLabel: 'ระดับ 0 · ฝากขาย 0 ฿',
    moqSummary: '0–1 ซิม (สั่งตามออเดอร์จริง)',
    capitalSummary: '0 บาท (จ่ายต้นทุนเมื่อลูกค้าชำระเงินแล้ว)',
    description: 'เหมาะสำหรับทดสอบตลาดและหมุนเบอร์ VIP/ซิมเปล่าโดยไม่จมเงินทุนสต็อก',
  },
  low_moq_entry: {
    id: 'low_moq_entry',
    level: 1,
    label: 'ระดับ 1 · เริ่มต้น MOQ ต่ำ / คัดเบอร์',
    shortLabel: 'ระดับ 1 · MOQ ต่ำ 10–50 ซิม',
    moqSummary: '10–50 ซิม',
    capitalSummary: 'ประมาณการทุน ~1,000–15,000 บาท',
    description: 'เริ่มสต็อกซิมเปล่าหรือแพ็กคัดเบอร์ขนาดเล็กสำหรับขายออนไลน์ผ่านแอปหรือ LINE OA',
  },
  subdealer_retailer: {
    id: 'subdealer_retailer',
    level: 2,
    label: 'ระดับ 2 · ลูกตู้ / ตัวแทนย่อยค่ายมือถือ',
    shortLabel: 'ระดับ 2 · ลูกตู้ค่ายมือถือ',
    moqSummary: 'ตามรอบเบิกซิมจาก ADP / ดีลเลอร์พื้นที่',
    capitalSummary: 'เริ่มต้น ~3,000–20,000 บาท + ค่าเครื่องอ่านบัตร Smart Card Reader',
    description: 'สมัครผ่านแอป/ดีลเลอร์พื้นที่ ต้องมี Smart Card Reader ที่ค่ายรับรองหลัง พ.ย. 2568',
  },
  mid_wholesale: {
    id: 'mid_wholesale',
    level: 3,
    label: 'ระดับ 3 · ยี่ปั๊วฮับค้าส่ง (MBK / ฟอร์จูน)',
    shortLabel: 'ระดับ 3 · ฮับค้าส่ง MBK/ฟอร์จูน',
    moqSummary: '10–50 ซิม (คัดเกรด/ซิมรายปี) หรือ 100–500+ ซิม (ซิมเปล่าบริสุทธิ์)',
    capitalSummary: 'ประมาณการทุน ~5,000–80,000+ บาท',
    description: 'ศูนย์รวมค้าส่งซิมเปล่าและเบอร์คัดเกรดในกรุงเทพฯ สำหรับร้านออนไลน์และร้านตู้',
  },
  bulk_master_dealer: {
    id: 'bulk_master_dealer',
    level: 4,
    label: 'ระดับ 4 · Master Dealer / ศูนย์บริการ / ประมูล กสทช.',
    shortLabel: 'ระดับ 4 · รายใหญ่ / ประมูล กสทช.',
    moqSummary: '1,000+ ซิม/ลัง หรือประมูลรายเลขสวย',
    capitalSummary: 'ทุนสูง (20,000+ บาทต่อเลขประมูล ถึงหลักแสน/ล้านสำหรับแฟรนไชส์/ยกลัง)',
    description: 'ระดับศูนย์บริการตัวแทนหลัก ยกลัง B2B การประมูลเลขสวย กสทช. และกรณีศึกษาองค์กร',
  },
};

export const SUPPLIER_SOURCES = [
  {
    id: 'ais_partner',
    name: 'AIS Partner / ตัวแทนย่อยเติมเงินและคุมซิม (ARS) ผ่าน ADP / Telewiz',
    channelType: 'ตัวแทนย่อยค่ายมือถืออย่างเป็นทางการ (Sub-Dealer / ARS)',
    tier: 'subdealer_retailer',
    entitySupport: { individual: true, juristic: true },
    moqLabel: 'ตามแพ็กเริ่มต้นและโควตาจาก ADP / Telewiz ประจำพื้นที่',
    wholesalePriceRange: 'ต้องยืนยันกับ ADP ประจำจังหวัด (ขึ้นกับแพ็กซิมเริ่มต้นและโปรโมชันรายเดือน)',
    consignmentTerms: 'ไม่มีระบบฝากขายมาตรฐานจากสำนักงานใหญ่ AIS (หากมีเงื่อนไขเครดิตเฉพาะพื้นที่ต้องยืนยันกับ ADP โดยตรง)',
    estimatedCapitalThb: 'ประมาณ 3,000–15,000 บาท (รวมค่าเครื่องอ่านบัตร Smart Card Reader)',
    verificationStatus: 'official_public',
    applyUrl: 'https://aisapponline.ais.co.th/login/partner',
    contactChannels: [
      'Portal: https://aisapponline.ais.co.th/login/partner',
      'แอปตัวแทน: AIS Easy App',
      'สายด่วนตัวแทน AIS: 8700 (โทรฟรีจากซิมตัวแทนที่ลงทะเบียน) และ 02-700-9933',
      'ติดต่อผ่านดีลเลอร์ประจำจังหวัด (ADP) หรือศูนย์ Telewiz ในพื้นที่',
    ],
    sourceRefs: [
      {
        label: 'AIS Partner Portal (ข้อมูลทางการ)',
        url: 'https://aisapponline.ais.co.th/login/partner',
        kind: 'official',
      },
      {
        label: 'ช่องทางตัวแทน AIS Easy App / 8700 / 02-700-9933',
        url: 'https://www.ais.th/',
        kind: 'official',
      },
      {
        label: 'ราคาส่งและอัตราค่าคอมเติมเงิน/เปิดเบอร์ (ยืนยันกับ ADP พื้นที่)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'บัตรประชาชนตัวจริงของผู้สมัคร',
      'สำเนาหน้าสมุดบัญชีธนาคาร (ชื่อบัญชีต้องตรงกับผู้สมัคร)',
      'รูปถ่ายหน้าร้านค้าจริง / จุดให้บริการที่มีตัวตนชัดเจน',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคล (อายุไม่เกิน 6–12 เดือน ตามเกณฑ์ ADP)',
      'ใบทะเบียนภาษีมูลค่าเพิ่ม ภ.พ.20 (กรณีจด VAT)',
      'สำเนาบัตรประชาชนกรรมการผู้มีอำนาจลงนาม',
      'หน้าสมุดบัญชีธนาคารชื่อบริษัท + รูปถ่ายสถานประกอบการจริง',
    ],
    pros: [
      'บุคคลธรรมดาสามารถสมัครเป็นตัวแทนย่อยได้โดยไม่ต้องตั้งบริษัทใหญ่',
      'เปิดเบอร์ลงทะเบียนเข้าชื่อลูกค้าโดยตรงผ่าน AIS Easy App อย่างถูกต้องตามกฎ กสทช.',
      'มีรายได้เสริมจากค่าคอมมิชชันเติมเงินและแพ็กเกจเสริม (อัตราจริงขึ้นกับเงื่อนไขค่ายและ ADP)',
    ],
    risksAndRules: [
      'หลัง พ.ย. 2568 ร้านตัวแทนต้องใช้ Smart Card Reader ที่ค่ายรับรองในการอ่านบัตรประชาชนตัวจริงเท่านั้น',
      'ห้ามขอภาพถ่ายบัตรประชาชนหรือสแกนหน้าลูกค้าผ่านแชตมาลงทะเบียนแทนโดยเด็ดขาด',
      'ผู้เยาว์อายุต่ำกว่า 18 ปีต้องมีผู้ปกครองยืนยันตัวตนตามประกาศ กสทช. ก.พ. 2569',
    ],
    verifyBeforePaying: [
      'ตรวจสอบสถานะ ADP / เซลล์พื้นที่กับสายด่วน 8700 หรือ 02-700-9933 ก่อนโอนค่าสมัครหรือค่าซิม',
      'ยืนยันรุ่น Smart Card Reader ที่รองรับกับ AIS Easy App ณ ปัจจุบัน',
      'ขอตารางราคาส่งชุดเริ่มต้น ค่าคอมมิชชัน และเงื่อนไขยอดขั้นต่ำรายเดือนเป็นลายลักษณ์อักษร',
    ],
  },
  {
    id: 'ais_telewiz',
    name: 'AIS Telewiz (ดีลเลอร์รายใหญ่ระดับศูนย์บริการ)',
    channelType: 'แฟรนไชส์ / ศูนย์บริการตัวแทนรายใหญ่ (Franchise Dealer)',
    tier: 'bulk_master_dealer',
    entitySupport: { individual: false, juristic: true },
    moqLabel: 'โควตาหลักร้อยถึงพันซิมตามข้อตกลงศูนย์บริการ',
    wholesalePriceRange: 'ต้องยืนยันตรงกับฝ่ายบริหารดีลเลอร์ AIS (เงื่อนไขเฉพาะสัญญาแฟรนไชส์)',
    consignmentTerms: 'ต้องยืนยันกับฝ่ายดีลเลอร์สำนักงานใหญ่ (มักใช้ระบบวงเงินค้ำประกัน/เครดิตคู่ค้า ไม่ใช่ฝากขายรายย่อย)',
    estimatedCapitalThb: 'ทุนสูง (นิติบุคคล + ทำเลศูนย์การค้า/อาคารพาณิชย์ + เงินค้ำประกัน)',
    verificationStatus: 'verify_with_vendor',
    applyUrl: 'https://www.ais.th/',
    contactChannels: [
      'ติดต่อฝ่ายบริหารตัวแทนจำหน่าย (Dealer Management) สำนักงานใหญ่ AIS โดยตรง',
      'สายด่วนตัวแทน AIS: 02-700-9933',
    ],
    sourceRefs: [
      {
        label: 'เว็บไซต์ทางการ AIS',
        url: 'https://www.ais.th/',
        kind: 'official',
      },
      {
        label: 'เกณฑ์เปิดสาขา พื้นที่ และเงินค้ำประกัน (ยืนยันกับฝ่ายดีลเลอร์)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'โดยทั่วไปไม่เปิดรับบุคคลธรรมดาในระดับศูนย์บริการเต็มรูปแบบ (แนะนำสมัครระดับ AIS Partner แทน)',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคลพร้อมวัตถุประสงค์ประกอบกิจการค้าปลีก-ส่งอุปกรณ์สื่อสาร',
      'เอกสารทะเบียนภาษีมูลค่าเพิ่ม ภ.พ.20 และงบการเงิน',
      'แบบแปลนและสิทธิการใช้พื้นที่ทำเลเป้าหมาย + หนังสือค้ำประกันธนาคาร (Bank Guarantee)',
    ],
    pros: [
      'ได้รับสิทธิจำหน่ายและบริการหลังการขายครบวงจรในระดับศูนย์ตัวแทนหลัก',
      'มีอำนาจต่อรองโควตาซิมและเบอร์รายเดือน/เบอร์สวยสูงกว่าลูกตู้ทั่วไป',
    ],
    risksAndRules: [
      'เปิดรับเฉพาะบางพื้นที่ที่ยังไม่มีศูนย์ทับซ้อน (Selective Area-Based Franchise)',
      'มีเงื่อนไขยอดขายรายเดือน (KPI) และข้อผูกมัดมาตรฐานตกแต่งร้านของแบรนด์',
    ],
    verifyBeforePaying: [
      'ขอเงื่อนไขสัญญาแฟรนไชส์ เขตพื้นที่คุ้มครอง และค่าธรรมเนียมแรกเข้า/เงินค้ำประกันจากทีมงานทางการเท่านั้น',
      'ประเมินระยะเวลาคืนทุนเมื่อเทียบกับการเริ่มต้นเป็นลูกตู้หรือร้านซิมออนไลน์',
    ],
  },
  {
    id: 'true_smart_merchant',
    name: 'True Smart Merchant / ลูกตู้ True-dtac',
    channelType: 'ตัวแทนย่อยและร้านค้าพันธมิตร True-dtac (Sub-Dealer)',
    tier: 'subdealer_retailer',
    entitySupport: { individual: true, juristic: true },
    moqLabel: 'ตามแพ็กเกจซิมตัวแทนที่เปิดให้สั่งในระบบและดีลเลอร์พื้นที่',
    wholesalePriceRange: 'ราคาชุดซิมเริ่มต้น/โปรโมชันแสดงภายในแอป True Smart Merchant (ยืนยันตามรอบแคมเปญ)',
    consignmentTerms: 'ไม่มีระบบฝากขายจากสำนักงานใหญ่ (หากมีรอบบิลส่งของให้ตรวจสอบกับดีลเลอร์พื้นที่)',
    estimatedCapitalThb: 'ประมาณ 3,000–20,000 บาท (รวมค่า Smart Card Reader กรณีเปิดเบอร์หน้าร้าน)',
    verificationStatus: 'official_public',
    applyUrl: 'https://www.truesmartmerchant.com/',
    contactChannels: [
      'เว็บไซต์/แอป: https://www.truesmartmerchant.com/',
      'Call Center ตัวแทน: 1326',
      'LINE Official: @TrueSmartMerchant',
    ],
    sourceRefs: [
      {
        label: 'True Smart Merchant Portal (ข้อมูลทางการ)',
        url: 'https://www.truesmartmerchant.com/',
        kind: 'official',
      },
      {
        label: 'ราคาส่งซิมและเรตค่าคอมล่าสุด (ตรวจสอบในแอป / Call Center 1326)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'บัตรประชาชนตัวจริงของผู้สมัคร',
      'รูปถ่ายหน้าร้านพร้อมป้ายร้าน และรูปถ่ายสินค้า/จุดขายจริง',
      'หน้าสมุดบัญชีธนาคาร + บัญชี TrueMoney Wallet ที่ยืนยันตัวตนแล้ว',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคลฉบับล่าสุด',
      'ภ.พ.20 (กรณีจดทะเบียนภาษีมูลค่าเพิ่ม)',
      'สำเนาบัตรประชาชนกรรมการผู้มีอำนาจ + สมุดบัญชีธนาคารนิติบุคคล',
    ],
    pros: [
      'ครอบคลุมทั้งโครงข่าย True และ dtac ในเครือเดียวกัน ลดจำนวนระบบที่ต้องบริหาร',
      'บุคคลธรรมดาสมัครได้ผ่านแอปและมีช่องทาง 1326 / LINE @TrueSmartMerchant ให้ตรวจสอบข้อมูล',
    ],
    risksAndRules: [
      'กรณีรับลงทะเบียนซิมให้ลูกค้าหน้าร้าน ต้องเสียบบัตรประชาชนจริงผ่าน Smart Card Reader ที่ค่ายกำหนด',
      'ห้ามถ่ายภาพบัตรประชาชนหรือให้ลูกค้าส่งเอกสารทางแชตมาเปิดเบอร์แทนเด็ดขาด',
    ],
    verifyBeforePaying: [
      'ยืนยันสิทธิ์การเปิดซิม (Activation Rights) ว่าเป็นระดับรับจ่าย/เติมเงินอย่างเดียวหรือเปิดซิมได้ด้วย',
      'เช็กความเข้ากันได้ของ Smart Card Reader กับระบบ True App / True Smart Merchant ก่อนซื้ออุปกรณ์',
    ],
  },
  {
    id: 'my_by_nt',
    name: 'my by NT / NT Mobile Dealer (บมจ. โทรคมนาคมแห่งชาติ)',
    channelType: 'ตัวแทนจำหน่ายบริการโทรศัพท์เคลื่อนที่รัฐวิสาหกิจ (NT Dealer)',
    tier: 'subdealer_retailer',
    entitySupport: { individual: true, juristic: true },
    moqLabel: 'ต้องยืนยัน MOQ เงินมัดจำ และโควตาสั่งซิมกับศูนย์บริการลูกค้า NT',
    wholesalePriceRange: 'ต้องยืนยันกับศูนย์บริการ NT ในพื้นที่ (ขึ้นกับแพ็กซิมเติมเงิน/ซิมเน็ต)',
    consignmentTerms: 'ต้องยืนยันเงื่อนไขกับ NT โดยตรง (โดยทั่วไปเป็นระบบวางหลักประกันหรือซื้อขาดตามสัญญาตัวแทน)',
    estimatedCapitalThb: 'ต้องยืนยันเงินประกันและสต็อกขั้นต่ำกับศูนย์บริการ NT พื้นที่',
    verificationStatus: 'official_public',
    applyUrl: 'https://www.mybynt.com/',
    contactChannels: [
      'เว็บไซต์ my by NT: https://www.mybynt.com/',
      'เว็บไซต์ NT: https://www.ntplc.co.th/',
      'ศูนย์บริการลูกค้า NT ทั่วประเทศ และ Call Center 1888',
    ],
    sourceRefs: [
      {
        label: 'my by NT (ข้อมูลทางการ)',
        url: 'https://www.mybynt.com/',
        kind: 'official',
      },
      {
        label: 'บมจ. โทรคมนาคมแห่งชาติ (NT)',
        url: 'https://www.ntplc.co.th/',
        kind: 'official',
      },
      {
        label: 'เงินมัดจำ MOQ และอัตราส่วนลดตัวแทน (ยืนยันกับศูนย์บริการ NT)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'บัตรประชาชนตัวจริงและทะเบียนบ้าน (ตามแบบฟอร์มศูนย์ NT)',
      'หลักฐานหน้าร้านจริงและแผนที่ตั้งจุดจำหน่าย',
      'สำเนาหน้าสมุดบัญชีธนาคารรับผลตอบแทน',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคล + ภ.พ.20 (ถ้ามี)',
      'สำเนาบัตรประชาชนกรรมการผู้มีอำนาจลงนาม',
      'บัญชีธนาคารนิติบุคคลและหนังสือมอบอำนาจ (กรณีให้ผู้แทนไปยื่นเรื่อง)',
    ],
    pros: [
      'มีกลุ่มลูกค้าเฉพาะทางที่นิยมแพ็กเกจเน็ตความเร็วคงที่และซิมสำรองราคาประหยัด',
      'ยื่นสมัครและสอบถามเงื่อนไขได้โดยตรงที่ศูนย์บริการ NT ที่มีตัวตนชัดเจน',
    ],
    risksAndRules: [
      'ต้องมีหน้าร้านจริงในการยื่นขอเป็นตัวแทน และต้องปฏิบัติตามเกณฑ์ KYC กสทช. เช่นเดียวกับค่ายเอกชน',
      'เงื่อนไขมัดจำและอัตราค่าตอบแทนอาจแตกต่างกันตามประเภทสัญญาและเขตพื้นที่',
    ],
    verifyBeforePaying: [
      'สอบถาม Call Center 1888 หรือศูนย์บริการ NT ใกล้บ้านถึงเกณฑ์ Smart Card Reader และรอบเบิกซิม',
      'ตรวจสอบวันหมดอายุซิมเติมเงินและเงื่อนไขการคืน/เปลี่ยนซิมในสัญญาตัวแทน',
    ],
  },
  {
    id: 'low_moq_starter_pack',
    name: 'แพ็กเริ่มต้นคัดเบอร์ & ซิมเปล่ารายย่อย (จากดีลเลอร์พื้นที่/ค้าส่งลอตเล็ก)',
    channelType: 'ลอตเริ่มต้นสำหรับร้านค้าออนไลน์ใหม่ (Low-MOQ Starter)',
    tier: 'low_moq_entry',
    entitySupport: { individual: true, juristic: true },
    moqLabel: '10–50 ซิม (คัดเบอร์พื้นฐานหรือซิมแพ็กเริ่มต้น)',
    wholesalePriceRange: 'ประมาณการตลาด ~35–120 บาท/ซิม สำหรับซิมเปล่า/คัดเบอร์เริ่มต้น (ยืนยันตามรายชื่อเบอร์)',
    consignmentTerms: 'ส่วนใหญ่ชำระเงินสด/โอนเมื่อรับสินค้า (บางรายให้สิทธิจองรายการเบอร์ระยะสั้น 24–48 ชม.)',
    estimatedCapitalThb: 'ประมาณ 1,000–15,000 บาท',
    verificationStatus: 'market_estimate',
    applyUrl: '',
    contactChannels: [
      'ติดต่อผ่านร้านค้าส่งซิมที่มีตัวตนตรวจสอบได้ หรือตัวแทนพื้นที่ที่มีใบเสร็จ',
    ],
    sourceRefs: [
      {
        label: 'ประมาณการช่วงราคาตลาดลอตเล็ก 10–50 ซิม (ควรเทียบหลายเจ้า)',
        url: '',
        kind: 'market_estimate',
      },
      {
        label: 'ใบยืนยันซิมยังไม่ลงทะเบียนและวันหมดอายุ (ยืนยันกับผู้ขาย)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'ข้อมูลผู้สั่งซื้อ ชื่อ-ที่อยู่จัดส่ง และชื่อบัญชีผู้โอนที่ตรงกัน (เพื่อออกบิลต้นทุน ม.40(8))',
    ],
    juristicDocs: [
      'ข้อมูลบริษัท เลขประจำตัวผู้เสียภาษี 13 หลัก และที่อยู่สำหรับออกใบกำกับภาษี',
    ],
    pros: [
      'ใช้เงินทุนเริ่มต้นต่ำ คุมความเสี่ยงซิมหมดอายุค้างสต็อกได้ดี',
      'สามารถนำรายการเบอร์มาตรวจผลรวมและเลขศาสตร์ก่อนสั่งซื้อลอตใหญ่',
    ],
    risksAndRules: [
      'ต้นทุนต่อหน่วยสูงกว่ายกลัง 100–1,000 ซิม จึงควรตั้งราคาขายสะท้อนค่าแพ็กเกจและ GP แพลตฟอร์ม',
      'ต้องระวังซิมเหลือสต็อกที่อายุเปิดเบอร์เหลือน้อยกว่า 6 เดือน',
    ],
    verifyBeforePaying: [
      'ขอรูปหน้าซองเห็นบาร์โค้ด/ICCID และวันหมดอายุก่อนโอนเงิน',
      'ขอคำยืนยันเป็นข้อความว่าซิมทั้งหมดยังไม่เคยลงทะเบียนในชื่อใครมาก่อน 100%',
    ],
  },
  {
    id: 'mbk_wholesale',
    name: 'ฮับค้าส่ง MBK Center ชั้น 4 (มาบุญครอง)',
    channelType: 'ศูนย์กลางค้าส่งมือถือและเบอร์มงคล (Physical Wholesale Hub)',
    tier: 'mid_wholesale',
    entitySupport: { individual: true, juristic: true },
    moqLabel: '10–50 ซิม (คัดเกรด/ซิมรายปี) หรือ 100–500+ ซิม (ซิมเปล่าบริสุทธิ์)',
    wholesalePriceRange: 'ประมาณการตลาด ~20–60 บาท/ซิม (ซิมเปล่าทั่วไป) และ ~150–1,500+ บาท/ซิม (เบอร์คัดเกรด/ซิมรายปี — ยืนยันราคาจริงรายลอต)',
    consignmentTerms: 'ร้านค้าส่งส่วนใหญ่เน้นขายขาด/ชำระตามออเดอร์ (สิทธิ์ฝากขายเฉพาะคู่ค้าประจำ ต้องยืนยันกับร้านโดยตรง)',
    estimatedCapitalThb: 'ประมาณ 5,000–80,000+ บาท (ขึ้นกับเกรดเบอร์และจำนวนลอต)',
    verificationStatus: 'market_estimate',
    applyUrl: '',
    contactChannels: [
      'เดินสำรวจและเจรจาหน้าร้านจริงโซนขายส่งโทรศัพท์/ซิมการ์ด ชั้น 4 MBK Center (เช่น กลุ่มร้านค้าส่งและตัวแทนคัดเบอร์)',
    ],
    sourceRefs: [
      {
        label: 'ประมาณการราคาส่งตลาด MBK ชั้น 4 (อ้างอิงโครงสร้างตลาดจริง ควรเช็กราคาหน้างาน)',
        url: '',
        kind: 'market_estimate',
      },
      {
        label: 'เงื่อนไขรับประกันซิมใหม่ 100% และการออกใบเสร็จ/ใบกำกับภาษี (ยืนยันกับร้าน)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'ข้อมูลผู้ซื้อจริงสำหรับการออกบิลเงินสด/ใบเสร็จรับเงินเพื่อใช้เป็นหลักฐานต้นทุน ม.40(8)',
    ],
    juristicDocs: [
      'หนังสือรับรองบริษัท / ข้อมูล ภ.พ.20 เพื่อขอออกใบกำกับภาษีเต็มรูปสำหรับลงบัญชีต้นทุน',
    ],
    pros: [
      'เห็นสินค้าจริง ตรวจสภาพซอง วันหมดอายุ และคัดเลขเบอร์หน้างานได้ทันที',
      'ใกล้ศูนย์บริการค่ายมือถือหลายค่าย สะดวกกรณีต้องนัดโอนสิทธิ์เบอร์คัดเกรด',
    ],
    risksAndRules: [
      'ต้องระวังซิมที่ถูกเปิดเบอร์ไว้ล่วงหน้าแล้ว (Pre-registered) ซึ่งห้ามนำมาขายต่อโดยไม่โอนสิทธิ์เด็ดขาด',
      'ร้านค้าส่งบางรายคิดราคาเงินสดและไม่ออกบิลภาษีหากไม่แจ้งล่วงหน้า',
    ],
    verifyBeforePaying: [
      'ให้ผู้ขายยืนยันเป็นลายลักษณ์อักษรในบิลว่าเป็นซิมเปล่าที่ยังไม่ลงทะเบียน 100%',
      'ตรวจวันหมดอายุหน้าซองทุกปึกให้เหลืออย่างน้อย 6–12 เดือน',
      'ตรวจสอบว่าออกใบเสร็จรับเงิน/ใบกำกับภาษีระบุเลข Lot หรือรายการเบอร์ได้หรือไม่',
    ],
  },
  {
    id: 'fortune_wholesale',
    name: 'ฮับค้าส่ง Fortune Town ชั้น 2–3 (ฟอร์จูนทาวน์)',
    channelType: 'ศูนย์กลางค้าส่งไอที ซิมเน็ต และเบอร์คัดเกรด (Physical Wholesale Hub)',
    tier: 'mid_wholesale',
    entitySupport: { individual: true, juristic: true },
    moqLabel: '10–50 ซิม (ซิมเทพ/คัดเบอร์) หรือ 100–300+ ซิม (ซิมเปล่าลอต)',
    wholesalePriceRange: 'ประมาณการตลาด ~20–60 บาท/ซิม (ซิมเปล่าทั่วไป) ส่วนเบอร์คัดเกรด/VIP ขึ้นกับราคาเสนอรายลอต',
    consignmentTerms: 'จำกัดเฉพาะข้อตกลงในกลุ่มคู่ค้าประจำหรือดีลเลอร์ที่รู้จักกัน (verify_with_vendor)',
    estimatedCapitalThb: 'ประมาณ 5,000–60,000+ บาท',
    verificationStatus: 'market_estimate',
    applyUrl: '',
    contactChannels: [
      'ติดต่อหน้าร้านโซนมือถือ/ไอที ชั้น 2–3 ศูนย์การค้า Fortune Town (พระราม 9)',
    ],
    sourceRefs: [
      {
        label: 'ประมาณการราคาส่งตลาด Fortune Town (เปรียบเทียบหลายร้านก่อนสั่งลอต)',
        url: '',
        kind: 'market_estimate',
      },
      {
        label: 'สถานะซิมยังไม่ลงทะเบียน วันหมดอายุ และการออกบิลภาษี (ยืนยันกับร้าน)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'ชื่อ-นามสกุลและที่อยู่ผู้ซื้อสำหรับออกบิลเงินสด/ใบเสร็จรับเงินต้นทุน',
    ],
    juristicDocs: [
      'ชื่อบริษัท เลขประจำตัวผู้เสียภาษี 13 หลัก และที่อยู่สำนักงานใหญ่สำหรับใบกำกับภาษี',
    ],
    pros: [
      'มีตัวเลือกร้านค้าส่งทั้งซิมเน็ต ซิมรายปี และซิมเปล่าให้เทียบราคาหลายเจ้าในพื้นที่เดียว',
      'ตรวจสภาพซองซิมและทดสอบการสแกนบาร์โค้ดหน้างานก่อนชำระเงินได้',
    ],
    risksAndRules: [
      'ซิมโปรรายปีบางรุ่นมีเงื่อนไขวันเปิดใช้งานสุดท้าย (Last Activation Date) สั้นกว่าซิมเติมเงินปกติ',
      'ห้ามรับซิมที่มีร่องรอยแกะซองหรือลงทะเบียนค้างชื่อบุคคลอื่นมาก่อน',
    ],
    verifyBeforePaying: [
      'เช็กวันหมดอายุเปิดซิมให้เหลืออย่างน้อย 6–12 เดือนก่อนซื้อเข้าสต็อก',
      'ขอเอกสารบิล/ใบกำกับภาษีที่ระบุจำนวน รุ่นซิม และคำรับรองว่าเป็นซิมใหม่ยังไม่เปิดใช้งาน',
    ],
  },
  {
    id: 'online_master_wholesale',
    name: 'ดีลเลอร์ขายส่งซิมเปล่าออนไลน์ (Wholesale Sub-Dealer B2B)',
    channelType: 'ผู้ค้าส่งซิมเปล่ายกลัง B2B (Online Carton Wholesale)',
    tier: 'bulk_master_dealer',
    entitySupport: { individual: true, juristic: true },
    moqLabel: '100–1,000+ ซิม (สั่งเป็นกล่อง/ลังตามรายการ ICCID)',
    wholesalePriceRange: 'ประมาณการตลาดตามเรตยกลัง (มักถูกกว่ารายย่อยอย่างมีนัยสำคัญ — ต้องยืนยันใบเสนอราคาจริง)',
    consignmentTerms: 'ดีลเลอร์บางรายมีระบบส่งไฟล์สต็อกให้ Dropship แต่ส่วนใหญ่ขายขาด B2B (verify_with_vendor)',
    estimatedCapitalThb: 'ประมาณ 15,000–100,000+ บาทต่อรอบสั่งซื้อ',
    verificationStatus: 'verify_with_vendor',
    applyUrl: '',
    contactChannels: [
      'ติดต่อผ่านช่องทาง B2B ของผู้ค้าส่งที่มีนิติบุคคลและหน้าร้านตรวจสอบได้ชัดเจน',
    ],
    sourceRefs: [
      {
        label: 'ประมาณการโครงสร้างราคาซิมเปล่ายกลัง B2B',
        url: '',
        kind: 'market_estimate',
      },
      {
        label: 'เอกสารรับรอง ICCID/Lot, สถานะยังไม่ลงทะเบียน และใบกำกับภาษี (ยืนยันกับผู้ขาย)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'สำเนาทะเบียนพาณิชย์ (หากมี) และบัญชีธนาคารชื่อตรงผู้สั่งซื้อ',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคล + ภ.พ.20 เพื่อเปิดหน้าบัญชีคู่ค้า B2B และขอใบกำกับภาษีเต็มรูป',
    ],
    pros: [
      'ได้ต้นทุนต่อซิมต่ำที่สุดในกลุ่มซิมเปล่า ทำให้แข่งขันราคาบน Marketplace และ LINE OA ได้ดี',
      'มักมีไฟล์รายการเลขหมาย (Excel/CSV) และช่วง ICCID ให้คัดกรองเลขศาสตร์ล่วงหน้าได้',
    ],
    risksAndRules: [
      'ความเสี่ยงสูงสุดของการซื้อออนไลน์คือมิจฉาชีพแอบอ้างเป็นดีลเลอร์ หรือส่งซิมหมดอายุ/ซิมมือสอง',
      'ต้องระวังกฎ กสทช. และ พ.ร.ก. ซิมม้า หากไม่มีหลักฐานแหล่งที่มาของซิมที่ตรวจสอบย้อนหลังได้',
    ],
    verifyBeforePaying: [
      'ขอหนังสือรับรองนิติบุคคลหรือตรวจหน้าร้าน/ชื่อบัญชีบริษัทของผู้ขายก่อนโอนเงินมัดจำทุกครั้ง',
      'บังคับให้ผู้ขายส่งรายการ ICCID / Lot และใบรับรองเป็นลายลักษณ์อักษรว่าซิมยังไม่ลงทะเบียน 100%',
      'ตรวจวันหมดอายุหน้าซองและเงื่อนไขรับเปลี่ยนคืนกรณีเปิดซิมไม่ผ่านจากระบบค่าย',
    ],
  },
  {
    id: 'consignment_zero',
    name: 'ระบบฝากขาย / นายหน้าไร้สต็อก (Consignment & Dropship)',
    channelType: 'ฝากขายและนายหน้าจับคู่เบอร์ (Zero-CapEx Dropship)',
    tier: 'consignment_zero',
    entitySupport: { individual: true, juristic: true },
    moqLabel: '0–1 ซิม (ไม่ต้องสต็อกของล่วงหน้า)',
    wholesalePriceRange: 'ราคาส่งตามตารางของต้นทาง ชำระเฉพาะเมื่อลูกค้าจ่ายเงินแล้ว (ทุนตั้งต้น 0 บาท)',
    consignmentTerms: 'ผู้ขายนำรายการเบอร์ไปทำการตลาด -> ลูกค้าโอนซื้อ -> ต้นทางส่งซิมเปล่าให้ลูกค้าเปิดเอง หรือนัดโอนสิทธิ์ที่ศูนย์ 100% -> ผู้ขายรับส่วนต่าง/ค่านายหน้า',
    estimatedCapitalThb: '0 บาท (ทุนหมุนเวียนเฉพาะค่าการตลาดถ้ามี)',
    verificationStatus: 'market_estimate',
    applyUrl: '',
    contactChannels: [
      'ทำความตกลงกับยี่ปั๊ว, ดีลเลอร์, หรือเจ้าของเบอร์รายบุคคลที่มีเอกสารยืนยันสิทธิ์ชัดเจน',
    ],
    sourceRefs: [
      {
        label: 'โครงสร้างตลาดฝากขาย/นายหน้าเบอร์ในไทย (ไม่ใช้ทุนสต็อก)',
        url: '',
        kind: 'market_estimate',
      },
      {
        label: 'สัญญาฝากขาย ส่วนแบ่งกำไร และเวลาตัดยอดสต็อก (ยืนยันกับเจ้าของสต็อก)',
        url: '',
        kind: 'verify_with_vendor',
      },
    ],
    individualDocs: [
      'ข้อตกลงฝากขาย/นายหน้า + บัญชีธนาคารรับส่วนแบ่งที่แยกจากบัญชีส่วนตัว',
    ],
    juristicDocs: [
      'สัญญาแต่งตั้งตัวแทนจำหน่าย/นายหน้า + การออกใบกำกับภาษีค่าคอมมิชชันหรือบิลซื้อขายตามรูปแบบสัญญา',
    ],
    pros: [
      'ไม่จมเงินทุน 0 บาท และไม่มีความเสี่ยงซิมหมดอายุค้างมือ',
      'เหมาะที่สุดสำหรับทดสอบตลาดจริง 2–4 สัปดาห์แรกก่อนตัดสินใจซื้อสต็อกเอง',
    ],
    risksAndRules: [
      'ข้อควรระวังทางภาษี: หากรับเป็น "ค่านายหน้าล้วน" สรรพากรจัดเป็นเงินได้ ม.40(2) (หักเหมาได้น้อยกว่าการซื้อมาขายไป ม.40(8))',
      'เสี่ยงขายเบอร์ซ้ำซ้อนหากต้นทางไม่ล็อกสต็อกให้ทันทีหลังรับจอง',
      'ห้ามให้ต้นทางส่งซิมที่ลงทะเบียนชื่อบุคคลอื่นไปแล้วโดยเด็ดขาด ต้องเป็นซิมเปล่าหรือโอนสิทธิ์เสร็จ 100% เท่านั้น',
    ],
    verifyBeforePaying: [
      'ตกลงเวลาจองเบอร์ (Lock Stock) และระยะเวลาจัดส่ง/โอนสิทธิ์เป็นลายลักษณ์อักษร',
      'ตรวจให้ชัดว่าใบเสร็จลูกค้าจะออกในนามผู้ขาย (ซื้อมาขายไป) หรือในนามเจ้าของสต็อก (นายหน้า)',
    ],
  },
  {
    id: 'nbtc_auction',
    name: 'ประมูลเลขสวย กสทช. (NBTC Number Auction)',
    channelType: 'การประมูลหมายเลขโทรศัพท์สวยจากหน่วยงานกำกับดูแล (Official Auction)',
    tier: 'bulk_master_dealer',
    entitySupport: { individual: true, juristic: true },
    moqLabel: 'ประมูลรายเลขหมาย (1 เบอร์ขึ้นไปตามรอบเปิดประมูล)',
    wholesalePriceRange: 'ราคาเริ่มต้นประมูลทางการตั้งแต่ 20,000 บาทขึ้นไปจนถึงหลักล้าน (ขึ้นกับระดับ Platinum / Gold)',
    consignmentTerms: 'กสทช. ไม่มีระบบฝากขาย (แต่ผู้ชนะประมูลบางรายนำหนังสือรับรองสิทธิมาฝากนายหน้า VIP ช่วยหาผู้ซื้อต่อ — verify_with_vendor)',
    estimatedCapitalThb: '20,000–1,000,000+ บาท (รวมหลักประกันการเข้าประมูล)',
    verificationStatus: 'official_public',
    applyUrl: 'https://auction.nbtc.go.th/',
    contactChannels: [
      'เว็บไซต์ประมูลทางการ: https://auction.nbtc.go.th/',
      'สำนักงาน กสทช.: https://www.nbtc.go.th/',
    ],
    sourceRefs: [
      {
        label: 'ระบบประมูลเลขหมายสวย สำนักงาน กสทช. (ข้อมูลทางการ)',
        url: 'https://auction.nbtc.go.th/',
        kind: 'official',
      },
      {
        label: 'กติกาการโอนสิทธิผู้ชนะประมูลรายรอบ (ตรวจสอบประกาศ กสทช.)',
        url: 'https://www.nbtc.go.th/',
        kind: 'official',
      },
    ],
    individualDocs: [
      'บัตรประชาชนตัวจริงของผู้ลงทะเบียนเข้าประมูล และหลักประกันตามประกาศ กสทช. ในรอบนั้น',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคล, สำเนาบัตรประชาชนกรรมการ, หนังสือมอบอำนาจ (กรณีให้ผู้แทนประมูล) และหลักประกันตามประกาศ',
    ],
    pros: [
      'ถูกต้องตามกฎหมาย 100% พร้อมหนังสือรับรองสิทธิหมายเลขจาก กสทช.',
      'ใช้อ้างอิงราคาตลาดกลางสำหรับเบอร์ระดับ Super-VIP และอธิบายความหายากให้ลูกค้าได้ชัดเจน',
    ],
    risksAndRules: [
      'เงินลงทุนต่อเบอร์สูงมากและรอบหมุนเงินทุนช้ากว่าซิมระดับประหยัด–กลาง',
      'ต้องปฏิบัติตามระยะเวลาเปิดใช้งานและการโอนสิทธิของผู้ชนะประมูลตามประกาศ กสทช. อย่างเคร่งครัด',
    ],
    verifyBeforePaying: [
      'อ่านประกาศหลักเกณฑ์การประมูลแต่ละครั้งให้ครบ ทั้งหลักประกัน ระยะเวลาชำระเงิน และเงื่อนไขการโอนสิทธิ',
      'ประเมินสภาพคล่องผู้ซื้อจริงก่อนเข้าประมูลเพื่อถือสต็อกเอง',
    ],
  },
  {
    id: 'corporate_vending_fleet',
    name: 'ซิมองค์กรบริษัทตู้ Vending เดิม (อ้างอิงเฉพาะโครงการ)',
    channelType: 'กรณีศึกษาภายในองค์กร (Conditional / Gray — ต้องตรวจสัญญา)',
    tier: 'bulk_master_dealer',
    entitySupport: { individual: false, juristic: true },
    moqLabel: 'เฉพาะเบอร์ที่รองรับโทร+OTP (ไม่ใช่ M2M/IoT) ที่ครบสัญญาและไม่กระทบฟลีตตู้',
    wholesalePriceRange: 'ขึ้นกับอัตราแพ็กเกจในสัญญาองค์กร (Corporate MSA) ของบริษัทเดิม (verify_with_vendor)',
    consignmentTerms: 'ไม่ใช้กับระบบฝากขายภายนอก (เป็นสิทธิ์บริหารภายในนิติบุคคลเท่านั้น)',
    estimatedCapitalThb: 'ขึ้นกับเงื่อนไขสัญญาองค์กรและค่าปรับเปลี่ยนแพ็กเกจ (ถ้ามี)',
    verificationStatus: 'verify_with_vendor',
    applyUrl: './market.html#lawyer-brief',
    contactChannels: [
      'ตรวจสอบสัญญาองค์กร (Corporate MSA) กับผู้ดูแลบัญชีองค์กร (AM) และทนายความส่วนตัว',
      'ดูรายละเอียดการแยกประเภทซิมในหน้า ./market.html และ ./venn.html',
    ],
    sourceRefs: [
      {
        label: 'คำถามส่งทนาย & กฎหมายสัญญาองค์กร (./market.html)',
        url: './market.html#lawyer-brief',
        kind: 'verify_with_vendor',
      },
      {
        label: 'แผนภาพ Venn แยกซิม M2M/IoT vs เบอร์มือถือ (./venn.html)',
        url: './venn.html',
        kind: 'official',
      },
    ],
    individualDocs: [
      'ไม่สามารถดำเนินการในนามบุคคลธรรมดาได้โดยตรง (ต้องดำเนินการโดยนิติบุคคลเจ้าของสัญญาเดิม)',
    ],
    juristicDocs: [
      'หนังสือรับรองนิติบุคคลและตราประทับบริษัทเจ้าของสัญญาเดิม',
      'บัตรประชาชนกรรมการผู้มีอำนาจ / หนังสือมอบอำนาจสำหรับทำเรื่องโอนสิทธิ์ที่ศูนย์บริการ',
      'คำรับรองจากทนายว่าสัญญา Corporate MSA ไม่มีข้อห้าม Anti-Resale และไม่กระทบฟลีตตู้ Vending',
    ],
    pros: [
      'หากบริษัทมีเบอร์Voice/OTP เดิมที่ครบสัญญาแล้วและไม่ถูกห้ามโอน อาจไม่มีต้นทุนซิมเปล่าเพิ่ม',
    ],
    risksAndRules: [
      'ห้ามนำซิม M2M/IoT มาขายเป็นเบอร์มงคลเด็ดขาด เพราะระบบปิดการโทรออกและรับ SMS OTP',
      'ความเสี่ยงระดับฟลีต (Fleet Contagion): หากสัญญาองค์กรห้ามขายต่อ ค่ายอาจตัดส่วนลดหรือระงับบัญชีซิมตู้ทั้งบริษัท',
      'ต้องล็อกกฎโอนสิทธิ์ที่ศูนย์บริการเสร็จสมบูรณ์ 100% ก่อนส่งมอบซิมให้ผู้ซื้อเสมอ (ห้ามโอนลอย)',
    ],
    verifyBeforePaying: [
      'ส่งสัญญา Corporate MSA ให้ทนายตรวจ Anti-Resale Clause และค่าปรับก่อนโอนเบอร์แรก',
      'ยืนยันกับผู้ดูแลบัญชีองค์กรว่าเบอร์เป้าหมายเป็นประเภทโทร+รับ OTP ได้และพ้นสัญญาผูกมัด 12–24 เดือนแล้ว',
    ],
  },
];

export const ONBOARDING_COMPARISON = [
  {
    dimension: '1. เอกสารเริ่มต้น & ความคล่องตัว',
    individual: 'ใช้บัตรประชาชน + หน้าสมุดบัญชีชื่อตรง + รูปหน้าร้าน/จุดขายจริง (สมัครลูกตู้/ขายซิมเปล่าได้เร็ว)',
    juristic: 'ต้องใช้หนังสือรับรองบริษัท (ไม่เกิน 6–12 ด.) + บัตรกรรมการ + บัญชีบริษัท + เอกสารภาษี (ขั้นตอนมากกว่า)',
  },
  {
    dimension: '2. ทะเบียนพาณิชย์ & วัตถุประสงค์ธุรกิจ',
    individual: 'จดทะเบียนพาณิชย์ (อิเล็กทรอนิกส์) ภายใน 30 วันหลังเริ่มขาย ค่าธรรมเนียมประมาณ 50 บาท',
    juristic: 'ตรวจสอบวัตถุประสงค์บริษัท (DBD ข้อ 3) ว่าครอบคลุมการค้าปลีก-ส่งอุปกรณ์สื่อสาร/ซิมการ์ด',
  },
  {
    dimension: '3. ภาษีเงินได้ & ค่าใช้จ่าย',
    individual: 'ขายซิม/เบอร์ถือเป็นการขายสินค้า ม.40(8) ต้องยื่นครึ่งปี ภ.ง.ด.94 (ก.ค.–ก.ย.) และประจำปี ภ.ง.ด.90 (ม.ค.–มี.ค.) · กับดักสำคัญ: ซิมทุนต่ำกำไรสูงคุ้มที่จะหักเหมา 60% แต่เบอร์คัดเกรดแพง (ทุน >60%) ต้องมีบิลต้นทุนจากยี่ปั๊วจึงจะหักตามจริงได้ (นายหน้าล้วนถูกจัดเป็น ม.40(2))',
    juristic: 'เสียภาษีเงินได้นิติบุคคล (CIT) จากกำไรสุทธิ (มีสิทธิอัตรา SME) ต้องมีใบกำกับ/บิลต้นทุนครบชุดและยื่น ภ.ง.ด.51 ครึ่งปี + ภ.ง.ด.50 ประจำปี',
  },
  {
    dimension: '4. ภาษีมูลค่าเพิ่ม (VAT 7%) & กับดักฝากขาย',
    individual: 'ไม่ต้องจด VAT หากรายได้รวมทั้งปีไม่เกิน 1,800,000 บาท (เกินต้องจด ภ.พ.01 ใน 30 วัน) · กับดักฝากขาย/Dropship: หากเงินลูกค้าเข้าบัญชีเราเต็มจำนวนแล้วโอนต่อให้ยี่ปั๊วโดยไม่มีสัญญาตัวแทนและใบหัก ณ ที่จ่าย 3% สรรพากรนับยอดเงินเข้าบัญชีเต็ม 100% เป็นรายรับ (ควรให้ลูกค้าโอนตรงให้ยี่ปั๊วแล้วรับค่าคอม ม.40(2) หรือออกบิลซื้อขาย ม.40(8) ครบทุกใบ)',
    juristic: 'หากบริษัทเดิมจด VAT 7% แล้ว ต้องคิด VAT 7% จากราคาขายเบอร์มงคลเต็มจำนวนทุกบิล (ห้ามบวกแค่ส่วนต่าง) และแยกสัญญาตัวแทนออกจากสัญญาซื้อมาขายไปให้ชัดเจน',
  },
  {
    dimension: '5. ภาษีหัก ณ ที่จ่าย (WHT)',
    individual: 'ขายสินค้า (ซิมเปล่า/สิทธิเลขหมาย) โดยทั่วไปไม่ถูกหัก ณ ที่จ่าย 0% (WHT 3% เกิดเมื่อรับเป็นค่าบริการ/ค่านายหน้า)',
    juristic: 'แยกเอกสารขายสินค้า (WHT 0%) ออกจากใบแจ้งหนี้ค่าบริการ/ค่านายหน้า (WHT 3% เมื่อจ่ายให้นิติบุคคลหรือผู้รับจ้าง)',
  },
  {
    dimension: '6. กฎหมาย e-Payment & บัญชีพิเศษแพลตฟอร์ม',
    individual: 'แพลตฟอร์มรายได้ >1,000 ลบ./ปี (Shopee, Lazada, TikTok Shop) ส่งรายงาน "บัญชีพิเศษ" ตรงให้กรมสรรพากรเพื่อ Data Matching แม้ยอดโอนยังไม่ถึงเกณฑ์ e-Payment ธนาคาร (3,000 ครั้ง/ปี หรือ >= 400 ครั้งและ >= 2 ล้านบาท/ปี)',
    juristic: 'ใช้เกณฑ์บัญชีพิเศษแพลตฟอร์มและ e-Payment เดียวกัน จึงต้องแยกบัญชีธนาคารร้านค้าออกจากบัญชีส่วนตัวและบริษัทอื่นชัดเจน',
  },
  {
    dimension: '7. การแยกความรับผิด (Liability Firewall)',
    individual: 'ความรับผิดทางแพ่งและภาษีผูกกับทรัพย์สินส่วนตัวของผู้ประกอบการโดยตรง',
    juristic: 'นิติบุคคลแยกความรับผิดจำกัดตามทุนจดทะเบียน และแนะนำตั้งบริษัทแยก (SPV) ไม่ปนกับบริษัทตู้ Vending เดิม',
  },
];

export const VERIFICATION_FIELD_CHECKLIST = [
  {
    id: 'chk_unregistered',
    category: 'สถานะซิม',
    title: 'ยืนยันเป็นลายลักษณ์อักษรว่าซิมยังไม่เคยลงทะเบียน 100%',
    detail: 'ห้ามรับซิมที่เปิดชื่อบุคคลอื่นหรือชื่อผู้ขายค้างไว้มาจำหน่ายต่อโดยเด็ดขาด',
    critical: true,
  },
  {
    id: 'chk_expiry',
    category: 'วันหมดอายุ',
    title: 'ตรวจสอบวันหมดอายุหน้าซอง (Activation Expiry >= 6–12 เดือน)',
    detail: 'ป้องกันซิมหมดอายุค้างสต็อกก่อนขายออก โดยเฉพาะซิมโปรรายปีและซิมลอตใหญ่',
    critical: true,
  },
  {
    id: 'chk_invoice',
    category: 'เอกสารต้นทุน',
    title: 'ผู้ขายออกใบเสร็จรับเงิน / ใบกำกับภาษีที่ระบุ ICCID หรือ Lot ได้',
    detail: 'ใช้เป็นหลักฐานพิสูจน์แหล่งที่มาสุจริตและหักต้นทุนทางบัญชี ม.40(8) หรือนิติบุคคล',
    critical: true,
  },
  {
    id: 'chk_identity',
    category: 'ตัวตนดีลเลอร์',
    title: 'ชื่อบัญชีรับโอนเงินตรงกับชื่อร้านค้า/นิติบุคคลผู้ขาย',
    detail: 'กรณีสมัครลูกตู้ AIS ให้เช็กผ่าน 8700 / 02-700-9933 หรือ True ผ่าน 1326 ก่อนโอนเงิน',
    critical: true,
  },
  {
    id: 'chk_reader',
    category: 'อุปกรณ์ KYC',
    title: 'เตรียม Smart Card Reader รุ่นที่ค่ายรับรอง (กรณีเปิดเบอร์หน้าร้าน)',
    detail: 'หลัง พ.ย. 2568 ตัวแทนย่อยที่ลงทะเบียนซิมให้ลูกค้าต้องเสียบบัตรประชาชนจริงผ่านเครื่องอ่านเท่านั้น',
    critical: false,
  },
  {
    id: 'chk_bank_split',
    category: 'บัญชีการเงิน',
    title: 'เปิดบัญชีธนาคารเฉพาะร้านซิม แยกจากบัญชีส่วนตัวและตู้ Vending',
    detail: 'ช่วยคุมหลักฐาน e-Payment และลดผลกระทบหากเกิดเหตุตรวจสอบบัญชีบุคคลที่สาม (AOC 1441)',
    critical: true,
  },
  {
    id: 'chk_recycled_claim',
    category: 'เคลม/เบอร์วน',
    title: 'ยืนยันเงื่อนไขเคลม/เปลี่ยนซิมภายใน 7 วันกรณีซิมชำรุดหรือเบอร์วน',
    detail: 'สอบถามผู้ขายให้ชัดว่าหากซิมเปิดไม่ติดหรือพบปัญหาเบอร์วน (ติด LINE เก่า, Whoscall หรือสายทวงหนี้) สามารถเปลี่ยนซิมใหม่ระดับใกล้เคียงได้หรือไม่',
    critical: true,
  },
  {
    id: 'chk_cost_bill_rule',
    category: 'ภาษี/หักตามจริง',
    title: 'ตรวจความพร้อมบิลต้นทุนสำหรับเบอร์ราคาสูง (กรณีต้นทุน >60%)',
    detail: 'เบอร์คัดเกรดแพงที่ต้นทุนเกิน 60% ของราคาขายต้องมีบิลต้นทุนจากยี่ปั๊วจึงจะหักค่าใช้จ่ายตามจริง ม.40(8)/นิติบุคคล ได้ (ไม่ติดกับดักหักเหมา 60%)',
    critical: true,
  },
  {
    id: 'chk_blacklist_check',
    category: 'กันโกง/กับดัก VAT',
    title: 'ตรวจชื่อบัญชีผู้ขายบน BlacklistSeller และโครงสร้างเงินโอนฝากขาย',
    detail: 'กันปัญหาโอนแล้วไม่ส่งของ/เบอร์โดนดึงกลับ และยืนยันว่ากรณีฝากขาย (Dropship) ลูกค้าโอนตรงให้ยี่ปั๊วหรือมีสัญญาตัวแทน+WHT 3% กันสรรพากรนับยอดเต็ม 100% ชน VAT 1.8 ลบ.',
    critical: true,
  },
];

export const VENDOR_INQUIRY_SCRIPT = [
  'สวัสดีครับ/ค่ะ สนใจสอบถามเงื่อนไขรับซิมเปล่าเติมเงิน (ยังไม่ลงทะเบียน) เพื่อนำมาจำหน่ายต่อครับ/ค่ะ ขอสอบถาม 6 ข้อสั้น ๆ ดังนี้:',
  '1) ซิมชุดนี้ยืนยันเป็นลายลักษณ์อักษรได้ไหมว่ายังไม่เคยลงทะเบียนชื่อใครมาก่อน 100%?',
  '2) วันหมดอายุเปิดใช้งานหน้าซอง (Activation Expiry) เหลือกี่เดือน (ต้องการอย่างน้อย 6-12 เดือน)?',
  '3) มีขั้นต่ำสั่งซื้อ (MOQ) และราคาส่งกี่ซิม หรือมีเงื่อนไขฝากขาย/ตัดสต็อก (Consignment / Dropship) ทดลองตลาดไหม?',
  '4) ทางร้านออกใบเสร็จรับเงินหรือใบกำกับภาษีที่ระบุเลข ICCID / Lot และรายการซิมเพื่อใช้เป็นหลักฐานต้นทุนทางภาษี (ม.40(8) / นิติบุคคล) ได้หรือไม่?',
  '5) หากพบซิมชำรุดเปิดไม่ติด หรือพบปัญหาเบอร์วน (LINE เก่า/Whoscall/สายทวงหนี้) ภายใน 7 วัน มีเงื่อนไขเคลมหรือเปลี่ยนซิมระดับใกล้เคียงอย่างไร?',
  '6) บัญชีธนาคารสำหรับรับโอนเงินเป็นชื่อตรงกับร้านค้า/นิติบุคคลผู้ขายหรือไม่ครับ/ค่ะ?',
  'ขอบคุณครับ/ค่ะ รบกวนแจ้งรายการและเงื่อนไขเบื้องต้นเพื่อให้ทางเราพิจารณาได้เลย',
].join('\n');

export const INVENTORY_CSV_HEADERS = [
  'phone_number',
  'carrier',
  'sim_iccid',
  'ownership_mode',
  'vendor_name',
  'has_cost_invoice',
  'cost_thb',
  'target_price_thb',
  'activation_expiry',
  'expiry_status',
  'sale_status',
  'notes',
];

function parseIsoDateUtcMs(dateStr) {
  const s = String(dateStr || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
  const parts = s.split('-').map(Number);
  const [y, m, d] = parts;
  if (m < 1 || m > 12 || d < 1 || d > 31) return null;
  const ms = Date.UTC(y, m - 1, d);
  const check = new Date(ms);
  if (check.getUTCFullYear() !== y || check.getUTCMonth() !== m - 1 || check.getUTCDate() !== d) {
    return null;
  }
  return ms;
}

export function classifyActivationExpiry(expiryDateStr, referenceDateStr = null) {
  const expiryMs = parseIsoDateUtcMs(expiryDateStr);
  if (expiryMs === null) {
    return {
      ok: false,
      status: 'unknown',
      daysLeft: null,
      label: 'ยังไม่ระบุวันหมดอายุ',
    };
  }

  let refMs = null;
  if (referenceDateStr !== null && referenceDateStr !== undefined && String(referenceDateStr).trim() !== '') {
    refMs = parseIsoDateUtcMs(referenceDateStr);
  }
  if (refMs === null) {
    const now = new Date();
    refMs = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  }

  const daysLeft = Math.round((expiryMs - refMs) / 86400000);
  if (daysLeft < 0) {
    return { ok: true, status: 'expired', daysLeft, label: 'หมดอายุแล้ว' };
  }
  if (daysLeft <= 30) {
    return { ok: true, status: 'critical', daysLeft, label: 'เร่งระบาย (<=30 วัน)' };
  }
  if (daysLeft <= 60) {
    return { ok: true, status: 'warning', daysLeft, label: 'ใกล้หมดอายุ (31-60 วัน)' };
  }
  return { ok: true, status: 'safe', daysLeft, label: 'ปกติ (>60 วัน)' };
}

function escapeCsvCell(rawValue) {
  let str = String(rawValue === null || rawValue === undefined ? '' : rawValue);
  if (str.startsWith('=') || str.startsWith('@')) {
    str = `'${str}`;
  }
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildInventoryCsv(rows = [], referenceDateStr = null) {
  const safeRows = Array.isArray(rows) ? rows : [];
  const lines = [INVENTORY_CSV_HEADERS.join(',')];

  for (let i = 0; i < safeRows.length; i += 1) {
    const r = safeRows[i] || {};
    const exp = classifyActivationExpiry(r.activationExpiry, referenceDateStr);
    const values = [
      r.phoneNumber || '',
      r.carrier || '',
      r.simIccid || '',
      r.ownershipMode === 'consignment' ? 'consignment' : 'owned',
      r.vendorName || '',
      r.hasCostInvoice ? 'yes' : 'no',
      Number.isFinite(Number(r.costThb)) ? String(Number(r.costThb)) : '0',
      Number.isFinite(Number(r.targetPriceThb)) ? String(Number(r.targetPriceThb)) : '0',
      r.activationExpiry || '',
      exp.status,
      r.saleStatus || 'in_stock',
      r.notes || '',
    ];
    lines.push(values.map(escapeCsvCell).join(','));
  }

  return `\uFEFF${lines.join('\r\n')}`;
}

function splitCsvLines(text) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r') {
      if (text[i + 1] === '\n') i += 1;
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else if (ch === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }
  if (field !== '' || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

export function parseInventoryCsv(csvText) {
  const cleaned = String(csvText || '').replace(/^\uFEFF/, '');
  const matrix = splitCsvLines(cleaned).filter((cols) => cols.some((c) => c.trim() !== ''));
  if (matrix.length < 2) return [];

  const headerIndex = {};
  matrix[0].forEach((h, idx) => {
    headerIndex[String(h || '').trim().toLowerCase()] = idx;
  });

  const getCell = (cols, name) => {
    const idx = headerIndex[name];
    if (idx === undefined || idx >= cols.length) return '';
    return String(cols[idx] || '').trim();
  };

  const results = [];
  for (let r = 1; r < matrix.length; r += 1) {
    const cols = matrix[r];
    const phoneNumber = getCell(cols, 'phone_number');
    if (!phoneNumber) continue;

    const rawOwner = getCell(cols, 'ownership_mode').toLowerCase();
    const ownershipMode = rawOwner === 'consignment' ? 'consignment' : 'owned';
    const rawInvoice = getCell(cols, 'has_cost_invoice').toLowerCase();
    const hasCostInvoice = rawInvoice === 'yes' || rawInvoice === 'true' || rawInvoice === '1';
    const rawCost = Number(getCell(cols, 'cost_thb'));
    const rawPrice = Number(getCell(cols, 'target_price_thb'));
    const rawStatus = getCell(cols, 'sale_status').toLowerCase();
    const saleStatus = ['in_stock', 'reserved', 'sold'].includes(rawStatus) ? rawStatus : 'in_stock';

    results.push({
      phoneNumber,
      carrier: getCell(cols, 'carrier') || 'AIS',
      simIccid: getCell(cols, 'sim_iccid'),
      ownershipMode,
      vendorName: getCell(cols, 'vendor_name'),
      hasCostInvoice,
      costThb: Number.isFinite(rawCost) && rawCost >= 0 ? rawCost : 0,
      targetPriceThb: Number.isFinite(rawPrice) && rawPrice >= 0 ? rawPrice : 0,
      activationExpiry: getCell(cols, 'activation_expiry'),
      saleStatus,
      notes: getCell(cols, 'notes'),
    });
  }
  return results;
}

export function filterSuppliers({
  tier = 'all',
  entityType = 'all',
  search = '',
  consignmentOnly = false,
} = {}) {
  const normalizedSearch = String(search || '').trim().toLowerCase();

  return SUPPLIER_SOURCES.filter((item) => {
    if (tier && tier !== 'all' && item.tier !== tier) {
      return false;
    }
    if (entityType === 'individual' && !item.entitySupport.individual) {
      return false;
    }
    if (entityType === 'juristic' && !item.entitySupport.juristic) {
      return false;
    }
    if (consignmentOnly && item.tier !== 'consignment_zero') {
      const hasConsignmentOption =
        item.id === 'consignment_zero' ||
        (item.consignmentTerms.includes('Dropship') || item.consignmentTerms.includes('ฝากขายเฉพาะ'));
      if (!hasConsignmentOption) {
        return false;
      }
    }
    if (normalizedSearch) {
      const haystack = [
        item.name,
        item.channelType,
        item.moqLabel,
        item.wholesalePriceRange,
        item.consignmentTerms,
        item.estimatedCapitalThb,
        ...(item.contactChannels || []),
        ...(item.pros || []),
        ...(item.risksAndRules || []),
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedSearch)) {
        return false;
      }
    }
    return true;
  });
}

function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

export function estimateSupplierCost({
  unitCost,
  qty,
  shippingPerUnit = 0,
  expectedSellableRate = 1,
  avgSellPrice,
  platformGpPct = 0,
} = {}) {
  const numUnitCost = Number(unitCost);
  const numQty = Number(qty);
  const numShipping = Number(shippingPerUnit);
  const numSellRate = Number(expectedSellableRate);
  const numSellPrice = Number(avgSellPrice);
  const numGpPct = Number(platformGpPct);

  if (!Number.isFinite(numUnitCost) || numUnitCost < 0) {
    return { ok: false, error: 'ต้นทุนต่อซิมต้องเป็นตัวเลขที่ไม่ติดลบ' };
  }
  if (!Number.isFinite(numQty) || numQty < 1) {
    return { ok: false, error: 'จำนวนสั่งซื้อ (MOQ) ต้องไม่น้อยกว่า 1 ซิม' };
  }
  if (!Number.isFinite(numShipping) || numShipping < 0) {
    return { ok: false, error: 'ค่าส่ง/บรรจุภัณฑ์ต่อซิมต้องไม่ติดลบ' };
  }
  if (!Number.isFinite(numSellRate) || numSellRate < 0 || numSellRate > 1) {
    return { ok: false, error: 'สัดส่วนซิมที่ขายได้จริงต้องอยู่ระหว่าง 0 ถึง 1 (0%–100%)' };
  }
  if (!Number.isFinite(numSellPrice) || numSellPrice < 0) {
    return { ok: false, error: 'ราคาขายเฉลี่ยต่อซิมต้องไม่ติดลบ' };
  }
  if (!Number.isFinite(numGpPct) || numGpPct < 0 || numGpPct >= 100) {
    return { ok: false, error: 'ค่าธรรมเนียมแพลตฟอร์ม (GP%) ต้องอยู่ระหว่าง 0 ถึงน้อยกว่า 100%' };
  }

  const totalCost = roundMoney((numUnitCost + numShipping) * numQty);
  const sellableUnits = roundMoney(numQty * numSellRate);
  const effectiveCostPerSellable = sellableUnits > 0 ? roundMoney(totalCost / sellableUnits) : null;

  const grossRevenue = roundMoney(sellableUnits * numSellPrice);
  const platformFeeTotal = roundMoney(grossRevenue * (numGpPct / 100));
  const netRevenueAfterGp = roundMoney(grossRevenue - platformFeeTotal);
  const netProfit = roundMoney(netRevenueAfterGp - totalCost);

  const roiPct = totalCost > 0
    ? roundMoney((netProfit / totalCost) * 100)
    : (netProfit === 0 ? 0 : null);

  const netUnitProceeds = numSellPrice * (1 - numGpPct / 100);
  const breakEvenUnits = netUnitProceeds > 0
    ? Math.ceil(totalCost / netUnitProceeds)
    : null;

  return {
    ok: true,
    error: null,
    totalCost,
    sellableUnits,
    effectiveCostPerSellable,
    grossRevenue,
    platformFeeTotal,
    netRevenueAfterGp,
    netProfit,
    roiPct,
    breakEvenUnits,
  };
}
