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
