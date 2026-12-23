/* ==========================================================================
   Ran Classic (Maxion Tech) — Real Project Data & Bilingual i18n
   Sources: docs/02_Game_Design_and_Balance_Ep7.md,
            docs/04_Monetization_and_CashShop_Catalog.md,
            docs/05_LiveOps_Promotions_and_Events.md,
            docs/07_Operations_AntiCheat_and_SOP.md
   ========================================================================== */

window.RAN_DATA = {
  i18n: {
    en: {
      nav_main: "Main page",
      nav_guide: "Guide",
      nav_rule: "Rule",
      nav_ranking: "Ranking",
      nav_about: "About",
      nav_news: "News",
      nav_topup: "Topup",
      nav_redeem: "Redeem",
      btn_preregister: "Pre-register",
      btn_download: "Download",
      hero_pre: "PRE-REGISTER",
      hero_shop: "SHOP",
      hero_redeem: "REDEEM CODE",
      hero_title: "RAN CLASSIC",
      hero_sub: "1:1 Parity Episode 7 Classic Remake on Unreal Engine 5.8 + Rust Server. 3 Campuses, 30 Class/Gender Builds, 101 Maps.",
      hero_status: "Pre-Sale: 1 Feb – 16 Mar 2027 • OBT: Mid-March 2027 (PC / Android / iOS)",
      q_news: "News",
      q_news_sub: "Updates & Patch Notes",
      q_guide: "Guide",
      q_guide_sub: "Classes & Refining",
      q_rule: "Rule",
      q_rule_sub: "2-Client & Fair Play",
      q_server: "Server",
      q_server_sub: "UE 5.8 + Rust Specs",
      ranking_title: "Ranking",
      rank_type_1: "Rank type 1 (Club Power)",
      rank_type_2: "Rank type 2 (PvP / Level)",
      update_title: "Update",
      community_eyebrow: "Join our Community",
      community_title: "Ran Classic Community",
      community_sub: "เข้าร่วมกับเรา เพื่อรับข่าวสารและสังคมใหม่ๆ",
      footer_support: "Support",
      footer_support_desc: "Maxion Tech Customer Care — 24/7 Ticket & Discord Support for Ran Classic (PC, Android, iOS).",
      footer_help: "ช่วยเหลือ",
      footer_info: "ข้อมูลเกม",
      footer_guide: "คู่มือเกม",
      footer_download: "ดาวน์โหลดเกม",
      footer_about: "เกี่ยวกับเกม",
      footer_help_link: "ช่วยเหลือ",
      footer_server_info: "ข้อมูลเซิร์ฟเวอร์",
      footer_class_info: "ข้อมูลคลาส",
      footer_leaderboard: "ตารางคะแนน",
      support_btn: "SUPPORT"
    },
    th: {
      nav_main: "หน้าหลัก",
      nav_guide: "คู่มือเกม",
      nav_rule: "กฎเซิร์ฟเวอร์",
      nav_ranking: "อันดับ",
      nav_about: "เกี่ยวกับเซิร์ฟ",
      nav_news: "ข่าวสาร",
      nav_topup: "เติมเงิน",
      nav_redeem: "เติมโค้ด",
      btn_preregister: "ลงทะเบียนล่วงหน้า",
      btn_download: "ดาวน์โหลด",
      hero_pre: "ลงทะเบียนล่วงหน้า",
      hero_shop: "ร้านค้าไอเทม",
      hero_redeem: "เติมโค้ดไอเทม",
      hero_title: "RAN CLASSIC",
      hero_sub: "รีเมค Ran Online Episode 7 สมดุลแท้ 1:1 บน Unreal Engine 5.8 + เซิร์ฟเวอร์ Rust 101 แผนที่ 3 สถาบันหลัก",
      hero_status: "Pre-Sale: 1 ก.พ. – 16 มี.ค. 2027 • เปิด OBT: กลางเดือนมีนาคม 2027 (PC / Android / iOS)",
      q_news: "ข่าวสาร",
      q_news_sub: "อัปเดตและแพตช์โน้ต",
      q_guide: "คู่มือเกม",
      q_guide_sub: "สายอาชีพ & การตีบวก",
      q_rule: "กฎระเบียบ",
      q_rule_sub: "จำกัด 2 จอ & Anti-Cheat",
      q_server: "ข้อมูลเซิร์ฟ",
      q_server_sub: "สเปก UE 5.8 + Rust",
      ranking_title: "ตารางอันดับ",
      rank_type_1: "อันดับที่ 1 (คะแนนกิลด์)",
      rank_type_2: "อันดับที่ 2 (เลเวล & PvP)",
      update_title: "อัปเดตล่าสุด",
      community_eyebrow: "เข้าร่วมคอมมูนิตี้",
      community_title: "Ran Classic Community",
      community_sub: "เข้าร่วมกับเรา เพื่อรับข่าวสารและสังคมใหม่ๆ",
      footer_support: "ศูนย์ช่วยเหลือ",
      footer_support_desc: "ทีมงาน Maxion Tech พร้อมดูแลผู้เล่นตลอด 24 ชม. ผ่านระบบ Ticket และ Discord (PC, Android, iOS)",
      footer_help: "ช่วยเหลือ",
      footer_info: "ข้อมูลเกม",
      footer_guide: "คู่มือเกม",
      footer_download: "ดาวน์โหลดเกม",
      footer_about: "เกี่ยวกับเกม",
      footer_help_link: "ช่วยเหลือ",
      footer_server_info: "ข้อมูลเซิร์ฟเวอร์",
      footer_class_info: "ข้อมูลคลาส",
      footer_leaderboard: "ตารางคะแนน",
      support_btn: "ติดต่อทีมงาน"
    }
  },

  classes: [
    {
      id: "swordman",
      name: "Swordman",
      thName: "นักดาบ (Swordman)",
      img: "assets/img/class-swordman.jpg",
      fallbackGradient: "linear-gradient(135deg, #3a0808, #141418)",
      desc: "Close- to mid-range frontline tank/bruiser using swords or blades. High survivability, defense buffs, and crowd control.",
      thDesc: "นักสู้แนวหน้าผู้เชี่ยวชาญดาบและใบมีด อึดทนทาน มีบัฟป้องกันและการควบคุมศัตรูที่ยอดเยี่ยมในศึก Club Wars",
      builds: ["POW: ดาบใหญ่ ฟันกวาดแรง", "DEX: ดาบแทงไว แม่นยำสูง", "SPI: คลื่นดาบเวทย์"],
      skills: [
        { code: "Lv.127", name: "Crimson Cyclone", desc: "ฟันพายุรอบตัว สร้างความเสียหายวงกว้างพร้อมลดเกราะศัตรู" },
        { code: "Lv.147", name: "Phantom Blade Rush", desc: "พุ่งทะลวงแนวหน้า พร้อมสถานะ Stun ในระยะประชิด" }
      ]
    },
    {
      id: "brawler",
      name: "Brawler",
      thName: "นักหมัด (Brawler)",
      img: "assets/img/class-brawler.jpg",
      fallbackGradient: "linear-gradient(135deg, #4b1206, #141418)",
      desc: "High-burst martial artist specializing in rapid melee combos, stun locks, and devastating single-target knockouts.",
      thDesc: "เจ้าแห่งศิลปะการต่อสู้มือเปล่า เน้นคอมโบต่อเนื่องรุนแรง สตั๊นศัตรู และปิดฉากเป้าหมายเดี่ยวในพริบตา",
      builds: ["POW: หมัดหนัก ต่อยคอมโบ", "DEX: หมัดเร็ว ต่อยสตั๊น", "SPI: หมัดเวทย์คลื่นพลัง"],
      skills: [
        { code: "Lv.127", name: "Inferno Knuckle", desc: "รัวหมัดเพลิง 5 จังหวะ เจาะเกราะเป้าหมายเดี่ยวอย่างรุนแรง" },
        { code: "Lv.147", name: "Dragon Impact", desc: "กระแทกพื้นปล่อยคลื่นมังกร สตั๊นศัตรูรอบทิศทาง" }
      ]
    },
    {
      id: "archer",
      name: "Archer",
      thName: "นักธนู (Archer)",
      img: "assets/img/class-archer.jpg",
      fallbackGradient: "linear-gradient(135deg, #0b2436, #141418)",
      desc: "Long-range precision sniper with high evasion, critical strikes, and multi-arrow AoE suppression.",
      thDesc: "มือสังหารระยะไกลที่มีความแม่นยำและหลบหลีกสูง ยิงคริติคอลรุนแรงและคุมพื้นที่ด้วยฝนธนู",
      builds: ["DEX: ยิงไกลแม่น หลบหลีกสูง", "POW: ธนูยิงหนัก สไนเปอร์", "SPI: ธนูเวทย์ธาตุ"],
      skills: [
        { code: "Lv.127", name: "Tempest Volley", desc: "ยิงห่าธนูลงพื้นที่เป้าหมาย ลดความเร็วเคลื่อนที่ศัตรู" },
        { code: "Lv.147", name: "Piercing Starlight", desc: "ศรทะลุทะลวงระยะไกล การันตีอัตราคริติคอลสูง" }
      ]
    },
    {
      id: "shaman",
      name: "Shaman",
      thName: "พระ / เวทย์ (Shaman)",
      img: "assets/img/class-shaman.jpg",
      fallbackGradient: "linear-gradient(135deg, #2b0f3a, #141418)",
      desc: "Essential party support and AoE caster wielding spears/staves for healing, resurrection, buffs, and elemental curses.",
      thDesc: "หัวใจสำคัญของปาร์ตี้และกิลด์วอร์ ทั้งฮีลหมู่ ชุบชีวิต บัฟเกราะ ลบพิษ และร่ายเวทย์โจมตีวงกว้าง",
      builds: ["SPI (Support): ฮีลหมู่ ชุบชีวิต บัฟเกราะ", "SPI (Mage): เวทย์โจมตี AoE", "DEX/POW: หอกประชิด"],
      skills: [
        { code: "Lv.127", name: "Sanctuary Blessing", desc: "ฟื้นฟู HP หมู่พร้อมเพิ่มพลังป้องกันให้สมาชิกปาร์ตี้" },
        { code: "Lv.147", name: "Soul Judgement", desc: "อัญเชิญวงเวทย์พิพากษา สร้างความเสียหายธาตุต่อเนื่อง" }
      ]
    },
    {
      id: "extreme",
      name: "Extreme / Gunner",
      thName: "เอ็กซ์ตรีม / มือปืน",
      img: "assets/img/class-extreme.jpg",
      fallbackGradient: "linear-gradient(135deg, #520014, #141418)",
      desc: "Hybrid specialist combining dual pistols, traps, armor-piercing barrages, and multi-weapon mastery.",
      thDesc: "สายพิเศษผู้ใช้อาวุธปืนคู่ ปืนยาว และสกิลผสม วางกับดัก เจาะเกราะ และยิงรัวติดสถานะผิดปกติ",
      builds: ["DEX: ปืนคู่/ปืนยาว ยิงรัวติดสถานะ", "POW/SPI: ปืนระเบิด วางกับดัก เจาะเกราะ"],
      skills: [
        { code: "Lv.127", name: "Crimson Barrage", desc: "กราดยิงกระสุนเพลิงรูปพัด เจาะเกราะเป้าหมายด้านหน้า" },
        { code: "Lv.147", name: "Zero-Point Trigger", desc: "ล็อกเป้าสังหารระยะไกล พร้อมวางกับดักระเบิดชะงัก" }
      ]
    }
  ],

  guides: [
    {
      id: "1",
      title: "Guide 1: Stat System",
      subtitle: "ระบบค่าสเตตัสจริง 5 ค่า (POW / DEX / SPI / STR / STM)",
      howTo: "How to build stats & unlock Ep7 Skill Books",
      body: [
        "ใน Ran Classic ค่าสเตตัสทั้ง 5 ค่าเป็นเงื่อนไขโดยตรงในการเรียนตำราสกิล (Lv.7 - Lv.147+) และสวมใส่อาวุธ/ชุดเกราะ",
        "• POW (กำลัง): เพิ่มพลังโจมตีกายภาพระยะประชิดอย่างมาก — เหมาะกับสายหมัด POW, ดาบ POW, ธนู POW",
        "• DEX (ความว่องไว): เพิ่มพลังโจมตีระยะไกล ความแม่นยำ (Hit Rate) และอัตราหลบหลีก (Avoid Rate)",
        "• SPI (สปิริต): เพิ่มพลังโจมตีเวทมนตร์ ปริมาณ MP สูงสุด ความต้านทานเวทย์ และความแรงของสกิลบัฟ/ฮีล",
        "• STR (ความแข็งแกร่ง): เพิ่ม Max HP และอัตราฟื้นฟู HP เพื่อยืนรับดาเมจใน Club Wars",
        "• STM (ความอดทน): เพิ่ม Max SP และอัตราฟื้นฟู SP เวลาใช้สกิลต่อเนื่อง"
      ]
    },
    {
      id: "2",
      title: "Guide 2: Refining +1 to +9",
      subtitle: "ตารางตีบวก แร่พลอยขัดเงา & สร้อยคอคุ้มครอง",
      howTo: "How to refine weapons & armor safely (+1 to +9)",
      body: [
        "• +1 ถึง +4: สำเร็จ 100% (Safe Zone) ใช้แร่พลอยขัดเงา (Burr) & พลอยแดง (Garnet)",
        "• +5 (70%) / +6 (50%): หากล้มเหลว without สร้อยคอคุ้มครอง ระดับตีบวกจะลดลงเหลือ 0 (ของไม่หาย)",
        "• +7 (35%) / +8 (18%) / +9 (8%): หากล้มเหลวโดยไม่มี 'สร้อยคอคุ้มครอง (Protection Necklace)' ไอเทมจะแตกสลายหายไปถาวร!",
        "• เมื่อใช้สร้อยคอคุ้มครอง: ของไม่หาย! ระดับจะลดลงเพียง 1 ขั้นเท่านั้น (เช่น +7 เหลือ +6)",
        "• นโยบายสมดุลเศรษฐกิจ: แร่ตีบวกและแร่ธาตุ 5 ชนิด (ไฟ, น้ำแข็ง, ไฟฟ้า, พิษ, ลม) ดรอปจากมอนสเตอร์ในเกมเท่านั้น ไม่มีขายใน Cash Shop"
      ]
    },
    {
      id: "3",
      title: "Guide 3: RV Options",
      subtitle: "ระบบออปชั่นสุ่ม (Random Value) และการดึงเรท",
      howTo: "How to roll & trade high-RV gear in Market Place",
      body: [
        "• อาวุธและชุดเกราะทุกชิ้นที่ดรอปจากมอนสเตอร์หรือบอส จะสุ่มค่า RV (Random Value) ติดมา 1–4 แถว",
        "• ออปชั่นอาวุธยอดนิยม: พลังโจมตี +%, เรทโจมตี (Hit Rate), ดูดเลือด/มานา, ความเร็วโจมตี",
        "• ออปชั่นชุดเกราะยอดนิยม: พลังป้องกัน +%, เรทหลบหลีก (Avoid Rate), Max HP +, ฟื้นฟู HP/MP/SP",
        "• สายฟาร์มที่ดรอปของ 'เรทสวยตั้งแต่เกิด' สามารถตั้งขายในตลาดปลอดภาษี (Market Place) หรือ Maxion Marketplace ได้ราคาสูงมาก",
        "• ใน Cash Shop มีขายเฉพาะ 'บัตรปรับเรท (RV Reform Card)' เพื่อสุ่มใหม่ — ไม่มีบัตรเลือกเรทตัน 100% ขายเด็ดขาด"
      ]
    },
    {
      id: "4",
      title: "Guide 4: Auto-Hunt & F9",
      subtitle: "ระบบช่วยเล่น Auto-Hunt 4 ชม./วัน & โหมด F9 War",
      howTo: "How to configure Auto-Hunt & F9 60 FPS War Mode",
      body: [
        "• ระบบ Auto-Hunt ในเกมแจกโควตาฟรี 4 ชั่วโมง/วัน (ขยายเพิ่มได้ด้วยบัตรเวลาสูงสุดไม่เกิน 12 ชม./วัน)",
        "• จำกัดเปิด Auto-Hunt ได้เพียง 1 จอต่อ 1 เครื่อง PC (HWID) เท่านั้น และจะปิดอัตโนมัติในแมปสงคราม",
        "• F9 War FPS Mode: เมื่อเข้าแมป Club Wars หรือ Tyranny กดปุ่ม F9 เพื่อซ่อนชุดแฟชั่น/ปีก/พาหนะ เปลี่ยนเป็นชุดยูนิฟอร์มสีประจำสถาบัน/กิลด์ ลดภาระ VRAM ลง 70% เล่นลื่น 60 FPS แม้คนปะทะกัน 300+ คน",
        "• รองรับความละเอียด 1920x1080 และ 2560x1440 แบบ Borderless Windowed สลับหน้าจอ Alt+Tab ได้ทันที"
      ]
    },
    {
      id: "5",
      title: "Guide 5: Club Wars & Tyranny",
      subtitle: "สงครามชิงเสาไฟฟ้า Tyranny & ชิงห้องคอมฯ 3 สถาบัน",
      howTo: "How to conquer Club Rooms & earn weekly bounties",
      body: [
        "• Daily Tyranny Wars (ชิงเสาไฟฟ้า): จัดขึ้นทุกวัน รอบค่ำ 19:00–19:45 น. และรอบดึก 22:00–22:45 น. สถาบันที่ชนะรับ Buff EXP +30% และ Attack +5% ยกสถาบันนาน 3 ชั่วโมง",
        "• Weekly Club Wars (ชิงห้องคอมพิวเตอร์): ทุกวันเสาร์-อาทิตย์ 20:00–21:00 น. แย่งชิง 4 พื้นที่สำคัญ:",
        "  1. Sacred Gate Club Room (10,000 THB / สัปดาห์ + ภาษีแมป)",
        "  2. Mystic Peak Club Room (10,000 THB / สัปดาห์ + ภาษีแมป)",
        "  3. Phoenix Club Room (10,000 THB / สัปดาห์ + ภาษีแมป)",
        "  4. Deathmatch Free Market Room (15,000 THB / สัปดาห์ + ภาษีตั้งร้าน 2% เข้าคลังกิลด์)"
      ]
    }
  ],

  rankings: {
    type1: [
      { rank: 1, name: "SacredLegacy", campus: "Sacred Gate", point: "128,450 PT", delta: "+1", dir: "up" },
      { rank: 2, name: "PhoenixReborn", campus: "Phoenix", point: "119,800 PT", delta: "-1", dir: "down" },
      { rank: 3, name: "MysticVanguard", campus: "Mystic Peak", point: "112,300 PT", delta: "+2", dir: "up" },
      { rank: 4, name: "CrimsonTitan", campus: "Sacred Gate", point: "98,400 PT", delta: "+1", dir: "up" },
      { rank: 5, name: "ShadowBrotherhood", campus: "Mystic Peak", point: "94,120 PT", delta: "-1", dir: "down" },
      { rank: 6, name: "OldSchool2004", campus: "Phoenix", point: "89,750 PT", delta: "+1", dir: "up" },
      { rank: 7, name: "TigerCommand", campus: "Sacred Gate", point: "84,900 PT", delta: "+3", dir: "up" },
      { rank: 8, name: "BrawlerSyndicate", campus: "Phoenix", point: "79,300 PT", delta: "-2", dir: "down" },
      { rank: 9, name: "CyberShaman", campus: "Mystic Peak", point: "74,650 PT", delta: "0", dir: "flat" },
      { rank: 10, name: "ExtremeZero", campus: "Phoenix", point: "70,100 PT", delta: "-1", dir: "down" }
    ],
    type2: [
      { rank: 1, name: "KuroBladeTH", campus: "Swordman • Lv.160", point: "58,920 PT", delta: "0", dir: "flat" },
      { rank: 2, name: "FistOfFury99", campus: "Brawler • Lv.160", point: "56,410 PT", delta: "+2", dir: "up" },
      { rank: 3, name: "SniperRin", campus: "Archer • Lv.159", point: "54,880 PT", delta: "-1", dir: "down" },
      { rank: 4, name: "HolyAura", campus: "Shaman • Lv.159", point: "51,200 PT", delta: "+1", dir: "up" },
      { rank: 5, name: "DualTriggerX", campus: "Extreme • Lv.158", point: "50,650 PT", delta: "+1", dir: "up" },
      { rank: 6, name: "MaxionKnight", campus: "Swordman • Lv.158", point: "49,900 PT", delta: "-2", dir: "down" },
      { rank: 7, name: "CrimsonArrow", campus: "Archer • Lv.157", point: "48,740 PT", delta: "+3", dir: "up" },
      { rank: 8, name: "IronKnuckle", campus: "Brawler • Lv.157", point: "47,300 PT", delta: "-2", dir: "down" },
      { rank: 9, name: "SpiritMaster", campus: "Shaman • Lv.156", point: "46,110 PT", delta: "+1", dir: "up" },
      { rank: 10, name: "PhoenixAce", campus: "Swordman • Lv.156", point: "45,500 PT", delta: "-1", dir: "down" }
    ]
  },

  shop: {
    premium: [
      {
        id: "pack-1",
        code: "FOUNDER-01",
        name: "Freshman Pack",
        thName: "เด็กใหม่รายงานตัว",
        price: "$15 (~525 THB)",
        badge: "Starter",
        desc: "สร้อย EXP x2 (7 วัน), บัตร Auto-Hunt (8 ชม.) x5, บัตรรถบัส VIP (15 วัน), ฉายา First Gen Student"
      },
      {
        id: "pack-2",
        code: "FOUNDER-02",
        name: "Senior Delinquent",
        thName: "รุ่นพี่ขาใหญ่",
        price: "$39 (~1,365 THB)",
        badge: "Best Seller",
        desc: "สร้อย EXP x2 (15 วัน), สุนัขฮัสกี้เก็บของถาวร, Auto-Hunt (8 ชม.) x10, กระเป๋า +24 ช่อง, สร้อยคุ้มครอง x3"
      },
      {
        id: "pack-3",
        code: "FOUNDER-03",
        name: "Campus Leader",
        thName: "หัวโจกคุมสถาบัน",
        price: "$89 (~3,115 THB)",
        badge: "Guild War",
        desc: "Campus VIP (30 วัน), สเก็ตบอร์ดถาวร, สุนัขฮัสกี้ถาวร, สร้อยคุ้มครอง x8, บัตรปรับเรท RV x8, ชุดนักเรียนหัวโจก 2004"
      },
      {
        id: "pack-4",
        code: "FOUNDER-04",
        name: "Chairman's Legacy",
        thName: "ตำนานผู้อำนวยการ",
        price: "$199 (~6,965 THB)",
        badge: "Limited 500",
        desc: "มอเตอร์ไซค์ 250cc Founder [เทรดได้], ชุด&ปีก S-Tier [เทรดได้], สร้อยคุ้มครอง x20, บัตรปรับเรท RV x20, ฉายาออร่าทอง"
      }
    ],
    standard: [
      {
        id: "ref-01",
        code: "REF-01",
        name: "Protection Necklace",
        thName: "สร้อยคอคุ้มครอง (กันแตก)",
        price: "350 CP (~120 THB)",
        badge: "Refining",
        desc: "ป้องกันไอเทมแตกสลายหายไปเมื่อตีบวก +7 ถึง +9 ล้มเหลว (ใช้ 1 ชิ้นต่อครั้ง)"
      },
      {
        id: "ref-04",
        code: "REF-04",
        name: "RV Reform Card",
        thName: "บัตรปรับเรทออปชั่น (RV)",
        price: "200 CP (~70 THB)",
        badge: "Reroll",
        desc: "สุ่มค่า Random Value (เรทโจมตี/ป้องกัน/หลบหลีก/HP) บนชุดหรืออาวุธใหม่ 1 ครั้ง"
      },
      {
        id: "cnv-02",
        code: "CNV-02",
        name: "Auto-Hunt Card (8h)",
        thName: "บัตรช่วยเล่น Auto-Hunt",
        price: "280 CP (~98 THB)",
        badge: "QoL",
        desc: "เพิ่มโควตาบอทในเกม 8 ชม. (เปิดได้ 1 จอ/เครื่อง สูงสุด 12 ชม./วัน)"
      },
      {
        id: "pet-01",
        code: "PET-01",
        name: "Husky Loot Pet",
        thName: "สุนัขฮัสกี้เก็บของ",
        price: "850 CP (~295 THB)",
        badge: "Pet",
        desc: "สัตว์เลี้ยงช่วยวิ่งเก็บแร่ เงิน M และไอเทมตามตั้งค่า Loot Filter อัตโนมัติ"
      }
    ]
  },

  news: [
    {
      id: "n1",
      date: "1/02/2027",
      tag: "PRE-SALE",
      title: "Pre-Sale Founder's Packs เปิดจำหน่ายอย่างเป็นทางการ (1 ก.พ. – 16 มี.ค. 2027)",
      summary: "เปิดให้จับจองแพ็กเกจผู้ก่อตั้ง 4 ระดับ พร้อมสิทธิ์ลิมิเต็ด Chairman's Legacy เพียง 500 ชุดทั่ว SEA",
      img: "assets/img/hero-banner.jpg"
    },
    {
      id: "n2",
      date: "15/01/2027",
      tag: "ENGINE",
      title: "Unreal Engine 5.8 + Rust Server: ทดสอบเสถียรภาพ Club Wars 300+ คน ลื่นไหล 60 FPS",
      summary: "อัปเดตเทคโนโลยี F9 War Mode ลดภาระ VRAM ลง 70% พร้อมระบบ Reconnect Grace Period 60 วินาที",
      img: "assets/img/about-banner.jpg"
    },
    {
      id: "n3",
      date: "10/01/2027",
      tag: "FAIR PLAY",
      title: "ประกาศนโยบาย Zero GM Spawn & จำกัด 2 จอต่อ 1 เครื่อง (HWID Lock)",
      summary: "เปิดระบบ Automated Database Integrity Scanner สแกนไอเทม +7 ถึง +9 ทุกชั่วโมง เพื่อความโปร่งใส 100%",
      img: "assets/img/rules-banner.jpg"
    },
    {
      id: "n4",
      date: "05/01/2027",
      tag: "GUILD",
      title: "เปิดรับสมัครกิลด์พาร์ทเนอร์: โครงการ 4-Week War Milestone & Affiliate 7-10%",
      summary: "สนับสนุนกิลด์จริงจังด้วยรางวัลยึดห้องคอมฯ 3 สถาบัน + ตลาดปลอดภาษี รวม 45,000 THB/สัปดาห์",
      img: "assets/img/hero-banner.jpg"
    },
    {
      id: "n5",
      date: "01/01/2027",
      tag: "EVENT",
      title: "Pre-Register Milestone: ลงทะเบียนครบ 50,000 ไอดี แจกชุดนักเรียน 2004 ยกเซิร์ฟ!",
      summary: "ชวนเพื่อนร่วมลงทะเบียนล่วงหน้าเพื่อปลดล็อกของรางวัลเปิดเซิร์ฟเวอร์ OBT กลางเดือนมีนาคม 2027",
      img: "assets/img/hero-banner.jpg"
    },
    {
      id: "n6",
      date: "28/12/2026",
      tag: "WIKI",
      title: "เปิดคลังข้อมูล Ran Classic Wiki ฉบับสมบูรณ์ (101 Maps & 30 Class Builds)",
      summary: "เช็กข้อมูลมอนสเตอร์ ดรอปเรท ตำราสกิล Lv.7–147 และตารางตีบวกได้แล้ววันนี้",
      img: "assets/img/about-banner.jpg"
    }
  ],

  redeemCodes: {
    "RANCLASSIC2027": "Freshman Supply Box x1 + กล่องข้าวเบนโตะ x10 + บัตรวาร์ป x10",
    "MAXIONOBT": "สร้อยคูณ EXP x2 (3 วัน) [ผูกมัด] + บัตร Auto-Hunt (4 ชม.) x2",
    "SGLEGEND": "Guild Support Pack: ยาฟื้นฟูวอร์ x500 + โทรโข่งประกาศ x10"
  },

  milestones: [
    { target: 1000, label: "1,000", title: "Freshman Supply", reward: "ยาฟื้นฟูฉุกเฉิน x300 + บัตรวาร์ป x5", unlocked: true },
    { target: 2000, label: "2,000", title: "Bento Boost", reward: "กล่องข้าวเบนโตะ x10 + โทรโข่ง x10", unlocked: true },
    { target: 5000, label: "5,000", title: "Auto-Hunt Starter", reward: "บัตรช่วยเล่น Auto-Hunt (4 ชม.) x3 ใบ", unlocked: true },
    { target: 10000, label: "10,000", title: "EXP & Husky Trial", reward: "สร้อย EXP x2 (3 วัน) + สุนัขฮัสกี้ (7 วัน)", unlocked: true },
    { target: 30000, label: "30,000", title: "2004 School Uniform", reward: "ชุดนักเรียนยุค 2004 (ถาวร) + ฉายา First Gen", unlocked: false }
  ],

  topup: {
    cpPacks: [
      {
        id: "cp-100",
        code: "100 CP",
        name: "Starter Top-Up",
        thName: "เติมเงินเริ่มต้น 100 CP",
        price: "35 THB ($1.00)",
        badge: "First Top-Up",
        cp: 100,
        desc: "รับทันที 100 CP + ปลดล็อกโปรเติมครั้งแรก (สุนัขฮัสกี้ 7 วัน, ชุดนักเรียน 7 วัน, สร้อย EXP x2 3 วัน)"
      },
      {
        id: "cp-1500",
        code: "1,500 CP",
        name: "Casual Booster",
        thName: "แพ็กเกจสายชิลล์ 1,500 CP",
        price: "500 THB (~$15)",
        badge: "+2 Protect",
        cp: 1500,
        desc: "รับ 1,500 CP + โบนัสสะสมยอด 500 THB: สร้อยคอคุ้มครอง [ผูกมัด] x2 + กล่องข้าวเบนโตะ x10"
      },
      {
        id: "cp-4500",
        code: "4,500 CP",
        name: "Refiner's Vault",
        thName: "แพ็กเกจสายตีบวก 4,500 CP",
        price: "1,500 THB (~$45)",
        badge: "+5 RV / +4 Prot",
        cp: 4500,
        desc: "รับ 4,500 CP + โบนัสสะสมยอด 1,500 THB: บัตรปรับเรท RV [ผูกมัด] x5 + สร้อยคอคุ้มครอง x4"
      },
      {
        id: "cp-10000",
        code: "10,000 CP",
        name: "Warlord Treasury",
        thName: "แพ็กเกจจอมทัพ 10,000 CP",
        price: "3,500 THB (~$100)",
        badge: "Best Value",
        cp: 10000,
        desc: "รับ 10,000 CP + โบนัสสะสมยอด 3,500 THB: น้ำยาขัดเงา (+5%) x5 + ยารีสเตตัส Oblivion A x1"
      }
    ],
    passes: [
      {
        id: "pass-vip",
        code: "VIP-30D",
        name: "Campus VIP Pass",
        thName: "บัตรสิทธิพิเศษรายเดือน (30 วัน)",
        price: "350 THB ($9.90)",
        badge: "Monthly VIP",
        cp: 990,
        desc: "วาร์ปป้ายรถบัสฟรีไม่จำกัด + เพิ่มโควตา Auto-Hunt + EXP/Drop Bonus ตลอด 30 วัน"
      },
      {
        id: "pass-bp",
        code: "BP-S1",
        name: "Campus Battle Pass",
        thName: "แบทเทิลพาส 30 เลเวล (Premium)",
        price: "420 THB ($12.00)",
        badge: "30 Levels",
        cp: 1200,
        desc: "ปลดล็อกรางวัลสายเติมครบ 30 เลเวล: บัตรปรับเรท RV, สร้อยคุ้มครอง และคอสตูม Exclusive (ถาวร)"
      },
      {
        id: "pass-gacha",
        code: "GACHA-11",
        name: "Mystery Box 10+1",
        thName: "กล่องสุ่มกาชาปอง (10 แถม 1)",
        price: "350 THB (1,000 CP)",
        badge: "100-Pity",
        cp: 1000,
        desc: "เปิดครบ 100 กล่องการันตีเลือกรับไอเทมระดับ S-Tier (ชุด/ปีก/มอเตอร์ไซค์ เทรดได้ 100%)"
      },
      {
        id: "pass-war",
        code: "WAR-PACK",
        name: "War Gladiator Pack",
        thName: "กล่องเสบียงวอร์สุดสัปดาห์",
        price: "175 THB (500 CP)",
        badge: "Weekend",
        cp: 500,
        desc: "ยาปั๊มเลือด/มานาเกรดวอร์ x1,000 + กล่องข้าวเบนโตะ x10 + โทรโข่ง x10 (จำกัด 2 แพ็ก/สัปดาห์)"
      }
    ]
  }
};
