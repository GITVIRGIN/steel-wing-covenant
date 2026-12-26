// 钢翼盟约 — 第二章 · 死航线（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 2,
  "id": "ch02",
  "nodeIdPrefix": "c2_",
  "title": "第二章 · 死航线",
  "badge": "第二章",
  "status": "complete",
  "entry": "c2_01",
  "nextChapter": "ch03",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "一条正常完整路径 14,000–15,000 个中文可读字符（不含标点、空白、数字与拉丁字母）。"
  },
  "contentActual": {
    "mainPathCjk": 14998,
    "corpusCjk": 19735,
    "nodes": 302,
    "choices": 6,
    "choiceOptions": 19,
    "decisionPicks": [
      "c2_lane_old",
      "c2_ord_written",
      "c2_log_restore",
      "c2_tell_full",
      "c2_dn_look",
      "c2_hd_concord"
    ],
    "pathRange": {
      "min": 14883,
      "median": 15003,
      "max": 15187,
      "combinations": 972
    },
    "offDutyShare": 0.2701,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch02-selfcheck.mjs：按真实 schema（选择节点字段为 choices，与 dist/engine.mjs 的 getChoiceList / choose / validateStory 同名；节点级 options 会被脚本直接判为问题）从 c2_01 遍历 requires / nextIf / variants / 选项顺序 / effects；六个选择节点共 972 种组合全部枚举，不是抽样。主干路径只统计该路径上真正显示过的文本（节点文本或命中的变体 + 被选项的文案 + 该选项的反应），不把互斥分支相加；语料总量统计全章节点文本、变体、选项文案与选项反应。CJK 判定为 [\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-FAFF]，不含标点、空白、数字与拉丁字母。mainPathCjk 取「每个选择都取第一个可用项」的路径（与 catalog 口径一致），该路径终点 out_ch2_concord，270 个节点。G10 时间线修复后按最终文本复算，并与引擎口径 tests/measure-content.mjs 的逐章走查逐字对齐（14998 / 19735）。"
  },
  "decisions": [
    "c2_choice_lane",
    "c2_choice_orders",
    "c2_choice_log",
    "c2_choice_tell_ivna",
    "c2_choice_deadname",
    "c2_choice_handler"
  ],
  "outcomeNodeIds": [
    "out_ch2_concord",
    "out_ch2_scarlet",
    "out_ch2_spire",
    "out_ch2_neutral"
  ],
  "scenes": [
    "ship_rail",
    "bridge",
    "commandroom",
    "medbay",
    "quarters",
    "hangar",
    "battle",
    "orbit",
    "shot_c2_response_check",
    "shot_xr07_empty_hold",
    "shot_xr07_canvas_hold",
    "shot_xr07_sealed_hold",
    "shot_c2_slot_tethers",
    "shot_c2_catch_nightowl",
    "shot_c2_left_push",
    "shot_c2_slot_exit",
    "shot_c2_frost_marks",
    "shot_v9_ch02_audit_table",
    "shot_v9_ch02_folded_suit"
  ],
  "companionMilestones": {
    "ivna": [
      "在基廷面前替薇拉挡下第一句",
      "第一次把「同类」摆到台面上",
      "死航线里用手操纪律把船带过去"
    ],
    "doran": [
      "旧机组名单上的死亡记录（他只给一半解释）",
      "影子线路与机库里的加班饭",
      "给灰鸢左肩重做挂架"
    ],
    "nova": [
      "补齐三条航线的版本说明",
      "当着薇拉的面承认自己在打分",
      "报告里第一次写下「不确定」"
    ],
    "vera": [
      "第一次见到复位口令被使用",
      "第一次删掉自己报告里的一行",
      "把死航线的第二座锚点解码交给全船",
      "留下一截被剪断的侦测翼锁销（复位排在次日六点）"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch2_concord": {
      "chapter": "ch02",
      "title": "章末结果 · 归档的航道",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "死航线走通了。整段解码归进联合档案处，安全处的审核变成常驻条款，钉在渡鸦号名下。",
      "consequences": [
        "联合拿到第二座锚点的解码，矿站的补给表上添上了一条新核实的近路。",
        "基廷的权限从「审核」升成「经手」，他不再只是来查船的，他要跟着这条线走。",
        "薇拉在移交单上签了自己的编号，签字栏下面留着的那一行空白，被她自己划掉了。"
      ],
      "nextHook": "档案处会先看数据，再决定要不要保这艘船；而灰塔的观测点已经记住了渡鸦号过点的时间。",
      "continueHint": "第三章从「航线被联合归档、船上多了一名安全处少校」继续。",
      "continuesTo": "ch03"
    },
    "out_ch2_scarlet": {
      "chapter": "ch02",
      "title": "章末结果 · 两下闪灯",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "赤垣用一段不入图的暗路接走渡鸦号。那截航道从此有两个名字：台账上一个，跑船的人嘴里一个。",
      "consequences": [
        "赤垣拿到死航道的过点记录，十七个矿站里有五个开始按这条线排补给。",
        "铎兰的影子线路正式跑起来，他也第一次当着全体船员的面承认自己是哪一边的人。",
        "联合的图上是空白，赤垣的图上是实线——渡鸦号走在了两张图中间。"
      ],
      "nextHook": "赤垣的盟约保到下一次开火为止；而联合不会永远把一条近路写成空白。",
      "continueHint": "第三章从「船上有半张赤垣的图、联合的问号还没销掉」继续。",
      "continuesTo": "ch03"
    },
    "out_ch2_spire": {
      "chapter": "ch02",
      "title": "章末结果 · 被记下的通过",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "校准槽替渡鸦号标出航道，整段飞行都被观测。维斯特的对照组收到第一批实打实的过境数据。",
      "consequences": [
        "灰塔的观测表上，渡鸦号过点的每一秒都有编号。",
        "诺瓦在报告末尾亲笔写下「不确定」，随后签了名。",
        "薇拉在自己的第二份评估里没有写「可担保」，她写了「待复核」。"
      ],
      "nextHook": "观测局的兴趣不会停在一份数据上；下一次，他们要的会是能带走的东西。",
      "continueHint": "第三章从「船被灰塔登记为长期观测对象」继续。",
      "continuesTo": "ch03"
    },
    "out_ch2_neutral": {
      "chapter": "ch02",
      "title": "章末结果 · 原封不动",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "整段解码留在渡鸦号导航核心，三边只拿到各自看见的一截。航道通了，修机账单全摊在机库。",
      "consequences": [
        "航线数据锁进渡鸦号自己的导航核心，取数据的钥匙不在你身上。",
        "灰鸢的左肩挂架裂了，夜枭那片折在收位上的侦测翼还挂在架上等换销复位，两处都没有报损。",
        "基廷离舰时留下一份没写完的清单，他说下次再来的时候，清单就写满了。"
      ],
      "nextHook": "三边都看见了这条路的一小段，只有渡鸦号看见了全部——这件事本身就是一个倒计时。",
      "continueHint": "第三章从「三方都记着这条船、船上多了一道没报损的裂口」继续。",
      "continuesTo": "ch03"
    }
  },
  "nodes": {
    "c2_01": {
      "id": "c2_01",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "十六点十分解缆。左舷观察廊的舷窗结着薄霜，霜上有三道指甲划痕，两道早被袖口蹭糊。窗外两列锚点浮标一直铺到黑里，隔几秒闪一下。",
      "next": "c2_02"
    },
    "c2_02": {
      "id": "c2_02",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“二号机起飞前六项检查，十九分钟，够。”薇拉端着杯子看你，“你比我早四分钟。”",
      "next": "c2_03"
    },
    "c2_03": {
      "id": "c2_03",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她端的是从餐室带来的杯子，杯壁用记号笔写着“夜枭”，字比杯架上那排名字都小一号。杯子搁在长椅第三节，那节有道胶带补过的裂缝。",
      "next": "c2_04"
    },
    "c2_04": {
      "id": "c2_04",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“船长把出发前十分钟空出来了。”薇拉停了停，“你们平时拿这十分钟做什么？”",
      "next": "c2_05"
    },
    "c2_05": {
      "id": "c2_05",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你指指窗上三道线。她说在餐室听人讲过，有人每出港一次划一道；划到第三道，袖子一蹭，前两道就糊了。",
      "next": "c2_06"
    },
    "c2_06": {
      "id": "c2_06",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“三条线，三次出港。”薇拉凑近，鼻尖快贴上霜，“蹭掉就认不出了。为什么非划在这儿？”",
      "next": "c2_a1"
    },
    "c2_a1": {
      "id": "c2_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "六点二十，观察廊热闹起来。夜班端着杯子回住舱，白班打着哈欠往机库去；有人借过，有人争论早餐的腌菜还剩几块。窗外那排陪了半年的浮标慢慢后退。",
      "next": "c2_a2"
    },
    "c2_a2": {
      "id": "c2_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "长椅另一头坐着个地勤，拿小刀挑袜线。他朝薇拉杯上的字努努嘴，说还当是诺瓦写的：她给别人写名字总小一号，理由只一条，“大号字占地方”。",
      "next": "c2_a3"
    },
    "c2_a3": {
      "id": "c2_a3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我自己写的。伊芙娜让我写小点。”薇拉转转杯子，望向杯架，“十七只，只有三只写全名。短名字也只留一个字……大家都爱这么写？”",
      "next": "c2_a4"
    },
    "c2_a4": {
      "id": "c2_a4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "地勤笑一声，剪完线头走了。临走丢下一句：热水器今天第三次跳闸，谁最后用谁去拍一下；拍左边，别拍右边，右边会把开关拍松。",
      "next": "c2_a9"
    },
    "c2_a9": {
      "id": "c2_a9",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "走道那头果然响了一声。有人拍完热水器回来，甩着袖口的水说，左边拍好了；右边多响一声，把值夜的吓醒了。",
      "next": "c2_a10"
    },
    "c2_a10": {
      "id": "c2_a10",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“热水器我没查到。”薇拉说，“来之前设备资料全翻过。热水那页只写‘见舱室公告’。公告贴在餐室门后，得站那儿看，又不能撕走。”",
      "next": "c2_a5"
    },
    "c2_a5": {
      "id": "c2_a5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦从走道过来，两条细黑辫搭在橙红夹克前，脖子上挂满数据卡。见你们在窗边，她脚步慢了半拍，又照直走。手里那张卡写着三行数字，末行被涂掉过一回。",
      "next": "c2_a6"
    },
    "c2_a6": {
      "id": "c2_a6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“三份报告，今天。”薇拉望着诺瓦走远，“上个月还四份。难怪她在餐室说，报告比人多。”",
      "next": "c2_a7"
    },
    "c2_a7": {
      "id": "c2_a7",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "离解缆还有九小时五十分钟。薇拉把杯子往窗台一搁，先算窗口，再算检查，最后折成两班轮值的长度；算完，自己点了下头。",
      "next": "c2_a8"
    },
    "c2_a8": {
      "id": "c2_a8",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“九小时五十分钟。记着了。”薇拉端杯，“到时候别比我晚，我会记你一次。”\n她把剩水慢慢喝完，又看了眼窗上的线。",
      "next": "c2_07"
    },
    "c2_07": {
      "id": "c2_07",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你端着杯子靠窗，问她：这半年，有没有什么是她自己想要的？吃的、用的、一件想做的事，都算。",
      "next": "c2_08"
    },
    "c2_08": {
      "id": "c2_08",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“再说一遍？”\n你重复。薇拉把手从杯壁收回来，指尖在膝上并拢：“听见了。只是答不上来。”",
      "next": "c2_09"
    },
    "c2_09": {
      "id": "c2_09",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "窗外第三段，一枚浮标忽然灭了。两秒后重新亮起，暗了一档。她看了一眼，把杯子摆正，没作声。",
      "next": "c2_10"
    },
    "c2_10": {
      "id": "c2_10",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“以前领东西，我先查清单。”她说，“领什么、几号仓、谁签字，都照单来。你这么问，我得从头想。”",
      "next": "c2_11"
    },
    "c2_11": {
      "id": "c2_11",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你说往后有些事，得她自己定。她先点头，点得跟接命令一样利索；回过味来不对，又摇头。",
      "next": "c2_12"
    },
    "c2_12": {
      "id": "c2_12",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那我先想。想出来再告诉你。”\n薇拉把杯子转回自己面前，盯着杯底看了好一会儿。",
      "next": "c2_13"
    },
    "c2_13": {
      "id": "c2_13",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "system",
      "text": "“全体注意：霜环航道三段、七段、九段锚点浮标同时掉线。重复，三、七、九段同时掉线。所有岗位就位。”",
      "next": "c2_14"
    },
    "c2_14": {
      "id": "c2_14",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "六点五十，舰桥战术台亮起三张航图。主屏上，浮标编号逐段变灰，相邻几枚一并熄灭，间距越拉越开。不到半分钟，整条航道黑透。",
      "next": "c2_15"
    },
    "c2_15": {
      "id": "c2_15",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三、七、九全灭，四段断续。”伊芙娜按着台沿，“十七个矿站只剩六段补给线。原定穿第三段，换路。”",
      "next": "c2_16"
    },
    "c2_16": {
      "id": "c2_16",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“照掉线顺序，三、七、九、十三。”一张数据卡推进槽里，“隔着拔，没有一处相邻。有人掐着表，一枚一枚拆我们的路标。”",
      "next": "c2_17"
    },
    "c2_17": {
      "id": "c2_17",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“反应堆稳着，氧化剂够走原路。”机库那头扳手落地一响，铎兰接话，“要绕先报多几个钟头。还有，机库得给热水器留口气，它上周才修过，脾气比船长还大。”",
      "next": "c2_18"
    },
    "c2_18": {
      "id": "c2_18",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三条路都挤这一个槽。今晚二十一点开，潮流只倒九十分钟。接近段共用，早到槽外等，图上时长是出槽后的航程。”她敲亮中间线。\n“档案处旧线十一小时，三座电池旧标。赤垣段四小时，只给坐标，让我们追两下闪光。灰塔校准线七个半小时，每过一点报船名、位置、装载。”",
      "next": "c2_19"
    },
    "c2_19": {
      "id": "c2_19",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“先看这几个点，全是手打的。”诺瓦拖开赤垣线，“闪两下的可能是船，也可能只是石头。他们自己只进去过，没走完。后半段，得我们替着探。”",
      "next": "c2_20"
    },
    "c2_20": {
      "id": "c2_20",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“灰塔这条稳，航段数据要交观测局。”伊芙娜敲第三张图，“联合旧线出槽还要绕十一小时，穿两段封锁区，通行码未必拿得到。选一条。”",
      "next": "c2_b1"
    },
    "c2_b1": {
      "id": "c2_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "三条线刚铺开，诺瓦和铎兰先为四十分钟争起来。她按窗口算，他把氧化剂余量摊进去；两个人各举一张表，差点塞到对方鼻尖上。",
      "next": "c2_b2"
    },
    "c2_b2": {
      "id": "c2_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“差在残场修正。旧图算三次，一次十五分钟。”诺瓦圈出自己的数，“我测每次八分钟。用哪套现在定，窗口正往前走。”",
      "next": "c2_b3"
    },
    "c2_b3": {
      "id": "c2_b3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“用你的。三次都记下，给我带进泵房。”铎兰说，“里头听句话得靠吼。你们外头改数，记得叫我，省得我把一杯水吼干。”",
      "next": "c2_b4"
    },
    "c2_b4": {
      "id": "c2_b4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“写进我这张排班表，报数的人签名。”伊芙娜把表推近，“改航向一样。出事，带当时的数来见我。”",
      "next": "c2_b5"
    },
    "c2_b5": {
      "id": "c2_b5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦推出三张纸，右下角各留一块空白。没人先签，几只手同时去翻附页。签了名，方案就跟着档案走；将来追责，照这一笔一笔对。",
      "next": "c2_b6"
    },
    "c2_b6": {
      "id": "c2_b6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“第一张我的。”伊芙娜签完递笔，“第二张你签。第三张留空，给最后改线的人。”",
      "next": "c2_21"
    },
    "c2_21": {
      "id": "c2_21",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三座旧标型号我认得，修得了。”铎兰说，“先过去测电池。档案上挂着待核，连哪天勘的都没填。这也能叫档案。”",
      "next": "c2_choice_lane"
    },
    "c2_choice_lane": {
      "id": "c2_choice_lane",
      "kind": "choice",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影上三条航线各断一截。资料出自三处，日期各不相同，中间那段黑着，得自己补。",
      "choices": [
        {
          "id": "c2_lane_old",
          "label": "走档案处旧航线：槽外十一小时，三座浮标是联合自家设备，坏了能自己修。",
          "next": "c2_lane_a1",
          "reaction": "伊芙娜把通行码抄进战术台，抄完扣上笔帽。“这条路怎么坏，我们背得出。代价就是绕。”",
          "effects": [
            {
              "type": "flag",
              "key": "c2_lane_old",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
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
          "id": "c2_lane_red",
          "label": "接赤垣那段：槽外四小时，赌他们标的两下闪光。他们给坐标，我们给担保。",
          "next": "c2_lane_b1",
          "reaction": "机库那头传来铎兰一声笑，紧接着是工具箱合上的闷响。半张图亮上主屏，旁边多了他的维修标记。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_lane_red",
              "value": true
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
              "type": "trust",
              "who": "doran",
              "amount": 1
            }
          ]
        },
        {
          "id": "c2_lane_cal",
          "label": "用灰塔校准槽：槽外七个半小时。数据给他们，船留给我们。",
          "next": "c2_lane_c1",
          "reaction": "诺瓦调出观测局条款，指尖点在第二页中间那行，推到你面前。她没催，只把笔帽搁在纸角。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_lane_cal",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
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
    "c2_lane_a1": {
      "id": "c2_lane_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你把手指按在最上面那张图上。伊芙娜没问理由，低头抄旧航线的三个浮标编号，落笔比必要的速度慢了半拍。",
      "next": "c2_lane_a2"
    },
    "c2_lane_a2": {
      "id": "c2_lane_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“出槽后十一小时，两班轮。”伊芙娜说，“前班我坐，你接后班。一个人硬守到底，落地连呼号都想不起来，我见过。”",
      "next": "c2_22"
    },
    "c2_lane_b1": {
      "id": "c2_lane_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "你选中中间那条。铎兰把导航核心的影子线路接上主屏，第一根线从三号机库台钳底下牵上来，接口还缠着一圈没剪的胶带。",
      "next": "c2_lane_b2"
    },
    "c2_lane_b2": {
      "id": "c2_lane_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“出槽后四小时。先说好，得找着那两下闪光。找不着就退。回程氧化剂没富余，我不拿它熬汤。”",
      "next": "c2_22"
    },
    "c2_lane_c1": {
      "id": "c2_lane_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你选校准槽。灰塔条款三页，第二页中间一行被诺瓦用指甲划过：过点时间、舰体震动曲线、航线解码，全归观测局归档。",
      "next": "c2_lane_c2"
    },
    "c2_lane_c2": {
      "id": "c2_lane_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“看完了？那我提交。”诺瓦按下确认，“第二页那行我也嫌难看。可这一秒起，观测局开始收记录。”",
      "next": "c2_22"
    },
    "c2_22": {
      "id": "c2_22",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "路线定下不到四分钟，通信席摘下耳机：安全处交通艇申请靠泊，从观测站飞来得五个小时。登记备注只有一行，航段审核，随船。",
      "next": "c2_23"
    },
    "c2_23": {
      "id": "c2_23",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "左舷七号登舰口进来三个人：记录员、技术兵，和一个穿深蓝高领制服的中年男人。他先把那只没标记的灰色文件夹换到左手，戴黑手套的右手一直空着。",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_keating",
          "value": true
        },
        {
          "type": "flag",
          "key": "keating_onboard",
          "value": true
        }
      ],
      "next": "c2_24"
    },
    "c2_24": {
      "id": "c2_24",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“穆尔·基廷，联合安全处少校。”文件夹在桌角落稳，“航段审核、样本清点、档案移交，以后找我。航行指挥照旧归你们。”",
      "next": "c2_25"
    },
    "c2_25": {
      "id": "c2_25",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“审核归审核，指挥权留舰上。”伊芙娜没坐，手撑桌沿，“范围写清楚。”",
      "next": "c2_26"
    },
    "c2_26": {
      "id": "c2_26",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“可以，指挥不在这张表里。”基廷翻开文件夹，“我要 XR-07 封存或移交状态、船上样本活体记录、辅机序列人员接口台账。前两项按条令，末项按回收条款。每项编号都交到我这里。”",
      "next": "c2_27"
    },
    "c2_27": {
      "id": "c2_27",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三份副本滑到桌心，纸边对齐。你没急着伸手。薇拉的视线钉在台账首页，停得比读完一页该花的时间更久。",
      "next": "c2_28"
    },
    "c2_28": {
      "id": "c2_28",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“AU-11，辅机序列二期。上次接收命令，四十一天前。”基廷照着台账念，“登舰四小时内，我本人确认接口。拒绝也行，回执按不服从填。”",
      "next": "c2_29"
    },
    "c2_29": {
      "id": "c2_29",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我配合。”薇拉答得飞快，“请排在出发前。回执上……记‘配合’。”",
      "next": "c2_30"
    },
    "c2_30": {
      "id": "c2_30",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“她人员档在第三小队。”伊芙娜合上台账，推回半寸，“按机师流程办。要检查，先在我这张表签字。”",
      "next": "c2_31"
    },
    "c2_31": {
      "id": "c2_31",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“签。”基廷慢慢拧开笔帽，“卡列尔中尉，你签一字，我留一份。另外，XR-03 台账一起给我。你的接口更老，完好记录你也用得上。”",
      "next": "c2_c1",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c2_c1": {
      "id": "c2_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "技术兵搬进三只箱子，箱盖都贴着回收标。基廷翻到“辅机序列二期 AU-11”那页，整页转向你们，纸上只填了三行。",
      "next": "c2_c2"
    },
    "c2_c2": {
      "id": "c2_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“序列号、生产厂、检验章，三格全空。”基廷笔尖沿线滑下，“你收它时，发货的是谁？”",
      "next": "c2_c3"
    },
    "c2_c3": {
      "id": "c2_c3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“箱子跟机器一块送到，交接单上写‘无需检查’。是我签收的。那行字我记得清楚。”",
      "next": "c2_c4"
    },
    "c2_c4": {
      "id": "c2_c4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_v9_ch02_audit_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“签收是你，签发没人填。”基廷收回笔尖，“今天只登记，不追究。签发人查出来，再补这栏。”",
      "next": "c2_c5",
      "presentationScene": "commandroom"
    },
    "c2_c5": {
      "id": "c2_c5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_v9_ch02_audit_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他没问私事，声音也没抬高半格。桌子对面，伊芙娜一只手始终压在战术板边；门口铎兰没进来，铜色左前臂搭着门框。",
      "next": "c2_c6",
      "presentationScene": "commandroom"
    },
    "c2_c6": {
      "id": "c2_c6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_v9_ch02_audit_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“少校，那回收戳我天天擦。渡鸦号贴这戳的机器有三台，两台这会儿还在天上跑。开箱前，先认准是哪台盖的。”",
      "next": "c2_c7",
      "presentationScene": "commandroom"
    },
    "c2_c7": {
      "id": "c2_c7",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“那两台今天留原样，我登记。”基廷合上台账，“下回早些配合。多派两名检查员，船上多开两份饭，你们也麻烦。”",
      "next": "c2_c8"
    },
    "c2_c8": {
      "id": "c2_c8",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他垫好复写纸，把三份副本首页各抄一遍，字迹工整，抄完收笔。全程十一分钟，比船上人预想的快。",
      "next": "c2_32"
    },
    "c2_32": {
      "id": "c2_32",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影还亮着航线图，屋里没人看。铎兰靠着门框，铜色左前臂垂在身侧，手里捏一块干净白布。那布他只有进机修间前才用。",
      "next": "c2_33"
    },
    "c2_33": {
      "id": "c2_33",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三号机库归我。”铎兰说，“要查先报哪一格，我把零件腾开。装配一停，出港就得顺延，少校也得等。”",
      "next": "c2_34"
    },
    "c2_34": {
      "id": "c2_34",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“阿吉斯……旧销毁记录里有这个姓。”基廷多看他两秒，翻页，“今天先谈机库。”",
      "next": "c2_35"
    },
    "c2_35": {
      "id": "c2_35",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "他没解释，也没等人接话。文件夹翻过一页，纸角压住航线图一角，正盖在你们刚选的那条线上。",
      "next": "c2_36"
    },
    "c2_36": {
      "id": "c2_36",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“少校，看窗口表。”诺瓦推表，“今晚二十一点开槽，能过九十分钟。十六点十分解缆，接近四个半小时，留二十分钟进槽准备。”\n她点角落倒计时：“现在还剩八小时三十分。”",
      "next": "c2_37"
    },
    "c2_37": {
      "id": "c2_37",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“窗口我知道，也能让渡鸦号等下一次。”基廷扣上笔帽，“十七天后，补给表要空十一座矿站。”\n他推回台账：“所以接口确认先做完。”",
      "next": "c2_choice_orders"
    },
    "c2_choice_orders": {
      "id": "c2_choice_orders",
      "kind": "choice",
      "chapter": "ch02",
      "scene": "shot_v9_ch02_audit_table",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "八小时三十分挂在主屏角落，一跳一跳。桌上是三份待签副本，桌边是能留住整条船的人；航道那条槽，今晚只开九十分钟。",
      "choices": [
        {
          "id": "c2_ord_written",
          "label": "全按流程配合，每样都要书面回执，由伊芙娜签字。",
          "next": "c2_ord_a1",
          "reaction": "你把“书面回执”写进要求。伊芙娜看了你一眼，抽走回执联，塞进战术板夹层。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_orders_written",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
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
          "id": "c2_ord_ivna",
          "label": "让伊芙娜顶在流程前面，你盯死他的手。",
          "next": "c2_ord_b1",
          "reaction": "伊芙娜上前半步，正好隔在台账和你之间，把袖标那侧朝外。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_orders_ivna",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            }
          ]
        },
        {
          "id": "c2_ord_trade",
          "label": "许他优先阅读航线解码，换他今天不碰接口箱。",
          "next": "c2_ord_c1",
          "reaction": "基廷听完没立刻答。他笔尖在纸上停住，先看薇拉一眼，再看回你。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_orders_trade",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": -1
            }
          ]
        }
      ],
      "presentationScene": "commandroom"
    },
    "c2_ord_a1": {
      "id": "c2_ord_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“回执我签。”基廷翻过首页，“船上留副本。哪天问起来，纸上写谁就找谁。这条建议不用拿东西换。”",
      "next": "c2_ord_a2"
    },
    "c2_ord_a2": {
      "id": "c2_ord_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录员抄了两份回执，一份留船，一份进他的文件夹。纸上字迹一样整齐，哪份是给安全处看的，看不出来。",
      "next": "c2_38"
    },
    "c2_ord_b1": {
      "id": "c2_ord_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“先审我。我是她带队军官，接口更老，问题也多。预约先写我名字。”",
      "next": "c2_ord_b2"
    },
    "c2_ord_b2": {
      "id": "c2_ord_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷在预约栏写下 XR-03，搁笔：“两个都排。下午两点，医务舱。中尉可以到场，回答得她本人说。”",
      "next": "c2_38",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c2_ord_c1": {
      "id": "c2_ord_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“成交。今天不碰箱子。”基廷合上文件夹，“解码出来，原件给我。写什么我读什么，抄件不收。”",
      "next": "c2_ord_c2"
    },
    "c2_ord_c2": {
      "id": "c2_ord_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“原型数据直接进他的夹子。”诺瓦扣回笔帽，“行，我听见了。往后观测局也拿一份，你就知道它从哪儿转过去的。”",
      "next": "c2_ord_c3"
    },
    "c2_ord_c3": {
      "id": "c2_ord_c3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“接口确认暂缓。”她的视线停在那一行，“原因先空着。要补就写这儿；不补也空着。”",
      "next": "c2_38"
    },
    "c2_38": {
      "id": "c2_38",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "会散了。基廷的人往医务舱搬设备，伊芙娜去舰桥排班，铎兰回机库卸下灰鸢左肩替换件重新量。你把半页回执对折夹进值班本，纸角露在外面。",
      "next": "c2_39"
    },
    "c2_39": {
      "id": "c2_39",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出发倒计时挂在每间舱室墙屏上。再过两小时二十分，渡鸦号解缆；或者留在泊位，看十七座矿站的补给表一座一座被划掉。",
      "next": "c2_40"
    },
    "c2_40": {
      "id": "c2_40",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "医务舱的检查灯开得雪亮，隔帘只拉开一半。两床舱室塞不下椅子，技术兵把设备箱顶在耗材柜下，挡住半扇柜门。",
      "next": "c2_41"
    },
    "c2_41": {
      "id": "c2_41",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“两点整开始，只有十分钟。”伊芙娜站在帘边，手套已经戴好，“两点四十我接舰桥。解缆前班表还等我重排。”",
      "next": "c2_42"
    },
    "c2_42": {
      "id": "c2_42",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉坐到床沿，把右袖卷到肘上：“体表、接口，最后口令回执。第三步安全处念口令就触发，医护不用在场。”",
      "next": "c2_43"
    },
    "c2_43": {
      "id": "c2_43",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "右臂内侧的旧接口疤从肘弯排到腕口，一整列凹下去的小孔，边缘肤色浅一号。她撕开手背一角白胶布，又按了回去。",
      "next": "c2_44"
    },
    "c2_44": {
      "id": "c2_44",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“第一步，体表。”基廷笔尖沿检查项下移，“皮肤、关节、呼吸、瞳孔反应。技术兵，记。”",
      "next": "c2_45",
      "presentationScene": "medbay"
    },
    "c2_45": {
      "id": "c2_45",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "老监护仪接头对不上接口箱。技术兵翻出三个转接头，第三个才插进去，屏幕跳出一行“非标准设备”。监护仪没报警，那行字就挂在屏幕角落。",
      "next": "c2_46",
      "presentationScene": "medbay"
    },
    "c2_46": {
      "id": "c2_46",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“箱子改过。医疗口接不上，手工口能接。”薇拉盯着接头，“可医疗系统的复位帧，它不收。”",
      "next": "c2_d1",
      "presentationScene": "medbay"
    },
    "c2_d1": {
      "id": "c2_d1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "技术兵逐件把箱中物摆上检查床：耦合膏、校准片、打印流程手册。手册旧，边角起毛，第41页夹着一张用过的书签。",
      "next": "c2_d2",
      "presentationScene": "medbay"
    },
    "c2_d2": {
      "id": "c2_d2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“第七版，41页。”基廷摊开书，“医疗口、手工口分列。手工口由安全处直接触发，医护同意不作前提。触发后安全处签字。”",
      "next": "c2_d3",
      "presentationScene": "medbay"
    },
    "c2_d3": {
      "id": "c2_d3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“复位以后呢？她还要受影响六小时。”伊芙娜翻回那页，“谁看护？把这段补上。”",
      "next": "c2_d4",
      "presentationScene": "medbay"
    },
    "c2_d4": {
      "id": "c2_d4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“写我，穆尔·基廷。”他点了点那栏，“我签字负责。中尉，照这句记。”",
      "next": "c2_d5",
      "presentationScene": "medbay"
    },
    "c2_d5": {
      "id": "c2_d5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉自己把右臂摆到床沿，位置摆得很正，照手册上的示范。她手指没抖。抖的是技术兵手里的校准片，两只手才捏稳。",
      "next": "c2_47",
      "presentationScene": "medbay"
    },
    "c2_47": {
      "id": "c2_47",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“那走口令回执。”基廷翻到末页，念得慢，字与字之间空得一样长，“AU-11，归位。复述口令。”",
      "next": "c2_48",
      "presentationScene": "medbay"
    },
    "c2_48": {
      "id": "c2_48",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“归位。收到。”",
      "next": "c2_49",
      "presentationScene": "medbay"
    },
    "c2_49": {
      "id": "c2_49",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她比平时快了半秒。答完，两只手放上膝盖，指尖并齐。平时她总要摸杯子、胶布或者纸角，这会儿规规矩矩。基廷已经在看下一张。",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_reset_phrase_seen",
          "value": true
        }
      ],
      "next": "c2_50",
      "presentationScene": "medbay"
    },
    "c2_50": {
      "id": "c2_50",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“完成。”基廷敲了敲纸面，“接口响应正常，十一秒。照这个记。”",
      "next": "c2_d6",
      "presentationScene": "medbay"
    },
    "c2_d6": {
      "id": "c2_d6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "机器吐出两联打印纸，一联进基廷的文件夹，一联落在床上，纸还烫手。薇拉保持坐姿，两只手没离开膝盖。",
      "next": "c2_d7",
      "presentationScene": "medbay"
    },
    "c2_d7": {
      "id": "c2_d7",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“两联，时间戳都盖了。”基廷推来热的那联，“这份进船员档案，怎么保管你们定。我这份要完整带走。”",
      "next": "c2_d8",
      "presentationScene": "medbay"
    },
    "c2_d8": {
      "id": "c2_d8",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你拿起那联纸，热度透过指腹。机器在响，灯亮着，纸是热的，样样正常。只有坐在床沿的薇拉，还没动。",
      "next": "c2_51",
      "presentationScene": "medbay"
    },
    "c2_51": {
      "id": "c2_51",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_response_check",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“十分钟到。两点四十，舰桥见。”伊芙娜拉平袖口，拽紧手套，“交接带齐。今天迟到，补两份。”",
      "next": "c2_52",
      "presentationScene": "medbay"
    },
    "c2_52": {
      "id": "c2_52",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "门合上。技术兵蹲在设备箱边清点转接头，一格一个，铁碰铁，响得规矩。基廷在舱尾签字。帘子里只剩你、薇拉，和那张检查床。",
      "next": "c2_53"
    },
    "c2_53": {
      "id": "c2_53",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她保持那个姿势几秒。眼睛先动，先找门，再找耗材柜，最后才落到你身上。刚才那几秒，她没看这舱里的任何东西。",
      "next": "c2_54"
    },
    "c2_54": {
      "id": "c2_54",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "她的指尖在膝盖上蜷了一下。“刚才那张……写完了吗？”",
      "next": "c2_55"
    },
    "c2_55": {
      "id": "c2_55",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "你说没有。纸还捏在你手里，薇拉伸手抽过去，目光从行首扫到行尾，又倒回去重读一遍。第二遍还是那行字：“接口响应正常，用时十一秒。”",
      "next": "c2_56"
    },
    "c2_56": {
      "id": "c2_56",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“十一秒。”薇拉盯着纸面，又看一遍，像在等数字自己改口，“上次多两秒。”",
      "next": "c2_57"
    },
    "c2_57": {
      "id": "c2_57",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你问上次是什么时候。薇拉把纸折好按在膝上，没答。拇指沿着折线又压了一遍，把纸边压得服服帖帖。",
      "next": "c2_58"
    },
    "c2_58": {
      "id": "c2_58",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“只记时长，口令没录。这样好。”薇拉把纸按平，“那句话就留在刚才。”",
      "next": "c2_59"
    },
    "c2_59": {
      "id": "c2_59",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她放下袖子盖住疤，撑着床沿起身。你看见右手那圈白胶布上多了四个折角，横竖都是刚才那十一秒攥出来的。",
      "next": "c2_60"
    },
    "c2_60": {
      "id": "c2_60",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她没提那几秒，也没提谁看见。把坐皱的床单拉平，拿走那张还带热气的纸，先一步出门去写记录。",
      "next": "c2_61"
    },
    "c2_61": {
      "id": "c2_61",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你在门口站了一会儿。走廊另一头，安全处的人正把设备箱推进货舱，箱角包着黄胶带，轮子碾得地板嘎吱响。本来只容两人并行的走道被挤成一条缝，路过的人一个个侧身贴墙，谁也没抬头。",
      "next": "c2_62"
    },
    "c2_62": {
      "id": "c2_62",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "十六点十分，渡鸦号解缆。泊位灯从暖黄刷成冷白，缆桩一根接一根吐开，船身先向左压了半度，停了一拍，才真正滑出泊位。",
      "next": "c2_63"
    },
    "c2_63": {
      "id": "c2_63",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“距开槽还有四小时五十分。”倒计时跳上主屏，诺瓦把笔帽咬在嘴里，含混补了一句，“赤垣今天安静得反常。观测局刚问过一遍，校准槽，走不走？”",
      "next": "c2_64"
    },
    "c2_64": {
      "id": "c2_64",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“按计划走，握手不回。”伊芙娜盯着航向条，头也没抬，“二十一点入槽，你接手操。先回舱放东西，二十点四十到机库，把穿戴检查做完。别踩点。”",
      "next": "c2_65"
    },
    "c2_65": {
      "id": "c2_65",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "住舱走道只容两人并排，肩还得错开。墙边储物格贴满便签，边角卷起。她舱门开着，折叠床没收，床板翻成一张窄桌；薇拉盘腿坐在地板上，杯子搁在膝盖边，热气贴着杯沿打转。",
      "next": "c2_66"
    },
    "c2_66": {
      "id": "c2_66",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我到熄灯才上床，习惯了。”薇拉往旁边挪开半尺，掌心拍了拍地板，“坐这儿。地板不限重。”",
      "next": "c2_67"
    },
    "c2_67": {
      "id": "c2_67",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她格柜里只三样东西：停在零点的机械秒表、一卷白胶布、一条从肩章拆下来的名字条。三样摆成一条直线，间距几乎相等，跟量过一样。",
      "next": "c2_68"
    },
    "c2_68": {
      "id": "c2_68",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“洗干净了。”薇拉把腿边的杯子递过来，杯口朝上，杯壁还温着，“餐室说还到架子第二层。我等会儿送过去，顺便把领用簿上的钩划掉。”",
      "next": "c2_69"
    },
    "c2_69": {
      "id": "c2_69",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你让她留着用。薇拉低头看杯壁上那两个字，问得很实际：留着，算不算占用公共物资。",
      "next": "c2_70"
    },
    "c2_70": {
      "id": "c2_70",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那就留着。”薇拉把杯子收回去，又抬起头，“领用要不要记一笔？不记，下次盘点会差一只。”",
      "next": "c2_71"
    },
    "c2_71": {
      "id": "c2_71",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你说不用。她把杯子搁回膝上，食指在杯壁那两个字上按了按，直到字口被体温焐热。",
      "next": "c2_e1"
    },
    "c2_e1": {
      "id": "c2_e1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "走道尽头的洗衣间只有两台机器，手写排队表贴得歪歪扭扭，队尾已经排到明早。薇拉看了会儿那张表，问的却是另一件事：两套飞行服够不够换。",
      "next": "c2_e2"
    },
    "c2_e2": {
      "id": "c2_e2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“六小时一班，出汗得换，还要洗、要睡。”薇拉点着排班表，“我排了四十天，两套到第三十一天接不上。洗衣间再拖，我就得穿盐壳进驾驶舱，或者提前借。”",
      "next": "c2_e3"
    },
    "c2_e3": {
      "id": "c2_e3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你说机库架上有六套闲置旧飞行服，可以找铎兰。薇拉认真记下位置，又问：领的时候，要不要先跟原主人打声招呼？",
      "next": "c2_e4"
    },
    "c2_e4": {
      "id": "c2_e4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“明天先问铎兰，这套谁穿过。”薇拉说，“借来是要磨坏的，总得知道最后还给谁。”",
      "next": "c2_e5"
    },
    "c2_e5": {
      "id": "c2_e5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把白胶布卷成紧卷，塞进制服口袋，说明天去医务舱领新的。今天这卷中间撕不齐，贴上会翘边，按都按不平。",
      "next": "c2_e6"
    },
    "c2_e6": {
      "id": "c2_e6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“耗材柜第二格，我认得。”薇拉声音放得很轻，“今天去了三回。检查、取记录……还有一回，是你叫我去的。门槛都快让我踩平了。”",
      "next": "c2_e9"
    },
    "c2_e9": {
      "id": "c2_e9",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_v9_ch02_folded_suit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把两套飞行服摊在床上叠，折痕压得比配发时还直。叠到第二件，手停住了，问洗衣间能不能用热水：接口疤那一段最爱出汗，布料一潮就贴在疤上。",
      "next": "c2_e10",
      "presentationScene": "quarters"
    },
    "c2_e10": {
      "id": "c2_e10",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_v9_ch02_folded_suit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“疤不能泡。”薇拉捻起那截衣料，在指间搓了搓，“冷水总洗不净，疤边留一圈印。我想试温水，温一点就行。”",
      "next": "c2_e7",
      "presentationScene": "quarters"
    },
    "c2_e7": {
      "id": "c2_e7",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "舱壁上贴着三张前任留下的便签：夜里轻一点；这层通风口别堵；最后一张只写了“周三”两个字，没头没尾，胶带都黄了。",
      "next": "c2_e8"
    },
    "c2_e8": {
      "id": "c2_e8",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“周三……哪个周三？”薇拉凑近看了一会儿，“先贴着，也许过几天就知道。也可能只是忘了撕。”\n她把便签按回原位，还是偏左半寸。",
      "next": "c2_72"
    },
    "c2_72": {
      "id": "c2_72",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我还没去过沧澜。”薇拉忽然说，“重力一点零五个标准，比舰里重三成，街上常年湿。”\n她低头看鞋：“算过两遍。落地头几步得慢，不然会自己把自己绊倒。”",
      "next": "c2_73"
    },
    "c2_73": {
      "id": "c2_73",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你告诉她，湿街上还有两样味道躲不掉：雨水泡透的石头，港区铁轨的锈。薇拉点头记下，记进报告里那张不存在的一行。",
      "next": "c2_74"
    },
    "c2_74": {
      "id": "c2_74",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她翻亮墙上屏幕，冷光在舱顶胶带上切出一小块白。界面停在一份没交的报告上，光标卡在中间一栏，栏名是“评估对象观察”。",
      "next": "c2_75"
    },
    "c2_75": {
      "id": "c2_75",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把屏幕转正：“二十三点前要交的报告在这儿。有一行，我想去掉。”",
      "next": "c2_76"
    },
    "c2_76": {
      "id": "c2_76",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "屏幕转过来，她的指尖停在调出的原句旁：评估对象在口令期间在场，未离舱；指令结束后先查看受令者状态，未先查看记录。每个字都干得硌眼。",
      "next": "c2_77"
    },
    "c2_77": {
      "id": "c2_77",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“规定是发现偏离二十四小时内上报。今天这件也算。”薇拉指尖压在屏幕边，“要交的那份，我已经删了这行。想让你先看一眼。”",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_first_disobedience",
          "value": true
        }
      ],
      "next": "c2_78"
    },
    "c2_78": {
      "id": "c2_78",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你问为什么删。她手指停在屏幕边缘，离那行字半寸，始终没碰。",
      "next": "c2_79"
    },
    "c2_79": {
      "id": "c2_79",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“交上去，你就进复核名单。呼号旁添的那一笔，会留很久。”指腹压在屏边，压得发白，“我还想再看一天。你今天先看的是我……这点我还没想好怎么写。”",
      "next": "c2_80"
    },
    "c2_80": {
      "id": "c2_80",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "屏幕留在原处，她没替你按任何一个键。舱室窄得只够两个人并排坐，屏光从中间切过去，把地板分成冷白和暗灰两块。",
      "next": "c2_choice_log"
    },
    "c2_choice_log": {
      "id": "c2_choice_log",
      "kind": "choice",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "那行字还停在屏上。删不删，是她今天要交的答案；你接下来写什么，是另一份账。",
      "choices": [
        {
          "id": "c2_log_restore",
          "label": "让她写回去。不该由她替安全处省事，也不该由你替她扛。",
          "next": "c2_log_a1",
          "reaction": "光标移回原处，她一个字一个字敲回去，标点都没改。敲完问：“这算你的命令，还是我的记录？”你说：“都算。”",
          "effects": [
            {
              "type": "flag",
              "key": "c2_report_restored",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": -1
            }
          ]
        },
        {
          "id": "c2_log_keep",
          "label": "那行是她删的。这个决定留给她自己。",
          "next": "c2_log_b1",
          "reaction": "她点确认，保存。屏幕跳回目录，文件名停在正中，她盯着看了两秒才松手。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_report_deleted",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 2
            }
          ]
        },
        {
          "id": "c2_log_take",
          "label": "别碰那行。你在自己值班记录里把同一件事写下来。",
          "next": "c2_log_c1",
          "reaction": "你回舱取值班本，按时间写：口令、时长、你先查看薇拉的状态。写到此，合上本子。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_report_player_note",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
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
    "c2_log_a1": {
      "id": "c2_log_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“写回去了。安全处会从这儿注意到你。”薇拉把屏幕转正，“还要在这条船上飞，安全带扣法也记牢点。别给人递把柄，还递得这么整齐。”",
      "next": "c2_log_a2"
    },
    "c2_log_a2": {
      "id": "c2_log_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她按下发送。进度条走了四秒，报告从安全处独立通道出船，绕开渡鸦号所有终端。你到现在才明白，她的报告从来不进本舰网络。",
      "next": "c2_81"
    },
    "c2_log_b1": {
      "id": "c2_log_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“存好了。”薇拉关掉屏幕，指腹沿边缝按了一圈，把最后一点漏光也按灭，手才收回去。",
      "next": "c2_log_b2"
    },
    "c2_log_b2": {
      "id": "c2_log_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“二十三点前交的评估，不会有这行。”薇拉停了停，“明天他们核对，你也知道少了什么。别替我圆，也别替自己圆。”",
      "next": "c2_81"
    },
    "c2_log_c1": {
      "id": "c2_log_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把你的值班记录从头读到尾，在“先查看受令者状态”那一行停住。\n“这句……对。”她抬眼看你，“你当时先看的是我。”",
      "next": "c2_log_c2"
    },
    "c2_log_c2": {
      "id": "c2_log_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她保存、加密、上锁，自己的报告不到一分钟就收干净。你那页值班记录留在船上，纸角压平，没打算带走。",
      "next": "c2_81"
    },
    "c2_81": {
      "id": "c2_81",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "十九点五十，薇拉起身把折叠床放平。床板“哐”地落位，墙上前任留下的“夜里轻一点”便签震翘起一个角。",
      "next": "c2_82"
    },
    "c2_82": {
      "id": "c2_82",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“下午那十一秒，我不想再多一个人知道。”薇拉站在舱门口，手扶着门框，“中尉那边你看着办。定了告诉我，我照着做。”",
      "next": "c2_83"
    },
    "c2_83": {
      "id": "c2_83",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "走道尽头传来两声舱门开合。基廷的人换班，多出来三个人，夜路一下窄了半截，谁过都得侧肩。",
      "next": "c2_84"
    },
    "c2_84": {
      "id": "c2_84",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你手里攥着两件事：那道口令在她身上留下了什么，她今天删掉的又是哪一行。两件都能烂在两个人肚子里，也都能变成第三个人档案里的黑字。",
      "next": "c2_choice_tell_ivna"
    },
    "c2_choice_tell_ivna": {
      "id": "c2_choice_tell_ivna",
      "kind": "choice",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜两点四十接的舰桥，这会儿还在值勤。下一道口令落下来之前，能看懂这摊事的，多半只有她。",
      "choices": [
        {
          "id": "c2_tell_full",
          "label": "全告诉伊芙娜：十一秒、口令内容、接口箱，还有她删掉的那行。",
          "next": "c2_tell_a1",
          "reaction": "你敲开舰桥侧值班间。伊芙娜没问为什么，先问最具体的一条：“那十一秒里，谁在舱内？”",
          "effects": [
            {
              "type": "flag",
              "key": "ivna_suspects_vera",
              "value": true
            },
            {
              "type": "flag",
              "key": "c2_ivna_told_full",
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
          "id": "c2_tell_part",
          "label": "只说操作：口令、时长、接口箱改装。删掉那行留在船上。",
          "next": "c2_tell_b1",
          "reaction": "你讲到接口箱为止。伊芙娜听完看了你三秒，中间一句没插，搭在台面上的手指慢慢收拢。",
          "effects": [
            {
              "type": "flag",
              "key": "ivna_suspects_vera",
              "value": true
            },
            {
              "type": "flag",
              "key": "c2_ivna_told_part",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            }
          ]
        },
        {
          "id": "c2_tell_ask",
          "label": "先问她愿不愿说。她怎么答，你就怎么办。",
          "next": "c2_tell_c1",
          "reaction": "你退回门口问她。她想了两次呼吸那么久，说：“今天不说。以后我自己讲。”你记下，没替她改词。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_ivna_not_told",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 2
            }
          ]
        }
      ]
    },
    "c2_tell_a1": {
      "id": "c2_tell_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“十一秒，正常，安全处签了字。”伊芙娜在值班间摘下一只手套，压在台角，“她的接口台账从今天起我签。基廷要查，先来找我这个编号。”",
      "next": "c2_tell_a2"
    },
    "c2_tell_a2": {
      "id": "c2_tell_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "她把手套折进腰带，又叫住你：“下回先叫她，看能不能应。名字不应，就叫夜枭。她认这个呼号。先喊人，再拍门。”",
      "next": "c2_85"
    },
    "c2_tell_b1": {
      "id": "c2_tell_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“改装我看过了。”伊芙娜立在排班屏前，指节敲了敲那栏空白，“她的编号也刚核。辅机二期，签发人空着。”",
      "next": "c2_tell_b2"
    },
    "c2_tell_b2": {
      "id": "c2_tell_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她没追问剩下的。值班表上，薇拉的名字从二号机那栏被挪到她班次旁边，光标停了半秒才松开。明天起，两人同班。",
      "next": "c2_85"
    },
    "c2_tell_c1": {
      "id": "c2_tell_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“今天不说。”薇拉拿起杯子，杯底在掌心轻轻一磕，“以后我想讲，自己去找她。”",
      "next": "c2_tell_c2"
    },
    "c2_tell_c2": {
      "id": "c2_tell_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她走时轻轻带上门。三声脚步，只有一声落在金属缝上，另外两声都踩得很轻。她现在认得哪块板会响。",
      "next": "c2_85"
    },
    "c2_85": {
      "id": "c2_85",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十点十分，三号机库的挂灯还全亮着。铎兰把灰鸢左肩那块替换件卸下来，靠在工具箱边。夜枭已经推到隔壁检修位，右腿接口箱盖板敞着，四颗螺栓露在外面。",
      "next": "c2_86"
    },
    "c2_86": {
      "id": "c2_86",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这块后来换的，每回挨打都它先顶。”拇指在替换件上敲了两下，铛铛响，“今晚过槽，左侧多照看。老伙计刚替你扛完一回，别转头就当铁疙瘩使。”",
      "next": "c2_87"
    },
    "c2_87": {
      "id": "c2_87",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉蹲在夜枭右腿接口箱底下，手电咬在嘴里，小扭力扳手贴着螺栓一颗颗转。咔，咔，咔，咔。读数报得很轻，没人应，她照旧按顺序往下走。",
      "next": "c2_88"
    },
    "c2_88": {
      "id": "c2_88",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“三颗标准件。靠里这颗座面吃偏。”薇拉从箱底退出来，扳手搁回工具箱边，“受力朝上，孔沿有新磨痕。我再量一遍。”",
      "next": "c2_f1"
    },
    "c2_f1": {
      "id": "c2_f1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号起飞位那边吹来冷气，夹着金属磨热的腥味。铎兰把靠在工具箱边的左肩替换件搬上台钳，边角有两道焊痕，第二道更细，收得也利落。",
      "next": "c2_f2"
    },
    "c2_f2": {
      "id": "c2_f2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三年前白鹭半路断龙骨，货舱里那台旧机体跟着运回。”铎兰屈指敲了敲板边，铛的一声闷响，“这块是从它肩上拆的。到如今替两台机器挨过打，灰鸢算一台，另一台先不说。”",
      "next": "c2_f3"
    },
    "c2_f3": {
      "id": "c2_f3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉蹲回夜枭腿边，量第二颗螺栓的孔位。一遍，再一遍。数字记在手背胶布上，铅笔尖压得很重：差零点二毫米。",
      "next": "c2_f4"
    },
    "c2_f4": {
      "id": "c2_f4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“两次读数差零点二。我重测。”薇拉把量具贴紧，又读一遍。\n“孔还是偏。这圈新磨痕是螺栓吃偏力磨出来的。只拧紧，撑不久。”",
      "next": "c2_f5"
    },
    "c2_f5": {
      "id": "c2_f5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“底座换过，孔距不配还硬装，跟拿错号扳手一个下场，迟早滑牙。”铎兰看了看磨痕，“装得赶。位置给我留着，我取垫片把座面找平。”",
      "next": "c2_f6"
    },
    "c2_f6": {
      "id": "c2_f6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "说完他就去取垫片。工具箱第二格敞着，一张折了两折的打印纸露出个角，纸角上的打印头在灯下反了一点冷光。",
      "next": "c2_89"
    },
    "c2_89": {
      "id": "c2_89",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰的手伸进第二格。纸角印着档案处的打印头，底下那行日期比正文小一号，像怕被人先看见。",
      "next": "c2_90"
    },
    "c2_90": {
      "id": "c2_90",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "名单是六年前的旧机组表，按档案索引排得整整齐齐。其中一行写着：“旧飞行员档案，薇拉·厄兰，霜环外环，未归。”后面还有一列小字，被铎兰的拇指压住，正好是日期和处置结论。",
      "next": "c2_91"
    },
    "c2_91": {
      "id": "c2_91",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“夜枭那只箱子谁装的？”铎兰把纸压回原位，语气平得像在问午饭，“里头用过什么改件，你还记得吗？”",
      "next": "c2_92"
    },
    "c2_92": {
      "id": "c2_92",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“箱子跟机器一起到，交接单上写的是‘无需检查’。”薇拉扣上盖板，四颗螺栓对角拧紧，扳手咔了一声，“序号磨过，磨痕新。”",
      "next": "c2_93"
    },
    "c2_93": {
      "id": "c2_93",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰没再问。第二格推回去，锁扣转了两圈，这是他拔钥匙前的习惯。话题换得很硬，他问力矩扳手归哪格，薇拉答得一字不差。",
      "next": "c2_94"
    },
    "c2_94": {
      "id": "c2_94",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉去隔壁收手电。脚步声刚远，铎兰把第二格拉开一条缝，名单抽出半寸，只够你看一眼，随即又合上。",
      "next": "c2_95"
    },
    "c2_95": {
      "id": "c2_95",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“名单上一个名字，跟船上这位重了。”铎兰压着嗓子，指尖在第二格上点了点，“年份不对。先让我找原件。现在问她，她得当场答，咱俩手里只有半张纸，问急了只会把纸问没。”",
      "next": "c2_96"
    },
    "c2_96": {
      "id": "c2_96",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "他推着工具车往墙边走，铜色左手扶把，右手把名单塞回第二格。挂灯打下来，灰鸢左肩那块深色替换件被光从机体里挑出来，暗了一整档。",
      "next": "c2_choice_deadname"
    },
    "c2_choice_deadname": {
      "id": "c2_choice_deadname",
      "kind": "choice",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "第二格的锁扣下压着一份旧名单。离二十一点入槽不到一个小时，机库里只剩你、铎兰，还有一台左肩没装完的机体。",
      "choices": [
        {
          "id": "c2_dn_look",
          "label": "先查原始记录，暂时保密，核实后再告诉她。",
          "next": "c2_dn_a1",
          "reaction": "铎兰把钥匙揣回口袋，没给你。他说要查就他查：他的手比你的呼号好使，出了事也是他的第二格。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_deadname_look",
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
          "id": "c2_dn_seal",
          "label": "先封回去。等这趟飞完，船上少几个外人再说。",
          "next": "c2_dn_b1",
          "reaction": "铎兰把锁扣再转两圈，比刚才慢。他说头一回替一份纸拿主意，做得不算错。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_deadname_sealed",
              "value": true
            }
          ]
        },
        {
          "id": "c2_dn_ivna",
          "label": "把名单给我。我去找伊芙娜。",
          "next": "c2_dn_c1",
          "reaction": "铎兰没松手，先问了一句：“你要她帮着查，还是要她去挡？”他说这两个答案，走的是两条路。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_deadname_ivna",
              "value": true
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": -1
            }
          ]
        }
      ]
    },
    "c2_dn_a1": {
      "id": "c2_dn_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“六年前，霜环外环，旧飞行员档案。同名同姓，年份对不上。”铎兰把名单折回去，“原档没齐，先把话咽住。半张复印件不够，连塞牙缝都不够。”",
      "next": "c2_dn_a2"
    },
    "c2_dn_a2": {
      "id": "c2_dn_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "工具车推回墙角，他顺手按了一遍灰鸢左肩挂架的螺栓。你看见他的拇指又盖住“处置结论”那一列，连他自己都没读过。",
      "next": "c2_97"
    },
    "c2_dn_b1": {
      "id": "c2_dn_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“行，先封。”铎兰把钥匙在指间转了一圈，“位置记着。哪天有人查，得先把原件拿到手。复印件这玩意儿，翻脸比翻油锅快。”",
      "next": "c2_dn_b2"
    },
    "c2_dn_b2": {
      "id": "c2_dn_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "锁扣合紧，缝里不再露白纸角。钥匙挂回腰带，轻轻碰了铜色左小臂一下，叮的一声，很快被机库的排风扇吞了。",
      "next": "c2_97"
    },
    "c2_dn_c1": {
      "id": "c2_dn_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "你说让她帮着查。铎兰把名单对折，递得很慢。纸落到你手里，还带着第二格的凉气。",
      "next": "c2_dn_c2"
    },
    "c2_dn_c2": {
      "id": "c2_dn_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“她问哪来的，就说机库。剩下的我当面讲。”铎兰顿了顿，指节在裤缝上蹭掉机油，“她认得阿吉斯这个姓。”",
      "next": "c2_dn_c3"
    },
    "c2_dn_c3": {
      "id": "c2_dn_c3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“档案处旧机组名单。”伊芙娜把纸按在耗材柜上，逐行读完，指尖在‘霜环外环’那一行停了停，“先压下。落地我调原件，这张复印件只够带路。”",
      "next": "c2_dn_c4"
    },
    "c2_dn_c4": {
      "id": "c2_dn_c4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“纸我收着。”她折了四折，塞进制服内袋，“下次直接拿来。我能调原档，阿吉斯只有抄件。先把眼前这趟飞完。”",
      "next": "c2_97"
    },
    "c2_97": {
      "id": "c2_97",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十点四十，夜班第三遍广播响过，挂灯暗了一档。灰鸢和夜枭并排停在起飞位，灰鸢左肩那块深色替换件比机体本身还暗一档，像一块没长回去的旧伤。",
      "next": "c2_x1"
    },
    "c2_x1": {
      "id": "c2_x1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出港前最后一遍清点，从三号货舱压力门开始。门缝吐着冷气，压力表指针贴着绿区下沿，一抖一抖。",
      "variants": [
        {
          "requires": [
            "out_ch1_concord"
          ],
          "text": "三号货舱最深处的封存位空着，只剩一圈压痕和半条没撕净的封条。XR-07 和记录器一起被档案处交通艇接走，交接单副本贴在你舱门后，编号四位，前两位是档案处年份码。"
        },
        {
          "requires": [
            "out_ch1_scarlet"
          ],
          "text": "三号货舱最里头那具驾驶舱盖着两层帆布，清单上写“报废结构件：灰鸢左肩备件”。铎兰的影子线路从电源口接出去，接口缠的胶带颜色跟船上原装的不一样，一眼就能认出来。"
        },
        {
          "requires": [
            "out_ch1_spire"
          ],
          "text": "封存位已空，XR-07 随交通艇离了舰。本舰留下观测授权、只读链和本地终端。诺瓦的观测表多出三个点，其中一个正压在今天要走的槽口上。"
        },
        {
          "requires": [
            "out_ch1_neutral"
          ],
          "text": "封条完整，签名是你。钥匙放在制服内袋，昨天洗衣服后换了口袋，你摸了两遍才找到，位置比记忆里更靠里。"
        },
        {
          "requires": [
            "ending_concord"
          ],
          "text": "封存位空着，XR-07 已被档案处接走，交接单副本贴在你舱门后，编号四位。你伸手摸了摸那张纸，边角还新。"
        },
        {
          "requires": [
            "ending_scarlet"
          ],
          "text": "最里头那具驾驶舱盖着帆布，清单上写“报废结构件”。铎兰的影子线路从电源口接出来，胶带颜色跟船上原装的不一样。"
        },
        {
          "requires": [
            "ending_spire"
          ],
          "text": "驾驶舱随交通艇离舰，封存位空着。本地终端和观测授权留在船上，只读链还连着；诺瓦的观测表多出三个点。"
        },
        {
          "requires": [
            "ending_alone"
          ],
          "text": "封条完整，签名是你，钥匙在制服内袋。它在船上，也只在船上。"
        }
      ],
      "next": "c2_x2",
      "sceneIf": [
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "out_ch1_concord"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "out_ch1_spire"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "ending_concord"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "ending_spire"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_canvas_hold",
          "requires": [
            "out_ch1_scarlet"
          ]
        },
        {
          "scene": "shot_xr07_canvas_hold",
          "requires": [
            "ending_scarlet"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_sealed_hold",
          "requires": [
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_sealed_hold",
          "requires": [
            "ending_alone"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        }
      ],
      "presentationScene": "hangar"
    },
    "c2_x2": {
      "id": "c2_x2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "它被谁带走，又能给你留下什么，全看最后这遍清点。",
      "variants": [
        {
          "requires": [
            "out_ch1_concord"
          ],
          "text": "它不在了，你手里剩三样：交接单、会战记录器遥测抄件、查联合档案的编号。全是纸。放在安全处清单上轻飘飘，压到矿站冬天里，比钢板沉。"
        },
        {
          "requires": [
            "out_ch1_scarlet"
          ],
          "text": "影子线路今晚还能读它的电源分配表。铎兰说导不了航，却能指出哪段电流不稳；死航线前半段，吃的正好是这口。"
        },
        {
          "requires": [
            "out_ch1_spire"
          ],
          "text": "只读链仍连着本地终端。诺瓦能做一次航向对照，链上数据改不了。对照内容和时间都会留在观测局档案里，一条都抹不掉。"
        },
        {
          "requires": [
            "out_ch1_neutral"
          ],
          "text": "钥匙能开货舱门，舱里那台随时可以通电。麻烦在通电之后：它在船上，在你控制下，也在基廷清单第三行。三件事同时成立。"
        },
        {
          "requires": [
            "ending_concord"
          ],
          "text": "你剩下的是纸：交接单、遥测抄件、查联合档案的编号。它不在船上，却跟着这条航线的每一份清单走。"
        },
        {
          "requires": [
            "ending_scarlet"
          ],
          "text": "影子线路还能读电源分配表。铎兰说当不了导航，却能指出哪段电流不稳；前半段够用了。"
        },
        {
          "requires": [
            "ending_spire"
          ],
          "text": "本地终端的只读链还开着。诺瓦能借它做一次航向对照，数据改不了；对照内容和时间都会被观测局记档。"
        },
        {
          "requires": [
            "ending_alone"
          ],
          "text": "钥匙在你手里，货舱门随时能开。代价写在基廷清单第三行：这台东西，他一笔一笔都记着。"
        }
      ],
      "next": "c2_x3",
      "sceneIf": [
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "out_ch1_concord"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "out_ch1_spire"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "ending_concord"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "ending_spire"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_canvas_hold",
          "requires": [
            "out_ch1_scarlet"
          ]
        },
        {
          "scene": "shot_xr07_canvas_hold",
          "requires": [
            "ending_scarlet"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_sealed_hold",
          "requires": [
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_sealed_hold",
          "requires": [
            "ending_alone"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        }
      ],
      "presentationScene": "hangar"
    },
    "c2_x3": {
      "id": "c2_x3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜把处理办法压成几句，语速不快，每个字都落在纸面上。",
      "variants": [
        {
          "requires": [
            "out_ch1_concord"
          ],
          "text": "伊芙娜让把封存位编号再核一遍。少校查的是移交件，旁边多出来的旧封条，清干净。"
        },
        {
          "requires": [
            "out_ch1_scarlet"
          ],
          "text": "伊芙娜让影子线路照旧开，只准你和铎兰碰。外人问起，就说是照明电路。"
        },
        {
          "requires": [
            "out_ch1_spire"
          ],
          "text": "伊芙娜让数据链用完就断；诺瓦自己填对照记录，提交前把模板附加项再核一遍。"
        },
        {
          "requires": [
            "out_ch1_neutral"
          ],
          "text": "伊芙娜让钥匙放在你身上，有人问就答你保管；藏哪儿，别顺手告诉人家。"
        },
        {
          "requires": [
            "ending_concord"
          ],
          "text": "伊芙娜只交代三件事：封存位空了，编号再核，多出来的旧封条清干净。"
        },
        {
          "requires": [
            "ending_scarlet"
          ],
          "text": "伊芙娜让影子线路继续开着，只准你和铎兰动。外人问，就说是照明电路。"
        },
        {
          "requires": [
            "ending_spire"
          ],
          "text": "伊芙娜让数据链用完就断。诺瓦自己填对照记录，模板附加项再看一遍。"
        },
        {
          "requires": [
            "ending_alone"
          ],
          "text": "伊芙娜把钥匙交给你保管，叮嘱问就答，藏哪儿先别指。"
        }
      ],
      "next": "c2_x4",
      "sceneIf": [
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "out_ch1_concord"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "out_ch1_spire"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "ending_concord"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_empty_hold",
          "requires": [
            "ending_spire"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_canvas_hold",
          "requires": [
            "out_ch1_scarlet"
          ]
        },
        {
          "scene": "shot_xr07_canvas_hold",
          "requires": [
            "ending_scarlet"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_sealed_hold",
          "requires": [
            "out_ch1_neutral"
          ]
        },
        {
          "scene": "shot_xr07_sealed_hold",
          "requires": [
            "ending_alone"
          ],
          "forbids": [
            "out_ch1_concord",
            "out_ch1_scarlet",
            "out_ch1_spire",
            "out_ch1_neutral"
          ]
        }
      ],
      "presentationScene": "hangar"
    },
    "c2_x4": {
      "id": "c2_x4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷来核货舱清单，只站在门槛外，皮鞋尖没越过分界线。",
      "variants": [
        {
          "requires": [
            "out_ch1_concord"
          ],
          "text": "编号对上了，和移交单一致。基廷在那栏签了字，合起文件夹，说往后航线你们开，记录他继续抄。"
        },
        {
          "requires": [
            "out_ch1_neutral"
          ],
          "text": "清单这页空着，基廷记下了。他看了看压力门，说航线走完，再来看里面。"
        },
        {
          "requires": [
            "out_ch1_scarlet"
          ],
          "text": "三号货舱重量差一点，基廷先按误差记。现在查也行，落地再查也行；他说后者省事。"
        },
        {
          "requires": [
            "out_ch1_spire"
          ],
          "text": "本舰发出过一次握手，内容基廷看不到，时间看到了。他合起纸页，说落地把联络讲清楚，他归档。"
        },
        {
          "requires": [
            "ending_concord"
          ],
          "text": "编号和移交单一致，基廷签了。往后你们开船，记录他继续抄。"
        },
        {
          "requires": [
            "ending_scarlet"
          ],
          "text": "货舱重量差一点，基廷先按误差记。现在查，或落地再查，他都行。"
        },
        {
          "requires": [
            "ending_spire"
          ],
          "text": "本舰发出过一次握手。基廷看不到内容，看得到时间；落地讲清楚，他归档。"
        },
        {
          "requires": [
            "ending_alone"
          ],
          "text": "清单这页空着，基廷记下了。他说等航线走完，再进去看。"
        }
      ],
      "next": "c2_x5"
    },
    "c2_x5": {
      "id": "c2_x5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷没再追问。安全处的时间表把货舱检查排在落地之后，他把“之后”两个字咬得很慢，笔尖在表格上划了一条线。检查时间定在落地后。",
      "next": "c2_x6"
    },
    "c2_x6": {
      "id": "c2_x6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "压力门重新落锁，锁扣转两圈，第二圈更紧，老锁吃得发涩。走道广播已经念到出港检查最后一项。",
      "next": "c2_98"
    },
    "c2_98": {
      "id": "c2_98",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十一点整，渡鸦号切掉对外广播，扎进第三段和第四段之间的空白。主屏上没有航线，只有一条船自己算出来的虚线，每四十秒重算一次，重算时闪一下。",
      "next": "c2_99"
    },
    "c2_99": {
      "id": "c2_99",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "你接过手轮。陀螺罗盘正被锚点残场往左扯，读数一寸寸歪。自动航线每四十秒重算一次，每到那一下，船首自己往外偏。你得在它偏出去之前，先把手压死。",
      "next": "c2_100"
    },
    "c2_100": {
      "id": "c2_100",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“手操进槽。偏到一度半就修，别等两度。两度伤船。”伊芙娜贴在你右后方半步，眼睛盯着手轮，没看屏。",
      "next": "c2_101"
    },
    "c2_101": {
      "id": "c2_101",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“碎片不密，都在转。三个大的标好了。”诺瓦指尖戳在主屏上，“一号每分钟十一转，二号十七转。别追亮的，找它们之间的缝，穿过去。”",
      "next": "c2_102"
    },
    "c2_102": {
      "id": "c2_102",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“三号泵振动涨两格，我压着！”铎兰隔着泵声吼，铜色左手死死扣着阀轮，“外头省着那块肩板使，我这半双手真忙不过来！”",
      "next": "c2_103"
    },
    "c2_103": {
      "id": "c2_103",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "一块碎片从左前方擦过去。距离够远，反光还是把主屏划出一道白线，诺瓦骂了半句，手动标红。船身没抖。甲板下那层网先抖起来，震感从脚底一路爬上手轮。",
      "next": "c2_104"
    },
    "c2_104": {
      "id": "c2_104",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“你们过点记录的采样率是多少？”基廷站在战术台后，声音平得听不出起伏，“我要原始采样归档。航行日志可以后补。”",
      "next": "c2_105"
    },
    "c2_105": {
      "id": "c2_105",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“少校，坐下。每秒十二次，屏上有。”伊芙娜头都没回，“挡住诺瓦，我就请你去货舱等。”",
      "next": "c2_106"
    },
    "c2_106": {
      "id": "c2_106",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "虚线又跳，向右偏四十米，弹回一半。诺瓦叠图比对，两边偏差不在一处，方向正顺着锚点残场。她标出受扰段，让导航把这股拉力扣掉。",
      "next": "c2_107"
    },
    "c2_107": {
      "id": "c2_107",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“中段冷锚还留着热痕，早就不发信号了。”诺瓦圈住屏上那点暗斑，“得贴近读一次角度才能定线。读数窗九十秒，错过就得等下一个潮次。”",
      "next": "c2_108"
    },
    "c2_108": {
      "id": "c2_108",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“船不能停，停下就被残场推偏。”伊芙娜拉紧手套，“哪台能去？”",
      "next": "c2_109"
    },
    "c2_109": {
      "id": "c2_109",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“夜枭去。”薇拉已经站起来，“探测臂贴近能读热痕。入口给我留盏灯，我得拿它对方向。”",
      "next": "c2_110"
    },
    "c2_110": {
      "id": "c2_110",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“两机，双索。灰鸢，关自动，手操照入口。”伊芙娜接过手轮，“船我开。九十秒，盯紧读数和参照。”",
      "next": "c2_111"
    },
    "c2_111": {
      "id": "c2_111",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "铎兰一把扣紧你的安全带，皮带牙咬得咔响：“左肩这块只扛一次满推力，回来就换。夜枭分力用左手，探测臂不承重，出舱前再对一遍。”\n舱盖压下。他把罐头盒改的灯夹上挂点，拍亮：“六成电，够你照到槽口。别省着。”",
      "next": "c2_choice_handler"
    },
    "c2_choice_handler": {
      "id": "c2_choice_handler",
      "kind": "choice",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "九十秒读数窗即将开启。槽底那盏灯只照得出一条边，剩下三个参照全黑着。频道里四方同时亮起等待灯：联合、赤垣、灰塔，还有一个谁都不接的自选项。",
      "choices": [
        {
          "id": "c2_hd_concord",
          "label": "用档案处航段模板标定航道口：三组数据照流程进联合档案。",
          "next": "c2_hd_a1",
          "reaction": "基廷把模板推到诺瓦手边，回执上签自己的编号，字迹平得像尺子。整条联合频道只用了两行字，多一个字都不肯给。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_hd_concord",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": -1
            }
          ]
        },
        {
          "id": "c2_hd_scarlet",
          "label": "接赤垣临时信标：他们往槽口放灯，条件是要一份过点记录。",
          "next": "c2_hd_b1",
          "reaction": "赤垣只回一句：信标已闪，两短一长。铎兰在耳机里低声说那玩意儿他认得，手一拨，把频道让给诺瓦。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_hd_scarlet",
              "value": true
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
              "type": "trust",
              "who": "doran",
              "amount": 1
            }
          ]
        },
        {
          "id": "c2_hd_spire",
          "label": "用灰塔校准槽对准：观测窗口开出，数据归观测局。",
          "next": "c2_hd_c1",
          "reaction": "诺瓦调出观测局握手请求，按接受。动作干脆，拇指却在屏上多停了一拍，才收回去。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_hd_spire",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            }
          ]
        },
        {
          "id": "c2_hd_dark",
          "label": "谁都不接：点旧浮标电池改的罐头盒灯，自己给参照。",
          "next": "c2_hd_d1",
          "reaction": "铎兰骂了句“败家玩意儿”，又让你去试挂点边的灯。灯亮，他隔着频道报余电，提醒用罐头盒豁口对准槽口。",
          "effects": [
            {
              "type": "flag",
              "key": "c2_hd_dark",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": -1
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
    "c2_hd_a1": {
      "id": "c2_hd_a1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷把回执推回桌面，指尖压着第三栏：“三个标定点。第三个是估算，误差给它留了十一米。照模板飞。真出了事，模板、回执、误差说明，一起入档。”",
      "next": "c2_hd_a2"
    },
    "c2_hd_a2": {
      "id": "c2_hd_a2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "伊芙娜把模板甩到主屏角落，指尖点住那颗钉：“第四个点，我们自己量。诺瓦只做对照，航向听手轮。谁敢把船交给一张纸，先从我这儿过。”",
      "next": "c2_112"
    },
    "c2_hd_b1": {
      "id": "c2_hd_b1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "scarlet_voice",
      "text": "“渡鸦号，两短一长，左舷前方十八公里。”电台电流噼啪刮过，赤垣那边才续上，“过完发份记录。怕给我们看的就涂掉，我们要知道这路通不通。少拿糊弄人的玩意儿充数。”",
      "next": "c2_hd_b2"
    },
    "c2_hd_b2": {
      "id": "c2_hd_b2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“欠他们一份过点记录，记着。”伊芙娜盯住槽口，“先把船开过去。到了再交。活不过这九十秒，给谁记录都白搭。”",
      "next": "c2_112"
    },
    "c2_hd_c1": {
      "id": "c2_hd_c1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦敲下接通键，两栏计时一起跳成九十秒：“接上了。观测窗口跟读数窗一起开，从第一秒记到最后一秒。”她瞥了眼振动曲线，“舰体震动也会送过去。他们看这个，就能算出我们经不经打。”",
      "next": "c2_hd_c2"
    },
    "c2_hd_c2": {
      "id": "c2_hd_c2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "伊芙娜俯身把你的安全带又拽紧一格，金属扣咬死：“少让船掉块肉。图怎么评，是观测局的事；手轮在谁手里，我们说了算。”",
      "next": "c2_112"
    },
    "c2_hd_d1": {
      "id": "c2_hd_d1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“用挂架上那盏，我出舱前亲手夹的。六成电，撑十四分钟，一秒不多。”铎兰在频道里嚼着字，“罐头盒挡光，锡纸反光，丑得挺有脾气，但亮。嫌难看，下回自己掏钱买灯。”",
      "next": "c2_hd_d2"
    },
    "c2_hd_d2": {
      "id": "c2_hd_d2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“三个外部频道，全关。”伊芙娜拔掉一排插头，主屏暗下半边，“改目视。灰鸢举灯，夜枭对角。谁也别指望别人给路，自己领。”",
      "next": "c2_112"
    },
    "c2_112": {
      "id": "c2_112",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "出舱第四十一秒，冷锚读数还没起表。灰鸢在前，夜枭咬在左后十八米，两具机身压着同一条暗槽往里钻。两条牵引索从机库门两侧放出，各二百四十米，再放就抽槽壁。",
      "next": "c2_113",
      "presentationScene": "hangar"
    },
    "c2_113": {
      "id": "c2_113",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "槽壁是灰色碎石层，宽得能容下一条被拖过的河床。渡鸦号缀在身后三百米，舷侧琥珀灯排成一线，在残场里抖得快要散架。",
      "next": "c2_g1",
      "presentationScene": "battle"
    },
    "c2_g1": {
      "id": "c2_g1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "出舱检查照单走：一索张力，二索余量，两机十八米间距。薇拉报得干净利落，末了又添一条自己的：右后侦测翼锁销旷，展开位卡不住。",
      "next": "c2_g2",
      "presentationScene": "battle"
    },
    "c2_g2": {
      "id": "c2_g2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“四十一分钟前查出来的。锁销没来得及换。翼可能卡死，也可能自己折回收位，两种都留在架上。读数要补两度，先报你。”薇拉说完就闭嘴，没添一句道歉。",
      "next": "c2_g3",
      "presentationScene": "battle"
    },
    "c2_g3": {
      "id": "c2_g3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "“补。”你说。她应声“收到”，把锁销件号写进舱内记录板，大小写照足零件表，旁边标清位置。写完，笔帽咔地扣上。",
      "next": "c2_g4",
      "presentationScene": "battle"
    },
    "c2_g4": {
      "id": "c2_g4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“左前方在推偏，每秒十四米。”诺瓦的指尖在读数上连点两下，“现在补推力，先把横移顶住。返程还剩多少，等稳住再算。这会儿省油，待会儿就得省命。”",
      "next": "c2_g5",
      "presentationScene": "bridge"
    },
    "c2_g5": {
      "id": "c2_g5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢推进剂百分之六十八。手操十档，你推到三档：再猛，双索被拽偏；再软，残场把机身推回槽口。三档是地面训练磨得最多的一档，肌肉先替你选了。",
      "next": "c2_g6",
      "presentationScene": "battle"
    },
    "c2_g6": {
      "id": "c2_g6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“回舱对准中线。左边那盏警示灯坏了，别拿它当祖宗供着。”铎兰在频道里吼，背后泵房嗡鸣，“机库门开着，船还歪。我守泵，你们互相照着往里进。”",
      "next": "c2_114",
      "presentationScene": "hangar"
    },
    "c2_114": {
      "id": "c2_114",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“夜枭到位。预冷三十秒，读数窗等预冷完再开。”薇拉盯着冷锚的方向，目镜反着一点灰光，“正前方四百七十米。热痕偏暗，得压到三百米内才看得清。”",
      "next": "c2_115",
      "presentationScene": "battle"
    },
    "c2_115": {
      "id": "c2_115",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "你把工作灯打向航道口边。灰鸢左手探出去，抓住一截断梁，机械指逐节咬紧。扣到第二节，探照灯扫过去，黑暗里才亮出一条笔直的边。",
      "next": "c2_116",
      "presentationScene": "battle"
    },
    "c2_116": {
      "id": "c2_116",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_tethers",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“参照到位，预冷完成。九十秒冷锚读数，开始。”诺瓦嗓子绷紧，“零点偏左三度。夜枭补三度，照着参照走。别信眼睛，眼睛看到的是偏的。”",
      "next": "c2_117",
      "presentationScene": "bridge"
    },
    "c2_117": {
      "id": "c2_117",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二十五秒，一块巴掌大的碎片贴着夜枭右后擦过去，砸在背后侦测翼根部。闷响。两片翼都还在架上，没飞脱；右后那片往里咬死，锁销当场剪断，折进收位再也展不开。",
      "next": "c2_118"
    },
    "c2_118": {
      "id": "c2_118",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“右后推进掉了一路……我在转，每秒十四度。”频道里混进机体擦碰的杂音，薇拉压着呼吸，“还有六十五秒。帮我稳。读数不能断。”",
      "next": "c2_119"
    },
    "c2_119": {
      "id": "c2_119",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“灰鸢，去接她！手操！”伊芙娜喊完直接掐了频道台，没留半句商量的余地。",
      "next": "c2_120"
    },
    "c2_120": {
      "id": "c2_120",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "你松开灰鸢左手，机身顺着牵引索的张力甩出半圈。左肩前挂钩在灯下转出角度，咔地咬住夜枭胸口框架。撞击把你从座椅上顶起半寸，安全带又把人按回去，肋骨发闷。",
      "next": "c2_121",
      "presentationScene": "battle"
    },
    "c2_121": {
      "id": "c2_121",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“接住了。”三秒后，薇拉把探测臂一点点收回，“你左肩挂架在跳。收推力，手别松，让钩子吃稳。松了，我们俩一起进碎石带。”",
      "next": "c2_122",
      "presentationScene": "battle"
    },
    "c2_122": {
      "id": "c2_122",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "两机就这么别着劲往下读：她转，你扛。夜枭探测臂上三只镜头轮流切换，冷锚的热痕在她屏里从一条亮线缩成一个针尖大的点。谁都没空喊疼。",
      "next": "c2_123",
      "presentationScene": "battle"
    },
    "c2_123": {
      "id": "c2_123",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“船到中段，三号泵过红线两百转！”铎兰在底舱吼，扳手敲得铁管当当响，“我守着。外头要改主意就喊一声！热水那路能关，还能匀出点电来！”",
      "next": "c2_124",
      "presentationScene": "battle"
    },
    "c2_124": {
      "id": "c2_124",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“船首一度七，我压着。”伊芙娜双手压住手轮，手背青筋绷起，主屏上的船位一点点往中线挪，“灰鸢，再撑四十秒。船一退，你们就得拿背去蹭槽壁。”",
      "next": "c2_g7",
      "presentationScene": "bridge"
    },
    "c2_g7": {
      "id": "c2_g7",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第五十五秒，渡鸦号中段从左后方碾过。舷侧在残场里抖，抖得很匀，船底有人拿扳手一下一下敲同一串数。",
      "next": "c2_g8",
      "presentationScene": "battle"
    },
    "c2_g8": {
      "id": "c2_g8",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“灰鸢，索余量、姿态、灯角度，按顺序报。三个数，给我。”伊芙娜那边全是手轮转动的细响。",
      "next": "c2_g9",
      "presentationScene": "bridge"
    },
    "c2_g9": {
      "id": "c2_g9",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "你报出三个数。第二组刚落地，夜枭已经转到你背侧，探测臂从头顶扫过去，三秒一扫。她少了一路推进，机身却转得比你稳，稳得叫人牙痒。",
      "next": "c2_g10",
      "presentationScene": "battle"
    },
    "c2_g10": {
      "id": "c2_g10",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“读数剩三十四秒。热痕左偏，比原记录快。”诺瓦把声音压到很低，“冷锚自己在动，还是残场干扰，回来再拆。先跟住，修参照。”",
      "next": "c2_g11",
      "presentationScene": "bridge"
    },
    "c2_g11": {
      "id": "c2_g11",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_catch_nightowl",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我来修。你把灯端稳，我跟着光点补角度。”薇拉顿了一拍，“灯一晃，我这边也偏。别抖。”",
      "next": "c2_125",
      "presentationScene": "battle"
    },
    "c2_125": {
      "id": "c2_125",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第五十九秒，横向残流灌进槽来，先掀夜枭，再撞灰鸢。挂钩载荷翻倍，左肩板子短促地响了一声，金属裂声拖着尾巴往长里爬。",
      "next": "c2_126"
    },
    "c2_126": {
      "id": "c2_126",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢先向右歪，再整个人斜着砸向槽壁。牵引索绷成一根直线，也拉不回那个裂开的挂点。离碎石带只剩七十米，速度每秒十一米。",
      "next": "c2_127"
    },
    "c2_127": {
      "id": "c2_127",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我来顶。左手别再给力。”薇拉话没说完，夜枭的左机械手已经抬到肋部高度，五指张开。",
      "next": "c2_128"
    },
    "c2_128": {
      "id": "c2_128",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_left_push",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭左机械手撑住你肋部装甲，五指逐节扣紧，整条机械臂轰地发力。两机硬生生推开半个身位，你的索重新吃上劲；她借反作用弹出去，后背撞上一段浮标残骸，碎片四散。",
      "next": "c2_129",
      "presentationScene": "battle"
    },
    "c2_129": {
      "id": "c2_129",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“回你的索上！挂架裂了，收推力！”薇拉的声音带着撞击后的电流毛刺，“我还能读，剩十二秒。别过来。”",
      "next": "c2_130"
    },
    "c2_130": {
      "id": "c2_130",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "最后十二秒，频道里没人出声。三只镜头一起咬住那个光点，屏幕数字一格一格往下掉。槽壁碎石从两侧缓缓滑过，两扇门正要往中间合。",
      "next": "c2_131"
    },
    "c2_131": {
      "id": "c2_131",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“读到。方位三一七，仰角负四，距离三百一十二米。”\n薇拉盯着热痕看了两秒：“尾向往回拐，正常停机留下的。冷锚被人关掉了。”",
      "next": "c2_132"
    },
    "c2_132": {
      "id": "c2_132",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "三组数灌进导航核心，虚线第二点咔地钉死，那条一直乱跳的线头回拉直了。诺瓦把线锁住，权限只留船长和你，别人连查看都得先过两道口令。",
      "onEnter": [
        {
          "type": "flag",
          "key": "anchor_key_fragment_1",
          "value": true
        }
      ],
      "next": "c2_133"
    },
    "c2_133": {
      "id": "c2_133",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“线稳了，第二点钉住。”诺瓦把点按实，屏幕上跳出一行缺项，“解码只拿到一半：位置有了，锚里的东西没读到。要全套，得再凑到跟前看。”",
      "next": "c2_134"
    },
    "c2_134": {
      "id": "c2_134",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“先过中段。”伊芙娜把手轮转过两度，船首慢慢回正，“两机贴索跟船，收推力。我带。”",
      "next": "c2_135"
    },
    "c2_135": {
      "id": "c2_135",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号从两机中间挤过去，近得能看清左侧三个机库口依次亮灯。船首犁开一层碎石，碎片慢吞吞往两边退，硬是被船头拨出一条路。",
      "next": "c2_g12"
    },
    "c2_g12": {
      "id": "c2_g12",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "前头槽口放宽，出口段反倒更险。两侧碎石朝中间压，每秒两米，航道越挤越细，渡鸦号能走的那条安全带只剩一线。",
      "next": "c2_g13"
    },
    "c2_g13": {
      "id": "c2_g13",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“泵房水温六十度，还顶得住！”铎兰在频道里喊得破音，“再拖三分钟我就得开消防管。水先浇我，你们赶紧跟进来，别磨蹭！”",
      "next": "c2_136"
    },
    "c2_g14": {
      "id": "c2_g14",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "你带着两机扎进船尾右侧的空档。光柱在碎石上切出一条白线，尽头是渡鸦号第三机库口。门开了半扇，挂灯亮着，有人提前给你们留了位置。",
      "next": "c2_g15"
    },
    "c2_g15": {
      "id": "c2_g15",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“左机先，右机跟，间距十二米。”伊芙娜报得飞快，末尾添了一句，“慢进。铎兰那儿账够修了，别给他再添一笔。”",
      "next": "c2_g16"
    },
    "c2_g16": {
      "id": "c2_g16",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢先过门，锁扣咬合，液压声震得整条走道都在抖。夜枭跟进来时左侧蹭上门框，刮出一道白痕。四天后你再路过，一眼还认得出。",
      "next": "c2_140"
    },
    "c2_136": {
      "id": "c2_136",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“三号泵过红线两百四十转！”铎兰的嗓子压过机器轰鸣，“我守到出槽。现在不能减，少一转船就横给你看。等过了再喊我！”",
      "next": "c2_137"
    },
    "c2_137": {
      "id": "c2_137",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "槽口外，你们放出去的参照灯正在暗下去。",
      "variants": [
        {
          "requires": [
            "c2_hd_scarlet"
          ],
          "text": "槽口外，赤垣信标闪完最后一组两短一长，自己灭了。诺瓦后来算出那块电池只够四十分钟。他们先把能烧的都烧了。"
        },
        {
          "requires": [
            "c2_hd_spire"
          ],
          "text": "槽口外，观测窗口按秒关闭。灰塔在最后三秒追发请求：请保持姿态三秒采样。伊芙娜没回，直接带船出槽。"
        },
        {
          "requires": [
            "c2_hd_concord"
          ],
          "text": "槽口外，档案处模板在第三标定点偏出十一米。估算就是估算。你手操补回十一米，诺瓦在记录里单独标一行“现场修正”。"
        },
        {
          "requires": [
            "c2_hd_dark"
          ],
          "text": "槽口外，罐头盒灯烧到了底。熄灭前照出的最后一条边线，正好是你们要走的那段。六成电，十四分钟，一秒没多给。"
        }
      ],
      "next": "c2_138"
    },
    "c2_138": {
      "id": "c2_138",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "出槽最后二百米，三个外部参照全灭。诺瓦把航向交回你手里。你靠灰鸢工作灯和夜枭的两组角度，一寸一寸把船首掰回中线。手心里全是汗，操纵杆差点打滑。",
      "next": "c2_139"
    },
    "c2_139": {
      "id": "c2_139",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_exit",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“出槽。回收双索。灰鸢、夜枭，进机库。”伊芙娜吐出一口长气，声音松了半寸，“损伤回来再看，先过门。谁也别在半路掉链子。”",
      "next": "c2_g14",
      "presentationScene": "battle"
    },
    "c2_140": {
      "id": "c2_140",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_slot_exit",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "九十分钟大窗还剩七分十九秒。渡鸦号拖着两机、一船裂缝和一盏灭灯驶离死航线槽口。船尾的碎石慢慢合拢，把刚趟出来的路重新还给黑暗。",
      "next": "c2_141",
      "presentationScene": "battle"
    },
    "c2_141": {
      "id": "c2_141",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出槽二十分钟，状态板挂出一屏红字：灰鸢左肩挂架三处裂纹；夜枭右后侦测翼铰链咬死，锁销剪断，两翼仍在架上，折在收位，临时销别住，六点换销复位；一路推进离线，接口箱四颗螺栓松了一颗；三号泵超红线累计十一分钟，氧化剂余四成。",
      "next": "c2_142"
    },
    "c2_142": {
      "id": "c2_142",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“先挂待修单，铎兰接手。”伊芙娜翻到第二页，纸角敲了敲桌面，“安全处还在船上，机库贴什么他们都拍得到。裂纹先修完再报。把嘴闭紧，把手上的活干完。”",
      "next": "c2_143"
    },
    "c2_143": {
      "id": "c2_143",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“船是你们带过来的，我照写。”基廷合上那只灰色文件夹，边角对得整整齐齐，“现场经过记下，结论交上级审。用了谁的标，答应了什么，下一份清单逐项核。少一项，我再来问。”",
      "next": "c2_144"
    },
    "c2_144": {
      "id": "c2_144",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“出槽后航段两班轮值，到沧澜外圈前挨个休息。”伊芙娜摘下一只手套，指缝里勒出红印，“手操那段我写按现场判断。有人问，就照当时做的答。别替我圆，也别说多余的话。”",
      "variants": [
        {
          "requires": [
            "c2_lane_old"
          ],
          "text": "“出槽后还有十一小时，到沧澜外圈前两班轮休。”伊芙娜摘手套，“手操那段，我写按现场判断。问起来照当时做的答，别加戏。”"
        },
        {
          "requires": [
            "c2_lane_red"
          ],
          "text": "“出槽后还有四小时，到沧澜外圈前两班轮休。”伊芙娜摘手套，“手操那段，我写按现场判断。问起来照当时做的答，别多说。”"
        },
        {
          "requires": [
            "c2_lane_cal"
          ],
          "text": "“出槽后还有七个半小时，到沧澜外圈前两班轮休。”伊芙娜摘手套，“手操那段，我写按现场判断。问起来照当时做的答，别的不用提。”"
        }
      ],
      "next": "c2_145"
    },
    "c2_145": {
      "id": "c2_145",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "交班后，三号机库只留一盏挂灯。铎兰拖来两张凳子，把面桶架到台钳旁边，热水器居然撑住了，开关上多缠了一圈黑胶带，亮着电源灯。",
      "next": "c2_146"
    },
    "c2_146": {
      "id": "c2_146",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“挂架拆了，裂从第三个孔起的。”铎兰拿筷子敲了敲台面，“能修，得把整块左肩卸下来。先用备用件顶一天，颜色是不配套，凑合用着，总比拿胶带糊上去强。”",
      "next": "c2_147"
    },
    "c2_147": {
      "id": "c2_147",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“翼还在架上，铰链卡死，锁销剪断。”薇拉把断销和带印的铰链板摆上台角，摆得很正，“我想找撞它的那块碎片。知道怎么撞的，下次才躲得开。”",
      "next": "c2_148"
    },
    "c2_148": {
      "id": "c2_148",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "“留着。”你说。她这回没问公共物资，只把锁销和铰链板收进储物格，又伸手把格角那张卷边的空白便签压平，才关上门。",
      "next": "c2_149"
    },
    "c2_149": {
      "id": "c2_149",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把面桶往自己这边挪了半尺：“再来一点。”\n铎兰说这叫添饭。薇拉认真想了两秒：“按需要添，对吧？”筷子在桶沿上点了点，等着。",
      "next": "c2_150"
    },
    "c2_150": {
      "id": "c2_150",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“过红线十一分钟，算客气了。”铎兰往你碗里添一勺酱，酱汁挂住筷尖，“去年有人把扳手掉泵房，生生闹了四十分钟。今天好歹是为了带船出来，泵少受点冤气。”",
      "next": "c2_h1"
    },
    "c2_h1": {
      "id": "c2_h1",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "吃面吃到一半，铎兰从兜里摸出一把螺栓，按长短排在台面上，像摆一桌小菜。他说都是今天换下的，长短不同不能混装。混装过的机器他修过三回，回回都是别人装的。",
      "next": "c2_h2"
    },
    "c2_h2": {
      "id": "c2_h2",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“第三颗弯七度，还让扳手咬住，算识相。”铎兰挑起最短那根，在挂灯下转了转，“上月那根弯十九度，我锯了四十分钟，铜手都磨热了，它才肯松口。”",
      "next": "c2_h3"
    },
    "c2_h3": {
      "id": "c2_h3",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这根留着吧。”薇拉捏着螺栓，对着挂灯看弯曲的方向，“对着装配图，能看出当时往哪边拉。新件一装上去，就什么都看不出了。”",
      "next": "c2_h4"
    },
    "c2_h4": {
      "id": "c2_h4",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铎兰没笑。他把弯螺栓放进一只空盒，拿油笔在盒盖上写了两个字：“留着”。盒子推进工具箱第二格，跟那张折好的名单并排放好，位置一点没歪。",
      "next": "c2_h5"
    },
    "c2_h5": {
      "id": "c2_h5",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“又收一盒？”诺瓦端着空碗靠在门口，两条细辫垂在肩前，“我报告里刚写‘每季清理无用物’。你再添，回头床都得腾出来给螺栓睡。”",
      "next": "c2_h6"
    },
    "c2_h6": {
      "id": "c2_h6",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“这盒有用。”铎兰一巴掌拍上格门，铁皮咣当响，“你写你的报告去。真修到这儿，还得问我。我的工具箱，先留我的东西。”",
      "next": "c2_h13"
    },
    "c2_h13": {
      "id": "c2_h13",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "面吃完，铎兰按长短把螺栓装回三只盒子，最短那根单独搁在台钳底下。他说明天要用。至于用在哪，明天再讲，今天问也不说。",
      "next": "c2_h14"
    },
    "c2_h14": {
      "id": "c2_h14",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“六点装挂架，夜枭的翼换销、复铰链。”铎兰伸了个懒腰，关节咔咔响，“装好试三组载荷，两片翼当我面展开一遍。薇拉也来，她记数，我省得誊抄。谁迟到谁洗面桶。”",
      "next": "c2_h15"
    },
    "c2_h15": {
      "id": "c2_h15",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉摞起碗去洗，先问水在哪。铎兰朝架子努了努嘴：“架上，凉的。”她应了声“好”，比平时慢半拍，抱着碗走进挂灯照不到的暗处。",
      "next": "c2_151"
    },
    "c2_151": {
      "id": "c2_151",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“有人把我报告当课本了。”诺瓦拎着数据板晃进来，辫梢扫过门框，“第四条：不要用问题回答问题。抄三遍。第三遍连标点都给我留着。”",
      "next": "c2_152"
    },
    "c2_152": {
      "id": "c2_152",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“第一遍抄反了，写成‘不要回答被提出的问题’。第二遍改对。”薇拉把筷子并齐，摆在碗边，“可有些问题没听明白，我总得再问一句。”",
      "next": "c2_153"
    },
    "c2_153": {
      "id": "c2_153",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦扣下数据板，屏幕光在脸上晃了一下：“给你打分，算到最后还是拿不准。”\n“末尾写‘不确定’，放进正式那份。我盯着这三个字，愣了半分钟，重写都没舍得删。”",
      "next": "c2_154"
    },
    "c2_154": {
      "id": "c2_154",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铭牌灯把三个人的影子压在灰鸢左肩上。面桶见了底，铎兰说明天修挂架，诺瓦重抄报告，薇拉把那截锁销断面夹在指尖下，量到毫米，记进小本。",
      "next": "c2_155"
    },
    "c2_155": {
      "id": "c2_155",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“面是我煮得难吃，你俩也真敢剩。”铎兰扣上桶盖，盖子没扣严，又补了一巴掌，“碗洗了搁架。热水器关了，只剩凉水，省着点手。明早还要摸扳手呢。”",
      "next": "c2_156"
    },
    "c2_156": {
      "id": "c2_156",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "次日两点，观察廊空着。窗上三道旧线还在，第二道被谁的袖子蹭得更糊了。你在最下面添了一道，很短，像怕惊动谁。",
      "next": "c2_157"
    },
    "c2_157": {
      "id": "c2_157",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“第四道。”薇拉看着新划的线，指尖停在离玻璃一寸的地方，“今天绕了这么大一圈，也算一趟？”",
      "next": "c2_h7"
    },
    "c2_h7": {
      "id": "c2_h7",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她回餐室端回两只杯子，一只放自己手边，一只递给你。杯壁上的呼号是别人代写的，字大得离谱，占了半面，像怕人认不出来。",
      "next": "c2_h8"
    },
    "c2_h8": {
      "id": "c2_h8",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“字这么大，难怪占地方。”\n她把杯子递过来，目光在杯底停了停，又低头看自己那只杯子上蚂蚁大的小字。",
      "next": "c2_h9"
    },
    "c2_h9": {
      "id": "c2_h9",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "“诺瓦写的。”你说。她“嗯”了一声，说只借一天。随后一板一眼报出今天做的三件事：在储物格上写自己的名字，留下剪断的锁销，在值班表上把自己挪到了另一列。",
      "next": "c2_h10"
    },
    "c2_h10": {
      "id": "c2_h10",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“换班是中尉排的。她说同班方便照看。”薇拉双手捧着杯子，“我核过了，两个人检查的时间正好接上，没占船上的便宜。”",
      "next": "c2_h16"
    },
    "c2_h16": {
      "id": "c2_h16",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "走道尽头传来轻响，通风口里那片松铁皮在抖。船在巡航，声音隔着很匀的间隔落下，匀得人忍不住跟着默数。",
      "next": "c2_h17"
    },
    "c2_h17": {
      "id": "c2_h17",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“今天安静点。”薇拉侧耳听了一会儿通风口，“这声是铁皮在抖。昨天三号泵更闷，隔着地板都往耳朵里钻。”",
      "next": "c2_h18"
    },
    "c2_h18": {
      "id": "c2_h18",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你问她怎么分得出来。她说记了三周：值班时记一次，睡前再记一次，后来不记也分得出。她给这本事起了个名叫“长在耳朵里的表”，说完自己抬手碰了碰耳垂。",
      "next": "c2_h11"
    },
    "c2_h11": {
      "id": "c2_h11",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "窗外浮标停在半亮，没再暗下去。你问她换到别人那一列会不会不习惯。她盯着浮标看了两秒，说“习惯”这东西她本来就没有，顿了顿，又补一句：还没到那种时候。",
      "next": "c2_h12"
    },
    "c2_h12": {
      "id": "c2_h12",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“下次换班，叫我一声。”薇拉说得很轻，眼睛没离开窗外，“我怕睡过头。”",
      "next": "c2_158"
    },
    "c2_158": {
      "id": "c2_158",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_frost_marks",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那我也划一道。”她伸出食指，在你那道线右边一点划了道浅痕，两道线没碰上。收回手，她低头看指腹上沾的霜，白印慢慢化开。",
      "next": "c2_159",
      "presentationScene": "ship_rail"
    },
    "c2_159": {
      "id": "c2_159",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_frost_marks",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "舷窗外，往沧澜去的那列浮标逐枚亮起，亮到一半停住，等指令。热水器在走道那头响了两声，第二声落下后，还慢悠悠飘着一点白汽。",
      "next": "c2_160",
      "presentationScene": "ship_rail"
    },
    "c2_160": {
      "id": "c2_160",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_frost_marks",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“下次回来，还到这儿。”薇拉说得很慢，指腹在窗沿上蹭了蹭，“我想看今天这两道，哪道留得久。”",
      "next": "c2_161",
      "presentationScene": "ship_rail"
    },
    "c2_161": {
      "id": "c2_161",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "shot_c2_frost_marks",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你没替她答。两个人就那么站着，直到交班铃响。她先从长椅上拿起杯子往前走，到了拐角停了一步，回头等你跟上。",
      "next": "c2_162",
      "presentationScene": "ship_rail"
    },
    "c2_162": {
      "id": "c2_162",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "天亮前，诺瓦把死航线解码整理成九页正式文件：过点时间、残场偏差、两机出舱记录、末组读数，一项不少。副本去向写在首页。首页只有一行字，写得比正文都大。",
      "next": "c2_route_tail"
    },
    "c2_route_tail": {
      "id": "c2_route_tail",
      "kind": "dialogue",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "首页那一行，写着这份文件的去处。一笔下去，九页纸就有了主。",
      "variants": [
        {
          "requires": [
            "c2_hd_concord"
          ],
          "text": "副本经档案处模板通道交联合，原件留船。基廷在文件夹里写收件编号，首位是船舷号。从今往后，这条近路上有联合的名字。"
        },
        {
          "requires": [
            "c2_hd_scarlet"
          ],
          "text": "副本按赤垣要求发到信标备用频道，涂掉两处频率，保留全部过点时间。铎兰把发送记录抄在便签上，贴回铜臂，拍了拍。"
        },
        {
          "requires": [
            "c2_hd_spire"
          ],
          "text": "副本经观测局归档端口送出，回执上印着“样本编号 V-27”。你在船名、呼号之后，又记下观测局给这条航线的新号，墨水还没干。"
        },
        {
          "requires": [
            "c2_hd_dark"
          ],
          "text": "这回没有副本。九页全锁进本舰导航核心，取出要船长和值班军官两把钥匙。前一页那行只写了两个字：“留船”。"
        }
      ],
      "next": "out_ch2_neutral",
      "nextIf": [
        {
          "requires": [
            "c2_hd_concord"
          ],
          "next": "out_ch2_concord"
        },
        {
          "requires": [
            "c2_hd_scarlet"
          ],
          "next": "out_ch2_scarlet"
        },
        {
          "requires": [
            "c2_hd_spire"
          ],
          "next": "out_ch2_spire"
        }
      ]
    },
    "out_ch2_concord": {
      "id": "out_ch2_concord",
      "kind": "chapterOutcome",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch2_concord",
          "value": true
        }
      ],
      "text": "联合档案处把这条槽路命名“渡鸦近路”，编号直接用本船舷号。基廷的审核没结，人从检查变成了常驻。下一份清单更长，这一份已经装订入册，封皮压得平平整整。",
      "outcomeId": "out_ch2_concord",
      "continuesTo": "ch03"
    },
    "out_ch2_scarlet": {
      "id": "out_ch2_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch02",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch2_scarlet",
          "value": true
        }
      ],
      "text": "赤垣频道没道别，只回了五个外环矿站落点坐标。他们已经按这条线排好了补给。渡鸦号走的是一条联合图上没有的路，路的尽头有人守着灯等。",
      "outcomeId": "out_ch2_scarlet",
      "continuesTo": "ch03"
    },
    "out_ch2_spire": {
      "id": "out_ch2_spire",
      "kind": "chapterOutcome",
      "chapter": "ch02",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch2_spire",
          "value": true
        }
      ],
      "text": "灰塔把航线写成“V-27 样本”，观测记录连三号泵超红线十一分钟都记得清清楚楚。诺瓦在报告末尾留下“不确定”三个字。那是整份文件里唯一没有解释的地方。",
      "outcomeId": "out_ch2_spire",
      "continuesTo": "ch03"
    },
    "out_ch2_neutral": {
      "id": "out_ch2_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch02",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch2_neutral",
          "value": true
        }
      ],
      "text": "九页文件锁进导航核心，两把钥匙分给两个人。灰鸢左肩的裂纹还在，夜枭折在收位的侦测翼还挂在架上。六点换销复位，装完当众展开一次。两样都没报损，维修单压在台钳下，等一个能开口的早上。",
      "outcomeId": "out_ch2_neutral",
      "continuesTo": "ch03"
    }
  }
};

export default CHAPTER;
