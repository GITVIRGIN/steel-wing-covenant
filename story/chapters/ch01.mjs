// 钢翼盟约 — 第一章 · 霜环锚地（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 1,
  "id": "ch01",
  "nodeIdPrefix": "c1_",
  "title": "第一章 · 霜环锚地",
  "badge": "第一章 · 完整",
  "status": "complete",
  "entry": "c1_01",
  "nextChapter": "ch02",
  "contentTarget": {
    "mainPathCjk": 13000,
    "note": "一条主干路径 13,000–14,500 个中文可读字符；实际值见 contentActual 与同目录 ch01-notes.json。"
  },
  "contentActual": {
    "mainPathCjk": 14289,
    "corpusCjk": 20538,
    "nodes": 314,
    "decisions": 9,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch01-selfcheck.mjs（临时自检脚本，非交付物）：按引擎语义（requires / nextIf / variants / 选项顺序 / effects）从 c1_01 有界遍历；主干路径只统计该路径上真正显示过的节点文本、选项文案与选项反应，语料总量统计全章节点文本、变体、选项与反应。CJK 判定与 catalog.mjs 的 countingMethod 相同（表意文字区间 3400-4DBF / 4E00-9FFF / F900-FAFF）。",
    "routeWitness": {
      "mainPath_allFirstAvailable": 14289,
      "ending_concord": 14161,
      "ending_scarlet": 14335,
      "ending_spire": 14178,
      "ending_standing_alone": 13870,
      "minimumWitnessedPath": 13870
    },
    "note": "四个章末结果各有一条见证路径，最短的一条 13,870 个 CJK 字符，最长 14,335，四条都在 13,500–14,500 区间内。可达性是「节点 × 影响分支门的旗标」的有界状态搜索（本次 445,237 个状态，上限 2,000,000，未触上限），不是穷尽证明。"
  },
  "decisions": [
    "c1_choice_injector",
    "c1_choice_wing",
    "c1_choice_trust",
    "a1_choice_wreck",
    "a2_choice_order",
    "ivna_choice",
    "doran_choice",
    "nova_choice",
    "b1_choice_commit"
  ],
  "outcomeNodeIds": [
    "ending_concord",
    "ending_scarlet",
    "ending_spire",
    "ending_standing_alone"
  ],
  "scenes": [
    "hangar",
    "battle",
    "hold",
    "medbay",
    "workshop",
    "messhall",
    "ship_rail",
    "shot_intro_graykite_features",
    "shot_intro_nightowl_full",
    "shot_c1_egret_approach",
    "shot_c1_mothership_lock",
    "shot_c1_hook_bite",
    "shot_c1_nightowl_measure",
    "shot_c1_dual_lever",
    "shot_c1_xr07_reveal",
    "shot_c1_release_return_post_reveal",
    "shot_c1_hatch_lift",
    "shot_c1_xr07_hold",
    "shot_c1_ivna_port",
    "shot_c1_shoulder_service",
    "shot_intro_graykite_full",
    "shot_intro_nightowl_features",
    "shot_c1_release_return_pre_reveal",
    "hangar_docked",
    "shot_v9_ch01_cup",
    "shot_v9_ch01_rail_buoys"
  ],
  "linearOrder": [
    "c1_01",
    "c1_02",
    "c1_03",
    "c1_04",
    "c1_05",
    "c1_06",
    "c1_07",
    "c1_choice_injector",
    "c1_ch_inj_sign",
    "c1_ch_inj_sign_b",
    "c1_ch_inj_report",
    "c1_ch_inj_inspect",
    "c1_ch_inj_inspect_b",
    "c1_ve_01",
    "c1_ve_02",
    "c1_ve_03",
    "c1_ve_04",
    "c1_va_01",
    "c1_va_01_b",
    "c1_va_01_c",
    "c1_va_02",
    "c1_va_02_p",
    "c1_va_02_b",
    "c1_choice_wing",
    "c1_ch_wing_lead",
    "c1_ch_wing_check",
    "c1_ch_wing_joke",
    "c1_ve_05_j",
    "c1_ve_05",
    "c1_ve_05_p",
    "c1_ve_06",
    "c1_08",
    "c1_nv_01",
    "c1_nv_02",
    "c1_09"
  ],
  "companionMilestones": {
    "ivna": [
      "登机前的两条规矩与那双手套",
      "医务舱：锁骨下的接口与三种处理方式",
      "章末：担保人一栏、留舰观察与四个落点"
    ],
    "doran": [
      "违规改装单与签字",
      "工具箱第二格、导航核心的影子线路与共犯凭证",
      "章末：白鹭的假清单与四个落点"
    ],
    "nova": [
      "登机前按进座舱接口的数据卡",
      "观察廊：忠诚度表、那句「不可采集」与四个落点",
      "章末：灰塔要的是活体读数"
    ],
    "vera": [
      "登机前报到：报编号比报名字熟练",
      "右腿接口箱的第一次提问与「跟住左翼」",
      "会战：一次真正的分歧（探测臂不能顶，机械手可以）",
      "下班：餐厅里的第一个位置、观察廊与一卷胶布",
      "章末：四段互不相同的落点"
    ]
  },
  "endings": {},
  "outcomes": {
    "ending_concord": {
      "chapter": "ch01",
      "title": "章末结果 · 归队",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "XR-07 封进联合档案库，点数、签字、落锁。伊芙娜从“待评估样本”改成“留舰观察”，担保人一栏是你的呼号。",
      "consequences": [
        "白鹭和灰鸢都活着回来了，联合把这次锚地事故写成「处置得当」，顺手抹掉了白鹭货单上的一个编号。",
        "伊芙娜留在渡鸦号上，但她的档案从「样本」变成「留舰观察」，代价是你的档案上多了一句「需长期留意」。",
        "「曦尔计划」这个编号第一次出现在正式文件里，档案处删不掉，只能盖住。"
      ],
      "nextHook": "阿吉斯这个姓为什么会出现在销毁记录上？铎兰的义肢下面还压着什么，第二章会有人去翻。",
      "continueHint": "第二章从「船还在联合序列里，但你的档案不干净、伊芙娜的编号被人翻过」继续。",
      "continuesTo": "ch02"
    },
    "ending_scarlet": {
      "chapter": "ch01",
      "title": "章末结果 · 不落账的钥匙",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "当夜记录压进渡鸦号底账，XR-07 锁死在三号货舱。铎兰接回影子线路，霜环航路多出一道图上找不到的缝。",
      "consequences": [
        "安全处检查官带走的是一份干净、完整的假清单；铎兰的工具箱第二格第二天少了一层。",
        "十七个外环矿站里有两个开始回话，渡鸦号的呼号第一次出现在赤垣的收件名单上。",
        "伊芙娜读完了你那份有七句话是假的证词，把它折好收进兜里，随后换了一副新手套。"
      ],
      "nextHook": "赤垣答应「先不动这条船」，可盟约这种东西只保到下一次开火。",
      "continueHint": "第二章从「船少了一次安全检查、多了一条不写进图里的航线」继续。",
      "continuesTo": "ch02"
    },
    "ending_spire": {
      "chapter": "ch01",
      "title": "章末结果 · 不可采集",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "XR-07 的神经桥接记录换来伊芙娜栏里的四个字：不可采集。驾驶舱当夜吊上交通艇，编号栏空着。",
      "consequences": [
        "灰塔的无人母舰解除了对渡鸦号的锁定，但航线图上多了三个长期观测点。",
        "伊芙娜读到报告时只说了两个字：「交易。」她没有谢你。",
        "你的呼号第一次被写进灰塔的长期观测档案，诺瓦在备注里给这一栏留了空白。"
      ],
      "nextHook": "灰塔要活体读数，联合要归档，赤垣要航道：下一次，三边缺的会是同一件东西。",
      "continueHint": "第二章从「航线图上多了三个观测点、船上有人被写进长期观测档案」继续。",
      "continuesTo": "ch02"
    },
    "ending_standing_alone": {
      "chapter": "ch01",
      "title": "章末结果 · 三方皆空",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "XR-07 封进三号货舱，封条签着你的呼号，钥匙在你兜里。三边谁也没拿到，渡鸦号把三方一次得罪干净。",
      "consequences": [
        "检查官在证词上盖了「待核实」，带走一份不完整的清单，临走前多看了你两秒。",
        "伊芙娜、铎兰、诺瓦各自提出了处置方案，也各自被你按下了；铎兰当着你的面把第二格的锁焊死。",
        "从这一夜起，渡鸦号要独自承担封存驾驶舱的后果，担保和补给都得另找办法。"
      ],
      "nextHook": "钥匙在你身上。下一章会有人为它来敲你的舱门，而敲门的可能不止一个人。",
      "continueHint": "第二章从「三方都得罪了、船只能靠自己、钥匙在你口袋里」继续。",
      "continuesTo": "ch02"
    }
  },
  "nodes": {
    "c1_01": {
      "id": "c1_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号机库的闸门只抬了半扇，冷气贴地钻出来，把你手里的准入证吹得翻了个面。\n桁架深处有人拿扳手敲装甲，两下，停一停，再两下。广播念到第十七个备件号，三号机位的标牌才在雾里露头。",
      "next": "c1_02"
    },
    "c1_02": {
      "id": "c1_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "准入证今早刚塑封，边角还带着热。姓名栏下面一行小字：预备机师，第三小队，呼号待定。\n值班军士从兜里扯出黄胶带，刺啦两声贴住两张表，油笔一划：{callsign}。“记牢。”他抬了抬下巴，“频道里喊到，别让人等第二遍。”",
      "next": "c1_03"
    },
    "c1_03": {
      "id": "c1_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：呼号 {callsign}，登记确认。三号起飞位，窗口四分钟。\n底噪里停了一拍，又补一句：升降机刚换油管，低速试运行。扶稳，等平台停靠。",
      "next": "c1_04"
    },
    "c1_04": {
      "id": "c1_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_ivna",
          "value": true
        }
      ],
      "text": "“伊芙娜·卡列尔，第三小队指挥。”\n检查单在她手里卷出了毛边，她顺手夹进腋下，左肩白袖标压得笔直：“起飞走左舷，机动听舰桥口令。”\n一副手套砸进你怀里：“戴上。上面结霜，抓不牢就摔。”",
      "next": "c1_05"
    },
    "c1_05": {
      "id": "c1_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她转身去够挂架上的扳手，领口滑开了一线。锁骨下面那道旧疤笔直，四角各留一个对称的小孔，像有东西在那里扣过很多年。\n你还没看第二眼，她已经把领子拉平，扳手在掌心敲了两下，去对下一颗螺栓。",
      "next": "c1_06"
    },
    "c1_06": {
      "id": "c1_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_graykite_full",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_doran",
          "value": true
        }
      ],
      "text": "“铎兰·阿吉斯。灰鸢今天归你飞。”\n他右眉那道断口疤一挑，铜色左前臂在工装裤上蹭了蹭，额前赭红布巾歪到一边：“先说好，这铁疙瘩脾气比我还倔。”",
      "next": "c1_v7_graykite_parts"
    },
    "c1_07": {
      "id": "c1_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_graykite_features",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "改装单是手写的，字丑，数清楚：进气温度上限抬一档，喷口寿命少三分之一。落款空着，等你填呼号。\n按联合条令第一章第四节，这张纸这会儿该进碎纸机。机库那台碎纸机上周坏了，维修单还压在它自己底下。",
      "next": "c1_choice_injector",
      "presentationScene": "hangar"
    },
    "c1_choice_injector": {
      "id": "c1_choice_injector",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他咬着笔帽等你，铜手指在台面上敲了半拍。起飞位那头，伊芙娜敲了两下表壳：还剩两分钟。",
      "choices": [
        {
          "id": "ch1_sign",
          "label": "签。垫着膝甲落下呼号，纸折两折塞进胸口：“飞完这趟，我自己去补备案。”",
          "next": "c1_ch_inj_sign",
          "reaction": "他抽回签好的那页，对折，压在工具箱盖下，抬手把箱盖拍得砰砰响。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "signed_injector",
              "value": true
            }
          ]
        },
        {
          "id": "ch1_report",
          "label": "拿改装单去找伊芙娜：“这项改装还缺一份备案。”",
          "next": "c1_ch_inj_report",
          "reaction": "她扫了一遍，在末尾落了四个字：下不为例。纸塞回铎兰胸前，没留商量的缝。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "reported_injector",
              "value": true
            }
          ]
        },
        {
          "id": "ch1_inspect",
          "label": "蹲下，照改装单亲手查三段喷口。",
          "next": "c1_ch_inj_inspect",
          "reaction": "你报出三处要复紧，又报一处扭矩过头。铎兰吹了声口哨，把扭矩扳手递过来。\n等你收手，广播已经催第二遍。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "self_inspected",
              "value": true
            },
            {
              "type": "flag",
              "key": "delayed_scramble",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_inj_sign": {
      "id": "c1_ch_inj_sign",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“明天，明天补。”他接回笔夹到耳后，铜指节在你膝甲上敲了一声，“这几个数我认，出毛病找我。先活着飞回来，别的账慢慢算。”",
      "next": "c1_ch_inj_sign_b"
    },
    "c1_ch_inj_sign_b": {
      "id": "c1_ch_inj_sign_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "队尾，伊芙娜扫了那张纸一眼，没吭声，只把手套往上提了一格。",
      "next": "c1_ve_01"
    },
    "c1_ch_inj_report": {
      "id": "c1_ch_inj_report",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“行，规矩人。”铎兰接回单子折好，塞进工具箱最里格，锁扣咔哒一响，“回头别说我没收过。”",
      "next": "c1_ve_01"
    },
    "c1_ch_inj_inspect": {
      "id": "c1_ch_inj_inspect",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜回头看你两秒，表壳在指节下转了半圈：“快点。”",
      "next": "c1_ch_inj_inspect_b"
    },
    "c1_ch_inj_inspect_b": {
      "id": "c1_ch_inj_inspect_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你晚了九十秒。",
      "next": "c1_ve_01"
    },
    "c1_ve_01": {
      "id": "c1_ve_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_nightowl_full",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "隔壁停机位蹲着一台陌生机子：比灰鸢矮一头，肩宽得多，哑光灰绿涂装，关节和替换件全是裸金属。\n右臂是一整条探测臂，末端没有手，也没有枪，细得像把尺；左手机械指节却厚实得很。",
      "next": "c1_v7_nightowl_arms"
    },
    "c1_ve_02": {
      "id": "c1_ve_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_nightowl_full",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_vera",
          "value": true
        }
      ],
      "text": "“薇拉·厄兰。第三小队二号机，夜枭。辅机序列二期，AU-11。”\n报完编号，她双手贴住裤缝，视线落在你身后三米。半秒后补上一句：“请多指教。”",
      "next": "c1_ve_03",
      "presentationScene": "hangar"
    },
    "c1_ve_03": {
      "id": "c1_ve_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜从挂架后绕出来，瞥一眼她重缝的名字带：“白线换掉，远处反光。”\n走出两步又停：“缝之前，把底下旧印拆干净。有人问旧部队，你准备怎么答。”",
      "next": "c1_ve_04"
    },
    "c1_ve_04": {
      "id": "c1_ve_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“白线，交接前换。”\n薇拉应完，摸了摸名字带，旧印边缘发黑。指尖顺缝线摸到头，她低声重复：“换深色的。”",
      "next": "c1_va_01"
    },
    "c1_va_01": {
      "id": "c1_va_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "地勤缺两人，联合检查改由双机自己过。你和薇拉站到灰鸢左肩下，把挂耳托架四颗螺栓逐颗过了一遍。\n第三颗拧出来，她没说话，只举到灯下。牙距比另三颗粗，后配的。",
      "next": "c1_va_01_b"
    },
    "c1_va_01_b": {
      "id": "c1_va_01_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“型号拿错了。”她翻过螺栓，把端面编号朝你，“库存箱也得重新分。谁分的，谁签字。”",
      "next": "c1_va_01_c"
    },
    "c1_va_01_c": {
      "id": "c1_va_01_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你们从备件箱底翻出两颗同型螺栓，换掉旧件。到第四颗，扳手卡在半圈。薇拉俯身看孔沿，取出量规：孔位偏两毫米。",
      "next": "c1_va_02"
    },
    "c1_va_02": {
      "id": "c1_va_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“左肩挂耳四颗。两颗非标换掉，第四颗孔位偏两毫米，力矩上七成。”\n薇拉收好量规，抬头：“机修长那边我去报？”",
      "next": "c1_va_02_p"
    },
    "c1_va_02_p": {
      "id": "c1_va_02_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“我来说。”你把手电照向那颗拧不到底的螺栓。",
      "next": "c1_va_02_b"
    },
    "c1_va_02_b": {
      "id": "c1_va_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“好。”她还盯着螺栓，“牵引时它受力最大。孔位这样，先变形的是第四颗。”",
      "next": "c1_choice_wing"
    },
    "c1_choice_wing": {
      "id": "c1_choice_wing",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "广播开始催起飞。她立在登机梯下，手扶梯栏，等你先开口。",
      "choices": [
        {
          "id": "ch1_wing_lead",
          "label": "“跟住我左翼，其余照手册来。”",
          "next": "c1_ch_wing_lead",
          "reaction": "她点一下头，角度标准，鞋跟一并。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "vera_wing_lead",
              "value": true
            }
          ]
        },
        {
          "id": "ch1_wing_check",
          "label": "“右腿那只箱子后加的吧？你自己查过吗？”",
          "next": "c1_ch_wing_check",
          "reaction": "她低头看接口箱，再抬头看你，手在箱扣上停住。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "vera_box_asked",
              "value": true
            }
          ]
        },
        {
          "id": "ch1_wing_joke",
          "label": "“铎兰说，新人得先请机库喝一轮合成咖啡。”",
          "next": "c1_ch_wing_joke",
          "reaction": "挂架后有人笑出声，半途憋住。铎兰扭头看工具柜，肩膀还在抖。",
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
              "key": "vera_joke_failed",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_wing_lead": {
      "id": "c1_ch_wing_lead",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“收到，左翼。”她推着梯子走半步，又回头，“这是队里的规矩？手册没写。”",
      "next": "c1_ve_05"
    },
    "c1_ch_wing_check": {
      "id": "c1_ch_wing_check",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“没拆过。交接单写无需检查。”她低头看，“落地我拆。拆坏了……我赔。”",
      "next": "c1_ve_05"
    },
    "c1_ch_wing_joke": {
      "id": "c1_ch_wing_joke",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“丫头，次序不对。”铎兰在挂架后笑出了声，“先骂我一句，再谈请客。合成咖啡那味儿，不骂人咽不下去。”",
      "next": "c1_ve_05_j"
    },
    "c1_ve_05_j": {
      "id": "c1_ve_05_j",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“先骂，再请。”薇拉认真想了想，语气像在核对条款，“改装单那事……算已经骂过了吧？”",
      "next": "c1_ve_05"
    },
    "c1_ve_05": {
      "id": "c1_ve_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_nightowl_full",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "variants": [
        {
          "requires": [
            "vera_wing_lead"
          ],
          "text": "她逐项核完，翻到背面添了一行：跟住左翼。写完把笔帽按紧。"
        },
        {
          "requires": [
            "vera_box_asked"
          ],
          "text": "她核完检查单，望向夜枭右腿接口箱。视线停了两秒，扣带又紧了一格。"
        },
        {
          "requires": [
            "vera_joke_failed"
          ],
          "text": "她核完检查单，末行写得慢了些。写完扣上笔帽，朝铎兰那边看了一眼。"
        }
      ],
      "text": "她回到机位，把检查单末几项逐项核完，笔尖停过的地方都打了小勾。",
      "next": "c1_ve_05_p",
      "presentationScene": "hangar"
    },
    "c1_ve_05_p": {
      "id": "c1_ve_05_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "variants": [
        {
          "requires": [
            "vera_wing_lead"
          ],
          "text": "“我们队有这规矩。上机，飞的时候照这个来。”"
        },
        {
          "requires": [
            "vera_box_asked"
          ],
          "text": "“不用赔。先看清里面是什么，看完喊我。”"
        },
        {
          "requires": [
            "vera_joke_failed"
          ],
          "text": "“算，已经挺给他面子了。”"
        }
      ],
      "text": "“上机。广播催第三遍了。”",
      "next": "c1_ve_06"
    },
    "c1_ve_06": {
      "id": "c1_ve_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "起飞广播第三遍。夜枭引擎先醒，声音压在机库的噪声底下，闷闷的。\n她已坐进座舱，舱盖没合。挂架扳手被一把收走，地勤开始撤轮挡。这套动作今早已经练过一遍。",
      "next": "c1_08"
    },
    "c1_08": {
      "id": "c1_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "system",
      "text": "警报。机库顶红灯逐节朝甲板亮过去，桁架上的扳手震得磕了两下。\n广播：全员一级战备。锚地外出现不明舰影，重复，不明舰影。白鹭号正在解缆。",
      "next": "c1_nv_01"
    },
    "c1_nv_01": {
      "id": "c1_nv_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "你把自己扣进灰鸢座舱。液压杆升到一半，挂架后有人敲了两下玻璃。\n一个穿橙红飞行夹克的女人从阴影里探身，两条细辫垂在肩前，脖子上挂着一串空白数据卡。",
      "next": "c1_nv_02"
    },
    "c1_nv_02": {
      "id": "c1_nv_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_nova",
          "value": true
        }
      ],
      "text": "“{callsign}？对上了。诺瓦·岑，灰塔观测局。”她把一张卡按进座舱侧接口，“清单上天再讲。频道叫我观测员，真名进记录，回去又得写接触报告，今天写够了。”\n液压杆继续升，她退回挂架阴影。",
      "next": "c1_09"
    },
    "c1_09": {
      "id": "c1_09",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "升降机把灰鸢顶出舱口，耳里气压一响，紧跟着什么都听不见的两秒。\n白鹭号正在解缆：外环老运输船，四个外挂货位只空了两个，船身左压，左舷先往下沉。两百公里外，浮标 AN-14 已灭灯十九分钟。",
      "next": "c1_10",
      "presentationScene": "battle"
    },
    "c1_10": {
      "id": "c1_10",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“第三小队，跟我。分守白鹭两侧，队形别散。”\n“等它过锚点，再撤。”",
      "next": "c1_10_b",
      "presentationScene": "battle"
    },
    "c1_10_b": {
      "id": "c1_10_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "伊芙娜又切进来：“{callsign}，压队尾。白鹭读数不对，立刻叫我。”",
      "next": "c1_11",
      "presentationScene": "battle"
    },
    "c1_11": {
      "id": "c1_11",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "scarlet_voice",
      "onEnter": [
        {
          "type": "flag",
          "key": "heard_scarlet_hail",
          "value": true
        }
      ],
      "text": "“赤垣解放阵线，靛字队。渡鸦号，你们舱里那口棺材什么来路，不用我念了。”\n“让开航道。只取那一件，其余货不碰。”",
      "next": "c1_12",
      "presentationScene": "battle"
    },
    "c1_12": {
      "id": "c1_12",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "他用报航向的平常语气说完，频道静了两秒。\n主屏上紧跟着多出第三个信号：从极轨切入，速度不快，姿态稳得不像来打仗。",
      "next": "c1_13",
      "presentationScene": "battle"
    },
    "c1_13": {
      "id": "c1_13",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“他说得像看过货。”诺瓦敲着键盘，“{callsign}，我这儿倒有张清单。可惜半张被黑笔涂了。猜猜他们最怕谁看见？”",
      "next": "c1_13_b",
      "presentationScene": "battle"
    },
    "c1_13_b": {
      "id": "c1_13_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "你切回编队频道：“谁涂的？”",
      "next": "c1_13_c",
      "presentationScene": "battle"
    },
    "c1_13_c": {
      "id": "c1_13_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“你专挑最贵的问。这答案比灰鸢值钱。”键盘停了一下，“先把船救回来。我告诉你是哪边动的笔。”",
      "next": "c1_14",
      "presentationScene": "battle"
    },
    "c1_14": {
      "id": "c1_14",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "saw_drone_mothership",
          "value": true
        }
      ],
      "text": "主屏上的信号显出轮廓：无人母舰，平整舷侧通体灰白，干净得连一个舷号都没有。\n涂层色号属灰塔财团商船序列，火控却同时解算联合和赤垣。两边船都套上了锁定框。",
      "next": "c1_ve_07",
      "presentationScene": "battle"
    },
    "c1_ve_07": {
      "id": "c1_ve_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“二号机。涂层对上了，灰塔商船漆。”薇拉频道干净，“火控握手用联合旧协议，十一年前停用的那版。”",
      "next": "c1_ve_07_b",
      "presentationScene": "battle"
    },
    "c1_ve_07_b": {
      "id": "c1_ve_07_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“涂装和握手分属两家，认不出归属。”\n她停一拍：“它盯着白鹭三号货位。诺瓦说的那点，我也看到了。”",
      "next": "c1_15",
      "presentationScene": "battle"
    },
    "c1_15": {
      "id": "c1_15",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“观测员，灰塔的漆，国籍却空着。怎么回事？”",
      "next": "c1_16",
      "presentationScene": "battle"
    },
    "c1_16": {
      "id": "c1_16",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“中尉，给我三分钟。看火控，它咬死三号货位了。”\n“谁查过那里的货？”",
      "next": "c1_b01",
      "presentationScene": "battle"
    },
    "c1_b01": {
      "id": "c1_b01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "航道外亮起两串曳光。两架靛字队机子压着浮标切过去，把母舰无人机舱口按在火线下。\n不击沉，只让那两排无人机晚飞四十秒。四十秒归你们。",
      "next": "c1_17",
      "presentationScene": "battle"
    },
    "c1_17": {
      "id": "c1_17",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“{callsign}，听机库！”铎兰身后全是鼓风机声，“白鹭舵面还能动，陀螺给的是歪数。它正照歪数跑，再过四十秒进母舰射界！”",
      "next": "c1_17_b",
      "presentationScene": "battle"
    },
    "c1_17_b": {
      "id": "c1_17_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“靠它自己拐不回来。用灰鸢左肩牵引钩挂三号货位横梁，把船头顶出去。角度我边算边报，你手稳住。”",
      "next": "c1_17_p",
      "presentationScene": "battle"
    },
    "c1_17_p": {
      "id": "c1_17_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“离我多远？”",
      "next": "c1_17_c",
      "presentationScene": "battle"
    },
    "c1_17_c": {
      "id": "c1_17_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“六十米，右下方，相对速度每秒一点四。”",
      "next": "c1_18",
      "presentationScene": "battle"
    },
    "c1_18": {
      "id": "c1_18",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“{callsign}，数据链先接上。走联合牵引，挂钩留在备位。”\n“铎兰这套没在这个高度飞过。上钩以前，先把你打算怎么活着回来报给我。”",
      "next": "c1_choice_trust",
      "presentationScene": "battle"
    },
    "c1_choice_trust": {
      "id": "c1_choice_trust",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "白鹭读数还往下掉。\n伊芙娜等你答。诺瓦手指搭在接口上，铎兰的终端一直响。",
      "choices": [
        {
          "id": "ch2_obey",
          "label": "听伊芙娜：保持静默，走联合牵引程序。",
          "next": "c1_ch_trust_obey",
          "reaction": "你把灰鸢贴到白鹭左舷下，肩甲抵住横梁，一点点压回横滚。读数逐格爬回安全区。\n爬完最后一格，你才发觉自己憋了八秒气。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "obey_ivna",
              "value": true
            }
          ]
        },
        {
          "id": "ch2_nova",
          "label": "交给诺瓦：“数据链归你。快。”",
          "next": "c1_ch_trust_nova",
          "reaction": "诺瓦敲了三下接口，把漂掉的陀螺数据硬拉回中线。她盯着读数看了两秒，才呼出一口气。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "spire_datalink",
              "value": true
            }
          ]
        },
        {
          "id": "ch2_hail",
          "label": "切明码频道：“靛字队，环带联合预备机师 {callsign}。棺材里是谁的我不知道，但这半条航道我们一起用。”",
          "next": "c1_ch_trust_hail",
          "reaction": "赤垣频道静了三秒，有人骂了句脏话。航道图真让出半条。\n身后，伊芙娜隔着座舱盖看你一眼，没说话。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 2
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
              "key": "open_hail",
              "value": true
            }
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c1_ch_trust_obey": {
      "id": "c1_ch_trust_obey",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "事后频道里，伊芙娜只回了两个字：“可以。”连个尾音都没多给。",
      "next": "c1_19"
    },
    "c1_ch_trust_nova": {
      "id": "c1_ch_trust_nova",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“拉回来了。回头这段写进报告，你呼号从我这份里摘掉。”\n说完，诺瓦手指在接口上停了停，才敲下一行。",
      "next": "c1_19",
      "presentationScene": "battle"
    },
    "c1_ch_trust_hail": {
      "id": "c1_ch_trust_hail",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "scarlet_voice",
      "text": "“哟，联合这回有人肯商量。”男声顿住，电流嘶了一声，“半条，拿去。”",
      "next": "c1_19",
      "presentationScene": "battle"
    },
    "c1_19": {
      "id": "c1_19",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "白鹭船头还在外滑。牵引程序要过三个校验周期。第三个没开始，三号货位已进母舰解算框。\n你按下释放钮。挂钩从灰鸢左肩托架翻出，锁扣在真空里没声。",
      "next": "c1_b03",
      "presentationScene": "battle"
    },
    "c1_b03": {
      "id": "c1_b03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "白鹭舰桥挤进公用频道，声音被船体传声压扁：“联合机子，三号货位锁扣断了！后舱还有三个……三个人，都系在货架上。看得见吗？”",
      "next": "c1_b03_b",
      "presentationScene": "battle"
    },
    "c1_b03_b": {
      "id": "c1_b03_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“看见了。航向稳住，别自己动。”你按住通话键，“船头我来顶。”",
      "next": "c1_b03_c",
      "presentationScene": "battle"
    },
    "c1_b03_c": {
      "id": "c1_b03_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "对面频道没关，你听见三个人在货架那头互相点名，数到三，又从头数一遍。",
      "next": "c1_20",
      "presentationScene": "battle"
    },
    "c1_20": {
      "id": "c1_20",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_egret_approach",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“十一点，横梁外缘。找那根横梁，旧船板吃力就撕。”\n“钩口三十二，横梁四十一，我量过。能咬一截，吃不满。扣牢，松了得重跑一轮，外头不等你！”",
      "next": "c1_21",
      "presentationScene": "battle"
    },
    "c1_21": {
      "id": "c1_21",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "推力压到两成，从下方切进去。白鹭船壳在头顶慢转，货架影子一段段刷过舱盖。\n横梁两道旧焊痕，右端低些，结着薄霜。三米。两米。一米。锁扣咬入，整台灰鸢抖了一下。",
      "next": "c1_b02",
      "presentationScene": "battle"
    },
    "c1_b02": {
      "id": "c1_b02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "一块货架卡角从右上方擦过，撞上灰鸢右肩警示条，把漆刮成银白色。",
      "next": "c1_b02_b",
      "presentationScene": "battle"
    },
    "c1_b02_b": {
      "id": "c1_b02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“右上，碎片。八米。后撤半米。”\n薇拉紧接：“擦掉漆，右肩没事。”",
      "next": "c1_b02_c",
      "presentationScene": "battle"
    },
    "c1_b02_c": {
      "id": "c1_b02_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "你往后收半步，锁扣在横梁上咬得更深。",
      "next": "c1_22",
      "presentationScene": "battle"
    },
    "c1_22": {
      "id": "c1_22",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我在你上方二十米。相对速度一点二，闭角十一度，测距开着。”\n“横梁右端低四厘米。对，就这里，咬合对了。”",
      "next": "c1_23",
      "presentationScene": "battle"
    },
    "c1_23": {
      "id": "c1_23",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "推力推到四成。白鹭船头挪了半度，锁扣里金属开始叫，声音顺结构爬进座舱，头盔里听得一清二楚。\n左肩应力表跳到红线下半格。",
      "next": "c1_24",
      "presentationScene": "battle"
    },
    "c1_24": {
      "id": "c1_24",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“咬住了。左肩额定三点八，现在四点一……四点六！”\n铎兰声音拔高：“钩子稳住，挂耳在弯！”",
      "next": "c1_24_b",
      "presentationScene": "battle"
    },
    "c1_24_b": {
      "id": "c1_24_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hook_bite",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“要么现在收手，交给母舰；要继续，赶紧找地方替左肩分力！”",
      "next": "c1_25",
      "presentationScene": "battle"
    },
    "c1_25": {
      "id": "c1_25",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“夜枭，探测臂伸过去顶横梁！”你按着通讯键喊。",
      "next": "c1_26",
      "presentationScene": "battle"
    },
    "c1_26": {
      "id": "c1_26",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“不行，探测臂扛不住。”薇拉抢在你松键前说。\n“根座在颈环，侧向过两百公斤就错位。数据一丢，你顶着六十米船，连它往哪转都看不清。”",
      "next": "c1_26_b",
      "presentationScene": "battle"
    },
    "c1_26_b": {
      "id": "c1_26_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“左手行，推杆额定六百公斤。我从横梁下顶住，替左肩分一段力矩。”",
      "next": "c1_27",
      "presentationScene": "battle"
    },
    "c1_27": {
      "id": "c1_27",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“怎么配合？”",
      "next": "c1_27_b",
      "presentationScene": "battle"
    },
    "c1_27_b": {
      "id": "c1_27_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我先顶住横梁下。你现有推力再收四成，我接这边。”\n“船头过十二度，我换一次支点。二十秒。”",
      "next": "c1_27_c",
      "presentationScene": "battle"
    },
    "c1_27_c": {
      "id": "c1_27_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "频道静了半秒，只剩氧气阀的轻响。伊芙娜没出声。",
      "next": "c1_28",
      "presentationScene": "battle"
    },
    "c1_28": {
      "id": "c1_28",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“这招我没用过。她比我多算一步。”铎兰的声音夹在风里，“你定，我盯肩板。它今天已经替你扛过一回了。”",
      "next": "c1_29",
      "presentationScene": "battle"
    },
    "c1_29": {
      "id": "c1_29",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_nightowl_measure",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“收到，收四成。”",
      "next": "c1_29_b",
      "presentationScene": "battle"
    },
    "c1_29_b": {
      "id": "c1_29_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_dual_lever",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭从上方掠过，灰绿机身贴着货架滑到横梁下，左机械手按上去，指节与船板只隔两指宽。\n频道里只剩两个数在跳：角度、应力。",
      "next": "c1_29_c",
      "presentationScene": "battle"
    },
    "c1_29_c": {
      "id": "c1_29_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_dual_lever",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“九度，四点三。”\n“十二度，三点九。”",
      "next": "c1_30",
      "presentationScene": "battle"
    },
    "c1_30": {
      "id": "c1_30",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_dual_lever",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“换支点。”\n她的左手在横梁上挪了半米。画面里那只机械手的手背被船壳蹭掉一层漆，露出下面的裸金属。\n“十四度，三点四。推力可以加回去了。”",
      "next": "c1_b04",
      "presentationScene": "battle"
    },
    "c1_b04": {
      "id": "c1_b04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_dual_lever",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "白鹭的陀螺回到中线，指针抖了两下，稳住。舰桥只报出半句：“环带联合，白鹭记下了。”\n后半句被伊芙娜的进线指令盖掉了。",
      "next": "c1_v7_release"
    },
    "c1_31": {
      "id": "c1_31",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "主屏上的解算框散成一堆浮点，火控频点从耳机里退出去。\n然后，它换了目标。",
      "next": "c1_32"
    },
    "c1_32": {
      "id": "c1_32",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_mothership_lock",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "saw_xr07",
          "value": true
        }
      ],
      "text": "一道射流从白鹭三号货位的锁扣上切过，干净利落。开箱刀划胶带，大概就是这个手劲。\n锁扣断开，货箱盖翻起来。",
      "next": "c1_v7_reveal"
    },
    "c1_33": {
      "id": "c1_33",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_reveal",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "通讯静了半秒。\n“全部返航。”伊芙娜把声音压低一档，“收队。”",
      "next": "c1_34",
      "presentationScene": "battle"
    },
    "c1_34": {
      "id": "c1_34",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_reveal",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "heard_age_correlation",
          "value": true
        }
      ],
      "text": "“XR-07。曦尔计划，第七台原型。”诺瓦的键盘声停了，“二十年前那批，只有它缺一份销毁记录。”\n她压低声音，那句话落在操作台边：“中尉档案里那个年纪……你们自己对对看。”",
      "next": "c1_35",
      "presentationScene": "battle"
    },
    "c1_35": {
      "id": "c1_35",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_reveal",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "无人母舰慢慢退回极轨，姿态稳得跟来时一样。从头到尾，它没打算把谁打沉。\n白鹭三号货位敞着口，箱子还挂在上面。一半的数据跟着那口箱子，离开了这条航道。",
      "next": "c1_36",
      "presentationScene": "battle"
    },
    "c1_36": {
      "id": "c1_36",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_release_return_post_reveal",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“{callsign}，别追。”铎兰嗓子发哑，“你那把挂钩卡死了，卸不下来。带回来，我上甲板接你。”",
      "next": "c1_37",
      "presentationScene": "battle"
    },
    "c1_37": {
      "id": "c1_37",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_release_return_post_reveal",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "delayed_scramble"
          ],
          "text": "返航路上你才顾得上看左肩。那块替换件从挂耳螺栓孔一路裂到喷口侧面，整块板子只剩两根铆钉连着。\n要是准时升空，咬合点还能往后挪三十米，吃的力矩也小一格。灰鸢落地的时候，晚那九十秒的账全记在这块板上。"
        }
      ],
      "text": "返航路上你才顾得上看左肩：那块颜色不一样的替换件从挂耳螺栓孔裂到喷口侧面，只剩两根铆钉咬着。\n灰鸢落地的时候，左肩整块板子跟着抖了一下。",
      "next": "c1_v7_landing",
      "presentationScene": "battle"
    },
    "c1_lz_01": {
      "id": "c1_lz_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "两条拖索把白鹭拖回渡鸦号左舷。缺口一路冒白汽，后舱门卡在半开，液压管爆了，两名甲板工挤在门缝里。\n广播一遍遍叫救护组。救护组还堵在三号升降机那头。",
      "next": "c1_lz_02"
    },
    "c1_lz_02": {
      "id": "c1_lz_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“后舱门第四段卡死。液压泄光。货架底下压着人，腿拔不出来。”",
      "next": "c1_lz_02_b"
    },
    "c1_lz_02_b": {
      "id": "c1_lz_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "夜枭座舱已经打开，薇拉半个身子探在舱沿外：“我抬架子，你进去拖。七秒。过时关节进过热保护。”",
      "next": "c1_lz_02_p"
    },
    "c1_lz_02_p": {
      "id": "c1_lz_02_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“七秒，够吗？”",
      "next": "c1_lz_02_c"
    },
    "c1_lz_02_c": {
      "id": "c1_lz_02_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“够拖两米。我看着你。”",
      "next": "c1_lz_03"
    },
    "c1_lz_03": {
      "id": "c1_lz_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hatch_lift",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭的左臂探进门缝，机械手扣住货架横档，往上一抬。锈水顺门框淌下来，滴在你的面罩上。",
      "next": "c1_lz_03_b",
      "presentationScene": "hangar"
    },
    "c1_lz_03_b": {
      "id": "c1_lz_03_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_hatch_lift",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "你抓住他的肩带往外拖。第一下没动。第二下，货架沉了一指宽。背后有人在骂，铎兰不知什么时候跟进来的，铜色左前臂卡进缝里，替你顶住半边门框。\n两米。",
      "next": "c1_lz_04",
      "presentationScene": "hangar"
    },
    "c1_lz_04": {
      "id": "c1_lz_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“清醒。左小腿开放性骨折，中等出血。腰带当了止血带，扎在大腿中段。担架还要四十秒。”",
      "next": "c1_lz_04_b"
    },
    "c1_lz_04_b": {
      "id": "c1_lz_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "她俯身看甲板工，话放轻：“你刚才骂得挺响。现在也行，我听着。”\n那人笑了一声，疼得半路收住。",
      "next": "c1_lz_05"
    },
    "c1_lz_05": {
      "id": "c1_lz_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "救护组推着担架拐进机库，你才发现右手在抖。\n夜枭的左手还搁在门框上，关节缝往外冒白烟。薇拉站在梯子上盯着它，嘴里默数还剩几个动作。数完，摘手套。一排手指缠着白胶布。",
      "next": "a1_01"
    },
    "a1_01": {
      "id": "a1_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "XR-07 从白鹭三号货位吊下来。落地那下，三号货舱底板响了一声，指关节敲桌子的动静。\n压力门在它身后合上。封存区只开一半工作灯。驾驶舱外壳那层漆褪了色，手一碰掉一片，底下的接缝却是新的。拆过，重接过，活儿很细。",
      "next": "a1_02",
      "presentationScene": "hold"
    },
    "a1_02": {
      "id": "a1_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“任务结束。白鹭货舱这件东西，三级封存，任何人不得靠近。预备机师，包括你。”\n伊芙娜说完，右手还在抖，一下一下，很匀。",
      "next": "a1_02_b",
      "presentationScene": "hold"
    },
    "a1_02_b": {
      "id": "a1_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“白鹭的货单你核，二十分钟。牵引令是你下的，这一票你签。”\n“看准再落笔。你的单子出错，今晚全船的证词都要跟着翻一遍。”",
      "next": "a1_03",
      "presentationScene": "hold"
    },
    "a1_03": {
      "id": "a1_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“等会儿。”铎兰蹲在驾驶舱边，鼻子凑近货箱切口，“这润滑脂味，新涂的。”",
      "next": "a1_03_b",
      "presentationScene": "hold"
    },
    "a1_03_b": {
      "id": "a1_03_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“旧机体我修了十四年，这味儿不会认错。老壳子，里头重接过，手法也不是舰上惯用的。”\n他在接缝上抹了一指油，举到你眼前：“看，新的。”",
      "next": "a1_07",
      "presentationScene": "hold"
    },
    "a1_07": {
      "id": "a1_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "白鹭大副送来的货单上，三号货位写着“训练器材，一台”，落笔的手还抖。你把手电打上货箱封条：两条，一条完好，一条让射流切断了。",
      "next": "a1_07_p"
    },
    "a1_07_p": {
      "id": "a1_07_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“按现状记。”你拔开笔帽，笔递到大副面前。",
      "next": "a1_07_b"
    },
    "a1_07_b": {
      "id": "a1_07_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "大副盯着递到眼前的笔，看了几秒，签下名字。薇拉站在吊索底下，把两条封条的编号逐个念出来，在清册上画了勾。\n吊索起吊，货箱离底板二十厘米。她伸出左手托住箱底，一直托到轨道车。十九秒。",
      "next": "a1_04"
    },
    "a1_04": {
      "id": "a1_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“检查官提前了。八十六分钟后对接，四分钟又没了。”诺瓦背抵压力门，袖子捋到肘上，指节敲了敲计时牌，“这边更急。记录器十二分钟后自动覆写，现在还读得出来。”",
      "next": "a1_04_b"
    },
    "a1_04_b": {
      "id": "a1_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“还有，母舰卷走了白鹭三号货位一半读数，拿到就走。”\n她盯着记录器上那点绿光：“剩下这半边还在，我可不打算等它写空了再靠猜。”",
      "next": "a1_choice_wreck"
    },
    "a1_choice_wreck": {
      "id": "a1_choice_wreck",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号货舱只剩工作灯和记录器指示灯还亮着。十二分钟。三双眼睛等你先开口。门那头，军士长已经在封条上填日期了。",
      "choices": [
        {
          "id": "ch3_seal",
          "label": "“封存。编号登记，贴条。等安全处的人自己来开。”",
          "next": "a1_05",
          "reaction": "伊芙娜一个字没多说，提笔把编号写进移运单。铎兰两手揣进工装兜，退到工作灯照不到的暗处。诺瓦盯了你两秒，在数据卡上划掉一行。\n十二分钟走完，记录器自己覆写干净。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "wreck_sealed",
              "value": true
            }
          ]
        },
        {
          "id": "ch3_prize",
          "label": "“铎兰，先把它拆出来。十二分钟，别留指纹。”",
          "next": "c1_ch_wreck_prize",
          "reaction": "他钻进驾驶舱，比在机库里利索十倍。工具袋压在膝下，一颗螺丝都没滚到底板上。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "wreck_prized",
              "value": true
            }
          ]
        },
        {
          "id": "ch3_read",
          "label": "“诺瓦，你去读。数据链只对你开放，读完把结果说给所有人听。”",
          "next": "c1_ch_wreck_read",
          "reaction": "诺瓦在颈边的数据卡上敲了三下，接进接口，六分钟读完。中间停过一次，抬头看了眼伊芙娜的背影。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "wreck_read_first",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_wreck_prize": {
      "id": "c1_ch_wreck_prize",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这才对。”铎兰把手套往腕上提了提，“钟归钟，活归活。”",
      "next": "c1_ch_wreck_prize_b"
    },
    "c1_ch_wreck_prize_b": {
      "id": "c1_ch_wreck_prize_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜没拦，只在压力门上敲了两下。\n记录器拆出来时，离覆写还剩四分钟。",
      "next": "a1_05"
    },
    "c1_ch_wreck_read": {
      "id": "c1_ch_wreck_read",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“所有人？”诺瓦捏着数据卡，指尖停住，“我平时只发接收人。你的意思，全舰通报？”",
      "next": "a1_05"
    },
    "a1_05": {
      "id": "a1_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "variants": [
        {
          "requires": [
            "wreck_sealed"
          ],
          "text": "广播：封存指令已登记，签令人呼号 {callsign}。值班记录员即刻前往三号货舱复核封条。\n广播：安全处交通艇预计八十六分钟后对接。涉事人员各自准备证词。"
        },
        {
          "requires": [
            "wreck_prized"
          ],
          "text": "广播：三号货舱作业未备案。铎兰·阿吉斯须在交接前提交工具清单。\n广播：安全处交通艇还有八十六分钟。证词由舰务统一收件。"
        },
        {
          "requires": [
            "wreck_read_first"
          ],
          "text": "广播：灰塔观测局观察员递交本地数据读取申请一份，已批准。\n广播：安全处交通艇八十六分钟后对接。证词一律由舰务收件，涉事人员不得私下交换内容。"
        }
      ],
      "text": "广播：三号货舱处置记录待补，交接后由值班军士长归档。\n广播：涉事人员各自准备独立证词，由舰务统一收件。",
      "next": "a1_06"
    },
    "a1_06": {
      "id": "a1_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录器最后一点绿光灭了。那台驾驶舱现在就是货舱角落里一坨值钱的旧壳。值不值钱，全看接下来一小时纸面上怎么落笔。",
      "next": "a1_06_b"
    },
    "a1_06_b": {
      "id": "a1_06_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "八十六分钟，三处摊子：医务舱那份伤情与证词底稿；机库那台左肩飞裂的灰鸢；诺瓦手里那份决定谁上“清理”名单的报告。\n三个人分在三处。先迈哪条腿，这船记性好得很。",
      "next": "a2_choice_order"
    },
    "a2_choice_order": {
      "id": "a2_choice_order",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你把移运单交回军士长。走廊顶灯一盏盏从脚前亮过去。三个方向，都有人在等。",
      "choices": [
        {
          "id": "ch4_med",
          "label": "先去医务舱。伊芙娜的右手从落地起就没停过抖。",
          "next": "ivna_01",
          "reaction": "你敲了门。里面静了很久，久到你以为该转身。门闩响了一声，拨开。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "first_ivna",
              "value": true
            }
          ]
        },
        {
          "id": "ch4_machine",
          "label": "先去三号机库。灰鸢左肩还挂着一把卸不下来的钩子。",
          "next": "doran_01",
          "reaction": "你到机库时，他正把什么东西往工具箱第二格塞。你看见了。他也知道你看清了。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "first_doran",
              "value": true
            }
          ]
        },
        {
          "id": "ch4_deck",
          "label": "先去观察廊。那份报告上有所有人的名字，包括你的。",
          "next": "nova_01",
          "reaction": "听见脚步，她转过椅子。你走到最后三步，屏幕上那张表缩进了任务栏。没关。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "first_nova",
              "value": true
            }
          ]
        }
      ]
    },
    "ivna_01": {
      "id": "ivna_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "seen_ivna",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "first_ivna"
          ],
          "text": "检查灯只开了一盏。伊芙娜坐在检查台边，作训服褪到腰，锁骨下方那块固定胶布撕开一半，专用扳手摊在手边托盘里。\n门原先是反锁的，如今门闩拨开了，她一只手还搭在门把上。"
        }
      ],
      "text": "医务舱两张床空了一张，半截隔帘垂着。伊芙娜坐在检查台沿，领口扣到最顶一颗，工具盘里每样东西都归了原位，间距都相等。\n救护组前脚刚走，登记台上还摊着今晚那份记录。",
      "next": "ivna_02"
    },
    "ivna_02": {
      "id": "ivna_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“关门。过来，签这行。”\n她把记录推到台边：“白鹭那个甲板工，止血带十九分二十上的，纸上抄成十九分四十七。差二十七秒。舰医往后按这张纸算。”\n指尖往下一点：“你在场。你签。”",
      "next": "ivna_03"
    },
    "ivna_03": {
      "id": "ivna_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_ivna_port",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "saw_ivna_port",
          "value": true
        }
      ],
      "text": "你低头签字。她伸手去取托盘，领口松开，那道“旧烧伤”底下露出接口环：金属环嵌在锁骨下方，编号被锉刀磨过，只剩两个字符还认得出：XR。\n环沿留着出厂登记的刻痕。她顺着你的视线低头，把领口合上。",
      "next": "ivna_04",
      "presentationScene": "medbay"
    },
    "ivna_04": {
      "id": "ivna_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“看清了？”她慢慢拉平领口，“条令怎么写的，你清楚。要上报，现在就去。要问，就在这儿问，别留半截话。出了这道门，等着的说法更省事。”",
      "next": "ivna_04_b"
    },
    "ivna_04_b": {
      "id": "ivna_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“那两个字母写进档案，我就得上另一份名单。你也未必躲得掉。”\n她下巴点了点托盘：“扳手在这儿。想好再开口。”",
      "next": "ivna_choice"
    },
    "ivna_choice": {
      "id": "ivna_choice",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "她把扳手横在托盘和你之间，等一个答案。医务舱外有人推车经过，车轮卡了一下门槛，走远了。",
      "choices": [
        {
          "id": "ch5_cover",
          "label": "“我什么都没看见。条件：你告诉我你是谁，包括你不想说的那部分。”",
          "next": "c1_ch_ivna_cover",
          "reaction": "她盯着你，盯到检查灯自己暗了一档，才报出一串编号，语气跟念别人的档案一样平。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "ivna_covers",
              "value": true
            },
            {
              "type": "flag",
              "key": "know_xr03",
              "value": true
            }
          ]
        },
        {
          "id": "ch5_report",
          "label": "“跟我去指挥舱，一起上报。这是你合法留在船上唯一的路。”",
          "next": "c1_ch_ivna_report",
          "reaction": "她看了你三秒，一个字没说。扳手从左手换到右手，再换回去。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "ivna_reported",
              "value": true
            },
            {
              "type": "flag",
              "key": "know_xr03",
              "value": true
            }
          ]
        },
        {
          "id": "ch5_silent",
          "label": "你把台面上那张镇静剂领用单拿过来，叠好，揣进口袋。",
          "next": "c1_ch_ivna_silent",
          "reaction": "她看着你把那张纸叠成四折，半天没出声。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "ivna_shielded",
              "value": true
            },
            {
              "type": "flag",
              "key": "carry_hidden_form",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_ivna_cover": {
      "id": "c1_ch_ivna_cover",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“第二件事。以后要问，先把门关上。这把锁坏过两回，回回门外都有人贴着听。”",
      "next": "ivna_05"
    },
    "c1_ch_ivna_report": {
      "id": "c1_ch_ivna_report",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "她开口了：“你说得对。”停了停，又补一句，“而且我讨厌你说得对。”",
      "next": "c1_ch_ivna_report_b"
    },
    "c1_ch_ivna_report_b": {
      "id": "c1_ch_ivna_report_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "扳手收进工具袋，她先你一步去开门，走到门口又停下，回头指了指更正过的第二行。你核完时间，把签好的记录放回台边。",
      "next": "ivna_05"
    },
    "c1_ch_ivna_silent": {
      "id": "c1_ch_ivna_silent",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“单子上写着我今晚领了两支。”她最后说，“领用单归舰医管。你拿走，明天舰医找来，问的是我。”",
      "next": "c1_ch_ivna_silent_b"
    },
    "c1_ch_ivna_silent_b": {
      "id": "c1_ch_ivna_silent_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她没让你还，转身把托盘推回原位。",
      "next": "ivna_05"
    },
    "ivna_05": {
      "id": "ivna_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "ivna_covers"
          ],
          "text": "“XR-03。第七号样本，对照组。二十年前那批，只有我没登记销毁。”\n“XR-07 的神经桥接只认这串编号。舰籍、军衔摆到它面前，都不作数。”"
        },
        {
          "requires": [
            "ivna_reported"
          ],
          "text": "“XR-03，第七号样本。别的等正式问询再讲，我在场说。”\n“今晚的保证是你立的。轮到你开口，我听着。”"
        },
        {
          "requires": [
            "ivna_shielded"
          ],
          "text": "“那张单上只记了镇静剂用量。检查官问起，照你亲眼见的答。病情推给舰医。”"
        }
      ],
      "text": "她扣上工具袋，扣舌压到底，没再说别的。",
      "next": "ivna_06"
    },
    "ivna_06": {
      "id": "ivna_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出门前，两件事在脑子里拼到一块：白鹭那台驾驶舱，接缝新、润滑脂新；伊芙娜锁骨底下的接口环，旧货，编号被锉过。\n二十年前那批样本，今晚这条航道上有两台。一台躺在货舱，一台刚替你签完移运单。",
      "next": "ivna_07"
    },
    "ivna_07": {
      "id": "ivna_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "ivna_covers"
          ],
          "text": "她在背后叫住你，声音压得很低：“下次站到我旁边。经过我讲，你看清的你补。让我把话说完。”"
        },
        {
          "requires": [
            "ivna_reported"
          ],
          "text": "“今晚这一笔，你做对了。”她收起工具，“明天他们会把每句话拆开来问。经过再顺一遍。”"
        }
      ],
      "text": "她合上最后一格盖板，下巴朝门口一抬：“灰鸢左肩的报废单还没签。铎兰在机库等，他耐心有限。”",
      "next": "seg_ivna"
    },
    "doran_01": {
      "id": "doran_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "seen_doran",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "first_doran"
          ],
          "text": "三号机库只亮着一半灯。灰鸢左肩装甲卸下来靠着台钳，裂口正对灯。铎兰坐在起落架底下，手里的合成咖啡糖搁多了，甜得发苦。\n他递给你一杯，杯壁还烫手，随后朝工具箱那边偏了偏头。"
        }
      ],
      "text": "灰鸢的左肩装甲卸下来靠在台钳上，裂口翻着毛边，冲灯张着嘴。铎兰蹲在起落架底下，铜指头夹住一颗卡死的螺栓，拧半圈，退回来，再拧半圈，脸上什么也看不出来。\n工具箱第二格锁着。锁是新的，锁扣上那层出厂保护膜都没撕。",
      "next": "doran_02"
    },
    "doran_02": {
      "id": "doran_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“先喝一口。骂报废单也得润润嗓子。”他推过杯子，把咬在嘴里的螺栓吐到手心。\n“搭把手，抬这块板。你今晚的分量全压在它身上。别的机身拆来的，挂耳孔差两毫米，垫的铁皮早磨没了。”\n下巴朝工具箱一歪：“第二格先搁着。明天重打四个孔，后天灰鸢照样飞。”",
      "next": "doran_03"
    },
    "doran_03": {
      "id": "doran_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "saw_doran_notes",
          "value": true
        }
      ],
      "text": "你弯腰抬装甲，台面一震，工具箱第二格裂开一条缝，滑出一叠便签。\n纸上抄着渡鸦号导航核心的坐标，一页页标着偏差值。最后一页角上压着个记号：三道朝里的短横线。\n他没催，等你看了个够，才伸手把纸收回去，一张张码齐，边角对边角。",
      "next": "doran_04"
    },
    "doran_04": {
      "id": "doran_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“十四年，这船上每台机器我都拆过。”他指尖点在那叠纸上，“霜环吊着十七个矿站的补给，配给表上回回排最后。十一年了，名次一格没挪过。”",
      "next": "doran_04_b"
    },
    "doran_04_b": {
      "id": "doran_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“想把我交出去？趁现在。”铎兰把两只手摊在台面上，“铜的这只，你还能先卸下来当证物。”\n机油顺着掌纹缝走，灯底下亮了一道。",
      "next": "doran_choice"
    },
    "doran_choice": {
      "id": "doran_choice",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "扳手搁在台面中间，谁都够得着。他没退，也没往前一步。",
      "choices": [
        {
          "id": "ch6_open",
          "label": "“打开第二格，让我看完。你自己接了什么事，我得清楚。”",
          "next": "c1_ch_doran_open",
          "reaction": "他开锁，把整叠便签推到你面前，然后笑了，眼角挤出褶子。\n又从台面下摸出一把备用钥匙，搁在你那杯咖啡旁边。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "doran_trusted",
              "value": true
            },
            {
              "type": "flag",
              "key": "know_doran_scarlet",
              "value": true
            }
          ]
        },
        {
          "id": "ch6_stop",
          "label": "“停手。今晚你把核心装回去，我替你兜住。只兜今晚。”",
          "next": "c1_ch_doran_stop",
          "reaction": "锁扣咔哒转了两圈。钥匙收进他自己手心。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "doran_stopped",
              "value": true
            }
          ]
        },
        {
          "id": "ch6_record",
          "label": "你把那个记号抄在手背上，冲装甲另一头抬了抬下巴：“先搬完这个。”",
          "next": "c1_ch_doran_record",
          "reaction": "他瞥见你手背上那几笔，笑收了半截，后半句话咽了回去。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "doran_watched",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_doran_open": {
      "id": "c1_ch_doran_open",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“慢慢看，顺序别弄乱。”铎兰笑着把纸又推近一寸，“钥匙给你了。真有人来查，咱俩得挤一条凳子。”",
      "next": "doran_05"
    },
    "c1_ch_doran_stop": {
      "id": "c1_ch_doran_stop",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“只兜今晚，成。”他捻了捻纸角，“明天的事我自己想辙。你肯站到这一步，我记着。”",
      "next": "doran_05"
    },
    "c1_ch_doran_record": {
      "id": "c1_ch_doran_record",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“抬稳。”就这一句。顿了顿，他又补一句，“这台机器今天救过你的命。左肩，明天归我。”",
      "next": "doran_05"
    },
    "doran_05": {
      "id": "doran_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "variants": [
        {
          "requires": [
            "doran_trusted"
          ],
          "text": "“导航核心有条影子线路，我要接通。接上，霜环就多一条隐蔽航道。线路跟船体主控隔开，试过三遍。”\n“这船上一半人是我从火里拖出来的。送不到港，我睡不着。”"
        },
        {
          "requires": [
            "doran_stopped"
          ],
          "text": "“今晚停，听你的。”他把纸折回去，“可十七个站明天还得吃饭。说好你只帮今晚，天亮我接着想辙。”"
        },
        {
          "requires": [
            "doran_watched"
          ],
          "text": "“手背上那记号留着。导航图上再见到一样的，喊我。那台机体有主，凑近之前先认准人。”"
        }
      ],
      "text": "扳手在台面上敲了一记。收工的动静。",
      "next": "doran_06"
    },
    "doran_06": {
      "id": "doran_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你抬着装甲往架子上送，目光扫过最上面那张便签的背面。",
      "next": "doran_06_b"
    },
    "doran_06_b": {
      "id": "doran_06_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "背面还有一行小字：XR-07 三段喷口改装参数。今晚那张违规改装单上的数字，一个不差。\n页眉、标注栏，全是渡鸦号舰体图纸的版式。",
      "next": "doran_07"
    },
    "doran_07": {
      "id": "doran_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "variants": [
        {
          "requires": [
            "doran_trusted"
          ],
          "text": "“工具箱第二格，你随时开。钥匙我不藏了。”\n他端起你那杯凉透的咖啡灌了一口，皱眉：“真难喝。下次你泡。”"
        }
      ],
      "text": "“歇会儿去。灰鸢左肩归我，证词归你。”铎兰摆摆手，走了两步又回头叫住你，“咖啡机按钮还抽风。先骂一句再按，管用。”",
      "next": "seg_doran"
    },
    "nova_01": {
      "id": "nova_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "seen_nova",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "first_nova"
          ],
          "text": "整排舷窗都冷着。靠窗长椅上搭了件外套，外套底下压着保温杯。诺瓦坐在唯一亮着的那块屏幕前，表上最后一列写着你的呼号。\n你走到最后三步，她把表缩进了任务栏。没关。"
        }
      ],
      "text": "观察廊的灯关了大半，舷窗结着薄霜，外头星光冻成一团白。诺瓦窝在长椅一头，保温杯立在脚边，屏幕压得很低，冷光把她两条细辫照出一圈毛边。",
      "next": "nova_02"
    },
    "nova_02": {
      "id": "nova_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“第三遍，{callsign}。你这一栏，我重写第三次了。”\n诺瓦晃了晃空保温杯，杯底磕在膝上：“前两遍都删了。我最烦这个，跟签字认错似的。碰上你，一晚上认两回。”",
      "next": "nova_02_b"
    },
    "nova_02_b": {
      "id": "nova_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“顺带一句，这条廊道的加热片坏了两个月，报修单被驳三回。你们这船的钱到底花哪儿了，买胶带了？”",
      "next": "nova_03"
    },
    "nova_03": {
      "id": "nova_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "saw_nova_report",
          "value": true
        }
      ],
      "text": "她索性把屏幕转过来给你看：一列人名，一列可用性，一列备注。\n伊芙娜那行后头跟着一条对照：档案年龄 28 / XR-07 归档年份，待核实。字是今天下午的笔迹，墨还没干透。\n你的呼号在最底下一行。三个版本挤在一处，只有最后一个还带着颜色。",
      "next": "nova_04"
    },
    "nova_04": {
      "id": "nova_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“表一交，算法就按结论分人：谁留下，谁清理。理由写得比申诉书还长，算分时照样跳过。”\n诺瓦点了点中尉那行：“她也一样。”",
      "next": "nova_04_b"
    },
    "nova_04_b": {
      "id": "nova_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“七成、五成、两成……”她拿指背揉眉心，“表上的数跟着缺项跳，补一项就变一回。”\n表推过来：“你这栏空着。你自己这几件事，自己填。我猜不出来。”",
      "next": "nova_choice"
    },
    "nova_choice": {
      "id": "nova_choice",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "光标停在你那一栏里闪。舷窗外，无人母舰的航迹灯还钉在极轨上，没走远。",
      "choices": [
        {
          "id": "ch7_self",
          "label": "“我自己写。”你在那一栏敲下：可担保，理由保密。",
          "next": "c1_ch_nova_self",
          "reaction": "她把那八个字念了一遍，原样发走，连标点都没碰。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "nova_self_written",
              "value": true
            },
            {
              "type": "flag",
              "key": "know_nova_report",
              "value": true
            }
          ]
        },
        {
          "id": "ch7_truth",
          "label": "“照实写。我看见了伊芙娜锁骨底下的编号，这句写上，一个字别省。”",
          "next": "c1_ch_nova_truth",
          "reaction": "她照实写了。备注栏里多出一行：建议复核对象，伊芙娜·卡列尔。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "nova_wrote_truth",
              "value": true
            },
            {
              "type": "flag",
              "key": "know_nova_report",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_marked",
              "value": true
            }
          ]
        },
        {
          "id": "ch7_erase",
          "label": "你伸手，把那一页删了。",
          "next": "c1_ch_nova_erase",
          "reaction": "她没拦，手指停在桌沿。确认框弹出来，她才开口。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "nova_page_deleted",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_nova_self": {
      "id": "c1_ch_nova_self",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“这回交上去的结论，概率一栏空着。”诺瓦放下杯子，“下次补报告你也来。就俩字‘保密’，我可算不出你怎么想。”",
      "next": "nova_05"
    },
    "c1_ch_nova_truth": {
      "id": "c1_ch_nova_truth",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“看，复核对象栏里添上她名字了。”屏幕转回来，“照你说的发。发之前先让你过目。”",
      "next": "nova_05"
    },
    "c1_ch_nova_erase": {
      "id": "c1_ch_nova_erase",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“删的是本地副本，原件在灰塔。”数据卡在她指间转了一圈，“这回操作会留记录。我也会记进去。”",
      "next": "nova_05"
    },
    "nova_05": {
      "id": "nova_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "variants": [
        {
          "requires": [
            "nova_self_written"
          ],
          "text": "“理由保密。行，今天信你。”杯子搁回长椅，“下次补报告再找你。”\n“那台咖啡机真得先骂一句才肯干活？铎兰说的。你试过没？”"
        },
        {
          "requires": [
            "nova_wrote_truth"
          ],
          "text": "“中尉那栏我只写到待核实。复核和定罪之间，还隔着一整套程序。”\n她看着你：“先这样。我睡两小时，回来再核这页。”"
        },
        {
          "requires": [
            "nova_page_deleted"
          ],
          "text": "“坐会儿。远端那份还得另想辙。”诺瓦拧紧杯盖，“下回想删，先叫我找齐副本。别按完了才发现最要命的那份漏了。”"
        }
      ],
      "text": "她把数据卡塞进夹克内袋，动作比平时慢了半拍。",
      "next": "nova_06"
    },
    "nova_06": {
      "id": "nova_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_spire_target",
          "value": true
        }
      ],
      "text": "“母舰中午一直收着火力。”她按黑屏幕，霜把半张脸映在玻璃上，“神经桥接要活体读数。人死了，它这趟白跑。”\n“驾驶舱是饵。火控每调一次，炮口就跟着三号货位转。它在等能启动那台东西的人。”",
      "next": "nova_07"
    },
    "nova_07": {
      "id": "nova_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "variants": [
        {
          "requires": [
            "first_nova"
          ],
          "text": "“你第一个来找我。”诺瓦背对舷窗，肩靠着窗框，“这事我记进备注了。至于写了什么，今天先不给你看。”"
        }
      ],
      "text": "“回去写证词吧，{callsign}。写到中尉那栏之前，先想想她今天干了什么。”\n诺瓦抖开长椅上的外套：“廊道尽头去写。那片加热片是好的。这边冷得笔都握不住。”",
      "next": "seg_nova"
    },
    "seg_ivna": {
      "id": "seg_ivna",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "seen_doran",
            "seen_nova"
          ],
          "text": "医务舱的门在身后合上。走廊顶灯一格一格往机库那头亮。该见的三个人你都见过了，手里只剩最后一张要签的纸。"
        },
        {
          "requires": [
            "seen_doran"
          ],
          "text": "医务舱门在身后合上。隔着层甲板，机库那边的卷帘声传了过来。还剩一个没见。"
        },
        {
          "requires": [
            "seen_nova"
          ],
          "text": "医务舱门在身后合上。观察廊的屏幕早暗了，刚才那张表还在脑子里打转。你想起薇拉，转身往机库走。"
        }
      ],
      "text": "医务舱的门在身后合上。通讯牌上的计时还在跳。那张报废单折成两折，边角硌着口袋。",
      "next": "doran_01",
      "nextIf": [
        {
          "requires": [
            "seen_doran",
            "seen_nova"
          ],
          "next": "c1_ws_01"
        },
        {
          "requires": [
            "seen_doran"
          ],
          "next": "nova_01"
        },
        {
          "requires": [
            "seen_nova"
          ],
          "next": "doran_01"
        }
      ]
    },
    "seg_doran": {
      "id": "seg_doran",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "seen_ivna",
            "seen_nova"
          ],
          "text": "机库的卷帘在身后落下，机油味和那半杯凉咖啡一起关在里面。该见的都见了。手上还沾着装甲板的灰。"
        },
        {
          "requires": [
            "seen_ivna"
          ],
          "text": "机库的卷帘在身后落下。还有一个人没见。你数着走廊顶灯往前走，数到第七盏，不数了。"
        },
        {
          "requires": [
            "seen_nova"
          ],
          "text": "机库的卷帘在身后落下。灰鸢的左肩已经卸到架子上，明天它会多出四个新孔。还剩一个人没见。"
        }
      ],
      "text": "机库卷帘在身后落下，机油味关在里面。走廊尽头的通讯牌在报时。事没办完。",
      "next": "ivna_01",
      "nextIf": [
        {
          "requires": [
            "seen_ivna",
            "seen_nova"
          ],
          "next": "c1_ws_01"
        },
        {
          "requires": [
            "seen_ivna"
          ],
          "next": "nova_01"
        },
        {
          "requires": [
            "seen_nova"
          ],
          "next": "ivna_01"
        }
      ]
    },
    "seg_nova": {
      "id": "seg_nova",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "seen_ivna",
            "seen_doran"
          ],
          "text": "观察廊的门在身后合上。表上一列人名已经带走了一半，表还留在那条冷透的廊道里。三处都走完了。"
        },
        {
          "requires": [
            "seen_ivna"
          ],
          "text": "观察廊的门在身后合上。舷窗上的霜让肩膀蹭出一道痕。还剩一个没见，那人的灯通常最后熄。"
        },
        {
          "requires": [
            "seen_doran"
          ],
          "text": "观察廊的门在身后合上。你把保温杯放回长椅原处，杯底留了一圈水印。还剩一个人没见。"
        }
      ],
      "text": "观察廊的门在身后合上。外头那串航迹灯还钉在极轨上。走廊里，计时器走得悄无声息。",
      "next": "ivna_01",
      "nextIf": [
        {
          "requires": [
            "seen_ivna",
            "seen_doran"
          ],
          "next": "c1_ws_01"
        },
        {
          "requires": [
            "seen_ivna"
          ],
          "next": "doran_01"
        },
        {
          "requires": [
            "seen_doran"
          ],
          "next": "ivna_01"
        }
      ]
    },
    "c1_ws_01": {
      "id": "c1_ws_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三处走完，通讯牌上还剩三十六分钟。灰鸢被拖进三号机库最里头，左肩空着，挂耳四个螺栓孔豁开两个。\n薇拉跟在你身后进来，左手抹布，右手检查单。先看裂口，再看工具箱，抹布往台钳上一搭。这套动作跟她拷检查程序一样熟。",
      "next": "c1_ws_02"
    },
    "c1_ws_02": {
      "id": "c1_ws_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“遥控还坏着，上个月报修单贴了张‘无备件’，又退回来了。”铎兰咬着手电，腾出两只手，“咱们三个来。夜枭左手托板子，就这个高度。你对孔，我打销子。”\n“四个孔，两个差两毫米，先扩。这颗螺栓用一次就报废。明天领新的，这笔钱谁也省不掉。”",
      "next": "c1_ws_03"
    },
    "c1_ws_03": {
      "id": "c1_ws_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“托住了。左肘七十四度，还能撑十一分钟。”\n夜枭的左手把装甲板悬在台钳上方两厘米，纹丝不动。",
      "next": "c1_ws_03_d"
    },
    "c1_ws_03_d": {
      "id": "c1_ws_03_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_shoulder_service",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“用不了十一分钟。”铎兰把绞刀往里又推半圈，虎口压得发白。",
      "next": "c1_ws_03_b",
      "presentationScene": "workshop"
    },
    "c1_ws_03_b": {
      "id": "c1_ws_03_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_shoulder_service",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“十一分钟是上限。”薇拉盯着温度，“到点就停。过了，这个精度我保不住。”",
      "next": "c1_ws_04",
      "presentationScene": "workshop"
    },
    "c1_ws_04": {
      "id": "c1_ws_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_shoulder_service",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "绞刀扎进第一个孔。机库里只剩刀头啃铁的声，一圈，两圈。铎兰一手进刀，一手按住板边，铜手指的关节缝往外渗细油，顺着手腕淌进袖口。",
      "next": "c1_ws_04_b",
      "presentationScene": "workshop"
    },
    "c1_ws_04_b": {
      "id": "c1_ws_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_shoulder_service",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第二个孔快收尾，工作灯闪了三下。你左手扶孔位，右手护线，手背在螺栓座上一蹭，豁开一道口子。血刚冒头，就被机油糊住了。",
      "next": "c1_ws_04_d",
      "presentationScene": "workshop"
    },
    "c1_ws_04_d": {
      "id": "c1_ws_04_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“松。”铁皮落回槽里，闷响，台面上的灰跳了起来。",
      "next": "c1_ws_09"
    },
    "c1_ws_09": {
      "id": "c1_ws_09",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "报废单三页黄纸。第二页要填原因代码，一共三个选项：01 库存误差，03 战时损耗，07 结构老化。",
      "next": "c1_ws_09_b"
    },
    "c1_ws_09_b": {
      "id": "c1_ws_09_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "灰鸢的飞行记录器把今晚的数据记得明明白白：一次挂钩牵引，左肩峰值四点六倍额定，两块非标准螺栓，两颗新销子。",
      "next": "c1_ws_09_d"
    },
    "c1_ws_09_d": {
      "id": "c1_ws_09_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“代码你填。笔一落就是记录，落笔前再核一遍。”铎兰把笔递过来，“这张单归你签。”",
      "next": "c1_ws_10"
    },
    "c1_ws_10": {
      "id": "c1_ws_10",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三个数，填错一个都够你喝一壶。”铜手指点在纸上，“01，全舰盘库三天，机库停工，我陪你数螺丝，数到你眼冒金星。07不追责，库存那帮人可会追着问板子哪来的。从别的机身拆的，早晚找到拆它的人。”",
      "next": "c1_ws_10_b"
    },
    "c1_ws_10_b": {
      "id": "c1_ws_10_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“03，战时损耗。中队明天准来问：六十米上怎么敢挂钩？这话你得自己扛。”\n他把螺栓一颗颗码进盒子，铜指头磕出脆响：“平时我爱填07，省事。这块不行。裂成这德性，今晚那一下必须写进去。”",
      "next": "c1_ws_11"
    },
    "c1_ws_11": {
      "id": "c1_ws_11",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你在两处填了 03。备注栏写了十四行：牵引角度、挂钩口径、横梁尺寸、两块非标准螺栓、四颗挂耳螺栓的实际力矩，包括第三颗换下来之前的。",
      "next": "c1_ws_11_b"
    },
    "c1_ws_11_b": {
      "id": "c1_ws_11_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "最后一行只写了：白鹭三号货位，六十米，一次咬合。",
      "next": "c1_ws_11_d"
    },
    "c1_ws_11_d": {
      "id": "c1_ws_11_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰签完机修长那栏，眯眼把备注从头到尾看了一遍：“写得够细。明天中队问起来，叫上我。这一下，咱俩当面讲清楚。”",
      "next": "c1_ws_05"
    },
    "c1_ws_05": {
      "id": "c1_ws_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“收工。两颗销子，够把它拖回本舰港了。”铎兰把绞刀插回工具卷，顺路拍了拍墙上的咖啡机。\n“第三年就这德行。先骂一句，再按。灵。”",
      "next": "c1_ws_05_b"
    },
    "c1_ws_05_b": {
      "id": "c1_ws_05_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉走过去，盯着咖啡机看了两秒：“这台机器是废的。”\n按下按钮。深褐色液体滴进了杯子。她端起杯子转向铎兰，等他看清楚。",
      "next": "c1_ws_06"
    },
    "c1_ws_06": {
      "id": "c1_ws_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“真出来了。”\n抿了一口，眉毛动了动，抬眼问：“这算正常味道？”问完放下杯子，转身去收拾夜枭被船壳蹭掉漆的手背。",
      "next": "c1_ws_06_b"
    },
    "c1_ws_06_b": {
      "id": "c1_ws_06_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "她从口袋摸出一卷白胶布，剪下一段贴在手背掉漆处，压平，拇指顺着边缘刮了一遍。那卷胶布，和她自己手指上缠的是同一卷。",
      "next": "c1_ws_07"
    },
    "c1_ws_07": {
      "id": "c1_ws_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“掉漆不影响它干活。”你说。",
      "next": "c1_ws_07_v"
    },
    "c1_ws_07_v": {
      "id": "c1_ws_07_v",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“知道。”薇拉把手收回去，“可编号就在这一块。漆掉光了，外面拿什么认它是哪台。”",
      "next": "c1_ws_07_b"
    },
    "c1_ws_07_b": {
      "id": "c1_ws_07_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "胶布卷塞回口袋，扣上盖。台钳上那块抹布还搁在原处，走的时候，她顺手叠成了方块。",
      "next": "c1_ws_08"
    },
    "c1_ws_08": {
      "id": "c1_ws_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“还剩二十四分钟，够吃饭。”铎兰用手背抹了把额头，把工具卷塞进柜子，“检查官爱饿着就饿着。走。”\n“左边第二个门，餐室。旁边那扇是货梯，走错要多绕二十分钟。诺瓦上个月试过。别问她，还恼着呢。”",
      "next": "m1_01"
    },
    "m1_01": {
      "id": "m1_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐室的灯比走廊暖一截。长桌上摞着碗，加热台咕嘟咕嘟冒白汽。留言板贴满便签：找袜子的、借充电线的，最顶上一张字迹最冲：“谁把三号洗衣机的滚筒锁死了，自己来开。”\n两个下了值的甲板工缩在角落里吃面，见你进来抬了下头，筷子没停。",
      "next": "m1_02"
    },
    "m1_02": {
      "id": "m1_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“汤咸了。先认账。”铎兰把勺子一放，“两罐咸鱼，我手一滑倒了半罐。想喝水自己去接，别客气。”",
      "next": "m1_02_b"
    },
    "m1_02_b": {
      "id": "m1_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰给三人各舀一碗，自己只盛半碗。咸鱼罐往桌心一放：“罐子在这儿。谁想加，先尝一口再动手。我劝过了啊。”\n他解开赭红布巾重新扎紧，头顶翘起一撮头发，压都压不平。",
      "next": "m1_03"
    },
    "m1_03": {
      "id": "m1_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦早占了角落，托盘底下压着屏幕，脚边杵着两个空保温杯。\n“薇拉，先尝一口。”她冲铎兰那边扬了扬勺子，“这锅汤，他可舍得下料了。”",
      "next": "m1_03_v"
    },
    "m1_03_v": {
      "id": "m1_03_v",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“尝过了。”薇拉把碗往前推开半寸，“铎兰，太咸。还有热水吗？”",
      "next": "m1_03_b"
    },
    "m1_03_b": {
      "id": "m1_03_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“听见没？开工头一顿就得急着救你的汤。”诺瓦冲铎兰抬了抬碗。\n铎兰把咸鱼罐往自己面前一搂，铜手指在碗沿敲起了拍子，一脸死不认账。",
      "next": "m1_04"
    },
    "m1_04": {
      "id": "m1_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉端着碗停在长桌尽头，目光落在左手边靠墙的空位上：“这儿有人吗？”",
      "next": "m1_04_d"
    },
    "m1_04_d": {
      "id": "m1_04_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“空着，坐。”铎兰往那边扬了扬下巴，“趁烫喝，凉了更咸。”",
      "next": "m1_04_b"
    },
    "m1_04_b": {
      "id": "m1_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "她扫了一圈桌边，挑了左手边最靠墙的座位坐下，碗在桌沿摆正。第一口吃得很慢，第二口就顺了。",
      "next": "m1_05"
    },
    "m1_05": {
      "id": "m1_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "加热台旁的架子上挂着一排搪瓷杯，每只把手都写着呼号，字迹有新有旧。最旧那只缠了两圈胶带，胶带底下还压着两个字：“长机”，被一笔划掉了。",
      "next": "m1_05_b"
    },
    "m1_05_b": {
      "id": "m1_05_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你从柜子里摸出一只空白备杯，搁到薇拉手边，又放下一支油笔。\n她握着笔想了很久，先在杯身写下“AU-11”，盯了两秒，拇指把墨蹭掉，重新写上“夜枭”。",
      "next": "m1_06"
    },
    "m1_06": {
      "id": "m1_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜进门时，汤已经凉了一半。她没坐，站在加热台边端着碗吃，顺手把一叠纸搁到你手边：白鹭船员名单，手抄的一份。",
      "next": "m1_06_b"
    },
    "m1_06_b": {
      "id": "m1_06_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“那个甲板工推进手术室了。腿保住了。”她说，“我刚从舰医那儿回来。”",
      "next": "m1_06_n"
    },
    "m1_06_n": {
      "id": "m1_06_n",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“还特意回去问了一趟？”诺瓦抬起头。",
      "next": "m1_06_c"
    },
    "m1_06_c": {
      "id": "m1_06_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“总得知道人救成什么样。”伊芙娜扒掉最后两口，“吃你的。碗里汤要结皮了。”",
      "next": "m1_07"
    },
    "m1_07": {
      "id": "m1_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "留言板旁边有人一巴掌拍在桌上。三号洗衣机的滚筒让人锁死了。上锁的说省电，等着洗的说里头闷着一整箱工作服。诺瓦要直接撬锁，铎兰让她先把那箱湿衣服搬下来。吵了半分钟，滚筒一动不动。",
      "next": "m1_07_b"
    },
    "m1_07_b": {
      "id": "m1_07_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉放下碗：“一次四公斤，按下班时间轮。我写张表。那一箱先称一称？”",
      "next": "m1_07_c"
    },
    "m1_07_c": {
      "id": "m1_07_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "桌边静了一秒，连勺子都停了。",
      "next": "m1_07_d"
    },
    "m1_07_d": {
      "id": "m1_07_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“她已经在摸笔了。”诺瓦说。",
      "next": "m1_07_e"
    },
    "m1_07_e": {
      "id": "m1_07_e",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“听出来了。”铎兰憋着笑，“比你跟那把锁吵半天管用。”",
      "next": "m1_08"
    },
    "m1_08": {
      "id": "m1_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_cup",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜端着空碗走到杯架旁，看了眼薇拉的新杯子。\n“拿来，我一块儿收。”她把把手上多出的胶布按平，“字小一点。格子不够。”",
      "next": "m1_08_b",
      "presentationScene": "messhall"
    },
    "m1_08_b": {
      "id": "m1_08_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_cup",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“好。”薇拉重新拿起杯子，再写一遍“夜枭”，这一回字小了一号。",
      "next": "m1_08_c",
      "presentationScene": "messhall"
    },
    "m1_08_c": {
      "id": "m1_08_c",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜把空碗摞上回收口，走了。",
      "next": "m1_11"
    },
    "m1_11": {
      "id": "m1_11",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "角落那两个甲板工吃完了。一个从兜里摸出一副磨起毛边的扑克，一个人摊开两副牌，输了就翻牌重洗，嘴里念念有词。",
      "next": "m1_11_b"
    },
    "m1_11_b": {
      "id": "m1_11_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "留言板上有人撕掉一张便签，换上新的：三号洗衣机的袜子我拿走了，黑色，左脚有洞。旁边立刻有人画了个箭头：那就是我的，还我。\n门口那台热水器上挂着五个号码牌，排到第六个的人已经睡在长椅上，手里还攥着毛巾。",
      "next": "m1_12"
    },
    "m1_12": {
      "id": "m1_12",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "打牌的甲板工抬起头，打量薇拉一眼：“听说今天是你把货架抬起来的？”",
      "next": "m1_12_v"
    },
    "m1_12_v": {
      "id": "m1_12_v",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“是，我抬的。用左手，七秒，赶在过热保护前。谢谢关心。”",
      "next": "m1_12_b"
    },
    "m1_12_b": {
      "id": "m1_12_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "甲板工愣了愣：“行。你今晚要是不困，牌桌缺人。”说完低头洗牌去了。",
      "next": "m1_12_q"
    },
    "m1_12_q": {
      "id": "m1_12_q",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉转过头：“赌输赢的糖，也走配给？”她下巴朝糖罐一点，“我要是赢得太多，他们明天还够吃吗？”",
      "next": "m1_13"
    },
    "m1_13": {
      "id": "m1_13",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“我的糖。”铎兰摞起碗，铜指头在碗沿磕了两下，“每趟补助，我自己掏钱买半罐。凭本事赢，赢光了等下一罐，不赊账，也不许赖。”",
      "next": "m1_13_b"
    },
    "m1_13_b": {
      "id": "m1_13_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“第二班八点半开饭。去晚了只剩锅底，汤勺都得自己刮。”抹布往肩上一甩，他朝门口努嘴，“洗衣票按甲板贴在门口。今天有人为双袜子，在留言板上吵了半天，字都写歪三行。”\n下巴转向诺瓦：“你也来。上回的工具还躺你桌上，养熟了没有？别等它们自己长腿回机库。”",
      "next": "m1_14"
    },
    "m1_14": {
      "id": "m1_14",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦折回来拿保温杯，路过糖罐，手指一夹就顺走一颗。铎兰扬抹布虚抽她手背，啪一声落空。她连躲都懒得躲，指头一勾，糖进了掌心，袖口还蹭掉罐沿一层白霜。",
      "next": "m1_14_b"
    },
    "m1_14_b": {
      "id": "m1_14_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“少一张红桃七，上个月丢的，至今没人认账。”诺瓦拧着杯盖，念得跟短缺清单一个调，“真赌起来，庄家那边的胜率……”糖纸咬开一半，她停住，眼睛扫过桌上那副牌，“算了，你们自己玩。我先吃这一颗。”\n杯子夹到腋下，走出去两步，回头一弹，糖纸划出小弧线，正进回收口。准得很。",
      "next": "m1_15"
    },
    "m1_15": {
      "id": "m1_15",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐室的动静一层层低下去。加热台两盏灯灭了一盏，最后一盏黄光罩住长桌，照出汤渍和一圈杯底印。袜子便签底下，不知谁又添了一行小字，凑到鼻尖才看得见，墨迹还没干。",
      "next": "m1_15_b"
    },
    "m1_15_b": {
      "id": "m1_15_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉贴着墙坐，空杯转了半圈，写着“夜枭”的一面正对过道。\n她的视线从桌面扫到门口，又从门口收回杯口，背始终离墙一拳。\n铎兰抹布一甩搭上肩，收桌的动作不紧不慢，碗碟碰得叮当响。",
      "next": "m1_16"
    },
    "m1_16": {
      "id": "m1_16",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "墙角两个甲板工收好牌，套外套时压低嗓门算外环配给。第七矿站今年取暖罐少了两成，两人商量着把家里那份寄回去。\n“寄回去，运费比罐子还贵。”\n“那就买贵的那档。反正我妈收到照样骂我，骂得还响些。”",
      "next": "m1_16_b"
    },
    "m1_16_b": {
      "id": "m1_16_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉在旁边听，两句都听完了，没插一句。杯子放下时，她顺手把旁边两只歪杯摆正：缺口朝里，把手朝外，跟架上原先的排法一分不差。做完，手收回去，放在膝盖上。",
      "next": "m1_09"
    },
    "m1_09": {
      "id": "m1_09",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_cup",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两个甲板工拎着外套先撤了，空碗摞在回收口，摞得歪歪斜斜。铎兰还在擦桌，铜手指夹抹布，桌面划出一道道湿亮弧线，油污全赶进掌心那块布里。\n薇拉起身，收走自己的碗、诺瓦的碗，又顺手带上你面前那只。三只叠成一摞端去回收口，步子不快，碗底那层汤水一滴没洒。",
      "next": "m1_09_b",
      "presentationScene": "messhall"
    },
    "m1_09_b": {
      "id": "m1_09_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_cup",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“还有八分钟，我去封报告。再拖，观测局该把我当异常数据归档了。”诺瓦从托盘底下抽出屏幕，朝舷窗那头一抬下巴，“{callsign}，去窗边歇歇眼。我盯了一整晚，杯子上的倒影都快被我编进表里，编号都给它们排好了。”",
      "next": "m1_10",
      "presentationScene": "messhall"
    },
    "m1_10": {
      "id": "m1_10",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_cup",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“去吧。窗边有长椅，坐着总比站着强。”抹布回到肩上，“这边我收。手上的口子去医务舱正经处理，餐室这瓶只剩个瓶底，再抹也抹不出药来。”",
      "next": "m1_10_b",
      "presentationScene": "messhall"
    },
    "m1_10_b": {
      "id": "m1_10_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_cup",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰拎起咸鱼罐晃了晃，罐底哐当一声：“下回剩这半罐，劳驾先替我挪远点。谁再放我鼻子底下，我拿它腌下一班值班表。”\n薇拉已经在门口等了。手里那只杯子写着“夜枭”，杯口朝外，杯把朝过道。站得笔直，跟等交接班一个架势。",
      "next": "c1_vr_01",
      "presentationScene": "messhall"
    },
    "c1_vr_01": {
      "id": "c1_vr_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你推开左舷观察廊的门，鞋底声沿玻璃一路滚到尽头。整排舷窗结着薄霜，霜上有几道指头划过的亮痕，最旧那道外头挂着一颗压得很低的星，冷白，半天没动一下。\n锚地浮标排成弧线，冷白光一盏盏往左舷后退。最远端空着一个黑点：AN-14。",
      "next": "c1_vr_02"
    },
    "c1_vr_02": {
      "id": "c1_vr_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“交接前评估，给你一份。”薇拉递来复写纸，纸角压得平平整整，边沿用指甲刮过一道折痕，“你这一栏，我填了‘可担保’。”\n她点着表格，语速没变：“结论、依据、签名、日期，四栏。依据我空着。”",
      "next": "c1_vr_03"
    },
    "c1_vr_03": {
      "id": "c1_vr_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "你把复写纸翻过来，对着光看背面透出的字痕，再翻回正面。油墨还没干透，指腹一蹭就是一道蓝。\n“依据栏为什么空着？”",
      "next": "c1_vr_03_v"
    },
    "c1_vr_03_v": {
      "id": "c1_vr_03_v",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她抬手贴上舷窗，指腹压进霜里，蹭出一个小圆。圆里透出外头的黑，还有一点冷光。",
      "next": "c1_vr_04"
    },
    "c1_vr_04": {
      "id": "c1_vr_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“这里一填，报告就得往上转。到时候他们一个字一个字追着我问，凭什么这么写。”\n她盯着空栏：“问多了，下一份结论就换人写。换谁，你猜不到，我也猜不到。”",
      "next": "c1_vr_04_b"
    },
    "c1_vr_04_b": {
      "id": "c1_vr_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“结论是真的。”手离开舷窗，那个霜圈一点点化开，水珠顺着玻璃往下爬，“后来你照我报的位置收回推力。挂耳读数掉下去，我才敢喘那口气。”",
      "next": "c1_vr_05"
    },
    "c1_vr_05": {
      "id": "c1_vr_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两个人在窗边站着，谁也没说话。船体深处轻轻响了一声，大块钢板挪了挪，脚下的冷意顺着地板爬上来。\n浮标冷光一格一格往后退。薇拉望着那排灯，嘴唇动了几下，没出声，又抿住。",
      "next": "c1_vr_06"
    },
    "c1_vr_06": {
      "id": "c1_vr_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“十八个亮的，一个灭的。”她朝最远那处黑点抬了抬下巴。",
      "next": "c1_vr_06_p"
    },
    "c1_vr_06_p": {
      "id": "c1_vr_06_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“AN-14。中午那会儿灭的，之后一直没亮。”",
      "next": "c1_vr_06_q"
    },
    "c1_vr_06_q": {
      "id": "c1_vr_06_q",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "她把这个数默念了一遍，目光在 AN-14 的黑点上停了停，转回脸：“下班以后，你们一般去哪儿？”",
      "next": "c1_vr_06_b"
    },
    "c1_vr_06_b": {
      "id": "c1_vr_06_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "嗓子还是稳的。方才一直朝着窗外的脸慢慢转过来，她看着你，没催，指尖在杯壁上轻轻磕了一下，等一句回答。",
      "next": "c1_vr_07"
    },
    "c1_vr_07": {
      "id": "c1_vr_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“先去餐室，开两轮。第一轮抢热的，第二轮汤淡，能慢慢喝。”\n“吃完来这儿坐也行。加热片大半坏了，挑东头，风口背些，暖和。”",
      "next": "c1_vr_07_b"
    },
    "c1_vr_07_b": {
      "id": "c1_vr_07_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“铎兰收工后教地勤用绞刀。你想试，去三号机库；工具箱第二格别碰，先喊他。”\n“下午甲板上有牌局，赌水果糖。你往桌边一站，他们准拉你算牌，输了算你的，赢了算集体的。”",
      "next": "c1_vr_11"
    },
    "c1_vr_11": {
      "id": "c1_vr_11",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那我今晚住哪儿？”薇拉翻开交接单，纸页抖了一下，“床位号空着。值星官只让我先放行李，别的没交代。”",
      "next": "c1_vr_11_b"
    },
    "c1_vr_11_b": {
      "id": "c1_vr_11_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "你翻到走廊尽头的住舱牌：四号甲板辅助舱，三号床。备注栏一行小字：“原 AU-09 使用，待清理”。\n“原 AU-09”。木牌上这几个字被手指蹭了不知多少回，漆都磨亮，凹下去一层。",
      "next": "c1_vr_12"
    },
    "c1_vr_12": {
      "id": "c1_vr_12",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_rail_buoys",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“三号床是上铺还是下铺？”她问得很实在，手指在交接单上等着落字，“下铺的话，行李能塞床底。上铺塞不进。”",
      "next": "c1_vr_12_p",
      "presentationScene": "ship_rail"
    },
    "c1_vr_12_p": {
      "id": "c1_vr_12_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“上铺。”你抬手朝上铺的方向指了指，背包带往肩上提了提。",
      "next": "c1_vr_12_b"
    },
    "c1_vr_12_b": {
      "id": "c1_vr_12_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_rail_buoys",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“上铺……那行李得另找地方。”她又看了一眼木牌，目光在磨亮的地方多停半秒，“原 AU-09 的东西还在。明天我去查登记：没登记的送甲板办公室，有名字的留给原住户。”\n交接单折好，边角对齐：“柜子我先擦一遍。我习惯这样。”",
      "next": "c1_vr_13",
      "presentationScene": "ship_rail"
    },
    "c1_vr_13": {
      "id": "c1_vr_13",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_rail_buoys",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两个人在窗边又站了一会儿。船体某处轻响，浮标冷光从右往左一格一格退，退到最远，黑掉的那颗留在原地。",
      "next": "c1_vr_13_b",
      "presentationScene": "ship_rail"
    },
    "c1_vr_13_b": {
      "id": "c1_vr_13_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "杯子换到左手，薇拉右手插进外套口袋，指尖碰到那卷白胶布，停了停，又松开。她看窗外的时候比看你的多。人站得离你一步远，谁都不用侧身让路。\n舷窗上的霜被两个人的呼吸焐化一小片，后头的星露了出来。",
      "next": "c1_vr_14"
    },
    "c1_vr_14": {
      "id": "c1_vr_14",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_v9_ch01_rail_buoys",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那条长椅，你一般坐哪一段？”她问完，手指在窗台上轻轻点了点，等你的数。",
      "next": "c1_vr_14_p",
      "presentationScene": "ship_rail"
    },
    "c1_vr_14_p": {
      "id": "c1_vr_14_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“从东头数第三段。”你抬手朝那段空椅子点了点。",
      "next": "c1_vr_14_s"
    },
    "c1_vr_14_s": {
      "id": "c1_vr_14_s",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她走过去，在第三段坐下。两手压膝，背绷得笔直，架势跟等教官点名差不多。过了两秒，肩一松，人往窗框上一靠，腿也换了个不怎么标准的姿势。",
      "next": "c1_vr_14_b"
    },
    "c1_vr_14_b": {
      "id": "c1_vr_14_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“AN-14，这个空位我认得了。”薇拉望着窗外，停了一下，“明天点灯，我想站近点，看它怎么装。”",
      "next": "c1_vr_08"
    },
    "c1_vr_08": {
      "id": "c1_vr_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“餐室第二轮，机库，东头第三段。”她低声复述一遍，掰着指头逐项核对，抬起眼，“够我找上一会儿了。”",
      "next": "c1_vr_08_b"
    },
    "c1_vr_08_b": {
      "id": "c1_vr_08_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "她起身，回头又看了一眼长椅第三段，再走回来时，视线落在你右手上。口子还在渗血，机油浸过的地方黑了一圈。\n白胶布从口袋里摸出来，嗤啦撕下一段：“手给我。油又蹭进去了。”",
      "next": "c1_vr_09"
    },
    "c1_vr_09": {
      "id": "c1_vr_09",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你把手背递过去。她没多说，先按住胶布一半，再从边沿一点点压平，最后用拇指贴着边刮了一圈。指尖凉，劲却稳。比你稳。",
      "next": "c1_vr_09_b"
    },
    "c1_vr_09_b": {
      "id": "c1_vr_09_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她手指上也缠着同样的白胶布，贴到你手背的这条，比她自己的宽半指。\n贴完退开半步，杯子端回手里，肩抵着窗框站定。肩膀慢慢松下来，袖口整整齐齐扣好，手指搭在杯壁上不动了。",
      "next": "c1_vr_10"
    },
    "c1_vr_10": {
      "id": "c1_vr_10",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "通讯牌上的计时跳到两分钟。左舷窗外多出两个亮点：安全处的交通艇先开进场灯，再切识别灯，最后点亮对接口那圈黄灯。灯一道接一道压过来，船体跟着轻轻一震。",
      "next": "c1_vr_10_b"
    },
    "c1_vr_10_b": {
      "id": "c1_vr_10_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "杯子放回架上，杯口朝外，字朝走廊。\n“该去货舱了。我站门内侧第二个位置。你签字时看得见我，那里也看得清编号，后头的人还过得去。”薇拉把清册夹到肋下，“别让他们等。”",
      "next": "b1_01"
    },
    "b1_01": {
      "id": "b1_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号货舱封存区只开半边灯。XR-07 吊在索下，货箱上那道切开的缝正对通道，缝里渗出新鲜润滑脂的呛味；褪色编号那一面，冲着门。",
      "next": "b1_01_b"
    },
    "b1_01_b": {
      "id": "b1_01_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "封条上已经印好你的呼号，后头空着一大片，等着落字。军士长把移运单夹在腋下，守在压力门旁，眼睛钉在计时器上，指头一直捻着单子边角。\n对接口的震动顺着船体传过来，很轻，两下。门还没开，所有人已经听见了。",
      "next": "b1_02"
    },
    "b1_02": {
      "id": "b1_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉比你先到，已经站在门内侧第二个位置。手里一叠封存清册，封条编号逐位念完，又低头对了一遍，册子这才递到你手里。",
      "next": "b1_02_b"
    },
    "b1_02_b": {
      "id": "b1_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“对得上。清册三页，交接方还空着。”薇拉把册子递稳，指背在编号栏轻敲一下，“我站这一侧看编号。后面通道留着，人过得去。”\n压力门指示灯从红跳到绿，咔哒一声锁舌收回。",
      "next": "b1_03"
    },
    "b1_03": {
      "id": "b1_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "know_xr03"
          ],
          "text": "“我站这儿。”伊芙娜跨进灯下，挡在驾驶舱前，左肩白袖标亮得刺眼，“他们一进门，先看见我。”\n“你这一笔下去，我和它都留舰。我惹来的麻烦也留下。看清楚再签。”"
        }
      ],
      "text": "“货舱门，盯住。”伊芙娜站在工作灯外，手在衣兜里没抽出来，“来的是安全处韦恩少校。他只清点，事故另有人问。”\n“单子上写什么，他就提什么走。别指望他多问一句。”",
      "next": "b1_04"
    },
    "b1_04": {
      "id": "b1_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“四条路，我各算了一遍。”屏幕斜到你面前，冷光打在封条上，“交回联合，五成二；进灰塔报告，六成一；渡鸦号吞记录，一成七；东西和钥匙留你手里，四成一。”\n指尖在最后一行敲了敲：“四个数都还没算门开以后的事。”",
      "next": "b1_04_b"
    },
    "b1_04_b": {
      "id": "b1_04_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“算的是你能平安离舰的机会。依据在后面十几页，想看就翻，别客气。”\n指关节在屏框上敲了两下，屏幕往回一收：“这是门没开时的数。门一开，全部重算。”",
      "next": "b1_05"
    },
    "b1_05": {
      "id": "b1_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我这双手今晚只负责擦油。”切割枪搁上台面，没开，枪口朝墙。铎兰把铜手指在工作服上蹭了蹭，“谁要问，就说我今晚眼神不好，只认得油污，认不得编号。”",
      "next": "b1_05_b"
    },
    "b1_05_b": {
      "id": "b1_05_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“工单跟记录对好了，按刚才说的办。”\n铎兰瞟了灰鸢一眼，声音压低半格：“十分钟前，左肩装回两颗销子。明天照飞。眼前这张单，我替不了你签，笔得你自己落。”",
      "next": "b1_choice_commit"
    },
    "b1_choice_commit": {
      "id": "b1_choice_commit",
      "kind": "choice",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "门外脚步声停在压力门另一侧，不走了。XR-07 吊在索下，褪色编号正对你，货箱缝里冒着刚抹上的润滑脂味。\n移运单只剩最后一栏。笔尖悬上去，门内门外都没人催你。",
      "choices": [
        {
          "id": "ch8_concord",
          "label": "交回联合档案处。担保人签下你的呼号，条件写死：开箱时，伊芙娜本人到场。",
          "next": "cc_01",
          "reaction": "伊芙娜看了你一眼，走到你右手边半步，站定。她带队时总站那个位置。\n薇拉翻到清册第三页，在在场人员后头添了一行小字：AU-11，见证。笔迹压得很深。",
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
              "key": "ending_concord",
              "value": true
            }
          ]
        },
        {
          "id": "ch8_scarlet",
          "label": "照铎兰说的办：记录让渡鸦号自己吞，驾驶舱留在船上。",
          "requires": [
            "know_doran_scarlet"
          ],
          "next": "c1_ch_commit_scarlet",
          "reaction": "铎兰收起切割枪，放回工具箱，扣好，动作慢得跟收一件家什一样。\n薇拉看着他划掉货单上的编号，视线在你脸上停了一下，合上清册。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -2
            },
            {
              "type": "flag",
              "key": "ending_scarlet",
              "value": true
            }
          ]
        },
        {
          "id": "ch8_spire",
          "label": "“写进你的报告。伊芙娜那一栏改成四个字：不可采集。”",
          "requires": [
            "know_nova_report"
          ],
          "next": "c1_ch_commit_spire",
          "reaction": "诺瓦停了两秒，抬眼，下巴轻轻一压，把这一条单独敲进报告末尾，每个字都敲得很慢。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "ending_spire",
              "value": true
            }
          ]
        },
        {
          "id": "ch8_alone",
          "label": "驾驶舱封进渡鸦号三号货舱。钥匙归你，别交给第二个人。",
          "next": "c1_ch_commit_alone",
          "reaction": "三秒后，铎兰先笑出声，肩膀一抖，铜手指在台沿敲了一下。\n伊芙娜把钥匙推到你面前。诺瓦在表上给“渡鸦号”补了一个数，今晚头一次多出来的新行。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "ending_alone",
              "value": true
            }
          ]
        }
      ]
    },
    "c1_ch_commit_scarlet": {
      "id": "c1_ch_commit_scarlet",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“记住，今晚这东西留在船上了。”铎兰收好工具，锁扣啪地一合，“回头谁问起来，咱们只认干过的这一件。多一个字都别说。”",
      "next": "sc_01"
    },
    "c1_ch_commit_spire": {
      "id": "c1_ch_commit_spire",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“好，就照这个价成交。”诺瓦从领口拽出数据卡，指头一翻，转向薇拉，“你刚才看到了什么，照实说。”",
      "next": "c1_ch_commit_spire_b"
    },
    "c1_ch_commit_spire_b": {
      "id": "c1_ch_commit_spire_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我看到签字。”薇拉答得很快，目光没躲，“别的，没看见。”",
      "next": "sp_01"
    },
    "c1_ch_commit_alone": {
      "id": "c1_ch_commit_alone",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "封条四角压平，薇拉退回压力门内侧站定，脚跟并齐：“内侧第二个位置。门一开，我先报编号，你只管签字。”",
      "next": "nt_01"
    },
    "cc_01": {
      "id": "cc_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "concord",
      "text": "压力门滑开。进来三个人：深色常服的少校，两名提工具箱的技术员。少校姓韦恩，胸口识别牌的编号比旁人小一号，字号压得很低。\n“封条编号。”他先开口。\n薇拉翻到清册第二页，逐位念了一遍，一个字都没打顿。韦恩亲自走过去验封条，弯腰看胶口，回头才看你。",
      "next": "cc_02"
    },
    "cc_02": {
      "id": "cc_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "concord",
      "text": "韦恩只问三个问题，一个比一个短：牵引命令谁下的；货箱缝什么时候出现；今晚进过货舱的有几个人。\n移运单递过去，你报出牵引命令编号和接令时间。缝是母舰射流切的。进过舱的连同技术员，一共六个。\n他听完没表态，抬了抬下巴，技术员拍下缝口，重新校吊索，一次过。",
      "next": "cc_03"
    },
    "cc_03": {
      "id": "cc_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "concord",
      "text": "技术员抽出一叠皱巴巴的原始货单，白鹭的，上面只写着一行：“训练器材，一台”。\n韦恩两页纸并排按在台面上，指节压住角，抬头看你：“你的封条写编号 XR-07。白鹭的货单上，没这个编号。”",
      "next": "cc_03_p"
    },
    "cc_03_p": {
      "id": "cc_03_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "route": "concord",
      "text": "“货单写错了。我按实物登记。”你看着他的眼睛，笔搁在单子边上。",
      "next": "cc_03_b"
    },
    "cc_03_b": {
      "id": "cc_03_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "concord",
      "text": "这句话被原样抄进记录里。韦恩抄得很慢，笔尖一个字一个字往下压，纸背都印出了凹痕。",
      "next": "cc_04"
    },
    "cc_04": {
      "id": "cc_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "route": "concord",
      "variants": [
        {
          "requires": [
            "know_xr03"
          ],
          "text": "伊芙娜从阴影里走出来，停在你右手边半步，脚跟一并。\n“伊芙娜·卡列尔，第三小队长机。”领口一颗扣子解开，接口环露在灯下，“编号 XR-03。今晚核对实物，连我一起核。”\n韦恩的笔顿住，半秒后才往下走，这一句抄了两遍。"
        }
      ],
      "text": "伊芙娜从阴影里迈出一步，走进工作灯的光圈，眼角的细纹都被照得清清楚楚。\n“伊芙娜·卡列尔，第三小队长机。今晚进过这个货舱的人，包括我。”\n她没再往前，手缩回衣兜，站定等你把剩下的字签完。",
      "next": "cc_05"
    },
    "cc_05": {
      "id": "cc_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "route": "concord",
      "text": "广播：三号货舱。编号 XR-07 移交档案处，登记生效。担保人呼号 {callsign}。\n广播：伊芙娜·卡列尔，处置意见由“待评估样本”改为“留舰观察”，直属担保人负责。\n广播：担保人档案标记：需长期留意。",
      "next": "cc_06"
    },
    "cc_06": {
      "id": "cc_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "concord",
      "text": "技术员用四条固定带把驾驶舱锁上货板，缝口贴满封签，压上韦恩自己的章。固定、贴签、核对编号，十六分钟，一分钟不多。韦恩在交接栏签了字。\n走之前，记录折好塞进内袋，经过你身边时，视线在你胸前的黄胶带上停了一下。",
      "next": "cc_07"
    },
    "cc_07": {
      "id": "cc_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "warm",
      "tone": "duty",
      "speaker": "ivna",
      "route": "concord",
      "text": "半小时后，医务舱。伊芙娜摘下旧手套，放一只在你手边，再拆一副新的套上，指节拉紧。\n“这只给你。我戴过，里面还热。”旧手套推近半寸，“下次要按警报，先在掌心捏一捏。该按就按，别犹豫。”",
      "next": "cc_07_p"
    },
    "cc_07_p": {
      "id": "cc_07_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "route": "concord",
      "text": "“为什么给我？”你盯着那只旧手套，没马上伸手。",
      "next": "cc_07_v"
    },
    "cc_07_v": {
      "id": "cc_07_v",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "warm",
      "tone": "duty",
      "speaker": "ivna",
      "route": "concord",
      "text": "“明天他们会拿着你签的字，一句一句来问。”伊芙娜压平新手套的袖口，抬起眼，“手抖就抓住它。想起今晚怎么做的，再答。”",
      "next": "cc_08"
    },
    "cc_08": {
      "id": "cc_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "route": "concord",
      "text": "薇拉在清册第三页签完字，撕下复写纸递给你。\n“见证记录：AU-11。依据：在场。”她念了一遍，把纸角压平，“明天还有十八颗浮标要核，AN-14 得重新点亮。安全处的交通艇申请了明天的泊位，他们不会走远。”\n合上册子，她补了一句：“你今天签的每个字都是真的。这点我记得住。”",
      "next": "c1_ve_10"
    },
    "c1_ve_10": {
      "id": "c1_ve_10",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "route": "concord",
      "text": "交接结束后，薇拉在观察廊找到你，递来评估副本。你那一栏写着“可担保”，依据照旧空着。\n“这份给你留着。”指头在结论上按了一下。\n杯子搁上长椅，她站到窗边，左颊那绺长发贴在霜面上，过了会儿才拨回去。\n“明天拆夜枭右腿那只箱子。我说过要看。”",
      "next": "ending_concord"
    },
    "ending_concord": {
      "id": "ending_concord",
      "kind": "chapterOutcome",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "route": "concord",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch1_concord",
          "value": true
        }
      ],
      "text": "夜里两点，三号机库。灰鸢左肩装回两颗销子，左臂收在最省空间的角度，护着点什么。\n伊芙娜站在登舰梯下等你，把还带余温的手套塞进你手里：“这份档案从今往后跟着你。下一次，我不会再照条令答你。这句我先说。”\nXR-07 的编号留在了联合登记册上。船上的人保住了，你的呼号从此跟“曦尔计划”钉在同一页纸。",
      "outcomeId": "ending_concord",
      "continuesTo": "ch02"
    },
    "sc_01": {
      "id": "sc_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "doran",
      "text": "封条没贴。铎兰划掉货单上的驾驶舱编号，原位置补一行：报废结构件，灰鸢左肩备件。\n新打进去的两颗销子，编号也照抄上去。那两颗下午才装上，热乎劲还没过。",
      "next": "sc_01_d"
    },
    "sc_01_d": {
      "id": "sc_01_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "route": "doran",
      "text": "“两颗销子的编号是真的。”铎兰压平清单，铜指尖在数字上点了点，“让他们顺着这个查。查得到实物，就肯往下签字。”",
      "next": "sc_02"
    },
    "sc_02": {
      "id": "sc_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "doran",
      "text": "韦恩进门时，驾驶舱已经不在吊索下面。它被推进封存区最里头，灰防尘布盖严，布角压着那两颗真销子。\n少校还是三个问题。铎兰答得又慢又碎，从螺栓规格扯到去年冬天的配给土豆，磨到韦恩第三次看表。十分钟后，技术员把“报废结构件”抄进货单，带着一份干净清单走了。",
      "next": "sc_03"
    },
    "sc_03": {
      "id": "sc_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "scarlet_voice",
      "route": "doran",
      "variants": [
        {
          "requires": [
            "open_hail"
          ],
          "text": "“环带联合的 {callsign}。”电流噼啪一声，男声贴近了，“中午在锚地让出半条航道，这笔账我们记着。渡鸦号的事按盟约办，先不动船。”\n“盟约就一条：不许再有人拿配给表决定谁饿死。”"
        }
      ],
      "text": "“不认识这个呼号。”赤垣频道里，男声隔着沙沙的电流，“渡鸦号机修长替你们担保，行，先信他这一回。”\n“把话说清楚：航道要开，今晚不动船。谁先动手，谁自己收拾。”",
      "next": "sc_04"
    },
    "sc_04": {
      "id": "sc_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "route": "doran",
      "text": "“先不动船，听见了？”铎兰掐掉频道，手背在脸上蹭了一把，“顶到下一次开火。所以今晚得把那条缝接进图里。”\n“导航核心第三段备用通道，只给锚点数据加标注，航向照旧。走这条路，得自带图，没人给你喂。”\n他朝门口一偏头：“我动手，你守门。”",
      "next": "sc_05"
    },
    "sc_05": {
      "id": "sc_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "doran",
      "text": "机库灯关了三分之二，只留灰鸢头顶那一盏。你靠在卷帘边，替铎兰挡住第三个监控角度。那个角度归值班军士管，今晚当班的年轻人只想睡觉，屏幕亮着，人已经歪进椅背。\n铎兰的手比平时稳。看不出在动别人的东西，架势跟修一件拖了十四年的旧活计一模一样。核心柜打开，冷气顺着柜脚扑到小腿。",
      "next": "sc_06"
    },
    "sc_06": {
      "id": "sc_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "route": "doran",
      "text": "你回头，薇拉站在机库门口，清册摊在手上。\n视线从你脸上掠过，扫过核心柜打开的门缝，落回册页。\n“记录：三号机库，今日无异常。”笔尖填上当前时间，笔帽扣好，转身就走。\n门边工作灯晃了一下，脚步声一下一下远了。",
      "next": "sc_07"
    },
    "sc_07": {
      "id": "sc_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "route": "doran",
      "text": "“成了。”铎兰锁上核心柜，一屁股瘫坐在工具箱上，喘了两口，“十七个站，两个回话。走的是旧中继。十一年了，他们居然还开着接收机，电费都没人催。”\n工具箱第二格的钥匙按进你手心，铜手指冰凉：“拿着。以后里面这摊事，咱俩一起收拾。”",
      "next": "sc_08"
    },
    "sc_08": {
      "id": "sc_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "doran",
      "text": "你的证词里有七句假话：五句关于一件根本不存在的报废结构件，两句关于灰鸢左肩的报废原因。\n伊芙娜从头到尾读了两遍，一个字没问。袖标往上拉了拉，拆开一副新手套戴上，牌子跟锚地那天一样。",
      "next": "sc_08_d"
    },
    "sc_08_d": {
      "id": "sc_08_d",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "route": "doran",
      "text": "“明天核 AN-14。”她合上证词，指节在封面上敲了一下，“你跟我一台升降机，别让我等。”",
      "next": "c1_ve_11"
    },
    "c1_ve_11": {
      "id": "c1_ve_11",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "route": "doran",
      "text": "交接前，薇拉在记录台上删掉一行。你替渡鸦号留记录时，她就站在门内侧第二个位置，眼睛没眨。\n“这行，我没报。”光标从原因栏退出来，她的手还压在键盘上，白胶布被屏光照得发亮。\n“明天核浮标，我看见什么写什么。今天这一次……原因先空着。”",
      "next": "ending_scarlet"
    },
    "ending_scarlet": {
      "id": "ending_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "route": "doran",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch1_scarlet",
          "value": true
        }
      ],
      "text": "天亮之前，铎兰敲了敲灰鸢的左肩装甲，铜指节当当响：“这台机器明天归我。你把证词核对好，检查时各管各的。”\nXR-07 留在三号货舱，盖着那块灰防尘布。安全处的交通艇带着一份干干净净的清单离舰，赤垣频道静成一片沙沙声，霜环航道上多了一条不写进图的缝。\n“工单我会补齐。”说完就走，铜手指在门框上敲了一下。",
      "outcomeId": "ending_scarlet",
      "continuesTo": "ch02"
    },
    "sp_01": {
      "id": "sp_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "nova",
      "text": "XR-07 的神经桥接接口交到诺瓦手上时，条件写在便签上，只有一行：伊芙娜·卡列尔，不可采集。\n便签读了两遍，她没问为什么，转身去接数据链。技术员进门时，移交单“编号”一栏还空着。韦恩盯着空栏看了三秒，落笔签字。\n驾驶舱装上交通艇货架，编号没有跟着走。",
      "next": "sp_02"
    },
    "sp_02": {
      "id": "sp_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "route": "nova",
      "text": "“发出去了。看，确认编号。”屏幕转过来，她指尖点着回执，“母舰已经解除对渡鸦号的锁定。读数到手，这一趟它该走了。”\n“中尉那一栏写不可采集，备注我填‘样本不可及’。”屏幕收回，她揉了揉眼角，“这行是我加的。至少照这份报告，他们要不走她。”",
      "next": "sp_03"
    },
    "sp_03": {
      "id": "sp_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "route": "nova",
      "onEnter": [
        {
          "type": "trust",
          "who": "ivna",
          "amount": -1
        }
      ],
      "text": "伊芙娜在气闸门口截住你，手里还捏着刚摘下的手套。\n“不可采集，四个字，我看见了。”每个字都咬得清楚，“这笔交易到此为止。下次动我的档案，先来问我。”\n“拿我谈价钱的事，别再有第二回。”",
      "next": "sp_04"
    },
    "sp_04": {
      "id": "sp_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "nova",
      "text": "她说完转身就走，没等你张嘴。走廊那头，诺瓦靠在观察廊门边看着，从头到尾没插一句。\n等你走近，她才侧身让开半步。",
      "next": "sp_05"
    },
    "sp_05": {
      "id": "sp_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "route": "nova",
      "text": "“刚才我一开口帮你，那一栏就得添上我的名字。”诺瓦靠回长椅，两条腿伸直，“再算下去，我就会琢磨怎么让签过的东西好看。这种报告，我见得多了，也写得多。”\n腿收回来，鞋跟在地板上磕了一下：“所以我没接话。话不好听，我知道。”",
      "next": "sp_06"
    },
    "sp_06": {
      "id": "sp_06",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "route": "nova",
      "text": "诺瓦从领口拽出一张旧数据卡，拍在台面上。卡面没有编号，边角磨得发白。\n“私人备份，你们几个都没往里放。”卡片翻了个面，她用指腹压住，“有些话，我想自己留着。至少这点空地方，先留住。”\n伸手去拿保温杯，晃出一声空响，她顺口骂了句廊道的加热片，骂得挺脏，骂完自己先笑了。",
      "next": "sp_07"
    },
    "sp_07": {
      "id": "sp_07",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "route": "nova",
      "text": "“我算过，你以后多半会后悔这笔交易。”诺瓦点了点报告，指甲在屏幕上敲出轻响，“数留在我这儿，交上去的先写待观察。”\n“过些时候再看。明天有新情况，我补。”",
      "next": "sp_08"
    },
    "sp_08": {
      "id": "sp_08",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "nova",
      "text": "交通艇离舰前，技术员锁死货架，驾驶舱固定带在灯下反出一道白光。它被运走时没有编号，只挂一张写着“受检器材”的标签。\n航线图上多了三个长期观测点，最近一个离 AN-14 只有四十公里。薇拉站在货舱门口，看着那台驾驶舱推进对接通道，手里的清册一直没合上。",
      "next": "c1_ve_12"
    },
    "c1_ve_12": {
      "id": "c1_ve_12",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "route": "nova",
      "text": "薇拉把报告副本读了两遍，推到你面前：中尉那一栏写着“不可采集”。\n“这里，我空着。”她停了一下，“起初以为是漏项。读到这一句，才记起自己的笔在这里停过。”\n副本折成清册宽度，夹在第三页后头。\n“还没想明白。以前写评估，答案总是很快。这次我想再等等。”",
      "next": "ending_spire"
    },
    "ending_spire": {
      "id": "ending_spire",
      "kind": "chapterOutcome",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "route": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch1_spire",
          "value": true
        }
      ],
      "text": "交通艇离开二十分钟后，诺瓦把报告推到机库台面上，最后一行是她手写的：\n“呼号 {callsign}：停止观测。个人备注，诺瓦。”\n灰塔拿到了数据，联合拿到空编号，渡鸦号拿到一份已经划掉的采购需求。伊芙娜那一栏从此写着“不可采集”，你的呼号头一回被写进灰塔长期观测档案。\n诺瓦在你的呼号旁留下那个数。日期栏还空着。",
      "outcomeId": "ending_spire",
      "continuesTo": "ch02"
    },
    "nt_01": {
      "id": "nt_01",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "neutral",
      "text": "钥匙收进自己口袋，贴着腿侧一沉。三号货舱安静下来，吊索钢丝吃劲的细响都听得见。XR-07 留在渡鸦号上，清单多出一行：“结构件：三号货舱，限舰内”。\n封条上只有你一个呼号，后头大片空白。军士长抽走移运单时手抖了一下，又赶紧按平。",
      "next": "nt_02"
    },
    "nt_02": {
      "id": "nt_02",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "neutral",
      "text": "韦恩在证词上盖下“待核实”三个字，带走一份不完整的清单。翻到最后一页，“移交对象”一栏空着，笔尖在纸上悬了一秒。\n“这个编号留在舰上，就得有人替它负责。”他合上文件夹，看着你。",
      "next": "nt_02_p"
    },
    "nt_02_p": {
      "id": "nt_02_p",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "route": "neutral",
      "text": "“我知道。”你没躲他的视线，手按在移运单的存根上。",
      "next": "nt_02_b"
    },
    "nt_02_b": {
      "id": "nt_02_b",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "route": "neutral",
      "text": "他走之前回头看了你两秒，视线在你胸前的黄胶带上停了停。那种眼神你认得。他在记你的呼号，一笔一画地记。",
      "next": "nt_03"
    },
    "nt_03": {
      "id": "nt_03",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "route": "neutral",
      "text": "伊芙娜靠在医务舱门口等你，手里转着一卷没用完的绷带。\n“东西留下了，三边的人都会来敲门。谁来问，都得从你这张签字单问起。”\n袖口拉平，绷带收进兜里：“我带队，问话你接。手套今晚先放你那里，别拿去擦机油。”",
      "next": "nt_04"
    },
    "nt_04": {
      "id": "nt_04",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "workshop",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "route": "neutral",
      "text": "铎兰当着你的面焊死工具箱第二格的锁。焊点歪歪扭扭，明摆着是故意的，焊渣还崩到地上弹了两下。\n“焊死了。要开，只能连箱盖一起切。”焊枪线绕上胳膊，“我也得切。”\n“我还是觉得这办法悬。不过东西留在船上，总归看得住。”\n他拧紧灰鸢左肩最后两颗销子，拍了两下装甲：“明天这台机器照样飞。”",
      "next": "nt_05"
    },
    "nt_05": {
      "id": "nt_05",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "route": "neutral",
      "text": "诺瓦在表上给渡鸦号补了一行：此人经常改变计划。本次保全了船员。\n“四成一。这回数里掺了我的判断。”她扣上屏幕，望向那十八颗浮标，“明天把 AN-14 点起来。给后面的船留盏准灯，省得人人靠猜。”",
      "next": "c1_ve_13"
    },
    "c1_ve_13": {
      "id": "c1_ve_13",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hold",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "route": "neutral",
      "text": "封条贴好以后，薇拉在压力门前站了很久，四个角挨个按了一遍，指腹压过胶边。\n“这口箱子留在船上。”她说，“三边都会再来。检查官今晚带走的清单不完整，明天他还会带人来补。”\n接口箱的扣带又收紧一格，咔一声。\n“明天第一班，我跟你去点浮标。”",
      "next": "ending_standing_alone"
    },
    "ending_standing_alone": {
      "id": "ending_standing_alone",
      "kind": "chapterOutcome",
      "chapter": "ch01",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "route": "neutral",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch1_neutral",
          "value": true
        }
      ],
      "text": "钥匙在你口袋里，XR-07 在三号货舱，三边的档案上都写着你的呼号。\n灰鸢的左肩明天归铎兰，白鹭的甲板工明天做第二次手术，AN-14 明天要点亮。渡鸦号头一回为一件东西，把三边一起得罪。\n机库的灯一盏盏灭下去，只剩灰鸢身上那盏，照着它空了一块的左肩。",
      "outcomeId": "ending_standing_alone",
      "continuesTo": "ch02"
    },
    "c1_v7_graykite_parts": {
      "id": "c1_v7_graykite_parts",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_graykite_features",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "他从灰鸢左肩滑下来，铜色左臂挂着油，右眉那道断口疤被灯照得发亮，手里还捏着半截油笔。\n“认这块深色替换肩板，在机体左边。牵引钩折好了，出库先避开挂架，剐花漆我可不管补。”他拍了拍手写单，“三段喷口换过喉管，温度上限抬一档，寿命就少三分之一。旧编号磨了，改装账还没补。签这里，我好腾手收工具。”",
      "next": "c1_07"
    },
    "c1_v7_nightowl_arms": {
      "id": "c1_v7_nightowl_arms",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_nightowl_features",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "右臂是一整条探测臂，末端三片镜片叠在一起，无手、无枪，不承重。左臂是标准机械手，五指能扣能撑。它右腿外侧还挂着一只接口箱，漆色跟机身对不上。",
      "next": "c1_v7_nightowl_receiver"
    },
    "c1_v7_nightowl_receiver": {
      "id": "c1_v7_nightowl_receiver",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_intro_nightowl_full",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "凑近看，那只接口箱的序列号那一块被人磨平了，只剩一圈发亮的锉痕，边角还留着没磨净的旧漆。",
      "next": "c1_ve_02"
    },
    "c1_v7_release": {
      "id": "c1_v7_release",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_release_return_pre_reveal",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "你松开挂钩的时候，锁扣在横梁上刮出一道深白痕，火星甩进黑里。白鹭脱钩，十八米灰鸢猛地一沉，三秒，姿态拉回。牵引索收尽，读数归零，走。",
      "next": "c1_31"
    },
    "c1_v7_reveal": {
      "id": "c1_v7_reveal",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "shot_c1_xr07_reveal",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "货箱盖翻起来。切缝还烫，白烟卷着润滑脂味冲出。三米长的旧式分离驾驶舱卡在缓冲架里，外壳全是新接缝，褪色编号 XR-07 正对舱门，神经桥接端口一排排亮起冷绿自检灯。",
      "next": "c1_33"
    },
    "c1_v7_landing": {
      "id": "c1_v7_landing",
      "kind": "dialogue",
      "chapter": "ch01",
      "scene": "hangar_docked",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "灰鸢落地的时候，你把左臂收得很慢，慢到地勤以为你在省液压。机械锁扣咔地咬死，机库顶灯一盏盏压下来，舱门在身后合拢。",
      "next": "c1_lz_01",
      "presentationScene": "battle",
      "variants": [
        {
          "requires": [
            "delayed_scramble"
          ],
          "text": "灰鸢落地的时候，你把左臂收得很慢，慢到地勤以为你在省液压。机械锁扣咔地咬死，机库顶灯一盏盏压下来，舱门在身后合拢。"
        }
      ]
    }
  }
};

export default CHAPTER;
