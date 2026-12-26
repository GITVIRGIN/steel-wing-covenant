// 钢翼盟约 — 第六章 · 静默壁（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 6,
  "id": "ch06",
  "nodeIdPrefix": "c6_",
  "title": "第六章 · 静默壁",
  "badge": "第六章",
  "status": "complete",
  "entry": "c6_01",
  "nextChapter": "ch07",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "本轮口径：一条主干路径 14,000–15,000 个中文可读字符（用户要求 ≥14,000）。实际值写在 contentActual，并与 ch06-notes.json 的实测数字一致。"
  },
  "contentActual": {
    "mainPathCjk": 14471,
    "bodyCjk": 13943,
    "corpusCjk": 18855,
    "nodes": 311,
    "choices": 7,
    "options": 22,
    "boundedWalks": 64,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch06-selfcheck.mjs：按引擎语义（requires / nextIf / variants / 选项顺序 / effects）从 c6_01 有界遍历。主干路径只统计该路径上真正显示过的文本（节点文本或命中的变体 + 被选项的文案 + 该选项的反应），不把互斥分支相加；语料总量统计全章节点文本、变体、选项文案与选项反应之和。G23 修复轮改跑 64 条有界走法（4 个前置状态 × 16 个取项模式）：显示字数 14,393–14,551，正文（不含选项文案与反应）13,883–14,033；头条路径（seedConcord、每个选择取第一个可用项）显示 14,471 / 正文 13,943，四个章末结果各有见证。"
  },
  "decisions": [
    "c6_choice_nova",
    "c6_choice_entry",
    "c6_choice_data",
    "c6_choice_power",
    "c6_choice_fire",
    "c6_choice_publish",
    "c6_choice_custody"
  ],
  "outcomeNodeIds": [
    "out_ch6_concord",
    "out_ch6_scarlet",
    "out_ch6_spire",
    "out_ch6_neutral"
  ],
  "scenes": [
    "orbit",
    "ship_rail",
    "bridge",
    "hangar",
    "commandroom",
    "reactor",
    "battle",
    "shot_c6_silent_wall",
    "shot_c6_coil_removed",
    "shot_c6_cut_junction",
    "shot_c6_array_labor",
    "shot_c6_tug_capture",
    "shot_c6_record_under_fire",
    "shot_c6_fire_precision",
    "shot_c6_fire_array",
    "shot_c6_shadow_exit",
    "shot_v9_ch06_corridor_wait",
    "shot_v9_ch06_station_seal"
  ],
  "companionMilestones": {
    "ivna": [
      "静默壁外的等待里，她按队列规程压住全舰的电台，以免申请因无线电违规而作废",
      "断电对峙：她自己站到线缆干管的配电盘前面，把手放在总闸上，等的是谁有权下这一刀",
      "撤离战里她把舰桥的射击权扣在自己手里；校准站在她嘴里第一次不叫站，叫战场"
    ],
    "doran": [
      "进站前把灰鸢的左肩牵引挂钩改成吊挂用的双环，为的是接站上那件校准标准件",
      "把对照组数据拆成三份：舰上日志一份、公开副本一份、箱底一份（第三份没告诉任何人）",
      "打完仗在工具箱上分饼干和辣酱，先把最硬的两块挑走，理由是他牙好"
    ],
    "nova": [
      "提交窗口前把观察员模板摊开：照实写会把矿站送进灰塔的名单，不写她自己的编号会进「不可用」",
      "第一次在自己的报告里写下结论栏，不再只抄例句",
      "夜里决定公开或沉默：她把对照组数据的去留从灰塔的手里拿了出来"
    ],
    "vera": [
      "主动决定动手：进站之前拆掉夜枭右腿空壳里那枚登记线圈，事后才报",
      "断电对峙里把章程原文念给全舰听，包括「终止权在船方」那一句",
      "撤离战里不等命令把夜枭摆到能记录首发弹的位置；她的手还会去摸接口箱原来那一片"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch6_concord": {
      "chapter": "ch06",
      "title": "章末结果 · 交回序列",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "伊芙娜按规程把对照组数据写成正式报告，循联合序列上报。校准站做过的事头一回落在能盖章的纸上。",
      "consequences": [
        "渡鸦号的下一张命令是回联合港：正式报告要在岸上写，证人也要在岸上登记。",
        "静默壁的登记扫描留下了本舰的完整记录，站方档案那一栏写着「待核」；这条记录会跟着船进港。",
        "诺瓦的那一页报告被并进附件；她没有删掉自己的结论栏。"
      ],
      "nextHook": "联合港里等着的不只是船坞，还有安全处的归档室——而这张报告把所有人的名字都写在了同一页上。",
      "continuesTo": "ch07",
      "continueHint": "第七章从「船必须回联合港补修，而安全处已经在港口等着归档所有人」继续。"
    },
    "out_ch6_scarlet": {
      "chapter": "ch06",
      "title": "章末结果 · 先送矿站",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "对照组数据没进任何一家的档案柜，先经外环电台发到矿站手里。矿站拿到了能自保的证据，也把后果一起接过去。",
      "consequences": [
        "三个矿站在一晚上之内关掉了本季的校准申请，改用手工测角；冬天的补给表被他们自己重排了。",
        "灰塔很快会知道数据是从哪条船上过去的；渡鸦号的名字会出现在两份名单上，一份是灰塔的，一份是安全处的。",
        "船还得进港：船身需要坞修，而联合港是这一带唯一有对应规格坞位的港口。"
      ],
      "nextHook": "带着空货舱和一船纸进联合港，等于把手里的筹码全换成别人手里的把柄。",
      "continuesTo": "ch07",
      "continueHint": "第七章从「数据已经发出去、船上只剩副本，而船必须进港修理」继续。"
    },
    "out_ch6_spire": {
      "chapter": "ch06",
      "title": "章末结果 · 按章程举报",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "数据循着灰塔自己的章程递回去，成了一份针对首席观测员的内部合规举报。递交人签着诺瓦·岑。",
      "consequences": [
        "观测局给渡鸦号发了一张临时通行证，条件是把船开到联合港接受问询，证词按章程逐条记录。",
        "举报在观测局内部掀起的动静比谁都小：三天之内不会有结论，但维斯特的每一次校准都会被留档复核。",
        "诺瓦的编号还在名册上，只是「观察员」那一栏后面多了一个括号。"
      ],
      "nextHook": "按章程走的路最慢，可后续文件都需要诺瓦本人到场签署。",
      "continuesTo": "ch07",
      "continueHint": "第七章从「船带着临时通行证进港、要在岸上留下证词」继续。"
    },
    "out_ch6_neutral": {
      "chapter": "ch06",
      "title": "章末结果 · 锁在舰上",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "三份数据都在船上：舰上日志一份、公开副本一份、箱底一份。三边都在找，三边都没拿到。",
      "consequences": [
        "校准站对外只说渡鸦号「未完成校准离站」；这份说法把船的证书停在半路上，也把它的去向变成了三边都想知道的事。",
        "船身撑不到第二次交火：右舷外板与两个推进环必须进坞修，而最近的坞位在联合港。",
        "四个人的名字现在都挂在同一件东西上——一件没法交给任何人保管的东西。"
      ],
      "nextHook": "箱底那一份没有被写进任何清单。船进港的时候，带着它的人会先被搜身，还是先被问话？",
      "continuesTo": "ch07",
      "continueHint": "第七章从「船必须进港大修、货舱里却留着三边都想要的三份证据」继续。"
    }
  },
  "nodes": {
    "c6_01": {
      "id": "c6_01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "沧澜高轨，锚链最后一枚浮标亮在舰首左前方。静默壁校准站压在浮标内侧：一根放平的长脊，脊尾立着校准阵列，开口正对航道，冷白标记灯一圈圈咬住边界。渡鸦号泊在圈外，主动探测全关，被动接收机贴着队列信号听。",
      "variants": [],
      "next": "c6_02",
      "presentationScene": "orbit"
    },
    "c6_02": {
      "id": "c6_02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“申请递上去四小时零七分。”伊芙娜盯着队列屏，“后面又塞进两条船。没回话，也没退件。就这么耗着。”",
      "next": "c6_03",
      "presentationScene": "orbit"
    },
    "c6_03": {
      "id": "c6_03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "队列终端只给五栏：申请编号、船名、货类、等待时长、答复。答复栏空得刺眼。航道图上，静默壁的范围画成一个圆，圆边正卡在最后一枚浮标上——圈内禁主动呼叫、禁主动照射、禁武器通电。",
      "next": "c6_04",
      "presentationScene": "orbit"
    },
    "c6_04": {
      "id": "c6_04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“这儿按仪器区管，规矩比港口细。”诺瓦指尖在几行小字上点了点，“主动呼叫、主动照射、武器上电，犯一样记一次干扰。申请当场作废，船名挂进备注，连申辩的窗口都不留。”",
      "next": "c6_05",
      "presentationScene": "orbit"
    },
    "c6_05": {
      "id": "c6_05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“不呼叫它，它怎么知道船到了，该来接我们？”",
      "next": "c6_06",
      "presentationScene": "orbit"
    },
    "c6_06": {
      "id": "c6_06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“申请已经在队列里，编号也发你了。”诺瓦把申请页甩到你这边，“先啃条件，再从队列口提交。别另开频道催，它不吃软也不吃硬。”",
      "next": "c6_07",
      "presentationScene": "orbit"
    },
    "c6_07": {
      "id": "c6_07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“等候期间走了三条船。”薇拉调出记录，“两条没等到答复。一条熬了十一小时，换来不受理，理由栏空白。”",
      "next": "c6_08",
      "presentationScene": "orbit"
    },
    "c6_08": {
      "id": "c6_08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“退掉那条，谁家的？”",
      "next": "c6_09",
      "presentationScene": "orbit"
    },
    "c6_09": {
      "id": "c6_09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“民用货类，外环呼号前缀。船名被抹了。”薇拉把时间栏放大，“三条船的进出时间都留着，前后误差不到半分钟。”",
      "next": "c6_10",
      "presentationScene": "orbit"
    },
    "c6_10": {
      "id": "c6_10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号的锚点参照在上次抢修时换过一段，读数一直飘。联合规程写死了：偏掉的参照不能带队走补给线。外环冬季船队两天后装货，十七个矿站的补给表全压在那一天。整条锚链上，只剩这个站还能盖参照修正章。",
      "next": "c6_a01",
      "presentationScene": "orbit"
    },
    "c6_a01": {
      "id": "c6_a01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我这儿只认焊缝。”铎兰从机库频道接进来，背景里风炮直喘，“二号到三号之间，两米四那段是后换的。换的时候船晃得人站不住，焊口返了两回。偏多少拿仪器测，别让我拿眼睛给它盖章。”",
      "next": "c6_a02",
      "presentationScene": "orbit"
    },
    "c6_a02": {
      "id": "c6_a02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“就这么带着偏差走，路上会出什么事？”",
      "next": "c6_a03",
      "presentationScene": "orbit"
    },
    "c6_a03": {
      "id": "c6_a03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“短途还能糊弄。两天路，一天偏几公里，第二天就偏出十几公里。”铎兰顿了顿，“外环路标稀，锚点数岔一个，后头一串船跟着摸黑。”",
      "next": "c6_a04",
      "presentationScene": "orbit"
    },
    "c6_a04": {
      "id": "c6_a04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“退路也有。”伊芙娜把外环线拉近，“手测，速度砍半，队形拉长。那条老运输船跟不上，要么少带它，要么把装货推迟三天。”",
      "next": "c6_a05",
      "presentationScene": "orbit"
    },
    "c6_a05": {
      "id": "c6_a05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“三天得从冬储后半张表里借。”诺瓦盯着那串日期，“借一次还补得回来，再借，矿站就得减用量。我们在这儿多等一小时，他们那边就少一小时的底。”",
      "next": "c6_a06",
      "presentationScene": "orbit"
    },
    "c6_a06": {
      "id": "c6_a06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "队列终端的等待时长又跳了一分钟。主屏右上角摊着冬储表第一页：三个矿站，站名后各挂一串日期，最近的那个卡在后天中午。",
      "next": "c6_11",
      "presentationScene": "orbit"
    },
    "c6_11": {
      "id": "c6_11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“保持冷态，队位不动，不许呼叫。照常换班。”伊芙娜转向诺瓦，“你的例行提交还剩一个半小时。”",
      "next": "c6_12",
      "presentationScene": "orbit"
    },
    "c6_12": {
      "id": "c6_12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“知道。写完去观察廊歇会儿眼睛，四十分钟后回来。”诺瓦揉着眉骨，朝屏幕撇嘴，“这玩意儿快把我烤成鱼干了。”",
      "next": "c6_a07",
      "presentationScene": "orbit"
    },
    "c6_a07": {
      "id": "c6_a07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：静默壁民邮台来话，本舰有四个包裹，靠泊后转交。\n广播：本周舰内热水用量超出一成。值班表追加一条：泡茶用半杯水。",
      "next": "c6_a08",
      "presentationScene": "orbit"
    },
    "c6_a08": {
      "id": "c6_a08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥舷窗外，静默壁那根长脊纹丝不动。阵列开口慢慢转，冷白标记点一线钉在最后一枚浮标上，把航道边沿卡得死死的。",
      "next": "c6_13",
      "presentationScene": "orbit"
    },
    "c6_13": {
      "id": "c6_13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：三号机库申请外部电源一小时，用于替换参照件的保温与复测。\n广播：餐厅两台加热台停一台。晚饭只开一号台，加热时间翻倍。",
      "next": "c6_14",
      "presentationScene": "orbit"
    },
    "c6_14": {
      "id": "c6_14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_silent_wall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "交班后，舰桥只剩伊芙娜和两个值夜员。你从队列终端前挪开，答复栏还空着。窗外长脊钉在轨道上，阵列开口慢慢转，冷白标记灯一格一格扫过舷窗。",
      "variants": [
        {
          "requires": [
            "out_ch5_concord"
          ],
          "text": "交班后，舰桥留下伊芙娜和两名值夜员。上一趟的正式执行记录已送港务处，回执压在日志里；静默壁的答复栏空着。你把队列交给下一班，退出舰桥。"
        },
        {
          "requires": [
            "out_ch5_scarlet"
          ],
          "text": "交班后，舰桥留下伊芙娜和两名值夜员。上一趟末批药走的影子线，公开交付栏留着缺口，经手账按船上定的办法存着。静默壁答复栏没动静，你先去换班。"
        },
        {
          "requires": [
            "out_ch5_spire"
          ],
          "text": "交班后，舰桥留下伊芙娜和两名值夜员。上一趟给灰塔的反馈发出去了，站工姓名、坐标和阿肆附件留在舰内；靠那条通道船才到了这儿，申请还挂在队列里。交接完队列，你离开舰桥。"
        },
        {
          "requires": [
            "out_ch5_neutral"
          ],
          "text": "交班后，舰桥留下伊芙娜和两名值夜员。上一趟完成的点交照实记了，有争议的末板货封在四号泊位，三方各留一份说明。静默壁答复栏还是空的，你先下去歇一会儿。"
        }
      ],
      "next": "c6_r01",
      "presentationScene": "orbit"
    },
    "c6_r01": {
      "id": "c6_r01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "交班后，左舷观察廊空着。窗框结了一层薄霜，霜上留着粉笔字，诺瓦的计数表，横七竖八。你推门，她正咬着半截粉笔，一手撑窗台，另一手晃半杯甜茶，杯底沉着没化开的糖。",
      "next": "c6_r02"
    },
    "c6_r02": {
      "id": "c6_r02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“那排别擦。我在数窗外出现过的东西，已经十四个了。”",
      "next": "c6_r03"
    },
    "c6_r03": {
      "id": "c6_r03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“什么东西算一个？”",
      "next": "c6_r04"
    },
    "c6_r04": {
      "id": "c6_r04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“浮标、阵列、拖船，路过就记一个。”诺瓦用粉笔点了点问号，“就这盏灯麻烦。左漂两格又回来，算一次还是两次？”",
      "next": "c6_r05"
    },
    "c6_r05": {
      "id": "c6_r05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "待议那行旁边画了个小问号。走廊那头的门开了，薇拉端着磁扣杯进来，杯壁贴着一条写日期的胶带，边角翘起。她扫了眼窗框，在左边长椅坐下，杯子贴着膝盖放稳。",
      "next": "c6_r06"
    },
    "c6_r06": {
      "id": "c6_r06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“两次。”薇拉捧着杯子，“你看见它过去两回。”",
      "next": "c6_r07"
    },
    "c6_r07": {
      "id": "c6_r07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“好，记两次。可算有人站我这边。”诺瓦捏起粉笔，在问号旁边添了一横。",
      "next": "c6_r08"
    },
    "c6_r08": {
      "id": "c6_r08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "“待议”被划掉，旁边写上“按两次记”。长桌那头摊着一袋压缩饼干、一罐甜茶粉；薇拉把饼干按生产日期排了一遍，最早的两块摆最上面，自己倒了杯热水，杯口冒着白汽。",
      "next": "c6_r09"
    },
    "c6_r09": {
      "id": "c6_r09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“你不喝甜茶？”",
      "next": "c6_r10"
    },
    "c6_r10": {
      "id": "c6_r10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“太甜。白水就行。”薇拉瞟了眼茶粉罐，眉头先皱起来，“上次那个甜罐头，我尝了一口就推开了。”",
      "next": "c6_r11"
    },
    "c6_r11": {
      "id": "c6_r11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“要不要给你另记一份？”",
      "next": "c6_r12"
    },
    "c6_r12": {
      "id": "c6_r12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“不用。下回分东西的时候记得就行。”",
      "next": "c6_r13"
    },
    "c6_r13": {
      "id": "c6_r13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦摘下脖子上的数据卡，摊在膝头。挂绳金属扣断了一边，她用缝线缠了好几圈，打了个歪结。掰饼干时分给薇拉半块；薇拉又掰成一大一小，先吃小的。",
      "next": "c6_r14"
    },
    "c6_r14": {
      "id": "c6_r14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“先别叫铎兰。”诺瓦用手盖住歪结，“他修完准给我贴个笑脸，丑得很，撕都撕不干净，胶比焊缝还牢。”",
      "next": "c6_r15"
    },
    "c6_r15": {
      "id": "c6_r15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“他还有这手艺？”",
      "next": "c6_r16"
    },
    "c6_r16": {
      "id": "c6_r16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“我第一个档案袋上就有。”诺瓦笑了一声，“还在床底下，笑脸冲外。找东西先看见它，半夜能吓一跳。”",
      "next": "c6_r17"
    },
    "c6_r17": {
      "id": "c6_r17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "窗外，静默壁阵列转过半圈，白光扫过窗霜，照亮计数表最后一行。诺瓦看了一眼，没往上添。咬断线头，把挂绳绕在腕上试了试松紧，留出一指的空。",
      "next": "c6_a09"
    },
    "c6_a09": {
      "id": "c6_a09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_corridor_wait",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "走廊那头又响起队列等待音，四个音，来回磨。下一次问答还得等四十分钟，提示声钻进观察廊，低得像隔墙有人拿指节敲桌面。",
      "next": "c6_a10",
      "presentationScene": "ship_rail"
    },
    "c6_a10": {
      "id": "c6_a10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_corridor_wait",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰停在门口，手里还拎着沾油的抹布。“又是这调子。气泵打两下，我都觉得它要跟着哼。”",
      "next": "c6_a11",
      "presentationScene": "ship_rail"
    },
    "c6_a11": {
      "id": "c6_a11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_corridor_wait",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉听完一整遍。“头尾差两个半音，中间两个差三个。听着绕，像有人把楼梯修歪了。”",
      "next": "c6_a12",
      "presentationScene": "ship_rail"
    },
    "c6_a12": {
      "id": "c6_a12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_corridor_wait",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“等个回复，你也能把它拆成零件。”诺瓦抬起头，粉笔停在半空，“要不要顺便给它写份体检报告？”",
      "next": "c6_a13",
      "presentationScene": "ship_rail"
    },
    "c6_a13": {
      "id": "c6_a13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我想吹出来，总差一点。先记音高，回头再试。”",
      "next": "c6_a14"
    },
    "c6_a14": {
      "id": "c6_a14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“回头先把音找准，别在夜班试。”铎兰摸了摸耳朵，“气泵会跟你较劲，整层舱壁都跟着跑调。”",
      "next": "c6_a15"
    },
    "c6_a15": {
      "id": "c6_a15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦笑了一声，没接话，膝头的线头收进衣兜。薇拉用指节在窗霜上敲了四下，四个音挨个点出来；敲完低头看了看指节，手又放回杯子上。",
      "next": "c6_a16"
    },
    "c6_a16": {
      "id": "c6_a16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我回库了。挂钩加好环，还没试吊，趁夜里空收尾。”铎兰抬手指了指门，“你们慢慢喝，别把甜茶放凉了再心疼。”",
      "next": "c6_r_shift"
    },
    "c6_r_shift": {
      "id": "c6_r_shift",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰走后，观察廊安静下来。杯子搁在桌角，甜茶凉透，杯壁水痕干了一半。舷窗外锚标一盏接一盏吐着冷光。诺瓦叠好毯子放回长椅，从架上取下值班板夹，例行提交还剩四十分钟。",
      "next": "c6_r18"
    },
    "c6_r18": {
      "id": "c6_r18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦翻开值班夹，笔帽咬在嘴里。“第七栏，结论。模板就两句：建议继续观察，对象可继续使用。”她横过笔，压住后半句，纸面被笔杆硌出一道印。",
      "next": "c6_r19"
    },
    "c6_r19": {
      "id": "c6_r19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“你想填哪一句？”",
      "next": "c6_r20"
    },
    "c6_r20": {
      "id": "c6_r20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“航迹在我手里，能写得很清楚。”诺瓦没落笔，“谁给矿站让过路，谁少报一格配给，全找得出来。灰塔拿着这份名单，下季把他们的校准往后一压。章拖着过期，补给船还肯不肯走，谁敢打包票？”",
      "next": "c6_r21"
    },
    "c6_r21": {
      "id": "c6_r21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“可我连着交两次空结论，就会被标成不可用。”她捻着纸角，纸边卷起来，“调回塔里，坐八小时校别人的航迹。想看外头那些地方，只能看屏幕。”",
      "next": "c6_r22"
    },
    "c6_r22": {
      "id": "c6_r22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“你想让我说什么？”",
      "next": "c6_r23"
    },
    "c6_r23": {
      "id": "c6_r23",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“说句你真在想的。”诺瓦抬起眼，“我自己绕了一圈，脑子里还是那两句模板。换个声音，兴许能想通。”",
      "next": "c6_r24"
    },
    "c6_r24": {
      "id": "c6_r24",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "饼干袋里只剩两块，碎屑落在她膝头，她没拍。窗外站体不动，标记灯排成笔直一线；薇拉把两只杯子并在一起，靠窗的空位留给你，杯口还冒着热气。",
      "next": "c6_choice_nova"
    },
    "c6_choice_nova": {
      "id": "c6_choice_nova",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "笔尖悬在第七栏上方，墨点快要坠下来。她等你开口。",
      "choices": [
        {
          "id": "c6_nova_prompt_truth",
          "label": "“写你看见的。写完再想后果。”",
          "next": "c6_r25",
          "reaction": "诺瓦在第七栏写了三行。写到第二行停了很久，划掉“继续观察”，换成自己的话。卡扣好，没给你看。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_nova_prompt_truth",
              "value": true
            }
          ]
        },
        {
          "id": "c6_nova_prompt_template",
          "label": "“照模板写。先把这趟飞完。”",
          "next": "c6_r25",
          "reaction": "诺瓦抄下两个例句，末尾添了“待复核”，数据卡塞回脖子上的挂绳。收东西的动作比平时快，饼干袋都没系口。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_nova_prompt_template",
              "value": true
            }
          ]
        },
        {
          "id": "c6_nova_prompt_own",
          "label": "“这是你的报告。自己写，自己签。”",
          "next": "c6_r25",
          "reaction": "诺瓦看了你两秒，收起空白卡，换了张新卡。第一行写下自己的话，字比平时大一圈；写完把卡翻面扣在桌上。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "c6_nova_prompt_own",
              "value": true
            }
          ]
        }
      ]
    },
    "c6_r25": {
      "id": "c6_r25",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "提交过了三分钟，回执还是没影。诺瓦重新挂好数据卡，走到窗边，擦掉半行粉笔字，指头停在霜面上。",
      "variants": [
        {
          "requires": [
            "c6_nova_prompt_truth"
          ],
          "text": "提交三分钟，回执没来。诺瓦挂好数据卡，在窗框下添了一行小字：“第七栏，写完了。”"
        },
        {
          "requires": [
            "c6_nova_prompt_template"
          ],
          "text": "提交不到三分钟，回执来了：已登记。诺瓦挂好数据卡，用袖口擦掉最后半行粉笔字，手停在半空。"
        },
        {
          "requires": [
            "c6_nova_prompt_own"
          ],
          "text": "提交三分钟，回执没来。诺瓦翻过桌上那张卡，又扣回去；路过时把你的杯子往桌中间推了推。"
        }
      ],
      "next": "c6_r26"
    },
    "c6_r26": {
      "id": "c6_r26",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "走廊尽头响了一声提示音。队列终端亮起：静默壁的答复栏有字了。诺瓦先站起来，粉笔还捏在手里；薇拉端走两只杯子，顺手把长椅上的饼干屑扫进掌心。",
      "next": "c6_b01"
    },
    "c6_b01": {
      "id": "c6_b01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "答复栏只有三行，没称呼，没落款：“受理。条件一项：原始航迹记录一份，完整未删节，进入范围前提交。服务期内所有通讯走队列，条款七之三、九之一。”主屏右下角跳出倒计时：服务窗口还剩九小时五十分。",
      "next": "c6_b02"
    },
    "c6_b02": {
      "id": "c6_b02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“完整航迹。从霜环出来，一直到这儿。”伊芙娜的手停在提交条件上，“它要的就是这份。”",
      "next": "c6_b03"
    },
    "c6_b03": {
      "id": "c6_b03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“死航线也在里头。”诺瓦把那段航迹放大，指尖戳在曲线上，“我们怎么把它点亮，谁驾驶，桥上接过哪根线，全跟着走。交进去，灰塔能一遍遍重看。”",
      "next": "c6_b04"
    },
    "c6_b04": {
      "id": "c6_b04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉翻到附页。“还有机组清单。带队军官伊芙娜·卡列尔，灰鸢驾驶员{callsign}，夜枭驾驶员薇拉·厄兰，AU-11。人跟那段航迹绑在一起。”",
      "next": "c6_b05"
    },
    "c6_b05": {
      "id": "c6_b05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“那几段能删掉吗？”",
      "next": "c6_b06"
    },
    "c6_b06": {
      "id": "c6_b06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“能删舰内记录。”薇拉指尖点着条款，“站上还会测我们的锚点参照，再跟提交件核对。对不上就记记录不符，下一站照样退件。”",
      "next": "c6_b07"
    },
    "c6_b07": {
      "id": "c6_b07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“不交，这一趟白跑。交了对不上，往后每趟多等两天，等他们上船查。”诺瓦把那行圈出来，圈得又重又黑。",
      "next": "c6_b08"
    },
    "c6_b08": {
      "id": "c6_b08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“还能换一种付法。”薇拉点开九之一，“记录交不了的船，允许用劳务换服务。三张空工单：换馈源保温层、换泵滤芯、吊标准件。最后一件，灰鸢左肩挂钩的额定够。”",
      "next": "c6_b09"
    },
    "c6_b09": {
      "id": "c6_b09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“什么时候翻的？”",
      "next": "c6_b10"
    },
    "c6_b10": {
      "id": "c6_b10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“一直没回话，我就往下读。”薇拉说，“前面三条船都走了，总得看看还有没有能用的路。”",
      "next": "c6_b11"
    },
    "c6_b11": {
      "id": "c6_b11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏上，服务窗口的倒计时又跳一格。圈里的标记灯排成直线，站阵列的开口慢慢转过来，正对渡鸦号舰首。",
      "next": "c6_b12"
    },
    "c6_b12": {
      "id": "c6_b12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“进圈还要登记扫描。”诺瓦打开扫描表，“货、机体、外挂逐个读。夜枭右腿的接收机空壳、灰鸢左肩的换件，一个都躲不过。”",
      "next": "c6_b13"
    },
    "c6_b13": {
      "id": "c6_b13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“换劳务，多六小时。吊装在圈里干，人和机体一起出。”伊芙娜盯着服务窗口，“时间够，从后头船期里扣。”",
      "next": "c6_b14"
    },
    "c6_b14": {
      "id": "c6_b14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "吊装图展开。“能做。件在民用泊位，顺轨道送到阵列基座。承重够。机体得走中线，偏出中线就蹭保温层。”",
      "next": "c6_choice_entry"
    },
    "c6_choice_entry": {
      "id": "c6_choice_entry",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜把确认页推到桌子中间。三行条件，光标停最上面那行，桌边四双手都没动。",
      "choices": [
        {
          "id": "c6_entry_raw",
          "label": "“交原始航迹。删改只会招来更麻烦的核查。”",
          "next": "c6_b15",
          "reaction": "航迹从导航核心拷出来用了十一分钟，舰内日志全程开着。拷完，诺瓦把文件名改成“提交件”，没再碰它。伊芙娜在提交单上签了自己的编号。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_entry_raw",
              "value": true
            }
          ]
        },
        {
          "id": "c6_entry_edited",
          "label": "“把死航线那段掐掉，只交剩下的。”",
          "next": "c6_b15",
          "reaction": "剪辑在导航核心的校验层里做，切口藏在一回例行压缩后。诺瓦全程没出声，提交完把校验余数抄进自己的小本子。铎兰在机库频道只应了声好，转头给吊索打油。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": -1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_entry_edited",
              "value": true
            }
          ]
        },
        {
          "id": "c6_entry_labor",
          "label": "“用条款九之一：我们付工时，不交航迹。”",
          "next": "c6_b15",
          "reaction": "诺瓦把条款号敲进队列，附上灰鸢挂钩额定和夜枭探测臂清单。答复来得比上次快，只有两个字：受理。薇拉从椅子上起身，先去了机库。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_entry_labor",
              "value": true
            }
          ]
        }
      ]
    },
    "c6_b15": {
      "id": "c6_b15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "队列发来泊位号、进圈时间、扫描次序。进圈排在一小时四十分后，先查货舱，后查两台机体的外挂件。",
      "variants": [
        {
          "requires": [
            "c6_entry_raw"
          ],
          "text": "队列确认本轮提交件已登记，编号附在受理号后。进圈时间、泊位和扫描次序一并送到：先货舱，再查两台机体的外挂件。"
        },
        {
          "requires": [
            "c6_entry_edited"
          ],
          "text": "提交件列为“待复核”，校验余数留在通知上。队列仍发来进圈时间、泊位和扫描次序，最后一项是两台机体的外挂件。"
        },
        {
          "requires": [
            "c6_entry_labor"
          ],
          "text": "劳务换服务受理，工单号挂在标准件吊装。队列随后发来进圈时间、泊位和扫描次序，最后查两台机体的外挂件。"
        }
      ],
      "next": "c6_b16"
    },
    "c6_b16": {
      "id": "c6_b16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“一小时四十分，先过进港检查。”伊芙娜收起任务页，“灰鸢的钩索、夜枭的探测臂，扫描前查完。你去机库盯着，别给他们留挑刺的口子。”",
      "next": "c6_b17"
    },
    "c6_b17": {
      "id": "c6_b17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你下舰桥时，主屏倒计时停在一小时三十八分。走廊里已经听得见机库方向的风炮声，有人提前在给吊索除锈。",
      "next": "c6_g01"
    },
    "c6_g01": {
      "id": "c6_g01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号机库里，风炮一开，整层舱壁跟着抖。灰鸢停在二号起飞位，左肩替换件擦出一道浅痕；夜枭收着背后的折叠侦测翼，右腿外侧那圈空壳敞着盖，像刚拔了颗牙。",
      "next": "c6_g02"
    },
    "c6_g02": {
      "id": "c6_g02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰拍了拍吊具。“双环照标准件吊耳配的。三吨半，重心偏后，起吊先往前挪半米。真接这活，就按这个位走，差一指都别怪吊索发脾气。”",
      "next": "c6_g03"
    },
    "c6_g03": {
      "id": "c6_g03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“往前挪，是让开什么？”",
      "next": "c6_g04"
    },
    "c6_g04": {
      "id": "c6_g04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“轨道边的保温层。”铎兰点着图，“三吨半擦过去，蹭掉一大片。刚接一件活，转眼又欠一件，工单能把我们埋到明年。”",
      "next": "c6_g05"
    },
    "c6_g05": {
      "id": "c6_g05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "地勤灯贴着夜枭右腿亮起。薇拉蹲在空壳边，盖板卸下搁在脚边，工具袋摊了一地：热风枪、两把铲刀、一卷新白胶布。她没抬头，手上的活一刻没停。",
      "next": "c6_g06"
    },
    "c6_g06": {
      "id": "c6_g06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“再等两分钟。别踩盖板，螺栓都搁在背面。”",
      "next": "c6_g07"
    },
    "c6_g07": {
      "id": "c6_g07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“里头还要拆什么？”",
      "next": "c6_g08"
    },
    "c6_g08": {
      "id": "c6_g08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“登记线圈。”薇拉用铲刀尖点了点，“接收机拆走了，它还粘在壳底。登记扫描读得到。”",
      "next": "c6_g09"
    },
    "c6_g09": {
      "id": "c6_g09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这枚拿掉，夜枭进港就是台没登记的机体。”铎兰蹲下来，声音压低，“坞口先扣机，再叫我们补手续。排两个月不算稀奇，最后还不一定给办。”",
      "next": "c6_g10"
    },
    "c6_g10": {
      "id": "c6_g10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“清楚。”",
      "next": "c6_g11"
    },
    "c6_g11": {
      "id": "c6_g11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“那还拆它做什么？”",
      "next": "c6_g12"
    },
    "c6_g12": {
      "id": "c6_g12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“它读到这枚，就把夜枭和 AU-11 自动配在一起。”薇拉盯着壳底，“以前交过什么记录，拿掉它也收不回来。我想停的是这一次自动绑定。以后要查我，让他们来问。”",
      "variants": [
        {
          "requires": [
            "aux_series_deserter_met"
          ],
          "text": "“阿肆说不飞了，他们就把她按报废处理。”薇拉停了一下，“拆线圈收不回已经交出去的名单，这我知道。可这一次，机器不能扫到 AU-11 就替我把登记填好。要查我，让他们来问。”"
        }
      ],
      "next": "c6_g13"
    },
    "c6_g13": {
      "id": "c6_g13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰盯着铲刀。“打算整枚起出来？剪断快得多，省事，也省手。”",
      "next": "c6_g14"
    },
    "c6_g14": {
      "id": "c6_g14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“剪断会把带标记的残件留在壳里，扫描照样扫得到。”薇拉握紧热风枪，“先软化树脂，铲刀从衬垫底下进。整枚拿出来。”",
      "next": "c6_g15"
    },
    "c6_g15": {
      "id": "c6_g15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_coil_removed",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰把地勤灯挪近，蹲到壳子另一侧挡光。你按她指的位置扶住盖板；热风枪低鸣，贴着树脂绕了三圈，铲刀探进去，指尖缠着白胶布的那只手稳得很。七分钟后，一枚拇指大的线圈整块落进她掌心。",
      "next": "c6_g16",
      "presentationScene": "hangar"
    },
    "c6_g16": {
      "id": "c6_g16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_coil_removed",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰接过灯，照了照空位。“干净。我做过两回，两回都得连底下那块一块换。你这手比我细。”",
      "next": "c6_g17",
      "presentationScene": "hangar"
    },
    "c6_g17": {
      "id": "c6_g17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉把线圈装进小封袋，在袋口写下日期和机号。封袋塞进工具袋最外层；她的手回到空壳边，沿着原先装接口箱的那道压痕摸过去，停了两秒，才拿起盖板。",
      "next": "c6_g18"
    },
    "c6_g18": {
      "id": "c6_g18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“日志写好了：拆下一枚，右腿接收机空壳内，随身封存。停止这次自动登记绑定。责任写我。”",
      "variants": [
        {
          "requires": [
            "vera_word_refused"
          ],
          "text": "“日志写好了，位置、去向都在，责任写我。上次在会议室，我只来得及说不要。这回想清楚了，我就动手。”"
        },
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "薇拉先翻完那次用过口令的日志，确认自己的记录都在，才补写拆件。她写得很慢：“右腿接收机空壳内，登记线圈一枚，随身封存。停止这次自动绑定。责任：薇拉。”"
        }
      ],
      "next": "c6_g19"
    },
    "c6_g19": {
      "id": "c6_g19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：三号机库维护日志新增一条，签注人伊芙娜·卡列尔。\n广播：进港后为夜枭补办无登记机体手续，费用走公账，责任栏填第三小队。",
      "next": "c6_g20"
    },
    "c6_g20": {
      "id": "c6_g20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰把双环吊具挂上灰鸢左肩，试了两遍松紧，在挂钩上贴了张便签。机库减压提示灯亮起；一小时四十分过了一半，剩下的够做一次空载试吊。",
      "next": "c6_t01"
    },
    "c6_t01": {
      "id": "c6_t01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "标线从舰腹下方二十米处滑过。全舰电台、主动探测和武器电路照静默规定切断，舱内只留必要照明与运转声。静默壁开始登记扫描，一束光从舰尾贴着外壳慢慢爬向舰首。",
      "onEnter": [
        {
          "type": "flag",
          "key": "calibration_station_visited",
          "value": true
        }
      ],
      "next": "c6_t02"
    },
    "c6_t02": {
      "id": "c6_t02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "队列回执：货舱标记三处，均已登记。\n队列回执：机库机体两架。左肩外挂件一枚，登记为牵引吊挂；右腿外侧外挂壳体一件。\n队列回执：机体登记线圈缺失，备注栏：待核。",
      "next": "c6_t03"
    },
    "c6_t03": {
      "id": "c6_t03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“待核，允许进圈再查。”薇拉核过回执，“写成异常，就得停在标线上，一步也别想挪。”",
      "next": "c6_t04"
    },
    "c6_t04": {
      "id": "c6_t04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“存下这条。回港补手续，先让他们看它。”",
      "next": "c6_t05"
    },
    "c6_t05": {
      "id": "c6_t05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "长脊从舷窗外侧移过去。站身钢灰，旧漆盖着焊缝；民用泊位在脊的下侧，吊车轨道贴着基座一直伸到阵列跟前。渡鸦号被引到最外头一根系缆臂上，缆绳一点点绷紧，全舰轻轻一顿。",
      "next": "c6_t06"
    },
    "c6_t06": {
      "id": "c6_t06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "队列回执：阅览批准，时长四十分钟。可查校准队列与修正档案。\n舰内通知：两台机体留库待命，进泊检查照常进行。",
      "variants": [
        {
          "requires": [
            "c6_entry_labor"
          ],
          "text": "队列回执：阅览批准，时长四十分钟。可查校准队列与修正档案。\n队列回执：六小时吊装劳务已受理，工单待开工。\n舰内通知：灰鸢吊具准备完成，机体留库待命。"
        }
      ],
      "next": "c6_t07"
    },
    "c6_t07": {
      "id": "c6_t07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“阅览四十分钟，队列和修正档案两项。”薇拉看向伊芙娜，“去会议室。两边的记录能并到一面墙上。”",
      "next": "c6_m01"
    },
    "c6_m01": {
      "id": "c6_m01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "作战会议室的长桌铺满投影：左边是校准队列日志，右边是修正档案目录，中间空出一条，留给待查条目。诺瓦把数据卡一张张插进投影座，插到第四张，全息图晃了一下。",
      "next": "c6_m02"
    },
    "c6_m02": {
      "id": "c6_m02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦指尖在投影上划开三栏。“申请、批准、执行，得一环扣一环。”她点着最右一栏，“执行落到浮标里，航道才真算修过。只剩前两张纸，该偏照样偏。”",
      "next": "c6_m03"
    },
    "c6_m03": {
      "id": "c6_m03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "翻页的手停住。“头一条就是我们。渡鸦号，锚点参照一组。类别，参照组。进圈六分钟后生效。”她把页面转向桌子另一头。",
      "next": "c6_m04"
    },
    "c6_m04": {
      "id": "c6_m04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“参照组在章程里怎么定义？调原文。”",
      "next": "c6_m05"
    },
    "c6_m05": {
      "id": "c6_m05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦顺着字行往下读，手指停住。“只记漂移，不给修正。整季都这样。哪天漂坏了，哪天再记进实验结果。”她抬起眼，“写得真干净。”",
      "next": "c6_m06"
    },
    "c6_m06": {
      "id": "c6_m06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "冬储表推到投影边上。薇拉报得很快：“没有修正章，冬季船队绕行十一天。排在最前的两个矿站撑不到那天。算过两遍。”",
      "next": "c6_m07"
    },
    "c6_m07": {
      "id": "c6_m07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影往下一翻，修正档案里掉出去年一页旧档：外环北七航段，申请号 2207。批准栏空着，执行栏两个印刷字：撤销。撤销时间比该航段失效通报早八小时。\n通报理由栏填着四个字：自然漂移。",
      "next": "c6_m08"
    },
    "c6_m08": {
      "id": "c6_m08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "player",
      "text": "“谁撤的？”",
      "next": "c6_m09"
    },
    "c6_m09": {
      "id": "c6_m09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“没姓名。首席观测员行使章，四十四号。”诺瓦指在北七那页，指节敲了敲空着的批准栏，“申请在，批准栏空着，执行被撤。那次修正没做成。”",
      "next": "c6_m10"
    },
    "c6_m10": {
      "id": "c6_m10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“死航线也有这枚印。”她把霜环残页拽出来，跟北七那页并排摆齐，“在失效前六小时。这边八小时。放一块儿看。”",
      "onEnter": [
        {
          "type": "flag",
          "key": "vester_control_group_exposed",
          "value": true
        }
      ],
      "next": "c6_m11"
    },
    "c6_m11": {
      "id": "c6_m11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_station_seal",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“桥负责写，浮标负责收。航道只认带有效校准章的改写。”薇拉往前探了探身，“章扣在他手里，这条就永远修不成。浮标外壳都用不着碰。”",
      "next": "c6_m12",
      "presentationScene": "commandroom"
    },
    "c6_m12": {
      "id": "c6_m12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_station_seal",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“留我们这条，是拿来跟它们比对？”",
      "next": "c6_m13",
      "presentationScene": "commandroom"
    },
    "c6_m13": {
      "id": "c6_m13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_station_seal",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“对。他缺一条始终没修过的航道。”诺瓦把几条记录并排摊开，“死航线能说成意外，北七能说成失修。再摆一条没动过的，故障全推给干预，账就平了。现在他选中我们了。”",
      "next": "c6_m14",
      "presentationScene": "commandroom"
    },
    "c6_m14": {
      "id": "c6_m14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "队列档案末尾挂着一截标了“随令附送”的录音。诺瓦按下播放。投影边缘晃了一下，维斯特的声音填满会议室，平稳，连换气都卡在同一个拍子上。",
      "next": "c6_m15"
    },
    "c6_m15": {
      "id": "c6_m15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "text": "“第 44 号令。参照组名单追加一项：护航母舰渡鸦号所属锚点参照一组，整组。不通知，不修正，记录满一季。执行人：本站值班观测员。”",
      "variants": [
        {
          "requires": [
            "c6_entry_raw"
          ],
          "text": "“第 44 号令。参照组名单追加一项：护航母舰渡鸦号所属锚点参照一组，整组。你们交上来的航迹里有一段写入特征，编号与死航线那回一致，那一段留在站上归档。不通知，不修正，记录满一季。执行人：本站值班观测员。”"
        },
        {
          "requires": [
            "c6_entry_edited"
          ],
          "text": "“第 44 号令。参照组名单追加一项：护航母舰渡鸦号所属锚点参照一组，整组。你们交上来的航迹做过压缩，校验余数对不上，这一段交复核组。登记照旧。不通知，不修正，记录满一季。”"
        }
      ],
      "next": "c6_m16"
    },
    "c6_m16": {
      "id": "c6_m16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "录音掐断。角落的阅览时限还在往下掉，令文那页亮在原处。诺瓦把倍速拨回一倍，倒回去，从头又听了一遍。机房里只剩维斯特报编号的平调。",
      "next": "c6_m17"
    },
    "c6_m17": {
      "id": "c6_m17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把章程翻回首页，纸角按平。“这里明写着：站不参与作战，客户数据只用于修正。”她抬眼，“他瞒着客户改类别，扣住修正做实验。”",
      "next": "c6_m18"
    },
    "c6_m18": {
      "id": "c6_m18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“把这两条并排放。”伊芙娜一手压着章程，一手指着令文，“他有权校准，没权拿客户的航道做试验。记录上签的是他自己的名。跑不掉。”",
      "next": "c6_m19"
    },
    "c6_m19": {
      "id": "c6_m19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“还剩三十一分钟。”诺瓦盯着阅览栏，语速快了一截，“我们翻过哪页，他们全有记录。要带什么走，现在点菜。”",
      "next": "c6_m20"
    },
    "c6_m20": {
      "id": "c6_m20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "页面底下弹三行选项：申请认证副本、导出未经认证的原始页、只取索引和校验值。阅览时限一格一格往下掉。诺瓦的手悬在按钮上方，没落。",
      "next": "c6_choice_data"
    },
    "c6_choice_data": {
      "id": "c6_choice_data",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "shot_v9_ch06_station_seal",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦的手掌压在投影上，指尖悬着没落。倒计时在屏幕边一格一格往下掉，她转过头，看你。",
      "choices": [
        {
          "id": "c6_data_certified",
          "label": "“申请认证副本。慢一点，我要站上盖章的那一份。”",
          "next": "c6_m21",
          "reaction": "签发流程跑满十四分钟，投影边上烧掉一整圈。副本落地，末尾盖着时间戳和两行校验值。诺瓦把它挂进舰内日志，谁都能调；伊芙娜在阅览记录上签了名，笔尖按得很实。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_data_certified",
              "value": true
            }
          ]
        },
        {
          "id": "c6_data_raw",
          "label": "“取未经认证的原始页，绕开签注流程。”",
          "next": "c6_m21",
          "reaction": "拷贝四十秒，完毕。日志页只多出一行读取记录，没申请，没签注。诺瓦把原始页塞进自己的存储，锁好，拔下投影座上的数据卡，攥在掌心，卡角硌着指节。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c6_data_raw",
              "value": true
            }
          ]
        },
        {
          "id": "c6_data_index",
          "label": "“只导出索引和校验值。坐标先揣走，正文以后再说。”",
          "next": "c6_m21",
          "reaction": "索引十一行，校验值两串。诺瓦把索引抄在一张数据卡背面，正文留在站上，一字没动。伊芙娜盯着窗口，要求每一条操作都写进舰内日志。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_data_index",
              "value": true
            }
          ]
        }
      ],
      "presentationScene": "commandroom"
    },
    "c6_m21": {
      "id": "c6_m21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "阅览窗口合拢前，队列推来最后一行提示：校准序列十四分钟后开始；届时本舰锚点参照的切除权移交站方，任何人不得中途断开链路。\n没有抬头，没有落款，就这一行。",
      "onEnter": [
        {
          "type": "flag",
          "key": "anchor_key_fragment_3",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "c6_data_certified"
          ],
          "text": "阅览窗口合拢前，队列推来最后一行提示：校准序列十四分钟后开始；届时本舰锚点参照的切除权移交站方，任何人不得中途断开链路。\n你翻到手里副本的封页：签发时间比这条提示正好早一分钟。"
        },
        {
          "requires": [
            "c6_data_raw"
          ],
          "text": "阅览窗口合拢前，队列推来最后一行提示：校准序列十四分钟后开始；届时本舰锚点参照的切除权移交站方，任何人不得中途断开链路。\n诺瓦盯着那行字看了两秒，把攥在手里的数据卡塞进夹克最里层的暗袋，按平。"
        },
        {
          "requires": [
            "c6_data_index"
          ],
          "text": "阅览窗口合拢前，队列推来最后一行提示：校准序列十四分钟后开始；届时本舰锚点参照的切除权移交站方，任何人不得中途断开链路。\n诺瓦把写着索引的卡在桌沿敲了两下，扣回挂绳。"
        }
      ],
      "next": "c6_m22"
    },
    "c6_m22": {
      "id": "c6_m22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜没关那行提示，让它钉在屏幕正中。“去查本舰干管。终止权在船方，凭他一句话收不走。先确认我们自己的开关还管用。”",
      "next": "c6_x01"
    },
    "c6_x01": {
      "id": "c6_x01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "反应堆舱中段的检修走道只容一人侧身。主回路的冷蓝光从扶手底下透上来，泵机吼得人说话得贴着耳朵。线缆干管从顶板压到舱壁，中段配电盘上并着两根线：顶上一根舰内参照总线，底下一根新接的校准链路。",
      "next": "c6_x02"
    },
    "c6_x02": {
      "id": "c6_x02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰的铜指节挨个点过去，声音压在泵声底下：“往下，他们的线。往上，本舰总线。认清楚。”鞋尖踢了踢脚边的切割钳，金属磕了一声，“真要剪，三秒的事。”",
      "next": "c6_x03"
    },
    "c6_x03": {
      "id": "c6_x03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“钳子先别碰。听完再定。”",
      "next": "c6_x04"
    },
    "c6_x04": {
      "id": "c6_x04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉照着章程念第八条之二，一个字不落：“船方保留随时终止本舰锚点参照服务的权利；站方不得因此留置船舶；已发出的登记不予撤回。”末句，她的手指又压了一遍。",
      "next": "c6_x05"
    },
    "c6_x05": {
      "id": "c6_x05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“能停服务，停不掉已经写进去的登记。”伊芙娜的指节在末句上敲了敲，“这笔账，先认清。”",
      "next": "c6_x06"
    },
    "c6_x06": {
      "id": "c6_x06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“序列缺一段，参照值就缺一块。”诺瓦看向配电盘，“他这轮凑不齐完整基线，只能另找一组从头再来。”",
      "next": "c6_x07"
    },
    "c6_x07": {
      "id": "c6_x07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“那就停。”铎兰盯着底下那根外来线，咬了下后槽牙，“矿站等不起他把一季试完。”",
      "next": "c6_x08"
    },
    "c6_x08": {
      "id": "c6_x08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“停了，我们这季也拿不到修正章。”薇拉抬眼，“正式航线不许这种船带队。两天后的船队，得另找领队。”",
      "next": "c6_x09"
    },
    "c6_x09": {
      "id": "c6_x09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“要是让它跑完呢？”",
      "next": "c6_x10"
    },
    "c6_x10": {
      "id": "c6_x10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“今天能拿章。下个月漂成什么样，章不会替我们改。”薇拉点开参照组说明，把那行字放大，“一季暂停修正，监测得自己加。”",
      "next": "c6_x11"
    },
    "c6_x11": {
      "id": "c6_x11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“可以边拿章边提异议。”诺瓦从卡包里翻出复议表，“跑完立刻交：登记挂起，修正照发。复议结束前，这组不能当基线使。”",
      "next": "c6_x12"
    },
    "c6_x12": {
      "id": "c6_x12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“多久出结果？”",
      "next": "c6_x13"
    },
    "c6_x13": {
      "id": "c6_x13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“章程写三个工作周。”诺瓦把时限那行圈出来，“实际还会拖。拖也得照挂起办，这组不能继续拿去用。”",
      "next": "c6_x14"
    },
    "c6_x14": {
      "id": "c6_x14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三个星期。”铎兰搓了搓指节，铜的搓皮肉的，“够他们把表从抽屉里拿出来再塞回去，来回六趟。”",
      "next": "c6_x15"
    },
    "c6_x15": {
      "id": "c6_x15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“当天就得录入。”薇拉看向他，“拖着不答，争议那行照样留在他们日志里。以后翻得到。”",
      "next": "c6_x16"
    },
    "c6_x16": {
      "id": "c6_x16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "配电盘上的指示灯跳了一格，倒计时进入最后三分钟。薇拉把手套往上拉了拉，掌心按死在干管支架上。伊芙娜走到配电盘前站定，两只手垂着，没碰任何开关。",
      "next": "c6_x17"
    },
    "c6_x17": {
      "id": "c6_x17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_cut_junction",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“退到扶手后。开关我动，操作记录我签。”伊芙娜扫了一圈，“谁还有话，现在说。”",
      "next": "c6_x18",
      "presentationScene": "reactor"
    },
    "c6_x18": {
      "id": "c6_x18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_cut_junction",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“钳子搁下了。”铎兰退开半步，往支架上一靠，铜手插进工装兜，“要用叫我。我就在这儿。”",
      "next": "c6_x19",
      "presentationScene": "reactor"
    },
    "c6_x19": {
      "id": "c6_x19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_cut_junction",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "倒计时归零。干管里啪一声轻响，校准链路开工。配电盘上两根线亮成同一个颜色。走道尽头的队列终端亮了，光标一闪一闪，等船方落下第一次确认。",
      "next": "c6_x20",
      "presentationScene": "reactor"
    },
    "c6_x20": {
      "id": "c6_x20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_cut_junction",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "确认页只三行字：序列运行中；终止权在船方；登记不可撤回。伊芙娜把屏幕转向你，手停在总闸旁边，没往下按。她在等，等谁有权落这一刀。",
      "next": "c6_choice_power",
      "presentationScene": "reactor"
    },
    "c6_choice_power": {
      "id": "c6_choice_power",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "shot_c6_cut_junction",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "泵机噪声压着走道。开关就贴在伊芙娜手边，第一格切断，第二格确认。倒计时在屏幕一角往下咬。",
      "choices": [
        {
          "id": "c6_power_cut",
          "label": "“切断。今天就让他缺一条基线。”",
          "next": "c6_x21",
          "reaction": "伊芙娜扳下第一格。链路两秒内断开，参照表僵在一串缺了尾的数上。她当场打印终止单，签上编号，递给薇拉送进队列。切割钳始终躺在地上，没人碰。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c6_power_cut",
              "value": true
            }
          ]
        },
        {
          "id": "c6_power_complete",
          "label": "“跑完。章到手，剩下的事我们自己盯。”",
          "next": "c6_x21",
          "reaction": "伊芙娜按下确认。序列走满全程，修正章四分钟后落进队列，页面干净，编号齐整。铎兰弯腰拎起切割钳，收回箱子，合盖那一下比平时重。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c6_power_complete",
              "value": true
            }
          ]
        },
        {
          "id": "c6_power_object",
          "label": "“跑完，同时把复议表递上去。让‘争议’两个字写进他们的日志。”",
          "next": "c6_x21",
          "reaction": "序列走满，修正章到手。同一分钟，薇拉把复议表递进队列：第四十四号令原文和章程第一条抄在同一页上，边角对齐。值班观测员当天在日志里录入了“争议”两个字。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_power_object",
              "value": true
            }
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "c6_x21": {
      "id": "c6_x21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "三十秒后，队列推来新的一行，红条一路爬到终端顶。\n离站限制通知：本舰登记类别已更新为参照组，离站前须接受台账核对，核对期内不得离泊；未提交的阅览副本一并核对。",
      "variants": [
        {
          "requires": [
            "c6_power_cut"
          ],
          "text": "三十秒后，队列推来新的一行，红条一路爬到终端顶。\n离站限制通知：本舰终止校准序列已登记；因参照值不完整，离站前须接受台账核对，核对期内不得离泊。"
        },
        {
          "requires": [
            "c6_power_complete"
          ],
          "text": "三十秒后，队列推来新的一行，红条一路爬到终端顶。\n离站限制通知：本舰登记类别已更新为参照组，离站前须接受台账核对，核对期内不得离泊；已发出的修正章在核对期间冻结。"
        },
        {
          "requires": [
            "c6_power_object"
          ],
          "text": "三十秒后，队列推来新的一行，红条一路爬到终端顶。\n离站限制通知：本舰复议申请已录入，登记挂起；挂起期间参照组类别保留，离站前须接受台账核对，核对期内不得离泊。"
        }
      ],
      "next": "c6_x22"
    },
    "c6_x22": {
      "id": "c6_x22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“要核对多久？”",
      "next": "c6_x23"
    },
    "c6_x23": {
      "id": "c6_x23",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“章程写三天，眼下排到下周。”诺瓦的视线钉在装货日期上，“船队两天后装货。我们等不起。”",
      "variants": [
        {
          "requires": [
            "c6_entry_labor"
          ],
          "text": "“章程写三天，眼下排到下周。”诺瓦看着日期，又扫一眼任务栏，“船队两天后装货，我们应下的六小时吊装还没做完。再扣在这儿，两头都赶不上。”"
        }
      ],
      "next": "c6_x24"
    },
    "c6_x24": {
      "id": "c6_x24",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜转身离了配电盘，靴底在格栅上踩出一串脆响。“这是扣船。回岗位，机库准备，走离站程序。”",
      "next": "c6_f01"
    },
    "c6_f01": {
      "id": "c6_f01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "机库减压完毕。闸门洞开，两台机体一前一后弹出去。灰鸢抢在前头；夜枭把探测臂收在胸前，右腿外侧那只空壳扣严了盖。舰体那头，系缆臂磁扣齐齐松开，四台横向推进器喷亮，渡鸦号退离泊位。",
      "variants": [
        {
          "requires": [
            "c6_entry_labor"
          ],
          "text": "你冲回机库，登上灰鸢出库，先扑向吊装轨道端那件待归位的标准件。三吨半压进左肩双环，工单刚起头，离站警铃就炸了。夜枭贴着舰侧出库；系缆臂逐个松扣，渡鸦号开始退离泊位。你得先把这货送回轨道承座。"
        }
      ],
      "next": "c6_f02",
      "sceneIf": [
        {
          "scene": "shot_c6_array_labor",
          "requires": [
            "c6_entry_labor"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c6_f02": {
      "id": "c6_f02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "system",
      "text": "舰内通报：灰鸢、夜枭出库确认。\n舰内通报：武器电路维持冷态，两座炮位未解锁。各机沿舰侧待命。",
      "next": "c6_f03"
    },
    "c6_f03": {
      "id": "c6_f03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“〇四〇，慢车。”伊芙娜切进损管频道，声音削得只剩命令，“铎兰，断开外接链路。现在。”",
      "next": "c6_f04"
    },
    "c6_f04": {
      "id": "c6_f04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "干管里，切割钳掐进敷设层，咔嚓两下。断口弹在支架上打颤。队列终端的阅览窗口齐齐黑掉，站上那条校准链路只剩一截残线，挂在渡鸦号系缆座上，跟着舰体漂走。",
      "next": "c6_f05"
    },
    "c6_f05": {
      "id": "c6_f05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“两条拖船离位。方位一七五，两千三，相对速度还在加。”诺瓦钉住目标，“前艇肚子上是缆索抛射器，后艇两副钳爪。”",
      "next": "c6_f06"
    },
    "c6_f06": {
      "id": "c6_f06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "system",
      "text": "队列警告：本舰离泊未获台账核对，责令立即停止。\n三十秒内不止，按站内处置执行。倒计时已起。",
      "next": "c6_f07"
    },
    "c6_f07": {
      "id": "c6_f07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“记时间。按原航向加速。”",
      "next": "c6_f08"
    },
    "c6_f08": {
      "id": "c6_f08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "前拖船腹部亮了一瞬。一条缆索拖着配重射出来，直奔渡鸦号尾部的推进环。灰鸢从舰腹斜切上去，左肩牵引钩迎面一迎，钩口咬住缆索；配重缠死挂钩，机身被拽得横甩过来。",
      "variants": [
        {
          "requires": [
            "c6_entry_labor"
          ],
          "text": "三吨半标准件压回轨道承座，卡牢，灰鸢才松开左肩双环。吊装工单还挂着未完成，六小时劳务的账也没销。就在这当口，前拖船甩出带配重的缆索，直扑渡鸦号推进环；灰鸢斜切过去，左肩牵引钩迎个正着。"
        }
      ],
      "next": "c6_f09"
    },
    "c6_f09": {
      "id": "c6_f09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_tug_capture",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“钩子挂死了，机体被拉横。卸压。”",
      "next": "c6_f10",
      "presentationScene": "battle"
    },
    "c6_f10": {
      "id": "c6_f10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "shot_c6_tug_capture",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“左手边第二格！”铎兰吼得破音，“卸完往舰腹收，别往外顶，让索自己滑！”",
      "next": "c6_f11",
      "presentationScene": "battle"
    },
    "c6_f11": {
      "id": "c6_f11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "挂钩一松，缆索滑脱。灰鸢顺势打了个横滚，左肩那块颜色不一样的替换件在配重上擦出一串火星，装甲没破。缆索甩回头，抽在拖船自己身上，缠死抛射管。",
      "next": "c6_a17"
    },
    "c6_a17": {
      "id": "c6_a17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "前拖船推进段亮起来。灰鸢翻身拉开，那台拖船已经打横，缠死的抛射管拖出一条散索。渡鸦号在它头顶两百米处切过去，转向过载把右舷临时压条顶起一角。",
      "next": "c6_a18"
    },
    "c6_a18": {
      "id": "c6_a18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“左转十五，侧推七成。尾部推进环挪出射线。”",
      "next": "c6_a19"
    },
    "c6_a19": {
      "id": "c6_a19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“前艇一千一，方位一九〇，横着转。后艇三千二，一六五，还在加速，钳爪张开了。”",
      "next": "c6_a20"
    },
    "c6_a20": {
      "id": "c6_a20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢回舰腹，护住夜枭外侧。让她把记录角度稳住。”",
      "next": "c6_a21"
    },
    "c6_a21": {
      "id": "c6_a21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "舰内重力降到三成，机库的工具袋从挂钩上飘起来，被安全网一把兜住。帆布带勒进肩胛，你把脚扣按实。座舱外，舰体横在视野里斜得厉害，舷侧那排灯一盏一盏从眼前刷过去。",
      "next": "c6_a22"
    },
    "c6_a22": {
      "id": "c6_a22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“右舷第二隔舱，临时压条崩了一根，内板还没透。”铎兰的声音从损管频道挤进来，背后全是风声，“封住那段，人别过去。脱离以后我补。”",
      "next": "c6_a23"
    },
    "c6_a23": {
      "id": "c6_a23",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“封闭。损管在门外守，别进。”",
      "next": "c6_a24"
    },
    "c6_a24": {
      "id": "c6_a24",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢压到夜枭外侧。后拖船的钳爪已经探进舰侧航线，你把灰鸢一侧，用左肩横挡在中间。对方收了半秒推力，退了。夜枭把这次逼近的方位连着记了下来。",
      "next": "c6_a25"
    },
    "c6_a25": {
      "id": "c6_a25",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“逼近位置录到了，时间戳连续。”薇拉没挪取景框，“我先盯住它。”",
      "next": "c6_a26"
    },
    "c6_a26": {
      "id": "c6_a26",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二条拖船把钳爪收到最低位，速度压上来，从斜下方切向它自己拉出的那条射击线。站脊的标记灯在它背后排成一条直线。",
      "next": "c6_f12"
    },
    "c6_f12": {
      "id": "c6_f12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "后头那条拖船不抛索了。钳爪收平，腹部裂开一只方口，一枚切割装药走直线砸过来，啃在渡鸦号天线阵基座上。爆光散开，阵面缺了一角，两条图传同时雪花。",
      "next": "c6_f13"
    },
    "c6_f13": {
      "id": "c6_f13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“天线阵受损，两路图传断了。炮位保持冷态。”",
      "next": "c6_f14"
    },
    "c6_f14": {
      "id": "c6_f14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "舰内记录啪地打上标记。“他们开火了。”诺瓦盯着屏幕，手下没停，“站上会按内务处置记，编号也由他们发。我们自己得测一份，才核对得上。”",
      "next": "c6_f15"
    },
    "c6_f15": {
      "id": "c6_f15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭没等命令。从舰腹阴影里横移出两百米，三合一探测臂抬平，把拖船和站阵列之间那条线收进取景框。机身前压，姿态锁在记录要的角速度上。",
      "next": "c6_f16"
    },
    "c6_f16": {
      "id": "c6_f16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“首发拍到了，时间、方位齐全。”薇拉把右探测臂稳住，“这个角度，我保持。”",
      "next": "c6_f17"
    },
    "c6_f17": {
      "id": "c6_f17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二枚装药在她取景框边缘炸开，测距回波糊成一片白。夜枭肩背后面两扇折叠探测架里，左后那扇壳体蹿出火星，机身抖了一下又稳住。探测臂一秒没偏。",
      "next": "c6_f18",
      "sceneIf": [
        {
          "scene": "shot_c6_record_under_fire",
          "forbids": [
            "c6_fire_precise",
            "c6_fire_blind",
            "c6_fire_hold"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c6_f18": {
      "id": "c6_f18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“左后探测架壳体过热，数据连续。”薇拉喘了口气，声音没抖，“还要十二秒。”",
      "next": "c6_f19",
      "sceneIf": [
        {
          "scene": "shot_c6_record_under_fire",
          "forbids": [
            "c6_fire_precise",
            "c6_fire_blind",
            "c6_fire_hold"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c6_f19": {
      "id": "c6_f19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“夜枭退回舷侧，舰上接记录。”",
      "next": "c6_f20",
      "sceneIf": [
        {
          "scene": "shot_c6_record_under_fire",
          "forbids": [
            "c6_fire_precise",
            "c6_fire_blind",
            "c6_fire_hold"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c6_f20": {
      "id": "c6_f20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“舰上断了两路图传，我这儿还有画面。”薇拉没改向，“让我拍完。这十二秒，我留着。”",
      "next": "c6_f21",
      "sceneIf": [
        {
          "scene": "shot_c6_record_under_fire",
          "forbids": [
            "c6_fire_precise",
            "c6_fire_blind",
            "c6_fire_hold"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c6_f21": {
      "id": "c6_f21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "两条拖船并成一列，钳爪重新张开，从斜下方切向渡鸦号舷侧。靠帮抓人的架势。站脊的标记灯在舰队边缘排成直线，最后一枚浮标还在两公里外。",
      "next": "c6_a58"
    },
    "c6_a58": {
      "id": "c6_a58",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“前艇抛射管还缠着索。后艇钳爪降下去了，腹部装药投射口又对准舰侧。”",
      "next": "c6_a59"
    },
    "c6_a59": {
      "id": "c6_a59",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“放下推进环护罩，机库外挂收进固定位。两机随舰，不许超舰首。”",
      "next": "c6_a60"
    },
    "c6_a60": {
      "id": "c6_a60",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "姿态喷口在舰首两侧吐出一串白点。渡鸦号贴着站脊外侧的吊装轨道压进去，两层阴影叠在一处。最后一枚浮标从主屏左下角移出来：距离八百米。",
      "next": "c6_a61"
    },
    "c6_a61": {
      "id": "c6_a61",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢在位，夜枭跟我。舰桥，尾部交给你。”",
      "next": "c6_f22"
    },
    "c6_f22": {
      "id": "c6_f22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“钳爪冲船来的。”伊芙娜一只手已经压上授权位，“炮位双人解锁。两秒。打不打？”",
      "next": "c6_choice_fire"
    },
    "c6_choice_fire": {
      "id": "c6_choice_fire",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "主屏距离读数跳到六百米。拖船钳爪已经对准舷侧接口，铰口在灯下一点点收紧。",
      "choices": [
        {
          "id": "c6_fire_precise",
          "label": "“打动力段。只打动力段。”",
          "next": "c6_f23",
          "reaction": "两发连成一线。第一发掀掉前拖船动力舱外罩，第二发切进推进器支架。那台拖船当场偏航，横着撞开同伴，两条一块儿脱离轴线。阵列记录里多出一行：渡鸦号开火，目标动力段。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_fire_precise",
              "value": true
            }
          ]
        },
        {
          "id": "c6_fire_blind",
          "label": "“打阵列馈源。让他们记不全这段。”",
          "next": "c6_f23",
          "reaction": "一发擦着站脊上方切过去，砸在阵列馈源支撑座上，馈源歪了两度多。站上记录缺了一截，本舰这一发也缺在里头。站脊那排标记灯暗掉一片。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c6_fire_blind",
              "value": true
            }
          ]
        },
        {
          "id": "c6_fire_hold",
          "label": "“不开火。借系缆臂和吊装轨的阴影飞出去。”",
          "next": "c6_f23",
          "reaction": "炮位保持冷态。渡鸦号贴着站脊外侧的吊装轨道飞，把整个舰体缩进轨道阴影里。拖船钳爪在舷侧抓了两把，外层板撕开一条长口子，舰体抖得厉害。屏幕上始终没出现本舰开火那一行。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_fire_hold",
              "value": true
            }
          ]
        }
      ]
    },
    "c6_f23": {
      "id": "c6_f23",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号从最后一枚浮标上方压过去。两条拖船停在标线内侧。标线就是墙的边：出了线，他们就没有处置权，追出来等于把自己也写进记录。主屏上，静默壁缩成一块亮斑，慢慢滑到舰尾。",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "渡鸦号越过最后一枚浮标，两条拖船停在标线内侧。舰体还在轻摆，右舷留着一条十一米的长口，两层外板卷着边。损伤提示还在主屏角落闪，静默壁已经退到舰尾。"
        }
      ],
      "next": "c6_f24",
      "sceneIf": [
        {
          "scene": "shot_c6_fire_precision",
          "requires": [
            "c6_fire_precise"
          ],
          "forbids": [
            "c6_fire_blind",
            "c6_fire_hold"
          ]
        },
        {
          "scene": "shot_c6_fire_array",
          "requires": [
            "c6_fire_blind"
          ],
          "forbids": [
            "c6_fire_precise",
            "c6_fire_hold"
          ]
        },
        {
          "scene": "shot_c6_shadow_exit",
          "requires": [
            "c6_fire_hold"
          ],
          "forbids": [
            "c6_fire_precise",
            "c6_fire_blind"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c6_f24": {
      "id": "c6_f24",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭最后归舰。左后探测架外壳蒙着一层黑，探测臂往身前收时卡了一下，第二下才归位。闸门合上，机库重新加压。全舰警铃停了。",
      "next": "c6_n01"
    },
    "c6_n01": {
      "id": "c6_n01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "渡鸦号压着巡航速度走外环。姿态喷管每回微调，振动顺着龙骨一路传到临时压条那儿。夜里第二班，观察廊只亮靠窗一排地灯，舱壁映得昏黄。静默壁早甩在视野外头了。",
      "next": "c6_n02",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "渡鸦号压着巡航速度走外环。姿态喷管一微调，右舷被钳爪撕开的外板就跟着轻颤，十一米长口暂且拿压条勒着。夜里第二班，观察廊只亮靠窗地灯。静默壁已经看不见了。"
        }
      ]
    },
    "c6_n02": {
      "id": "c6_n02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "长桌上摊着一只帆布袋，封条已经剪开。靠泊那会儿，站上民邮把攒了三个月的邮件全转了来：四个纸包，一张清单，一只空袋，袋角印着一个“转”字。",
      "next": "c6_n03"
    },
    "c6_n03": {
      "id": "c6_n03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“腾点地方，手上还有油。”铎兰扬了扬手背，朝桌角一摆。",
      "next": "c6_n04"
    },
    "c6_n04": {
      "id": "c6_n04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "一只铁盒咚地搁上桌，盒盖压着张手写标签，字迹圆胖。铎兰在裤腿上抹了两把手，才去抠封条。标签上一行字：辣酱，给你船上的人，别省着吃。",
      "next": "c6_n05"
    },
    "c6_n05": {
      "id": "c6_n05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“家里怎么知道我们会到这儿？”",
      "next": "c6_n06"
    },
    "c6_n06": {
      "id": "c6_n06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“民邮认船名。船往哪儿飘，信跟着往哪儿转。”铎兰拿布把指缝里的红油擦净，“这盒东西绕了四个月，从外环一路追到这儿，总算逮着我。”",
      "next": "c6_n07"
    },
    "c6_n07": {
      "id": "c6_n07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜拆开自己的纸包：两副新白带手套。旧的从腰袋里抽出来比了比，虎口已经磨得发亮。新的当场套上，五指屈伸两回，另一副压平塞进柜子。",
      "next": "c6_n08"
    },
    "c6_n08": {
      "id": "c6_n08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦把纸包往桌上一倒，几枚小金属环叮叮当当滚开。“我的扣环，总算到了。”",
      "next": "c6_n09"
    },
    "c6_n09": {
      "id": "c6_n09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“订的时候人还在塔里，配旧挂绳的。”她拈起一枚，对着灯比了比，“现在这根缝过，也穿得进去。一个戴着，一个留底。总不能老拿线捆着吧。”",
      "next": "c6_n10"
    },
    "c6_n10": {
      "id": "c6_n10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "清单上只剩一行没主：一只帆布袋，寄件人栏空着，收件人栏写着“渡鸦号第三小队”。薇拉拎起袋子翻了个面，又去读清单背面印的货物申报。",
      "next": "c6_n11"
    },
    "c6_n11": {
      "id": "c6_n11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“干货，非易燃。”薇拉一字一顿念完，抬起眼，“背面又写七成是油。这也算干货？”",
      "next": "c6_n12"
    },
    "c6_n12": {
      "id": "c6_n12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“背面的申报单你也看完了？”",
      "next": "c6_n13"
    },
    "c6_n13": {
      "id": "c6_n13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“等得久，就翻了翻。”纸放回桌上，她补了一句，“盒子比纸上写的香。”",
      "next": "c6_n14"
    },
    "c6_n14": {
      "id": "c6_n14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“那就尝一口。”铎兰把铁盒往她那边一推，“别让纸上的字吓着，辣了就灌水。”",
      "next": "c6_n15"
    },
    "c6_n15": {
      "id": "c6_n15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "压缩饼干上抹了厚厚一层红酱。薇拉咬下去，嚼了两下停住。耳尖先红，眼眶跟着湿了。她一声没吭把整块啃完，空着的手指伸到铁盒边上。",
      "next": "c6_n16"
    },
    "c6_n16": {
      "id": "c6_n16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“再给我一块。”",
      "next": "c6_n17"
    },
    "c6_n17": {
      "id": "c6_n17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦盯着她伸出来的手，笑出了声。“甜的不要，辣得眼泪都出来了，还添？”",
      "next": "c6_n18"
    },
    "c6_n18": {
      "id": "c6_n18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这个好吃。”薇拉把饼干接过去，说得很认真，“酸的那回是罐头坏了，别算成我挑食。”",
      "next": "c6_a27"
    },
    "c6_a27": {
      "id": "c6_a27",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "甜茶罐见了底，罐壁糊着没化开的糖粉。热水只剩半壶，壶身烫手，桌沿垫了块旧布隔热。",
      "next": "c6_a28"
    },
    "c6_a28": {
      "id": "c6_a28",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰用指甲刮下罐壁一层糖粉，拿指节敲了敲罐口，嫌里头的甜味一半结了块，一半还黏在底上。他让诺瓦下回先把这点兑开，别总攒到罐底再丢给他洗。",
      "next": "c6_a29"
    },
    "c6_a29": {
      "id": "c6_a29",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我不喝。你们分。”",
      "next": "c6_a30"
    },
    "c6_a30": {
      "id": "c6_a30",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“好，白水归你，甜的归我。”诺瓦把茶粉罐倒扣过来，又朝薇拉抬了抬下巴，“辣酱慢点抹，脸都红到耳根了。”",
      "next": "c6_a31"
    },
    "c6_a31": {
      "id": "c6_a31",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你把杯子推过去。薇拉先看了眼杯口，拎起水壶倒到半杯，手腕一收，壶又放回桌心。",
      "next": "c6_a32"
    },
    "c6_a32": {
      "id": "c6_a32",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“够了。广播说省热水，先倒这些。”",
      "next": "c6_n19"
    },
    "c6_n19": {
      "id": "c6_n19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "窗外舰身又抖了一下，比先前重。地灯跟着晃，水杯滑出半格；薇拉一把按住，顺手把杯子往你这边推回一寸。窗框上粉笔计数表还在，最底下添了一行：站脊暗掉一片灯，按一次记。",
      "next": "c6_a47"
    },
    "c6_a47": {
      "id": "c6_a47",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "热水壶盖震得咔哒响。铎兰提起工具袋又放下，偏头听了几秒，走过去捏了捏密封圈。“僵了。明早找个合适的垫圈换上，别拿胶布糊弄。”",
      "next": "c6_a48"
    },
    "c6_a48": {
      "id": "c6_a48",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“甜茶喝得最凶的，壶底自己刷。”铎兰拿壶盖点了点诺瓦，“热水冲一遍糊弄不过去。”",
      "next": "c6_a49"
    },
    "c6_a49": {
      "id": "c6_a49",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“洗就洗。”诺瓦卷起袖口，“顺便打个赌。下回再到静默壁，那排标记灯亮几盏？我押十一。”",
      "next": "c6_a50"
    },
    "c6_a50": {
      "id": "c6_a50",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“十二。外圈原来十一盏，基座底下还藏一盏，靠泊才亮。”薇拉停了一下，“我数过两遍。”",
      "next": "c6_a51"
    },
    "c6_a51": {
      "id": "c6_a51",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“连没亮的都让你找着了。”诺瓦笑着接过壶盖，“行。输的刷壶，赖账的刷两遍。”",
      "next": "c6_a52"
    },
    "c6_a52": {
      "id": "c6_a52",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "壶盖扣回去，响声闷了。薇拉把杯里的水喝到见底，指尖抹净杯底那点沉淀，又扫了眼计数表，笔搁回原处。",
      "next": "c6_n20"
    },
    "c6_n20": {
      "id": "c6_n20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“拿到的材料在这儿，来源分开标。”诺瓦把空清单拨到一旁，“我另做一份能发的，别把亲眼见过的和拿到手的搅成一锅。”",
      "next": "c6_n21",
      "variants": [
        {
          "requires": [
            "c6_data_certified"
          ],
          "text": "“有签注的认证副本在这儿。”诺瓦把副本立起来，“发送件我另做，留下时间戳和校验页。我们自己的见闻单列，不往认证内容里塞。”"
        },
        {
          "requires": [
            "c6_data_raw"
          ],
          "text": "“这是导出的原始页，没认证签注。”诺瓦把数据卡按稳，“来源写清，发送件另做。转一道手，不能就当站方已经替它盖过章。”"
        },
        {
          "requires": [
            "c6_data_index"
          ],
          "text": "“手里只有索引和校验值，站方正文没拿到。”诺瓦摊开索引卡，“亲眼读过、亲耳听过的另写成见闻，不能拿手记冒充原页或录音。发出去，缺口照标。”"
        }
      ]
    },
    "c6_n21": {
      "id": "c6_n21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "player",
      "text": "“东西发出去，第一个接到的是谁？”",
      "next": "c6_n22"
    },
    "c6_n22": {
      "id": "c6_n22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“主链路谁都能收。十七个矿站先看到，三家归档随后就到，一小时内。”诺瓦摊开发射范围图，“灰塔会记来源。渡鸦号藏不住。”",
      "next": "c6_n23"
    },
    "c6_n23": {
      "id": "c6_n23",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“收到资料，屋子也不会自己暖起来。”诺瓦按住冬储表，“停申请，还是拿资料去质问灰塔，得矿站自己选。后面的船期和缺口，也得他们自己扛。”",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "“矿站得自己选，停申请，还是拿资料去问灰塔。”诺瓦的手指停在战斗记录上，“至少这回有我们的时间和方位，墙里第一发是谁开的，能查。”"
        },
        {
          "requires": [
            "c6_fire_precise"
          ],
          "text": "“我们也开了火。那片校准认证已经作废，这一季补不回来。”诺瓦盯着冬储表，“资料送过去，他们除了找灰塔对质，还得发愁没认证的船怎么过冬。”"
        },
        {
          "requires": [
            "c6_fire_blind"
          ],
          "text": "“馈源是我们打坏的，这季站上发不出认证。”诺瓦指尖压住那条损坏记录，“站阵列的证据也缺了一截。发出去，矿站手里能拿来对账的，主要就是这段我们自己的观测。”"
        }
      ],
      "next": "c6_n24"
    },
    "c6_n24": {
      "id": "c6_n24",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“先不发，他们会怎样？”",
      "next": "c6_n25"
    },
    "c6_n25": {
      "id": "c6_n25",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“那就先压在船上。”诺瓦把卡按进掌心，“他还能往下发令，换下一组。我们拖得越久，往后每回保管、转手，都得记清楚。”",
      "next": "c6_n26"
    },
    "c6_n26": {
      "id": "c6_n26",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把数据卡在指尖转了一圈，放回桌面。铁盒还敞着，辣酱边沿凝了一层红油。伊芙娜戴着新手套坐在窗边，没催。铎兰把饼干碎扫进掌心，倒回袋里。",
      "next": "c6_n27"
    },
    "c6_n27": {
      "id": "c6_n27",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“我自己的例行报告已经交了。”诺瓦把数据卡推到桌心，“船上这份材料，得大家另定。现在发，还是等进港？”",
      "next": "c6_choice_publish"
    },
    "c6_choice_publish": {
      "id": "c6_choice_publish",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "卡片停在桌子中间。窗外舰身再抖一下，它在桌面滑出半厘米。",
      "choices": [
        {
          "id": "c6_publish_open",
          "label": "“把实际拿到的材料公开，缺的部分也讲明。”",
          "next": "c6_n28",
          "reaction": "诺瓦把站方材料和本舰见闻按来源分开，上主链路公开；没取到的原页或录音只标待核，不补造附件。落款渡鸦号。十二分钟后，外环一座矿站的值班台回了“收到”。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c6_publish_open",
              "value": true
            },
            {
              "type": "flag",
              "key": "nova_report_public",
              "value": true
            }
          ]
        },
        {
          "id": "c6_publish_hold",
          "label": "“先留舰内，带到港里当面核对。”",
          "next": "c6_n28",
          "reaction": "诺瓦把卡塞进最里层衣袋，扣好扣子，在登记表上写“暂存舰内”。空清单折了两折，塞进袋口。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_publish_hold",
              "value": true
            },
            {
              "type": "flag",
              "key": "nova_report_public",
              "value": false
            }
          ]
        },
        {
          "id": "c6_publish_stations",
          "label": "“先送矿站，资料和缺口一并讲清楚。”",
          "next": "c6_n28",
          "reaction": "诺瓦走外环民用电台，把实际拿到的材料和核对说明发给矿站，缺的站方正文注明待取。天亮前三个矿站回信，要逐项核对来源。材料没往灰塔官方收件址送，本地副本还在。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c6_publish_stations",
              "value": true
            },
            {
              "type": "flag",
              "key": "nova_report_public",
              "value": false
            }
          ]
        }
      ]
    },
    "c6_n28": {
      "id": "c6_n28",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "材料按刚定的办法处理完，桌面开始收杯子、归工具。铎兰要回机库修压条，伊芙娜拎起损管值班夹；诺瓦把空清单夹到窗框计数表下，留着写草稿。",
      "variants": [
        {
          "requires": [
            "c6_publish_open"
          ],
          "text": "诺瓦确认公开链路收件正常，把发射记录签进日志。杯子、工具各自归位，人回岗位；铎兰去机库做损管修补，伊芙娜夹起值班夹。"
        },
        {
          "requires": [
            "c6_publish_hold"
          ],
          "text": "诺瓦把卡扣进盒子，标好“暂存舰内”。大家收杯子、拿工具，准备回岗。空清单夹到了计数表下，留着写字。"
        },
        {
          "requires": [
            "c6_publish_stations"
          ],
          "text": "三个矿站的收件灯都亮过，诺瓦把民用电台发射记录存好。桌面收净，人各回岗；给矿站的那份已经送出，本地存件照旧留着。"
        }
      ],
      "next": "c6_a62"
    },
    "c6_a62": {
      "id": "c6_a62",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "剩下的东西收尾。铁盒扣上，盖沿红油拿纸巾抹净；饼干袋折两折，半袋塞回柜子。壶盖这回落在点上，响声顺了。",
      "next": "c6_a63"
    },
    "c6_a63": {
      "id": "c6_a63",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰拎起工具袋，又回头瞟了眼辣酱。“到联合港，先吃汤面。码头外头那家，大碗，两勺辣子。排半小时我也等。”",
      "next": "c6_a64"
    },
    "c6_a64": {
      "id": "c6_a64",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那边有卖小号锉刀的吗？还有白胶布。”薇拉摸了摸指尖，“我想挑一套自己的。机库那套只剩两把好使。”",
      "next": "c6_a65"
    },
    "c6_a65": {
      "id": "c6_a65",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“有。往那条街里走，第三家，工具都摆到路中央了。”诺瓦伸手指了个方向，“我带你找。价你自己问，嫌贵看我一眼，我帮你挑毛病。”",
      "next": "c6_a66"
    },
    "c6_a66": {
      "id": "c6_a66",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉把这句话记进随身小本子，新起一行写上“第三个铺子”，旁边补了个小箭头。窗口积霜化开一小块，露出玻璃外头深色的空处。",
      "next": "c6_n29"
    },
    "c6_n29": {
      "id": "c6_n29",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "其余人都走了，廊里只剩你和薇拉。她把收好的饼干袋往柜里推了推，拎起自己的工具袋。窗外光带渐渐稳住，她靠着桌边站了片刻。",
      "next": "c6_n30"
    },
    "c6_n30": {
      "id": "c6_n30",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我去换夜枭左后那片壳。”薇拉提起工具袋，“你要来就来。我先开工，不等你。”",
      "next": "c6_h01"
    },
    "c6_h01": {
      "id": "c6_h01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号机库只留半夜班灯。铎兰在舷侧补焊压条固定处，焊枪稳在铜色左手里，焊渣一粒粒落进接盘。另一头，夜枭左后探测架的壳已经卸下，焦痕从卡扣一路烧到散热口。",
      "next": "c6_h02",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "三号机库只留半夜班灯。铎兰在舷侧补焊受牵扯的内层板，铜色左手压稳焊枪，先把伤口封住，再收拾卷边的外层。另一头，夜枭左后探测架的壳已经卸下，焦痕一直烧到散热口。"
        }
      ]
    },
    "c6_h02": {
      "id": "c6_h02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“帮我托内侧，外壳别压线束。”薇拉扣住卡扣，“这半片沉，还没凉透。”",
      "next": "c6_h03"
    },
    "c6_h03": {
      "id": "c6_h03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "两片壳拼在一起，内侧那片明显更沉。你托住内侧，薇拉逐个松开卡扣，旧探针从座孔里退出来，金属碰金属，声音发脆。备件新喷的哑光灰绿，比机身上的浅一截。",
      "next": "c6_h04"
    },
    "c6_h04": {
      "id": "c6_h04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“臂端存了四分十一秒。”时间栏转到你面前，“首发，第七十二帧。我单独标了记，后面每次装药爆开，都能拿它对时间。”",
      "next": "c6_h05"
    },
    "c6_h05": {
      "id": "c6_h05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“这段你打算怎么留？”",
      "next": "c6_h06"
    },
    "c6_h06": {
      "id": "c6_h06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“给诺瓦一份，舰内日志留一份。”薇拉说，“转发用副本，时间戳跟臂端原件对得上。别每抄一次换个名，回头找不回来。”",
      "next": "c6_h07"
    },
    "c6_h07": {
      "id": "c6_h07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三份。”",
      "next": "c6_h08"
    },
    "c6_h08": {
      "id": "c6_h08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“第三份放哪儿？”",
      "next": "c6_h09"
    },
    "c6_h09": {
      "id": "c6_h09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "焊枪搁稳了。“留船一份，交人一份，备着一份。等哪份丢了，十个里有九个会说，当时只存了那一份。”",
      "next": "c6_h10"
    },
    "c6_h10": {
      "id": "c6_h10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "读写器架在三号工作台上，三个卡位。第一张写进舰内日志存储区，第二张装进封套准备随船。诺瓦从舰桥下来取走第二份，顺手把登记表夹回板子，表上写着“两份，均已登记”。",
      "next": "c6_h11"
    },
    "c6_h11": {
      "id": "c6_h11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“两份登记好了。文件名、时长、第七十二帧的校验值都在这儿。”薇拉核过日志，“诺瓦拿走的是副本。臂端原件和舰内备份不动，谁调谁留记录。”",
      "next": "c6_h12"
    },
    "c6_h12": {
      "id": "c6_h12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦走后，工作台那头的读写器没停。第三个卡位插着空卡，指示灯多亮一格。铎兰背对台面，把手上油污擦在布上，擦净了才走到台边。",
      "next": "c6_h13"
    },
    "c6_h13": {
      "id": "c6_h13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第三张卡写满。卡从槽里退出来，拇指抹掉卡面浮灰，走到自己的工具箱前。第二格锁扣转两圈，卡塞进去，锁扣再转两圈。机库里没人看见，他也没跟任何人提。",
      "onEnter": [
        {
          "type": "flag",
          "key": "c6_doran_hidden_copy",
          "value": true
        }
      ],
      "next": "c6_h14"
    },
    "c6_h14": {
      "id": "c6_h14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "外壳换好，铎兰拿工具箱当桌，摆开辣酱、饼干和半瓶温水泡开的甜茶。船的事刚到嘴边，他先抓块饼干塞进嘴里：“嘴腾出来吃，嚼完再说。”",
      "next": "c6_h15"
    },
    "c6_h15": {
      "id": "c6_h15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“夜班这口最香。”铎兰拧开瓶盖，“白天吃完就得抬腿走，夜里总算能坐稳五分钟。”",
      "next": "c6_h16"
    },
    "c6_h16": {
      "id": "c6_h16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“这酱是家里做的？”",
      "next": "c6_h17"
    },
    "c6_h17": {
      "id": "c6_h17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“嗯。标签上那笔字，我一眼就认得出。”他把翘起的标签抹平，“绕四个月还能送到，说明她还肯替我记着船往哪儿跑。回信得赶紧写。”",
      "next": "c6_h18"
    },
    "c6_h18": {
      "id": "c6_h18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“写我们都吃过了。再问问她，怎么做得这么香。”",
      "next": "c6_h19"
    },
    "c6_h19": {
      "id": "c6_h19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“这句她爱听。”铎兰挑了块饼干，抹上厚厚一层辣酱，“这块给你抹厚点。待会儿别在信里告状，说我把人辣哭了。”",
      "next": "c6_h20"
    },
    "c6_h20": {
      "id": "c6_h20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "加厚的那块真切下来了，辣酱抹得比别人厚一倍。薇拉咬到第二口，放下饼干，喝掉半杯温水，又拿起来接着吃。这回她没把饼干掰成一样大的两块。",
      "next": "c6_a33"
    },
    "c6_a33": {
      "id": "c6_a33",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "后半夜，压条固定处的焊缝凉下来。铎兰拿硬刷清掉焊皮，小锤逐段敲着听。敲到中间一段，声音发空，他重新开坡口，补了第二遍。",
      "next": "c6_a34",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "后半夜，受损内层板的焊缝凉下来。铎兰刷净焊皮，小锤逐段敲；中间那处声音发空，他重新开坡口，把没焊实的一段补齐。"
        }
      ]
    },
    "c6_a34": {
      "id": "c6_a34",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“压条座补住了。天线阵和推进环支架得进坞测。”铎兰放下小锤，“归港先排坞。别见能飞，又让我拿临时件顶一趟。”",
      "next": "c6_a35",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "“内层先封住，外层得整片换。”铎兰点着损管图，“十一米卷边，两排脚手架，最快九天。到港先定坞，别忙着排下一趟货。”"
        }
      ]
    },
    "c6_a35": {
      "id": "c6_a35",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“到港后，夜枭的手续我跟着办。”薇拉碰了碰工具袋里的封袋，“线圈在我这儿，拆的过程我说得清。”",
      "next": "c6_a36"
    },
    "c6_a36": {
      "id": "c6_a36",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：损管登记按维护日志走，原因栏已填清，责任人栏不变。\n广播：三号机库作业照常，坞位安排待进港后由值班室答复。",
      "next": "c6_a37"
    },
    "c6_a37": {
      "id": "c6_a37",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“拆了线圈，你后悔吗？”",
      "next": "c6_a38"
    },
    "c6_a38": {
      "id": "c6_a38",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“不后悔。”薇拉答得很快，“记录交出去了，还在。至少这回，谁想把机体和编号重新配起来，先得过我这道手续。慢就慢，我跑。”",
      "next": "c6_a67"
    },
    "c6_a67": {
      "id": "c6_a67",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铁盒的空盖留在工作台上。铎兰把盖子翻过来当小碟，拧下来的四颗非标螺栓摆进去，一颗不乱。",
      "next": "c6_a68"
    },
    "c6_a68": {
      "id": "c6_a68",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“明早先试吊，再收台面。”几个零件收回盒里，他把箱盖一合，“工具箱盖好，别踩。我里头压着东西。”",
      "next": "c6_a69"
    },
    "c6_a69": {
      "id": "c6_a69",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“读写器我来擦。触点全是灰，放着会写坏卡。”薇拉把空卡收齐，“擦完告诉你。”",
      "next": "c6_h21"
    },
    "c6_h21": {
      "id": "c6_h21",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“左后架子换壳后，探针偏了零点三度。”薇拉指着读数，“凉下来我再校一遍。还得试完，才能交夜班日志。”",
      "next": "c6_h22"
    },
    "c6_h22": {
      "id": "c6_h22",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“还早，吃完再校。”铎兰把饼干往她手边推了推，“这块都给你抹好了。”",
      "next": "c6_h23"
    },
    "c6_h23": {
      "id": "c6_h23",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "吃完，夜班饭散了，后半班的活接上来。薇拉绕到夜枭右腿那边收工具，经过那圈空壳，抬手敲了两下，等来一声闷响，才蹲下去核对卡扣扭力，一个接一个过。",
      "next": "c6_h24"
    },
    "c6_h24": {
      "id": "c6_h24",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“明早我再复查四个卡扣。你来了就喊我，别站旁边看半天，我戴着耳麦听不见。”",
      "next": "c6_h25"
    },
    "c6_h25": {
      "id": "c6_h25",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "system",
      "text": "舰内通报：右舷临时压条固定处修补完毕。天线阵、推进环支架待进坞检验。返航按限载运行。\n舰内通报：一小时后舰桥集合。全员讨论四十四号令后续处置。",
      "next": "c6_h26",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "舰内通报：右舷外板卷边十一米，内层临时封补，压条加固完成。按限载方案归港。\n舰内通报：一小时后舰桥集合。全员讨论四十四号令后续处置。"
        }
      ]
    },
    "c6_h26": {
      "id": "c6_h26",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰收起焊枪，在工具箱盖上按了片刻，拔走钥匙。机库逐排熄灯，只留出口灯。夜枭右腿外侧的接收机壳空了，灰鸢左肩那块替换件仍比周围深。两台机体并排停在暗处。",
      "next": "c6_z01"
    },
    "c6_z01": {
      "id": "c6_z01",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰钟三点一十。主屏挂着霜环航道的半边图，静默壁压在舰尾方向，外环矿站的标记散在外圈。渡鸦号把航向压在外环航段。右舷临时压条隔几分钟响一声，一下一下，顺着骨架传进舰桥。",
      "next": "c6_z02"
    },
    "c6_z02": {
      "id": "c6_z02",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜抬手指向主屏。“交什么，谁接，谁担后果，全说清楚。要进港了，别让检查站替我们先定。”",
      "next": "c6_z03"
    },
    "c6_z03": {
      "id": "c6_z03",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“四十四号令，北七撤销记录，还有两组定义。”诺瓦把材料摊成三摞，页边全是铅笔标记，“哪些拿到手，哪些只有索引和见闻，我都标了。缺的别当成有。”",
      "next": "c6_z04",
      "variants": [
        {
          "requires": [
            "c6_data_certified"
          ],
          "text": "诺瓦展开认证副本。“令文、北七撤销记录、参照组与实验组定义，全在签注范围里。印记逐项能对，时间各归各的。我们自己的战斗记录放另一栏。”"
        },
        {
          "requires": [
            "c6_data_raw"
          ],
          "text": "“令文、北七撤销记录、两组定义，导出的原始页都在这。”诺瓦调出页面，“印记和时间能比，认证签注没有，后面还得核来源。”"
        },
        {
          "requires": [
            "c6_data_index"
          ],
          "text": "“令文、北七撤销记录、两组定义，三条索引都能指到档案在哪儿，正文还留在站上。”诺瓦把见闻手记推过去，“现在先凭这些追问，原页另取。”"
        }
      ]
    },
    "c6_z04": {
      "id": "c6_z04",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“这是本舰的记录。”薇拉点开另一段，“静默壁内首发，04:41:12，钳爪拖船。我们后面的动作都排在它之后。我签过名，第七十二帧的校验值可以核。”",
      "next": "c6_z05"
    },
    "c6_z05": {
      "id": "c6_z05",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“这些放到一起，能证明到哪一步？”",
      "next": "c6_z06"
    },
    "c6_z06": {
      "id": "c6_z06",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“参照组那一栏留在旁边。他留一组原样不动，拿来量受过干预的航道。”诺瓦把死航线、沧澜那次封锁、去年北七排进同一列，“现在轮到我们这条。整季不修，补齐最后一组。”",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_vester_method",
          "value": true
        }
      ],
      "next": "c6_a53"
    },
    "c6_a53": {
      "id": "c6_a53",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“改写也有限制。”薇拉点着浮标记录，“里面存着参照偏移。校准章允许写一个值，桥再把它改成另一个。一枚章只改一次。旧值抹不掉，留在浮标里，想取出来得另申请调阅。”",
      "next": "c6_a54"
    },
    "c6_a54": {
      "id": "c6_a54",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“霜环那段残页、沧澜浮标那段，都在我这儿。”两段记录并排铺开，“拿到站里对应的记录，就能按时间逐项对。先看改在哪个时点，再问谁发的令。”",
      "next": "c6_a55"
    },
    "c6_a55": {
      "id": "c6_a55",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“时间点列出来。进检验室，按来源一条条核。”伊芙娜把待取项目推到旁边，“缺什么，明写缺什么。”",
      "next": "c6_a56"
    },
    "c6_a56": {
      "id": "c6_a56",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“封套也照这个排，时间归时间，来源归来源。”铎兰挨个点过袋口，“别塞成一堆纸，到了柜台再全倒出来翻。”",
      "next": "c6_a57"
    },
    "c6_a57": {
      "id": "c6_a57",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "霜环和沧澜两段残页的偏移曲线摆上主屏，站方记录贴在右侧。诺瓦按各自改写时点对齐，两处折口靠在同一个刻度上，供你们逐项核查。",
      "next": "c6_z07",
      "variants": [
        {
          "requires": [
            "c6_data_index"
          ],
          "text": "主屏摆着霜环与沧澜两段残页的曲线，第三栏只有站方档案索引。诺瓦在空栏里写下“正文待取”；缺的读数空着，她没替它补画折线。"
        }
      ]
    },
    "c6_z07": {
      "id": "c6_z07",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“两件事分开列。”伊芙娜指着章程，“一条是拿客户航道做实验，一条是借核对扣船。第一条、八之二，各自去对时间和签发记录。”",
      "next": "c6_z08"
    },
    "c6_z08": {
      "id": "c6_z08",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“封套在工作台，随时能拿。”铎兰的声音从机库频道里挤进来，夹着工具碰铁的声响，“日志那份锁好了，动过能查到。”",
      "next": "c6_z09"
    },
    "c6_z09": {
      "id": "c6_z09",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“要是有人说这份是我们编的，拿哪项去核？”",
      "next": "c6_z10"
    },
    "c6_z10": {
      "id": "c6_z10",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“不同来源对着核，不能只听我们自己说。”诺瓦点出日志、臂端记录和站方登记号，“缺哪一项，就列成待取。”",
      "variants": [
        {
          "requires": [
            "c6_data_certified"
          ],
          "text": "“时间戳、臂端校验值、站方登记号，三样交叉着核。”诺瓦点着认证副本，“这份有站方签注和时间，检验员能从签发环节查起。我们自己的记录也得一并对上。”"
        },
        {
          "requires": [
            "c6_data_raw"
          ],
          "text": "“日志时间、臂端校验值，拿去对站方登记号。”诺瓦指着原始页，“这份没签注，不能只凭我们一张嘴说它是真的。读取时间和来源，一起交给检验员去追。”"
        },
        {
          "requires": [
            "c6_data_index"
          ],
          "text": "“我们能交的就三样：日志时间、臂端校验值、站方索引。”诺瓦停在空栏前，“索引只说该去哪儿查，替不了正文。要证明那几页原文，还得把站里的记录取出来。”"
        }
      ],
      "next": "c6_z11"
    },
    "c6_z11": {
      "id": "c6_z11",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "队列日志的那一页停在屏幕上：序列结束、终止单、复议录入，或者一栏空白。伊芙娜用指节敲了两下屏幕边，将页面放大。时间摊在所有人面前。",
      "variants": [
        {
          "requires": [
            "c6_power_cut"
          ],
          "text": "屏幕停着第一次确认时发出的终止单。序列断在半路，参照值缺了一段，这一轮的完整基线凑不出来。渡鸦号手里只有那份不完整的参照表，本轮修正章没拿到。"
        },
        {
          "requires": [
            "c6_power_complete"
          ],
          "text": "屏幕并排摆着两样东西：校准完成的章页，后来发来的冻结通知。章发过，参照组也登记过；再往后，站方拿台账核对拦了船。今天拿到的纸不算往后一路有效的许可，后续效力还得随离站和交火处置核清。"
        },
        {
          "requires": [
            "c6_power_object"
          ],
          "text": "屏幕上留着三项时间：修正章发出、复议录入、登记挂起。按规则，复议期间该继续修正，这组基线不能使用；站方转头就用台账核对把船扣了。规则和实际做法差在哪儿，日志上都指着。"
        }
      ],
      "next": "c6_z12"
    },
    "c6_z12": {
      "id": "c6_z12",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“再说船。”伊芙娜点开损管图，“天线阵要修，临时压条固定处要复查，两个推进环支架也得校。这一带能接这活的坞位，只有联合港。”",
      "next": "c6_z13",
      "variants": [
        {
          "requires": [
            "c6_fire_hold"
          ],
          "text": "“船上这道伤，十一米。”伊芙娜点着损管图，“内层先焊住了，外层还得进坞换。天线阵和两个推进环支架一并查。这一带能接这活的，只有联合港。”"
        }
      ]
    },
    "c6_z13": {
      "id": "c6_z13",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“进检查站以前，先定后续送交。”诺瓦合上一页，“到了归档室，三家都会来问。谁接哪一份，我们得先有数。”",
      "next": "c6_z14"
    },
    "c6_z14": {
      "id": "c6_z14",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“我可以走内部举报，署我自己的名和编号。”诺瓦顿了顿，“受理慢，问询能把人耗掉半条命。这个我清楚。”",
      "next": "c6_z15"
    },
    "c6_z15": {
      "id": "c6_z15",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我想给矿站一次核对的机会。”薇拉看着冬储表，“是停申请，还是去问灰塔，得他们自己算。先把能用的东西给他们。”",
      "next": "c6_z16"
    },
    "c6_z16": {
      "id": "c6_z16",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我选联合，先给船找坞。”铎兰敲了敲临时压条的维修单，“外板这样飞过去，我才敢让你们睡。再拖，谁都别想睡踏实。”",
      "next": "c6_z17"
    },
    "c6_z17": {
      "id": "c6_z17",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“联合要人名，矿站要核证据，灰塔内部会把诺瓦扣在问询上。”三份手续在桌上排开，“先前发出去的不收回。现在定后续交到谁手里，谁来担。”",
      "next": "c6_a39"
    },
    "c6_a39": {
      "id": "c6_a39",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“联合会先收报告，灰塔当天抗议，四到六天后约人谈。”诺瓦顺着往下说，“矿站收到后，得重算船期和校准。内部举报当天给受理号，进港后开始问询，结果不会立刻往外发。”",
      "next": "c6_a40"
    },
    "c6_a40": {
      "id": "c6_a40",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“进港这一关，谁来接？”",
      "next": "c6_a41"
    },
    "c6_a41": {
      "id": "c6_a41",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“D 区九号坞，先过检查站。”伊芙娜盯着航图，“过了就是安全处。报告谁先到，谁先留下说法。基廷在那儿等着。”",
      "next": "c6_a42"
    },
    "c6_a42": {
      "id": "c6_a42",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“矿站还得算冬储。”薇拉补了一句，“他们现在能定的是继续申请，还是拿材料去质问。我们发过去，也得留点商量时间。”",
      "next": "c6_a43"
    },
    "c6_a43": {
      "id": "c6_a43",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我只管坞位这一条。”铎兰的声音沉下来，“走联合，能按手续申请。另两边嘴上答应照看，可不会替坞口放行。”",
      "next": "c6_a44"
    },
    "c6_a44": {
      "id": "c6_a44",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“我的例行报告走我的通道，已经交了。”诺瓦把船上材料翻回来，“这份还得追问维斯特。后续谁去问，不能一直空着。”",
      "next": "c6_a45"
    },
    "c6_a45": {
      "id": "c6_a45",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏右上角跳到三点四十六。铁盒还在操纵台边上，盒盖压着那张手写标签。封套和调阅卡摆在桌子正中，两份都登记在册，第三份不在任何清单上。",
      "next": "c6_a46"
    },
    "c6_a46": {
      "id": "c6_a46",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "player",
      "text": "“还有哪一项没说完？现在补。”",
      "next": "c6_z18"
    },
    "c6_z18": {
      "id": "c6_z18",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏切到夜班记录：舰钟、航向、右舷压条状态、两份登记在册的副本。铁盒还搁在操纵台边，盖子上的油迹没干。",
      "next": "c6_z19"
    },
    "c6_z19": {
      "id": "c6_z19",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "warm",
      "tone": "duty",
      "speaker": "nova",
      "text": "“我那份报告按当时的决定交了，内容没重写。”诺瓦收好个人数据卡，“现在谈的是船上的证据，别把两份混在一起。”",
      "next": "c6_z20"
    },
    "c6_z20": {
      "id": "c6_z20",
      "kind": "dialogue",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "操纵台中间摆着两份已登记的副本：一只封套，一张舰内日志调阅卡。伊芙娜转过椅子，面朝屏幕。铎兰的机库频道还开着，背景里有工具落进箱子的声响。",
      "next": "c6_choice_custody"
    },
    "c6_choice_custody": {
      "id": "c6_choice_custody",
      "kind": "choice",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏上，霜环航道的半边图慢慢转过来，静默壁落在舰尾。三道手续摊在桌上，就等你说最后一句。",
      "choices": [
        {
          "id": "c6_custody_concord",
          "label": "“由伊芙娜正式送交联合，拿报告申请坞位。”",
          "next": "out_ch6_concord",
          "reaction": "伊芙娜起草正式报告，把这一轮实际拿到的材料按来源逐项列明，缺的原页注明待取，薇拉的战斗记录另列一页。先前发出去的材料维持原范围；新的正式送交经序列频道发出，舰钟三点四十七分。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 2
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_custody_concord",
              "value": true
            }
          ]
        },
        {
          "id": "c6_custody_scarlet",
          "label": "“由矿站先核正式副本，给他们继续追问的办法。”",
          "next": "out_ch6_scarlet",
          "reaction": "诺瓦向矿站补发正式核对目录，写明本舰手里有哪些材料、哪些正文还得找站方调取，末尾留了下一泊位。早先送达的按这份目录接着核；本舰副本留着，发射过程记入日志。",
          "effects": [
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 2
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_custody_scarlet",
              "value": true
            }
          ]
        },
        {
          "id": "c6_custody_spire",
          "label": "“诺瓦署名，正式走观测局内部举报。”",
          "next": "out_ch6_spire",
          "reaction": "诺瓦签上姓名与编号，把实际拿到的材料连同待取目录送进观察员通道。此前公开或寄给矿站的部分照旧留在外面。回执很快到了：受理，6-114，待核。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_custody_spire",
              "value": true
            }
          ]
        },
        {
          "id": "c6_custody_ship",
          "label": "“正式副本继续留船，进港再定后续送交。”",
          "next": "out_ch6_neutral",
          "reaction": "封套重新贴条，调阅卡锁进舰内保险格。已经公开或送到矿站的材料不撤回，本地存件照样保管。伊芙娜在单子上写：后续正式送交待定。第三张卡还是没上任何清单。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": -1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c6_custody_ship",
              "value": true
            }
          ]
        }
      ]
    },
    "out_ch6_concord": {
      "id": "out_ch6_concord",
      "kind": "chapterOutcome",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch6_concord",
      "continuesTo": "ch07",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch6_concord",
          "value": true
        }
      ],
      "text": "正式报告经序列频道送交，回执上写着转安全处归档。四天后，联合港 D 区九号坞，临时坞位和进港许可一起下来。诺瓦按实际拿到的材料编好附件，仍需调取的部分逐条注明，薇拉的记录单列一页。早先公开或送到矿站的内容维持原决定，没有撤回。报告底稿存入舰内，钥匙交值班。安全处收着报告，往后能照着名单逐人问。封套里的本地副本仍随船，由铎兰登记保管。",
      "next": null
    },
    "out_ch6_scarlet": {
      "id": "out_ch6_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch6_scarlet",
      "continuesTo": "ch07",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch6_scarlet",
          "value": true
        }
      ],
      "text": "矿站按核对目录开始回信。两个站决定撤回本季校准申请，第三个约在港区旧仓库核验本舰手里的材料；站方正文要是取不到，还得另行追索。电子发送带不走舰内副本，日志和封套还在船上。灰塔很快会追问来源，安全处也会记下这次接触。矿站手里有了继续追问的目录，船员得带着这笔联系过港口检查站。渡鸦号的天线阵、压条和推进环支架还等着进坞，航向只能先定联合港。",
      "next": null
    },
    "out_ch6_spire": {
      "id": "out_ch6_spire",
      "kind": "chapterOutcome",
      "chapter": "ch06",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch6_spire",
      "continuesTo": "ch07",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch6_spire",
          "value": true
        }
      ],
      "text": "内部举报受理，编号 6-114。回执附了临时通行证，要船员进港后接受问询、逐条核证。已经在外面流转的材料照旧留着，举报没有把它们收回来。观测局三天内不给结论；维斯特后续要校准，得在合规复核队列留档。诺瓦的观察员编号旁添了“证人”二字，薇拉提交的记录保持完整。渡鸦号仍朝联合港 D 区走，四天后到港，等着它的是修船和问话。",
      "next": null
    },
    "out_ch6_neutral": {
      "id": "out_ch6_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch06",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch6_neutral",
      "continuesTo": "ch07",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch6_neutral",
          "value": true
        }
      ],
      "text": "静默壁对外记的是：渡鸦号未完成台账核对离站，后续校准和进港手续仍有争议。船上留着日志、封套，还有那张没登记的备用卡。早先公开或发给矿站的材料照旧留在外面，今天暂缓的只是正式副本的后续送交。天线阵、临时压条、推进环支架还得进坞，夜枭新换的探测架外壳也要复测。渡鸦号压着推力往联合港走，入口的检查站还在，等着问话的人也还在。",
      "next": null
    }
  }
};

export default CHAPTER;
