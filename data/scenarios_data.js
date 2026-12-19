// 全 8 大物種真實突發情境拆解資料庫（scenarios.html）
window.SCENARIO_CARDS = [
  {
    id: "SC-DOG-01",
    species: "DOG",
    badge: "🐶 狗・急性毒物急診",
    urgency: "red",
    title: "狗狗趁沒注意咬破包包，偷吃了 3 顆無糖口香糖（或 2 顆葡萄）！",
    quote: "「牠現在看起來還活蹦亂跳的，應該只是甜食而已，多喝水排掉就好了吧？」",
    verdict: "🔴 判定：最高等級毒物急診（黃金處置窗 1–2 小時，不可觀望！）",
    summary: "無糖口香糖常含「木糖醇（Xylitol）」，狗狗吃下後 15–60 分鐘內會引發胰島素暴衝導致致命低血糖昏迷抽搐，高劑量更會造成急性肝壞死；葡萄／葡萄乾則對狗沒有安全劑量，微量即可能引發急性腎衰竭。",
    steps: [
      "① 立刻拍下口香糖／包裝背面的「成分表」確認是否含木糖醇（Xylitol / Birch Sugar）與估計吃下顆數。",
      "② 記下狗狗精確體重與誤食時間，立刻致電並前往 24 小時急診醫院。",
      "③ 切勿自行灌鹽水或牛奶催吐！在安全窗口內由獸醫注射專用催吐劑、監測血糖與輸液護肝護腎。"
    ],
    links: [
      { label: "→ 看犬急症與毒物卡", url: "health.html#DOG/DOG-H01", kind: "card" },
      { label: "🩺 毒物急診臨床參考", url: "health.html#DOG/DOG-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-DOG-02",
    species: "DOG",
    badge: "🐶 狗・神經骨科急診",
    urgency: "red",
    title: "臘腸／柯基跳下沙發後突然弓背發抖、抱起來慘叫，後腳走路像喝醉拖地！",
    quote: "「是不是扭到腳或肚子痛？我先幫牠揉一揉背、餵半顆家裡止痛藥睡一覺看看？」",
    verdict: "🔴 判定：高度懷疑椎間盤突出（IVDD）脊髓壓迫——立刻嚴格籠休送醫！",
    summary: "長背犬與小型犬跳躍落地極易誘發椎間盤突出。後腳交叉打結、腳背翻折拖地代表本體感覺已受損，若進展至深層痛覺喪失，24–48 小時內是保住行走能力的最後黃金窗！",
    steps: [
      "① 立刻限制在平坦小籠或推車內「嚴格籠休」，禁止再走動、跳躍或爬樓梯。",
      "② 抱起時雙手平行托住胸口與臀部維持脊椎呈一直線，絕不可揉背按摩或餵人用止痛藥！",
      "③ 儘速送醫評估神經學 Grade 1–5 分級，必要時安排 MRI 與減壓手術。"
    ],
    links: [
      { label: "→ 看 IVDD 脊椎專卡", url: "health.html#DOG/DOG-H03", kind: "card" },
      { label: "🎚 IVDD 5 級神經光譜尺", url: "health.html#DOG/DOG-H03?tab=scale", kind: "visual" },
      { label: "🩺 神經外科臨床溝通", url: "health.html#DOG/DOG-H03?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-CAT-01",
    species: "CAT",
    badge: "🐱 貓・急性中毒急診",
    urgency: "red",
    title: "家裡收到一束百合花，貓咪把鼻頭湊過去沾到一點花粉並舔掉了！",
    quote: "「牠沒有吃花瓣，只是鼻子沾到黃黃的花粉舔了兩下，現在還很活潑，應該明天再觀察就好吧？」",
    verdict: "🔴 判定：最高等級急診（黃金輸液搶救期 18 小時內，絕不可等明天！）",
    summary: "百合科植物全株、花粉甚至花瓶水對貓皆具劇烈腎毒性，舔進微量花粉即可引發不可逆的急性無尿型腎衰竭。拖到出現嘔吐嗜睡時，腎小管往往已嚴重壞死。",
    steps: [
      "① 立刻用溫水與溫和洗劑徹底洗淨貓咪臉部與毛髮上的殘留花粉，避免繼續舔食。",
      "② 拍下花束照片確認品種並立刻把花束移出家中。",
      "③ 切勿自行灌鹽水或雙氧水催吐！立刻前往 24 小時醫院評估住院靜脈輸液 48 小時並連續追蹤腎指數。"
    ],
    links: [
      { label: "→ 看貓毒物心智圖", url: "health.html#CAT/CAT-H05", kind: "card" },
      { label: "📊 急／慢性毒物矩陣", url: "health.html#CAT/CAT-H05?tab=matrix", kind: "visual" },
      { label: "🩺 急診臨床參考", url: "health.html#CAT/CAT-H05?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-CAT-02",
    species: "CAT",
    badge: "🐱 貓・24-48h 猝死急症",
    urgency: "red",
    title: "公貓一小時內跑了 6 次貓砂盆、用力拱背哀嚎，卻完全沒有尿塊！",
    quote: "「牠蹲在砂盆一直用力拉不出來，應該是便秘了吧？餵一點化毛膏明天再看？」",
    verdict: "🔴 判定：極高度懷疑致命「尿道阻塞（尿閉）」——立刻急診導尿！",
    summary: "公貓尿道細長，許多飼主把「尿閉用力蹲」誤當成便秘而延誤送醫！完全尿不出來超過 24–48 小時就會引發急性腎衰與致命高血鉀，導致心律不整心跳停止。",
    steps: [
      "① 立刻確認砂盆最後一次看到正常大小尿塊的時間。",
      "② 絕對不要用力按壓或擠壓貓咪脹硬的腹部／膀胱（恐致膀胱破裂！）。",
      "③ 立刻送 24 小時動物醫院測血鉀、做心電圖並安全鎮靜導尿減壓。"
    ],
    links: [
      { label: "→ 看尿閉與 HCM 專卡", url: "health.html#CAT/CAT-H02", kind: "card" },
      { label: "🎚 排尿急診紅綠燈", url: "health.html#CAT/CAT-H02?tab=scale", kind: "visual" },
      { label: "🩺 急診導尿臨床參考", url: "health.html#CAT/CAT-H02?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-CAT-03",
    species: "CAT",
    badge: "🐱 貓・忍痛與高齡誤判",
    urgency: "orange",
    title: "12 歲老貓最近不跳沙發、躲在床底呼嚕，背上的毛還油膩結塊了",
    quote: "「牠在床底還有在呼嚕，應該只是年紀大愛睡覺吧？不過這兩天耳朵一直往外壓、眼睛瞇瞇的…」",
    verdict: "🟠 判定：高齡退化性關節炎或內科疼痛警訊（呼嚕不能排除生病！）",
    summary: "呼嚕聲具有自我鎮痛作用，貓咪在忍劇痛時也會呼嚕！不跳高＋背毛打結（彎腰轉身理毛會痛）＋耳朵外翻瞇眼（符合 FGS 疼痛表情量表 ≥ 4 分），代表牠正在默默承受明確疼痛。",
    steps: [
      "① 在貓安靜休息時，正面平視拍下 10 秒臉部與呼吸影片（貓到醫院會緊張藏痛，居家影片最準）。",
      "② 預約門診安排高齡四合一檢查（血檢＋SDMA＋甲狀腺 TT4＋血壓）與關節疼痛評估。",
      "③ 家裡立刻換成低入口大砂盆，沙發與床邊增設寵物階梯。"
    ],
    links: [
      { label: "→ 看呼嚕與忍痛圖卡", url: "behavior.html#CAT/CAT-B02", kind: "card" },
      { label: "🎚 FGS 疼痛分級尺", url: "behavior.html#CAT/CAT-B02?tab=scale", kind: "visual" },
      { label: "🩺 臨床止痛與醫病討論", url: "behavior.html#CAT/CAT-B02?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-RAB-01",
    species: "RAB",
    badge: "🐰 兔・黃金 12 小時急症",
    urgency: "red",
    title: "兔子縮在角落大聲喀喀磨牙，連最愛的果乾都不吃、便盆只剩幾顆小便便！",
    quote: "「家裡剛好有買草粉，我要不要現在先自己幫牠灌一管草粉，等明天有空再看醫生？」",
    verdict: "🔴 判定：高度懷疑腸胃停滯（GI Stasis）或急性胃阻塞——當日送特寵！",
    summary: "獨處時大聲喀喀磨牙＋拒食最愛零食＋便便變小停便，是兔子劇烈腹痛的最高紅旗。未經特寵獸醫觸診與 X 光排除「急性胃出口阻塞（Bloat）」前，強行灌食反而可能導致胃破裂致死！",
    steps: [
      "① 切勿在未照 X 光排除阻塞前自行硬灌草粉或亂餵人用胃藥！",
      "② 輕摸耳朵是否異常冰冷（若冰冷先溫和保溫），並記下最後一次吃草與排便的時間。",
      "③ 立刻聯繫非犬貓特寵（兔科）專科醫院評估 X 光、止痛與輸液。"
    ],
    links: [
      { label: "→ 看腸胃停滯專卡", url: "health.html#RAB/RAB-H01", kind: "card" },
      { label: "⏱ 黃金 12 小時病程軸", url: "health.html#RAB/RAB-H01?tab=timeline", kind: "visual" },
      { label: "🩺 特寵臨床參考", url: "health.html#RAB/RAB-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-HAM-01",
    species: "HAM",
    badge: "🐹 鼠・24-48h 致命急症",
    urgency: "red",
    title: "剛帶回家的幼倉鼠屁股大片濕黏發臭、拱背炸毛縮成一團不吃飯！",
    quote: "「牠好像拉肚子了，網路上說去買止瀉藥或人用益生菌混水給牠喝看看？」",
    verdict: "🔴 判定：高度懷疑「濕尾症（增生性迴腸炎）」——立刻保溫送特寵！",
    summary: "倉鼠體重只有數十克，嚴重水瀉脫水在 24–48 小時內就可能休克致命！且倉鼠對多種常見口服抗生素（盤尼西林類等）具致命腸毒性，絕不可自行亂餵藥。",
    steps: [
      "① 立刻聯繫特寵醫院，運送途中以溫和熱源保持箱內約 25–27°C 防失溫。",
      "② 用乾淨夾鏈袋收集沾有新鮮稀便的衛生紙，帶給醫師做糞便顯微鏡檢。",
      "③ 多鼠家庭立刻嚴格隔離並確實洗手，箱底改鋪乾淨白紙巾防交叉感染。"
    ],
    links: [
      { label: "→ 看倉鼠濕尾症專卡", url: "health.html#HAM/HAM-H01", kind: "card" },
      { label: "🎚 腹瀉急診分級尺", url: "health.html#HAM/HAM-H01?tab=scale", kind: "visual" },
      { label: "🩺 特寵臨床參考", url: "health.html#HAM/HAM-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-HAM-02",
    species: "HAM",
    badge: "🐹 鼠・寒流偽冬眠急救",
    urgency: "red",
    title: "寒流隔天早上，倉鼠躺在墊料裡身體冰冷僵硬、一動也不動！",
    quote: "「牠摸起來冷冰冰硬邦邦的，好像沒有呼吸了…是不是已經過世要準備埋起來了？」",
    verdict: "🔴 判定：先別急著放棄！極可能是低溫誘發的「致命偽冬眠（Torpor）」！",
    summary: "室溫低於 15°C 時，倉鼠會進入代謝極度緩慢、呼吸微弱到幾乎看不見的偽冬眠狀態，常被誤判死亡而活埋！但若不正確緩慢回溫，同樣會因低血糖與器官衰竭死亡。",
    steps: [
      "① 仔細觀察胸腹與鬍鬚是否有極微弱震動，雙手輕捧貼近自己體溫，或用溫熱毛巾／暖暖包隔厚布「極緩慢回溫（30–60 分鐘）」。",
      "② 絕對不可用吹風機高溫熱風猛吹或泡熱水（會引發微血管擴張休克猝死！）。",
      "③ 甦醒後提供微溫清水與軟食補充能量，立刻加裝溫控加熱設備（維持 20–26°C）並安排特寵檢查。"
    ],
    links: [
      { label: "→ 看倉鼠溫控環境卡", url: "index.html#HAM/HAM-C01", kind: "card" },
      { label: "→ 看偽冬眠與呼皮專卡", url: "health.html#HAM/HAM-H03", kind: "card" },
      { label: "🩺 特寵臨床參考", url: "health.html#HAM/HAM-H03?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-BRD-01",
    species: "BRD",
    badge: "🦜 鳥・卡蛋與失溫急症",
    urgency: "red",
    title: "母玄鳳鸚鵡放棄棲木蹲在籠底膨毛、尾部劇烈上下抽動、腹部摸起來硬硬的！",
    quote: "「牠最近剛下過一顆蛋，是不是又卡了一顆生不出來？我要不要幫牠塗油用力擠出來？」",
    verdict: "🔴 判定：高度懷疑雌鳥「卡蛋（Egg Binding）」急症——絕勿硬擠，立刻保溫送鳥醫！",
    summary: "蹲籠底＋膨毛＋尾羽劇烈上下點動是鳥類體力耗盡的最高警訊。硬擠極易讓蛋殼在體內碎裂、輸卵管破裂大出血致死！",
    steps: [
      "① 絕對不可用力擠壓母鳥腹部！",
      "② 立刻將鳥移至安靜微暗、通風的保溫箱／外出籠，溫和保溫至 28–30°C 並稍微提高濕度。",
      "③ 立刻聯繫鳥科專科醫院接受鈣劑注射、止痛保濕與專業無創助產；康復後須調整遮光睡眠 12 小時與滋養丸飲食預防再發。"
    ],
    links: [
      { label: "→ 看寵物鳥急症專卡", url: "health.html#BRD/BRD-H01", kind: "card" },
      { label: "⚖️ 打盹 vs 失溫膨毛圖", url: "behavior.html#BRD/BRD-B01?tab=venn", kind: "visual" },
      { label: "🩺 鳥科急診臨床參考", url: "health.html#BRD/BRD-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-TRT-01",
    species: "TRT",
    badge: "🐢 龜・肺炎呼吸道急症",
    urgency: "red",
    title: "換季寒流後，小水龜在水裡身體歪一邊側浮、一直仰頭張嘴喘氣還流鼻泡！",
    quote: "「牠在水裡斜斜飄著好可愛，還會張大嘴巴打哈欠，應該只是在玩水吧？」",
    verdict: "🔴 判定：烏龜「肺炎／下呼吸道感染」典型症狀——立刻恆溫乾養並送爬蟲醫！",
    summary: "烏龜沒有橫膈膜無法咳嗽，肺部積液發炎會造成左右肺充氣不均，在水中出現「身體歪一邊側浮」！拖延不治肺炎死亡率極高，且留在深冷水中隨時可能無力溺水。",
    steps: [
      "① 立刻移出深水缸避免溺水！改以保溫箱鋪微濕毛巾乾養，恆溫維持在 28–30°C（每天短暫淺溫水泡澡 10 分鐘防脫水）。",
      "② 記錄平常水溫、熱點溫度與是否使用 UVB 燈，並拍下張嘴呼吸影片。",
      "③ 儘速預約爬蟲特寵獸醫拍三視角 X 光確診肺部積液並給予爬蟲安全抗生素治療。"
    ],
    links: [
      { label: "→ 看烏龜肺炎專卡", url: "health.html#TRT/TRT-H01", kind: "card" },
      { label: "📊 澤龜 vs 陸龜病症表", url: "health.html#TRT/TRT-H01?tab=matrix", kind: "visual" },
      { label: "🩺 爬蟲臨床參考", url: "health.html#TRT/TRT-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-GCK-01",
    species: "GCK",
    badge: "🦎 守宮・脫肛／卡皮急症",
    urgency: "red",
    title: "守宮排便後屁股掉出一顆粉紅肉球縮不回去（或脫皮後右眼一直緊閉）！",
    quote: "「屁股那塊紅紅的肉看起來有點乾掉了，我拿衛生紙擦乾幫牠塞回去可以嗎？」",
    verdict: "🔴 判定：脫肛屬分秒必爭組織壞死急症——立刻淋無菌生理食鹽水衝爬蟲急診！",
    summary: "脫出的泄殖腔／直腸或半陰莖組織一旦風乾就會迅速缺血發黑壞死！用衛生紙擦拭或強行硬塞更會撕裂脆弱黏膜引發大出血感染。",
    steps: [
      "① 立刻將守宮移至鋪有「沾濕無菌生理食鹽水廚房紙巾」的乾淨透明盒，絕不可讓木屑／砂土黏上！",
      "② 持續輕滴無菌生理食鹽水保持脫出肉球完全濕潤，切勿乾擦或硬塞。",
      "③ 火速送往爬蟲專科醫院進行消腫復位與固定（若為眼瞼卡皮亦勿自行用鐵夾拉扯，點生理食鹽水保濕後由醫師安全取出）。"
    ],
    links: [
      { label: "→ 看守宮脫肛卡蛋專卡", url: "health.html#GCK/GCK-H03", kind: "card" },
      { label: "→ 看守宮閉眼卡皮卡", url: "behavior.html#GCK/GCK-B03", kind: "card" },
      { label: "🩺 爬蟲急診臨床參考", url: "health.html#GCK/GCK-H03?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-FSH-01",
    species: "FSH",
    badge: "🐠 魚・急性水質中毒急救",
    urgency: "red",
    title: "昨天剛裝滿水把新買的魚放進缸裡，今天早上全部魚都貼在水面急促喘氣！",
    quote: "「牠們張大嘴巴浮在水面是不是肚子餓了？還是水太髒，我把整缸水倒掉重洗一遍？」",
    verdict: "🔴 判定：典型「新缸症候群」急性氨／亞硝酸鹽或餘氯中毒——立刻停餵換水打氣！",
    summary: "沒養水就直接放魚（或用自來水狂洗濾材），硝化菌系統尚未建立，魚便與殘餌會讓劇毒氨與亞硝酸鹽瞬間飆升灼傷魚鰓！此時倒飼料會讓氨爆表加速團滅。",
    steps: [
      "① 立刻「完全停餵 48 小時」，切勿再倒任何飼料！",
      "② 立刻換掉 30–50%「已除氯＋溫差 < 2°C 對溫」的新水，並開到最大「強力打氣」增加溶氧。",
      "③ 補充優質硝化菌，之後每天測氨／亞硝酸鹽試劑並少量換水，直到系統穩定歸零。"
    ],
    links: [
      { label: "→ 看魚病與水質中毒卡", url: "health.html#FSH/FSH-H01", kind: "card" },
      { label: "🧭 水質中毒急救路徑", url: "health.html#FSH/FSH-H01?tab=arrows", kind: "visual" },
      { label: "⏱ 開缸養水 4 週軸", url: "index.html#FSH/FSH-C01?tab=timeline", kind: "visual" }
    ]
  }
];


// Phase 3+ Exotic Species Emergency Scenarios (天竺鼠、蜜袋鼯、刺蝟、角蛙)
window.SCENARIO_CARDS.push(
  {
    id: "SC-GNP-01",
    species: "GNP",
    badge: "🦫 天竺鼠・缺維 C 壞血病急症",
    urgency: "red",
    title: "天竺鼠最近突然不吹口哨、不吃草、後腳拖在地上走不動、一摸腳踝就哀鳴！",
    quote: "「我平常都有把維生素 C 滴劑加在水瓶裡，怎麼還會這樣？是不是從小窩摔傷腳了？」",
    verdict: "🔴 判定：高度懷疑重度「維生素 C 缺乏症（壞血病）」合併腸胃停滯——當日送特寵！",
    summary: "維生素 C 滴在水瓶裡照光幾小時就會氧化失效，加上天竺鼠體內無法自行合成維 C，缺乏 2 週即可爆發關節腫痛與後肢假性癱瘓，且拒食超過 8–12 小時會同步誘發致命腸胃停滯！",
    steps: [
      "① 記下最後吃草排便時間與近期體重，立刻聯繫非犬貓特寵專科醫院。",
      "② 鋪厚軟墊防壓、保持 20–24°C 舒適涼爽防中暑，未照 X 光排除鼓脹阻塞前勿硬灌草粉。",
      "③ 康復後永遠改以「每天直接吃新鮮甜椒／深綠葉菜或密封維 C 錠」補充，絕不再只滴水瓶！"
    ],
    links: [
      { label: "→ 看缺維 C 與停滯專卡", url: "health.html#GNP/GNP-H01", kind: "card" },
      { label: "🎚 壞血病進展光譜尺", url: "health.html#GNP/GNP-H01?tab=scale", kind: "visual" },
      { label: "🩺 特寵臨床參考", url: "health.html#GNP/GNP-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-SGL-01",
    species: "SGL",
    badge: "🐿️ 蜜袋鼯・低血鈣癱瘓急症",
    urgency: "red",
    title: "蜜袋鼯這幾天爬籠子一直滑下來，今晚竟然兩隻後腿拖著走、抓不住睡袋！",
    quote: "「牠平常最愛吃蘋果、香蕉跟麵包蟲，我每天都餵很飽啊，是不是不小心扭到腳？」",
    verdict: "🔴 判定：極高度懷疑「低血鈣後肢癱瘓（MBD / NSHP）」——立刻改低矮軟箱火速送特寵！",
    summary: "純水果＋大量麵包蟲是極端「高磷低鈣」飲食，會迫使身體瘋狂從脊椎與大腿骨抽鈣，導致骨質疏鬆壓迫神經甚至病理性骨折！繼續餵麵包蟲只會瞬間惡化至低血鈣抽搐死亡。",
    steps: [
      "① 立刻把蜜袋鼯移出高挑鐵絲籠！改放入「低矮平坦軟休養箱」防止脆骨再次爬高摔落骨折。",
      "② 立刻停止餵麵包蟲與純水果餐，把過去數月的詳細飲食清單拍下來帶給特寵獸醫。",
      "③ 儘速送特寵照全身 X 光、接受鈣劑與止痛處置，並永久改用鈣磷比 2:1 的科學食譜（如 BML / HPW）。"
    ],
    links: [
      { label: "→ 看蜜袋鼯 MBD 癱瘓專卡", url: "health.html#SGL/SGL-H01", kind: "card" },
      { label: "📊 飲食鈣磷地雷矩陣", url: "health.html#SGL/SGL-H01?tab=matrix", kind: "visual" },
      { label: "🩺 特寵臨床參考", url: "health.html#SGL/SGL-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-HDG-01",
    species: "HDG",
    badge: "🦔 刺蝟・寒流低溫休克急診",
    urgency: "red",
    title: "寒流隔天早上，刺蝟縮成一團肚子冰冷、走路搖晃像喝醉、叫不太醒！",
    quote: "「書上說刺蝟冬天會冬眠，還是網路說刺蝟走路搖晃就是絕症 WHS 沒救了？」",
    verdict: "🔴 判定：致命「冬眠試圖（低溫休克）」急症——立刻貼身緩慢回溫，絕非安全冬眠！",
    summary: "寵物非洲迷你刺蝟來自熱帶，室溫低於 22°C 會陷入致命低溫昏睡休克，數小時內即可器官衰竭奪命！這也常被誤判成絕症 WHS，其實立刻正確回溫就能救回一命！",
    steps: [
      "① 立刻將刺蝟貼在自己溫暖皮膚／衣服內側「極緩慢回溫 30–60 分鐘」（絕不可用吹風機高溫熱風猛吹！）。",
      "② 甦醒後提供微溫清水與軟食防低血糖，立刻檢修並永久配置「無光陶瓷加熱燈＋溫控器（維持 24–28°C）」。",
      "③ 若回溫至 26°C 後依然持續搖晃不穩，儘速送特寵排除中耳炎、低血糖或真正的 WHS。"
    ],
    links: [
      { label: "→ 看低溫與 WHS 專卡", url: "health.html#HDG/HDG-H01", kind: "card" },
      { label: "🎚 刺蝟溫度紅綠燈尺", url: "health.html#HDG/HDG-H01?tab=scale", kind: "visual" },
      { label: "🩺 特寵臨床參考", url: "health.html#HDG/HDG-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-FRG-01",
    species: "FRG",
    badge: "🐸 角蛙・紅腿敗血與水腫急診",
    urgency: "red",
    title: "從透明盒底看到角蛙大腿內側鮮紅充血，整個身體還像透明水球一樣腫大不消！",
    quote: "「我上週才用洗碗精洗過盒子裝自來水，肚子水腫是不是拿針戳個洞把水放出來就好？」",
    verdict: "🔴 判定：高度懷疑「紅腿病（敗血症）」＋水質化學中毒水腫——絕勿戳破，立刻換除氯水衝兩棲醫！",
    summary: "洗碗精殘留、未除氯自來水與排泄物氨氣會直接穿透角蛙無角質的皮膚造成中毒灼傷，讓細菌入侵引發高致命率的紅腿敗血症與腎衰水腫！自行拿針戳破更會直接致死。",
    steps: [
      "① 戴上「沾濕除氯水的無粉手套」，立刻把角蛙移至全新用清水（零洗劑）洗淨、鋪濕除氯紙巾的透氣盒。",
      "② 絕對不可自行拿針戳破水腫，也不可再接觸任何未除氯自來水或肥皂！",
      "③ 保持 24–26°C 防震火速送兩棲爬蟲專科獸醫進行林格氏液等滲浴與安全抗生素治療。"
    ],
    links: [
      { label: "→ 看角蛙紅腿水腫專卡", url: "health.html#FRG/FRG-H01", kind: "card" },
      { label: "📊 五大外觀急症速判表", url: "health.html#FRG/FRG-H01?tab=matrix", kind: "visual" },
      { label: "🩺 兩棲臨床參考", url: "health.html#FRG/FRG-H01?tab=clinical", kind: "clinical" }
    ]
  }
);


// Phase 4 Exotic Species Emergency Scenarios (雪貂、龍貓)
window.SCENARIO_CARDS.push(
  {
    id: "SC-FRT-01",
    species: "FRT",
    badge: "🦡 雪貂・低血糖休克急症",
    urgency: "red",
    title: "5 歲老雪貂醒來後眼神發呆、雙爪猛抓嘴巴狂流口水、後腳站不穩甚至快抽搐！",
    quote: "「牠是不是卡到飼料或太想睡？我先給牠喝點水睡一覺明天再看醫生？」",
    verdict: "🔴 判定：極高度懷疑「胰島素瘤急性低血糖發作」（或異物卡喉）——立刻急救衝特寵！",
    summary: "3–4 歲以上雪貂極高發胰島素瘤，發呆凝視虛空、爪抓嘴流口水（強烈噁心感）與後肢癱軟是典型低血糖紅旗，拖延恐迅速昏迷抽搐造成腦損傷死亡！",
    steps: [
      "① 若已癱軟抽搐或意識不清，用手指沾「極微量蜂蜜或糖漿」輕抹於牙齦內側（絕勿往喉嚨灌防嗆！）。",
      "② 約 5–10 分鐘稍回神能吞嚥後，立刻餵一小口溫熱高蛋白肉泥穩定血糖（避免單純糖分引發反彈性再掉血糖！）。",
      "③ 立刻聯繫並前往特寵醫院測血糖，啟動長期控糖藥物與少量多餐高蛋白飲食計畫。"
    ],
    links: [
      { label: "→ 看雪貂三大急症專卡", url: "health.html#FRT/FRT-H01", kind: "card" },
      { label: "→ 看死睡 vs 低血糖辨別", url: "behavior.html#FRT/FRT-B01", kind: "card" },
      { label: "🩺 特寵臨床參考", url: "health.html#FRT/FRT-H01?tab=clinical", kind: "clinical" }
    ]
  },
  {
    id: "SC-CHN-01",
    species: "CHN",
    badge: "🐭 龍貓・急性中暑／脹氣急症",
    urgency: "red",
    title: "冷氣故障室溫升到 29°C，龍貓雙耳血管爆紅發燙、攤平不動狂流口水！",
    quote: "「牠看起來熱壞了，我趕快拿冷水沖一下幫牠降溫可以嗎？」",
    verdict: "🔴 判定：致命「急性熱衰竭中暑」——絕不可碰水！立刻冷氣＋包布冰磚降溫衝特寵！",
    summary: "龍貓沒有汗腺且底毛極密，超過 27°C 隨時會熱衰竭休克；但直接沖冷水或泡冰水不只會讓毛根悶濕發霉，更會導致末梢血管瞬間收縮反而不利散熱致休克！",
    steps: [
      "① 絕對不可用水沖或泡冰水！立刻移至 18–20°C 強冷氣房（或車內強冷氣）。",
      "② 將冰磚／冰水瓶包覆厚毛巾靠在龍貓身側與腳底散熱，讓牠趴在涼爽大理石板或磁磚上。",
      "③ 同步火速聯繫特寵急診評估輸液、降腦水腫與後續體溫監測。"
    ],
    links: [
      { label: "→ 看龍貓中暑脹氣專卡", url: "health.html#CHN/CHN-H01", kind: "card" },
      { label: "→ 看龍貓紅耳警訊卡", url: "behavior.html#CHN/CHN-B01", kind: "card" },
      { label: "🩺 特寵臨床參考", url: "health.html#CHN/CHN-H01?tab=clinical", kind: "clinical" }
    ]
  }
);
