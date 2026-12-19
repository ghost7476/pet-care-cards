// 【外掛層 1】六大 SVG 視覺化元件外掛資料（依 card.id 動態掛載，不動主資料）
window.PET_VISUALS = {
  // 1. 狗狗翻肚：交集韋恩圖
  "DOG-B03": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "撒嬌 vs 投降鑑別",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：狗狗翻肚露腹到底是「討摸」還是「壓力投降」？",
          subtitle: "兩者都會露出肚子，差別在於「肌肉張力、尾巴與眼神」——看錯容易觸發防禦咬傷！",
          left: {
            symbol: "😊",
            label: "放鬆撒嬌",
            sub: "主動邀請互動",
            zoneTitle: "可以溫柔撫摸的訊號",
            items: [
              {
                jp: "[[身體軟綿綿呈 C 型扭動]]、四肢自然攤開",
                zh: "嘴角微張放鬆、眼神柔和；停止撫摸時會用前腳輕撥你要求繼續。"
              }
            ]
          },
          overlap: {
            label: "共同動作",
            sub: "翻身露腹",
            zoneTitle: "光看姿勢容易誤判",
            items: [
              {
                jp: "[[仰躺露出腹部]]＋看著飼主",
                zh: "必須立刻做「3 秒同意測試」並觀察尾巴與眼白，不能只憑翻肚就大手摸下去！"
              }
            ]
          },
          right: {
            symbol: "😰",
            label: "壓力投降",
            sub: "請退後給空間",
            zoneTitle: "絕對不要逼近或強摸",
            items: [
              {
                jp: "[[身體僵直定格]]＋[[尾巴緊夾兩腿間]]＋[[露眼白（鯨魚眼）]]",
                zh: "常發生在被責罵、陌生人彎腰逼近時，可能合併快速舔鼻或漏尿。",
                bad: "繼續壓迫撫摸可能讓狗狗覺得無路可退而瞬間低吼或咬人！"
              }
            ]
          }
        }
      }
    ]
  },

  // 2. 貓咪呼嚕與疼痛表情：韋恩圖 + FGS 疼痛光譜尺
  "CAT-B02": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "舒服 vs 忍痛呼嚕",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：貓咪呼嚕到底是「好開心」還是「正在忍痛」？",
          subtitle: "呼嚕聲本身具有自我安撫鎮痛效果，不能單靠呼嚕就判斷貓咪健康！",
          left: {
            symbol: "💛",
            label: "幸福放鬆",
            sub: "安全感與享受",
            zoneTitle: "典型放鬆訊號",
            items: [
              {
                jp: "[[慢眨眼、耳朵朝前、鬍鬚下垂]]＋主動蹭人踩奶",
                zh: "食慾、排泄與互動意願皆正常，呼嚕多發生在被撫摸或吃飽打盹時。"
              }
            ]
          },
          overlap: {
            label: "共同聲音",
            sub: "25-150Hz 呼嚕",
            zoneTitle: "單聽聲音無法區分",
            items: [
              {
                jp: "喉嚨持續發出[[規律呼嚕震動聲]]",
                zh: "必須同時檢視臉部表情（FGS 量表）、活動力與躲藏行為。"
              }
            ]
          },
          right: {
            symbol: "🩺",
            label: "忍痛緊迫",
            sub: "自我安撫求救",
            zoneTitle: "需立即評估就醫的訊號",
            items: [
              {
                jp: "[[躲暗處僵硬母雞蹲]]＋[[耳朵外翻、瞇眼、鬍鬚前繃、頭低於肩]]",
                zh: "常見於發燒、泌尿阻塞、外傷、腹痛或住院極度恐懼時。",
                bad: "誤以為「有呼嚕就沒事」而拖延就醫，常導致病情急轉直下！"
              }
            ]
          }
        }
      },
      {
        id: "scale",
        icon: "🎚",
        label: "FGS 疼痛表情分級",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "貓咪疼痛表情量表（Feline Grimace Scale, FGS）快速分級",
          subtitle: "由蒙特婁大學獸醫團隊驗證：觀察耳朵、眼眶、口鼻、鬍鬚、頭位 5 項（每項 0–2 分，滿分 10 分）。",
          leftLabel: "0 分（無痛放鬆）",
          midLabel: "4 分（建議評估止痛）",
          rightLabel: "8–10 分（重度劇痛）",
          steps: [
            {
              shortLabel: "0–1 分",
              levelTag: "無痛",
              color: "#10B981",
              jp: "耳朵朝前、眼睛圓亮放鬆、口鼻圓潤、鬍鬚自然彎曲、頭高於肩線",
              zh: "完全放鬆無不適表現。",
              scene: "正常日常觀察即可"
            },
            {
              shortLabel: "2–3 分",
              levelTag: "輕微",
              color: "#F59E0B",
              jp: "耳朵微微分開、眼睛略瞇、活動力與理毛輕微下降",
              zh: "可能有輕度不適、初期關節痛或壓力緊迫。",
              scene: "正面錄影記錄、觀察食慾排泄，若持續 > 24h 預約門診"
            },
            {
              shortLabel: "4–6 分",
              levelTag: "中度疼痛",
              color: "#EA580C",
              jp: "[[總分 ≥ 4 分門檻]]：耳朵明顯外翻、眼眶緊縮、口鼻呈橢圓繃緊、鬍鬚變直向前",
              zh: "臨床研究公認的「建議止痛介入閾值」，貓咪正承受明確疼痛。",
              scene: "儘速當日就醫，帶居家臉部影片供獸醫評估疼痛與病因"
            },
            {
              shortLabel: "7–10 分",
              levelTag: "重度急診",
              color: "#DC2626",
              jp: "雙耳壓平外倒、眼睛緊閉、頭低垂於肩線下方、僵硬縮球、拒食或張口呼吸",
              zh: "處於嚴重劇痛或急性內科危機（如尿閉、胰臟炎、血栓、外傷）。",
              scene: "立刻急診處置，切勿等待隔天！"
            }
          ]
        }
      }
    ]
  },

  // 3. 兔子磨牙：韋恩圖
  "RAB-B02": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "輕磨 vs 劇磨鑑別",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：兔子磨牙是「開心呼嚕」還是「腸胃劇痛」？",
          subtitle: "音量、互動情境與食慾反應是三個最關鍵的區分點。",
          left: {
            symbol: "💕",
            label: "輕磨牙",
            sub: "Tooth Purring",
            zoneTitle: "安全放鬆表現",
            items: [
              {
                jp: "[[被摸額頭時]]發出細微輕柔震動聲，身體趴平拉長",
                zh: "一拿出牧草或小點心會立刻精神百倍衝過來。"
              }
            ]
          },
          overlap: {
            label: "共同動作",
            sub: "上下齒摩擦",
            zoneTitle: "務必測試零食與看便盆",
            items: [
              {
                jp: "蹲坐時下巴微動、發出磨牙聲",
                zh: "先遞平常最愛的草或點心測試食慾，並立刻檢查便盆近 8 小時便便量！"
              }
            ]
          },
          right: {
            symbol: "🚨",
            label: "大聲劇磨",
            sub: "Tooth Grinding",
            zoneTitle: "強烈劇痛求救訊號",
            items: [
              {
                jp: "[[獨處時大聲喀喀硬磨]]＋[[縮成一球＋撇頭拒食]]",
                zh: "常合併耳朵冰冷、便便變小或停便，代表高度腹痛或牙根膿包。",
                bad: "拖延過夜常進展至腸胃停滯休克，需當日聯繫特寵醫院！"
              }
            ]
          }
        }
      }
    ]
  },

  // 4. 倉鼠壓力：光譜尺
  "HAM-B01": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "倉鼠壓力升級光譜",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "倉鼠壓力與緊迫行為四階段光譜",
          subtitle: "從環境不適到極度恐懼的漸進訊號，越早介入改善環境越能避免生病與咬傷。",
          leftLabel: "安全舒適",
          midLabel: "環境焦慮",
          rightLabel: "極度恐懼崩潰",
          steps: [
            {
              shortLabel: "放鬆探索",
              levelTag: "正常",
              color: "#10B981",
              jp: "傍晚自然醒來、平穩挖洞築巢、跑輪流暢、耳朵立起",
              zh: "環境安全感充足，無緊迫徵兆。",
              scene: "維持現有環境與作息"
            },
            {
              shortLabel: "刻板焦慮",
              levelTag: "警戒",
              color: "#F59E0B",
              jp: "[[反覆咬鐵籠、攀爬籠頂摔落、來回焦躁踱步]]",
              zh: "空間底面積不足、墊料太薄無法挖洞或環境過吵。",
              scene: "加大單層底面積、鋪厚無塵墊料至 15cm+"
            },
            {
              shortLabel: "高度警戒",
              levelTag: "緊迫",
              color: "#EA580C",
              jp: "[[突然定格僵直、耳朵後貼、發出吱吱警告或磨牙聲]]",
              zh: "感受到壓迫或白天被強行吵醒，隨時準備防禦。",
              scene: "立刻收回手、安靜離開，讓牠躲回窩內冷靜"
            },
            {
              shortLabel: "崩潰防禦",
              levelTag: "危險",
              color: "#DC2626",
              jp: "[[翻肚露牙尖叫、主動撲咬]] 或長期緊迫誘發[[濕尾症／脫毛]]",
              zh: "已達天敵威脅級恐懼，免疫力急速下降。",
              scene: "全面靜養減壓 5–7 天；若伴隨腹瀉濕尾立刻送特寵！"
            }
          ]
        }
      }
    ]
  },

  // 5. 犬心臟病：結構積木條（就醫回報公式）+ ACVIM 進程時間軸
  "DOG-H02": {
    slots: {
      label: "看診前「護心黃金回報公式」（30 秒讓獸醫精準調藥）",
      hint: "看診前先準備這 5 項，比只說「牠最近會咳」有用 10 倍！",
      blocks: [
        { text: "熟睡呼吸 SRR", role: "近 2 週次數/分", kind: "core" },
        { text: "咳嗽影片", role: "時段與聲音", kind: "noun" },
        { text: "食慾與體重", role: "是否消瘦", kind: "mod" },
        { text: "用藥順從度", role: "有無漏藥吐藥", kind: "particle" },
        { text: "牙齦與精神", role: "有無發紫昏厥", kind: "verb" }
      ]
    },
    tabs: [
      {
        id: "timeline",
        icon: "⏱",
        label: "ACVIM 分期進展軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "犬二尖瓣退化（MMVD）ACVIM 分期與介入時機軸",
          subtitle: "理解每個分期的核心目標，幫助飼主與獸醫討論定期追蹤與用藥節奏。",
          tracks: [
            {
              tag: "Stage B1",
              color: "#10B981",
              nuance: "有心雜音・心臟尚未擴大",
              nowX: 160,
              band: { x1: 70, x2: 260, label: "定期追蹤期（每 6–12 個月心超）" },
              points: [{ x: 160, label: "聽診發現心雜音" }],
              jp: "外觀完全正常，尚不需常規心臟用藥，重點在[[建立居家 SRR 基準值與定期心超]]",
              zh: "多數小型犬可在此階段維持多年穩定，切忌忽略追蹤。"
            },
            {
              tag: "Stage B2",
              color: "#F59E0B",
              nuance: "心臟已擴大・尚未發生肺水腫",
              nowX: 310,
              band: { x1: 210, x2: 430, label: "黃金延緩用藥期（EPIC 研究證實）" },
              points: [{ x: 310, label: "心超確認左心擴大" }],
              jp: "與獸醫討論啟動[[強心擴張劑（如 Pimobendan）]]，臨床實證可顯著延後心衰發作！",
              zh: "每天記錄熟睡呼吸次數（SRR），目標維持 < 30 次/分。"
            },
            {
              tag: "Stage C–D",
              color: "#DC2626",
              nuance: "曾發生或正處於充血性心衰（肺水腫）",
              nowX: 460,
              band: { x1: 370, x2: 540, label: "積極利尿＋多藥管理＋緊急應變" },
              points: [{ x: 460, label: "肺水腫／端坐呼吸急診" }],
              jp: "[[絕不可擅自停藥]]！需配合利尿劑、強心藥、限鈉飲食與高頻率腎指數追蹤",
              zh: "若 SRR 連續 > 30 次/分、張口喘或無法躺下，立刻送醫進氧氣箱。"
            }
          ]
        }
      }
    ]
  },

  // 6. 貓慢性腎臟病：就醫紅綠燈光譜尺 + IRIS 時間軸
  "CAT-H01": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "四級就醫紅綠燈",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "腎貓異常狀況：四級就醫緊急度光譜",
          subtitle: "慢性腎臟病貓咪最怕疊加脫水與急性腎損傷（AKI），依症狀快速決定就醫節奏。",
          leftLabel: "居家記錄",
          midLabel: "預約門診",
          rightLabel: "立刻急診",
          steps: [
            {
              shortLabel: "居家觀察",
              levelTag: "綠燈",
              color: "#10B981",
              jp: "精神食慾穩定、體重持平、偶爾挑食但換口味願意吃",
              zh: "持續記錄每日飲水量、尿塊大小與每週體重。",
              scene: "按原定週期（每 3–6 個月）定期回診追蹤血檢尿檢"
            },
            {
              shortLabel: "48h 門診",
              levelTag: "黃燈",
              color: "#F59E0B",
              jp: "[[飲水與尿塊明顯變多、一週吐 2 次以上白沫、體重緩降、輕微口臭]]",
              zh: "可能是尿毒素緩慢上升、胃酸過多或低血鉀初期徵兆。",
              scene: "預約 1–2 天內回診評估血檢、血磷、血鉀與止吐胃藥"
            },
            {
              shortLabel: "當日就醫",
              levelTag: "橘燈",
              color: "#EA580C",
              jp: "[[連續拒食接近 24 小時、明顯嗜睡躲藏、皮膚拉起回彈變慢（脫水）]]",
              zh: "脫水會迅速拉高腎指數，貓咪拒食超過 24–48 小時也有脂肪肝風險。",
              scene: "當日門診補液（皮下或靜脈）、止吐與食慾促進評估"
            },
            {
              shortLabel: "立刻急診",
              levelTag: "紅燈",
              color: "#DC2626",
              jp: "[[完全無尿、反覆劇吐、低頭垂頸無力（嚴重低血鉀）、抽搐、張口呼吸或突然失明]]",
              zh: "危及生命的急性腎衰疊加、高血壓視網膜剝離或嚴重電解質危象。",
              scene: "立刻送 24 小時急診住院輸液監測！"
            }
          ]
        }
      }
    ]
  },

  // 7. 貓急慢性毒物：毒物器官傷害矩陣 + 慢性中毒累積路徑箭頭圖
  "CAT-H05": {
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "急／慢性毒物矩陣",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "貓咪居家急／慢性毒物器官傷害與處置矩陣",
          subtitle: "清楚區分「微量立刻致命」與「長期日常累積傷肝腎」兩大類別。",
          headers: ["風險級別", "常見毒物來源", "毒理機轉", "主要傷害器官與症狀", "黃金處置重點"],
          rows: [
            {
              group: "🔴 急性劇毒",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "百合科全株／花粉／花瓶水",
              rule: "未知水溶性腎毒素（全株皆毒）",
              after: "[[急性無尿型腎衰竭]]（嘔吐、嗜睡、18–72h 腎壞死）",
              zh: "18 小時內立刻住院靜脈輸液 48h+，洗淨身上花粉！"
            },
            {
              group: "🔴 急性劇毒",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "普拿疼（Acetaminophen）",
              rule: "缺乏 UGT 肝臟代謝酶",
              after: "[[變性血紅素血症＋急性肝壞死]]（牙齦發紫、臉腫、喘）",
              zh: "立刻急診給予解毒劑（N-acetylcysteine）與氧氣！"
            },
            {
              group: "🔴 急性劇毒",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "狗用除蟲菊酯（Permethrin）",
              rule: "鈉離子通道過度興奮",
              after: "[[全身劇烈震顫、抽搐、高燒]]",
              zh: "溫水洗淨藥劑＋立刻急診止痙與輸液支持！"
            },
            {
              group: "🟠 慢性中毒",
              groupType: "g2",
              noSpeak: true,
              ending: "室內擴香／精油／香氛蠟燭",
              rule: "酚類與萜烯無法經肝臟結合排除",
              after: "[[慢性肝指數上升、呼吸道過敏、流口水步態不穩]]",
              zh: "全面停用擴香並開窗通風，若有異常盡速血檢肝腎。"
            },
            {
              group: "🟠 慢性中毒",
              groupType: "g3",
              noSpeak: true,
              ending: "二手菸／三手菸殘留",
              rule: "焦油致癌物附著毛髮經理毛吞入",
              after: "[[口腔鱗狀上皮癌、淋巴癌、慢性氣喘風險倍增]]",
              zh: "完全無菸室內環境，吸菸後更換衣物並洗手再接觸貓。"
            }
          ],
          exceptionNote: "貓咪缺乏多種肝臟解毒酵素（UGT1A6/1A9），任何「純天然植物精油」或「人用常備藥」都絕不可自行使用於貓！"
        }
      },
      {
        id: "arrows",
        icon: "🧭",
        label: "精油慢性中毒路徑",
        badge: "箭頭圖",
        type: "arrows",
        data: {
          title: "為什麼「沒讓貓喝精油，只是擴香」也會慢性中毒？",
          subtitle: "理解霧化微粒的「附毛 → 理毛 → 缺乏肝臟代謝酶」三段累積路徑。",
          cards: [
            {
              badge: "階段 1：沉降附著",
              title: "霧化精油微粒落於毛髮與地板",
              color: "#D97724",
              pattern: "point",
              fromLabel: "水氧機／擴香",
              fromSub: "持續霧化精油",
              arrowText: "微粒沉降",
              toLabel: "貓毛與家具表面",
              jp: "貓咪體積小且長期貼近地面，[[呼吸道吸入＋毛髮大量附著]]",
              zh: "高濃度酚類／萜烯（茶樹、尤加利、薄荷、柑橘等）風險最高。"
            },
            {
              badge: "階段 2：理毛攝入",
              title: "每日理毛將毒素直接吃進體內",
              color: "#8E44AD",
              pattern: "point",
              fromLabel: "附著精油的毛髮",
              fromSub: "每日反覆舔毛",
              arrowText: "經口吸收",
              toLabel: "肝臟代謝系統",
              jp: "即使水氧機放在高處，貓咪仍會透過[[每天理毛把沉降微粒吞下肚]]",
              zh: "這也是三手菸與含酚消毒水對貓同樣危險的相同路徑。"
            },
            {
              badge: "階段 3：酵素缺乏累積",
              title: "肝臟缺乏 UGT 酶 → 毒素無法排出",
              color: "#DC2626",
              pattern: "point",
              fromLabel: "酚類／萜烯毒素",
              fromSub: "缺乏 UGT1A6 酶",
              arrowText: "累積傷害",
              toLabel: "肝腎與神經損傷",
              jp: "毒素在體內[[反覆累積]]，逐漸導致肝指數異常、噁心流口水或神經症狀",
              zh: "預防最簡單：養貓空間全面保持無香、通風！"
            }
          ]
        }
      }
    ]
  },

  // 8. 兔子腸胃停滯：黃金 12 小時時間軸
  "RAB-H01": {
    tabs: [
      {
        id: "timeline",
        icon: "⏱",
        label: "黃金 12 小時病程軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "兔子腸胃停滯（GI Stasis）黃金 12 小時惡化軸",
          subtitle: "越早從「便便變小」察覺，治療越單純；拖過 24 小時死亡率大幅攀升。",
          tracks: [
            {
              tag: "0–6 小時",
              color: "#F59E0B",
              nuance: "黃金早期察覺期",
              nowX: 160,
              band: { x1: 60, x2: 240, label: "便便變小／減少／只挑零食不吃草" },
              points: [{ x: 160, label: "排便量驟減" }],
              jp: "記錄最後進食與排便時間，提供新鮮草與溫水，[[準備聯繫特寵醫院]]",
              zh: "若 6–8 小時內仍不願吃草，不要再等明天！"
            },
            {
              tag: "8–12 小時",
              color: "#EA580C",
              nuance: "特寵急診介入黃金期",
              nowX: 330,
              band: { x1: 240, x2: 410, label: "完全拒食・停便・縮球劇磨牙" },
              points: [{ x: 330, label: "立刻送特寵照 X 光" }],
              jp: "[[未照 X 光排除阻塞前禁止硬灌草粉]]！送醫接受止痛、輸液與專業評估",
              zh: "即時醫療介入（止痛＋補液＋排查齒科/脹氣）的康復率極高。"
            },
            {
              tag: "24 小時+",
              color: "#DC2626",
              nuance: "危及生命休克期",
              nowX: 490,
              band: { x1: 410, x2: 550, label: "耳朵冰冷・嚴重脹氣・低體溫休克" },
              points: [{ x: 490, label: "肝脂變／休克風險" }],
              jp: "低體溫（< 37°C）與低血糖交互惡化，屬[[最高等級急救狀態]]",
              zh: "運送途中溫和保溫，立刻送往有兔科急診能力的動物醫院。"
            }
          ]
        }
      }
    ]
  },

  // 9. 倉鼠濕尾症：急診光譜尺
  "HAM-H01": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "腹瀉急診分級尺",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "倉鼠排泄異常與濕尾症急診分級",
          subtitle: "倉鼠體重僅 30–180g，脫水耐受度極低，務必及早送特寵醫院。",
          leftLabel: "正常米粒便",
          midLabel: "飲食軟便",
          rightLabel: "濕尾症急診",
          steps: [
            {
              shortLabel: "正常便便",
              levelTag: "正常",
              color: "#10B981",
              jp: "深色、成形如米粒、無惡臭、屁股乾爽",
              zh: "腸胃健康，維持日常觀察。",
              scene: "正常飼養"
            },
            {
              shortLabel: "輕微軟便",
              levelTag: "警戒",
              color: "#F59E0B",
              jp: "便便偏軟略沾底、精神食慾尚可（常見於蔬果過量）",
              zh: "立刻停餵高水分蔬果，改換白紙巾觀察；若 12 小時內未恢復立刻就醫。",
              scene: "暫停鮮食＋密切觀察，有惡化立即送特寵"
            },
            {
              shortLabel: "濕尾急症",
              levelTag: "立刻急診",
              color: "#DC2626",
              jp: "[[尾部大片濕黏惡臭、拱背炸毛、雙眼緊閉、拒食失溫]]",
              zh: "高度懷疑濕尾症或細菌性腸炎，24–48 小時內可能脫水休克致命。",
              scene: "保溫 25–27°C、帶新鮮稀便樣本立刻送特寵醫院！"
            }
          ]
        }
      }
    ]
  }
};


// Phase 2 Visuals Overlay — 鳥、龜、守宮、魚、貓尿閉等進階視覺化元件
Object.assign(window.PET_VISUALS, {
  // 鳥類膨毛鑑別：韋恩圖
  "BRD-B01": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "打盹 vs 失溫膨毛",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：鳥類膨毛是「舒服想睡」還是「失溫生病急症」？",
          subtitle: "鳥類天生隱藏病痛，看懂「腳站姿、反應速度與尾羽呼吸擺動」能救牠一命。",
          left: {
            symbol: "😌",
            label: "放鬆打盹",
            sub: "正常理毛休息",
            zoneTitle: "安心休息訊號",
            items: [
              {
                jp: "[[縮起一隻腳]]站棲木＋細微[[磨喙聲]]",
                zh: "聽到飼主呼喚或零食聲會立刻收緊羽毛、眼睛亮晶晶看你。"
              }
            ]
          },
          overlap: {
            label: "共同外觀",
            sub: "全身羽毛澎起",
            zoneTitle: "請觀察持續時間與活動力",
            items: [
              {
                jp: "身體看起來圓滾滾像一顆毛球",
                zh: "若在白天活躍時段仍持續膨毛超過 1–2 小時不互動，務必高度警覺！"
              }
            ]
          },
          right: {
            symbol: "🚨",
            label: "失溫生病",
            sub: "立刻保溫送鳥醫",
            zoneTitle: "鳥科急症紅旗",
            items: [
              {
                jp: "[[雙腳無力蹲籠底]]＋[[尾羽隨呼吸上下擺動]]＋雙眼緊閉嗜睡",
                zh: "常伴隨排泄物水稀變色、羽毛髒亂或甩頭吐黏液。",
                bad: "小鳥失溫低血糖數小時內即可致命，切勿等到隔天！"
              }
            ]
          }
        }
      }
    ]
  },

  // 貓尿道阻塞：光譜尺
  "CAT-H02": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "貓咪排尿急診紅綠燈",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "公貓排尿異常到致命尿道阻塞（24–48h）急診分級尺",
          subtitle: "公貓尿道細長，一旦完全堵塞，毒素與高血鉀會在 24–48 小時內造成心律不整猝死！",
          leftLabel: "正常排尿",
          midLabel: "膀胱炎警訊",
          rightLabel: "完全尿閉急診",
          steps: [
            {
              shortLabel: "正常",
              levelTag: "綠燈",
              color: "#10B981",
              jp: "每天 2–4 顆拳頭大小完整尿塊，進砂盆順暢無哀嚎",
              zh: "水分攝取良好，持續維持濕食與乾淨砂盆。",
              scene: "日常觀察"
            },
            {
              shortLabel: "頻尿血尿",
              levelTag: "黃燈",
              color: "#F59E0B",
              jp: "[[尿塊變多變小（硬幣大）、帶粉紅血色、偶爾在砂盆外亂尿]]",
              zh: "常見於自發性膀胱炎（FIC）或泌尿結晶初期，尚有尿液排出但隨時可能堵塞。",
              scene: "24 小時內預約門診驗尿與止痛減壓"
            },
            {
              shortLabel: "滴尿用力",
              levelTag: "橘燈",
              color: "#EA580C",
              jp: "[[反覆進出砂盆蹲很久只滴出幾滴、頻繁舔生殖器、低鳴不安]]",
              zh: "尿道已出現部分阻塞或嚴重痙攣疼痛！",
              scene: "當日立刻就醫（勿誤認為便秘）"
            },
            {
              shortLabel: "完全無尿",
              levelTag: "立刻急診",
              color: "#DC2626",
              jp: "[[超過 12–24 小時完全無尿塊、哀嚎嘔吐、精神虛弱、腹部膀胱脹硬如球]]",
              zh: "急性腎衰＋致命高血鉀隨時引發心臟驟停！",
              scene: "立刻衝 24 小時急診導尿與心電圖監測（絕勿硬擠肚子！）"
            }
          ]
        }
      }
    ]
  },

  // 烏龜環境與疾病對照矩陣
  "TRT-H01": {
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "澤龜 vs 陸龜環境病症表",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "澤龜 vs 陸龜：環境錯誤與對應高發疾病矩陣",
          subtitle: "90% 烏龜疾病源自環境參數設定失誤，治療同時必須修正環境才能根治！",
          headers: ["物種／問題", "常見錯誤環境", "核心致病機轉", "典型症狀表現", "修正與處置重點"],
          rows: [
            {
              group: "💧 澤龜",
              groupType: "g1",
              noSpeak: true,
              ending: "溫差大／吹冷風／盲目冬眠",
              rule: "免疫下降＋肺部細菌感染積液",
              after: "[[肺炎]]（水中歪一邊側浮、仰頭張嘴喘、流鼻泡）",
              zh: "恆溫 28–30°C 乾養保溫＋送爬蟲獸醫注射安全抗生素"
            },
            {
              group: "💧 澤龜",
              groupType: "g2",
              noSpeak: true,
              ending: "水髒未除氯＋無乾燥曬背台",
              rule: "甲殼長期浸水軟化＋細菌／真菌侵蝕",
              after: "[[腐甲爛甲／白眼病]]（甲殼發白鬆軟臭、眼腫緊閉）",
              zh: "除氯過濾換水＋設完全離水曬背台＋爬蟲專科清創"
            },
            {
              group: "🏜️ 陸龜",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "高蛋白飲食＋乾燥缺水不泡澡",
              rule: "尿酸鹽過度濃縮沉澱＋鈣磷失衡",
              after: "[[膀胱結石／金字塔隆背／痛風]]（排不出白酸、後腿無力）",
              zh: "改高纖低蛋白牧草葉菜＋規律淺溫水泡澡＋照 X 光查結石"
            },
            {
              group: "🐢 共通",
              groupType: "g3",
              noSpeak: true,
              ending: "隔玻璃曬太陽／無定期換 UVB",
              rule: "缺乏維生素 D3 無法吸收鈣質",
              after: "[[代謝性骨病 MBD]]（背腹甲按壓發軟、四肢無力變形）",
              zh: "配置專用 UVB 燈（每 6–12 個月更換）＋正確鈣磷比飲食"
            }
          ],
          exceptionNote: "玻璃會阻擋 95% 以上 UVB 紫外線，隔窗曬太陽無法補鈣且有高溫曬死風險！"
        }
      }
    ]
  },

  // 觀賞魚開缸養水 4 週時間軸
  "FSH-C01": {
    tabs: [
      {
        id: "timeline",
        icon: "⏱",
        label: "開缸養水 4 週氮循環軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "新缸養水 4 週氮循環（Nitrogen Cycle）建立時間軸",
          subtitle: "耐心等硝化系統站穩再分批放魚，是擺脫「新魚一週團滅魔咒」的唯一捷徑。",
          tracks: [
            {
              tag: "第 1 週",
              color: "#DC2626",
              nuance: "氨（NH₃）上升期 — 水體劇毒！",
              nowX: 130,
              band: { x1: 60, x2: 200, label: "NH₃ 濃度攀升（尚無足夠亞硝化菌）" },
              points: [{ x: 130, label: "加入除氯水＋硝化菌＋微量氨源" }],
              jp: "此時水雖然看起來很清澈，但[[氨濃度極高]]，千萬不要急著買魚丟進去！",
              zh: "保持過濾與打氣 24 小時運轉，讓菌落附著於陶瓷環與生化棉。"
            },
            {
              tag: "第 2–3 週",
              color: "#F59E0B",
              nuance: "亞硝酸鹽（NO₂⁻）高峰期 — 依然劇毒！",
              nowX: 300,
              band: { x1: 200, x2: 400, label: "NH₃ 開始下降 → NO₂⁻ 飆高" },
              points: [{ x: 300, label: "亞硝化菌建立，硝化菌成長中" }],
              jp: "氨轉為[[亞硝酸鹽（NO₂⁻）]]，對魚鰓與血紅素依然劇毒，繼續耐心等待！",
              zh: "可用滴定試劑觀察 NO₂⁻ 從深紫慢慢退回淡黃色 0 ppm。"
            },
            {
              tag: "第 4 週",
              color: "#10B981",
              nuance: "系統成熟！NH₃ = 0、NO₂⁻ = 0",
              nowX: 480,
              band: { x1: 400, x2: 550, label: "轉化為低毒硝酸鹽 NO₃⁻（可少量放魚）" },
              points: [{ x: 480, label: "測得 0 / 0 → 換水 30% 後分批放魚" }],
              jp: "[[NH₃ = 0 且 NO₂⁻ = 0]] 代表硝化系統熟成！往後每週換水 20–30% 稀釋 NO₃⁻ 即可。",
              zh: "首批只放目標魚數的 1/3，隔 1–2 週水質穩定再慢慢增加。"
            }
          ]
        }
      }
    ]
  },

  // 觀賞魚水質中毒路徑箭頭圖
  "FSH-H01": {
    tabs: [
      {
        id: "arrows",
        icon: "🧭",
        label: "水質中毒與倒缸路徑",
        badge: "箭頭圖",
        type: "arrows",
        data: {
          title: "為什麼「過度餵食或自來水洗濾材」會引發整缸暴斃？",
          subtitle: "看懂氨與亞硝酸鹽的連鎖毒害，一發生浮頭喘氣立刻就能對症急救。",
          cards: [
            {
              badge: "觸發點：菌相崩潰",
              title: "殘餌腐敗 / 餘氯殺光硝化菌",
              color: "#D97724",
              pattern: "point",
              fromLabel: "未養水／殘餌／自來水洗濾材",
              fromSub: "硝化系統失效",
              arrowText: "毒素暴衝",
              toLabel: "氨 (NH₃) 飆升",
              jp: "水中[[游離氨濃度急升]]，直接灼傷魚鰓上皮細胞，魚隻開始焦躁衝撞",
              zh: "鹼性高溫水體中，氨的毒性會成倍放大！"
            },
            {
              badge: "惡化期：血氧阻斷",
              title: "亞硝酸鹽（NO₂⁻）誘發褐血病",
              color: "#8E44AD",
              pattern: "point",
              fromLabel: "高濃度亞硝酸鹽",
              fromSub: "經魚鰓進入血液",
              arrowText: "氧化血紅素",
              toLabel: "組織嚴重缺氧",
              jp: "即使水中打氣充足，魚仍會[[集體浮頭喘氣、魚鰓發暗紫]]",
              zh: "長期低濃度慢性中毒也會讓魚免疫力崩盤、白點爛鰭反覆發作。"
            },
            {
              badge: "黃金急救",
              title: "停餵＋換除氯對溫水＋強打氣",
              color: "#10B981",
              pattern: "point",
              fromLabel: "立刻停餵 48h",
              fromSub: "減少新氨源",
              arrowText: "稀釋解毒",
              toLabel: "換 30–50% 除氯對溫水",
              jp: "同步[[加強打氣＋補優質硝化菌]]，絕勿胡亂往主缸倒成藥！",
              zh: "連續數日少量多次換水並監測試劑直到歸零。"
            }
          ]
        }
      }
    ]
  }
});


// Phase 2.5 Behavior Visuals Overlay
Object.assign(window.PET_VISUALS, {
  "HAM-B02": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "正常囤糧 vs 頰囊發炎",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：倉鼠臉頰鼓起來是「正常塞食物」還是「頰囊阻塞發炎」？",
          subtitle: "觀察「多久消下去」與「口角有沒有臭味硬塊」，24 小時是關鍵分水嶺！",
          left: {
            symbol: "🥜",
            label: "正常囤糧",
            sub: "回窩即吐乾淨",
            zoneTitle: "健康本能表現",
            items: [
              {
                jp: "兩側臉頰對稱或短暫鼓起，[[回到睡窩用前腳推出食物後隨即消平]]",
                zh: "食慾、跑輪與理毛精神完全正常。"
              }
            ]
          },
          overlap: {
            label: "共同外觀",
            sub: "臉頰變大鼓脹",
            zoneTitle: "請觀察 24 小時變化",
            items: [
              {
                jp: "臉頰明顯鼓鼓的、摸起來有東西",
                zh: "先觀察牠回窩後是否順利吐糧，切勿用手用力亂擠臉頰！"
              }
            ]
          },
          right: {
            symbol: "🚨",
            label: "頰囊發炎／脫出",
            sub: "立刻送特寵處理",
            zoneTitle: "需醫療清創／復位警訊",
            items: [
              {
                jp: "[[單側鼓硬超過 24 小時不消]]＋[[嘴角發臭流口水、狂抓臉或掉出粉紅肉球]]",
                zh: "常見於誤食黏性食物、尖銳碎殼或棉花刺傷化膿。",
                bad: "硬擠或自行剪掉脫出組織極易大出血感染致死！"
              }
            ]
          }
        }
      }
    ]
  },
  "RAB-B03": {
    tabs: [
      {
        id: "venn",
        icon: "⚖️",
        label: "貴妃躺 vs 異常倒地",
        badge: "韋恩圖",
        type: "venn",
        data: {
          title: "交集韋恩圖：兔子突然側倒不動是「幸福貴妃躺」還是「抽搐休克」？",
          subtitle: "3 秒觀察呼吸、眼球與呼喚反應，立刻安心或立刻急救。",
          left: {
            symbol: "💖",
            label: "幸福貴妃躺",
            sub: "Bunny Flop",
            zoneTitle: "100% 安全感表現",
            items: [
              {
                jp: "重重側倒、呼吸平穩柔軟，[[一聽到零食袋聲音立刻彈起來]]",
                zh: "不需要搖醒牠，靜靜欣賞這份最高級信任即可！"
              }
            ]
          },
          overlap: {
            label: "共同姿勢",
            sub: "整隻側倒不動",
            zoneTitle: "靜靜看 3 秒確認狀態",
            items: [
              {
                jp: "四肢伸向一側、露出肚子躺著",
                zh: "先看胸口是否平穩起伏、眼球有無異常震顫。"
              }
            ]
          },
          right: {
            symbol: "🚨",
            label: "抽搐／斜頸倒地",
            sub: "特寵急診紅旗",
            zoneTitle: "立刻送特寵醫院",
            items: [
              {
                jp: "[[四肢僵直划水抽動、眼球快速左右震顫、不斷往同側翻滾或叫不醒]]",
                zh: "高度懷疑斜頸前庭失衡、中暑、低血糖或癲癇休克。",
                bad: "切勿強行灌水，立刻保溫防撞火速送特寵急診！"
              }
            ]
          }
        }
      }
    ]
  }
});


// Phase 2.6 Senior Care Visuals Overlay (HHHHHMM 生活品質量表光譜尺)
Object.assign(window.PET_VISUALS, {
  "DOG-C06": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "HHHHHMM 生活品質量表",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "高齡／安寧毛孩生活品質評估尺（HHHHHMM Quality of Life Scale）",
          subtitle: "由獸醫腫瘤學家 Alice Villalobos 醫師建立：7 大指標（疼痛、飢餓、水分、衛生、快樂、行動、好日子比例）各 0–10 分，總分滿分 70 分。",
          leftLabel: "0–35 分（嚴重受苦）",
          midLabel: "36–50 分（需加強緩和照護）",
          rightLabel: "51–70 分（良好生活品質）",
          steps: [
            {
              shortLabel: "51–70 分",
              levelTag: "良好安老",
              color: "#10B981",
              jp: "疼痛控制良好、願意進食喝水、仍對散步推車或家人互動有快樂反應",
              zh: "好日子明顯多於壞日子，持續維持無障礙與半年健檢即可。",
              scene: "維持現有高齡照護與定期追蹤"
            },
            {
              shortLabel: "36–50 分",
              levelTag: "加強緩和",
              color: "#F59E0B",
              jp: "[[開始需要輔具起身、食慾起伏、偶爾失禁或夜間焦躁]]，但經調整仍能安穩休息",
              zh: "進入需要積極介入「安寧緩和醫療（Palliative Care）」的階段。",
              scene: "與獸醫討論強化止痛、防褥瘡、居家營養支持與照護者喘息規劃"
            },
            {
              shortLabel: "≤ 35 分",
              levelTag: "安寧決策",
              color: "#DC2626",
              jp: "[[無法有效止痛、長期拒食脫水、無法翻身或反覆嚴重呼吸困難]]，壞日子已遠多於好日子",
              zh: "代表毛孩每天承受的痛苦已超過快樂。",
              scene: "全家與主治獸醫師深入討論最後階段的無痛尊嚴與告別規劃"
            }
          ]
        }
      }
    ]
  }
});


// Phase 3 Disease Specialty Visuals Overlay (IVDD 5級光譜尺 + FIP 鑑別矩陣)
Object.assign(window.PET_VISUALS, {
  "DOG-H03": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "IVDD 神經 5 級分級尺",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "犬椎間盤突出（IVDD）神經學 1–5 級分級與處置時機光譜",
          subtitle: "越早發現在第 1–2 級嚴格籠休，保守治療成功率越高；進入第 4–5 級屬分秒必爭的外科黃金窗！",
          leftLabel: "Grade 1（僅背痛）",
          midLabel: "Grade 3（無法行走）",
          rightLabel: "Grade 5（深層痛覺喪失）",
          steps: [
            {
              shortLabel: "Grade 1",
              levelTag: "輕度痛",
              color: "#10B981",
              jp: "[[僅有背痛／弓背發抖慘叫]]，四肢步態完全正常",
              zh: "保守治療（嚴格籠休 4–6 週＋獸醫止痛）恢復率 > 80–90%。",
              scene: "立刻限制活動、水平托抱就醫"
            },
            {
              shortLabel: "Grade 2",
              levelTag: "共濟失調",
              color: "#F59E0B",
              jp: "[[後肢搖晃如喝醉、交叉打結、腳背偶爾翻折踩地]]，但仍可勉強自行行走",
              zh: "脊髓已受壓迫，須由獸醫評估嚴格籠休或進階 MRI 手術。",
              scene: "當日就醫＋嚴格籠休防惡化"
            },
            {
              shortLabel: "Grade 3–4",
              levelTag: "癱瘓急診",
              color: "#EA580C",
              jp: "[[後肢完全無法自行站立行走（癱瘓）]]，常合併無法自主排尿（需擠尿），但深層痛覺尚存",
              zh: "減壓手術（半椎板切除術）恢復行走率高達 85–95%！",
              scene: "立刻聯繫具備神經外科／MRI 能力醫院評估手術"
            },
            {
              shortLabel: "Grade 5",
              levelTag: "最高急診",
              color: "#DC2626",
              jp: "[[後肢完全癱瘓＋深層痛覺喪失]]（用力夾腳趾骨頭毫無回頭反應）",
              zh: "黃金手術搶救窗為 [[24–48 小時內]]，時間拖越久預後越差，須立刻急診！",
              scene: "分秒必爭！立刻衝神經外科急診！"
            }
          ]
        }
      }
    ]
  },
  "CAT-H04": {
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "口炎・感冒・FIP 鑑別表",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "貓咪拒食／發燒／流口水：口炎、貓感冒與 FIP 鑑別矩陣",
          subtitle: "同樣表現出「食慾不振、變瘦、精神差」，透過關鍵合併特徵快速分辨就醫方向。",
          headers: ["疾病類型", "好發族群", "病因／機轉", "典型核心症狀", "關鍵檢查與處置"],
          rows: [
            {
              group: "🦷 口炎／牙吸收",
              groupType: "g1",
              noSpeak: true,
              ending: "成貓至高齡貓",
              rule: "口腔免疫發炎或牙根侵蝕神經",
              after: "[[想吃卻咬一口慘叫逃開、臭口水帶血絲、抓嘴、毛不理變油]]",
              zh: "全口齒科 X 光＋拔除病變牙齒（80%+ 顯著緩解）"
            },
            {
              group: "🤧 貓上呼吸道",
              groupType: "g2",
              noSpeak: true,
              ending: "幼貓／未打疫苗／高壓貓",
              rule: "皰疹病毒 (FHV) 或卡里西 (FCV)",
              after: "[[打噴嚏、濃鼻涕、眼紅流淚、舌頭破洞潰瘍]]",
              zh: "支持療法、溫熱誘食、霧化舒緩與防二次細菌感染"
            },
            {
              group: "💧 濕式 FIP",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "2 歲以下年輕貓最高發",
              rule: "冠狀病毒突變致血管炎滲出",
              after: "[[抗生素無效高燒＋腹水（大肚子）或胸水喘氣＋暴瘦]]",
              zh: "抽取腹胸水檢查＋血檢白球比 (A:G) → 儘早啟動抗病毒醫療！"
            },
            {
              group: "🧠 乾式 FIP",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "年輕貓或免疫低下貓",
              rule: "多器官肉芽腫／眼與神經侵犯",
              after: "[[持續發燒＋虹膜變色眼霧（葡萄膜炎）＋走路搖晃抽搐]]",
              zh: "血檢 A:G 比、眼檢與 PCR → 及早抗病毒處置大幅提升治癒率！"
            }
          ],
          exceptionNote: "現代抗病毒療法已徹底改寫 FIP 預後，早期確診介入治癒率極高，切勿因過時觀念輕言放棄！"
        }
      }
    ]
  }
});


// Phase 3+ Exotic Species Visuals Overlay (天竺鼠、蜜袋鼯、刺蝟、角蛙 4 組 SVG 圖表)
Object.assign(window.PET_VISUALS, {
  "GNP-H01": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "缺維 C 壞血病進展尺",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "天竺鼠維生素 C 缺乏症（壞血病）漸進惡化分級尺",
          subtitle: "天竺鼠體內無法合成維生素 C，停補短短 2 週即可從微弱不適進展至後肢癱軟！",
          leftLabel: "充足健康",
          midLabel: "早期缺乏（1–2週）",
          rightLabel: "重度壞血病急診",
          steps: [
            {
              shortLabel: "充足",
              levelTag: "綠燈",
              color: "#10B981",
              jp: "每天攝取 10–30 mg（新鮮甜椒／深綠葉菜或維 C 錠），毛亮愛吹口哨",
              zh: "膠原蛋白與免疫力正常，關節齒科健康。",
              scene: "維持每日直接口服補充（不滴水瓶）"
            },
            {
              shortLabel: "早期缺乏",
              levelTag: "黃燈",
              color: "#F59E0B",
              jp: "[[毛髮乾粗凌亂、變得安靜少吹口哨、偶爾打噴嚏流鼻水、體重微降]]",
              zh: "免疫防線開始下降，傷口癒合變慢，極易併發肺炎。",
              scene: "立刻檢視飲食並每日直接補維 C，若流鼻水儘速就醫"
            },
            {
              shortLabel: "關節腫痛",
              levelTag: "橘燈",
              color: "#EA580C",
              jp: "[[腳踝膝蓋關節腫大發熱、觸碰哀鳴、不願走動、挑軟不吃硬草]]",
              zh: "關節腔與牙齦微出血疼痛，隨時可能併發致命腸胃停滯！",
              scene: "當日送特寵醫院接受高劑量維 C 與止痛支持"
            },
            {
              shortLabel: "癱軟停便",
              levelTag: "立刻急診",
              color: "#DC2626",
              jp: "[[後肢拖行假性癱瘓、牙齦滲血、完全拒食停便、消瘦虛弱]]",
              zh: "重度壞血病合併腸胃停滯，未即時介入恐休克死亡。",
              scene: "立刻急診住院輸液、注射／高劑量口服維 C 與草粉輔助！"
            }
          ]
        }
      }
    ]
  },

  "SGL-H01": {
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "蜜袋鼯飲食鈣磷地雷表",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "蜜袋鼯飲食配置：安全科學食譜 vs 致癱瘓（MBD）高磷地雷矩陣",
          subtitle: "維持整體飲食鈣磷比（Ca:P）約 2:1，是預防蜜袋鼯後肢癱瘓的唯一防線！",
          headers: ["飲食分類", "代表食物／食譜", "鈣磷比／風險", "對蜜袋鼯健康影響", "正確餵食建議"],
          rows: [
            {
              group: "✅ 科學主食",
              groupType: "g1",
              noSpeak: true,
              ending: "BML / HPW / TPG 完整食譜",
              rule: "精算鈣磷比約 2:1",
              after: "[[骨骼強健、毛色亮澤、零低血鈣癱瘓風險]]",
              zh: "嚴格按原配方製作冷凍分裝，勿隨意缺漏成分"
            },
            {
              group: "⚠️ 適量配菜",
              groupType: "g2",
              noSpeak: true,
              ending: "木瓜、蘋果、藍莓、秋葵、羽衣甘藍",
              rule: "低草酸／均衡蔬果",
              after: "補充天然維生素與纖維（搭配主食）",
              zh: "作為科學食譜搭配蔬果，不可單獨當唯一主食"
            },
            {
              group: "🔴 致癱地雷",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "純水果＋大量麵包蟲／玉米／雞肉",
              rule: "磷遠高於鈣（嚴重失衡！）",
              after: "[[抽乾骨鈣 → 後肢癱瘓拖行、低血鈣抽搐、病理性骨折（MBD）]]",
              zh: "麵包蟲僅能當極偶爾獎勵（每週 1–2 隻），絕不可當主食！"
            },
            {
              group: "🔴 劇毒禁止",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "葡萄／葡萄乾、洋蔥大蒜、巧克力、酪梨",
              rule: "急性腎毒／溶血／神經心毒",
              after: "[[急性器官衰竭、貧血抽搐致命]]",
              zh: "永久嚴禁餵食，廚房與餐桌妥善收好"
            }
          ],
          exceptionNote: "蜜袋鼯一旦出現爬慢、滑落或後肢拖行，請立刻移至低矮軟箱並火速送特寵照 X 光確認 MBD！"
        }
      }
    ]
  },

  "HDG-H01": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "刺蝟溫度安全紅綠燈",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "非洲迷你刺蝟環境溫度安全光譜（嚴防致命冬眠試圖與中暑）",
          subtitle: "寵物刺蝟來自熱帶非洲，全年必須維持精準恆溫，22°C 以下是寒流頭號殺手！",
          leftLabel: "< 20°C（致命低溫休克）",
          midLabel: "24–28°C（黃金恆溫）",
          rightLabel: "> 30°C（熱衰竭中暑）",
          steps: [
            {
              shortLabel: "< 21°C",
              levelTag: "致命急診",
              color: "#DC2626",
              jp: "[[誘發致命「冬眠試圖」]]：肚子冰冷、縮球叫不醒、搖晃無力、器官衰竭",
              zh: "絕非正常冬眠！數小時內即可喪命。",
              scene: "立刻貼身緩慢回溫 30–60 分鐘（勿用吹風機！）並急送特寵"
            },
            {
              shortLabel: "22–23°C",
              levelTag: "偏冷警戒",
              color: "#F59E0B",
              jp: "高齡或體弱刺蝟已可能出現食慾減退、不跑輪、活動變慢",
              zh: "處於低溫臨界邊緣，寒流夜裡隨時跌破紅線。",
              scene: "立刻調高無光陶瓷燈溫控設定至 25–26°C"
            },
            {
              shortLabel: "24–28°C",
              levelTag: "黃金恆溫",
              color: "#10B981",
              jp: "[[最適健康區間]]（高齡刺建議 25–28°C）：活力充沛、食慾佳、夜晚開心跑輪",
              zh: "搭配無光陶瓷燈＋精準溫控器＋雙溫度計監控最安心。",
              scene: "維持現狀並定期檢查燈泡與感溫線"
            },
            {
              shortLabel: "> 30°C",
              levelTag: "中暑紅旗",
              color: "#EA580C",
              jp: "[[張嘴喘氣、流口水、攤平虛弱、皮膚發紅]]（熱衰竭中暑！）",
              zh: "台灣盛夏不開冷氣悶在塑膠箱內極易熱衰竭。",
              scene: "立刻移至涼爽處以微涼濕毛巾降溫並緊急送醫"
            }
          ]
        }
      }
    ]
  },

  "FRG-H01": {
    tabs: [
      {
        id: "matrix",
        icon: "📊",
        label: "角蛙五大急症外觀速判表",
        badge: "對照矩陣",
        type: "matrix",
        data: {
          title: "角蛙外觀異常速判矩陣（紅腿・水腫・阻塞・MBD・眼霧）",
          subtitle: "養成每 2 天從「透明箱底」偷看腹部與大腿內側的習慣，不抓牠也能早早抓出急症！",
          headers: ["異常類型", "最明顯外觀特徵", "常見致病元兇", "緊急等級", "第一時間處置"],
          rows: [
            {
              group: "🔴 紅腿病",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "大腿內側／腹部鮮紅充血斑點、潰瘍",
              rule: "水質髒污氨毒灼傷＋細菌侵入敗血",
              after: "[[極高致命急症]]（翻正反射消失休克）",
              zh: "立刻換乾淨除氯淺水，火速送兩棲爬蟲獸醫！"
            },
            {
              group: "🔴 全身水腫",
              groupType: "ex",
              isException: true,
              noSpeak: true,
              ending: "四肢與全身像透明水球腫脹，排尿不消",
              rule: "水質中毒、腎衰、滲透壓失衡或感染",
              after: "[[重度急症]]（絕不可自行拿針戳破！）",
              zh: "換潔淨除氯淺水，立刻送兩棲獸醫等滲浴與查因"
            },
            {
              group: "🟠 腸阻塞／脫肛",
              groupType: "g2",
              noSpeak: true,
              ending: "3–4 週不排便、腹側硬塊或屁股掉紅肉球",
              rule: "在椰土／碎石上撲食吞入底材",
              after: "[[脫肛須立刻急診]]／阻塞漸進危命",
              zh: "脫肛滴生理食鹽水保濕衝醫院；日後改生化棉夾餵"
            },
            {
              group: "🟡 MBD 軟下巴",
              groupType: "g1",
              noSpeak: true,
              ending: "下顎變軟歪斜合不緊（微笑嘴）、無力",
              rule: "長期只餵單一高磷活餌未補鈣粉 D3",
              after: "[[慢性骨骼脫鈣]]（進食困難）",
              zh: "改輪替角蛙專用糧與沾鈣活餌，送醫評估補鈣"
            },
            {
              group: "🟡 角膜眼霧",
              groupType: "g3",
              noSpeak: true,
              ending: "眼球出現白色雲霧斑塊、捕食常咬偏",
              rule: "過度餵食高脂乳鼠／大麥蟲致血脂沉積",
              after: "[[慢性視力退化]]＋常合併脂肪肝",
              zh: "立刻戒乳鼠拉長餵食間隔至 7–14 天減重"
            }
          ],
          exceptionNote: "洗刷角蛙飼養盒與生化棉嚴禁使用洗碗精或肥皂！僅用清水與除氯水即可避免經皮劇毒。"
        }
      }
    ]
  }
});


// Phase 4 Popular SVG Visuals (+5 requested high-utility diagrams)
Object.assign(window.PET_VISUALS, {
  // 1. 狗狗壓力與警告升級 5 階段光譜尺
  "DOG-B01": {
    tabs: [
      {
        id: "scale",
        icon: "🎚",
        label: "犬類警告升級光譜尺",
        badge: "光譜尺",
        type: "scale",
        data: {
          title: "犬類衝突升級階梯（Canine Ladder of Aggression）五階段光譜",
          subtitle: "狗狗從不會「無預警咬人」！看懂前期溫和安定訊號立刻給空間，永遠不會走到低吼或咬人。",
          leftLabel: "禮貌降溫（安定訊號）",
          midLabel: "明確警告（低吼露齒）",
          rightLabel: "被迫防衛（撲咬）",
          steps: [
            {
              shortLabel: "Lv.1 微焦慮",
              levelTag: "安定訊號",
              color: "#10B981",
              jp: "[[打哈欠、快速舔鼻、撇頭不看你、假裝聞地板]]",
              zh: "禮貌表達「我有點不自在，請放慢動作」。",
              scene: "立刻放緩動作、停止擁抱或逼近"
            },
            {
              shortLabel: "Lv.2 退避",
              levelTag: "想離開",
              color: "#84CC16",
              jp: "[[起身走開、耳朵緊貼後壓、尾巴下垂夾緊、彎腰縮身]]",
              zh: "試圖主動拉開距離結束互動。",
              scene: "千萬不要追上去硬抓或拉回來！"
            },
            {
              shortLabel: "Lv.3 定格",
              levelTag: "高度警戒",
              color: "#F59E0B",
              jp: "[[全身突然僵硬定格、露出眼白（鯨魚眼）、尾巴高舉小幅快震]]",
              zh: "已逼近忍耐極限，再進一步就會發出聲音警告！",
              scene: "立刻停手、側身緩慢後退"
            },
            {
              shortLabel: "Lv.4 低吼",
              levelTag: "最後警告",
              color: "#EA580C",
              jp: "[[發出低沉喉音低吼、皺鼻掀唇露犬齒、身體僵直緊盯]]",
              zh: "最後的安全警報器！[[絕對不可處罰低吼]]，否則下次會直接跳過警告咬人。",
              scene: "立刻撤離壓力源，事後排查疼痛或資源衝突"
            },
            {
              shortLabel: "Lv.5 咬擊",
              levelTag: "被迫防衛",
              color: "#DC2626",
              jp: "[[空咬警告（Air Snap）→ 實質啃咬]]",
              zh: "所有溫和訊號都被忽視後的最後防衛手段。",
              scene: "尋求獸醫（先排痛）＋正向行為訓練師協助"
            }
          ]
        }
      }
    ]
  },

  // 2. 貓咪居家安全與資源配置黃金公式積木條
  "CAT-C01": {
    slots: {
      label: "養貓居家安全與資源配置「黃金五積木」",
      hint: "做好這 5 項，直接擋掉 80% 都市貓咪意外與壓力性膀胱炎！",
      blocks: [
        { text: "全屋防墜網", role: "安全底線", kind: "verb" },
        { text: "貓砂盆 N+1", role: "分散無蓋大盆", kind: "core" },
        { text: "垂直跳台躲藏", role: "領地安全感", kind: "noun" },
        { text: "多點寬水碗＋濕食", role: "40-60ml/kg", kind: "mod" },
        { text: "睡前 15 分狩獵", role: "放電不夜跑", kind: "particle" }
      ]
    }
  },

  // 3. 成兔 80% 牧草黃金飲食積木條
  "RAB-C02": {
    slots: {
      label: "成兔每日飲食「黃金比例積木條」（防牙刺、尿鈣與腸胃停滯）",
      hint: "成兔（6 個月以上）請將高鈣苜蓿草換成提摩西／果園草！",
      blocks: [
        { text: "80%+ 無限牧草", role: "提摩西／果園草", kind: "core" },
        { text: "10% 新鮮深綠葉菜", role: "洗淨擦乾適量", kind: "mod" },
        { text: "5% 定量單一飼料", role: "體重 2–3%", kind: "noun" },
        { text: "重陶瓷大水碗", role: "天天換淨水", kind: "particle" },
        { text: "零澱粉／極少量果乾", role: "禁麵包餅乾", kind: "verb" }
      ]
    }
  },

  // 4. 魚缸每週換水不倒缸 5 步 SOP 積木條（追加至既有 FSH-C01）
  "FSH-C01": {
    slots: {
      label: "觀賞魚每週換水「不倒缸 5 步 SOP 公式」",
      hint: "絕不整缸全換、絕不用自來水沖洗陶瓷環生化濾材！",
      blocks: [
        { text: "1. 抽掉 20–30% 舊水", role: "順便吸底砂便便", kind: "noun" },
        { text: "2. 原缸舊水涮濾棉", role: "保護硝化菌不死", kind: "core" },
        { text: "3. 新水 100% 除氯", role: "水質穩定劑／曝氣", kind: "particle" },
        { text: "4. 確認溫差 < 2°C", role: "防震盪白點病", kind: "mod" },
        { text: "5. 緩慢沿缸壁注入", role: "不衝散底砂驚嚇魚", kind: "verb" }
      ]
    },
    tabs: window.PET_VISUALS["FSH-C01"].tabs
  },

  // 5. 新領養狗狗 3-3-3 適應期時間軸
  "DOG-C01": {
    tabs: [
      {
        id: "timeline",
        icon: "⏱",
        label: "新寵到家 3-3-3 適應軸",
        badge: "時間軸",
        type: "timeline",
        data: {
          title: "領養／新接狗狗回家「3 天・3 週・3 個月」心理適應時間軸",
          subtitle: "給毛孩足夠的時間建立安全感，前幾天退縮、不吃或發抖完全正常，切忌急著強迫社交！",
          tracks: [
            {
              tag: "前 3 天",
              color: "#F59E0B",
              nuance: "壓力緊繃與防備期（不逼迫！）",
              nowX: 130,
              band: { x1: 60, x2: 200, label: "躲藏、胃口差、試探環境安全" },
              points: [{ x: 130, label: "給安靜小窩、不帶去人多處" }],
              jp: "這幾天牠可能[[不敢吃飯、一直躲角落或發抖]]，重點是保持安靜規律、絕不勉強親友輪流抱牠！",
              zh: "先把安全休息區與穩定散步如廁節奏建立起來。"
            },
            {
              tag: "第 3 週",
              color: "#0EA5E9",
              nuance: "開始放鬆與展現真實個性期",
              nowX: 300,
              band: { x1: 200, x2: 400, label: "熟悉作息、開始互動與測試界線" },
              points: [{ x: 300, label: "展開溫和正向訓練與社會化" }],
              jp: "慢慢理解這個家是安全的，[[真實活潑或調皮個性開始浮現]]，正是建立生活規矩與正向獎勵的黃金期！",
              zh: "固定吃飯、嗅聞散步與獨處短練節奏。"
            },
            {
              tag: "第 3 個月",
              color: "#10B981",
              nuance: "深度信任與真正把這當成家",
              nowX: 480,
              band: { x1: 400, x2: 550, label: "建立緊密依附與穩定安全感" },
              points: [{ x: 480, label: "彼此默契成形！" }],
              jp: "狗狗已[[完全信任你與這個家]]，情緒與作息趨於穩定，成為最可靠的家人！",
              zh: "持續維持定期健康檢查與每月心絲蟲驅蟲。"
            }
          ]
        }
      }
    ]
  }
});
