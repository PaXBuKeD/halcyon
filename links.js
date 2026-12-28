// ลิงก์ทั้งหมดในหน้ารวม: เพิ่มหรือแก้ที่นี่ที่เดียว [ชื่อ, คำอธิบาย, ลิงก์, ไอคอน, คำค้นเพิ่ม]
const P = 'https://paxbuked.github.io/', DM = P + 'halcyon-dmtools/', N = id => 'https://app.notion.com/p/' + id;
export const DESK = P + 'halcyon-desk/';
export const GROUPS = [
  { id: 'web', name: 'เว็บของแคมเปญ', big: true, items: [
    ['Character Builder', 'สร้างตัวละครใหม่ แล้วให้ Tally กรอก Sheet ให้', P + 'Halcyon-Chronicle-Character-Builder/', 'wizard-staff', 'สร้าง character ตัวใหม่ beta'],
    ['Halcyon Desk', 'อัป Level, Rest, ซื้อขายของ และสร้าง CC ใน Avrae', DESK, 'scroll-quill', 'ดูแล ตัวละคร ร้านค้า rebuild sheet hcc'],
    ['Halcyon Bastion', 'สร้างฐาน วาดผัง และทำ Bastion turn', P + 'halcyon-bastion/', 'castle', 'ฐาน ห้อง facility'],
    ['Halcyon Atlas', 'แผนที่โลก หาเมือง และวัดระยะเดินทาง', P + 'Halcyon-Chronicle-Atlas/', 'treasure-map', 'map telluria novia thundermere'],
    ['กฎด่วน 2024', 'Condition, Action, Cover และกฎที่ใช้บ่อย', DM + '#rules', 'rule-book', 'กฎ quick reference'],
    ['ปฏิทินวันว่าง DM', 'ดูว่า DM คนไหนว่างวันไหน', DM + 'calendar/', 'calendar', 'ตาราง นัด'],
  ] },
  { id: 'dm', name: 'สำหรับ DM', dm: true, big: true, items: [
    ['Encounter Builder', 'จัดมอนตามงบ XP และได้คำสั่ง Avrae', DM + '#enc', 'spiked-dragon-head', 'มอนสเตอร์ สุ่ม'],
    ['คุมมอน', 'Stat และคำสั่งของมอนระหว่างสู้', DM + '#run', 'crossed-swords', 'combat initiative'],
    ['ค้นหารวม', 'Spell, Magic Item, มอน และกฎ', DM + '#find', 'magnifying-glass', 'หา'],
    ['สุ่มรางวัล ชื่อ เต๋า', 'รางวัลตาม Tier และชื่อ NPC', DM + '#roll', 'dice-twenty-faces-twenty', 'random npc'],
    ['สมุดบันทึก DM', 'จด NPC, Faction และเรื่องที่เพิ่มในโลก', DM + 'notes/', 'open-book', 'npc faction organization โน้ต lore จด'],
    ['ตรวจ Rebuild', 'คำขอจากเว็บ และบันทึกจาก Ticket', DM + 'rebuild/', 'backward-time', '', 'rebuild'],
    ['เปิดโพสต์ตัวละคร', 'ให้ Tally เปิดโพสต์ให้ตัวละครที่ตรวจผ่าน', DM + 'post/', 'talk', 'forum'],
  ], more: [['D01 รันภารกิจ', N('429924cae7f881c5bfebdf992b00c358')], ['D02 รางวัลและของจากภารกิจ', N('429924cae7f881f08f62f6b9a82248d9')], ['D03 ตรวจ Sheet', N('429924cae7f881a99acef210f9908815')], ['D04 DM Reward', N('429924cae7f8810ebc25fea52a556670')], ['กฎแคมเปญฉบับย่อ', DM + '#camp']] },
  { id: 'book', name: 'คู่มือใน Notion', home: ['เปิดหน้าสารบัญ', N('416924cae7f8801c993cf5ab55f96d26')], cols: [
    ['กฎ', [['R01', 'สร้าง Character', '429924cae7f881899735d02a171273a4', 'เริ่มเล่น'], ['R02', 'การลงเล่น', '429924cae7f88152a383e022ed229119', 'mission สิทธิ์ตัวจริง request interlude tier'], ['R03', 'ดูแล Character', '429924cae7f88163b733d71805b5cce0', 'retire rebuild ตาย คำสาป lifestyle'], ['R04', 'อุปกรณ์ ของ และเงิน', '429924cae7f881eca351c33bd3dc83ef', 'ปืน ซื้อขาย magic item potion scroll'], ['R05', 'Downtime', '429924cae7f8812d94a1d243510e7821', 'dt คราฟต์ สร้างของ'], ['R06', 'Bastion', '429924cae7f8819da9d4ef352981c92f', ''], ['R06.1', 'Special Facility ทั้งหมด', '429924cae7f8818b87ddda612232267b', 'bastion ห้อง'], ['R07', 'ตารางอ้างอิงด่วน', '429924cae7f88161b470d24d748303f4', 'tier rarity'], ['R08', 'กฎที่ปรับในแคมเปญ', '42a924cae7f881c7a183d5042e846409', 'wish clone simulacrum'], ['R09', 'วิธีใช้ Character Builder', '430924cae7f8819d9c69f44963c5bafe', 'sheet desk rebuild avrae']]],
    ['ตัวเลือก Character', [['C01', 'หนังสือที่ใช้ได้', '429924cae7f88168902ff6cceda16e84', 'ห้ามใช้'], ['C02', 'Species', '429924cae7f881a39416e59e6e61fbab', 'เผ่า'], ['C03', 'Class และ Subclass', '429924cae7f881c881effd45276106e9', 'คลาส'], ['C04', 'Spell', '429924cae7f88150a901ce78f343bf0d', 'เวท'], ['C05', 'Background', '429924cae7f881f4bc0ced0bdc3b9ee4', 'ภูมิหลัง'], ['C06', 'Feat', '429924cae7f881a79378d4ea3ba025a3', 'dark gift blessing'], ['C07', 'ภาษา', '429924cae7f8811f9d53e12e9f4d1790', 'language']]],
    ['โลก Telluria', [['W01', 'จักรวาลและมิติ', '429924cae7f88175895ac17b40dd3b2a', 'cosmology'], ['W02', 'ศาสนาและเทพ', '429924cae7f881e7a3dfebabd0a55376', 'pantheon'], ['W03', 'แผนที่โลกและทวีป', '429924cae7f8813da478e042b68fc868', 'atlas'], ['W04', 'Novia ทวีปใหม่', '429924cae7f8814ca13bd2264615de6e', ''], ['W04.1', 'The Thundermere Reach', '433924cae7f8819c8929de5387b57b95', 'ภูมิภาค'], ['W05', 'Automarath', '654924cae7f88272ac4081c37bff4474', 'ออโตมาราธ เมืองหลวง'], ['W06', 'รัฐและสถานที่', 'e3b924cae7f88290b49a01b60b506335', 'provinces'], ['W07', 'The Halcyon Society', '429924cae7f881ea8de3e90992eafeb7', 'สมาคม']]],
  ].map(([t, l]) => [t, l.map(([c, n, id, k]) => [c, n, N(id), k])]) },
];
