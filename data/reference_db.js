// 跨物種急／慢性毒物紅綠燈資料庫（32 項）＋ 症狀反查自檢表資料庫（20 項）
// 供 reference.html 互動速查工具箱使用

window.TOX_DB = [
  // ===== 🔴 急性劇毒（食物、植物、毒氣、禁用藥） =====
  { level: "acute", badge: "🔴 急性劇毒", name: "百合科全株／花粉／花瓶水", species: ["CAT"], speciesLabel: "🐱 貓", detail: "微量花粉沾毛舔入即引發急性無尿型腎衰竭；18 小時內需立刻住院靜脈輸液 48h+。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "木糖醇（Xylitol 無糖口香糖／花生醬／烘焙品）", species: ["DOG"], speciesLabel: "🐶 狗", detail: "15–60 分鐘內引發胰島素暴衝、致命低血糖抽搐與急性肝壞死。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "葡萄／葡萄乾／葡萄汁", species: ["DOG", "CAT"], speciesLabel: "🐶 狗、🐱 貓", detail: "酒石酸具腎毒性且無安全劑量，微量即可能引發犬急性腎衰竭。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "巧克力／烘焙可可粉／咖啡因／茶鹼", species: ["DOG", "CAT", "RAB", "HAM", "BRD"], speciesLabel: "🐶 狗、🐱 貓、🐰 兔、🐹 鼠、🦜 鳥", detail: "可可鹼引發劇烈嘔吐、心律不整、高燒抽搐；黑巧與無糖可可粉毒性最高。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "洋蔥／大蒜／韭菜／青蔥（生熟湯汁與粉皆毒）", species: ["DOG", "CAT", "RAB", "HAM", "BRD"], speciesLabel: "🐶 狗、🐱 貓、🐰 兔、🐹 鼠、🦜 鳥", detail: "含硫化物破壞紅血球，1–5 天內引發溶血性貧血（牙齦蒼白、紅茶尿、喘）。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "普拿疼（Acetaminophen）", species: ["CAT", "DOG"], speciesLabel: "🐱 貓、🐶 狗", detail: "貓缺乏肝臟 UGT 代謝酶，僅半顆即可引發變性血紅素血症（牙齦發紫／咖啡色）與急性肝壞死。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "人用止痛消炎藥（Ibuprofen / Naproxen / 阿斯匹靈）", species: ["DOG", "CAT", "RAB", "HAM"], speciesLabel: "🐶 狗、🐱 貓、🐰 兔、🐹 鼠", detail: "易造成嚴重出血性胃潰瘍穿孔與急性腎衰竭，嚴禁自行減量餵寵物。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "狗用除蟲菊酯防蚤滴劑（Permethrin）", species: ["CAT"], speciesLabel: "🐱 貓", detail: "對貓具劇烈神經毒性，引發全身震顫、高燒抽搐；多寵家庭點藥後務必隔離防舔。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "鐵氟龍（PTFE）不沾鍋／氣炸鍋過熱煙霧", species: ["BRD"], speciesLabel: "🦜 寵物鳥", detail: "高溫塗層釋放聚四氟乙烯煙霧，鳥類吸入數分鐘內即可能急性肺水腫猝死！" },
  { level: "acute", badge: "🔴 急性劇毒", name: "酪梨（Avocado 含 Persin）", species: ["BRD", "RAB", "HAM", "TRT"], speciesLabel: "🦜 鳥、🐰 兔、🐹 鼠、🐢 龜", detail: "鳥類與小哺乳類攝入具強烈心肌毒性與呼吸困難風險，應全面避免。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "盤尼西林類／林可黴素／克林黴素等特定口服抗生素", species: ["RAB", "HAM"], speciesLabel: "🐰 兔子、🐹 倉鼠", detail: "會瞬間殺光盲腸好菌引發致命梭菌腸毒血症！兔鼠就醫務必找特寵專科。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "犬貓驅蟲藥 Ivermectin（伊維菌素）", species: ["TRT"], speciesLabel: "🐢 烏龜", detail: "對龜鱉類具極高致命神經毒性（昏迷、癱瘓死亡），絕不可把犬貓驅蟲藥給烏龜用！" },
  { level: "acute", badge: "🔴 急性劇毒", name: "含銅魚藥（硫酸銅等）", species: ["FSH"], speciesLabel: "🐠 觀賞魚（無鱗魚／蝦螺）", detail: "對米蝦、觀賞螺與無鱗魚（異型／鼠魚）具劇烈致命毒性，下藥前務必確認混養清單。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "防凍液（乙二醇）", species: ["DOG", "CAT"], speciesLabel: "🐶 狗、🐱 貓", detail: "帶甜味易被誤舔，數小時內引發草酸鈣結晶堵塞腎小管致死。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "蘇鐵（鐵樹種子與全株）", species: ["DOG", "CAT"], speciesLabel: "🐶 狗、🐱 貓", detail: "種子含劇毒 Cycasin，誤食 1–2 顆即可引發嚴重吐血、凝血障礙與急性肝衰竭。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "發芽馬鈴薯／生豆類／苦杏仁／蘋果櫻桃籽", species: ["DOG", "CAT", "RAB", "HAM", "BRD"], speciesLabel: "🐶 狗、🐱 貓、🐰 兔、🐹 鼠、🦜 鳥", detail: "含龍葵鹼或氰苷類毒素，引發神經症狀、呼吸抑制與劇烈腸胃炎。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "夏威夷豆（澳洲堅果）", species: ["DOG"], speciesLabel: "🐶 狗", detail: "12 小時內引發後肢無力癱軟、發燒、嘔吐與肌肉顫抖。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "生麵團（含活酵母）", species: ["DOG", "CAT"], speciesLabel: "🐶 狗、🐱 貓", detail: "在胃中持續發酵膨脹導致胃扭轉，並產生乙醇引發酒精中毒低血糖。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "殺蟲劑噴霧／液體電蚊香／未除氯自來水", species: ["FSH", "TRT", "GCK", "BRD", "HAM"], speciesLabel: "🐠 魚、🐢 龜、🦎 守宮、🦜 鳥、🐹 鼠", detail: "噴灑時打氣幫浦會直接將毒氣打入水中毒死整缸魚；餘氯會直接灼傷魚鰓。" },

  // ===== 🟠 慢性中毒／長期累積傷害 =====
  { level: "chronic", badge: "🟠 慢性中毒", name: "室內精油／水氧機擴香／香氛蠟燭／含酚消毒水", species: ["CAT", "BRD", "HAM", "RAB"], speciesLabel: "🐱 貓、🦜 鳥、🐹 鼠、🐰 兔", detail: "霧化微粒沉降毛髮經理毛攝入，貓缺乏肝代謝酶導致慢性肝腎與呼吸道損傷。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "二手菸／三手菸殘留", species: ["CAT", "DOG", "BRD"], speciesLabel: "🐱 貓、🐶 狗、🦜 鳥", detail: "三手菸附著毛髮經理毛吞入，大幅提高貓口腔鱗狀上皮癌、淋巴癌與犬鼻腔腫瘤風險。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "成兔長期高鈣苜蓿草飲食", species: ["RAB"], speciesLabel: "🐰 兔子（成兔）", detail: "兔子鈣質主要經腎臟排泄，長期過量導致尿鈣泥沙沉澱、膀胱與腎結石。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "缺 UVB / 鈣磷比失衡 / 過量維生素 A & D3", species: ["TRT", "GCK"], speciesLabel: "🐢 烏龜、🦎 守宮", detail: "缺光缺鈣致慢性代謝性骨病（MBD）軟殼變形；過量補維生素 A/D 亦致軟組織鈣化與腎傷。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "長期低濃度氨（NH₃）與亞硝酸鹽（NO₂⁻）", species: ["FSH"], speciesLabel: "🐠 觀賞魚", detail: "未完全養水或過度餵食造成慢性鰓傷、免疫崩盤，白點爛鰭反覆發作。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "純瓜子／高油堅果單一主食", species: ["BRD", "HAM"], speciesLabel: "🦜 寵物鳥、🐹 倉鼠", detail: "高脂肪缺維生素 A，長期引發鳥類慢性脂肪肝（嘴喙過長、黃綠尿酸）與倉鼠肥胖。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "生鏽鍍鋅鐵籠／劣質油漆五金（鋅／鉛重金屬）", species: ["BRD"], speciesLabel: "🦜 寵物鳥", detail: "啃咬攝入造成慢性重金屬中毒（綠水便、無力、抽搐、拔羽），建議改用 304 不鏽鋼。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "長期高鈉／高磷／高油人類剩菜", species: ["DOG", "CAT", "TRT"], speciesLabel: "🐶 狗、🐱 貓、🐢 烏龜", detail: "加速心腎衰退、誘發犬急性胰臟炎與陸龜高蛋白隆背痛風結石。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "松木（Pine）／雪松（Cedar）芳香木屑", species: ["HAM", "RAB", "GCK"], speciesLabel: "🐹 倉鼠、🐰 兔、🦎 守宮", detail: "含揮發性芳香酚類，長期吸入刺激氣管並慢性損傷肝臟代謝酵素。" },

  // ===== 🟡 結構／消化／觀葉植物禁忌 =====
  { level: "caution", badge: "🟡 植物刺激", name: "常見觀葉植物（黃金葛、萬年青、龜背芋、姑婆芋）", species: ["CAT", "DOG", "RAB"], speciesLabel: "🐱 貓、🐶 狗、🐰 兔", detail: "含不溶性草酸鈣針晶，啃咬引發口腔劇烈刺痛流口水、腫脹與嘔吐。" },
  { level: "caution", badge: "🟡 結構危險", name: "保暖棉花／煮熟碎禽骨／細線毛線", species: ["HAM", "DOG", "CAT"], speciesLabel: "🐹 倉鼠、🐶 狗、🐱 貓", detail: "棉花易纏斷倉鼠腳趾與塞死頰囊；碎骨刺穿腸道；毛線造成貓線性異物割腸。" },
  { level: "caution", badge: "🟡 阻塞風險", name: "細鈣沙／核桃殼／小碎石底材", species: ["GCK", "TRT"], speciesLabel: "🦎 守宮、🐢 烏龜", detail: "捕食舔食時易誤吞造成致命消化道阻塞，新手改用廚房紙巾或大塊平坦底材。" },
  { level: "caution", badge: "🟡 消化禁忌", name: "高澱粉高糖人食（麵包、餅乾）與乳製品", species: ["RAB", "DOG", "CAT", "HAM"], speciesLabel: "🐰 兔、🐶 狗、🐱 貓、🐹 鼠", detail: "兔吃澱粉破壞盲腸菌叢誘發脹氣停滯；多數成年犬貓乳糖不耐易腹瀉。" }
];

window.SYMPTOM_CHECKER_DB = [
  // ===== 呼吸異常 =====
  {
    id: "SYM-01",
    group: "breath",
    groupLabel: "🫁 呼吸異常",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["CAT"],
    speciesLabel: "🐱 貓",
    symptom: "未劇烈運動卻「張口喘氣」、腹部劇烈起伏、鼻翼翕動",
    ddx: "肥厚性心肌病（HCM）肺水腫、胸水（乳糜胸／FIP）、嚴重貓氣喘",
    action: "絕對不要強行保定或灌水！放進穩固外出籠減少驚嚇，火速送 24 小時急診進氧氣箱。",
    link: { label: "→ 看 HCM 急症與臨床參考", url: "health.html#CAT/CAT-H02?tab=clinical" }
  },
  {
    id: "SYM-02",
    group: "breath",
    groupLabel: "🫁 呼吸異常",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["DOG"],
    speciesLabel: "🐶 狗",
    symptom: "熟睡呼吸次數 SRR > 30 次/分、夜間乾咳、喘到無法躺下（端坐呼吸）或牙齦發紫",
    ddx: "二尖瓣退化（MMVD）充血性心衰肺水腫、嚴重氣管塌陷",
    action: "按時服藥絕勿停藥；若無法躺下或牙齦發紫立刻衝急診氧氣箱與利尿處置。",
    link: { label: "→ 看犬心臟病 ACVIM 專卡", url: "health.html#DOG/DOG-H02?tab=clinical" }
  },
  {
    id: "SYM-03",
    group: "breath",
    groupLabel: "🫁 呼吸異常",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["BRD"],
    speciesLabel: "🦜 寵物鳥",
    symptom: "尾羽隨每次呼吸明顯上下擺動（Tail Bobbing）、張嘴喘氣或呼吸咔噠哨音",
    ddx: "細菌／黴菌呼吸道感染、氣囊蟎、鐵氟龍毒氣急性肺水腫、卡蛋壓迫",
    action: "立刻移離毒氣源、保溫至 28–30°C 並火速送鳥科專科急診。",
    link: { label: "→ 看鳥科急症與臨床參考", url: "health.html#BRD/BRD-H01?tab=clinical" }
  },
  {
    id: "SYM-04",
    group: "breath",
    groupLabel: "🫁 呼吸異常",
    urgency: "red",
    urgencyLabel: "🔴 當日急診",
    species: ["TRT"],
    speciesLabel: "🐢 烏龜",
    symptom: "水中身體歪一邊側浮、伸長脖子張嘴喘氣、鼻孔冒泡或發出咻咻聲",
    ddx: "細菌性／病毒性肺炎、下呼吸道感染",
    action: "立刻移出深水防溺水！恆溫 28–30°C 微濕乾養並儘速送爬蟲獸醫拍三視角 X 光。",
    link: { label: "→ 看烏龜肺炎專卡", url: "health.html#TRT/TRT-H01?tab=clinical" }
  },
  {
    id: "SYM-05",
    group: "breath",
    groupLabel: "🫁 呼吸異常",
    urgency: "red",
    urgencyLabel: "🔴 立刻急救",
    species: ["FSH"],
    speciesLabel: "🐠 觀賞魚",
    symptom: "整缸魚集體貼在水面急促吞氣喘氣、魚鰓發紅或暗紫",
    ddx: "急性氨（NH₃）／亞硝酸鹽（NO₂⁻）中毒、水中缺氧、餘氯中毒",
    action: "立刻停餵 48h、換 30–50% 除氯對溫水、開最大打氣並測氨／亞硝酸鹽試劑！",
    link: { label: "→ 看水質中毒急救路徑", url: "health.html#FSH/FSH-H01?tab=arrows" }
  },
  {
    id: "SYM-06",
    group: "breath",
    groupLabel: "🫁 呼吸異常",
    urgency: "orange",
    urgencyLabel: "🟠 當日就醫",
    species: ["HAM"],
    speciesLabel: "🐹 倉鼠",
    symptom: "呼吸發出細微咔噠聲（Clicking）、頻繁打噴嚏流鼻水、眼屎黏眼",
    ddx: "細菌性肺炎、上呼吸道感染、松木／香氛刺激性氣管炎",
    action: "立刻保溫（24–26°C）、換掉芳香木屑為無塵紙棉並當日送特寵醫院。",
    link: { label: "→ 看倉鼠呼皮專卡", url: "health.html#HAM/HAM-H03?tab=clinical" }
  },

  // ===== 消化與拒食 =====
  {
    id: "SYM-07",
    group: "gi",
    groupLabel: "🤢 消化拒食",
    urgency: "red",
    urgencyLabel: "🔴 黃金 12h 急診",
    species: ["RAB"],
    speciesLabel: "🐰 兔子",
    symptom: "拒食最愛零食與牧草、便便變小變少或停便超過 8–12 小時、獨處大聲喀喀磨牙",
    ddx: "腸胃道停滯（GI Stasis）、急性胃出口阻塞（Bloat）、臼齒牙刺劇痛",
    action: "未經特寵 X 光排除阻塞前禁止硬灌草粉！耳朵冰冷先保溫，立刻送兔科醫院。",
    link: { label: "→ 看腸胃停滯黃金軸", url: "health.html#RAB/RAB-H01?tab=timeline" }
  },
  {
    id: "SYM-08",
    group: "gi",
    groupLabel: "🤢 消化拒食",
    urgency: "red",
    urgencyLabel: "🔴 當日急診",
    species: ["DOG"],
    speciesLabel: "🐶 狗",
    symptom: "反覆吐黃水白沫、拒食發燒、做出「祈禱姿勢」（前腳趴低屁股翹高）",
    ddx: "急性胰臟炎、腸胃異物阻塞、急性出血性腸胃炎、毒物誤食",
    action: "禁餵高油食物與人用胃藥，記下最後飲食與嘔吐照片立刻送醫做 cPLI 與 X 光。",
    link: { label: "→ 看犬胰臟炎臨床參考", url: "health.html#DOG/DOG-H01?tab=clinical" }
  },
  {
    id: "SYM-09",
    group: "gi",
    groupLabel: "🤢 消化拒食",
    urgency: "orange",
    urgencyLabel: "🟠 儘速就醫",
    species: ["CAT"],
    speciesLabel: "🐱 貓",
    symptom: "想吃飯卻衝到碗邊咬一口慘叫逃開、流臭口水帶血絲、前爪抓嘴",
    ddx: "貓慢性牙齦口炎（FCGS）、貓齒吸收病變（FORL）、口腔腫瘤或異物",
    action: "切勿餓貓（24–48h 拒食恐致脂肪肝）！改試溫熱軟泥並預約齒科 X 光評估。",
    link: { label: "→ 看貓口炎與牙吸收卡", url: "health.html#CAT/CAT-H04?tab=clinical" }
  },
  {
    id: "SYM-10",
    group: "gi",
    groupLabel: "🤢 消化拒食",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["HAM"],
    speciesLabel: "🐹 倉鼠",
    symptom: "屁股與尾巴大片濕黏惡臭、水狀黃褐稀便、拱背炸毛、雙眼緊閉",
    ddx: "濕尾症（增生性迴腸炎）、細菌性腸炎、鞭毛蟲感染、雌鼠子宮蓄膿",
    action: "24–48h 內恐脫水休克致命！立刻保溫 25–27°C、收新鮮稀便送特寵，嚴禁餵人藥。",
    link: { label: "→ 看濕尾症急診分級尺", url: "health.html#HAM/HAM-H01?tab=scale" }
  },
  {
    id: "SYM-11",
    group: "gi",
    groupLabel: "🤢 消化拒食",
    urgency: "orange",
    urgencyLabel: "🟠 儘速送爬醫",
    species: ["GCK"],
    speciesLabel: "🦎 守宮",
    symptom: "尾巴急速萎縮變細像火柴棒（棍子尾）、吐出未消化蟲體、惡臭水便",
    ddx: "隱孢子蟲（高度傳染！）、嚴重腸道寄生蟲、誤食底材腸阻塞",
    action: "立刻嚴格隔離（器皿不混用！一般酒精漂白水殺不死卵囊），帶新鮮糞便做 PCR。",
    link: { label: "→ 看守宮棍子尾專卡", url: "health.html#GCK/GCK-H01?tab=clinical" }
  },

  // ===== 排泄與泌尿生殖 =====
  {
    id: "SYM-12",
    group: "urinary",
    groupLabel: "🚽 泌尿生殖",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["CAT"],
    speciesLabel: "🐱 貓",
    symptom: "公貓頻繁進出砂盆用力蹲很久卻完全無尿塊、哀嚎舔生殖器",
    ddx: "尿道阻塞（24–48h 高血鉀猝死！）、自發性膀胱炎（FIC）",
    action: "絕勿當成便秘拖延，絕勿用力擠壓肚子！立刻送 24 小時醫院測血鉀與導尿。",
    link: { label: "→ 看貓尿閉急診分級尺", url: "health.html#CAT/CAT-H02?tab=scale" }
  },
  {
    id: "SYM-13",
    group: "urinary",
    groupLabel: "🚽 泌尿生殖",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["DOG"],
    speciesLabel: "🐶 狗",
    symptom: "未絕育母犬發情後 1–2 個月突然狂喝水、多尿、嘔吐發燒精神差（即使沒流膿！）",
    ddx: "閉鎖型／開放型子宮蓄膿（致命外科急症！）、腎盂腎炎",
    action: "無分泌物的閉鎖型最容易子宮破裂！立刻送醫掃腹腔超音波評估急診手術。",
    link: { label: "→ 看犬子宮蓄膿專卡", url: "health.html#DOG/DOG-H04?tab=clinical" }
  },
  {
    id: "SYM-14",
    group: "urinary",
    groupLabel: "🚽 泌尿生殖",
    urgency: "yellow",
    urgencyLabel: "🟡 48h 門診",
    species: ["CAT"],
    speciesLabel: "🐱 貓",
    symptom: "原本不愛喝水的老貓突然狂喝水、貓砂尿塊明顯變大變多、體重緩降",
    ddx: "慢性腎臟病（CKD）、甲狀腺機能亢進、糖尿病",
    action: "記錄每日飲水量與體重，預約門診做血檢生化＋SDMA＋TT4＋尿比重 USG。",
    link: { label: "→ 看貓慢性腎病 IRIS 專卡", url: "health.html#CAT/CAT-H01?tab=clinical" }
  },
  {
    id: "SYM-15",
    group: "urinary",
    groupLabel: "🚽 泌尿生殖",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["BRD"],
    speciesLabel: "🦜 寵物鳥",
    symptom: "母鳥蹲籠底膨毛、尾部劇烈上下抽動、腹部鼓硬、排便變超大坨或排不出",
    ddx: "雌鳥卡蛋（Egg Binding／卵滯留）",
    action: "絕對不可用力擠壓腹部（恐蛋破大出血）！立刻保溫 28–30°C 加濕送鳥科急診。",
    link: { label: "→ 看鳥類卡蛋臨床參考", url: "health.html#BRD/BRD-H01?tab=clinical" }
  },
  {
    id: "SYM-16",
    group: "urinary",
    groupLabel: "🚽 泌尿生殖",
    urgency: "orange",
    urgencyLabel: "🟠 儘速就醫",
    species: ["RAB"],
    speciesLabel: "🐰 兔子",
    symptom: "尿液出現鮮紅血絲／血塊、或乾掉後留厚厚牙膏狀白色泥沙、排尿弓背哀鳴",
    ddx: "未絕育母兔子宮腺癌（4–5 歲以上高發！）、膀胱尿鈣結石、植物色素尿（需驗尿排除）",
    action: "拍下尿液照片並送特寵驗尿、照 X 光查結石與超音波查子宮。",
    link: { label: "→ 看兔結石與子宮癌卡", url: "health.html#RAB/RAB-H04?tab=clinical" }
  },

  // ===== 神經、行動與外觀 =====
  {
    id: "SYM-17",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 48h 神經急診",
    species: ["DOG"],
    speciesLabel: "🐶 狗",
    symptom: "弓背發抖抱起慘叫、後腳走路搖晃交叉、腳背翻折拖地或突然癱瘓",
    ddx: "椎間盤突出（IVDD）、纖維軟骨栓塞（FCE）、脊椎外傷",
    action: "立刻嚴格籠休禁止走跳、水平托抱維持脊椎一直線，火速就醫評估神經分級與 MRI。",
    link: { label: "→ 看 IVDD 5 級分級尺", url: "health.html#DOG/DOG-H03?tab=scale" }
  },
  {
    id: "SYM-18",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 當日急診",
    species: ["RAB", "HAM"],
    speciesLabel: "🐰 兔子、🐹 倉鼠",
    symptom: "頭突然歪向一邊、眼球快速震顫、原地不停朝同方向轉圈或向後翻滾（觀星症）",
    ddx: "腦胞子蟲（兔）、中耳／內耳細菌感染、中風或基因神經異常",
    action: "立刻鋪厚軟墊移除硬物防翻滾撞傷，錄下影片當日送特寵專科檢查！",
    link: { label: "→ 看兔斜頸症臨床參考", url: "health.html#RAB/RAB-H02?tab=clinical" }
  },
  {
    id: "SYM-19",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["GCK", "HAM"],
    speciesLabel: "🦎 守宮、🐹 倉鼠",
    symptom: "屁股肛門（守宮脫肛）或嘴角（倉鼠頰囊脫出）掛出粉紅／暗紅肉球縮不回去",
    ddx: "泄殖腔／半陰莖脫出、倉鼠頰囊外翻脫出",
    action: "絕勿乾擦或硬塞！立刻滴無菌生理食鹽水保持濕潤，鋪濕白紙巾火速送特寵急診。",
    link: { label: "→ 看守宮脫肛急診卡", url: "health.html#GCK/GCK-H03?tab=clinical" }
  },
  {
    id: "SYM-20",
    group: "skin",
    groupLabel: "👁 皮膚眼口",
    urgency: "orange",
    urgencyLabel: "🟠 儘速處置",
    species: ["FSH"],
    speciesLabel: "🐠 觀賞魚",
    symptom: "魚身像灑白鹽粒＋頻繁磨缸擦底、或腹部腫大鱗片像松果炸開（立鱗）",
    ddx: "白點病／絲絨病體外寄生蟲、細菌性腎衰腹水立鱗病",
    action: "先測水質氨與亞硝酸鹽，隔離病魚於檢疫缸對症處置；蝦螺與無鱗魚嚴禁含銅藥！",
    link: { label: "→ 看觀賞魚疾病臨床參考", url: "health.html#FSH/FSH-H01?tab=clinical" }
  }
];


// Phase 3+ Exotic Species Toxicology (+8 -> 40 items) & Symptom Checker (+4 -> 24 items)
window.TOX_DB.push(
  { level: "acute", badge: "🔴 急性劇毒", name: "盤尼西林類／林可黴素／克林黴素等口服抗生素（天竺鼠致命）", species: ["GNP"], speciesLabel: "🦫 天竺鼠", detail: "瞬間殺光盲腸革蘭氏陽性好菌引發致命梭菌腸毒血症，看病務必找特寵專科。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "犬貓除蚤滴劑（除蟲菊酯／芬普尼）與茶樹精油洗劑", species: ["HDG", "SGL", "GNP"], speciesLabel: "🦔 刺蝟、🐿️ 蜜袋鼯、🦫 天竺鼠", detail: "體型微小且刺蝟會塗沫舔食，微量化學毒物即可引發劇烈神經抽搐死亡。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "洗碗精／肥皂殘留、酒精噴霧與未除氯自來水（兩棲經皮劇毒）", species: ["FRG"], speciesLabel: "🐸 角蛙", detail: "兩棲皮膚無角質屏障直接吸收水中化學毒物，數小時內可致抽搐、水腫與紅腿敗血死亡。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "葡萄／葡萄乾／洋蔥／巧克力／酪梨（蜜袋鼯與刺蝟劇毒）", species: ["SGL", "HDG", "GNP"], speciesLabel: "🐿️ 蜜袋鼯、🦔 刺蝟、🦫 天竺鼠", detail: "引發急性腎損傷、溶血貧血、心律不整與神經抽搐，永久嚴禁餵食。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "純水果＋大量麵包蟲／高磷低鈣飲食（蜜袋鼯 MBD）", species: ["SGL"], speciesLabel: "🐿️ 蜜袋鼯", detail: "磷遠高於鈣導致身體狂抽骨鈣，數月內爆發低血鈣後肢癱瘓與病理性骨折！" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "長期欠缺新鮮維生素 C 來源（或僅滴在水瓶中）", species: ["GNP"], speciesLabel: "🦫 天竺鼠", detail: "水瓶維 C 照光極快氧化失效，缺乏 2 週即可爆發致命壞血病（關節腫痛、後肢拖行）。" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "過量麵包蟲／大麥蟲／高脂乳鼠（肥胖脂肪肝與眼霧）", species: ["HDG", "FRG"], speciesLabel: "🦔 刺蝟、🐸 角蛙", detail: "導致刺蝟胖到捲不起球爆發脂肪肝；角蛙則引發角膜脂質沉積（眼霧失明）與腎衰。" },
  { level: "caution", badge: "🟡 結構危險", name: "舊毛巾抽絲線頭／人類長髮／倉鼠跑輪（天竺鼠禁）", species: ["SGL", "HDG", "GNP"], speciesLabel: "🐿️ 蜜袋鼯、🦔 刺蝟、🦫 天竺鼠", detail: "細線與長髮極易勒斷蜜袋鼯與刺蝟腳趾；跑輪會直接折斷天竺鼠僵直脊椎！" }
);

window.SYMPTOM_CHECKER_DB.push(
  {
    id: "SYM-21",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 當日急診",
    species: ["GNP"],
    speciesLabel: "🦫 天竺鼠",
    symptom: "後腳關節腫痛、後肢拖行不願走動、毛粗不吹口哨且拒食停便",
    ddx: "維生素 C 缺乏症（壞血病）、腸胃停滯（GI Stasis）、脊椎外傷",
    action: "當日送特寵醫院接受高劑量維 C、止痛與 X 光檢查；日後改每天直接吃甜椒或維 C 錠。",
    link: { label: "→ 看缺維 C 進展光譜尺", url: "health.html#GNP/GNP-H01?tab=scale" }
  },
  {
    id: "SYM-22",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["SGL"],
    speciesLabel: "🐿️ 蜜袋鼯",
    symptom: "爬籠頻頻滑落、雙側後肢無力拖行癱瘓、抓不住布料或低血鈣抽搐",
    ddx: "低血鈣代謝性骨病（MBD / NSHP，高磷低鈣飲食所致）、脊椎外傷骨折",
    action: "立刻移出高籠改放低矮軟箱防骨折！火速送特寵照 X 光、補鈣止痛並全面轉換科學食譜。",
    link: { label: "→ 看蜜袋鼯 MBD 臨床參考", url: "health.html#SGL/SGL-H01?tab=clinical" }
  },
  {
    id: "SYM-23",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 立刻回溫急診",
    species: ["HDG"],
    speciesLabel: "🦔 刺蝟",
    symptom: "肚子冰冷縮球叫不醒、走路劇烈搖晃像喝醉或後肢漸進無力翻倒",
    ddx: "低溫休克（冬眠試圖，< 22°C 致命！）、中耳炎、腳趾纏毛痛、WHS 搖晃症",
    action: "先摸肚子量室溫！若冰冷立刻貼身緩慢回溫 30–60 分鐘（勿用吹風機），並送特寵排查！",
    link: { label: "→ 看刺蝟溫度紅綠燈與 WHS", url: "health.html#HDG/HDG-H01?tab=scale" }
  },
  {
    id: "SYM-24",
    group: "skin",
    groupLabel: "👁 皮膚眼口",
    urgency: "red",
    urgencyLabel: "🔴 立刻急診",
    species: ["FRG"],
    speciesLabel: "🐸 角蛙",
    symptom: "箱底見大腿內側／腹部鮮紅出血斑點，或全身透明水球狀腫脹排尿不消",
    ddx: "紅腿病（細菌性敗血症）、全身水腫腎衰、未除氯／洗劑水質經皮中毒",
    action: "戴濕無粉手套立刻換潔淨除氯淺水，絕勿戳破水腫！火速送兩棲爬蟲專科獸醫。",
    link: { label: "→ 看角蛙五大急症速判表", url: "health.html#FRG/FRG-H01?tab=matrix" }
  }
);


// Phase 4 Exotic Species Toxicology (+4 -> 44 items) & Symptom Checker (+2 -> 26 items)
window.TOX_DB.push(
  { level: "acute", badge: "🔴 急性劇毒", name: "橡膠／海綿／泡棉／矽膠物品（雪貂致命吞食阻塞）", species: ["FRT"], speciesLabel: "🦡 雪貂", detail: "雪貂極愛啃吞軟膠類異物，卡住腸道 24–48h 內即可引發腸壞死穿孔急症！" },
  { level: "acute", badge: "🔴 急性劇毒", name: "普拿疼／木糖醇／葡萄乾／含糖水果（雪貂劇毒與低血糖誘因）", species: ["FRT"], speciesLabel: "🦡 雪貂", detail: "普拿疼與葡萄乾具劇烈肝腎毒；高糖與澱粉會誘發中老年頭號殺手胰島素瘤。" },
  { level: "acute", badge: "🔴 急性劇毒", name: "盤尼西林類口服抗生素與水洗洗澡（龍貓禁忌）", species: ["CHN"], speciesLabel: "🐭 龍貓", detail: "錯誤口服抗生素會殺光盲腸好菌致腸毒血症；水洗會讓極密皮毛失溫發霉！" },
  { level: "chronic", badge: "🟠 慢性中毒", name: "新鮮蔬果／葡萄乾／堅果／高糖果乾（龍貓脹氣脂肪肝）", species: ["CHN"], speciesLabel: "🐭 龍貓", detail: "高糖高油高水食物極易在龍貓消化道發酵引發致命急性胃脹氣（Bloat）與脂肪肝。" }
);

window.SYMPTOM_CHECKER_DB.push(
  {
    id: "SYM-25",
    group: "neuro",
    groupLabel: "🧠 神經行動",
    urgency: "red",
    urgencyLabel: "🔴 立刻急救",
    species: ["FRT"],
    speciesLabel: "🦡 雪貂",
    symptom: "眼神發呆凝視虛空、雙爪猛抓嘴巴狂流口水、後肢無力搖晃甚至抽搐昏迷",
    ddx: "胰島素瘤急性低血糖（3–4 歲以上極高發）、橡膠異物卡喉／腸阻塞",
    action: "若昏迷抽搐先將極微量蜂蜜輕抹牙齦內側（勿硬灌），回神餵少量高蛋白肉泥並火速送特寵！",
    link: { label: "→ 看雪貂低血糖臨床參考", url: "health.html#FRT/FRT-H01?tab=clinical" }
  },
  {
    id: "SYM-26",
    group: "breath",
    groupLabel: "🫁 呼吸熱急症",
    urgency: "red",
    urgencyLabel: "🔴 立刻降溫急診",
    species: ["CHN"],
    speciesLabel: "🐭 龍貓",
    symptom: "雙耳血管爆紅發燙、攤平喘氣流口水，或腹部硬脹如鼓、磨牙停便",
    ddx: "急性熱衰竭中暑（> 27°C 致命！）、急性胃脹氣（Bloat）",
    action: "中暑絕不可碰水！立刻開 18–20°C 強冷氣＋包布冰磚降溫並火速送特寵；脹氣未照 X 光勿硬灌草粉。",
    link: { label: "→ 看龍貓中暑與脹氣專卡", url: "health.html#CHN/CHN-H01?tab=clinical" }
  }
);
