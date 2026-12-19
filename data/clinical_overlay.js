// 【外掛層 2】臨床參考與醫病溝通分頁資料（依 card.id 動態掛載「🩺 臨床參考 / 醫病溝通」Tab）
window.PET_CLINICAL = {
  "CAT-B02": {
    title: "貓咪急性疼痛評估與醫病溝通指引（FGS）",
    staging: "Feline Grimace Scale (FGS) 0–10 分制；總分 ≥ 4 分為臨床建議止痛介入閾值",
    homeMetrics: "安靜時正面平視 10 秒臉部照片／影片、每分鐘睡眠呼吸次數（正常 < 30 次/分）、近 48h 進食比例與排尿次數",
    ddx: ["退化性關節炎 (DJD)", "下泌尿道阻塞／膀胱炎 (FLUTD)", "急性胰臟炎", "口炎／牙吸收疼痛", "外傷或胸腹腔積液"],
    workup: [
      { test: "完整理學檢查＋口腔／關節觸診", purpose: "定位疼痛來源（口腔、腹部、膀胱或脊椎關節）" },
      { test: "基礎血檢（CBC／生化）＋ fPLI", purpose: "排除發炎感染、內臟衰竭或貓胰臟炎" },
      { test: "胸腹腔 X 光／超音波", purpose: "確認是否有泌尿結石、異物、胸水或關節退化病變" }
    ],
    treatments: [
      { phase: "急性期醫療處置", detail: "依病因給予獸醫處方之貓用止痛藥（如鴉片類、貓專用 NSAIDs 或單株抗體）並處理原發病因。" },
      { phase: "慢性疼痛管理", detail: "關節炎高齡貓可與獸醫討論體重控制、環境無障礙、營養補充與長效止痛針劑等多元方案。" }
    ],
    vetDiscussion: [
      "這段在家拍的影片，依 FGS 與理學檢查判斷疼痛主要來自哪個部位？",
      "在確認病因前，今天是否能先安全給予止痛或緩解不適的處置？",
      "若開立止痛藥回家，需要觀察哪些副作用（如嘔吐、黑便、嗜睡）？"
    ],
    contraindications: [
      "嚴禁自行餵食任何人類止痛藥（普拿疼、布洛芬、阿斯匹靈對貓均具高度腎毒性或致命肝毒）",
      "嚴禁將狗狗的止痛藥減量給貓吃"
    ],
    references: ["Feline Grimace Scale (Université de Montréal)", "WSAVA Global Pain Council Guidelines", "AAFP Feline Senior Care Guidelines"]
  },

  "DOG-H02": {
    title: "犬二尖瓣退化性心臟病（MMVD）臨床參考與醫病溝通",
    staging: "ACVIM Consensus Staging: Stage A（高風險品種）→ B1（心雜音無擴大）→ B2（左心擴大）→ C（充血性心衰）→ D（難治性心衰）",
    homeMetrics: "熟睡呼吸次數 SRR（每日或隔日記錄，基準 < 30 次/分）、咳嗽時間點與影片、運動耐力、體重與食慾變化",
    ddx: ["二尖瓣退化 (MMVD)", "氣管塌陷（常見鵝叫咳，小型老犬常與心臟病並存）", "慢性支氣管炎", "心絲蟲症", "擴張型心肌病 (DCM)"],
    workup: [
      { test: "心臟超音波（Echocardiography）", purpose: "確診瓣膜逆流程度、量測左心房/主動脈比值（LA:Ao）決定 ACVIM 分期" },
      { test: "胸腔 X 光（VHS / VLAS）", purpose: "評估心臟輪廓大小、支氣管壓迫與是否出現肺水腫浸潤" },
      { test: "血檢腎指數與電解質（BUN/CREA/K+）", purpose: "使用利尿劑與血管張力素抑制劑前後必查，監測腎灌流與低血鉀" },
      { test: "血壓量測與心絲蟲快篩", purpose: "排除高血壓與心絲蟲併發症" }
    ],
    treatments: [
      { phase: "Stage B2 延緩期", detail: "依 EPIC 臨床試驗指引，常討論啟動 Pimobendan 延後充血性心衰發生時間。" },
      { phase: "Stage C 肺水腫急診", detail: "氧氣箱支持、靜脈注射利尿劑（Furosemide）、鎮靜減焦慮與住院監測呼吸速率。" },
      { phase: "居家長期維護", detail: "規律按時服藥、適度限鈉飲食（同時確保足夠熱量防心因性惡病質）、維持涼爽與避免劇烈情緒起伏。" }
    ],
    vetDiscussion: [
      "這次心超與 X 光結果，目前對應到 ACVIM 第幾期（B1 / B2 / C）？",
      "回家後 SRR 超過多少次/分（例如連續 > 30 或 35 次/分）需要立刻回診或聯繫急診？",
      "目前吃的利尿劑與心臟藥，下次建議隔多久追蹤腎指數與電解質？",
      "狗狗的咳嗽主要是心臟擴大壓迫氣管，還是合併氣管塌陷／肺水腫？"
    ],
    contraindications: [
      "絕不可因症狀好轉而自行停用或減量心臟藥與利尿劑",
      "避免高鈉零食、劇烈奔跑與高溫曝曬；急喘發紫時勿強行灌水或過度保定"
    ],
    references: ["ACVIM Consensus Guidelines for the Diagnosis and Treatment of Myxomatous Mitral Valve Disease in Dogs (2019)", "EPIC Study (Boswood et al.)"]
  },

  "CAT-H01": {
    title: "貓慢性腎臟病（CKD）臨床分期與醫病討論指引",
    staging: "IRIS CKD Stage 1–4（依據空腹穩定期 Creatinine / SDMA 分期，並以蛋白尿 UPC 與收縮壓進行次分期）",
    homeMetrics: "每週體重曲線、每日飲水量估算、砂盆尿塊數量與大小、食慾打分（0–100%）、每週嘔吐次數與糞便乾硬度",
    ddx: ["慢性腎臟病 (CKD)", "急性腎損傷 (AKI) 或 CKD 疊加急性惡化", "甲狀腺機能亢進（會掩蓋腎指數）", "糖尿病", "泌尿道感染／腎盂腎炎"],
    workup: [
      { test: "空腹血檢生化＋SDMA＋電解質", purpose: "判定 IRIS 分期，並檢查血磷、血鉀（低血鉀致無力）與貧血（PCV/HCT）" },
      { test: "完整尿檢（USG 比重＋尿沉渣＋UPC）", purpose: "評估尿液濃縮能力、排除泌尿道細菌感染並量化蛋白尿" },
      { test: "收縮壓量測（Doppler / 示波法）", purpose: "高血壓（> 160 mmHg）會造成視網膜剝離失明與加速腎衰竭" },
      { test: "腹腔超音波", purpose: "觀察腎臟結構、有無腎結石／輸尿管阻塞（極高急迫度！）" }
    ],
    treatments: [
      { phase: "營養與血磷控制", detail: "依分期討論低磷飲食或磷結合劑；若貓咪抗拒處方糧，優先以「願意進食維持體重」為前提與獸醫調整配方。" },
      { phase: "水分與症狀支持", detail: "鼓勵濕食飲水，中後期依脫水狀況與獸醫評估是否學習居家皮下輸液、止吐藥（如 Maropitant）、胃酸抑制與食慾促進劑。" },
      { phase: "併發症精準管理", detail: "針對高血壓、蛋白尿、低血鉀、貧血或便秘（脫水常見）逐項給予對應處置。" }
    ],
    vetDiscussion: [
      "這次在穩定期測得的肌酸酐與 SDMA，對應到 IRIS 第幾期？血磷有達標嗎？",
      "我們這次有沒有測尿蛋白比（UPC）與血壓？需要介入控制嗎？",
      "現階段需要開始學居家皮下輸液嗎？如果開始，每次建議量與注意徵兆（防肺水腫）為何？",
      "如果貓咪不吃腎臟處方糧，有哪些過渡方案可以避免體重與肌肉流失？"
    ],
    contraindications: [
      "嚴禁未經獸醫評估自行使用 NSAIDs 止痛藥或來路不明中草藥／高磷保健品",
      "若同時合併心臟病，皮下輸液量與速度必須嚴格由獸醫評估，切勿自行加量！"
    ],
    references: ["IRIS Staging & Treatment Recommendations for CKD in Cats (2023)", "ISFM Consensus Guidelines on the Diagnosis and Management of Feline CKD"]
  },

  "CAT-H05": {
    title: "貓咪急／慢性毒物暴露急診評估與醫病溝通",
    staging: "急性毒物處置窗：誤食 0–2 小時（評估去汙／催吐／活性碳）｜百合中毒黃金輸液窗：< 18 小時",
    homeMetrics: "精確體重、誤食／接觸物質名稱與成分包裝照、估計攝入量、暴露經過時間、是否已出現嘔吐／流涎／抽搐／無尿",
    ddx: ["百合急性腎小管壞死", "Acetaminophen 變性血紅素血症", "Permethrin 神經毒性", "精油酚類／萜烯肝毒性", "急性腸胃炎或其他毒素"],
    workup: [
      { test: "基線血檢（肝腎指數＋CBC）＋尿檢", purpose: "百合中毒早期血檢可能尚未升高，需建立基線並於 24/48/72 小時連續追蹤" },
      { test: "黏膜顏色與血氧／體溫監測", purpose: "普拿疼中毒會出現咖啡色／發紫黏膜；除蟲菊酯中毒常合併高燒抽搐" }
    ],
    treatments: [
      { phase: "去汙與阻斷吸收", detail: "皮膚毛髮沾染立刻溫水清洗；經口誤食在安全時間窗內由獸醫評估催吐（貓催吐需專用藥物，切忌居家灌鹽水）與活性碳。" },
      { phase: "積極支持與解毒", detail: "百合中毒需住院靜脈輸液至少 48 小時並監測尿量；普拿疼中毒需即時給予解毒劑（NAC）；除蟲菊酯需止痙與脂質乳劑評估。" }
    ],
    vetDiscussion: [
      "依目前的暴露時間與估計量，是否需要立刻住院 48 小時靜脈輸液監測？",
      "即使今天第一次血檢正常，之後需要隔 24 與 48 小時複檢腎臟／肝臟指數嗎？",
      "回家觀察期間，哪幾個神經、排尿或黏膜顏色變化代表需要立刻回急診？"
    ],
    contraindications: [
      "禁止在家餵食鹽水、雙氧水（對貓極易造成嚴重出血性胃炎！）或牛奶催吐",
      "除蟲菊酯中毒抽搐時切勿強塞毛巾進嘴裡或直接冷水沖澡致失溫"
    ],
    references: ["ASPCA Animal Poison Control Center (APCC)", "Merck Veterinary Manual — Toxicology in Cats"]
  },

  "RAB-H01": {
    title: "兔子腸胃道停滯（GI Stasis）特寵臨床參考與醫病溝通",
    staging: "臨床首重鑑別：單純腸胃蠕動減慢（GI Stasis）vs 急性機械性胃腸阻塞（Gastric Dilation / Bloat）",
    homeMetrics: "最後一次正常吃草時間、最後一次排便時間與便便大小照片、過去 24h 飲水量、是否處於換毛期、體溫／耳朵溫度",
    ddx: ["原發性飲食缺纖停滯", "急性胃腸阻塞（毛球／異物——致命急症！）", "臼齒過長或牙根膿包疼痛", "泌尿道結石疼痛", "耳炎／感染或壓力"],
    workup: [
      { test: "腹腔 X 光（必做關鍵！）", purpose: "區分「單純停滯」與「急性胃出口阻塞（大量積氣積液）」，決定能否灌食與使用促蠕動藥" },
      { test: "耳鏡／口腔檢查", purpose: "排查臼齒牙刺刺傷舌頰（最常見的潛在疼痛源）" },
      { test: "血糖與直腸體溫量測", purpose: "極高血糖（> 360 mg/dL）合併低體溫常高度提示急性阻塞與休克風險，有助判斷預後" }
    ],
    treatments: [
      { phase: "單純停滯處置", detail: "優先止痛（兔用止痛藥）、皮下／靜脈輸液軟化胃內容物、適度促蠕動藥、溫和保溫與輔助灌食草粉。" },
      { phase: "急性阻塞處置", detail: "高度緊急！需減壓、積極輸液止痛，嚴重時評估急診手術，切忌盲目灌食與促蠕動。" }
    ],
    vetDiscussion: [
      "X 光看起來是單純腸胃停滯，還是有急性胃阻塞／嚴重脹氣的風險？",
      "這次停滯背後有沒有發現牙齒過長、結石或其他疼痛誘因？",
      "回家照護時，草粉灌食的頻率與單次建議量是多少？若幾小時內還沒排便要立刻回診？"
    ],
    contraindications: [
      "未經獸醫觸診與 X 光排除急性阻塞前，禁止自行強行灌食或亂用促蠕動藥",
      "兔子絕對禁用多種常見口服盤尼西林類／林可黴素等抗生素（會破壞盲腸菌叢致死）"
    ],
    references: ["LafeberVet — Gastrointestinal Stasis in Rabbits", "BSAVA Manual of Rabbit Medicine"]
  },

  "HAM-H01": {
    title: "倉鼠濕尾症（增生性迴腸炎）特寵臨床參考與醫病溝通",
    staging: "急性高致命性腸炎：從發病到脫水休克常僅 24–48 小時，須立即啟動保溫＋補液＋安全抗生素",
    homeMetrics: "發病時間、新鮮稀便樣本（裝於乾淨夾鏈袋／衛生紙）、體重、近 7 天是否換環境／換食、同住其他鼠隻隔離狀態",
    ddx: ["增生性迴腸炎（Lawsonia intracellularis，典型濕尾症）", "大腸桿菌／沙門氏菌等細菌性腸炎", "寄生蟲感染（鞭毛蟲／球蟲）", "抗生素誘發腸毒血症", "子宮蓄膿（雌鼠陰道分泌物易誤認成濕尾）"],
    workup: [
      { test: "糞便直接抹片與浮游法檢查", purpose: "鑑別細菌過度增生、原蟲（鞭毛蟲）或球蟲感染" },
      { test: "理學觸診與脫水／體溫評估", purpose: "評估脫水百分比、腹脹程度並排除雌鼠生殖道流膿" }
    ],
    treatments: [
      { phase: "急診支持療法", detail: "溫熱皮下輸液矯正脫水與電解質、醫療級保溫箱維持體溫、必要時給予溫和腸道保護與輔助營養。" },
      { phase: "針對性用藥", detail: "由特寵獸醫依體重精算開立「倉鼠安全」之特定抗生素與抗寄生蟲藥。" }
    ],
    vetDiscussion: [
      "糞檢結果主要是細菌性腸炎還是合併原蟲感染？需要同時治療嗎？",
      "回家餵藥與保溫（建議溫度區間）需要注意什麼？如果完全不吃需要輔助餵食嗎？",
      "環境消毒建議使用哪種對鼠類安全的消毒方式，隔多久才安全？"
    ],
    contraindications: [
      "倉鼠嚴禁使用盤尼西林類（Amoxicillin/Ampicillin）、林可黴素、克林黴素、頭孢菌素等口服抗生素（會引發致命腸毒血症）",
      "禁止餵食人用止瀉藥或冰冷食物"
    ],
    references: ["LafeberVet — Wet Tail (Proliferative Ileitis) in Hamsters", "Merck Veterinary Manual — Diseases of Hamsters"]
  }
};


// Phase 2 Clinical Overlay — 補齊全 8 大物種臨床參考與醫病溝通指引
Object.assign(window.PET_CLINICAL, {
  "DOG-H01": {
    title: "犬急性胰臟炎與急性毒物（木糖醇／葡萄／巧克力）臨床參考",
    staging: "毒物去汙黃金窗：誤食 0–2 小時（由獸醫評估催吐＋活性碳）｜胰臟炎依疼痛、脫水與全身發炎反應分輕重度",
    homeMetrics: "精確體重、誤食精確品項／克數／包裝成分照、最後進食與開始嘔吐時間、嘔吐物與糞便顏色照片",
    ddx: ["急性胰臟炎", "腸胃道異物阻塞", "急性出血性腸胃炎 (AHDS)", "木糖醇／葡萄／巧克力／人藥中毒", "子宮蓄膿（未絕育母犬）"],
    workup: [
      { test: "犬胰臟炎快篩（cPLI）＋血檢生化（含血糖、肝腎）", purpose: "快速確認胰臟發炎程度；木糖醇誤食須密集監測低血糖與 ALT 肝指數" },
      { test: "腹腔 X 光／超音波", purpose: "排除腸胃異物阻塞（處置方向完全不同！），評估胰臟周圍發炎與腹水" }
    ],
    treatments: [
      { phase: "胰臟炎住院支持", detail: "靜脈輸液矯正脫水與電解質、強效止吐（Maropitant）、積極止痛，穩定後早期給予低脂易消化飲食（不再一律長時間禁食）。" },
      { phase: "急診毒物去汙", detail: "安全窗口內由獸醫注射專用催吐劑、活性碳吸附；木糖醇需靜脈葡萄糖輸液護肝，葡萄需 48 小時積極輸液護腎。" }
    ],
    vetDiscussion: [
      "這次的嘔吐腹痛需要先拍 X 光／腹超排除異物阻塞嗎？cPLI 快篩結果如何？",
      "依體重與誤食克數計算，是否已達中毒劑量？需要住院監測 48 小時肝腎指數嗎？",
      "出院後的低脂飲食需要維持多久？哪些零食未來必須永久禁止？"
    ],
    contraindications: [
      "禁止自行給狗狗餵食人用止痛藥、胃藥或高油高脂食物",
      "若狗狗已出現意識模糊、抽搐或誤食腐蝕性化學品，絕對不可催吐！"
    ],
    references: ["ASPCA Animal Poison Control Center", "Merck Veterinary Manual — Canine Pancreatitis & Toxicology"]
  },

  "CAT-H02": {
    title: "貓尿道阻塞（FLUTD）與肥厚性心肌病（HCM）急診臨床溝通",
    staging: "尿閉 24–48h 內恐引發致命高血鉀（K+ > 6.5–7.0 mEq/L）｜貓心肌病 ACVIM Stage A / B1 / B2 / C / D",
    homeMetrics: "最後一次正常排尿時間、砂盆尿塊大小變化、熟睡呼吸次數 SRR、有無張口喘氣或後肢冰冷無力發作時間",
    ddx: ["尿道栓子／結石阻塞", "貓自發性膀胱炎 (FIC)", "肥厚性心肌病 (HCM) 伴心衰肺水腫", "貓主動脈血栓 (ATE)", "氣喘／胸水（乳糜胸、FIP）"],
    workup: [
      { test: "尿閉急診：電解質（血鉀）＋心電圖（ECG）＋腎指數", purpose: "高血鉀會瞬間致心律不整心跳停止，鎮靜導尿前須先穩住心臟與血鉀！" },
      { test: "胸腔 X 光／心超（FAST scan）＋ proBNP", purpose: "區分張口喘氣是心因性肺水腫、胸水還是貓氣喘（處置截然不同）" }
    ],
    treatments: [
      { phase: "尿閉急診處置", detail: "穩定高血鉀與脫水後，鎮靜／麻醉下放置導尿管沖洗減壓、住院留置導尿管 24–48h 監測排尿與阻塞後多尿（Post-obstructive diuresis）。" },
      { phase: "HCM 心衰／血栓處置", detail: "極低壓力進氧氣箱、利尿劑排肺水、強效止痛（血栓極度劇痛！）與抗血栓評估。" }
    ],
    vetDiscussion: [
      "導尿前測得的血鉀與腎指數目前高嗎？需要住院留置導尿管幾天觀察復發？",
      "尿檢與 X 光看到的是結石、結晶，還是壓力性自發性膀胱炎（FIC）？",
      "若是心臟病（HCM），出院後居家 SRR 警戒值是多少？需要吃抗血栓藥（如 Clopidogrel）嗎？"
    ],
    contraindications: [
      "懷疑尿閉時絕對禁止用力按壓脹硬的膀胱（恐致膀胱破裂！）",
      "張口喘氣的貓極度脆弱，切忌強行保定、灌水或反覆折騰拍照"
    ],
    references: ["ACVIM Consensus Statement Guidelines for Feline Cardiomyopathies (2020)", "AAFP / ISFM Feline Urinary Tract Disease Guidelines"]
  },

  "RAB-H02": {
    title: "兔子齒科疾病與斜頸症（腦胞子蟲／中耳炎）特寵臨床參考",
    staging: "齒科需評估牙冠過長 vs 牙根延伸膿包｜斜頸須鑑別中樞神經（腦胞子蟲）vs 周邊前庭（細菌性中耳炎）",
    homeMetrics: "挑草吃軟的開始時間、流口水／流淚側別、歪頭方向、眼球震顫方向、體重變化與近 24h 排便量",
    ddx: ["臼齒牙刺／咬合不正", "齒根膿包與鼻淚管阻塞", "腦胞子蟲症 (Encephalitozoon cuniculi)", "細菌性中耳／內耳炎", "後肢關節炎／腳底炎"],
    workup: [
      { test: "耳鏡／口腔檢查＋頭顱 X 光或斷層（CT）", purpose: "肉眼無法看清牙根與鼓室（中耳），影像學是確診牙根膿包與中耳炎的黃金標準" },
      { test: "腦胞子蟲抗體檢驗（IgM/IgG）＋基礎血檢", purpose: "協助評估中樞感染活性並監測治療期腎功能" }
    ],
    treatments: [
      { phase: "齒科處置", detail: "由特寵獸醫在安全氣體麻醉下以專用齒科器械精準修磨牙刺（切忌剪牙），並給予止痛與消炎支持。" },
      { phase: "斜頸症治療", detail: "依病因給予兔專用驅蟲藥（如 Fenbendazole 連續療程）、安全抗生素、止暈止痛，搭配居家軟墊防翻滾撞傷與輔助餵食。" }
    ],
    vetDiscussion: [
      "口腔檢查後，需要安排頭顱 X 光確認牙根有沒有壓迫鼻淚管或長膿包嗎？",
      "斜頸症目前傾向腦胞子蟲還是中耳炎？療程通常需要幾週？居家該如何佈置防翻滾？",
      "這次開立的抗生素確定對兔子盲腸菌叢安全嗎？用藥期間如果食慾下降該怎麼辦？"
    ],
    contraindications: [
      "嚴禁口服 Penicillins（盤尼西林／Amoxicillin）、Lincomycin、Clindamycin、Erythromycin 等對兔具腸毒性之抗生素",
      "禁止自行用人類指甲剪剪兔子牙齒"
    ],
    references: ["BSAVA Manual of Rabbit Medicine", "LafeberVet — Rabbit Dental Disease & Head Tilt"]
  },

  "BRD-H01": {
    title: "寵物鳥急症（嗉囊炎・卡蛋・呼吸道）鳥科臨床參考與溝通",
    staging: "鳥類失溫、尾羽呼吸擺動、蹲籠底均屬最高急迫度；就診前首重「低壓力＋保溫 28–30°C」",
    homeMetrics: "體重（精確至 1g）、龍骨飽滿度、過去 24h 排泄物三色照片（糞／白尿酸／尿液）、是否剛接觸油煙／不沾鍋或開始下蛋",
    ddx: ["細菌性或念珠菌嗉囊炎", "雌鳥卡蛋 (Dystocia / Egg Binding)", "細菌／麴菌呼吸道感染或氣囊蟎", "鐵氟龍 (PTFE) 毒氣急性肺水腫", "重金屬（鋅／鉛）中毒或肝病"],
    workup: [
      { test: "嗉囊拭子與糞便顯微鏡染色抹片", purpose: "快速區分細菌過度增生、念珠菌（酵母菌）、滴蟲或寄生蟲，決定精準用藥" },
      { test: "鳥類 X 光（排查卡蛋／氣囊／重金屬異物）", purpose: "確認蛋殼鈣化程度與位置、氣囊混濁度或誤食金屬顆粒" }
    ],
    treatments: [
      { phase: "急診穩定（先保命再檢查）", detail: "醫療保溫箱（約 29–32°C）＋氧氣支持＋溫熱皮下輸液；卡蛋常合併鈣劑注射、止痛保濕與專業無創助產。" },
      { phase: "居家照護調整", detail: "配合精算體重之口服藥，並於康復後透過「遮光 12h＋移走窩巢＋轉換滋養丸」降低反覆發情卡蛋風險。" }
    ],
    vetDiscussion: [
      "糞便與嗉囊抹片看到的主要是細菌、念珠菌還是寄生蟲？",
      "如果是卡蛋，這次是軟殼蛋還是鈣化蛋？康復後建議如何調整日照與飲食避免再發？",
      "鳥寶現在體重與龍骨評分正常嗎？回家保溫建議設在幾度？"
    ],
    contraindications: [
      "嚴禁用手用力擠壓卡蛋母鳥腹部（易致蛋殼碎裂、輸卵管破裂大出血）",
      "居家絕不可在有鳥的空間使用高溫不沾鍋、精油擴香、香氛蠟燭或殺蟲噴霧"
    ],
    references: ["LafeberVet — Avian Emergency & Egg Binding", "Harrison's Clinical Avian Medicine"]
  },

  "TRT-H01": {
    title: "烏龜肺炎、腐甲、白眼病與 MBD 爬蟲臨床參考與醫病溝通",
    staging: "爬蟲治療核心：「50% 醫療處置 ＋ 50% 環境溫濕度／UVB 修正」；溫度不夠時藥物無法正常代謝起效！",
    homeMetrics: "體重、平常水溫／熱點溫度／冷區溫度、UVB 燈型號與已使用月數、每日主食清單、水中是否側浮與排酸紀錄",
    ddx: ["細菌性／病毒性肺炎", "腐甲／爛甲（細菌或真菌感染）", "維生素 A 缺乏合併結膜炎（白眼病）", "代謝性骨病 (MBD)", "膀胱尿酸結石或母龜卡蛋"],
    workup: [
      { test: "三視角爬蟲 X 光（含水平側面像）", purpose: "評估左右肺部是否積液不對稱（肺炎確診關鍵）、甲殼骨密度與膀胱結石／卡蛋" },
      { test: "口鼻分泌物／甲殼病灶抹片與細菌培養", purpose: "挑選對爬蟲有效且安全的抗生素或抗真菌藥物" }
    ],
    treatments: [
      { phase: "肺炎與腐甲治療", detail: "維持該品種最佳高溫區（POTZ，常見約 28–30°C）提升免疫與藥效，由爬蟲獸醫開立注射型抗生素／霧化治療或甲殼清創。" },
      { phase: "MBD 與結石長期修正", detail: "立即換裝有效 UVB 燈、調整鈣磷比飲食、陸龜規律溫水泡澡補水；大型結石需評估內視鏡或手術取出。" }
    ],
    vetDiscussion: [
      "X 光看肺部積液嚴重嗎？治療期間水溫／乾養保溫建議設定在幾度？",
      "白眼病目前需要先補充維生素 A，還是主要為細菌感染？點眼藥與乾養頻率怎麼安排？",
      "我目前的 UVB 燈具、熱點溫度與飲食清單，哪一項最需要立刻修改以防復發？"
    ],
    contraindications: [
      "切勿自行點含類固醇人用眼藥水，或自行注射過量維生素 A（恐致嚴重脫皮中毒）",
      "肺炎烏龜切忌放回深冷水缸（恐因無力側浮溺水）"
    ],
    references: ["LafeberVet — Chelonian Respiratory Disease & Shell Rot", "Mader's Reptile and Amphibian Medicine and Surgery"]
  },

  "GCK-H01": {
    title: "守宮代謝性骨病（MBD）、隱孢子蟲與腸阻塞爬蟲臨床參考",
    staging: "MBD 早期可止損但已變形骨骼不可逆｜隱孢子蟲高度傳染須嚴格隔離檢疫 60–90 天",
    homeMetrics: "體重曲線、尾巴最粗處與頭部寬度比例、使用底材種類、加熱墊實測溫度、鈣粉／D3 沾粉頻率、新鮮糞便樣本",
    ddx: ["代謝性骨病 (MBD)", "隱孢子蟲症 (Cryptosporidium varanii)", "底材誤食腸阻塞", "寄生蟲（蟯蟲／球蟲）", "母守宮濾泡滯留／卡蛋"],
    workup: [
      { test: "糞便浮游／抹片與隱孢子蟲 PCR 檢測", purpose: "棍子尾暴瘦守宮必查！一般漂浮法常漏抓隱孢子蟲，PCR 敏感度最高" },
      { test: "爬蟲 X 光與血鈣評估", purpose: "評估骨骼脫鈣程度、有無病理性骨折、消化道積沙阻塞或體內卡蛋" }
    ],
    treatments: [
      { phase: "MBD 搶救與止損", detail: "由爬蟲獸醫評估口服／注射鈣劑、適當 D3／UVB 調整與止痛支持，並改為低矮無攀爬環境防脆弱骨骼再骨折。" },
      { phase: "卡皮與脫肛急診", detail: "眼瞼卡皮由獸醫在放大鏡下安全移除；脫肛須立即無菌生理食鹽水保濕並送醫復位固定。" }
    ],
    vetDiscussion: [
      "這次尾巴變細消瘦，建議直接做隱孢子蟲 PCR 還是先做基礎糞檢與 X 光？",
      "若確診 MBD，目前的鈣粉、含 D3 鈣粉與綜合維生素的每週輪替頻率建議怎麼調整？",
      "如果有多隻守宮，建議用哪種消毒劑才能有效殺滅隱孢子蟲卵囊（一般酒精與漂白水殺不死！）？"
    ],
    contraindications: [
      "一般酒精與漂白水無法殺死隱孢子蟲卵囊，病鼠／病爬蟲器皿絕不可混用！",
      "切勿乾撕守宮腳趾或眼皮卡皮，易撕裂組織感染壞死"
    ],
    references: ["LafeberVet — Leopard Gecko MBD & Cryptosporidiosis", "Merck Veterinary Manual — Diseases of Reptiles"]
  },

  "FSH-H01": {
    title: "觀賞魚水質中毒（氨／亞硝酸鹽）與高發魚病臨床排查指南",
    staging: "健康魚缸水質鐵律：NH₃ = 0 ppm ｜ NO₂⁻ = 0 ppm ｜ NO₃⁻ < 20–40 ppm ｜ 換水溫差 < 2°C",
    homeMetrics: "滴定試劑實測值（NH₃、NO₂⁻、NO₃⁻、pH）、水溫、缸體公升數、開缸週數、換水頻率、同缸混養物種（含蝦螺）與病魚近拍影片",
    ddx: ["急性／慢性氨或亞硝酸鹽中毒", "白點病 (Ichthyophthirius multifiliis)", "絲絨病 (Oodinium)", "細菌性爛鰭／水黴菌感染", "腎衰／細菌性立鱗腹水或魚鰾失調"],
    workup: [
      { test: "液體滴定水質檢測（優於試紙）", purpose: "90% 魚病根源在水質，先排除氨／亞硝酸鹽／餘氯中毒才不會越下藥越死" },
      { test: "體表黏液與魚鰓顯微鏡抹片（水產／特寵獸醫）", purpose: "精準區分白點蟲、車輪蟲、指環蟲、柱狀菌或水黴菌，避免盲目混藥" }
    ],
    treatments: [
      { phase: "水質急救（第一位）", detail: "立刻停餵 48h、換 30–50% 除氯對溫水、加強打氣增氧、補充優質硝化菌；若有亞硝酸鹽中毒，專業上可依魚種評估極微量無碘鹽保護魚鰓（無鱗魚與水草缸須謹慎）。" },
      { phase: "隔離缸對症治療", detail: "將病魚移至獨立檢疫缸（移除活性碳）對症處理，避免傷害主缸硝化系統與蝦螺水草。" }
    ],
    vetDiscussion: [
      "這組水質測試數值（氨／亞硝酸鹽／pH）看起來是水質中毒主因，還是原發性寄生蟲感染？",
      "我缸裡有混養米蝦／螺／鼠魚，哪些成分（如銅劑、福馬林、鹽）是絕對不能用的？",
      "隔離治療期間，檢疫缸的換水補藥節奏與升溫上限建議怎麼設定？"
    ],
    contraindications: [
      "嚴禁在含有米蝦、觀賞螺、異型或鼠魚的缸內使用含銅藥劑",
      "嚴禁將多種成藥同時倒進主缸，或用自來水直接沖洗生化濾材"
    ],
    references: ["Merck Veterinary Manual — Aquarium Fish Diseases & Water Quality", "Noga's Fish Disease: Diagnosis and Treatment"]
  }
});


// Phase 2.6 Senior Care Clinical Overlay — 高齡進階與安寧緩和醫病溝通指引
Object.assign(window.PET_CLINICAL, {
  "DOG-C06": {
    title: "高齡犬安寧緩和照護（Palliative Care）與醫病溝通指引",
    staging: "AAHA Senior Care Guidelines ＋ HHHHHMM 生活品質量表（總分 > 35 分為可接受基準）",
    homeMetrics: "每週 HHHHHMM 七項評分紀錄、每日進食比例、睡眠呼吸次數 SRR、疼痛表現（喘氣／發抖／哀鳴）與皮膚受壓處照片",
    ddx: ["重度退化性關節炎 (OA)", "犬類認知功能障礙 (CCD)", "慢性心腎衰竭末期", "惡性腫瘤疼痛", "脊椎退化／後肢神經無力"],
    workup: [
      { test: "半年一次高齡完整血檢＋尿檢＋血壓", purpose: "確保長期使用止痛藥（如 NSAIDs / Gabapentin）期間肝腎功能安全" },
      { test: "骨科與神經學理學評估", purpose: "區分後肢無力是關節痛、肌肉流失還是脊椎神經壓迫，精準規劃輔具與復健" }
    ],
    treatments: [
      { phase: "多模式疼痛管理", detail: "結合獸醫處方止痛藥、長效抗 NGF 單株抗體、雷射／針灸／溫敷復健與減壓床墊，不讓單一藥物扛全部風險。" },
      { phase: "安寧照護目標對齊", detail: "與獸醫預先討論「緊急狀況時是否急救（CPR）、住院 vs 居家安寧、何時啟動最後無痛告別」之家庭共識。" }
    ],
    vetDiscussion: [
      "以目前的疼痛與活動狀況，除了現有藥物外，有沒有更安全的多模式止痛或復健選項？",
      "如果未來出現半夜喘氣、劇痛或完全無法進食，我們可以預先準備哪些居家緩和藥物或急診聯絡方案？",
      "醫師會建議我們以哪三個具體紅旗指標，作為評估毛孩是否已承受過多痛苦的基準？"
    ],
    contraindications: [
      "嚴禁自行疊加多種人用止痛消炎藥（易致致命胃穿孔與急性腎衰）",
      "切忌仰頭強行灌食或灌水，極易引發高齡致命吸入性肺炎"
    ],
    references: ["AAHA Senior Care Guidelines for Dogs and Cats (2023)", "Villalobos HHHHHMM Quality of Life Scale"]
  },

  "CAT-C06": {
    title: "高齡貓共病管理（腎病・甲亢・高血壓・關節炎）醫病溝通指引",
    staging: "AAFP Feline Senior Care Guidelines：7–10 歲熟齡（每年 1 次健檢）｜11 歲以上高齡（每 6 個月 1 次）",
    homeMetrics: "每月體重曲線、每週飲水與尿塊大小、FGS 疼痛表情影片、半夜嚎叫頻率、排便間隔（防高齡便秘）",
    ddx: ["慢性腎臟病 (CKD)", "退化性關節炎 (DJD，12歲以上盛行率 > 90%)", "甲狀腺機能亢進", "全身性高血壓", "貓認知障礙 (FCD)"],
    workup: [
      { test: "高齡四合一篩檢：血檢生化＋SDMA＋TT4（甲狀腺）＋血壓", purpose: "高齡貓常同時存在 2–3 種慢性病，甲亢會掩蓋腎指數、高血壓會導致突發失明" },
      { test: "尿檢（USG＋UPC）與口腔牙科檢查", purpose: "排除無症狀泌尿道感染、蛋白尿與口腔牙吸收劇痛（常見拒食元兇）" }
    ],
    treatments: [
      { phase: "降低治療壓力優先", detail: "高齡貓常需多種口服藥，可與獸醫討論簡化用藥頻率、改換經皮藥膏／長效針劑（如關節炎單株抗體）或肉泥膠囊，避免追抓餵藥破壞感情。" },
      { phase: "共病飲食平衡", detail: "當腎病處方糧與高齡肌少症衝突時，與獸醫討論以「維持體重與食慾」為最高原則的營養折衷方案。" }
    ],
    vetDiscussion: [
      "目前我們家老貓的體重與肌肉量（MCS）有下降嗎？飲食熱量與控磷該怎麼平衡？",
      "這次健檢有沒有一起測總甲狀腺素（TT4）與收縮壓？",
      "在這麼多照護項目裡，哪一兩件事是對牠『延長舒適生活品質』效益最大、壓力最小的？"
    ],
    contraindications: [
      "絕對不可用「餓幾天就會吃處方糧」的方式逼貓進食（24–48h 拒食恐致致命脂肪肝）",
      "嚴禁自行餵食人用止痛藥或未經評估的高磷／高鈉保健品"
    ],
    references: ["AAFP Feline Senior Care Guidelines (2021)", "ISFM Feline Chronic Pain & Osteoarthritis Consensus"]
  },

  "RAB-C05": {
    title: "高齡兔慢性關節疼痛、尿灼傷與安寧管理特寵臨床參考",
    staging: "5–6 歲起進入中老年，7–10 歲以上進入高齡期；重點追蹤關節、齒科、心肺與腎臟",
    homeMetrics: "每週體重、每日吃草與便便大小紀錄、屁股皮膚是否紅腫沾尿、後肢移動與翻身能力",
    ddx: ["脊椎／髖關節退化性關節炎", "腦胞子蟲（E. cuniculi）致後肢無力", "腳底炎（胼胝潰瘍）", "牙根過長或齒科膿包", "高齡腎衰竭或胸腺瘤"],
    workup: [
      { test: "X 光（脊椎關節＋胸腔心肺＋頭顱牙根）", purpose: "區分後肢無力是關節炎、脊椎骨刺還是神經問題，並排除高齡胸腺瘤與齒科病灶" },
      { test: "基礎血檢（腎指數＋鈣磷）與尿檢", purpose: "長期給予兔用止痛藥前必查腎功能，並排查高齡尿鈣泥沙與膀胱發炎" }
    ],
    treatments: [
      { phase: "長期無痛管理", detail: "依特寵獸醫評估給予安全劑量之兔專用長效止痛抗發炎藥，並搭配加厚透氣吸水墊與物理防翻滾支撐。" },
      { phase: "營養與皮膚維護", detail: "局部溫水清潔屁股吹乾防尿灼傷，視咀嚼能力提供軟質二／三割牧草與淺碟草粉糊。" }
    ],
    vetDiscussion: [
      "後肢無力目前偏向脊椎關節炎還是腦胞子蟲？需要做哪些檢查確認？",
      "如果長期吃止痛藥改善生活品質，建議多久追蹤一次腎臟指數？",
      "屁股尿灼傷建議使用哪種對兔子舔食也安全的皮膚隔離膏？"
    ],
    contraindications: [
      "禁止給高齡兔全身泡澡（易致驚嚇休克與失溫肺炎）",
      "嚴禁自行餵食人用止痛藥或未經特寵確認安全的口服抗生素"
    ],
    references: ["BSAVA Manual of Rabbit Medicine — Geriatric Care", "LafeberVet — Care of the Senior Rabbit"]
  }
});


// Phase 3 Disease Specialty Clinical Overlay — 補齊全部 9 張單病專卡臨床參考與醫病溝通
Object.assign(window.PET_CLINICAL, {
  "DOG-H03": {
    title: "犬椎間盤突出（IVDD）與膝蓋骨異位神經骨科臨床參考",
    staging: "Modified Frankel Scale (Grade 1–5)：1 僅痛 → 2 步態失調 → 3 無法走 → 4 癱瘓有深痛 → 5 深層痛覺喪失（24–48h 黃金窗）",
    homeMetrics: "發作精確時間、步態與拖腳影片（切勿為了拍片強迫走路！）、是否仍能自主排尿、過去跳躍病史",
    ddx: ["Hansen Type I/II 椎間盤突出 (IVDD)", "纖維軟骨栓塞 (FCE，常突發無痛單側癱瘓)", "脊椎骨折／脫位", "退化性脊髓病變 (DM，老犬無痛漸進)", "十字韌帶斷裂／膝蓋骨異位"],
    workup: [
      { test: "完整神經學檢查（本體感覺＋深層痛覺＋反射）", purpose: "判定壓迫位置（胸腰椎 vs 頸椎）與 Grade 1–5 嚴重分級" },
      { test: "MRI 核磁共振（或脊髓 CT）", purpose: "確診脊髓受壓精確節數的黃金標準（一般 X 光無法直接看清軟組織椎間盤！）" }
    ],
    treatments: [
      { phase: "保守治療（Grade 1–2）", detail: "絕對嚴格籠休 4–6 週（僅能水平抱出定點大小便）＋獸醫處方止痛消炎與肌肉鬆弛，期間禁止任何走跳。" },
      { phase: "外科減壓（Grade 3–5）", detail: "儘速安排 MRI 定位並進行半椎板切除減壓手術，術後搭配水療／雷射復健與排尿管理（防尿滯留感染）。" }
    ],
    vetDiscussion: [
      "目前神經學檢查判定是第幾級（Grade 1–5）？深層痛覺還存在嗎？",
      "現在建議先嚴格籠休保守觀察，還是直接轉診做 MRI 評估減壓手術？",
      "如果狗狗無法自己排尿，需要教我如何安全擠尿防膀胱過度膨脹嗎？"
    ],
    contraindications: [
      "切勿因止痛藥起效不痛了就提前放出來跑跳（極易瞬間二次爆出導致永久癱瘓！）",
      "嚴禁自行推拿按摩脊椎或混用類固醇與 NSAIDs 止痛藥（致致命胃穿孔）"
    ],
    references: ["ACVIM Consensus Statement on Diagnosis and Management of Acute Canine Thoracolumbar IVDE (2022)"]
  },

  "DOG-H04": {
    title: "犬子宮蓄膿（急診）與異位性皮膚炎／外耳炎臨床溝通",
    staging: "子宮蓄膿依子宮頸開閉分為「開放型」與「閉鎖型（極高破裂與敗血風險，屬即刻外科急症）」",
    homeMetrics: "最後一次發情結束日期、每日飲水量暴增程度、有無陰部異常分泌物、體溫與嘔吐次數；皮膚過敏者記錄搔癢部位與季節性",
    ddx: ["閉鎖型／開放型子宮蓄膿", "泌尿道感染／腎盂腎炎", "犬異位性皮膚炎 (CAD)／食物過敏", "細菌／馬拉色菌外耳炎或中耳炎", "耳血腫"],
    workup: [
      { test: "腹腔超音波＋血檢（CBC 白血球＋腎指數）", purpose: "5 分鐘即可確診子宮腔積液腫大（閉鎖型蓄膿救命關鍵），並評估敗血症與腎損傷" },
      { test: "耳道細胞學抹片（耳鏡＋顯微鏡）", purpose: "外耳炎必查！區分桿菌、球菌、酵母菌或耳疥蟲，決定用對點耳藥而非盲目亂點" }
    ],
    treatments: [
      { phase: "子宮蓄膿急診手術", detail: "先靜脈輸液矯正脫水敗血＋廣效抗生素，穩定後儘速執行卵巢子宮摘除術（OHE），術後住院監測腎功能。" },
      { phase: "過敏與外耳炎長期管理", detail: "先控制二次感染，再與獸醫規劃多模式止癢（如 Apoquel / Cytopoint）、規律驅蟲、低敏飲食測試與正確潔耳。" }
    ],
    vetDiscussion: [
      "腹超看起來子宮蓄膿是開放型還是閉鎖型？今天就能穩定後安排急診手術嗎？",
      "這次外耳炎顯微鏡下看到的是細菌還是酵母菌？鼓膜目前完整嗎（決定能否用特定清耳液）？",
      "如果懷疑食物過敏，水解低敏飲食測試需要嚴格執行幾週才能判讀？"
    ],
    contraindications: [
      "嚴禁使用人類棉花棒深入犬隻 L 型耳道掏挖（易推擠耳垢成栓或刺破鼓膜）",
      "閉鎖型子宮蓄膿極危險，勿拖延寄望單靠吃消炎藥根治"
    ],
    references: ["WSAVA Guidelines for the Recognition, Assessment and Treatment of Pyometra", "ICADA Canine Atopic Dermatitis Guidelines"]
  },

  "CAT-H04": {
    title: "貓慢性口炎、牙吸收與貓傳染性腹膜炎（FIP）臨床參考",
    staging: "口炎須透過全口齒科 X 光分期｜FIP 分為濕式（滲出型）與乾式（非滲出型，含眼型／神經型）",
    homeMetrics: "發燒體溫紀錄、每週體重、進食甩頭慘叫影片、腹圍變化照片、眼球虹膜顏色與步態影片",
    ddx: ["貓慢性牙齦口炎 (FCGS)", "貓齒吸收病變 (FORL)", "貓傳染性腹膜炎 (FIP)", "貓上呼吸道感染 (FHV/FCV)", "口腔鱗狀上皮癌或淋巴癌"],
    workup: [
      { test: "全口齒科 X 光（麻醉下）", purpose: "肉眼看不見牙齦下的牙根吸收與殘根，齒科 X 光是確保拔牙徹底、避免復發的關鍵" },
      { test: "FIP 排查：血檢白球比 (A:G < 0.6)、腹胸水分析（Rivalta 測試）＋ PCR", purpose: "綜合臨床症狀、高球蛋白、貧血與滲出液特徵精準評估 FIP，切勿單靠一般冠狀病毒抗體快篩就誤判！" }
    ],
    treatments: [
      { phase: "口炎／牙吸收根治", detail: "拔除病變牙齒或全臼齒／全口拔牙＋完善圍術期止痛，80% 以上貓咪可大幅擺脫劇痛與長期類固醇依賴。" },
      { phase: "FIP 現代抗病毒治療", detail: "與熟悉 FIP 臨床指引的獸醫師討論正規抗病毒療程（通常需連續 84 天並定期追蹤血檢白球比與體重）。" }
    ],
    vetDiscussion: [
      "口腔手術時醫院是否有配備全口齒科 X 光，確保牙根吸收沒有殘留？",
      "目前的血檢白球比（A:G）與腹水／臨床表現，FIP 的可能性有多高？建議怎麼規劃後續追蹤與治療？",
      "若貓咪因口痛或感冒鼻塞拒食，今天能給予止痛／食慾促進或教學輔助餵食嗎？"
    ],
    contraindications: [
      "切勿長期依賴反覆施打長效類固醇壓制口炎（易引發糖尿病、免疫低下與降低日後拔牙成功率）",
      "切勿因「冠狀病毒抗體陽性」就誤診 FIP（多數健康貓亦帶原無害冠狀病毒）"
    ],
    references: ["ABCD Guidelines on Feline Infectious Peritonitis (2023)", "AAHA Dental Care Guidelines for Dogs and Cats"]
  },

  "RAB-H04": {
    title: "兔子膀胱尿鈣結石與母兔子宮腺癌特寵臨床參考",
    staging: "未絕育母兔 4–5 歲以上子宮腺癌盛行率 50–80%｜尿鈣問題分「泥沙（Bladder Sludge）」與「實質結石（Urolithiasis）」",
    homeMetrics: "尿液顏色與白色沉澱照片、排尿是否弓背哀鳴、每日飲水量與牧草種類（提摩西 vs 苜蓿）、是否已絕育",
    ddx: ["膀胱尿鈣泥沙／結石", "腎臟或輸尿管結石", "母兔子宮腺癌／子宮內膜增生（血尿常見元兇！）", "植物色素尿（無害，需靠試紙排除血尿）", "泌尿道細菌感染"],
    workup: [
      { test: "尿檢試紙＋沉渣顯微鏡檢", purpose: "5 分鐘區分「無害植物色素紅尿」與「真正紅血球血尿／感染」" },
      { test: "腹腔 X 光（必做！）＋超音波", purpose: "兔子鈣結石在 X 光下極清晰，可立刻確認膀胱／腎臟有無結石；超音波同步排查未絕育母兔子宮腫塊" }
    ],
    treatments: [
      { phase: "尿砂與結石處置", detail: "尿砂可透過輸液利尿、飲食降鈣與溫和沖洗改善；實質膀胱結石通常需由特寵外科手術取出並同步檢討高鈣飲食。" },
      { phase: "母兔預防與手術", detail: "強烈建議 6 個月–1 歲預防性絕育；若中老年出現血尿確診子宮腫瘤，術前須拍胸腔 X 光確認有無肺部轉移。" }
    ],
    vetDiscussion: [
      "尿檢確認是真的血尿嗎？需要同步拍 X 光確認有無膀胱結石，以及掃超音波檢查子宮嗎？",
      "目前我餵的牧草、蔬菜與飼料清單，哪一項鈣含量過高需要立刻替換？",
      "如果安排母兔絕育，術前血檢與兔科氣體麻醉／術後止痛流程是如何安排的？"
    ],
    contraindications: [
      "兔子術前「不可像犬貓一樣長時間禁食禁水」（兔子不會嘔吐，長時間禁食反而誘發致命腸胃停滯！）"
    ],
    references: ["BSAVA Manual of Rabbit Medicine — Urogenital Disease", "LafeberVet — Uterine Adenocarcinoma & Urolithiasis in Rabbits"]
  },

  "HAM-H02": {
    title: "倉鼠頰囊脫出、頰囊炎與皮下腫瘤／膿包特寵臨床參考",
    staging: "頰囊脫出屬即刻急症（數小時內恐缺血壞死）｜腫塊需儘早細針採樣（FNA）鑑別膿包 vs 腫瘤",
    homeMetrics: "發現腫塊日期與大小變化照片、體重（精確至 1g）、是否仍正常進食與雙側頰囊是否對稱",
    ddx: ["頰囊阻塞／發炎或外翻脫出", "咬傷或齒根引發之皮下膿包", "乳腺腫瘤／皮膚腫瘤／淋巴瘤", "香腺阻塞發炎（非腫瘤！）"],
    workup: [
      { test: "細針採樣細胞學檢查（FNA）", purpose: "微創快速區分是細菌膿包（需引流＋安全抗生素）還是腫瘤（評估早期切除或安寧）" },
      { test: "氣體麻醉下口腔／頰囊內視鏡檢視", purpose: "安全清理深處黏死異物並評估頰囊黏膜有無壞死" }
    ],
    treatments: [
      { phase: "頰囊脫出急診處置", detail: "氣體麻醉下溫和清洗復位並於外部行經皮固定縫合數日防再脫出；若組織已發黑壞死則評估部分切除。" },
      { phase: "腫塊早期評估", detail: "體況良好且腫塊尚小時，由特寵醫師評估氣麻切除預後最佳；若已高齡無法手術則專注止痛、防磨破感染與營養支持。" }
    ],
    vetDiscussion: [
      "這個硬塊方便做細針採樣確認是膿包還是腫瘤嗎？",
      "如果決定在腫塊還小時手術切除，氣體麻醉與術後保溫止痛的風險評估為何？",
      "若選擇保守安寧照顧，腫塊出現哪些變化（如破皮滲液）需要立刻回診？"
    ],
    contraindications: [
      "嚴禁自行用手強行擠壓頰囊或把脫出肉球硬塞回口中",
      "嚴禁使用盤尼西林類／林可黴素等對鼠類致命之口服抗生素"
    ],
    references: ["LafeberVet — Hamster Cheek Pouch Prolapse & Neoplasia", "Merck Veterinary Manual — Hamsters"]
  },

  "HAM-H03": {
    title: "倉鼠呼吸道感染、皮膚病與寒流偽冬眠特寵臨床參考",
    staging: "呼吸道咔噠喘音進展肺炎極快｜偽冬眠（Torpor）須溫和緩慢回溫 30–60 分鐘並排除低血糖休克",
    homeMetrics: "呼吸異常聲音錄影、室溫紀錄、墊料與浴砂品牌成分、皮膚脫毛擴散照片、體重變化",
    ddx: ["細菌性肺炎／上呼吸道感染", "松木／香氛刺激性氣管炎", "毛囊蟲症 (Demodex)／疥癬蟲／皮黴菌", "腎上腺亢進（庫欣氏症，高齡對稱脫毛）", "寒流偽冬眠或低體溫休克"],
    workup: [
      { test: "皮毛刮片與透明膠帶顯微鏡檢", purpose: "準確找出毛囊蟲、蟎蟲或黴菌孢子，避免盲目外塗造成舔食中毒" },
      { test: "肺部聽診與必要時小型 X 光", purpose: "評估是否已進展為下呼吸道肺炎或高齡心臟擴大積水" }
    ],
    treatments: [
      { phase: "呼吸道與保溫支持", detail: "醫療保溫（24–26°C）、霧化治療搭配鼠類安全抗生素（如 Enrofloxacin / Trimethoprim-Sulfa，須由特寵依克數精算）。" },
      { phase: "皮膚寄生蟲精準處置", detail: "使用極微量精算之鼠安全驅蟲滴劑或抗黴菌療程，同步全面更換無塵紙棉並徹底消毒籠具。" }
    ],
    vetDiscussion: [
      "聽診看起來是上呼吸道過敏刺激，還是已經進展到肺炎需要抗生素與霧化？",
      "脫毛區域的顯微鏡檢有沒有看到毛囊蟲或黴菌？回家需要特別注意隔離與環境消毒嗎？",
      "這次偽冬眠回溫後，需要檢查血糖與排除潛在感染嗎？"
    ],
    contraindications: [
      "偽冬眠絕不可用吹風機熱風或熱水直接高溫猛沖（易致微血管休克死亡）",
      "嚴禁塗抹人用藥膏（倉鼠理毛舔食即中毒）與使用松木／雪松墊料"
    ],
    references: ["LafeberVet — Respiratory & Dermatologic Diseases of Hamsters", "BSAVA Manual of Rodents and Ferrets"]
  },

  "BRD-H03": {
    title: "寵物鳥脂肪肝、痛風與 PBFD 羽喙病鳥科臨床參考",
    staging: "脂肪肝與痛風屬可逆轉／可控制之慢性代謝病｜PBFD 為高傳染性環狀病毒感染（無特效藥，首重隔離檢疫）",
    homeMetrics: "體重、每日主食（瓜子 vs 滋養丸比例）、鳥便三色照片（特別注意尿酸鹽是否變黃綠）、嘴喙修剪頻率與掉羽照片",
    ddx: ["慢性脂肪肝（Hepatic Lipidosis）", "關節型／內臟型痛風", "PBFD 鸚鵡喙羽症 (Circovirus)／APV 多瘤病毒", "重金屬（鋅／鉛）慢性中毒", "甲狀腺或營養不良羽質異常"],
    workup: [
      { test: "鳥類血檢生化（膽汁酸 Bile Acids、AST、尿酸 Uric Acid）", purpose: "膽汁酸是評估鳥類肝功能最準確指標；尿酸值直接評估腎臟與痛風風險" },
      { test: "PBFD / APV 雙病毒 PCR 檢測＋重金屬 X 光排查", purpose: "新鳥入群與異常掉羽必查！X 光可同步檢查消化道有無誤食金屬碎屑" }
    ],
    treatments: [
      { phase: "脂肪肝與痛風管理", detail: "在鳥醫指導下循序漸進將高油瓜子轉換為無染色滋養丸＋蔬果，搭配護肝支持（如水飛薊素／乳果糖）與增加運動飲水。" },
      { phase: "PBFD 陽性隔離與支持", detail: "嚴格與其他健康鳥完全隔離（含換衣洗手消毒），著重營養支持、保溫與預防二次細菌黴菌感染。" }
    ],
    vetDiscussion: [
      "嘴喙過長與黃綠尿酸的情況，建議抽血測膽汁酸與尿酸來評估肝腎功能嗎？",
      "想幫鳥寶從瓜子戒斷轉吃滋養丸，有沒有安全不讓鳥餓到的漸進轉換步驟？",
      "新鳥入家前建議做哪幾項基礎病毒 PCR（如 PBFD / APV / 披衣菌）？"
    ],
    contraindications: [
      "轉換飲食時絕不可「直接收走瓜子硬餓鳥」（小鳥餓 24 小時就會低血糖休克！）",
      "避免生鏽鍍鋅籠與劣質金屬玩具（慢性鋅／鉛中毒元兇）"
    ],
    references: ["Harrison's Clinical Avian Medicine — Hepatic & Viral Diseases", "LafeberVet — PBFD & Fatty Liver Disease"]
  },

  "TRT-H03": {
    title: "陸龜膀胱尿酸結石、隆背與腸胃寄生蟲爬蟲臨床參考",
    staging: "膀胱結石依大小決定非侵入沖洗／內視鏡碎石或腹甲開窗手術｜隆背不可逆但可透過環境高濕止惡化",
    homeMetrics: "最後一次排軟尿酸日期、每週泡澡頻率、環境溫濕度實測值、主食葉菜清單與新鮮糞便樣本",
    ddx: ["膀胱尿酸結石 (Urolithiasis)", "腸胃道鞭毛蟲／原蟲／線蟲寄生蟲", "環境乾燥高蛋白所致金字塔隆背", "腎衰竭／痛風", "母龜卡蛋"],
    workup: [
      { test: "背腹向爬蟲 X 光（DV View）", purpose: "尿酸結石在 X 光下清晰可見，能精準測量結石尺寸與位置決定治療方式" },
      { test: "新鮮糞便直接抹片與浮游法", purpose: "排查原蟲、蟯蟲等寄生蟲（新龜健檢必做項目！）" }
    ],
    treatments: [
      { phase: "結石處理與補水", detail: "小型近泄殖腔結石可由爬蟲醫師於麻醉下內視鏡夾取／碎石；巨大結石則需評估外科手術，並全面建立泡澡補水與低草酸高纖飲食。" },
      { phase: "寄生蟲精準驅蟲", detail: "由爬蟲獸醫依體重精算安全驅蟲藥與療程，並同步高溫清潔底材避免反覆感染。" }
    ],
    vetDiscussion: [
      "X 光看到的結石大小有機會透過補水泡澡排出，還是需要內視鏡或手術處理？",
      "糞檢結果需要驅蟲嗎？驅蟲期間的底材清潔與重複投藥時間怎麼配合？",
      "我的陸龜目前環境濕度與主食清單，該怎麼微調才能避免再長新結石或繼續隆背？"
    ],
    contraindications: [
      "嚴禁自行將犬貓驅蟲藥（如 Ivermectin 對陸龜具劇烈致命神經毒性！）餵給烏龜！"
    ],
    references: ["Mader's Reptile Medicine — Chelonian Urolithiasis", "LafeberVet — Tortoise Bladder Stones & Parasites"]
  },

  "GCK-H03": {
    title: "守宮脫肛、卡蛋（濾泡滯留）與維生素過量中毒臨床參考",
    staging: "脫肛屬分秒必爭急症（暴露組織極快乾枯壞死）｜濾泡滯留／卡蛋須影像學確認卵殼鈣化狀態",
    homeMetrics: "脫肛發現時間、是否已持續生理食鹽水保濕、腹部透光白點照片、鈣粉／D3／綜合維生素每週沾粉表",
    ddx: ["泄殖腔／直腸或公守宮半陰莖脫出", "母守宮濾泡滯留（卵泡未排卵硬化）或卡蛋", "腸阻塞／寄生蟲用力過度", "維生素 A/D 過量中毒", "低血鈣（誘發卡蛋無力）"],
    workup: [
      { test: "腹腔超音波與爬蟲 X 光", purpose: "清晰區分母守宮是正常發育濾泡、濾泡滯留還是已鈣化卡蛋，決定觀察、內科助產或手術" },
      { test: "脫出組織活性評估＋糞檢", purpose: "確認脫出器官種類與血流活性，並找出用力過度的底層原因（寄生蟲／便秘／缺鈣）" }
    ],
    treatments: [
      { phase: "脫肛急診處置", detail: "高滲糖水消腫後於麻醉下溫和復位並暫時荷包縫合；若為半陰莖壞死可手術切除（不影響排尿生命）。" },
      { phase: "濾泡滯留／卡蛋處置", detail: "提供合適產卵濕盒＋補鈣輸液，若確診頑固滯留或卡蛋則由爬蟲外科評估摘除，避免卵黃性腹膜炎。" }
    ],
    vetDiscussion: [
      "脫出的組織目前活性還好嗎？復位縫合後回家觀察排便需要注意什麼？",
      "超音波看母守宮肚子裡的蛋／濾泡有鈣化或滯留風險嗎？再等多久沒生需要介入？",
      "依照我目前的飼養方式（有無 UVB），純鈣、D3 與綜合維生素建議的週輪替表怎麼排最安全？"
    ],
    contraindications: [
      "脫肛時嚴禁用衛生紙乾擦或強行硬塞，務必保持無菌生理食鹽水濕潤直奔醫院",
      "切勿每天高劑量疊加多種含維生素 A/D 營養粉"
    ],
    references: ["LafeberVet — Cloacal Prolapse & Dystocia in Leopard Geckos", "Mader's Reptile Medicine and Surgery"]
  }
});


// Phase 3+ Exotic Species Clinical Overlay — 天竺鼠、蜜袋鼯、刺蝟、角蛙（8 組臨床參考與醫病溝通）
Object.assign(window.PET_CLINICAL, {
  "GNP-H01": {
    title: "天竺鼠維生素 C 缺乏症（壞血病）與腸胃停滯特寵臨床參考",
    staging: "天竺鼠需每日外源維生素 C（維持量 10–30 mg/kg/day；壞血病治療期由獸醫評估高劑量補充）",
    homeMetrics: "每日體重（精確至 5g）、最後吃草與排便時間、平日補充維 C 來源（是否僅靠飼料／水瓶）、有無關節腫痛拖行",
    ddx: ["維生素 C 缺乏症 (Hypovitaminosis C / Scurvy)", "腸胃道停滯 (GI Stasis) 或急性胃鼓脹 (Bloat)", "臼齒牙橋咬合不正 (Malocclusion)", "脊椎／關節外傷（常見於誤用跑輪或摔落）", "敗血性關節炎"],
    workup: [
      { test: "腹腔與四肢 X 光＋口腔耳鏡檢查", purpose: "排除急性胃腸鼓脹／阻塞、檢查關節骨骺變化（壞血病特徵）並排查下排臼齒是否形成牙橋壓住舌頭" },
      { test: "理學觸診與體溫量測", purpose: "評估脫水、低體溫休克風險與腹部鼓氣張力" }
    ],
    treatments: [
      { phase: "壞血病急救與逆轉", detail: "由特寵醫師給予安全劑量之注射或口服維生素 C、天竺鼠安全止痛藥（如 Meloxicam）與軟墊防壓，多數 1–2 週顯著改善。" },
      { phase: "停滯與牙橋處置", detail: "排除急性阻塞後給予皮下輸液、促蠕動支持與草粉灌食；若確診臼齒牙橋則於氣體麻醉下安全修磨。" }
    ],
    vetDiscussion: [
      "X 光看目前有急性胃鼓脹或關節骨骼異常嗎？口腔裡臼齒有沒有長出牙橋？",
      "治療期間建議每天直接口服多少毫克的維生素 C，康復後日常維持量是多少？",
      "回家輔助灌食草粉的頻率與單次安全量為何？若幾小時沒排便需立刻回診？"
    ],
    contraindications: [
      "嚴禁口服盤尼西林類／林可黴素／克林黴素等對天竺鼠盲腸具致命毒性之抗生素",
      "未照 X 光排除急性胃鼓脹／阻塞前，切忌自行硬灌草粉"
    ],
    references: ["LafeberVet — Hypovitaminosis C & GI Stasis in Guinea Pigs", "BSAVA Manual of Rodents and Ferrets"]
  },

  "GNP-H02": {
    title: "天竺鼠肺炎、膀胱結石與腳底炎特寵臨床參考",
    staging: "呼吸道分泌物進展至肺炎極快｜膀胱結石（多為碳酸鈣／草酸鈣）極易阻塞細小尿道屬外科急症",
    homeMetrics: "排尿哀鳴與血尿照片、呼吸囉音影片、是否與兔子同住、墊料材質與腳底紅腫照片",
    ddx: ["細菌性肺炎（Bordetella bronchiseptica / Streptococcus）", "膀胱或尿道鈣結石 (Urolithiasis)", "細菌性膀胱炎", "腳底炎 (Pododermatitis / Bumblefoot)", "未絕育母鼠卵巢囊腫"],
    workup: [
      { test: "胸腹腔 X 光（必查！）", purpose: "同時評估肺部浸潤（肺炎）與膀胱／尿道高密度鈣結石（天竺鼠結石在 X 光下極為清晰）" },
      { test: "尿檢與必要時細菌培養", purpose: "確認血尿與感染並挑選對天竺鼠盲腸安全之有效抗生素" }
    ],
    treatments: [
      { phase: "肺炎與結石處置", detail: "肺炎需氧氣／霧化支持＋天竺鼠安全抗生素（如 Enrofloxacin / TMS）；實質膀胱結石多需特寵外科取出並同步調整低鈣飲食與水分。" },
      { phase: "腳底炎分級護理", detail: "依潰瘍深度給予止痛、安全抗生素、局部軟敷料包紮與全面改鋪乾爽厚搖粒絨墊。" }
    ],
    vetDiscussion: [
      "X 光看到的是膀胱結石還是尿砂？位置有沒有卡在尿道需要緊急手術？",
      "這次針對肺炎開立的抗生素確定對天竺鼠腸胃安全嗎？需要搭配益生菌或霧化嗎？",
      "如果母鼠腰側對稱禿毛，建議順便掃個腹超確認有沒有卵巢囊腫嗎？"
    ],
    contraindications: [
      "嚴禁將天竺鼠與兔子合養（兔子常無症狀帶原對天竺鼠致命的博德氏菌）",
      "絕對禁止使用 Penicillins / Amoxicillin / Clindamycin 等危險口服抗生素"
    ],
    references: ["BSAVA Manual of Rodents and Ferrets — Guinea Pigs", "Merck Veterinary Manual — Diseases of Guinea Pigs"]
  },

  "SGL-H01": {
    title: "蜜袋鼯低血鈣後肢癱瘓（MBD / NSHP）特寵臨床參考",
    staging: "營養性繼發副甲狀腺機能亢進（NSHP）：早期爬慢滑落 → 中期後肢無力拖行 → 重度抽搐／脊椎與長骨病理性骨折",
    homeMetrics: "過去 3–6 個月詳細每日飲食清單（水果、蟲類、是否用科學食譜）、發作時間、活動影片與體重",
    ddx: ["營養性低血鈣代謝性骨病 (MBD / NSHP)", "高處墜落外傷性脊椎骨折", "低血糖休克", "腦炎／神經感染"],
    workup: [
      { test: "全身高解析度 X 光", purpose: "評估長骨與脊椎骨密度（骨皮質變薄）、排查是否有隱性病理性骨折或脊椎壓迫" },
      { test: "血檢離子鈣（iCa）與磷（P）", purpose: "確認急性低血鈣危象程度，指導鈣劑注射與口服劑量" }
    ],
    treatments: [
      { phase: "急診穩定與限動", detail: "注射／口服鈣劑矯正低血鈣、安全止痛，並立刻移入「低矮平坦軟休養箱」嚴格禁止攀爬數週防再骨折。" },
      { phase: "飲食徹底重建", detail: "永久戒除純水果與高磷麵包蟲，嚴格轉為鈣磷比 ~2:1 之國際驗證科學食譜（BML / HPW / TPG）。" }
    ],
    vetDiscussion: [
      "X 光看目前骨密度流失嚴重嗎？脊椎或大腿骨有沒有已經骨折的地方？",
      "休養期低矮平坦箱要維持幾週？口服鈣劑與止痛藥的餵食節奏怎麼配合？",
      "醫師最推薦我們家之後長期採用哪一套科學食譜（如 BML / HPW）來避免復發？"
    ],
    contraindications: [
      "治療期間絕不可放回高挑鐵絲籠攀爬（脆骨極易再次骨折導致永久癱瘓！）",
      "不可再餵食高磷麵包蟲與單一水果餐"
    ],
    references: ["LafeberVet — Nutritional Osteodystrophy (MBD) in Sugar Gliders", "BSAVA Manual of Exotic Pets — Sugar Gliders"]
  },

  "SGL-H02": {
    title: "蜜袋鼯牙周膿包、自殘與腸胃脫水特寵臨床參考",
    staging: "自殘（咬尾／咬生殖器）與嚴重水瀉脫水皆屬當日急症；首重戴防咬頭套＋排查底層疼痛",
    homeMetrics: "發現臉腫／自殘／水瀉時間、體重、是否單獨飼養、有無絕育、新鮮糞便樣本",
    ddx: ["牙周炎與牙根骨髓炎膿包 (Lumpy Jaw)", "疼痛或孤單壓力所致自殘症候群", "賈第鞭毛蟲／球蟲／細菌性腸炎", "公蜜泄殖腔／陰莖脫出", "生鏽籠具重金屬中毒"],
    workup: [
      { test: "麻醉下口腔檢查＋頭顱 X 光", purpose: "評估臉頰膿包對應之病變牙根與下顎骨侵蝕範圍" },
      { test: "新鮮糞便抹片／浮游法＋尿檢", purpose: "排查賈第鞭毛蟲與下泌尿道感染（常見誘發公蜜自殘的隱藏疼痛源！）" }
    ],
    treatments: [
      { phase: "自殘與脫出急診", detail: "清創止痛消炎、配戴特寵客製防咬頭套（E-collar），若為未絕育公蜜反覆自殘生殖器，穩定後強烈建議絕育。" },
      { phase: "膿包與腸炎處置", detail: "牙根膿包須切開引流／拔牙＋安全抗生素；水瀉須溫熱皮下輸液防低血糖休克並依糞檢驅蟲。" }
    ],
    vetDiscussion: [
      "這次自殘／狂舔有沒有先排查泌尿道感染、寄生蟲或牙痛等生理疼痛源？",
      "臉頰膿包需要做牙科 X 光與清創拔牙嗎？術後軟食該怎麼準備？",
      "如果公蜜已經出現發情焦慮自殘，穩定後建議安排絕育嗎？"
    ],
    contraindications: [
      "絕不可自己擠破臉頰膿包或塗抹人用藥膏（舔食中毒）",
      "嚴禁餵食葡萄、洋蔥、大蒜、巧克力、酪梨與使用易抽絲舊毛巾睡袋"
    ],
    references: ["LafeberVet — Sugar Glider Self-Mutilation & Dental Disease", "Merck Veterinary Manual — Sugar Gliders"]
  },

  "HDG-H01": {
    title: "刺蝟低溫休克（冬眠試圖）與搖晃症（WHS）特寵臨床參考",
    staging: "突發低溫搖晃先當「冬眠試圖」急救回溫｜WHS 須以臨床排除法鑑別所有可治神經／耳部病因",
    homeMetrics: "發病當下箱內實測溫度、肚子摸起來是否冰冷、步態搖晃影片、持續天數與體重變化",
    ddx: ["低溫休克（冬眠試圖，室溫 < 22°C）", "搖晃刺蝟症候群 (WHS，進行性脫髓鞘神經病變)", "細菌性中耳／內耳炎", "脊椎腫瘤／椎間盤壓迫或關節炎", "低血糖／脂肪肝／腳趾纏毛劇痛"],
    workup: [
      { test: "完整理學與神經學檢查＋耳鏡（常需短暫氣體麻醉！）", purpose: "刺蝟遇檢常捲成刺球，安全短暫氣麻能徹底檢查耳道、口腔、腳趾與神經反射" },
      { test: "血檢（血糖／肝腎）與必要時 X 光", purpose: "排除脂肪肝、低血糖、關節炎、骨骼腫瘤或中耳鼓泡病變" }
    ],
    treatments: [
      { phase: "冬眠試圖急救", detail: "30–60 分鐘極緩慢回溫、溫熱皮下輸液矯正低血糖與脫水，並永久改善 24–28°C 無光陶瓷燈恆溫系統。" },
      { phase: "WHS 支持與安寧", detail: "排除可治病因後，專注全平面防摔改造、止痛抗發炎支持、溫熱軟食與生活品質管理。" }
    ],
    vetDiscussion: [
      "這次步態搖晃在氣麻檢查與排除低溫後，有沒有中耳炎、關節炎或腫瘤的可能？",
      "目前血檢看血糖與肝指數正常嗎？需要補液或支持治療嗎？",
      "如果最終高度懷疑是 WHS，居家無障礙改造與止痛保養建議怎麼規劃？"
    ],
    contraindications: [
      "低溫僵硬絕不可用吹風機高溫猛吹或直接泡熱水（恐致末梢血管驟擴休克死亡）"
    ],
    references: ["LafeberVet — Wobbly Hedgehog Syndrome & Torpor", "BSAVA Manual of Exotic Pets — African Pygmy Hedgehogs"]
  },

  "HDG-H02": {
    title: "刺蝟蟎蟲皮膚病、高發口腔／子宮腫瘤與脂肪肝特寵臨床參考",
    staging: "3 歲以上刺蝟腫瘤盛行率極高（尤以口腔鱗狀上皮癌與母刺子宮腫瘤為大宗）；早發現早評估手術最關鍵",
    homeMetrics: "體重曲線、能否完整捲球（胖瘦指標）、掉刺起屑部位照片、有無血尿或吃飼料掉渣",
    ddx: ["外寄生蟲蟎蟲 (Caparinia tripilis)／皮黴菌", "口腔鱗狀上皮癌／牙周炎", "未絕育母刺子宮內膜息肉／腺癌", "肥胖性脂肪肝 (Hepatic Lipidosis)", "腳趾細線纏繞壞死"],
    workup: [
      { test: "皮膚刮片顯微鏡檢", purpose: "確診蟎蟲或黴菌孢子，給予精準安全驅蟲劑量" },
      { test: "氣麻下口腔檢查＋腹腔超音波／血檢", purpose: "高齡刺蝟血尿或拒食必查！快速偵測子宮腫瘤、口腔腫塊與肝指數異常" }
    ],
    treatments: [
      { phase: "蟎蟲與脂肪肝管理", detail: "特寵精算刺蝟安全驅蟲滴劑（如 Selamectin）＋環境徹底換洗；脂肪肝須積極營養支持與長期低脂控體重。" },
      { phase: "腫瘤早期手術或緩和", detail: "子宮腫瘤早期摘除（OHE）預後佳；口腔腫瘤依侵犯範圍評估切除或積極止痛與溫軟泥安寧照護。" }
    ],
    vetDiscussion: [
      "皮膚刮片確認是蟎蟲還是黴菌？點完滴劑後多久需要再補點第二次斷根？",
      "老母刺血尿做腹超看到子宮腫瘤嗎？目前體況適合安排摘除手術嗎？",
      "目前體重會不會過胖有脂肪肝風險？主食脂肪百分比建議控制在幾 % 以下？"
    ],
    contraindications: [
      "嚴禁自行使用犬貓除蚤滴劑（如 Permethrin / Fipronil）或精油洗劑",
      "勿將麵包蟲／大麥蟲當主食（高脂高磷致脂肪肝與缺鈣）"
    ],
    references: ["LafeberVet — Neoplasia, Mites & Hepatic Lipidosis in Hedgehogs", "Merck Veterinary Manual — Hedgehogs"]
  },

  "FRG-H01": {
    title: "角蛙紅腿病（敗血症）、全身水腫與脫肛兩棲臨床參考",
    staging: "紅腿病與全身水腫均屬高致命兩棲急症；90% 源自水質氨毒／餘氯與溫度失衡，須醫療＋環境同步修正",
    homeMetrics: "箱底大腿內側紅斑照片、水腫天數與排尿後是否消退、使用水源（是否除氯）、實測溫度與最後排便日期",
    ddx: ["細菌性敗血症（紅腿病：Aeromonas / Pseudomonas 等）", "腎衰竭／淋巴心衰竭致全身水腫 (Edema)", "水質氨毒／餘氯／清潔劑經皮中毒", "壺菌感染 (Chytridiomycosis)", "泄殖腔脫肛或吐胃"],
    workup: [
      { test: "皮膚黏液抹片／細菌培養＋水質檢測", purpose: "鑑別細菌性敗血與壺菌，挑選兩棲安全抗生素與藥浴方案" },
      { test: "體腔液體評估／X 光（針對水腫與便秘）", purpose: "區分腹水性質、評估有無吞土腸阻塞壓迫導致脫肛" }
    ],
    treatments: [
      { phase: "紅腿與水腫急診", detail: "潔淨除氯／兩棲等滲林格氏液（Amphibian Ringer's）藥浴穩定滲透壓，搭配兩棲獸醫精算之注射或外浴抗生素。" },
      { phase: "脫肛處置", detail: "無菌高滲液消腫後溫和復位並暫時縫合固定，同時排查並排除腸阻塞或寄生蟲誘因。" }
    ],
    vetDiscussion: [
      "目前大腿發紅與水腫評估是細菌性紅腿病、腎臟問題還是水質中毒？",
      "回家照護需要使用哪種除氯水源或兩棲林格氏液泡澡？藥浴濃度與時間怎麼抓？",
      "脫肛復位後需要禁食幾天？之後餵食與底材該怎麼調整避免復發？"
    ],
    contraindications: [
      "嚴禁自行拿針戳破角蛙水腫（必致感染休克死亡！）",
      "嚴禁使用含洗碗精／肥皂的盒子、未除氯自來水或徒手（未戴無粉濕手套）接觸病蛙"
    ],
    references: ["LafeberVet — Red-Leg Syndrome & Edema in Amphibians", "Wright & Whitaker — Amphibian Medicine and Captive Husbandry"]
  },

  "FRG-H02": {
    title: "角蛙腸阻塞、缺鈣 MBD 軟下巴與角膜脂質沉積臨床參考",
    staging: "吞土阻塞久拖易致腸壞死或脫肛｜MBD 軟下巴早期補鈣可穩住｜角膜眼霧多與高脂肥胖相關",
    homeMetrics: "使用底材種類（生化棉 vs 椰土）、最後一次正常排便日期、主食種類（有無常餵乳鼠／大麥蟲）與沾粉頻率",
    ddx: ["誤食底材腸阻塞 (Impaction)", "代謝性骨病 (MBD / 軟下巴微笑嘴)", "角膜脂質沉積症 (Corneal Lipidosis) 與脂肪肝", "慢性皮膚化學刺激／餘氯中毒"],
    workup: [
      { test: "兩棲 X 光（排查底材阻塞與骨密度）", purpose: "確認消化道內是否有積沙石頭阻塞，並評估上下顎與四肢骨質脫鈣程度" },
      { test: "眼科檢查與體況評估", purpose: "區分角膜白霧是高脂飲食脂質沉積還是外傷性角膜潰瘍" }
    ],
    treatments: [
      { phase: "阻塞處置", detail: "輕度便秘可於獸醫指導下以 27–28°C 除氯溫淺水浴誘導排便；嚴重硬石阻塞則須由兩棲爬蟲獸醫評估內視鏡或外科處理。" },
      { phase: "MBD 與眼霧管理", detail: "立即停止單一高磷活餌與高脂乳鼠，改餵均衡角蛙專用糧＋規律沾鈣／維生素並拉長成蛙餵食間隔至 7–14 天減重。" }
    ],
    vetDiscussion: [
      "X 光看肚子裡的硬塊是單純宿便還是吞入底材阻塞？現在適合先溫水浴觀察還是需要介入？",
      "下巴變軟的 MBD 需要額外給予口服液態鈣嗎？以後沾鈣粉的頻率建議怎麼抓？",
      "眼睛白霧如果是脂質沉積，戒掉乳鼠改低脂主食後有機會停止惡化嗎？"
    ],
    contraindications: [
      "切勿用力按壓捏擠角蛙腹部試圖擠出大便（極易捏破脆弱內臟！）",
      "嚴禁在飼養盒周圍使用酒精噴霧、殺蟲劑或芳香劑"
    ],
    references: ["LafeberVet — Pacman Frog Care & Diseases", "Merck Veterinary Manual — Diseases of Amphibians"]
  }
});


// Phase 4 Exotic Species Clinical Overlay — 雪貂 (FRT) 與 龍貓 (CHN)
Object.assign(window.PET_CLINICAL, {
  "FRT-H01": {
    title: "雪貂胰島素瘤、腎上腺疾病與異物阻塞特寵臨床參考",
    staging: "雪貂血糖 < 60–70 mg/dL 高度提示胰島素瘤｜公貂腎上腺病合併攝護腺腫大尿閉屬即刻導尿急症",
    homeMetrics: "發呆抓嘴／抽搐發作時間、最後進食與排便性狀（有無鉛筆細黑便）、尾背掉毛範圍、公貂排尿是否順暢",
    ddx: ["胰島素瘤 (Insulinoma / 胰臟 β 細胞腫瘤)", "腎上腺皮質增生／腫瘤 (Adrenal Disease)", "橡膠／泡棉消化道異物阻塞", "擴張型心肌病 (DCM) 或淋巴癌", "人類流感病毒感染"],
    workup: [
      { test: "空腹（3–4h，勿過久！）血糖量測＋血檢生化", purpose: "確診低血糖（< 60–70 mg/dL）與評估肝腎；切勿對懷疑胰島素瘤雪貂禁食超過 4 小時！" },
      { test: "腹腔超音波與胸腹腔 X 光", purpose: "檢查腎上腺大小、公貂攝護腺囊腫、胰臟結節與消化道橡膠異物阻塞" }
    ],
    treatments: [
      { phase: "胰島素瘤長期控糖", detail: "依特寵評估手術切除或長期內科用藥（如 Prednisolone ± Diazoxide），搭配每 4–6 小時高蛋白無碳水肉泥。" },
      { phase: "腎上腺病與阻塞處置", detail: "腎上腺病首選皮下植入 Deslorelin（Suprelorin）緩釋晶片；橡膠異物阻塞則需緊急內視鏡或開腹手術取出。" }
    ],
    vetDiscussion: [
      "這次測得的血糖數值是多少？目前建議內科藥物控制還是評估手術？",
      "公雪貂掉毛合併排尿困難，腹超有看到腎上腺與攝護腺腫大嗎？適合植入 Suprelorin 晶片嗎？",
      "回家萬一又發生低血糖抽搐，急救塗蜂蜜後下一步的復健餵食與回診標準是什麼？"
    ],
    contraindications: [
      "嚴禁對雪貂長時間禁食（> 4 小時恐直接誘發致命低血糖休克）",
      "禁止餵食人用止痛藥（普拿疼／NSAIDs）、葡萄、洋蔥與含糖澱粉點心"
    ],
    references: ["LafeberVet — Ferret Insulinoma & Adrenal Disease", "BSAVA Manual of Rodents and Ferrets"]
  },

  "CHN-H01": {
    title: "龍貓熱衰竭中暑、急性胃脹氣（Bloat）與齒科牙根特寵臨床參考",
    staging: "中暑（耳紅流涎）與急性胃脹氣（腹硬停便）均屬高死亡率特寵急症；齒科牙根延伸需靠影像學分期",
    homeMetrics: "發病當下室溫與濕度、最後排便時間與便便大小照片、是否誤食果乾堅果、有無流淚或下巴潮濕",
    ddx: ["急性熱衰竭中暑 (Heatstroke，室溫 > 27°C)", "急性胃腸鼓脹 (Bloat) 或腸胃停滯", "臼齒牙刺與牙根過度延伸 (Elongated Tooth Roots)", "皮黴菌感染 (Trichophyton mentagrophytes)", "公龍貓毛環纏繞 (Hair Ring)"],
    workup: [
      { test: "腹腔 X 光（脹氣急診）與頭顱 X 光／CT（齒科）", purpose: "確認胃腸積氣嚴重度與阻塞風險；頭顱影像是評估牙根有無穿刺鼻淚管或下顎骨的黃金標準" },
      { test: "皮膚伍氏燈與黴菌培養／顯微鏡檢", purpose: "確診人畜共通皮黴菌感染並規劃口服／外用安全療程" }
    ],
    treatments: [
      { phase: "中暑與脹氣急診", detail: "漸進安全降溫、溫熱輸液支持、積極止痛、胃腸減壓評估；未排除阻塞前切忌盲目灌食草粉。" },
      { phase: "齒科與黴菌長期管理", detail: "氣麻下專用器械修磨牙刺、長期止痛追蹤；皮黴菌須完成完整療程並丟棄受汙染木屋＋除濕至 40–50%。" }
    ],
    vetDiscussion: [
      "腹腔 X 光看是單純停滯還是危險的急性胃鼓脹（Bloat）？現在可以開始灌草粉嗎？",
      "頭顱 X 光看臼齒牙根有往鼻淚管或下顎骨延伸嗎？之後建議隔幾個月定期修磨？",
      "皮黴菌療程需要吃藥幾週？家裡其他寵物與家人接觸時該如何防護消毒？"
    ],
    contraindications: [
      "嚴禁用水幫龍貓洗澡或在中暑時直接浸冰水（致休克與黴菌惡化）",
      "嚴禁口服盤尼西林類／林可黴素等對龍貓盲腸具致命毒性之抗生素"
    ],
    references: ["LafeberVet — Chinchilla Dental Disease, Bloat & Heatstroke", "BSAVA Manual of Rodents and Ferrets"]
  }
});
