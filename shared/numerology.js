// Pure ES Module for Thai SIM Numerology, Thaksa 8-Cycle Compatibility, and Batch Dealer Screening.
// Zero DOM or Node-only imports so it runs in browser ESM, jsc -m, and Node ESM.

export const THAKSA_DAYS = {
  sunday: {
    key: 'sunday',
    label: 'วันอาทิตย์ (06:00 - 05:59)',
    shortLabel: 'อาทิตย์',
    boriwan: 1,
    ayu: 2,
    det: 3,
    si: 4,
    mula: 7,
    utsaha: 5,
    montri: 8,
    kalakini: 6,
  },
  monday: {
    key: 'monday',
    label: 'วันจันทร์ (06:00 - 05:59)',
    shortLabel: 'จันทร์',
    boriwan: 2,
    ayu: 3,
    det: 4,
    si: 7,
    mula: 5,
    utsaha: 8,
    montri: 6,
    kalakini: 1,
  },
  tuesday: {
    key: 'tuesday',
    label: 'วันอังคาร (06:00 - 05:59)',
    shortLabel: 'อังคาร',
    boriwan: 3,
    ayu: 4,
    det: 7,
    si: 5,
    mula: 8,
    utsaha: 6,
    montri: 1,
    kalakini: 2,
  },
  wednesday_day: {
    key: 'wednesday_day',
    label: 'วันพุธกลางวัน (06:00 - 17:59)',
    shortLabel: 'พุธกลางวัน',
    boriwan: 4,
    ayu: 7,
    det: 5,
    si: 8,
    mula: 6,
    utsaha: 1,
    montri: 2,
    kalakini: 3,
  },
  wednesday_night: {
    key: 'wednesday_night',
    label: 'วันพุธกลางคืน / ราหู (18:00 - 05:59)',
    shortLabel: 'พุธกลางคืน',
    boriwan: 8,
    ayu: 6,
    det: 1,
    si: 2,
    mula: 3,
    utsaha: 4,
    montri: 7,
    kalakini: 5,
  },
  thursday: {
    key: 'thursday',
    label: 'วันพฤหัสบดี (06:00 - 05:59)',
    shortLabel: 'พฤหัสบดี',
    boriwan: 5,
    ayu: 8,
    det: 6,
    si: 1,
    mula: 2,
    utsaha: 3,
    montri: 4,
    kalakini: 7,
  },
  friday: {
    key: 'friday',
    label: 'วันศุกร์ (06:00 - 05:59)',
    shortLabel: 'ศุกร์',
    boriwan: 6,
    ayu: 1,
    det: 2,
    si: 3,
    mula: 4,
    utsaha: 7,
    montri: 5,
    kalakini: 8,
  },
  saturday: {
    key: 'saturday',
    label: 'วันเสาร์ (06:00 - 05:59)',
    shortLabel: 'เสาร์',
    boriwan: 7,
    ayu: 5,
    det: 8,
    si: 6,
    mula: 1,
    utsaha: 2,
    montri: 3,
    kalakini: 4,
  },
};

const THAKSA_ROLE_LABELS = {
  boriwan: 'บริวาร',
  ayu: 'อายุ',
  det: 'เดช',
  si: 'ศรี',
  mula: 'มูละ',
  utsaha: 'อุตสาหะ',
  montri: 'มนตรี',
  kalakini: 'กาลกิณี',
};

const AUSPICIOUS_SUM_DEFS = {
  14: { title: 'สติปัญญาและการสื่อสาร', summary: 'เด่นด้านการเจรจา งานเอกสาร การเรียนรู้ไว และความคล่องตัวในธุรกิจ', themes: ['trade', 'leadership'] },
  15: { title: 'เมตตามหานิยมและผู้ใหญ่หนุน', summary: 'สมดุลระหว่างเหตุผลกับเสน่ห์ มีความน่าเชื่อถือ เหมาะกับงานบริการและค้าขาย', themes: ['trade', 'charm', 'wealth'] },
  19: { title: 'ผู้นำและความก้าวหน้า', summary: 'โดดเด่นด้านวิสัยทัศน์ การบริหารจัดการ และการสร้างความไว้วางใจในทีม', themes: ['leadership'] },
  23: { title: 'เสน่ห์และความกระตือรือร้น', summary: 'สื่อสารคล่องแคล่ว ปิดการขายไว เหมาะกับงานขายและการประชาสัมพันธ์', themes: ['charm', 'trade'] },
  24: { title: 'มิตรภาพและเสน่ห์การค้า', summary: 'ภาพลักษณ์เป็นมิตร เข้าถึงง่าย มีคนช่วยเหลือและต่อยอดคอนเนกชันได้ดี', themes: ['charm', 'trade', 'wealth'] },
  32: { title: 'แรงดึงดูดและความคล่องตัว', summary: 'ส่งเสริมเสน่ห์เฉพาะตัวและจังหวะการเจรจาต่อรองอย่างมีพลัง', themes: ['charm'] },
  36: { title: 'เสน่ห์และการเงินคล่องตัว', summary: 'ผสมพลังความขยันกับรสนิยม เหมาะกับงานไลฟ์สไตล์ การตลาด และการขาย', themes: ['charm', 'wealth', 'trade'] },
  40: { title: 'ความคิดอิสระและการเดินทาง', summary: 'เหมาะกับงานออนไลน์ งานข้ามพื้นที่ และการสื่อสารกับลูกค้าหลากหลายกลุ่ม', themes: ['trade'] },
  41: { title: 'วาทศิลป์และเครือข่ายกว้าง', summary: 'พูดคุยเข้าใจง่าย น่าเชื่อถือ เหมาะกับงานขายที่ปรึกษาและงานต่างประเทศ', themes: ['trade', 'leadership'] },
  42: { title: 'เจรจานุ่มนวลและมีคนอุปถัมภ์', summary: 'สร้างบรรยากาศการค้าที่เป็นกันเอง ปิดดีลราบรื่นและรักษาลูกค้าประจำได้ดี', themes: ['trade', 'charm', 'wealth'] },
  44: { title: 'การสื่อสารต่อเนื่องและระบบข้อมูล', summary: 'เด่นเรื่องการตอบแชต การประสานงาน และการสื่อสารหลายช่องทาง', themes: ['trade'] },
  45: { title: 'ปัญญาและโอกาสที่ดี', summary: 'ผลรวมยอดนิยมด้านความสมดุล การค้าขายเป็นระบบ และการตัดสินใจรอบคอบ', themes: ['wealth', 'trade', 'leadership'] },
  46: { title: 'วาจาเป็นทรัพย์และความสุภาพ', summary: 'เจรจาอ่อนโยนแต่มั่นคง เหมาะกับธุรกิจบริการ ค้าปลีก และงานครีเอทีฟ', themes: ['trade', 'charm', 'wealth'] },
  50: { title: 'ความรู้รอบด้านและสายต่างประเทศ', summary: 'สนับสนุนการคิดวิเคราะห์ งานวางแผน และระบบเทคโนโลยี', themes: ['leadership'] },
  51: { title: 'ความมั่นคงและความร่วมมือ', summary: 'ผสานเหตุผลกับความน่าเชื่อถือ เหมาะกับเจ้าของกิจการและการบริหารทีม', themes: ['leadership', 'wealth'] },
  54: { title: 'หลักการและวาจาน่าเชื่อถือ', summary: 'ช่วยเสริมภาพลักษณ์ผู้เชี่ยวชาญ งานสอน งานให้คำปรึกษา และการค้าแบบมีมาตรฐาน', themes: ['leadership', 'trade'] },
  55: { title: 'ความสุขุมและสมดุลชีวิต', summary: 'พลังคู่ปัญญา เน้นความรอบคอบ ความสงบนิ่ง และการจัดการระยะยาว', themes: ['wealth', 'leadership'] },
  56: { title: 'ความมั่งคั่งและจังหวะการเงิน', summary: 'สมดุลระหว่างการวางแผนกับเสน่ห์ทางการค้า เหมาะกับการบริหารเงินหมุนเวียน', themes: ['wealth', 'trade', 'charm'] },
  59: { title: 'จริยธรรมและวิสัยทัศน์กว้าง', summary: 'เหมาะกับผู้บริหาร ที่ปรึกษา และธุรกิจที่อาศัยความไว้วางใจระยะยาว', themes: ['leadership', 'wealth'] },
  60: { title: 'ศิลปะและความคิดสร้างสรรค์', summary: 'เสริมมุมมองด้านดีไซน์ สินค้าสวยงาม และความยืดหยุ่นทางความคิด', themes: ['charm'] },
  63: { title: 'เสน่ห์และความสำเร็จทางการค้า', summary: 'ช่วยเสริมแรงดึงดูดลูกค้า การนำเสนอสินค้า และความสัมพันธ์ที่ดีกับคู่ค้า', themes: ['charm', 'wealth', 'trade'] },
  64: { title: 'การเจรจาและโภคทรัพย์', summary: 'เด่นเรื่องการพูดคุยสร้างยอดขาย การทำคอนเทนต์ และการสร้างฐานลูกค้า', themes: ['trade', 'wealth', 'charm'] },
  65: { title: 'ทรัพย์และปัญญาคู่กัน', summary: 'พลังคู่ทรัพย์-ปัญญา เหมาะกับการลงทุนระยะยาวและการทำธุรกิจมีระบบ', themes: ['wealth', 'trade', 'leadership'] },
  69: { title: 'รสนิยมและโอกาสใหม่', summary: 'สนับสนุนความประณีต การขายสินค้าคัดเกรด และการปรับตัวทันเทรนด์', themes: ['charm', 'wealth'] },
};

const AVOID_SUM_SET = new Set([10, 11, 12, 13, 17, 18, 20, 21, 27, 28, 30, 31, 33, 34, 37, 38, 43, 47, 48, 67, 68, 70, 71, 72, 73, 74, 76, 77, 78, 80, 81, 83, 84, 86]);

function buildSumEntry(sum) {
  if (AUSPICIOUS_SUM_DEFS[sum]) {
    return {
      sum,
      grade: 'good',
      ...AUSPICIOUS_SUM_DEFS[sum],
    };
  }
  if (AVOID_SUM_SET.has(sum)) {
    return {
      sum,
      grade: 'avoid',
      title: `ผลรวม ${sum} · ควรพิจารณาอย่างรอบคอบ`,
      summary: 'ตามตำราเลขศาสตร์มักให้ความหมายถึงภาระงานหนัก ความกดดัน หรือการต้องใช้ความอดทนสูง',
      themes: [],
    };
  }
  return {
    sum,
    grade: 'neutral',
    title: `ผลรวม ${sum} · ระดับกลาง`,
    summary: 'ผลรวมระดับกลาง ไม่มีน้ำหนักบวกหรือลบเด่นชัด ควรพิจารณาร่วมกับคู่เลข 7 หลักท้ายและทักษาวันเกิด',
    themes: [],
  };
}

export const SUM_MEANINGS = Object.freeze(
  Object.fromEntries(Array.from({ length: 91 }, (_, sum) => [sum, buildSumEntry(sum)]))
);

const GOOD_PAIR_SPECS = {
  '14': { title: 'สติปัญญาและการสื่อสาร', summary: 'เด่นด้านการเจรจา คิดเป็นระบบ และงานเอกสารที่ชัดเจน', themes: ['trade', 'leadership'] },
  '41': { title: 'วาทศิลป์และความน่าเชื่อถือ', summary: 'สื่อสารคล่องแคล่ว น่าเชื่อถือ เหมาะกับงานขายและงานบริหาร', themes: ['trade', 'leadership'] },
  '15': { title: 'เหตุผลและเมตตา', summary: 'เสริมบารมีแบบนุ่มนวล ผู้ใหญ่หรือลูกค้าให้ความไว้วางใจ', themes: ['leadership', 'wealth', 'charm'] },
  '51': { title: 'ความมั่นคงทางความคิด', summary: 'วางแผนรอบคอบ มีหลักการ และได้รับความร่วมมือที่ดี', themes: ['leadership', 'wealth'] },
  '16': { title: 'วางแผนการเงินรอบคอบ', summary: 'คิดละเอียดก่อนใช้จ่าย เหมาะกับงานบริหารงบและจัดการสต็อก', themes: ['wealth', 'leadership'] },
  '61': { title: 'การเงินมีวินัย', summary: 'รักษาสมดุลระหว่างเป้าหมายงานกับการควบคุมต้นทุน', themes: ['wealth', 'leadership'] },
  '19': { title: 'ภาวะผู้นำและวิสัยทัศน์', summary: 'โดดเด่นด้านความน่าเชื่อถือ การตัดสินใจ และภาพลักษณ์มืออาชีพ', themes: ['leadership'] },
  '91': { title: 'เกียรติยศและความก้าวหน้า', summary: 'สนับสนุนตำแหน่งงาน ความมั่นใจ และการเป็นที่ยอมรับ', themes: ['leadership'] },
  '24': { title: 'เมตตามหานิยมและเสน่ห์เจรจา', summary: 'พูดคุยเป็นมิตร เข้าถึงลูกค้าง่าย เหมาะกับงานขายและบริการ', themes: ['charm', 'trade'] },
  '42': { title: 'วาทศิลป์อ่อนโยน', summary: 'สร้างความประทับใจแรกที่ดี ปิดการขายได้อย่างเป็นธรรมชาติ', themes: ['charm', 'trade'] },
  '26': { title: 'คำพูดดึงดูดทรัพย์', summary: 'สื่อสารนุ่มนวล มีจังหวะการเสนอขายที่ดีและดูแลลูกค้าต่อเนื่อง', themes: ['charm', 'trade', 'wealth'] },
  '62': { title: 'รสนิยมและเสน่ห์ทางการค้า', summary: 'เหมาะกับธุรกิจไลฟ์สไตล์ ความงาม และการสร้างฐานลูกค้าประจำ', themes: ['charm', 'trade', 'wealth'] },
  '28': { title: 'กลยุทธ์เงินก้อนใหญ่', summary: 'เด่นด้านการมองภาพใหญ่ โครงการขนาดกลาง-ใหญ่ และการต่อรอง', themes: ['wealth', 'trade'] },
  '82': { title: 'การค้าเชิงรุกและสายสัมพันธ์', summary: 'คล่องตัวกับการดีลงานใหญ่และการหมุนเวียนสินค้าหลายช่องทาง', themes: ['wealth', 'trade'] },
  '29': { title: 'เสน่ห์และไอเดียสร้างสรรค์', summary: 'อ่อนโยนแต่ทันสมัย เหมาะกับงานคอนเทนต์และแบรนด์ออนไลน์', themes: ['charm'] },
  '92': { title: 'รสนิยมและความใส่ใจ', summary: 'จับรายละเอียดความต้องการลูกค้าได้ดีและมีมุมมองศิลปะ', themes: ['charm'] },
  '35': { title: 'พลังลงมือทำอย่างมีหลักการ', summary: 'ขยัน มีวินัย และมีผู้ใหญ่หรือระบบงานคอยสนับสนุน', themes: ['leadership', 'trade'] },
  '53': { title: 'ความมุ่งมั่นและเหตุผล', summary: 'ลุยงานได้ต่อเนื่องโดยยังรักษาความรอบคอบในการตัดสินใจ', themes: ['leadership', 'trade'] },
  '36': { title: 'เสน่ห์และความสำเร็จการค้า', summary: 'พลังขับเคลื่อนสูงควบคู่กับแรงดึงดูดลูกค้า ปิดการขายไว', themes: ['charm', 'trade', 'wealth'] },
  '63': { title: 'ความขยันและโภคทรัพย์', summary: 'นำเสนอสินค้าเก่ง มีเสน่ห์และสร้างกระแสเงินสดได้ดี', themes: ['charm', 'trade', 'wealth'] },
  '45': { title: 'คู่วาจาและปัญญา', summary: 'พูดจามีหลักฐาน น่าเชื่อถือ เหมาะกับงานขายที่ปรึกษาและการค้า', themes: ['trade', 'wealth', 'leadership'] },
  '54': { title: 'ความรอบรู้และการสื่อสาร', summary: 'อธิบายเรื่องยากให้เข้าใจง่าย สร้างความไว้วางใจได้รวดเร็ว', themes: ['trade', 'wealth', 'leadership'] },
  '46': { title: 'การค้าขายคล่องตัว', summary: 'พูดคุยราบรื่น มีไหวพริบเรื่องราคาและการรักษากำไร', themes: ['trade', 'wealth', 'charm'] },
  '64': { title: 'วาจาเรียกทรัพย์', summary: 'เด่นด้านการตอบแชต การไลฟ์ขาย และการสร้างยอดขายต่อเนื่อง', themes: ['trade', 'wealth', 'charm'] },
  '49': { title: 'ไหวพริบและเทคโนโลยี', summary: 'สื่อสารฉับไว ทันข่าวสาร เหมาะกับอีคอมเมิร์ซและการตลาดดิจิทัล', themes: ['trade'] },
  '94': { title: 'ความคิดไวและสายออนไลน์', summary: 'เหมาะกับงานโซเชียลมีเดีย การวิเคราะห์ข้อมูล และการค้าออนไลน์', themes: ['trade'] },
  '55': { title: 'ความสมดุลและสุขุม', summary: 'เสริมความใจเย็น การจัดการระยะยาว และความน่าเชื่อถือ', themes: ['wealth', 'leadership'] },
  '56': { title: 'คู่ทรัพย์คู่ปัญญา', summary: 'วางแผนการเงินเป็นระบบ ต่อยอดกำไรโดยไม่ประมาท', themes: ['wealth', 'trade'] },
  '65': { title: 'ความมั่งคั่งที่มีระบบ', summary: 'หมุนเงินคล่องและรู้จักเก็บออม เหมาะกับเจ้าของธุรกิจ', themes: ['wealth', 'trade'] },
  '59': { title: 'คุณธรรมและวิสัยทัศน์', summary: 'เน้นความโปร่งใส ความน่าเชื่อถือ และการเติบโตแบบยั่งยืน', themes: ['leadership', 'wealth'] },
  '95': { title: 'สติปัญญาและความสง่างาม', summary: 'ตัดสินใจนิ่ง มีหลักการ เหมาะกับงานบริหารและการให้คำแนะนำ', themes: ['leadership', 'wealth'] },
  '66': { title: 'ความสุขและกระแสการเงิน', summary: 'สนับสนุนงานบริการ สินค้าคัดคุณภาพ และความพึงพอใจลูกค้า', themes: ['wealth', 'charm'] },
  '69': { title: 'ความประณีตและการเงิน', summary: 'เสริมภาพลักษณ์พรีเมียมและจังหวะการขายสินค้ามูลค่าสูง', themes: ['wealth', 'charm'] },
  '96': { title: 'โอกาสและเสน่ห์รสนิยม', summary: 'ดึงดูดลูกค้ากลุ่มกำลังซื้อดีและสร้างเอกลักษณ์ให้แบรนด์', themes: ['wealth', 'charm'] },
  '78': { title: 'บารมีและการบริหารโครงการใหญ่', summary: 'พลังมังกรด้านเครือข่ายและการจัดการงานสเกลใหญ่ (เหมาะกับผู้บริหาร)', themes: ['leadership', 'wealth'] },
  '87': { title: 'มิตรภาพวงกว้างและอำนาจต่อรอง', summary: 'เด่นเรื่องพันธมิตรทางธุรกิจและการคุมทีมขนาดใหญ่', themes: ['leadership', 'wealth'] },
  '89': { title: 'บารมีและความทันสมัย', summary: 'เสริมความกล้าตัดสินใจ งานออนไลน์ขนาดใหญ่ และวิสัยทัศน์ไกล', themes: ['leadership', 'wealth'] },
  '98': { title: 'พลังสร้างสรรค์เชิงรุก', summary: 'โดดเด่นด้านการบุกเบิกตลาดใหม่และการสื่อสารที่มีน้ำหนัก', themes: ['leadership', 'wealth'] },
  '99': { title: 'ลางสังหรณ์และมุมมองกว้าง', summary: 'ส่งเสริมความละเอียดอ่อนทางความคิดและการปรับตัวทันยุค', themes: ['leadership'] },
};

const AVOID_PAIR_SPECS = {
  '00': { title: 'ความว่างเปล่าและความผันผวน', summary: 'มักสื่อถึงความไม่ชัดเจนหรือจังหวะงานที่คาดเดายาก' },
  '01': { title: 'กดดันและปลีกตัว', summary: 'มักสะท้อนความเครียดจากการแบกรับงานคนเดียว' },
  '10': { title: 'โดดเดี่ยวและคาดหวังสูง', summary: 'มักสื่อถึงภาระความรับผิดชอบที่หนักเกินตัว' },
  '02': { title: 'ลังเลและอ่อนไหว', summary: 'อารมณ์แปรปรวนง่าย ตัดสินใจเรื่องเงินหรือคู่ค้าไม่เด็ดขาด' },
  '20': { title: 'เก็บความกังวล', summary: 'มีแนวโน้มคิดมากเรื่องความสัมพันธ์และการเงิน' },
  '03': { title: 'ใจร้อนฉับพลัน', summary: 'ระวังคำพูดหรือการตัดสินใจเร็วเกินไปในสถานการณ์กดดัน' },
  '30': { title: 'อารมณ์ขึ้นลงเร็ว', summary: 'อาจเกิดความขัดแย้งหรือความเหนื่อยล้าจากการเร่งรีบ' },
  '06': { title: 'รายจ่ายรั่วไหล', summary: 'มักเตือนเรื่องค่าใช้จ่ายแฝงหรือการวางแผนการเงินที่คลาดเคลื่อน' },
  '60': { title: 'ความกังวลเรื่องทรัพย์', summary: 'ควรเพิ่มความรอบคอบในการคุมงบและการทำบัญชี' },
  '07': { title: 'ภาระสะสม', summary: 'มักหมายถึงงานที่ต้องแก้ปัญหาซ้ำซ้อนและความเหน็ดเหนื่อย' },
  '70': { title: 'ความกดดันระยะยาว', summary: 'ภาระงานหนักและการพักผ่อนไม่เพียงพอ' },
  '08': { title: 'ความเสี่ยงและอารมณ์ลุ่มหลง', summary: 'ควรระวังการตัดสินใจเสี่ยงเกินความจำเป็นและการถูกหลอกลวง' },
  '80': { title: 'ความไม่แน่นอนสูง', summary: 'มีโอกาสเกิดเหตุพลิกผันหากไม่มีระบบตรวจสอบที่รัดกุม' },
  '11': { title: 'ทิฐิและทำงานหนักคนเดียว', summary: 'ยึดมั่นความคิดตนเองสูง ทำให้เหนื่อยกับการประสานงาน' },
  '12': { title: 'ขัดแย้งภายในใจ', summary: 'ความคิดกับอารมณ์สวนทางกันง่าย ทำให้ลังเลในการสื่อสาร' },
  '21': { title: 'อารมณ์แปรปรวนในการเจรจา', summary: 'พูดคุยบางจังหวะอาจดูแข็งหรืออ่อนสลับกันจนเข้าใจคลาดเคลื่อน' },
  '13': { title: 'ปะทะทางคำพูด', summary: 'มีพลังตรงไปตรงมาสูง ต้องระวังการโต้เถียงและการบาดเจ็บเล็กน้อย' },
  '31': { title: 'เร่งด่วนและขัดแย้ง', summary: 'ตัดสินใจไวมากจนอาจกระทบความสัมพันธ์กับทีมหรือลูกค้า' },
  '17': { title: 'กดดันกับผู้ใหญ่หรือกฎระเบียบ', summary: 'ต้องออกแรงพิสูจน์ตัวเองสูงภายใต้เงื่อนไขที่เข้มงวด' },
  '71': { title: 'แบกภาระหนัก', summary: 'รับผิดชอบงานใหญ่เกินกำลังจนเกิดความตึงเครียด' },
  '18': { title: 'ความเสี่ยงและการเปลี่ยนแผนกะทันหัน', summary: 'มักเกี่ยวข้องกับความไม่แน่นอนเรื่องหุ้นส่วนหรือสัญญา' },
  '81': { title: 'ถูกกดดันจากรอบข้าง', summary: 'ต้องระวังเรื่องความโปร่งใสและข้อตกลงที่เป็นลายลักษณ์อักษร' },
  '23': { title: 'อารมณ์ไวและวู่วาม', summary: 'แม้มีเสน่ห์แต่ต้องคุมจังหวะอารมณ์และการใช้จ่ายให้ดี' },
  '32': { title: 'ดึงดูดแต่มีความวุ่นวาย', summary: 'มีแรงดึงดูดสูงแต่ควรระวังเรื่องความสัมพันธ์ซับซ้อน' },
  '27': { title: 'ภาระการเงินและการรอคอย', summary: 'เงินหมุนหรือการตัดสินใจมักล่าช้ากว่าที่คาด' },
  '72': { title: 'เหนื่อยใจเรื่องค่าใช้จ่าย', summary: 'มักต้องรับภาระดูแลหลายฝ่ายจนกดดันกระแสเงินสด' },
  '33': { title: 'ใจร้อนและแข็งกร้าว', summary: 'ความเร่งรีบสูง ควรฝึกชะลอจังหวะก่อนโต้ตอบลูกค้า' },
  '34': { title: 'คำพูดตรงแรง', summary: 'พูดตรงเกินไปจนอาจกระทบใจผู้ฟังแม้เจตนาดี' },
  '43': { title: 'ปะทะคารมได้ง่าย', summary: 'ควรระวังการตอบแชตหรือเจรจาในภาวะเร่งรีบ' },
  '37': { title: 'อุปสรรคและการฝ่าฟันหนัก', summary: 'งานทุกชิ้นมักต้องออกแรงแก้ปัญหาหนักกว่าปกติ' },
  '73': { title: 'เหน็ดเหนื่อยและตึงเครียด', summary: 'มีแรงกดดันสูง ต้องระวังสุขภาพและความล่าช้า' },
  '38': { title: 'อารมณ์ร้อนและความเสี่ยง', summary: 'มีแนวโน้มตัดสินใจเสี่ยงสูงหรือมีข้อพิพาทได้ง่าย' },
  '83': { title: 'วู่วามในการลงทุน', summary: 'ควรหลีกเลี่ยงการตัดสินใจซื้อขายก้อนใหญ่โดยไม่ตรวจเอกสาร' },
  '47': { title: 'คำพูดมีน้ำหนักแต่กดดัน', summary: 'งานเอกสารและการเจรจาต้องตรวจซ้ำหลายรอบ' },
  '74': { title: 'สื่อสารตึงเครียด', summary: 'ต้องใช้ความอดทนสูงในการอธิบายให้คู่เจรจาเข้าใจตรงกัน' },
  '48': { title: 'เอกสารและคำพูดคลาดเคลื่อน', summary: 'ระวังการเข้าใจผิดในแชต สัญญา หรือข้อมูลทางการค้า' },
  '84': { title: 'คดีความหรือข้อพิพาทเอกสาร', summary: 'ต้องรอบคอบเรื่องเงื่อนไขสัญญาและการสื่อสารเป็นหลักฐาน' },
  '67': { title: 'การเงินติดขัดและภาระหนี้', summary: 'มักเตือนเรื่องสภาพคล่องตึงตัวหรือค่าใช้จ่ายก้อนใหญ่' },
  '76': { title: 'เก็บเงินไม่อยู่', summary: 'มีเรื่องต้องควักจ่ายกะทันหัน ควรทำบัญชีแยกชัดเจน' },
  '68': { title: 'ใช้จ่ายเกินตัวและความเสี่ยง', summary: 'ควรคุมวินัยการเงินและระวังการชักชวนลงทุนที่คลุมเครือ' },
  '86': { title: 'การเงินผันผวน', summary: 'รายจ่ายมาไวหรือมีเหตุให้ต้องเสียทรัพย์จากความประมาท' },
  '77': { title: 'ความเครียดสะสม', summary: 'แบกรับความกดดันสูงและพักผ่อนน้อย' },
  '79': { title: 'คิดหนักและงานล่าช้า', summary: 'แก้ปัญหาคนเดียวและคิดวนซ้ำกับรายละเอียดมากเกินไป' },
  '97': { title: 'กดดันจากความคาดหวัง', summary: 'มักแบกมาตรฐานสูงจนเกิดความล้าในการทำงาน' },
};

function buildAllPairs() {
  const map = {};
  for (let i = 0; i < 100; i += 1) {
    const pair = String(i).padStart(2, '0');
    if (GOOD_PAIR_SPECS[pair]) {
      map[pair] = {
        pair,
        grade: 'good',
        title: GOOD_PAIR_SPECS[pair].title,
        summary: GOOD_PAIR_SPECS[pair].summary,
        themes: [...GOOD_PAIR_SPECS[pair].themes],
      };
    } else if (AVOID_PAIR_SPECS[pair]) {
      map[pair] = {
        pair,
        grade: 'avoid',
        title: AVOID_PAIR_SPECS[pair].title,
        summary: AVOID_PAIR_SPECS[pair].summary,
        themes: [],
      };
    } else {
      map[pair] = {
        pair,
        grade: 'neutral',
        title: `คู่เลข ${pair} · ระดับกลาง`,
        summary: 'เป็นคู่เลขกลางตามบริบทการใช้งาน ไม่มีผลดีหรือเสียเด่นชัด ควรพิจารณาคู่ข้างเคียงประกอบ',
        themes: [],
      };
    }
  }
  return Object.freeze(map);
}

export const PAIR_MEANINGS = buildAllPairs();

export const CAREER_PRESETS = Object.freeze({
  all: {
    key: 'all',
    label: 'ภาพรวมทุกด้าน (สมดุล)',
    goal: 'all',
    preferredPairs: [],
    summary: 'เน้นคะแนนสมดุล ปราศจากเลขกาลกิณีและคู่เลขควรเลี่ยง',
  },
  trade: {
    key: 'trade',
    label: 'ค้าขาย / เซลล์ / ปิดดีลออนไลน์',
    goal: 'trade',
    preferredPairs: ['24', '42', '46', '64', '36', '63', '45', '54'],
    summary: 'เน้นวาจาเจรจา การตอบแชต-ไลฟ์สด และความคล่องตัวด้านการขาย',
  },
  business_owner: {
    key: 'business_owner',
    label: 'เจ้าของกิจการ / บริหารทีม',
    goal: 'leadership',
    preferredPairs: ['15', '51', '56', '65', '59', '95', '78', '87'],
    summary: 'เน้นการวางระบบ บารมีบริหารทีม และการคุมต้นทุนระยะยาว',
  },
  wealth: {
    key: 'wealth',
    label: 'การเงิน / ลงทุน / บริหารทุน',
    goal: 'wealth',
    preferredPairs: ['16', '61', '28', '82', '56', '65', '66', '69'],
    summary: 'เน้นความรอบคอบด้านงบประมาณ กระแสเงินสด และการวางแผนทุน',
  },
  creator: {
    key: 'creator',
    label: 'งานออนไลน์ / ครีเอเตอร์ / บริการ',
    goal: 'charm',
    preferredPairs: ['24', '42', '26', '62', '29', '92', '49', '94'],
    summary: 'เน้นเสน่ห์การสื่อสาร ไอเดียสร้างสรรค์ และการสร้างฐานลูกค้าประจำ',
  },
  executive: {
    key: 'executive',
    label: 'งานราชการ / ที่ปรึกษา / วิชาการ',
    goal: 'leadership',
    preferredPairs: ['14', '41', '15', '51', '19', '91', '55', '59'],
    summary: 'เน้นความน่าเชื่อถือ งานเอกสารที่เป็นระบบ และวิสัยทัศน์ระยะยาว',
  },
});

export function normalizeThaiPhone(input) {
  if (input === null || input === undefined) {
    return {
      ok: false,
      digits: '',
      formatted: '',
      prefix3: '',
      last7: '',
      error: 'กรุณากรอกเบอร์โทรศัพท์',
    };
  }
  let cleaned = String(input).trim().replace(/[\s\-().]/g, '');
  if (!cleaned) {
    return {
      ok: false,
      digits: '',
      formatted: '',
      prefix3: '',
      last7: '',
      error: 'กรุณากรอกเบอร์โทรศัพท์',
    };
  }
  if (cleaned.startsWith('+66')) {
    const rest = cleaned.slice(3);
    cleaned = rest.startsWith('0') ? rest : `0${rest}`;
  } else if (cleaned.startsWith('66') && cleaned.length >= 11) {
    const rest = cleaned.slice(2);
    cleaned = rest.startsWith('0') ? rest : `0${rest}`;
  }
  if (!/^\d+$/.test(cleaned)) {
    return {
      ok: false,
      digits: '',
      formatted: '',
      prefix3: '',
      last7: '',
      error: 'เบอร์โทรศัพท์ต้องประกอบด้วยตัวเลขเท่านั้น',
    };
  }
  if (!/^0[689]\d{8}$/.test(cleaned)) {
    return {
      ok: false,
      digits: '',
      formatted: '',
      prefix3: '',
      last7: '',
      error: 'ต้องเป็นเบอร์มือถือไทย 10 หลักที่ขึ้นต้นด้วย 06, 08 หรือ 09',
    };
  }
  return {
    ok: true,
    digits: cleaned,
    formatted: `${cleaned.slice(0, 3)}-${cleaned.slice(3, 6)}-${cleaned.slice(6)}`,
    prefix3: cleaned.slice(0, 3),
    last7: cleaned.slice(3),
    error: '',
  };
}

const WEEKDAY_TO_THAKSA = [
  'sunday',
  'monday',
  'tuesday',
  'wednesday_day',
  'thursday',
  'friday',
  'saturday',
];

export function getThaksaDayFromBirthDate(dateStr, birthTimePeriod = 'day') {
  if (typeof dateStr !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    return {
      ok: false,
      dayKey: '',
      dayLabel: '',
      note: '',
      error: 'รูปแบบวันเกิดต้องเป็น YYYY-MM-DD',
    };
  }
  const [yStr, mStr, dStr] = dateStr.trim().split('-');
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  const utc = new Date(Date.UTC(year, month - 1, day));
  if (
    utc.getUTCFullYear() !== year ||
    utc.getUTCMonth() !== month - 1 ||
    utc.getUTCDate() !== day
  ) {
    return {
      ok: false,
      dayKey: '',
      dayLabel: '',
      note: '',
      error: 'วันเดือนปีเกิดไม่ถูกต้องตามปฏิทิน',
    };
  }

  const validPeriods = new Set(['day', 'night', 'pre_0600']);
  const period = validPeriods.has(birthTimePeriod) ? birthTimePeriod : 'day';
  const weekday = utc.getUTCDay(); // 0 = Sun .. 6 = Sat

  let effectiveWeekday = weekday;
  let dayKey = WEEKDAY_TO_THAKSA[weekday];
  let note = 'นับตามวันปฏิทินช่วงกลางวัน (06:00 - 17:59)';

  if (period === 'pre_0600') {
    effectiveWeekday = (weekday + 6) % 7;
    if (effectiveWeekday === 3) {
      dayKey = 'wednesday_night';
      note = 'เกิดเวลา 00:00 - 05:59 ก่อน 06:00 น. จึงปัดถอยเป็นวันพุธกลางคืน (ราหู) ตามโหราศาสตร์ไทย';
    } else {
      dayKey = WEEKDAY_TO_THAKSA[effectiveWeekday];
      note = `เกิดเวลา 00:00 - 05:59 ก่อน 06:00 น. จึงปัดถอยเป็น${THAKSA_DAYS[dayKey].shortLabel}ตามหลักเปลี่ยนวัน 06:00 น.`;
    }
  } else if (period === 'night') {
    if (weekday === 3) {
      dayKey = 'wednesday_night';
      note = 'เกิดวันพุธช่วง 18:00 - 23:59 นับเป็นวันพุธกลางคืน (ราหู)';
    } else {
      note = 'เกิดช่วง 18:00 - 23:59 ยังไม่ข้าม 06:00 น. จึงยังนับเป็นวันเดิม';
    }
  } else if (weekday === 3) {
    dayKey = 'wednesday_day';
    note = 'เกิดวันพุธช่วง 06:00 - 17:59 นับเป็นวันพุธกลางวัน';
  }

  return {
    ok: true,
    dayKey,
    dayLabel: THAKSA_DAYS[dayKey].label,
    note,
    error: '',
  };
}

function digitalRoot(n) {
  let curr = Math.abs(Math.trunc(Number(n) || 0));
  if (curr === 0) return 0;
  while (curr >= 10) {
    let next = 0;
    for (const ch of String(curr)) {
      next += Number(ch);
    }
    curr = next;
  }
  return curr;
}

function sumDigits(digitStr) {
  let total = 0;
  for (const ch of digitStr) {
    total += Number(ch);
  }
  return total;
}

export function calculatePhoneSums(digitsInput) {
  const norm = normalizeThaiPhone(digitsInput);
  if (!norm.ok) {
    throw new Error(norm.error || 'เบอร์โทรศัพท์ไม่ถูกต้อง');
  }
  const { digits, last7 } = norm;
  const sum10 = sumDigits(digits);
  const root10 = digitalRoot(sum10);
  const sum7 = sumDigits(last7);
  const root7 = digitalRoot(sum7);

  return {
    sum10,
    root10,
    sum10Info: SUM_MEANINGS[sum10] || buildSumEntry(sum10),
    sum7,
    root7,
    sum7Info: SUM_MEANINGS[sum7] || buildSumEntry(sum7),
  };
}

export function extractLast7Pairs(digitsInput) {
  const raw = String(digitsInput || '').replace(/\D/g, '');
  const tail7 = raw.length === 7 ? raw : normalizeThaiPhone(digitsInput).last7;
  if (!/^\d{7}$/.test(tail7)) {
    throw new Error('ต้องมีเลข 7 หลักท้ายที่ถูกต้องเพื่อแยกคู่เลข');
  }
  const pairs = [];
  for (let i = 0; i < 6; i += 1) {
    const pair = tail7.slice(i, i + 2);
    const meta = PAIR_MEANINGS[pair];
    pairs.push({
      position: i + 1,
      pair,
      grade: meta.grade,
      title: meta.title,
      summary: meta.summary,
      themes: [...meta.themes],
    });
  }
  return pairs;
}

export function analyzeThaksaCompatibility(digitsInput, dayKey = 'sunday', scope = 'last7') {
  const norm = normalizeThaiPhone(digitsInput);
  if (!norm.ok) {
    throw new Error(norm.error || 'เบอร์โทรศัพท์ไม่ถูกต้อง');
  }
  const day = THAKSA_DAYS[dayKey] || THAKSA_DAYS.sunday;
  const normalizedScope = scope === 'all10' ? 'all10' : 'last7';
  const targetDigits = normalizedScope === 'all10' ? norm.digits : norm.last7;
  const last4Digits = norm.digits.slice(6);

  const digitToRole = {};
  for (const roleKey of Object.keys(THAKSA_ROLE_LABELS)) {
    digitToRole[day[roleKey]] = {
      roleKey,
      roleLabel: THAKSA_ROLE_LABELS[roleKey],
    };
  }

  let kalakiniCount = 0;
  let kalakiniInLast4 = 0;
  let siCount = 0;
  let detCount = 0;
  let montriCount = 0;
  const digitBreakdown = [];

  for (const ch of targetDigits) {
    const num = Number(ch);
    let roleKey = 'void';
    let roleLabel = 'ศูนย์ (เป็นกลางในทักษา พิจารณาในคู่เลข)';
    let isKalakini = false;
    let isAuspicious = false;

    if (num === 9) {
      roleKey = 'ketu';
      roleLabel = 'ดาวเกตุ (มงคลนอกวงรอบ ไม่เป็นกาลกิณี)';
      isAuspicious = true;
    } else if (num >= 1 && num <= 8) {
      const matched = digitToRole[num];
      roleKey = matched.roleKey;
      roleLabel = matched.roleLabel;
      if (roleKey === 'kalakini') {
        kalakiniCount += 1;
        isKalakini = true;
      } else {
        isAuspicious = roleKey === 'si' || roleKey === 'det' || roleKey === 'montri';
        if (roleKey === 'si') siCount += 1;
        if (roleKey === 'det') detCount += 1;
        if (roleKey === 'montri') montriCount += 1;
      }
    }

    digitBreakdown.push({
      digit: num,
      roleKey,
      roleLabel,
      isKalakini,
      isAuspicious,
    });
  }

  for (const ch of last4Digits) {
    if (Number(ch) === day.kalakini) {
      kalakiniInLast4 += 1;
    }
  }

  return {
    dayKey: day.key,
    dayLabel: day.label,
    scope: normalizedScope,
    kalakiniDigit: day.kalakini,
    siDigit: day.si,
    detDigit: day.det,
    montriDigit: day.montri,
    kalakiniCount,
    kalakiniInLast4,
    siCount,
    detCount,
    montriCount,
    digitBreakdown,
  };
}

export function scorePhoneNumber(
  input,
  { dayKey = 'sunday', goal = 'all', careerPreset = '', thaksaScope = 'last7' } = {}
) {
  const norm = normalizeThaiPhone(input);
  const disclaimer =
    'หมายเหตุ: การวิเคราะห์เลขศาสตร์และทักษาเป็นข้อมูลเชิงความเชื่อส่วนบุคคล เพื่อใช้คัดกรองและอธิบายสินค้าอย่างโปร่งใส ไม่ใช่การรับประกันผลลัพธ์ทางการเงินหรือโชคลาภ';

  const presetObj =
    careerPreset && Object.prototype.hasOwnProperty.call(CAREER_PRESETS, careerPreset)
      ? CAREER_PRESETS[careerPreset]
      : null;
  const effectiveGoal = goal === 'all' && presetObj && presetObj.goal !== 'all' ? presetObj.goal : goal;

  if (!norm.ok) {
    return {
      ok: false,
      digits: '',
      formatted: '',
      score: 0,
      tier: 'invalid',
      careerPreset: presetObj ? presetObj.key : 'all',
      reasons: [],
      warnings: [norm.error],
      disclaimer,
      sums: null,
      pairs: [],
      thaksa: null,
    };
  }

  const sums = calculatePhoneSums(norm.digits);
  const pairs = extractLast7Pairs(norm.digits);
  const thaksa = analyzeThaksaCompatibility(norm.digits, dayKey, thaksaScope);

  let score = 55;
  const reasons = [];
  const warnings = [];

  const goodPairs = pairs.filter((p) => p.grade === 'good');
  const avoidPairs = pairs.filter((p) => p.grade === 'avoid');

  score += goodPairs.length * 7;
  score -= avoidPairs.length * 12;

  const tailAvoidPairs = avoidPairs.filter((p) => p.position >= 5);
  if (tailAvoidPairs.length > 0) {
    score -= tailAvoidPairs.length * 5;
  }

  if (effectiveGoal && effectiveGoal !== 'all') {
    const goalMatched = goodPairs.filter((p) => p.themes.includes(effectiveGoal));
    if (goalMatched.length > 0) {
      score += goalMatched.length * 3;
      reasons.push(
        `มีคู่เลขตรงเป้าหมาย (${goalMatched.map((p) => p.pair).join(', ')})`
      );
    }
  }

  if (presetObj && presetObj.key !== 'all' && presetObj.preferredPairs.length > 0) {
    const presetMatched = goodPairs.filter((p) => presetObj.preferredPairs.includes(p.pair));
    if (presetMatched.length > 0) {
      score += Math.min(6, presetMatched.length * 2);
      reasons.push(
        `เด่นเฉพาะสายงาน (${presetObj.label}): คู่เลข ${presetMatched.map((p) => p.pair).join(', ')}`
      );
    }
  }

  if (goodPairs.length > 0) {
    reasons.push(
      `พบคู่เลขดี ${goodPairs.length}/6 คู่ (${goodPairs.map((p) => p.pair).join(', ')})`
    );
  }
  if (avoidPairs.length > 0) {
    warnings.push(
      `พบคู่เลขควรเลี่ยง ${avoidPairs.length} คู่ (${avoidPairs.map((p) => p.pair).join(', ')})`
    );
  }

  if (sums.sum7Info.grade === 'good') {
    score += 10;
    reasons.push(`ผลรวม 7 หลักท้าย = ${sums.sum7} (ราก ${sums.root7}) อยู่ในเกณฑ์ดี: ${sums.sum7Info.title}`);
  } else if (sums.sum7Info.grade === 'avoid') {
    score -= 8;
    warnings.push(`ผลรวม 7 หลักท้าย = ${sums.sum7} (ราก ${sums.root7}) ควรพิจารณาความเหมาะสม`);
  }

  if (sums.sum10Info.grade === 'good') {
    score += 6;
    reasons.push(`ผลรวม 10 หลัก = ${sums.sum10} (ราก ${sums.root10}) อยู่ในเกณฑ์ดี: ${sums.sum10Info.title}`);
  } else if (sums.sum10Info.grade === 'avoid') {
    score -= 4;
    warnings.push(`ผลรวม 10 หลัก = ${sums.sum10} (ราก ${sums.root10}) อยู่ในกลุ่มควรระวัง`);
  }

  if (thaksa.kalakiniCount === 0) {
    score += 10;
    reasons.push(`ไม่มีเลขกาลกิณี (${thaksa.kalakiniDigit}) ในขอบเขต${thaksa.scope === 'all10' ? 'ทั้ง 10 หลัก' : ' 7 หลักท้าย'}`);
  } else {
    score -= thaksa.kalakiniCount * 10;
    if (thaksa.kalakiniInLast4 > 0) {
      score -= 6;
      warnings.push(
        `พบเลขกาลกิณี (${thaksa.kalakiniDigit}) ใน 4 หลักท้าย ${thaksa.kalakiniInLast4} ตัว`
      );
    } else {
      warnings.push(
        `พบเลขกาลกิณี (${thaksa.kalakiniDigit}) จำนวน ${thaksa.kalakiniCount} ตัวสำหรับ${THAKSA_DAYS[thaksa.dayKey].shortLabel}`
      );
    }
  }

  if (thaksa.siCount > 0) {
    score += 3;
    reasons.push(`มีเลขศรี (${thaksa.siDigit}) ${thaksa.siCount} ตัว ช่วยหนุนโชคลาภและเสน่ห์`);
  }
  if (thaksa.montriCount > 0) {
    score += 3;
    reasons.push(`มีเลขมนตรี (${thaksa.montriDigit}) ${thaksa.montriCount} ตัว ช่วยด้านผู้ใหญ่และพันธมิตร`);
  }
  if (thaksa.detCount > 0) {
    score += 2;
    reasons.push(`มีเลขเดช (${thaksa.detDigit}) ${thaksa.detCount} ตัว ช่วยด้านอำนาจการตัดสินใจ`);
  }

  score = Math.max(0, Math.min(100, Math.round(score)));

  let tier = 'C';
  if (score >= 80 && thaksa.kalakiniCount === 0 && avoidPairs.length === 0) {
    tier = 'A+';
  } else if (score >= 65 && thaksa.kalakiniInLast4 === 0 && avoidPairs.length <= 1) {
    tier = 'B';
  } else if (score < 45 || thaksa.kalakiniInLast4 > 0 || avoidPairs.length >= 2) {
    tier = 'avoid';
  }

  return {
    ok: true,
    digits: norm.digits,
    formatted: norm.formatted,
    score,
    tier,
    careerPreset: presetObj ? presetObj.key : 'all',
    reasons,
    warnings,
    disclaimer,
    sums,
    pairs,
    thaksa,
  };
}

export function buildLineCustomerSummary(scoreResult, options = {}) {
  if (!scoreResult || !scoreResult.ok) return '';

  const {
    carrier = '',
    priceThb = '',
    activationExpiry = '',
    shopName = 'MY53',
    careerPresetKey = '',
  } = options || {};

  const safeCarrier = String(carrier || '').trim();
  const safeExpiry = String(activationExpiry || '').trim();
  const safeShop = String(shopName || 'MY53').trim() || 'MY53';
  const rawPrice = priceThb === '' || priceThb === null || priceThb === undefined ? NaN : Number(priceThb);
  const hasPrice = Number.isFinite(rawPrice) && rawPrice > 0;

  const headerParts = [`สรุปข้อมูลหมายเลข ${scoreResult.formatted}`];
  if (safeCarrier) headerParts.push(`(${safeCarrier})`);
  if (hasPrice) headerParts.push(`ราคา ${rawPrice.toLocaleString('th-TH')} บาท`);

  const lines = [
    `[${safeShop}] ${headerParts.join(' ')}`,
  ];

  const effectivePresetKey = careerPresetKey || scoreResult.careerPreset || 'all';
  if (
    effectivePresetKey !== 'all' &&
    Object.prototype.hasOwnProperty.call(CAREER_PRESETS, effectivePresetKey)
  ) {
    lines.push(`แนวทางสายงานที่คัดเทียบ: ${CAREER_PRESETS[effectivePresetKey].label}`);
  }

  lines.push(
    `คะแนนคัดกรอง: ${scoreResult.score}/100 (เกรด ${scoreResult.tier})`,
    `ผลรวม 10 หลัก: ${scoreResult.sums.sum10} (ราก ${scoreResult.sums.root10}) - ${scoreResult.sums.sum10Info.title}`,
    `ผลรวม 7 หลักท้าย: ${scoreResult.sums.sum7} (ราก ${scoreResult.sums.root7}) - ${scoreResult.sums.sum7Info.title}`,
    `เทียบวันเกิดทักษา (${scoreResult.thaksa.dayLabel}): กาลกิณี (${scoreResult.thaksa.kalakiniDigit}) = ${scoreResult.thaksa.kalakiniCount} ตัว`
  );

  const uniqueGoodPairs = [];
  const seenPairs = new Set();
  for (let i = 0; i < scoreResult.pairs.length; i += 1) {
    const p = scoreResult.pairs[i];
    if (p.grade === 'good' && !seenPairs.has(p.pair)) {
      seenPairs.add(p.pair);
      uniqueGoodPairs.push(`${p.pair} (${p.title})`);
    }
    if (uniqueGoodPairs.length >= 4) break;
  }

  if (uniqueGoodPairs.length > 0) {
    lines.push(`คู่เลขเด่นใน 7 หลักท้าย: ${uniqueGoodPairs.join(', ')}`);
  }

  const expiryText = safeExpiry ? ` · เปิดใช้งานก่อน ${safeExpiry}` : '';
  lines.push(
    '',
    `สถานะซิม: ซิมเปล่าเติมเงินใหม่ที่ยังไม่ลงทะเบียน ลูกค้าเปิดใช้งานด้วยตนเองผ่านแอป myAIS / True App + ThaiD${expiryText} (ร้านไม่ขอรับรูปบัตรประชาชนหรือภาพหน้าตรงทางแชต)`,
    'การชำระเงิน & Mobile Banking: โอนชำระจากบัญชีที่ชื่อตรงกับผู้ซื้อ และลงทะเบียนซิมด้วยบัตรประชาชนของผู้ใช้งานจริงเพื่อให้ชื่อตรงกับแอปธนาคาร (เช็กหลังเปิดซิมกด *179*เลขบัตร 13 หลัก#)',
    'หมายเหตุ: ข้อมูลเลขศาสตร์และทักษาเป็นความเชื่อส่วนบุคคลเพื่อประกอบการเลือกหมายเลข ไม่ใช่การรับประกันผลลัพธ์ทางการเงินหรือโชคลาภ'
  );

  return lines.join('\n');
}

export function batchFilterNumbers(rawText, options = {}) {
  const {
    dayKey = 'sunday',
    goal = 'all',
    careerPreset = '',
    thaksaScope = 'last7',
    excludeKalakini = false,
    excludeAvoidPairs = false,
    maxLines = 500,
  } = options;

  const cap = Number.isFinite(Number(maxLines)) && Number(maxLines) > 0 ? Math.trunc(Number(maxLines)) : 500;
  const nonEmptyLines = String(rawText || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const skippedCount = Math.max(0, nonEmptyLines.length - cap);
  const activeLines = nonEmptyLines.slice(0, cap);

  const invalidLines = [];
  const uniqueDigits = [];
  const seen = new Set();

  activeLines.forEach((raw, idx) => {
    const norm = normalizeThaiPhone(raw);
    if (!norm.ok) {
      invalidLines.push({ lineNumber: idx + 1, raw, error: norm.error });
      return;
    }
    if (!seen.has(norm.digits)) {
      seen.add(norm.digits);
      uniqueDigits.push(norm.digits);
    }
  });

  const scoredAll = uniqueDigits.map((digits) =>
    scorePhoneNumber(digits, { dayKey, goal, careerPreset, thaksaScope })
  );

  const filtered = scoredAll.filter((item) => {
    if (excludeKalakini && item.thaksa.kalakiniCount > 0) return false;
    if (excludeAvoidPairs && item.pairs.some((p) => p.grade === 'avoid')) return false;
    return true;
  });

  filtered.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.digits.localeCompare(b.digits);
  });

  return {
    ok: true,
    totalNonEmptyLines: nonEmptyLines.length,
    processedLines: activeLines.length,
    skippedCount,
    totalUniqueValid: scoredAll.length,
    filteredOutCount: scoredAll.length - filtered.length,
    invalidLines,
    results: filtered,
  };
}
