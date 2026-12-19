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
