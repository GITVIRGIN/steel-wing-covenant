// 钢翼盟约 — 第五章 · 补给线（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 5,
  "id": "ch05",
  "nodeIdPrefix": "c5_",
  "title": "第五章 · 补给线",
  "badge": "第五章",
  "status": "complete",
  "entry": "c5_01",
  "nextChapter": "ch06",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "一条正常完整路径 ≥14,000 个中文可读字符（目标 14,000–15,000；G18 修复后、G26 文案修复前实测主干为 15,410，G26 之后为 15,409，都在区间上限之上，如实记录，不因此改口径）。"
  },
  "contentActual": {
    "mainPathCjk": 15409,
    "corpusCjk": 16879,
    "nodes": 271,
    "choices": 7,
    "options": 20,
    "combinations": 1296,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch05-selfcheck.mjs：从 c5_01 按引擎语义（requires / nextIf / variants / 选项顺序 / effects）遍历，七个选择节点的选项数乘积 1,296 条组合全部枚举（不是抽样）；主干路径只统计该路径上真正显示过的文本（节点文本或命中的变体 + 被选项的文案 + 该选项的反应），语料总量统计全章文本、变体、选项文案与选项反应。G26 文案修复（把\"上一章 / 第一章\"改成世界内指代）之后按引擎口径（tests/measure-content.mjs）在同一版字节上复算：主干 15,409 / 语料 16,879；自检脚本 1,296 条组合的区间是 G18 那一版的记录，未重跑。"
  },
  "decisions": [
    "c5_choice_cargo",
    "c5_choice_route",
    "c5_choice_manifest",
    "c5_choice_aux",
    "c5_choice_meal",
    "c5_choice_shaft",
    "c5_choice_split"
  ],
  "outcomeNodeIds": [
    "out_ch5_concord",
    "out_ch5_scarlet",
    "out_ch5_spire",
    "out_ch5_neutral"
  ],
  "scenes": [
    "messhall",
    "bridge",
    "hangar",
    "orbit",
    "city",
    "battle",
    "reactor",
    "commandroom",
    "shot_c5_pallet_loading",
    "shot_c5_water_transfer",
    "shot_c5_orbital_transfer_attack",
    "shot_c5_receiver_axis_attack",
    "shot_c5_ashi_receipt",
    "shot_c5_shaft_vera",
    "shot_c5_shaft_doran",
    "shot_v9_ch05_messhall_soup",
    "shot_v9_ch05_orbit_lanes"
  ],
  "companionMilestones": {
    "ivna": [
      "在配给表的签字页上不填第三点，把「第三点未到」原样留在正式记录里（c5_cm_07、c5_cm_14）",
      "第一次承认条令也会饿死人，并要求船员改口径之前先告诉彼此"
    ],
    "doran": [
      "把货舱清单改成两套（c5_hg_06），在作战会议室被要求选一套（c5_cm_04b）",
      "提供报废程序的操作口径，并承认他自己替人推过那一次（c5_qt_12）；反应堆抢修里负责井下工具与索具"
    ],
    "nova": [
      "把矿站反馈写进正式报告，明知灰塔会把它当样本（c5_ms2_06 到 c5_ms2_10）",
      "在作战会议室当众把自己写的那两行念出来，念完不再让别人猜（c5_cm_11a）"
    ],
    "vera": [
      "第一次带队飞二号位，并在频道里问出「手册没写的部分」（c5_orb_02 到 c5_orb_20）",
      "主动问出「报废是什么意思」，并听完 AU-09 的完整回答",
      "在反应堆舱自己扣上腰环、试紧两道再下井，把「我要」说成一件具体的事（c5_rx_08）"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch5_concord": {
      "chapter": "ch05",
      "title": "章末结果 · 配给表签了字",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "渡鸦号跑完配给表，逐栏签字。货卸进矿站，签字栏里也落下了这条船的名字。",
      "consequences": [
        "联合拿到执行记录，基廷的经手权从这一条配给线往下延伸；下一段渠道不再是审问，而是发单。",
        "矿站拿到了这个冬天的燃料与药品，泵站的水保住了；收货记录留下了配给编号，船员的名字只记在舰内的交接单上。",
        "船员第一次在配给对象上真正分裂：一份执行记录被贴进餐厅留言板，谁都没把它撕下来。"
      ],
      "nextHook": "联合会把下一张单子递过来；灰塔的观测点已经把这次配给叫作「对照组二的补给条件」。",
      "continueHint": "第六章从「配给表执行完成、船带着一份正式签字的记录离开矿站」继续。",
      "continuesTo": "ch06"
    },
    "out_ch5_scarlet": {
      "chapter": "ch05",
      "title": "章末结果 · 没编号的箱子",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "货卸在港区，最后那板没进仓库，拐上一条不留字的路线，直接送进矿站井口。",
      "consequences": [
        "外环矿站拿到的不止是配给表上的数字；赤垣的影子线路多了一个能过重货的点。",
        "联合的清单上少了两箱，铎兰把这笔差额写成了「运输损耗」，笔迹比平时慢。",
        "货已送到井口，餐厅里的争论却还在继续：下一趟补给的责任该由谁承担。"
      ],
      "nextHook": "赤垣用这批货换来的是一条能走的近路；而联合的账目会开始对不上。",
      "continueHint": "第六章从「矿站吃到这批货、联合的记录里少了两箱」继续。",
      "continuesTo": "ch06"
    },
    "out_ch5_spire": {
      "chapter": "ch05",
      "title": "章末结果 · 有人旁听的反馈",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "矿站的反馈整段写进报告，送到灰塔观测点。渡鸦号从此在样本表上占了一整行，抹不掉。",
      "consequences": [
        "灰塔收到了矿站对补给线的反馈，也得知了舰内的分歧。",
        "维斯特那边的回执只有一句「已记录条件」；诺瓦把那句话誊进本子，没有删。",
        "矿站这个冬天会拿到配给，但配给表多了一个被观测的备注栏。"
      ],
      "nextHook": "校准站会给渡鸦号发邀请，条件是带上那份被旁听过的记录。",
      "continueHint": "第六章从「渡鸦号已经把矿站反馈交给灰塔、换来观测点的通道」继续。",
      "continuesTo": "ch06"
    },
    "out_ch5_neutral": {
      "chapter": "ch05",
      "title": "章末结果 · 四号泊位",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "货卸了大半，最后一板留在港区四号泊位，钥匙挂在货舱账上。三方各记了一笔，写的话全不一样。",
      "consequences": [
        "矿站立刻能用的药品与燃料往下分，争议的两箱贴着「待确认」标签留在泊位。",
        "联合、赤垣、灰塔都拿到了自己那一半满意的答复，也都不满意自己没拿到的那一半。",
        "第四条路让争议暂时搁置。船员各自保留意见，等下一次会议继续谈。"
      ],
      "nextHook": "四号泊位的钥匙会有人来对；下一章从这条「没签完的账」继续。",
      "continueHint": "第六章从「最后一板货停在四号泊位、三方各自留了一句话」继续。",
      "continuesTo": "ch06"
    }
  },
  "nodes": {
    "c5_01": {
      "id": "c5_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "舰上时钟第四次拨回港时，餐厅的灯跟着暖了一格。加热台第三格坏了半个月，铎兰拿一根铜销别住盖扣，开盖前先垫块洗得发白的抹布。蒸汽从缝里钻出来，先给整条走道打了个带盐味的招呼。",
      "next": "c5_01a"
    },
    "c5_01a": {
      "id": "c5_01a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "留言板上的便签早分了两派：左边排班领用，一个字挨一个字；右边记谁欠谁一块糖，连日期都懒得写。正中的观测图今天换了新纸，一张铅笔描的港区轮廓，底角签着‘诺瓦’，歪得理直气壮。",
      "next": "c5_01b"
    },
    "c5_01b": {
      "id": "c5_01b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "水槽边四只碗、三把叉子，锅洗过没擦干，倒扣在台沿滴着水。这轮只来四个人，第五套餐具却摆在倒数第二个位子上，铎兰多摆的。碗沿扣得端端正正，筷子头朝里，谁来晚了就自己掀。",
      "next": "c5_02"
    },
    "c5_02": {
      "id": "c5_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“从那边揭，蒸汽冲我来。”一块抹布塞进诺瓦手里，“盐抖多了半勺，认账。嫌咸拿这壶水兑，别又端着碗瞪我，眼珠子比汤圆还大。”",
      "next": "c5_02c"
    },
    "c5_02c": {
      "id": "c5_02c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "第四格上温着一盆土豆，盆沿扣着倒放的碗，碗底用粉笔写了两个字：‘留着’。旁边半块干果饼拿纸包着，纸角早让油浸透，亮得能照人。",
      "next": "c5_02d"
    },
    "c5_02d": {
      "id": "c5_02d",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“那盆写了字，手别欠。”铎兰用铜销敲了敲盆沿，铛铛两声，“零点班的。上回早班那小子饿得眼睛发绿，非说自己也算零点，被我一勺柄敲回去了。”\n半块干果饼推过来：“这个你们分，谁抢谁洗碗。”",
      "next": "c5_03"
    },
    "c5_03": {
      "id": "c5_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦拿勺背在锅沿磕了两下，当当响：“还多半勺？码头进盐按吨算，铎兰，这锅你也打算按吨走？”",
      "next": "c5_03a"
    },
    "c5_03a": {
      "id": "c5_03a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“船上的盐单领。上个月两罐，封条我核过。”薇拉盯着锅，视线从锅沿挪到汤面，“消耗记那两罐就够。锅里放了多少……尝一口就清楚。”",
      "next": "c5_03b"
    },
    "c5_03b": {
      "id": "c5_03b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦看薇拉伸勺，顺手把汤碗挪到她手边：“你来尝。我跟铎兰为这一锅咸淡吵了三天，正缺个舌头还没被腌坏的公证人。”",
      "next": "c5_04"
    },
    "c5_04": {
      "id": "c5_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“明天你来放盐，我盯着。”铎兰压上锅盖，铜销在盖沿弹了一下，叮一声，“丑话说前头，要是咸了，你陪我吃完，汤底都不许剩。”",
      "next": "c5_05"
    },
    "c5_05": {
      "id": "c5_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "留言板上钉着三张纸：上周少了洗衣粉的申诉，落款处按了半个油指印；诺瓦画的猫，临时长出一条观测臂；还有一张调座申请，写了半行又划成黑疙瘩。薇拉坐在板下长桌末端，碗里的东西没动几口。",
      "next": "c5_06"
    },
    "c5_06": {
      "id": "c5_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "凳子腿在地板上拖出一声长响。诺瓦坐到薇拉旁边：“自己盛的？铎兰给人打饭，那把勺子只认手感，不认刻度。”",
      "next": "c5_07"
    },
    "c5_07": {
      "id": "c5_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我盛的。第三档，二百克。”薇拉低头看碗，又补一句，“按刻度舀的，没冒尖。”",
      "next": "c5_07a"
    },
    "c5_07a": {
      "id": "c5_07a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“分档看当班强度。我今天不当班，第三档高了一档。”她把勺子搁下，视线落回碗里，“可我想吃这么多。”",
      "next": "c5_07b"
    },
    "c5_07b": {
      "id": "c5_07b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“多二十克，按规程得多盯二十分钟屏幕，眨眼还得先打报告。”诺瓦见她抬头，自己先笑出声，“逗你的，吃。饿成这样还跟一把勺子讲原则。”",
      "next": "c5_08"
    },
    "c5_08": {
      "id": "c5_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_messhall_soup",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“二百克，还没我这份多。”诺瓦伸勺，土豆拨过去一半，“这些也帮我清了。放凉了发硬，我一口都咽不下。”",
      "next": "c5_09",
      "presentationScene": "messhall"
    },
    "c5_09": {
      "id": "c5_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_messhall_soup",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉扫了眼诺瓦的碗，拿起叉子：“那我吃。甜食别拨过来，土豆可以。”",
      "next": "c5_10",
      "presentationScene": "messhall"
    },
    "c5_10": {
      "id": "c5_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_messhall_soup",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“这回听清了吧，人家挑过了。”铎兰在加热台那边扬声，手里勺子敲了下盆沿，“下回想拿甜的换土豆，先问一句，别自己替人做主。”",
      "next": "c5_11",
      "presentationScene": "messhall"
    },
    "c5_11": {
      "id": "c5_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "门敞着，走道那头的泵声一顿一顿传进来。四个人各占方桌一角，中间那锅汤冒着细气。留言板上那张调座申请还钉在原处，谁也没去摘。",
      "next": "c5_11a"
    },
    "c5_11a": {
      "id": "c5_11a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "加热台上剩了半指深的汤底。诺瓦把碗底的胡萝卜一块块挑出来，码到薇拉盘边。薇拉看了一眼，没推回去。铎兰靠在走道口门框上，慢条斯理擦他那把勺子，擦得比脸都亮。",
      "next": "c5_12"
    },
    "c5_12": {
      "id": "c5_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜端着餐盘进来，外套没脱，肩头还带着走道的凉气。一张折过两道的纸啪地拍到桌子中间。\n“坏消息，跟这顿饭沾边。说完就吃，别让汤等。”",
      "next": "c5_13"
    },
    "c5_13": {
      "id": "c5_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦抹平折痕，扫了两眼：“港务处让我们跑矿站配给？”她抬起眼，“行啊，又惦记上这条船的货舱了。”",
      "next": "c5_14"
    },
    "c5_14": {
      "id": "c5_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“本季配给，一百六十吨，送矿站签收。”伊芙娜按住纸角，把舰方要担的几项挨条念完，一条没跳，连附注都念了。诺瓦的勺子停在半空，铎兰擦勺子的手慢了半拍。",
      "next": "c5_15b"
    },
    "c5_15b": {
      "id": "c5_15b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“这趟送完，锚链数据才有得谈。”伊芙娜把纸页抚平，指尖在折痕上来回压，“跟谁谈、谈不谈，到时候再说。”",
      "next": "c5_15"
    },
    "c5_15": {
      "id": "c5_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“一百六十吨，罐头、面粉、压缩燃料，外加抗生素。货一样没少，收货的点倒少了。”铎兰把勺子横在锅沿，“去年五个，表上剩三个。怎么，另外两个站改喝风？”",
      "next": "c5_16"
    },
    "c5_16": {
      "id": "c5_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "锅里的汤咕一声。薇拉攥着叉子，指腹蹭到白胶布翘起的角，低头按了按，把它按平，又攥紧。",
      "next": "c5_17"
    },
    "c5_17": {
      "id": "c5_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“第三〇七从轮换表上划掉了，只补货，不补人。”伊芙娜念完附注，停半拍，“港务处的说法：停采，人已转移。”",
      "next": "c5_18"
    },
    "c5_18": {
      "id": "c5_18",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“转去哪儿？”诺瓦把纸页折回去，指甲压在折线上，“‘人已转移’，四个字就算交代？接收那头有名册吗，有签收吗？”",
      "next": "c5_19"
    },
    "c5_19": {
      "id": "c5_19",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_messhall_soup",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“先吃，凉了更难咽。”铎兰掀开锅盖，蒸汽扑了满脸，他眯着眼没躲，“坏消息都上桌了，总得给碗腾个地方吧。”",
      "next": "c5_20",
      "presentationScene": "messhall"
    },
    "c5_20": {
      "id": "c5_20",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "这顿饭的后半程没谈出结果，只剩勺子碰碗和泵声。诺瓦把单子压在碗底；伊芙娜吃干净自己那份；薇拉把二百克清得见底，汤底那片胡萝卜也没剩。散场时，铎兰从锅盖上拔下铜销，在围裙上蹭了蹭，揣进口袋。",
      "next": "c5_21"
    },
    "c5_21": {
      "id": "c5_21",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥战术台上摊着三张旧航图，纸边卷得发毛。中央屏右下角挂一行安全处小字：本批次执行未归档，责任栏待填。字很小，谁坐到主位上都正好能看见。",
      "next": "c5_22"
    },
    "c5_22": {
      "id": "c5_22",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“咱们自己跑得了的，三条。”伊芙娜点第一张图，指甲盖压在外环四点，“联合常规线，外环四点，识别码全开。全程四十一小时。”",
      "next": "c5_22a"
    },
    "c5_22a": {
      "id": "c5_22a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "她压稳图角：“沿途有护航，能补油。检查点在这儿，一站站过，整趟航迹都有底，安全处也挑不出空子。”",
      "next": "c5_22b"
    },
    "c5_22b": {
      "id": "c5_22b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“影子线，三十小时，最快。”指尖移到中间那段虚线，“这段没锚点，进出靠人喊。断了联络，搜救只能沿旧航道一寸寸摸。”",
      "next": "c5_22c"
    },
    "c5_22c": {
      "id": "c5_22c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“灰塔校准线，三十四小时。到观测点挂临时样本码。货照运，他们照集观测记录，一路有人盯着。”",
      "next": "c5_22d"
    },
    "c5_22d": {
      "id": "c5_22d",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“都能到。”你捻起图纸一角，纸边刮过指腹，“返程呢？四十一小时和三十小时这两条，各自还能剩多少油？”",
      "next": "c5_22e"
    },
    "c5_22e": {
      "id": "c5_22e",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“常规线比校准线多七小时，返程余量最厚，够你绕个弯。”诺瓦在旁边添了一列油量数字，“影子线卡得最死，余量薄得能透光。校准线也省，全程在人眼皮底下。”",
      "next": "c5_23"
    },
    "c5_23": {
      "id": "c5_23",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜把影子线图纸推近：“这条不挂识别码。谁走那段旧航道，回来得靠自己认路。通知也只在使用这条线的人里传，外头半个字都不会有。”",
      "next": "c5_24"
    },
    "c5_24": {
      "id": "c5_24",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "她又点灰塔那张：“这条先看货单，再算怎么飞。三种配重不一样，路线定了，装货顺序才排得出。”",
      "next": "c5_25"
    },
    "c5_25": {
      "id": "c5_25",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“再就是搭船队的便车。”笔一搁，笔帽在桌面滚了半圈，“排第七，最快九天。省我们一条船，让矿站等着。”",
      "next": "c5_26"
    },
    "c5_26": {
      "id": "c5_26",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“等不起。再拖九天，三〇七停工满两周。”伊芙娜合上回执，“港务给锚链数据的窗口七十二小时。一到期，第二步连谈的资格都没了。”",
      "next": "c5_27"
    },
    "c5_27": {
      "id": "c5_27",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“七十二小时，一百六十吨，五个站。”你把航图叠齐，在桌面磕了磕，“清单按几个站的配额算的？”",
      "next": "c5_28"
    },
    "c5_28": {
      "id": "c5_28",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“三个。三〇七、三〇九、三一四。”诺瓦翻到第二页，笔帽点了点下面两行，“另两个没进本季表，理由四个字：‘采掘调整’。”\n笔帽又敲一下：“井说停就停，饭也跟着停。”",
      "next": "c5_28a"
    },
    "c5_28a": {
      "id": "c5_28a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“舰上自己的储备呢？跟这批分开算？”你翻过一页，“总不好多搁半勺盐，也记到矿站账上。”",
      "next": "c5_28b"
    },
    "c5_28b": {
      "id": "c5_28b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“分开。舰上备九十天的量，不动这一百六十吨。”伊芙娜看你一眼，“可我们若私下给矿站加货，查出来扣的是舰上储备。这话先说在前头。”",
      "next": "c5_28c"
    },
    "c5_28c": {
      "id": "c5_28c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“吨数对得上，漏的是另外两处开伙的人。”诺瓦的笔停在第二页，“五个站要过冬，表上只给三个留了位置。纸面平得很。”",
      "next": "c5_28d"
    },
    "c5_28d": {
      "id": "c5_28d",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "中央屏右下角那行小字还挂着：执行未归档，责任栏待填。航图上被掐掉的两道，正卡老航道出口，也是影子线唯一能卸重货的地方。三个站的名额，五张要吃饭的嘴。",
      "next": "c5_29"
    },
    "c5_29": {
      "id": "c5_29",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦把卸货顺序标到航图旁。铎兰的指甲在两处重货点边划了一道，铜色前臂压住卷起的纸角，低头翻装载表。靠里的货板得先排，不然到了井口，前面的全得搬开重来。",
      "next": "c5_30"
    },
    "c5_30": {
      "id": "c5_30",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜扣好安全带，扣舌咔一声：“有顾虑现在提。别等货装完了才想起来拍大腿。”",
      "next": "c5_choice_cargo"
    },
    "c5_choice_cargo": {
      "id": "c5_choice_cargo",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "配给表摊在桌上，执行人一栏空着。三个站在册，另外两个站的名字被人拿笔划掉了。照表走，还是从自家账上割一刀，笔在你手里。",
      "choices": [
        {
          "id": "c5_cargo_strict",
          "label": "照表执行：三个站在册，一百六十吨原样不动。",
          "next": "c5_31",
          "reaction": "你在执行人一栏签下呼号，笔尖压得很重。诺瓦收表，伊芙娜点了一下头。铎兰盯着舱单没吭声，把笔别回耳后，转身去清点绑货索具。",
          "effects": [
            {
              "type": "flag",
              "key": "cargo_strict",
              "value": true
            },
            {
              "type": "flag",
              "key": "supply_choice_recorded",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_cargo_extra",
          "label": "从渡鸦号储备里挪两箱药，记内部损耗。",
          "next": "c5_31",
          "reaction": "你把加药的事写在备注栏外，字压得很小。铎兰凑近看清，咧嘴应了一声：“我去搬。”转身就往货舱走，围裙都没解。",
          "effects": [
            {
              "type": "flag",
              "key": "cargo_extra",
              "value": true
            },
            {
              "type": "flag",
              "key": "supply_choice_recorded",
              "value": true
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_cargo_recount",
          "label": "先不签。要港务处当着矿站代表的面，把五个点重新点一遍。",
          "next": "c5_31",
          "reaction": "你把执行人栏推回去，笔搁在表上。伊芙娜看了你三秒，把这条写进当日船务记录，理由栏照抄你的原话，一字没改。",
          "effects": [
            {
              "type": "flag",
              "key": "cargo_recount",
              "value": true
            },
            {
              "type": "flag",
              "key": "supply_choice_recorded",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            }
          ]
        }
      ]
    },
    "c5_31": {
      "id": "c5_31",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "执行记录在舰桥落了档。三张航图的坐标被诺瓦抄进自己的终端，键盘底下垫着张折过多次的旧纸条。纸条上是她从港务处墙报上抄来的五站点位，比配给表多两个，边角还沾着墙报的蓝墨。",
      "next": "c5_32"
    },
    "c5_32": {
      "id": "c5_32",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "薇拉站在二号席旁，耳麦比平时戴得高些，压着一绺黑发。机库状态页上，夜枭右腿外侧拆接收机的位子空着，受损壳盖还留着检修记号。\n“三条路线，我都算过。”"
        },
        {
          "requires": [
            "vera_word_refused"
          ],
          "text": "薇拉站在二号席旁，没坐。耳麦线在指头上绕了半圈，勒出一点白痕，又松开。\n“三条路线，我算过了。”"
        }
      ],
      "text": "薇拉站在二号席旁，没坐，耳麦已经扣好，线压在领口里。\n“三条路线我算过了。”",
      "next": "c5_33"
    },
    "c5_33": {
      "id": "c5_33",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“常规线最省燃料，影子线最快，校准线最清楚。三条都得有人离船，落地交接。”她看向自己的终端，“我的夜枭可以拆掉挂架腾一个货位，代价是全程只靠主传感器飞，瞎一只眼飞来回。”",
      "next": "c5_34"
    },
    "c5_34": {
      "id": "c5_34",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“挂架保留，这趟要侦测。”伊芙娜点了点地面交接区，“你带队。货位从别处挤，别打夜枭的主意。”",
      "next": "c5_35"
    },
    "c5_35": {
      "id": "c5_35",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把耳麦线压回领口，抬了抬手：“带队具体做什么？给我张任务卡。到了地面找谁，先说这个。”",
      "next": "c5_36"
    },
    "c5_36": {
      "id": "c5_36",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“四个人这么分。”伊芙娜拉出任务窗，四行名字挨个亮起，“你管编队和无线电，我签字，铎兰看货，诺瓦记。清单跟实物对不上，你先叫停，再报我们，别自己扛。”",
      "next": "c5_37"
    },
    "c5_37": {
      "id": "c5_37",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉把这句话敲进终端，回车，抬头，视线落回航图。指头在夜枭的图标上停了一停，才挪开。",
      "next": "c5_38a"
    },
    "c5_38a": {
      "id": "c5_38a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "通信台在放安全处的旧录音，上次航段审核留下的。扬声器里说得慢条斯理：执行栏留一个能追到人的呼号；怎么飞，归船上定。末尾合成音报时：下午三点十一分。",
      "next": "c5_38"
    },
    "c5_38": {
      "id": "c5_38",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "录音里的基廷声音平稳，连客套都像量过：“执行栏里留一个能追查的呼号。我只要这一件。怎么飞，船上说了算。”",
      "next": "c5_choice_route"
    },
    "c5_choice_route": {
      "id": "c5_choice_route",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "台上三条线亮着。导航席的手悬在第一段航向输入框上，港务处的窗口开始倒数，一秒一跳。",
      "choices": [
        {
          "id": "c5_route_registry",
          "label": "走联合配给表上的常规线，全程开着识别码。",
          "next": "c5_39",
          "reaction": "你报出第一段航向。诺瓦打开识别码，应答灯由红转绿；伊芙娜在日志上写下‘按表执行’。铎兰去过道清点绑货索具，一句多余话没有。",
          "effects": [
            {
              "type": "flag",
              "key": "route_registry",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_route_shadow",
          "label": "走赤垣的影子线，不挂识别码。",
          "next": "c5_39",
          "reaction": "你把识别码一栏留空，光标停在那里闪。诺瓦把终端合上一半：“接下来四小时甩开外部跟踪。出了事，只有舰上的人能处理。”铎兰在货舱门上敲了两下，算是应了。",
          "effects": [
            {
              "type": "flag",
              "key": "route_shadow",
              "value": true
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_route_calibration",
          "label": "让灰塔观测点替我们标一条校准线。",
          "next": "c5_39",
          "reaction": "灰塔的握手请求在屏上闪了两下，接通。诺瓦把传输级别压到最低，备注写一行：‘观测对象知情。’她转屏给你看，你没让她删。",
          "effects": [
            {
              "type": "flag",
              "key": "route_calibration",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            }
          ]
        }
      ]
    },
    "c5_39": {
      "id": "c5_39",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "“第三小队，配给执行序列，出航准备。货舱封舱检查十五分钟后开始，主机试车两分钟。重复：舱门作业区内禁止站人。安全提示：听到蜂鸣，立即退到黄线外。”",
      "next": "c5_40"
    },
    "c5_40": {
      "id": "c5_40",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“四十分钟后机库点名。”伊芙娜解开安全带，扣舌弹回卡座，“诺瓦，五张站点图印两份。一份带下去，一份留舰桥。”",
      "next": "c5_41"
    },
    "c5_41": {
      "id": "c5_41",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“一份跟人走，一份看船。”诺瓦抽出打印纸抖了抖，纸角还热，“留的我先压手边。谁要借，先来跟我报。”",
      "next": "c5_hg_01"
    },
    "c5_hg_01": {
      "id": "c5_hg_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号机库冷白灯全开，地板上的黄线像新划的。货板从升降台一板板推出来，灰鸢的牵引钩挂上平板车。夜枭停在三号位外，两片侦测翼折在背上，占位比昨天大一圈，地勤推车都得绕着走。",
      "next": "c5_hg_02",
      "presentationScene": "hangar"
    },
    "c5_hg_02": {
      "id": "c5_hg_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“一百六十七板。”铎兰把货单翻给你，纸边拍在平板车扶手上，“两列数：登记一百六十吨，分装一百六十板。眼前多出七板，没编号，封条上只刷了矿站那种旧红漆。这七板另记，重量回头核，板数别抄进吨数那格。”",
      "next": "c5_hg_03",
      "presentationScene": "hangar"
    },
    "c5_hg_03": {
      "id": "c5_hg_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“七板先别动配给正册。”伊芙娜走到货边，靴尖踢了踢托盘角，“船上每一件都得在账上有出处。货是谁签的字，责任人是谁，要对得上。”",
      "next": "c5_hg_04",
      "presentationScene": "hangar"
    },
    "c5_hg_04": {
      "id": "c5_hg_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰咬着笔没应，嘴角绷着。货单摊在平板车上，他从围裙口袋摸出一截短铅笔，在第一页边框外划一道竖线；翻到第二页，同一个位置，又划一道。",
      "next": "c5_hg_04a",
      "presentationScene": "hangar"
    },
    "c5_hg_04a": {
      "id": "c5_hg_04a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "货板上两种封条：一种盖港务处蓝印，一种光秃秃，只刷了道红漆。乘务口的记录员来回走了两趟，每回经过那七板都低头瞄一眼编号，鞋跟都放轻了。",
      "next": "c5_hg_04b",
      "presentationScene": "hangar"
    },
    "c5_hg_04b": {
      "id": "c5_hg_04b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉蹲在边上一板货前，指尖碰了碰封条，指甲沿着缝走了半寸：“从里往外压的，一掀就开。药和燃料又码在一起，港区查验先翻这板。”",
      "next": "c5_hg_04c",
      "presentationScene": "hangar"
    },
    "c5_hg_04c": {
      "id": "c5_hg_04c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_pallet_loading",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这也叫你瞧出来了。”铎兰把短铅笔夹到耳后，在围裙上蹭了蹭手，“单独标，最后装。查货的从头翻到尾，翻到它，兴许累得懒得开。人一累，封条就比良心好使。”",
      "next": "c5_hg_05",
      "presentationScene": "hangar"
    },
    "c5_hg_05": {
      "id": "c5_hg_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉抱着封箱带绕到货板另一头，胶带圈磕在小腿上：“为什么画两页？这页在格线里，那页写到了格子外。”",
      "next": "c5_hg_06"
    },
    "c5_hg_06": {
      "id": "c5_hg_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“给两边看的。”铎兰把纸翻面，指尖在纸背上弹了一下，“港务处那张，一百六十板，板板有号。矿站这张，一百六十七板。多出的七板是药和压缩燃料，我手里另有一笔账，跑不了。”",
      "next": "c5_hg_07"
    },
    "c5_hg_07": {
      "id": "c5_hg_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“查出这七板，找谁？”薇拉指着第一页签字栏，指尖压在纸上，“这里要我签收。我签了，就是我。”",
      "next": "c5_hg_08"
    },
    "c5_hg_08": {
      "id": "c5_hg_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“那格空给我。”铎兰把短铅笔搁上她怀里的封箱带，“你清点，我签。这两张单子过了我十四年手，要查，先查我。查到我这儿，你这格就干净。”",
      "next": "c5_hg_09"
    },
    "c5_hg_09": {
      "id": "c5_hg_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉低头看那支铅笔，笔杆上还留着浅浅的牙印。封箱带换到左手，右手把笔接过来，捏在指节间，没往口袋里收。",
      "next": "c5_hg_10"
    },
    "c5_hg_10": {
      "id": "c5_hg_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜看见了，没走过去，只把手套口拉紧一格：“封舱照眼前的货点。谁点，谁报数。别替别人答。”",
      "next": "c5_hg_11"
    },
    "c5_hg_11": {
      "id": "c5_hg_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“铎兰，先等等。”你走到平板车旁，手按在货单边沿，“关舱前，两张单子得定下来。哪张交谁，谁签字，当面说清，别留到井口再扯皮。”",
      "next": "c5_choice_manifest"
    },
    "c5_choice_manifest": {
      "id": "c5_choice_manifest",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "两页货单铺在平板车上，七板没编号的旧货记在纸边，铅笔画的道子又黑又直。铎兰等你开口，薇拉还捏着那支铅笔，指节没松。",
      "choices": [
        {
          "id": "c5_manifest_one",
          "label": "只做一套清单，按实货报数，多出的七板也列进去。",
          "next": "c5_hg_12",
          "reaction": "“行，七板也列明。”铎兰重抄清单，总板数写一百六十七，重量照核重另填，“字我签。真要扣货，我站单子边上跟他们讲，谁想动货先从我这把老骨头踩过去。”",
          "effects": [
            {
              "type": "flag",
              "key": "manifest_single",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_manifest_two",
          "label": "两套清单照带，第二套上也签你的名字。",
          "next": "c5_hg_12",
          "reaction": "你在第二页角上写下呼号，笔尖顿了一下。铎兰看了好一会儿，把纸折进围裙：“那你就得跟我一块站卸货口。”话很平，说完推走了平板车。",
          "effects": [
            {
              "type": "flag",
              "key": "manifest_two",
              "value": true
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_manifest_site",
          "label": "两套都带，第二套交给矿站的人，由他们决定怎么用。",
          "next": "c5_hg_12",
          "reaction": "“交给他们。”铎兰念叨一遍，笑了一声，“那边的规矩我懂：签了字的单子锁抽屉，没签字的贴井口墙上。成，就这么办，回去路上我还能省点唾沫。”",
          "effects": [
            {
              "type": "flag",
              "key": "manifest_site",
              "value": true
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            }
          ]
        }
      ]
    },
    "c5_hg_12": {
      "id": "c5_hg_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "装到第三十二板，吊索卡了一下，钢丝绳绷得吱吱响。铎兰爬上货堆，敲了两下滑轮组，货板落回平车，震出的灰洒了夜枭左脚一层。薇拉用袖口抹掉，顺手按平踏板上翘起的胶带。",
      "next": "c5_hg_13"
    },
    "c5_hg_13": {
      "id": "c5_hg_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“四十分钟关舱。”铎兰从吊车滑下来，扳手插回腰间，铁碰铁响了一声，“灰鸢右液压管刚换，别拖着平车磨齿。夜枭副油箱加满了，回程的量也算进去，别到了半路又喊娘。”",
      "next": "c5_hg_13a"
    },
    "c5_hg_13a": {
      "id": "c5_hg_13a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "牵引钩上还挂着平板车。灰鸢左肩那块色差明显的替换件沾了一层货舱灰。铎兰用袖子擦掉一半，另一半留到明天，袖口倒先黑了一圈。",
      "next": "c5_hg_13b"
    },
    "c5_hg_13b": {
      "id": "c5_hg_13b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“夜枭两片侦测翼都查过了。”铎兰扣上工具箱，锁扣咔哒一声，“上回卡那一下，差点连我心口一块卡死。这趟铰链、支架没毛病，飞回来再让我过一遍，别嫌我啰嗦。”",
      "next": "c5_hg_13c"
    },
    "c5_hg_13c": {
      "id": "c5_hg_13c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉在夜枭左脚边解开牵引链，仰头扫了一遍，从翼根看到脚趾：“双翼、左手、右探测臂，两条腿，固定件齐。上次卡过的位置，我会盯着。”",
      "next": "c5_hg_14"
    },
    "c5_hg_14": {
      "id": "c5_hg_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“副油箱满载，按这次工况能跑三点七小时。”薇拉停了记录，眉头压了一下，“航段四小时出头。主副油量我一起核，回程储备单列。两分钟。”",
      "next": "c5_hg_15"
    },
    "c5_hg_15": {
      "id": "c5_hg_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“给你三分钟。”铎兰拿扳手敲了敲掌心，一下比一下轻，“算不齐喊我。先看总量，再找最吃油的那段，别老盯一只箱子，盯久了它也变不出油来。”",
      "next": "c5_orb_01"
    },
    "c5_orb_01": {
      "id": "c5_orb_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号从港区上空的临时锚位脱开，船壳轻轻一沉。晨昏线正爬过沧澜的云带，船壳边缘切进光里，下面铺着行星的蓝色弧线。远处几枚锚点浮标排成一道冷灯，间隔均匀，没一盏闪。",
      "next": "c5_orb_02"
    },
    "c5_orb_02": {
      "id": "c5_orb_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "二频道先沙沙响了两声，薇拉的声音随后切进来：“第三小队，编队通话检查。”字间停顿比平时长，“二号位到位。灰鸢在左前，距离二百四十米，速度差零点四。”",
      "next": "c5_orb_03"
    },
    "c5_orb_03": {
      "id": "c5_orb_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“二号位，听得清。”你把灰鸢推出编队线半格，操纵杆在掌心顶了一下，“留我右边，离货舱远点。先照手册飞，我动，你跟，别自己抢。”",
      "next": "c5_orb_04"
    },
    "c5_orb_04": {
      "id": "c5_orb_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“明白。”频道里沙沙响了两秒，她又开口，“长机。手册里没写这一条。我要是觉得你的判断有问题，什么时候说？”",
      "next": "c5_orb_04a"
    },
    "c5_orb_04a": {
      "id": "c5_orb_04a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "过了第一段航点，编队进了一段没锚点的空白航道。货舱压在船腹里，渡鸦号加速比平日慢一格。灰鸢和夜枭的间距被拉开到三百米，仪表上的数字跳得很稳。",
      "next": "c5_orb_04b"
    },
    "c5_orb_04b": {
      "id": "c5_orb_04b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“间距三百二十米。”薇拉报点稳了些，“还在你的线上，没偏。按手册该收近，现在收？”",
      "next": "c5_orb_04c"
    },
    "c5_orb_04c": {
      "id": "c5_orb_04c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“不收。”你看着渡鸦号重载压平航向，“一百六十七板压着肚子，过点得留余量。按实际飞，我盯着。”",
      "next": "c5_orb_05"
    },
    "c5_orb_05": {
      "id": "c5_orb_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“要动手，先报我。”你把新导航点压进链路，“听完我还坚持，你就照令飞。出了事，我担。”",
      "next": "c5_orb_06"
    },
    "c5_orb_06": {
      "id": "c5_orb_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "夜枭在右后方挪了半格，航灯偏开，稳稳落进你报的编队线。频道里只剩底噪，静了两秒。",
      "next": "c5_orb_07"
    },
    "c5_orb_07": {
      "id": "c5_orb_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“二号位到位。”她重报间距，停半拍，“下回我直接叫你。”",
      "next": "c5_orb_08"
    },
    "c5_orb_08": {
      "id": "c5_orb_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“编队稳住。”伊芙娜切入主频道，“封舱正常。照选定航线飞。进下一段前，全员保持联络，别省应答。”",
      "next": "c5_orb_09"
    },
    "c5_orb_09": {
      "id": "c5_orb_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“港务处又来确认。”诺瓦敲了敲屏幕，“呼号记下了，还要我们保证全程按配给表飞。一小时里回。合着他们觉得燃料能靠嘴省出来。”",
      "next": "c5_orb_10"
    },
    "c5_orb_10": {
      "id": "c5_orb_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_orbit_lanes",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“走哪条，回哪条。”你手指按住航图上的折线，“备注照实写，别替谁的账本润色。”",
      "next": "c5_orb_11",
      "presentationScene": "orbit"
    },
    "c5_orb_11": {
      "id": "c5_orb_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_orbit_lanes",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“好。”诺瓦敲完，又添一行，“货量以实际点收为准。”她拍拍终端，“矿站也看得见，省得他们抱着表上的数字等一船空气。”",
      "next": "c5_orb_12",
      "presentationScene": "orbit"
    },
    "c5_orb_12": {
      "id": "c5_orb_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_v9_ch05_orbit_lanes",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "沧澜在编队下方慢慢转过去，苍白卫星挂在远侧。第一段航程里，频道只剩速度报点和推进器底噪。一百六十七板压在船腹，渡鸦号加速慢了一格，船身沉了半度。",
      "next": "c5_orb_13",
      "presentationScene": "orbit"
    },
    "c5_orb_13": {
      "id": "c5_orb_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "进第二段前，渡鸦号航向偏了两度，让开一只在暗处翻滚的无标识集装箱。箱体漆皮掉光，探照灯扫过去，像口没主的铁棺材。诺瓦给它录了个临时编号，备注：无人认领。",
      "next": "c5_orb_14"
    },
    "c5_orb_14": {
      "id": "c5_orb_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“箱子位置报上去了。谁查航迹，都能看出来我们绕了它。”她偏头听了听走廊的响动，“船上谁离加热台近？水开了，壶盖在跳。”",
      "next": "c5_orb_15"
    },
    "c5_orb_15": {
      "id": "c5_orb_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“听见了。”薇拉应了一声，眼睛还盯着编队数据，“我还在机外，回去再喝。铎兰，你那边近不近？间距二百五十米，航向保持。”",
      "next": "c5_orb_16"
    },
    "c5_orb_16": {
      "id": "c5_orb_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“提下来了，你盯路。”铎兰在餐厅那头把壶墩稳，“回来端壶，把手朝里。上回有人端开水过弯，烫得直甩手，还怪船拐得急。船要是会开口，早骂回去了。”",
      "next": "c5_orb_17"
    },
    "c5_orb_17": {
      "id": "c5_orb_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“好，回舰再说。”薇拉守在二号位。夜枭的航灯与灰鸢隔开固定距离，“二百五十米，速度差零点二。稳的。”",
      "next": "c5_orb_18"
    },
    "c5_orb_18": {
      "id": "c5_orb_18",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "几秒后，二频道又响起薇拉的声音，比刚才低：“长机。你头一回烧水，谁教的？”",
      "next": "c5_orb_19"
    },
    "c5_orb_19": {
      "id": "c5_orb_19",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“没人教。烫过一回，手就记住了。”你看着编队线，“你不用挨那一下。船一转弯，先搁稳壶。回来我指给你看。”",
      "next": "c5_orb_20"
    },
    "c5_orb_20": {
      "id": "c5_orb_20",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“好，回去叫我。”薇拉停了停，“我记下来了。你也别老顾着拆机上的东西，手拆坏了可没备件。”",
      "next": "c5_orb_21"
    },
    "c5_orb_21": {
      "id": "c5_orb_21",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "地面段开始。夜枭挂上一节平板货斗退出编队，跟着引导信号扎向港区东侧；灰鸢压在后头。伊芙娜、铎兰、诺瓦坐在随货位上一同下降。渡鸦号留在轨道：一百六十七板全下去点交，末尾二十七板再随货斗回轨，照计划交给矿站驳船。",
      "next": "c5_ct_01"
    },
    "c5_ct_01": {
      "id": "c5_ct_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "交接点定在东侧水路转运站。两层矮楼，楼下跑装卸轨，楼上留给过路船办交接。入夜前落过一场小雨，街灯和店灯一起亮起来，积水里全是管线、招牌和拖车灯。",
      "next": "c5_ct_02"
    },
    "c5_ct_02": {
      "id": "c5_ct_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "卸货口停着两辆旧牵引车，一辆挡板补过焊，漆色深浅不齐。矿站来了三个人，领头的男人手里提一只铁盒，指节粗得像拧过多年管件。",
      "next": "c5_ct_03"
    },
    "c5_ct_03": {
      "id": "c5_ct_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“渡鸦号，交配给货。”伊芙娜把文件夹拍在桌沿，声音不高，“一百六十七板，照实点收。先认签收人，再对章。少一个章，少一板，都不算交完。”",
      "next": "c5_ct_04"
    },
    "c5_ct_04": {
      "id": "c5_ct_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_water_transfer",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "领头的没碰文件夹。铁盒往桌角一搁，旋盖拧开，里面半盒浑水，底下沉着层白粉渣。装卸轨的灯从窗缝切进来，照得那层渣发亮。",
      "next": "c5_ct_05",
      "presentationScene": "city"
    },
    "c5_ct_05": {
      "id": "c5_ct_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_water_transfer",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "“三〇七的泵上礼拜就往外吐渣。”男人把铁盒推过桌面，浑水晃出一圈白沫，“滤网两天一换，换得比我们的口粮还勤。你们表上写停采，人转走了。井底还压着二十六个，往哪儿搬？”",
      "next": "c5_ct_05a",
      "presentationScene": "city"
    },
    "c5_ct_05a": {
      "id": "c5_ct_05a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_water_transfer",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他从工装内袋抽出一张纸，折痕深得快要断开，纸边起了毛。手写名单，二十几行，每行末尾记着日期，最后几行是上周的。墨水被汗水洇花，名字还认得清。",
      "next": "c5_ct_05b",
      "presentationScene": "city"
    },
    "c5_ct_05b": {
      "id": "c5_ct_05b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_water_transfer",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜接过名单，指尖在几个日期上停住，又从头看了一遍。“这名单上，我认得两个。”纸折好，压在文件夹旁边。",
      "next": "c5_ct_05c",
      "presentationScene": "city"
    },
    "c5_ct_05c": {
      "id": "c5_ct_05c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_water_transfer",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "“水一发臭，夜班谁也别想合眼。”男人盯着那张名单，“为排风，两个班上个月吵了两架，我硬把班次岔开才压住。下周泵再停，连顶班的人都凑不齐。”",
      "next": "c5_ct_06",
      "presentationScene": "city"
    },
    "c5_ct_06": {
      "id": "c5_ct_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_water_transfer",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“二十六个人，加泵的事，一并记。”伊芙娜把名单转向诺瓦，“水样留一份，封条写今天。”",
      "next": "c5_ct_07",
      "presentationScene": "city"
    },
    "c5_ct_07": {
      "id": "c5_ct_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "楼上有人吼着让牵引车让路，声音隔着地板砸下来。铎兰已经下楼开货舱；诺瓦在窗边小桌支起记录终端；薇拉立在门口，把三个矿站工装胸前的编号挨个看了一遍，报进终端。",
      "next": "c5_ct_08"
    },
    "c5_ct_08": {
      "id": "c5_ct_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "终端屏幕转向桌面。“在册站号：三〇七、三〇九、三一四。今天到场三人，替哪几个站签收？另外两个没进表的站，也报清楚。”",
      "next": "c5_ct_09"
    },
    "c5_ct_09": {
      "id": "c5_ct_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "男人瞥了薇拉一眼。“我们三个替三〇九和三一四签。三〇七抽不出人，泵房离不得。”他点着名单，“没进表的那两个站，等你们补记。今天别算已经领过。”",
      "next": "c5_ct_10"
    },
    "c5_ct_10": {
      "id": "c5_ct_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "卸货从楼下开起来。牵引车一趟两板，铎兰逐板解索具，薇拉守在梯口报板号。报到第八十七板，楼下传来一声闷响，像谁拿铁锤敲了下船壳。",
      "next": "c5_ct_11"
    },
    "c5_ct_11": {
      "id": "c5_ct_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“先停。”铎兰压着嗓子从卸货口喊上来，“东边第二列轨道，那两盏灯不该朝这边。诺瓦，看对面楼顶。”",
      "next": "c5_ct_12"
    },
    "c5_ct_12": {
      "id": "c5_ct_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“看见了。”诺瓦盯着终端，两根辫子垂到键盘上，“四点方向，两只观测器，一具瞄准镜。火控观测的路数。信号跟霜环那趟同源，外壳挂的是灰塔商船序列。”",
      "next": "c5_ct_13"
    },
    "c5_ct_13": {
      "id": "c5_ct_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“盯着他们。”伊芙娜把文件夹按回桌面，“他们在看分货，还没动手。楼下照常卸，速度不变。谁都别抬头找，当自己瞎。”",
      "next": "c5_ct_14"
    },
    "c5_ct_14": {
      "id": "c5_ct_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "卸货照旧。薇拉报过第一百三十板，又一路点到一百四十。中间一板封条被雨水泡软，她撕下湿封条，用封箱带重新压牢，把湿条折好塞进兜里，留着交回核对。",
      "next": "c5_ct_15"
    },
    "c5_ct_15": {
      "id": "c5_ct_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“还剩二十七板。”你把货单翻到末页，指头点在备注栏，“三〇七修泵要滤网和密封件。末尾这批可以先给你们，怎么分，你们自己商量。”",
      "next": "c5_ct_16"
    },
    "c5_ct_16": {
      "id": "c5_ct_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "领头的翻开文件夹，指头压住最后一页，停住没翻。抬眼看向伊芙娜。窗外牵引车倒了半格离合，引擎声跟着沉下去。",
      "next": "c5_ct_17"
    },
    "c5_ct_17": {
      "id": "c5_ct_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“原表要三个站签。”伊芙娜把笔搁在文件夹上，“三〇九、三一四照实写。三〇七这一栏填‘第三点未到’。缺的口子，我签注，责任写我名字。”",
      "next": "c5_ct_18"
    },
    "c5_ct_18": {
      "id": "c5_ct_18",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "笔在桌面躺了半晌。领头的拿起它，在第二行写下站号，又把笔推给旁边的人。签完，他合上铁盒，推回桌子中间。这回盒底朝着伊芙娜。",
      "next": "c5_ct_19"
    },
    "c5_ct_19": {
      "id": "c5_ct_19",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“水样分一半带走。”伊芙娜把铁盒递给诺瓦，“这回窗口只批运货。下趟谈撤人，我把这盒水原样搁到他们桌上，盖子拧开。”",
      "next": "c5_ct_20"
    },
    "c5_ct_20": {
      "id": "c5_ct_20",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“编号 W-26。”铁盒收进手提箱，诺瓦在单子边角添了一笔，“二十六人的名单跟它放一起。谁翻到水样，就得看见人名。”",
      "next": "c5_ct_20a"
    },
    "c5_ct_20a": {
      "id": "c5_ct_20a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "矿站的人从牵引车驾驶室拖下一只麻袋，烤土豆滚出半个，还有几块压实的干果饼。男人把袋口扎紧，搁在门口：“路上吃。这个我做得主，不等人批条。”",
      "next": "c5_ct_20b"
    },
    "c5_ct_20b": {
      "id": "c5_ct_20b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“现在不吃。”薇拉把麻袋挪到墙边，手在袋口拍了两下，“回程要飞，过载容易反胃。土豆留给三〇七，那边用得上。”",
      "next": "c5_ct_20c"
    },
    "c5_ct_20c": {
      "id": "c5_ct_20c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“先拎回船，丫头。”铎兰单手提起麻袋，铜色左前臂在灯下绷了一道亮边，“下了座舱再尝。真咽不下，剩下的归我。”",
      "next": "c5_ct_20d"
    },
    "c5_ct_20d": {
      "id": "c5_ct_20d",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“收好，回船再分。”你示意铎兰把麻袋塞进货舱上层，“这边一百四十板，先把号对完。少一板，今晚谁也别想睡整觉。”",
      "next": "c5_bt_01"
    },
    "c5_bt_01": {
      "id": "c5_bt_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_orbital_transfer_attack",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "地面交接办完，末尾二十七板装回货斗，随两台机体升回轨道。矿站驳船泊在渡鸦号外侧，索具车一板一板往过吊。灰鸢守左翼，夜枭守右翼，航行灯在轨道上拉成一条线。吊到第九板，东侧浮标后切出三道尾迹。三具无人机，无识别码，航向直压驳船系货架。",
      "next": "c5_bt_02",
      "presentationScene": "battle"
    },
    "c5_bt_02": {
      "id": "c5_bt_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_orbital_transfer_attack",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“转运段防空警报。两机上前。”伊芙娜的声音切进舰内频道，“灰鸢带夜枭，把来机挤出转运轴。护住驳船，火力别往货架上引。”",
      "next": "c5_bt_03",
      "presentationScene": "battle"
    },
    "c5_bt_03": {
      "id": "c5_bt_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_orbital_transfer_attack",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“二号位在。”薇拉收拢探测翼，右侧探测臂转向外侧，“主传感器扫数据链。两具咬在同一个频率上。”",
      "next": "c5_bt_04",
      "presentationScene": "battle"
    },
    "c5_bt_04": {
      "id": "c5_bt_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_orbital_transfer_attack",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“你盯频率，我贴第一具。”你推杆把灰鸢甩出去，“守我右后，第三具兜过来就喊。”",
      "next": "c5_bt_05",
      "presentationScene": "battle"
    },
    "c5_bt_05": {
      "id": "c5_bt_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢从驳船底下翻起，左肩替换件擦着吊索，刮出半尺白痕。八百米外，第一具无人机短横滚半圈，机头咬死系货架上那九板货。",
      "next": "c5_bt_06"
    },
    "c5_bt_06": {
      "id": "c5_bt_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "nova",
      "text": "“港务护航不接。”诺瓦报得飞快，“防区只到云底。索具车停了，第九板锁死，剩下十八板还挂在吊索上。”",
      "next": "c5_bt_07"
    },
    "c5_bt_07": {
      "id": "c5_bt_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“我们来。”伊芙娜报出驳船外侧坐标，“灰鸢，压到浮标圈外。那边空着，没船，放开打。”",
      "next": "c5_bt_08"
    },
    "c5_bt_08": {
      "id": "c5_bt_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第一具扑向系货架。灰鸢从侧面切入，一肩把它撞翻半圈，甩上锚点浮标支架，爆成两团火。第二具同时拉开距离。第三具从屏幕上没了影。",
      "next": "c5_bt_09"
    },
    "c5_bt_09": {
      "id": "c5_bt_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“第三具甩开货架，往渡鸦号接收轴去了。”薇拉语速陡然提起来，“申请离队跟踪，四分钟。”",
      "next": "c5_bt_10"
    },
    "c5_bt_10": {
      "id": "c5_bt_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“留在队里。”你把第二具的方位报给伊芙娜，“先清眼前这具。第三具锁着频率，盯住，交给舰桥。”",
      "next": "c5_bt_11"
    },
    "c5_bt_11": {
      "id": "c5_bt_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_receiver_axis_attack",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“收到，保持队位。”夜枭向左收半格，右侧探测臂竖起，“频率没丢。它贴上货舱外板了，要上接收架！”",
      "next": "c5_bt_12",
      "presentationScene": "battle"
    },
    "c5_bt_12": {
      "id": "c5_bt_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_receiver_axis_attack",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“看到了。”伊芙娜切到舰内频道，“主机降最低档，货舱门收半。引到我舰射界里，离了驳船再打。”",
      "next": "c5_bt_13",
      "presentationScene": "battle"
    },
    "c5_bt_13": {
      "id": "c5_bt_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二具被灰鸢逼出浮标圈，动力一断，砸进空转运架。驳船左侧亮起两团白光。索具车停在第九板，最后十八板仍锁在吊索上，封条一根没松。",
      "next": "c5_bt_15"
    },
    "c5_bt_15": {
      "id": "c5_bt_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "第三具在接收轴外自毁。电压沿主回路倒灌，泵组警告一格接一格跳红。你压住灰鸢：“夜枭，回库。吊索上的货别碰。地面点交的号，核到哪儿了？”",
      "next": "c5_bt_16"
    },
    "c5_bt_16": {
      "id": "c5_bt_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“地面点交，一百四十板。”薇拉补完记录，切回战报，“两具残骸都没标识，涂层跟霜环那艘无人母舰一个路数。货一出舱它们就扑，早蹲在转运线上。”",
      "next": "c5_bt_17a"
    },
    "c5_bt_17": {
      "id": "c5_bt_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "夜枭回库，右腿支腿在货舱地板上滑出半米，刺耳的金属声拖了一路。薇拉出座舱，先拦住转运员，从兜里摸出那截湿封条，拍进他手里。回头才去看机体。",
      "next": "c5_bt_17b"
    },
    "c5_bt_17a": {
      "id": "c5_bt_17a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "两具残骸的碎片还挂在驳船网兜里。索具车钳下最近那具的电池组，盛进铁盘递进货舱。铎兰在登记表上按下手印，油墨蹭了半个拇指。",
      "next": "c5_bt_17"
    },
    "c5_bt_17b": {
      "id": "c5_bt_17b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜站在货舱门口，手套全是灰。“人齐了。驳船退到射界外等，二十七板先收回。”她看向诺瓦，“三具来袭无人机，驳船无伤，货物无损。第三具的自毁点、接收轴冲击，另列损管记录，别混进战果。”",
      "next": "c5_ms2_01"
    },
    "c5_ms2_01": {
      "id": "c5_ms2_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两机回库，货斗吊回船腹，二十七板重新锁进货舱，前后四十分钟。餐厅没等人齐就动了筷子：加热台第三格彻底熄火，铎兰把锅挪到墙上的备用接口，锅沿还留着中午没刷掉的盐圈。",
      "next": "c5_ms2_02"
    },
    "c5_ms2_02": {
      "id": "c5_ms2_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦把松开的辫子重新扎紧。“交接那会儿，我在窗边看了四十分钟。雨一落，仓库的黄灯和店里的白灯隔着条街，像两拨天气。”她拿指节敲了敲终端，“这种杂事，也写进报告？”",
      "next": "c5_ms2_03"
    },
    "c5_ms2_03": {
      "id": "c5_ms2_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“写呗。”铎兰低头舀汤，勺子在锅底刮了一圈，“上回连洗衣粉都写进去了。灰塔嫌长，让他们练练翻页速度。”",
      "next": "c5_ms2_04"
    },
    "c5_ms2_04": {
      "id": "c5_ms2_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“正事另列了。”终端被推到桌子中间，“缺什么，实交多少，还有三〇七的泵。这行写着：出水带渣，在册三点未全部签收。”",
      "next": "c5_ms2_05"
    },
    "c5_ms2_05": {
      "id": "c5_ms2_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰放下勺子，凑近看那两行字。看了十来秒，坐回去，端起碗，又搁下。汤面已经凉了一层。",
      "next": "c5_ms2_06"
    },
    "c5_ms2_06": {
      "id": "c5_ms2_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“他们拿到这几行，就不用下井了。”铎兰用勺柄点了点屏幕，“水、人数、谁没到场，一份现成的样本。拿回去怎么用，你比我清楚。”",
      "next": "c5_ms2_07"
    },
    "c5_ms2_07": {
      "id": "c5_ms2_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“知道。”诺瓦把屏幕转到他眼前，“姓名和坐标我删了。发出去的只有站号和水况。人的那份在我手里，哪边都不给。”",
      "next": "c5_ms2_08"
    },
    "c5_ms2_08": {
      "id": "c5_ms2_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜坐在最外头，一直没插话。汤喝到一半，目光越过诺瓦的肩头，在屏幕上停了两秒，又落到门上。",
      "next": "c5_ms2_09"
    },
    "c5_ms2_09": {
      "id": "c5_ms2_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "碗沿磕在桌面，发出一声轻响。“‘第三点未到’留在执行记录里，我签注那栏也留着。查到缺口，就能查到我。”",
      "next": "c5_ms2_10"
    },
    "c5_ms2_10": {
      "id": "c5_ms2_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦照办。一行字敲了三遍才定稿，指头落得很慢。屏幕最后转过来，桌上每个人挨个看了一遍。",
      "next": "c5_ms2_11"
    },
    "c5_ms2_11": {
      "id": "c5_ms2_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉面前的碗里是半份汤、两块罐头肉。她把肉切成小角，刀口排得像要送检，自己看了看，叉子慢了半拍。",
      "next": "c5_ms2_12"
    },
    "c5_ms2_12": {
      "id": "c5_ms2_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“提铁盒那个，虎口有道疤。”薇拉盯着自己的盘子，“我看了好一会儿才回过神：他没有接口。干活磨出来的吧？”",
      "next": "c5_ms2_13"
    },
    "c5_ms2_13": {
      "id": "c5_ms2_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“那双手天天拧管件，什么硬货都碰。”铎兰把半块罐头肉拨到她碗沿，“来，这个你吃不吃？我今天真啃不动，牙口认输。”",
      "next": "c5_ms2_14"
    },
    "c5_ms2_14": {
      "id": "c5_ms2_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉看了眼那半块肉，叉进碗里。“吃。谢谢。”试着切了一刀，抬头，“确实硬。我嚼得动。”",
      "next": "c5_ms2_15"
    },
    "c5_ms2_15": {
      "id": "c5_ms2_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦笑出声。“这句用得顺溜。上回你跟石师傅说‘请多指教’，第二天他真给你留了搬箱子的活，一搬就是半天。”",
      "next": "c5_ms2_16"
    },
    "c5_ms2_16": {
      "id": "c5_ms2_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“可他后来教我认货签，教了三天。”叉子靠到盘沿，“没白教。今天那种封条，就是跟他认的。”",
      "next": "c5_ms2_17"
    },
    "c5_ms2_17": {
      "id": "c5_ms2_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜叠起空碗。“诺瓦，报告发之前先给我看。铎兰，泵组还在报警。你吃完再下，别端着碗去拧泵。”",
      "next": "c5_ms2_18"
    },
    "c5_ms2_18": {
      "id": "c5_ms2_18",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“最后一口。”铎兰仰头把汤喝干，碗底扣回桌上，“备件在四号柜第三层，我先去翻。谁跟我下去，自己带盏灯。别到井口才叫我腾手。”",
      "next": "c5_choice_meal"
    },
    "c5_choice_meal": {
      "id": "c5_choice_meal",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铎兰放下空碗，人没动。诺瓦的终端亮在桌角；伊芙娜的文件夹压着盐罐；薇拉把叉子归回盘边，抬眼看你。",
      "choices": [
        {
          "id": "c5_meal_table",
          "label": "把碗一推，坐下把燃料、药和下趟航线谈透。",
          "next": "c5_ms2_19",
          "reaction": "你把碗推开，没起身。铎兰重新坐下，解开裤腿的护垫，铜色左前臂搁在桌沿。接下来半个钟头，账一条条摊开对：燃料够几趟、药缺几盒、谁在单子上签字、下趟还走不走这条线。",
          "effects": [
            {
              "type": "flag",
              "key": "meal_table_talk",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_meal_galley",
          "label": "收拾碗筷，边洗边说。",
          "next": "c5_ms2_19",
          "reaction": "你把锅端到水槽边。薇拉跟过来拿第二块布，诺瓦把碗按大小摞好，伊芙娜卷起袖口洗了最后一只。水凉下去时，那批货怎么算、下一趟还走不走这条线，也一条条说清了。",
          "effects": [
            {
              "type": "flag",
              "key": "meal_galley_chores",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_meal_alone",
          "label": "今天先散，各忙各的，晚些再谈。",
          "next": "c5_ms2_19",
          "reaction": "你端起碗送进回收槽，先出了餐厅。门在身后合拢，走道里泵声照旧，餐厅那头还响着翻账本的声音。你沿走道回舱，把话留到后半夜。",
          "effects": [
            {
              "type": "flag",
              "key": "meal_broke_early",
              "value": true
            }
          ]
        }
      ]
    },
    "c5_ms2_19": {
      "id": "c5_ms2_19",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅收拾干净后，留言板正中多了张纸：那张划了又划的调座申请。有人把它压平，拿铜销别在板心，纸角还留着几道旧折痕。",
      "next": "c5_ms2_24"
    },
    "c5_ms2_24": {
      "id": "c5_ms2_24",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "水槽里的碗底挂了层淀粉浆，诺瓦一冲冷水就掉。抹布拧干搭上架子，顺手把台面那圈盐渍擦拢，指尖一弹进了垃圾桶。",
      "next": "c5_ms2_25"
    },
    "c5_ms2_25": {
      "id": "c5_ms2_25",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“一天也就开饭头二十分钟人齐。”诺瓦用抹布擦了擦手，“再晚些，找一个人得挨舱敲。今天剩我们三个，算多的。”",
      "next": "c5_ms2_26"
    },
    "c5_ms2_26": {
      "id": "c5_ms2_26",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那就二十分钟。”薇拉望着对面的空椅子，“刚才没说到一块儿，明天还来坐吧？”",
      "next": "c5_ms2_27"
    },
    "c5_ms2_27": {
      "id": "c5_ms2_27",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“来，不来上哪儿吃？”铎兰重新包好半块干果饼，塞进围裙兜，“我在这船上七年，吵翻天还能替对方留饭的多了去。肚皮一空，嗓门最大。”",
      "next": "c5_ms2_20"
    },
    "c5_ms2_20": {
      "id": "c5_ms2_20",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "临走前，铎兰把土豆盆从加热台上端下来，换上一只更大的盆，重新扣上倒放的碗，热气从碗缝里往外拱。碗底粉笔字磨掉一半，他用指头补了几笔：零点班，热的。",
      "next": "c5_ms2_21"
    },
    "c5_ms2_21": {
      "id": "c5_ms2_21",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦瞄了眼给零点班留的土豆。“这盆比我们刚吃的还冒尖。底下偷偷垫了肉吧？”",
      "next": "c5_ms2_22"
    },
    "c5_ms2_22": {
      "id": "c5_ms2_22",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“多舀了一勺土豆。”铎兰解下围裙，搭在椅背上，“夜里开泵，没地儿找吃的。你帮我瞄一眼班表，这回别又端错舱。”",
      "next": "c5_ms2_23"
    },
    "c5_ms2_23": {
      "id": "c5_ms2_23",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅顶灯关到只剩台面一盏。留言板上那张调座申请被穿堂风掀起一角，压着的铜销晃了两下，没掉。",
      "next": "c5_qt_01"
    },
    "c5_qt_01": {
      "id": "c5_qt_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第二天，渡鸦号照港务处的指令落回四号泊位。封样、点交，都得在泊位上办。零点班交接前，港务处书记员沿着舱内走道挨门敲，声音一路追到机库：本季配给执行缺个第三方封样人，人还在港区，愿意夜里上船，把收回来的二十七板封条逐根对完。伊芙娜把人安排进作战会议室最里角，长桌腾出一小块，两把椅子。",
      "next": "c5_qt_02"
    },
    "c5_qt_02": {
      "id": "c5_qt_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "上船的是个拄拐的女人，四十上下。深棕头发在脑后绾成低髻，灰眼睛，旧工装洗得发灰，左边裤腿收得比右边高。拐杖握把缠着布，料子和矿站工装一个色。她左手拄杖，左脚不沾地，全靠杖尖点着舱板走；右腋下夹着一沓封样单，纸角磨得起毛。",
      "next": "c5_qt_02a"
    },
    "c5_qt_02a": {
      "id": "c5_qt_02a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "进门时，杖尖先在舱板接缝上点两下，探实了才抬脚。走道顶低，她头一低就过去，全程没抬眼找门框。",
      "next": "c5_qt_03"
    },
    "c5_qt_03": {
      "id": "c5_qt_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "封条盒往桌上一搁，铁角磕出闷响。伊芙娜拉开椅子：“渡鸦号第三小队。先对哪批？”",
      "next": "c5_qt_04"
    },
    "c5_qt_04": {
      "id": "c5_qt_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "“最后二十七板。”封样单从她手边推过来，停在你面前，纸角磨得发亮。她嗓子发哑：“零号港务处填的。我认封条。照这张公开的单子，一板一板对。”",
      "next": "c5_qt_05"
    },
    "c5_qt_05": {
      "id": "c5_qt_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她把右前臂袖口往上推。旧疤从腕骨一路爬到肘弯，中间陷着一个方形接口坑，坑沿的皮肉磨得发亮。皮肤上没字，也没编号；编号在港务处那本用工登记里，压在一堆手印底下。",
      "next": "c5_qt_05a"
    },
    "c5_qt_05a": {
      "id": "c5_qt_05a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "推袖子是顺手动作。右腕上另有一道浅痕，横着，比臂弯那个方坑齐整得多；仪表带勒出来的，边缘齐得能当尺子。",
      "next": "c5_qt_05b"
    },
    "c5_qt_05b": {
      "id": "c5_qt_05b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "“这儿。”右腕翻到灯下，方坑里积着一小片冷光，“按手印前，他们从这取过一回数据。取完，就不必我再飞了。”",
      "next": "c5_qt_06"
    },
    "c5_qt_06": {
      "id": "c5_qt_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉在桌边拆封条。拆到第三根，指头停在半空，眼睛钉着那个方坑。封条盒盖轻轻磕了一下桌沿，她又伸手把盖子按住。",
      "next": "c5_qt_07"
    },
    "c5_qt_07": {
      "id": "c5_qt_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "封样单翻到背面，纸背有一道折痕。“这儿还有旧编号。”她念得很慢，“辅机序列，一期，第九位。AU-09。后面盖了一枚章：‘已处理’。”",
      "next": "c5_qt_08"
    },
    "c5_qt_08": {
      "id": "c5_qt_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "“嗯。我在你前头，十一号。”她把右袖又拉下一点，盖住方坑，“一期进队九个，第二年过完，剩四个。”",
      "next": "c5_qt_08a"
    },
    "c5_qt_08a": {
      "id": "c5_qt_08a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "封样单被推到一旁。她抬眼：“二期的人，现在还能打听到几个？我走后两年进队的那批，有消息吗？”",
      "next": "c5_qt_09"
    },
    "c5_qt_09": {
      "id": "c5_qt_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“档案我核过。”伊芙娜没有翻纸，只看着她，“一期也是四年役期。四年期满的名单上，没有你。”",
      "next": "c5_qt_10"
    },
    "c5_qt_10": {
      "id": "c5_qt_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "au09",
      "text": "“第三年冬天，我递了话。”拐杖在椅旁磕实，“不续期，不去校准站，不飞了。第四天通知下来：接口达不到继续服役的标准，按报废办。”",
      "next": "c5_qt_11"
    },
    "c5_qt_11": {
      "id": "c5_qt_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "aux_series_deserter_met",
          "value": true
        }
      ],
      "text": "“报废”两个字落下来，声调没变。挪椅子时，她左手先稳住拐杖，右手撑住桌沿，腕到肘那条旧疤一下绷紧，方坑边缘泛白。",
      "next": "c5_qt_10a"
    },
    "c5_qt_10a": {
      "id": "c5_qt_10a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "椅子往前推了半尺，腿脚在地上拖出一声轻响。“先坐。”诺瓦把一摞封条往自己这边扒了扒，“封条多，慢慢对。我们今晚跑不了。”",
      "next": "c5_qt_11a"
    },
    "c5_qt_11a": {
      "id": "c5_qt_11a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "“接口未达标准，报废，编号注销。”她坐回去，把拐杖横在膝上，“纸上那几行，我到现在都背得出来。纸早扔了。去港务处找活，人家只叫我按手印，没人看那个编号。”",
      "next": "c5_qt_11b"
    },
    "c5_qt_11b": {
      "id": "c5_qt_11b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "“腿是断电后摔的。”她拉平左边裤腿，布面下膝骨顶出一个折角，“我还在椅子上挣，翻下去，撞了铁地板。他们按完手印，把我推到门外。照那套程序，我那会儿该没知觉。”",
      "next": "c5_qt_12"
    },
    "c5_qt_12": {
      "id": "c5_qt_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰停在门口，灯还提在手里，光从下往上照着他右眉那道断疤。“那扇门，我替人开过。”他顿了顿，“照接口机手册走：断主接口电，切管线，注销编号。纸上写六十分钟，我见过的，多数四十到五十分钟就推出来了。”",
      "next": "c5_qt_13"
    },
    "c5_qt_13": {
      "id": "c5_qt_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "他盯着灯罩里那圈晃动的光。“人还醒着，章照样盖：‘已处理’。”灯提手在指间转了半圈，“送到港区，用工登记里查无此人。两边的纸都齐了，活人卡在外头。”",
      "next": "c5_qt_14"
    },
    "c5_qt_14": {
      "id": "c5_qt_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦把封样单翻回背面，指尖在旧编号上停了一下。“在矿站，大家怎么叫你？”",
      "next": "c5_qt_15"
    },
    "c5_qt_15": {
      "id": "c5_qt_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "au09",
      "text": "“阿肆。住第四工棚，叫顺嘴了。”她屈起指节，压住签字栏，“这季我跑转运站、四号泊位，今天跑你们船。封条差一根，货就压着，总得有人对。”封样单拉近，纸页在灯下响了一声，“这页今晚能完。钱结给我，先付新门的定钱。旧门一刮风就拍墙，拍得人睡不着。”",
      "next": "c5_qt_16"
    },
    "c5_qt_16": {
      "id": "c5_qt_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "shot_c5_ashi_receipt",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十七板，封条逐根对过，一根不差。签收栏认的还是用工登记上那枚手印。阿肆蘸了印泥，拇指按在末行，停了一秒才抬起来；红印在裤边蹭掉半圈，手摸到拐杖，才撑着起身。",
      "next": "c5_qt_17",
      "presentationScene": "commandroom"
    },
    "c5_qt_17": {
      "id": "c5_qt_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“阿肆，等一下。”薇拉跟到门口，先看了你一眼，才转回去，“夜枭的接收机拆掉了，那道口令干了什么，我还记得。我想听你那四十分钟，从断电讲起。愿意吗？”"
        },
        {
          "requires": [
            "vera_word_refused"
          ],
          "text": "“阿肆，等一下。”薇拉跟到门口，声音压低，“你说过不再飞。我想知道，后来那四十分钟你经历了什么。从断电开始……愿意再讲一遍吗？”"
        }
      ],
      "text": "“阿肆，等一下。”薇拉跟到门口，指节抵着门框，“断电以后那四十分钟，你还记得多少？愿意讲吗？不用全讲，能讲的就行。”",
      "next": "c5_choice_aux"
    },
    "c5_choice_aux": {
      "id": "c5_choice_aux",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "阿肆停在走道口，杖尖点在舱板接缝上，没往前迈。伊芙娜没出声。铎兰把灯往墙上收半圈，光让出走道。",
      "choices": [
        {
          "id": "c5_aux_full",
          "label": "把椅子拉回桌边，请阿肆坐下讲完。",
          "next": "c5_qt_18",
          "reaction": "你把门口的椅子拖回桌边，椅脚刮过舱板。阿肆看了你一眼，坐回去，拐杖横在膝上，从头讲：通知、签字、断电、推出来时谁在门口。讲完，封样单还摊在灯下，没人先伸手去收。",
          "effects": [
            {
              "type": "flag",
              "key": "aux_full_testimony",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_aux_record",
          "label": "翻到空白面，只记程序，不再追问。",
          "next": "c5_qt_18",
          "reaction": "你把封样单翻到空白面，照铎兰说的写下程序：断电、切断、注销、四十分钟。阿肆看完，杖尖在地上点了点，没多话。薇拉把封条一根根码齐，码过头，又从第一根重码。",
          "effects": [
            {
              "type": "flag",
              "key": "aux_procedure_recorded",
              "value": true
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            }
          ]
        }
      ]
    },
    "c5_qt_18": {
      "id": "c5_qt_18",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "走道尽头的压力门开了又合，气密声闷闷地追进来。阿肆下船，港务处书记员夹着包跟在后面。桌上那份封样单被伊芙娜收进文件夹，四个手印捺在同一行，红得发暗。",
      "next": "c5_qt_18a"
    },
    "c5_qt_18a": {
      "id": "c5_qt_18a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "文件夹扣上，锁扣啪地一响。“封样单我保管。谁要调阅，先找我，别绕到别人桌上。”",
      "next": "c5_qt_19"
    },
    "c5_qt_19": {
      "id": "c5_qt_19",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把最后一根封条放回盒里，盒盖扣了两下才严实。“长机，她叫阿肆，因为住第四工棚。”她低头看着盒缝，“我的名字借自一个人，编号是档案处填的。都是别人先给的。可我想的东西，不在那些纸上。”手指在盒盖上停了停，“这个，我还得慢慢想。”",
      "next": "c5_qt_20"
    },
    "c5_qt_20": {
      "id": "c5_qt_20",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "你把椅子推回桌边，椅脚归位。“慢慢想。”灯下那摞封条还留着胶印，“今天除了旧事，她还说想换扇门。她拄着拐跑了三处，才到我们船上。这句我记着。”",
      "next": "c5_qt_21"
    },
    "c5_qt_21": {
      "id": "c5_qt_21",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“左手拄杖，左腿使不上劲。腾右手拿封条，按手印再换回来，整套动作没一步多余。”薇拉望向门外，“我们多搬两板，能不能让她少跑一趟？”",
      "next": "c5_qt_21a"
    },
    "c5_qt_21a": {
      "id": "c5_qt_21a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦从走道那头提回矿站的麻袋，往矮柜上一墩，绳口解开。干果饼分成三份，大小不齐；一小包烤土豆搁上桌，油纸边还冒着热气。",
      "next": "c5_qt_21b"
    },
    "c5_qt_21b": {
      "id": "c5_qt_21b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“我先尝小的。”诺瓦捏走最小那角，把另两份往桌中一推，“上了船，总算没人盯着我吃饭了吧？薇拉，尝尝，还有土豆。我就想知道他们那炉子怎么烤的。”",
      "next": "c5_qt_21c"
    },
    "c5_qt_21c": {
      "id": "c5_qt_21c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉掰下一小块，先闻了闻，才放进嘴里，嚼得很慢。“比船上的干，果仁味重。”她又咬一口，把剩下半块往掌心拢了拢，“这块给我留着。下次饿了能揣身上。”",
      "next": "c5_qt_21d"
    },
    "c5_qt_21d": {
      "id": "c5_qt_21d",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉拿纸把剩下半块重新裹好，塞进救生背心侧袋，按了按，确认不会掉。她没说留着做什么，转身先往走道那头的梯口走。",
      "next": "c5_qt_21e"
    },
    "c5_qt_21e": {
      "id": "c5_qt_21e",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“她把自己那份带走了。”诺瓦折起油纸，咬了一口留下的饼，腮帮子鼓着，“果仁真多。下回有闲，我去问问是哪家炉子烤的。问出来，顺两袋。”",
      "next": "c5_qt_21f"
    },
    "c5_qt_21f": {
      "id": "c5_qt_21f",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“明天还得搬井口备件，一口哪够塞牙缝。”铎兰拿起自己那份，咬得嘎吱响，碎渣落在掌心又倒回嘴里，“这个好。掉渣都能拢起来吃，不糟践。”",
      "next": "c5_qt_22"
    },
    "c5_qt_22": {
      "id": "c5_qt_22",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "铎兰把剩下的饼包好，先往四号柜取备件。伊芙娜叫住你和薇拉：“带上灯，去泵舱。趁他嘴里还有甜味，把活干完。”",
      "next": "c5_rx_01"
    },
    "c5_rx_01": {
      "id": "c5_rx_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "反应堆舱的噪声比平日矮了一层。泵机段检修走道被黄黑警示栅栏隔成两半，栅栏内侧只剩鞋底和金属的回响。二号冷却泵的壳体振动比左泵高一个八度，联轴器护罩拆下来搁在地板上，露出槽口一道被磨亮的弧。",
      "next": "c5_rx_02"
    },
    "c5_rx_02": {
      "id": "c5_rx_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "灯卡上扶手，铎兰蹲到护罩边，拿指节敲了敲齿面。“看，齿磨掉三分之一。接收轴那下电冲击，一脚踹在软处。新件翻出来了，可得有人下井顶住轴座，上面才使上劲。”",
      "next": "c5_rx_02a"
    },
    "c5_rx_02a": {
      "id": "c5_rx_02a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "备件从四号柜第三层翻出来，还裹着发黄的出厂油纸。铎兰搁在地上，先用袖口抹净纸面浮灰，才一圈圈拆开捆绳。",
      "next": "c5_rx_02b"
    },
    "c5_rx_02b": {
      "id": "c5_rx_02b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“回沧澜这一路，我压着负荷才熬住。”旧齿圈拆下来，放到灯下，断齿上还挂着黑油，“趁泊位换掉。左泵先扛着；修完也别催满转，再掉速，就继续减负荷。别嫌慢，慢比漂在轨道上强。”",
      "next": "c5_rx_03"
    },
    "c5_rx_03": {
      "id": "c5_rx_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "井口开在走道左侧，检修孔直径不到一米，沿口焊着两级脚踏。往下四点二米才见底，轴座缩在最里角，人下去得侧着肩，连手肘都伸不直。",
      "next": "c5_rx_04"
    },
    "c5_rx_04": {
      "id": "c5_rx_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜留在栅栏外，没往里迈，先问：“作业区断电了？”",
      "next": "c5_rx_05"
    },
    "c5_rx_05": {
      "id": "c5_rx_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“右泵断电，隔断阀上了机械锁。左泵单跑。”铎兰侧开身，让伊芙娜看清锁销还卡在原位，“先一起核锁和断电指示。下井的再穿安全索，扣好，两个人各拉一遍。”",
      "next": "c5_rx_05a"
    },
    "c5_rx_05a": {
      "id": "c5_rx_05a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜逐项核完，指尖在断电指示灯上停了两秒，又点安全索：“另一头系哪儿？”",
      "next": "c5_rx_05b"
    },
    "c5_rx_05b": {
      "id": "c5_rx_05b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“船体固定环。”铎兰扣好索头，用力一顿，金属咬死，“我在井口拉人，也得给自己留个退脚的地方。谁脚滑，索还挂在船上，掉不下去。”",
      "next": "c5_rx_06"
    },
    "c5_rx_06": {
      "id": "c5_rx_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉蹲到井口，探身往下看，井沿的灯只照到她半边侧脸。“四点二米。我肩比铎兰窄十一厘米，里头那个弯过得去。”她把图纸推近灯光，指尖落在角落，“轴座在这。我下。”",
      "next": "c5_rx_07"
    },
    "c5_rx_07": {
      "id": "c5_rx_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“尺寸合适，行。还得按顺序。”索具递到薇拉手里，铎兰一根指头点着井口，“上面先核断电、隔离锁。下去确认轴停稳，再顶轴座。定位销归轴座，别碰隔离锁。每步报，等你说完，我再动扳手。”",
      "next": "c5_rx_08"
    },
    "c5_rx_08": {
      "id": "c5_rx_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "腰环扣死，薇拉把索带往上一提，听到锁扣回弹。“上面核隔离，下面核停转，再顶轴座。”她看向你，眼神没躲，“长机，我下去合适。按这个顺序，我做得来。”",
      "next": "c5_choice_shaft"
    },
    "c5_choice_shaft": {
      "id": "c5_choice_shaft",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "索具另一头扣进走道固定环，锁舌咔哒合拢。铎兰把灯推到井口边，光柱直劈到井底，切出一块白。井口边只站得下一个人，谁的靴尖多探半寸，就得有人退后。",
      "choices": [
        {
          "id": "c5_shaft_doran",
          "label": "让铎兰先下井，换索双人复核再开工。",
          "next": "c5_rx_09",
          "reaction": "铎兰接过索具，腰环一扣到底。你和他各拉验一遍固定端，再一起核断电与隔离锁：指示灯、锁销，一项不落。他把灯挂上肩，拎着扳手侧身下井；薇拉跪到井口，替他压稳灯线。",
          "effects": [
            {
              "type": "flag",
              "key": "shaft_doran_first",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_shaft_vera",
          "label": "按薇拉的方案下井，你在井口守索。",
          "next": "c5_rx_09",
          "reaction": "你和薇拉各拉一遍安全索，又核过断电和隔离锁。她侧身下井，肩在井口一沉就没了影；确认轴停稳，顶住轴座，井底传上来一句：“可以上扳手了。”你攥住灯线，盯着索带，上面的拆装跟着她的报点一下一下走。",
          "effects": [
            {
              "type": "flag",
              "key": "shaft_vera_first",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            }
          ]
        }
      ]
    },
    "c5_rx_09": {
      "id": "c5_rx_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "轴座在井下顶死，上面的螺栓立刻吃上力。备件滑进槽内，铎兰抡起铜锤，一、二、三。第二下灯闪了闪，走道那头的左泵转速表跟着往下掉半格。",
      "next": "c5_rx_09a",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "井下传来铎兰的报数，一声比一声短。薇拉照他指的位置把定位螺栓旋进两圈，短扳手随即递到你手里。轴座止住空转，备件稳稳落槽。左泵掉半格转速，又慢慢提回来。"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c5_shaft_vera",
          "requires": [
            "shaft_vera_first"
          ]
        },
        {
          "scene": "shot_c5_shaft_doran",
          "requires": [
            "shaft_doran_first"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "c5_rx_09a": {
      "id": "c5_rx_09a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "井口的手套和灯线缠成一团。薇拉先探出头，再挤出肩，侧着身把索具在井沿绕了一圈，才腾手摘钩。飞行服右肩蹭出一道灰白擦痕，手套虎口磨得发白，指缝里全是黑油。",
      "next": "c5_rx_09b",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "铎兰先把灯递上来，再缩着肩往外爬。井里转不开身，工装袖口磨开一段线头。薇拉压着灯线没松手，等他两只脚都踩稳，才解开固定环上的索扣。"
        }
      ]
    },
    "c5_rx_09b": {
      "id": "c5_rx_09b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“轴座顶好了。”薇拉喘了口气，手背蹭掉额角的油，“轴停着没动。卡住的是轴座定位销，锈死了，我用肩膀顶了两下。隔离锁没碰。”",
      "next": "c5_rx_09c",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "薇拉把扳手收进工具袋，拉链一拉到底。“轴座到位，两颗定位螺栓对上了。铎兰在下面报一步，上面才动一步。”"
        }
      ]
    },
    "c5_rx_09c": {
      "id": "c5_rx_09c",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰看了眼薇拉的肩头。“先看皮破没破。衣服拿去补，油钻进破口，够你难受几天。”铜锤插回腰带，他弯腰在检修图上画了一笔，“锈销我添上，下回带根长顶杆。”",
      "next": "c5_rx_10",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "铎兰抬起胳膊，看了看磨开的袖口，扯出根线头。“你算得对，下面挤得我够呛。得踩旧梯蹬才腾得出手。”指节敲了敲图纸，“这儿添上，省得下一个也拿肩膀试。”"
        }
      ]
    },
    "c5_rx_10": {
      "id": "c5_rx_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "护罩扣紧，浮油抹掉。“装上了。先低负荷跑，撑到下次进联合港检修。”铎兰直起腰，铜色左手指节在空柜门上敲了两下，“这规格的耦合件船上就备一个。别再让我从空柜里变出来。”",
      "next": "c5_rx_11"
    },
    "c5_rx_11": {
      "id": "c5_rx_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“船损中等，主机可用，二号泵受限。”伊芙娜在栅栏外逐项写下，笔尖在最后一行顿住，“下次进联合港，先送检修。受限这行留着，别见它转了就拿笔划掉。”",
      "next": "c5_rx_12"
    },
    "c5_rx_12": {
      "id": "c5_rx_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉一圈圈收着安全索，收到第三圈，手停了。“井里太窄。顶住轴座以后，我一直在想，肩膀要是抽不出来怎么办。”她吐出一口长气，肩膀塌了半寸，“下去的时候倒没这么怕。”",
      "next": "c5_rx_12a",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "薇拉把索挂回固定环，转过来看你。“刚才换人，我不同意。图上的弯，我还没讲完。”她等你看过去，才接着往下说，“下次先让我把尺寸讲完，再定谁下。”"
        }
      ]
    },
    "c5_rx_12a": {
      "id": "c5_rx_12a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“怕挤就对了，下回才肯多量一遍。”铎兰敲了敲工具袋，铁件在里面碰出闷响，“上面有人盯索，能把你拉出来。可轴没锁死，手再快也白搭。开工前那遍核对，一样不能省。”",
      "next": "c5_rx_12b",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "“她那个弯算对了。”铎兰翻过磨破的袖口，线头在灯下翘着，“我熟这活，也不能拿肩膀当图纸。回头把谁能进井、进去能不能转身，一起添上。这个我来写。”"
        }
      ]
    },
    "c5_rx_12b": {
      "id": "c5_rx_12b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "护罩扣回，螺栓按对角收紧。二号泵外壳的温度一格一格往下掉，走道那头的左泵提了转速，噪声重新盖过说话声。",
      "next": "c5_rx_13"
    },
    "c5_rx_13": {
      "id": "c5_rx_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“听见了。”你把灯收回来，光从井口抬起，扫过铎兰那只铜色的左手，“先上去。会议室还有话没说完。”",
      "next": "c5_rx_14"
    },
    "c5_rx_14": {
      "id": "c5_rx_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "检修走道尽头有一段没栏杆的斜面。三个人都没急着走。铎兰坐在备件箱上，拿废布搓手上的油；薇拉把湿透的袖口卷到肘弯，冷蓝的主回路光从栅栏那边漏过来，把斜面上的油迹照得发亮。",
      "next": "c5_rx_15",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "检修走道尽头有一段没栏杆的斜面。三个人没急着走。铎兰坐在备件箱上，把湿透的袖口卷到肘弯，拿废布搓掉手上的油；薇拉在旁边一圈圈理好安全索。冷蓝的主回路光从栅栏那边漏过来。"
        }
      ]
    },
    "c5_rx_15": {
      "id": "c5_rx_15",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“坐五分钟。”铎兰拧开保温壶，往三只磕过口的搪瓷杯里倒满，热气在冷蓝的光里往上顶，“我这腰还没直回来。谁急，先替我把腰扳直了再走。”",
      "next": "c5_rx_16"
    },
    "c5_rx_16": {
      "id": "c5_rx_16",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉接过杯子，先在掌心里贴了贴，试过温才喝。“热的正好。飞行时说的那壶水，原来是铎兰提上来的。”杯沿挡住她半张脸，只露出眼睛，“回头还是教我拿壶吧，刚才没顾上。”",
      "next": "c5_rx_17"
    },
    "c5_rx_17": {
      "id": "c5_rx_17",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "reactor",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“好，等壶空些再试。”你端着杯子在斜面边缘坐下，杯壁烫着掌心，“先歇会儿，肩膀松开来。五分钟，谁也不许提泵。”",
      "next": "c5_cm_01",
      "variants": [
        {
          "requires": [
            "shaft_doran_first"
          ],
          "text": "“好，回去再试。”你把杯子搁上备件箱，顺手接过薇拉手里的灯线，又看向铎兰，“你也歇歇。水放凉点再喝，别烫着舌头。”"
        }
      ]
    },
    "c5_cm_01": {
      "id": "c5_cm_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "作战会议室长桌上摊着三样东西：港务处配给表、矿站三个站号的签收单、诺瓦那份还没发出的报告。投影打在墙上，蓝、红、橙各占一格，三色光边压着纸角，谁也不肯先让。",
      "next": "c5_cm_02"
    },
    "c5_cm_02": {
      "id": "c5_cm_02",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦依次点开三条来信，光标在屏幕上敲了三下。“港务处催执行记录。矿站说三〇七的滤网撑不到下回补货。灰塔愿给校准站通道，换这趟观测记录。”她抬起眼，“三封，没一封是来问我们好不好的。”",
      "next": "c5_cm_02a"
    },
    "c5_cm_02a": {
      "id": "c5_cm_02a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "墙上三方标记还亮着。港务处那格闪着“执行栏待填”；矿站那格只有一行铅字站号，孤零零顶着灰底；灰塔那格多出一串小小的样本码。三条虚线在格与格之间连着，箭头各指各的。",
      "next": "c5_cm_02b"
    },
    "c5_cm_02b": {
      "id": "c5_cm_02b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦把终端合上一半，屏幕光从她下巴上退下去。“赤垣没来信。影子线那头把卸货点的锚灯熄了。”她顿了顿，“下回点不点起来，等我们回话。黑着一条线，他们倒省电。”",
      "next": "c5_cm_03"
    },
    "c5_cm_03": {
      "id": "c5_cm_03",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜把配给表推到桌子正中，纸页滑过桌缝。“先说各家要什么。联合要一套完整的执行记录，赤垣要我们接着走药，灰塔要观测。”她把手按在纸边，“给哪边，都得割一块肉下来。”",
      "next": "c5_cm_04"
    },
    "c5_cm_04": {
      "id": "c5_cm_04",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰把货单拍上桌，指节压住页角。“交港务处，七板超额货立刻等着人查。药从影子线送下井，下回联合肯不肯给货，难说。给观测点站号，他们顺着线一查，能摸到泵房，也能摸到那二十六个人。”",
      "next": "c5_cm_04a"
    },
    "c5_cm_04a": {
      "id": "c5_cm_04a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "桌上压着原配给表和点交记录：登记一百六十吨，分装一百六十板；附栏里另记着七板旧货的数和核重，数字用蓝笔描过两遍。装船时定下的清单、签字和保管办法照旧。眼下要定的，是剩下这二十七板交到哪边。",
      "next": "c5_cm_04b"
    },
    "c5_cm_04b": {
      "id": "c5_cm_04b",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰用指头压住末批货那一行，指甲盖下压出一个白印。“前面怎么记账，照定好的来。送井口，还是压在泊位，两边都在等。”",
      "next": "c5_cm_05"
    },
    "c5_cm_05": {
      "id": "c5_cm_05",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦翻到报告末页，光标停在那两行。“我留了两句：三〇七泵房出水带渣，在册第三点无人到场。”她抬起眼，“观测点会拿它当样本，我知道。可维修名单上要添这个泵站，也得先有这两句。”",
      "next": "c5_cm_06"
    },
    "c5_cm_06": {
      "id": "c5_cm_06",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜没马上接话。配给表拉到面前，翻到签字页，第三点那栏空着，白得扎眼。她的指腹在纸边来回压了两次。",
      "next": "c5_cm_07"
    },
    "c5_cm_07": {
      "id": "c5_cm_07",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "她看了好一会儿才开口，声音比刚才低。“这种表，我签过三回。每回都写‘缺的下趟补’。”手停在空栏上，指节压着纸面，“没一回补齐。三〇七这回还在喝那水，我签的字也占一份。”",
      "next": "c5_cm_08"
    },
    "c5_cm_08": {
      "id": "c5_cm_08",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜盯着投影，抬手翻过一页，纸响了一声。投影风扇在墙上嗡嗡转，蓝格的光打过来，她半张脸浸在冷色里，另外半张藏在阴影中。",
      "next": "c5_cm_09"
    },
    "c5_cm_09": {
      "id": "c5_cm_09",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉从门边走近桌子，脚步停在投影光外。“阿肆那份呢？封样单也是这趟的记录，要一起发出去吗？”",
      "next": "c5_cm_10"
    },
    "c5_cm_10": {
      "id": "c5_cm_10",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“算记录。暂时没放进要发的附件。”诺瓦把屏幕转过来，指尖点在附件栏，“这版里没有阿肆，也没有站工的姓名。她那部分，你想怎么留？”",
      "next": "c5_cm_11"
    },
    "c5_cm_11": {
      "id": "c5_cm_11",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“别放。”薇拉看向桌上那份副本，声音很稳，“顺着她查，能查到第四工棚。她正攒钱换门……报告写站号和水样就够。让她好好过。”",
      "next": "c5_cm_11a"
    },
    "c5_cm_11a": {
      "id": "c5_cm_11a",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦把终端立起来，屏幕重新亮起。“行，人的附件留下。发出去的还是两句：三〇七泵房出水带渣，在册第三点无人到场。”她把手放在发送键旁，“还有哪儿不对，趁现在改。发出去，可抠不回来。”",
      "next": "c5_cm_12"
    },
    "c5_cm_12": {
      "id": "c5_cm_12",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦停在发送页，光标在最底下闪。伊芙娜看着第三站空着的签收栏。铎兰把货单转向你，指头还压在末批交付那一行，没抬起来。",
      "next": "c5_choice_split"
    },
    "c5_choice_split": {
      "id": "c5_choice_split",
      "kind": "choice",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "清单沿用装船时定的。眼下三条交付渠道，外加留在泊位封存，四条路摆在桌上。反馈发往哪儿，诺瓦等你一句话。",
      "choices": [
        {
          "id": "c5_split_concord",
          "label": "走完联合的配给表，把执行记录交港务处。",
          "next": "c5_cm_13",
          "reaction": "你让诺瓦把执行记录打出来，签上呼号。出纸口咔哒一声停了，铎兰起身，凳腿刮过地板，刺啦一声。他顿了顿，走过去把货舱账本合上，按平。",
          "effects": [
            {
              "type": "flag",
              "key": "c5_split_concord_done",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_split_scarlet",
          "label": "把末尾两箱药送影子线，公开交付栏空着。",
          "next": "c5_cm_13",
          "reaction": "你让铎兰把两箱药从四号泊位调回，摸黑送进影子线。经手记录照先前定下的清单留，一箱不少。诺瓦收起没发的反馈；伊芙娜合上笔帽，公开交付栏空着。",
          "effects": [
            {
              "type": "flag",
              "key": "c5_split_scarlet_done",
              "value": true
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_split_spire",
          "label": "把反馈完整交灰塔观测点，换校准站通道。",
          "next": "c5_cm_13",
          "reaction": "你点了头。诺瓦把删净姓名、坐标和阿肆附件的反馈发了出去，传输级别压到最低，备注栏留着“观测对象知情”。发送条走到头。伊芙娜合上配给表，铎兰把货单折了两折收起来。",
          "effects": [
            {
              "type": "flag",
              "key": "c5_split_spire_done",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            }
          ]
        },
        {
          "id": "c5_split_neutral",
          "label": "三条都不走，最后一板货封在四号泊位，钥匙挂账。",
          "next": "c5_cm_13",
          "reaction": "你让港务处把最后一板货封在四号泊位，三方各留一份不许拆封的说明。铎兰盯了你几秒，把钥匙挂上货舱账的挂钩，钩子晃了两下。谁都看得见，谁都拿不走。",
          "effects": [
            {
              "type": "flag",
              "key": "c5_split_neutral_done",
              "value": true
            }
          ]
        }
      ]
    },
    "c5_cm_13": {
      "id": "c5_cm_13",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影关掉，墙上三色标记一下熄灭，会议室只剩桌灯一盏。伊芙娜把配给表收进文件夹，走到门口停了一步，回头看了眼桌上那份封样单副本，纸角被灯烤得微卷。",
      "next": "c5_cm_14"
    },
    "c5_cm_14": {
      "id": "c5_cm_14",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“你们的意思，我听明白了。”伊芙娜手搭在门把上，没立刻压下去，“以后改已经说好的事，先招呼大家。临到出发才知道，想帮也搭不上手。”",
      "next": "c5_fin_01"
    },
    "c5_fin_01": {
      "id": "c5_fin_01",
      "kind": "dialogue",
      "chapter": "ch05",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "交割办完那天傍晚，渡鸦号从四号泊位拔起，穿过港区上空的湿云，回到轨道。船身按夜面姿态慢慢调头，泵机底噪比昨天沉了一格；货舱空出来的角落，脚步声能撞出回声。",
      "nextIf": [
        {
          "requires": [
            "c5_split_scarlet_done"
          ],
          "next": "out_ch5_scarlet"
        },
        {
          "requires": [
            "c5_split_spire_done"
          ],
          "next": "out_ch5_spire"
        },
        {
          "requires": [
            "c5_split_neutral_done"
          ],
          "next": "out_ch5_neutral"
        },
        {
          "requires": [
            "c5_split_concord_done"
          ],
          "next": "out_ch5_concord"
        },
        {
          "requires": [
            "route_shadow",
            "manifest_site",
            "cargo_extra"
          ],
          "next": "out_ch5_scarlet"
        },
        {
          "requires": [
            "route_calibration",
            "manifest_single"
          ],
          "next": "out_ch5_spire"
        },
        {
          "requires": [
            "cargo_recount",
            "manifest_site"
          ],
          "next": "out_ch5_neutral"
        },
        {
          "requires": [
            "cargo_strict",
            "manifest_single"
          ],
          "next": "out_ch5_concord"
        }
      ],
      "next": "out_ch5_concord"
    },
    "out_ch5_concord": {
      "id": "out_ch5_concord",
      "kind": "chapterOutcome",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch5_concord",
      "continuesTo": "ch06",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch5_concord",
          "value": true
        }
      ],
      "text": "执行记录送回港务处，配给表末行落上了渡鸦号的呼号。船留在轨道等下一张单子：补给线还通着，矿站这个冬天有燃料有药，三〇七的泵房还得等下一趟。灰塔观测点把这次配给抄进对照组清单，编号排在上一行后面。",
      "next": null
    },
    "out_ch5_scarlet": {
      "id": "out_ch5_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch5_scarlet",
      "continuesTo": "ch06",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch5_scarlet",
          "value": true
        }
      ],
      "text": "最后两箱药顺着影子线滑进井口，经手记录照装船时定的办法留，公开交付栏空着一块。药到了人手里，三〇七的滤网和密封件照样得等下一趟。联合的账上从今天起要追问这笔缺口；赤垣的影子线上，从此多了一个超重过货点。",
      "next": null
    },
    "out_ch5_spire": {
      "id": "out_ch5_spire",
      "kind": "chapterOutcome",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch5_spire",
      "continuesTo": "ch06",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch5_spire",
          "value": true
        }
      ],
      "text": "报告以最低传输级别发出，回执只有一行：“已记录条件”。灰塔观测点给了渡鸦号一条去校准站的通道，矿站这个冬天能拿到配给，配给表上多了一条任人旁听的备注。维斯特那边的样本表上，从此多了一整行。",
      "next": null
    },
    "out_ch5_neutral": {
      "id": "out_ch5_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch05",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch5_neutral",
      "continuesTo": "ch06",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch5_neutral",
          "value": true
        }
      ],
      "text": "最后一板货封在港区四号泊位，钥匙挂在货舱账的挂钩上，封条完好，三方各留一份不许拆封的说明。药品和燃料已经往下分，有争议的两箱贴着“待确认”留在原处。分歧写进了会议记录；下回调货前，还得坐下来重新谈。",
      "next": null
    }
  }
};

export default CHAPTER;
