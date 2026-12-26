// 钢翼盟约 — 第三章 · 沧澜（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 3,
  "id": "ch03",
  "nodeIdPrefix": "c3_",
  "title": "第三章 · 沧澜",
  "badge": "第三章",
  "status": "complete",
  "entry": "c3_01",
  "nextChapter": "ch04",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "一条正常完整路径 14,000–15,000 个中文可读字符（不含标点、空白、数字与拉丁字母）；实际值见 contentActual 与同目录 ch03-notes.json。"
  },
  "contentActual": {
    "mainPathCjk": 15646,
    "corpusCjk": 22863,
    "nodes": 299,
    "choices": 8,
    "options": 24,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch03-selfcheck.mjs（临时自检脚本，非交付物）的默认（有界）口径：从 c3_01 按引擎语义（requires / nextIf / variants / 选项顺序 / effects）走 64 条有界路径（8 个选择节点 × 8 个选项索引，越界取最后一个可用项）+ 3 条显式正常路线 + 4 条策略路线；只统计该路径上真正显示的文本（节点文本或命中的变体 + 被选项的文案 + 该选项的反应），不把互斥分支相加；语料总量统计全章节点文本、变体、选项文案与选项反应。CJK 判定为 [\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-FAFF]，不含标点、空白、数字与拉丁字母。本轮不做「节点 × 旗标」的逐状态枚举：本章 requires 总数为 0，旗标不构成门槛，静态链接遍历（全部 target 存在、299 节点从入口静态可达、无环）与逐状态枚举在本章等价。重复键审计直接读 ch03.mjs 源码统计 nodes / outcomes 两张表第一层键；当前 299 / 4，重复 0，加载后的对象与源码键数一致。",
    "routeWitness": {
      "mainPath_allFirstAvailable": 17054,
      "mainPath_allSecondAvailable": 16032,
      "mainPath_allLastAvailable": 15646,
      "routeA_standard_direct": 16006,
      "routeB_coast_detour": 16982,
      "routeC_graytower_paid_window": 15626,
      "out_ch3_concord": 16101,
      "out_ch3_scarlet": 17263,
      "out_ch3_spire": 17137,
      "out_ch3_neutral": 17040,
      "minimumWitnessedPath": 15626
    },
    "toneSplit": {
      "corpus": {
        "combat": 2906,
        "duty": 13521,
        "offDuty": 6436
      },
      "allFirstAvailable": {
        "combat": 2104,
        "duty": 9576,
        "offDuty": 5374,
        "offDutyShare": 0.3151
      },
      "allLastAvailable": {
        "combat": 2075,
        "duty": 9458,
        "offDuty": 4113,
        "offDutyShare": 0.2629
      }
    },
    "audit": {
      "boundedWalks": 64,
      "boundedWalksRange": [
        16101,
        17263
      ],
      "boundedWalksAllTerminal": true,
      "staticLinks": {
        "reachableFromEntry": 299,
        "unreachable": 0,
        "cycles": 0,
        "requiresTotal": 0,
        "missingTargets": 0
      },
      "duplicateKeys": {
        "nodesKeys": 299,
        "outcomesKeys": 4,
        "loadedNodes": 299,
        "loadedOutcomes": 4,
        "duplicates": 0
      },
      "previousFullSearch": {
        "mode": "full（保留，本轮未运行）",
        "states": 140063,
        "cap": 400000
      }
    },
    "note": "四个章末结果各有一条见证路径（本轮 64 条有界走法口径：最短 16,101，最长 17,263；三条显式「正常路线」15,626 / 16,006 / 16,982；最短主干 15,646）。全部高于 14,000 的下限：本轮不做逐状态穷举，改用「64 条有界走法 + 静态链接 + 重复键审计」，因为本章 requires 总数为 0，旗标不构成门槛，两种口径在本章等价。取舍与逐项理由见 ch03-notes.json 的 contentActual.trimPolicy 与 repairsR2。"
  },
  "decisions": [
    "c3_choice_city",
    "c3_choice_market",
    "c3_choice_veteran",
    "c3_choice_detour",
    "c3_choice_plateau",
    "c3_choice_firefight",
    "c3_choice_sea",
    "c3_choice_name"
  ],
  "outcomeNodeIds": [
    "out_ch3_concord",
    "out_ch3_scarlet",
    "out_ch3_spire",
    "out_ch3_neutral"
  ],
  "scenes": [
    "orbit",
    "planet_approach",
    "city",
    "coast",
    "surface",
    "landbattle",
    "seabattle",
    "hangar",
    "medbay",
    "ship_rail",
    "quarters",
    "bridge",
    "quarters_closed",
    "shot_c3_port_land",
    "shot_c3_old_face_watches",
    "shot_c3_plateau_record",
    "shot_c3_antenna_defense",
    "shot_c3_empty_beach_intercept",
    "shot_c3_split_harbor",
    "shot_c3_dyke_evacuate",
    "shot_c3_sea_nightowl",
    "shot_c3_sea_graykite",
    "shot_c3_sea_both",
    "shot_v9_ch03_port_pump"
  ],
  "companionMilestones": {
    "ivna": [
      "东岬海堤：同类之间的第一句实话，以及一条不替她决定的退路",
      "台地下的临时口令：她把指挥权交出来一分钟，让薇拉把话说完",
      "章末：只有她一个人投弃权"
    ],
    "doran": [
      "港区修一台民用泵，顺手替两个矿站留话",
      "雨棚底下的一句话：名字是别人写的，手艺是自己的",
      "章末：他把工装收成两包，说一包是给新的地方留的"
    ],
    "nova": [
      "观测表上第一次出现「不确定，原因是薇拉·厄兰」",
      "台地基站里把活体读数从清单上划掉",
      "章末：她自己按下发送键，第一个交出去"
    ],
    "vera": [
      "上街买东西：按手册说话，被店主当成怪人",
      "军需栈房：看着档案照片一句话没说",
      "台地遮棚下第一次主动提问（问主角要什么）",
      "对着正式命令说出第一次「我不想」"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch3_concord": {
      "chapter": "ch03",
      "title": "章末结果 · 第二副桌上的报告",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "她自己选了联合。当面核对档案，把“薇拉·厄兰”的处置写成附件，签上自己的名字。",
      "consequences": [
        "基廷把移交窗口从「下一班交通艇」改成「随船到联合港当面核对」，他的权限没有涨，耐心涨了。",
        "渡鸦号多了一份编号登记：辅机序列二期 AU-11 仍在编，但档案身份栏被划掉，改成待核。",
        "死航线第二段锚链解码（锚链钥匙第二段）留在船上的导航核心，副本由你自己保管，没有进任何一边的档案。",
        "薇拉在报告末尾自己写了一行：本人不同意移交，理由口述。",
        "渡鸦号按凌晨的窗口回到沧澜轨道，航向联合港外的汇合点；联合的护航艇跟在四十公里外面，不进射界也不离开。"
      ],
      "nextHook": "联合港的档案室会开两次门：一次给基廷，一次给你。",
      "continueHint": "第四章从「她当着编制说不同意、而窗口已经排到联合港」继续：船已经在沧澜轨道上，被三边同时追踪，薇拉在船上。",
      "continuesTo": "ch04"
    },
    "out_ch3_scarlet": {
      "chapter": "ch03",
      "title": "章末结果 · 不入名单的名字",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "她选了赤垣，要去外环亲眼看看矿站怎么过冬。这回往哪去，是她自己定的。",
      "consequences": [
        "赤垣在澜港的军需栈房后面给出了一条不写进图的接应线，接头词是一句货物问价。",
        "死航线第二段锚链解码随她一起走，渡鸦号留下的是一份改写过的通航记录，矿物名对不上但电码对得上。",
        "铎兰把工具箱第二格腾空了一半，他说那里本来是留给矿站过冬的第三条线的。",
        "基廷当天晚上就把「辅机序列 AU-11 去向不明」写进了报告——他没有点名渡鸦号，但把日期写得很清楚。",
        "她自己去外湾把接应线接上了，回来的时候带着手写字条；船按凌晨的窗口回到沧澜轨道，人没有少，夜枭的接口箱也按汛前检修单接回通电。"
      ],
      "nextHook": "外环十七个矿站里，有五个会先知道这条路存在；另外十二个要靠别的办法。",
      "continueHint": "第四章从「船上多了一条不写进图的线、人的位置没有变」继续：船已经在沧澜轨道上，被三边同时追踪，薇拉在船上。",
      "continuesTo": "ch04"
    },
    "out_ch3_spire": {
      "chapter": "ch03",
      "title": "章末结果 · 自愿被看",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "她亲自接上灰塔观测频道，用三十天被观测换一份编号对得上的档案原件。条款先让诺瓦逐条看过。",
      "consequences": [
        "灰塔的观测窗口先从湳礁台站开始，台站由渡鸦号自己选、自己带人上去验电，观测局的保安只能站在门外。",
        "维斯特要的活体读数被写在条款第七行；诺瓦在旁边手写批注：可撤回，需本人每十天确认一次。",
        "死航线第二段锚链解码只交出一半，另一半留在夜枭的存储器里，读取口令在薇拉自己手上。",
        "基廷发现名单上多了一行观测局编号，他第一次在报告里写了「程序冲突」。",
        "观测单元装到船上的主桅后面，船按凌晨的窗口回到沧澜轨道；技术员是诺瓦，薇拉留在自己的岗位上。"
      ],
      "nextHook": "观测站的三十天里，维斯特会试着让一段航道再失效一次，好让对照组有第二个样本。",
      "continueHint": "第四章从「船上多了一份三十天的观测条款、观测单元已经装在船上」继续：船已经在沧澜轨道上，被三边同时追踪，薇拉在船上。",
      "continuesTo": "ch04"
    },
    "out_ch3_neutral": {
      "chapter": "ch03",
      "title": "章末结果 · 留在舰上",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "三边的要求全压回纸面。她不交出去，也不下船。天气窗口一开，渡鸦号入轨等下一步，等来的只会是别的船。",
      "consequences": [
        "三份要求都留在舰桥战术台上：基廷的移交单、赤垣的接应线、灰塔的观测登记；每一份都没有签字。",
        "渡鸦号在风暴过去、跑道重新亮灯以后入轨等待天气窗口；夜枭的接口箱按汛前检修单接回通电，接缝封条完好，签名是薇拉。",
        "死航线第二段锚链解码进了导航核心，读取需要三把钥匙：你的、诺瓦的、薇拉的。",
        "船员第一次公开分裂：伊芙娜要求所有人不得私下接任何一边的通讯，铎兰当场说他做不到；两个人后来都没有收回自己那句话。"
      ],
      "nextHook": "三边都看见了这艘船没有倒向任何一边，所以三边都会再来一次——下一次不会只带纸。",
      "continueHint": "第四章从「三个人同时被要求站队、船员公开分裂且没有和解」继续：船已经在沧澜轨道上，被三边同时追踪，薇拉在船上。",
      "continuesTo": "ch04"
    }
  },
  "nodes": {
    "c3_01": {
      "id": "c3_01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "沧澜轨道上静得能听见通风管里的风拐弯。\n主屏挂着一列排队号：锚点浮标从北极一路亮到赤道，二十一枚，间隔一样，轮流照同一片海。渡鸦号吊在队尾，引擎压到最低档，活像一辆靠边等灯的老货车，连喇叭都不敢按。",
      "next": "c3_01_b"
    },
    "c3_01_b": {
      "id": "c3_01_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥各守各位。伊芙娜在战术台核落地许可编号，每核完一个，抬头扫一眼计时器。诺瓦在观测台换数据卡，两根细辫垂在肩前晃。铎兰捏着备件单缩在角落等签字，单子边角被铜手指捻出了毛。",
      "next": "c3_02"
    },
    "c3_02": {
      "id": "c3_02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "死航线那半段数据在导航核心外码成十二个包裹，放了一整夜。谁先递出去，谁就攥住那半条路。船上四个懂行的都算过这笔账，算盘拨得山响，谁也没先张嘴。",
      "next": "c3_02_b"
    },
    "c3_02_b": {
      "id": "c3_02_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "十二个包裹装的不止航向：第二座锚点解码、过点母线电压，还有三秒钟静默。那三秒所有仪器照常运转，公文里一个字没记。诺瓦把那三秒另抄了一份，压在数据卡夹最底下，没塞进任何包裹。",
      "next": "c3_03"
    },
    "c3_03": {
      "id": "c3_03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“三家都回了。”诺瓦转过观测板，辫梢扫过一摞数据卡，“航道处要十二个包按标准格式交，换明天十四点十分窗口。赤垣拿着矿站货价表，先打听压舱矿石还剩多少。灰塔话最少，只要第二座锚点过点时间，精确到秒。”",
      "next": "c3_04"
    },
    "c3_04": {
      "id": "c3_04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“航道处管窗口，赤垣探口风，灰塔换数据。”伊芙娜把航道图推过来，指尖敲在三条线的岔口，“先挑一家，另两家我来回。别三家都吊着，谈崩了再往上报。”",
      "next": "c3_04_c"
    },
    "c3_04_c": {
      "id": "c3_04_c",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“顺路把菜买了。”伊芙娜头也不抬，又添一句，“膳食舱骂三天了。今天再空手回船，全船啃罐头啃到风暴进湾。”",
      "next": "c3_05"
    },
    "c3_05": {
      "id": "c3_05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_keating",
          "value": true
        }
      ],
      "text": "基廷从舰桥后侧踱下来，灰文件夹夹在腋下，封皮上一个字没有：“审核没完。这一带只有沧澜能接船，落地许可归我签。采买、换挂架，也记进这一栏。”",
      "next": "c3_05_b"
    },
    "c3_05_b": {
      "id": "c3_05_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷抽一页递给诺瓦：“第四栏往后都签了。港务批哪档窗口，许可从批准时起算六小时。超时算滞留，费用挂船账。钟一响，账就自己往上长。”",
      "next": "c3_06"
    },
    "c3_06": {
      "id": "c3_06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷翻开首页，又慢慢合上，指尖在封皮上压平：“还有份人事记录要核。先核字面。人员怎么处置，另办。”",
      "next": "c3_07"
    },
    "c3_07": {
      "id": "c3_07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "说完他转身去核对码头水文，只留一个后脑勺。伊芙娜在战术台底下按了两键，舰桥记录灯悄没声熄了一颗。",
      "next": "c3_07_b"
    },
    "c3_07_b": {
      "id": "c3_07_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你走到战术台，把三条线又捋一遍。航道处直来直去：交东西，拿窗口。赤垣绕着弯：用货价表上的词回话，等于认下自己看得懂。灰塔最短：一个数字换一个数字。三条线并排亮着，回复栏一个比一个空。",
      "next": "c3_choice_city"
    },
    "c3_choice_city": {
      "id": "c3_choice_city",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三个光点还在闪。落地窗口只有三档，错过这班，就得等沧澜的天气带过去。",
      "choices": [
        {
          "id": "c3_orb_full",
          "label": "按标准流程交：十二个包裹全给航道处，走明天十四点十分窗口。",
          "next": "c3_or1_a1",
          "reaction": "伊芙娜调出标准格式移交单，逐份念编号，十二个包一个没漏。基廷站在旁边从头看到尾，半个字没说，只在最后一页敲了敲文件夹。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_orb_full",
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
          "id": "c3_orb_first",
          "label": "先落地再算账：让诺瓦用清单格式回执，把窗口往前压。",
          "next": "c3_or1_b1",
          "reaction": "诺瓦在回执末尾添一行技术备注，把“已收到”改成“已收到，内容待核”。她晃了晃数据卡：“这行字能卡住联合盖章，够他们把船拖到落地再说。”",
          "effects": [
            {
              "type": "flag",
              "key": "c3_orb_first",
              "value": true
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            }
          ]
        },
        {
          "id": "c3_orb_clock",
          "label": "把过点时间卖给灰塔，换自选落地窗口和一份对时文件。",
          "next": "c3_or1_c1",
          "reaction": "灰塔回执来得最快：一串校验码、一个落地窗口、一纸对时文件，签发单位是观测局第三观测组。伊芙娜看完，把文件按在台面上说：“回头贴起来，让全船看看这价钱。”",
          "effects": [
            {
              "type": "flag",
              "key": "c3_orb_clock",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            }
          ]
        }
      ]
    },
    "c3_or1_a1": {
      "id": "c3_or1_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "十二个包裹逐个验过。第四十分钟，航道处回执到了，窗口锁死在次日十四点十分。基廷签完自己那栏，笔帽咔一声扣好，插回口袋，转身时鞋跟在地板上磕出两响。",
      "next": "c3_or1_a2"
    },
    "c3_or1_a2": {
      "id": "c3_or1_a2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“收好，问起来就亮这份。”她把副本夹进舰桥夹板，“你照这条路走，我替你答。下回想抄近路，先招呼我一声，一起看。”",
      "next": "c3_or1_end"
    },
    "c3_or1_end": {
      "id": "c3_or1_end",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "窗口定在次日下午。等待排进轮值：机库做汛前检修，仓库清点要带下船的空罐工具，舰桥照旧每四小时记一次轨道。该歇的人先回住舱，等港务叫船。排班表贴上墙不到一刻钟，住舱那头已经响起呼噜。",
      "next": "c3_dt01"
    },
    "c3_or1_b1": {
      "id": "c3_or1_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "回执发出，发送时间往后拨了六分钟：“裕度就这么点，够用。”\n她把板子扣到胸前：“明天十三点十分，压下来了。那格原给一条运水产的船。昨天翻在浅滩，空了出来。”",
      "next": "c3_or1_b2"
    },
    "c3_or1_b2": {
      "id": "c3_or1_b2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“十三点十分，提前一小时。”伊芙娜盯着主屏，指节在台沿敲了一下，“原来那条船的名字留着，查得到我们占了谁的窗口。落地后把排班表复印一份，贴膳食舱门口。”",
      "next": "c3_or1_b3"
    },
    "c3_or1_b3": {
      "id": "c3_or1_b3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "落地窗口改到次日十三点十分。提前的一小时记进排班表，旁边仍留着那条翻船的编号。",
      "next": "c3_dt01"
    },
    "c3_or1_c1": {
      "id": "c3_or1_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vester",
      "text": "灰塔频道里风扇低响。“过点时间收到了。”维斯特语速不快，“和几份预测都对不上，很好。”\n“窗口改到明天十三点四十分。对时文件随回执附上，留着核旧时刻。”",
      "next": "c3_or1_c2"
    },
    "c3_or1_c2": {
      "id": "c3_or1_c2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "text": "“这份登记只管观测。”维斯特接着说，“我没签保护，也没答应接收你们。要担保，另找肯签的人。”",
      "next": "c3_or1_c3"
    },
    "c3_or1_c3": {
      "id": "c3_or1_c3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "频段断掉。指挥台多了一纸对时文件，诺瓦读了两遍，逐项校对时刻，附件里只有对时记录。基廷在后侧看完，没有发作，只把文件夹搭扣按响两次。咔。咔。",
      "next": "c3_or1_c4"
    },
    "c3_or1_c4": {
      "id": "c3_or1_c4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“早了半小时，对时文件也到手了。”伊芙娜说，“观测局会留这笔交易记录，往后别忘是谁收的。”",
      "next": "c3_dt01"
    },
    "c3_dt01": {
      "id": "c3_dt01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "落地窗口锁死，伊芙娜把舰桥人员分了班。一班去食堂，二班在观察廊待命，任务是把新发的那几箱补给吃掉一部分。膳食舱的原话：“新菜进船前，先腾地方。”",
      "next": "c3_dt02"
    },
    "c3_dt02": {
      "id": "c3_dt02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "观察廊是封闭加压舱，一排落地舷窗，玻璃上全是细划痕和薄霜，窗边几节长椅，一张积灰的记录台。渡鸦号在这里侧着身，舷窗外是沧澜的弧线和那颗苍白的素月，挪得慢，爬过一格窗框要老半天。",
      "next": "c3_dt03"
    },
    "c3_dt03": {
      "id": "c3_dt03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰拎着加热袋进来，倒出旧罐头、两包没泡开的干粮，热水壶往长椅上一墩：“分了吧，凑一顿。”\n“落地得多买点带叶子的菜。连着见这几只铁罐，舌头快锈了。”",
      "next": "c3_dt04"
    },
    "c3_dt04": {
      "id": "c3_dt04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦挑起一罐，勺柄敲敲罐底：“换配方了。三年前那回，咸得我记到现在。”\n她问铎兰还记不记得。铎兰想半天，说好像也咸。诺瓦把罐子推过去：“那你试，看新配方有没有长进。”",
      "next": "c3_dt05"
    },
    "c3_dt05": {
      "id": "c3_dt05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "加热袋的水汽糊了舷窗一层白。薇拉坐在最里侧长椅，把干粮掰碎泡进热水，掐着表算时间。第四分钟舀起尝一口，眉头一皱，勺子放回去，又等了半分钟。",
      "next": "c3_dt06"
    },
    "c3_dt06": {
      "id": "c3_dt06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“等它自己泡开，班都换完了。”铎兰隔着盖子按住薇拉的杯子，往下压了两下，“压碎，快。”\n薇拉再尝，眉头松开，捧着杯子又喝一口。",
      "next": "c3_dt07"
    },
    "c3_dt07": {
      "id": "c3_dt07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“原来要先压。”杯盖放回去，磕出轻轻一声，“手册漏了这条。”",
      "next": "c3_dt08"
    },
    "c3_dt08": {
      "id": "c3_dt08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "吃完，诺瓦把空罐按大小摞好，罐口全朝同一边。铎兰擦干半边长椅就走，剩下一半水渍留在窗台，慢慢渗深。舷窗外沧澜转过一格，素月滑出窗框，又从另一头进来。",
      "next": "c3_dt09"
    },
    "c3_dt09": {
      "id": "c3_dt09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉把杯子搁回长椅，从背心口袋摸出白胶布，把右手中指松脱的一圈重新缠紧。胶布卷塞回去，两只手落回膝盖。她不说话，也不走，就坐着看行星慢慢转。",
      "next": "c3_dt10"
    },
    "c3_dt10": {
      "id": "c3_dt10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "廊里只剩两个人。舷窗下的加强肋把灯光切成一条一条，落在她偏大的灰蓝背心上。胸口那条旧姓名条洗得发白，认不出字。",
      "next": "c3_dt11"
    },
    "c3_dt11": {
      "id": "c3_dt11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“第三节最平，坐这儿。”薇拉拍了拍椅面，往里挪开半个人宽，“第四节有颗钉翘着，昨天硌了我一下。”",
      "next": "c3_dt12"
    },
    "c3_dt12": {
      "id": "c3_dt12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你说好。舱廊静下来，只剩通风管的风声，还有远处水管里的流水声。她把脚往前挪了半寸，鞋跟踩上长椅下的横杆，肩膀松下来。",
      "next": "c3_rl01"
    },
    "c3_rl01": {
      "id": "c3_rl01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "交班前清点下船物品：空保温壶两只、购物单一张、修泵工具包一只、灰鸢备用销子四枚。伊芙娜逐项打勾，到销子那行停笔，问是不是从机库领的。铎兰说是，单子他签了。",
      "next": "c3_rl02"
    },
    "c3_rl02": {
      "id": "c3_rl02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把杯子收进柜子，杯口朝上：“菜钱走公账，收据我带回来。进店先问清，再往下谈。”\n她捏了捏胶布卷：“这个今天省着用。上个月分掉小半卷，差点不够自己缠。”",
      "next": "c3_rl03"
    },
    "c3_rl03": {
      "id": "c3_rl03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“那卷是铎兰送的。”诺瓦收起观测板，笑了一声，“你再往公账上记，他得翻半天箱子，找一张压根没开过的领用单。”",
      "next": "c3_rl04"
    },
    "c3_rl04": {
      "id": "c3_rl04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“原来是他送的。”薇拉翻到本子后半页，写下铎兰的名字，又添一行。\n合上本子，塞进救生背心内袋，隔着布按了按那卷胶布。",
      "next": "c3_rl05"
    },
    "c3_rl05": {
      "id": "c3_rl05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "廊灯按班次暗了一档。铎兰拎走空罐，边走边敲，敲到第三下，被走道那头的伊芙娜看了一眼，停了手。素月转到窗框正中，停两秒，滑了出去。",
      "next": "c3_rl06"
    },
    "c3_rl06": {
      "id": "c3_rl06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "夜里又换一轮班。有人端着空杯回住舱，有人拎着工具去接班，渡鸦号还吊在轨道上等。\n次日下午，港务按预约窗口点名。伊芙娜核完末遍时刻，听见“渡鸦号”三个字，才让各岗位备进近。",
      "next": "c3_ap01"
    },
    "c3_ap01": {
      "id": "c3_ap01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏上的沧澜蓝得发亮，云带把蓝色割成几段，露出来的陆地全是硬的：岩脊、断口、浅色岩台，找不出一大片平地。晨昏线从左下斜切过去，半座城还亮着灯。",
      "next": "c3_ap01_b"
    },
    "c3_ap01_b": {
      "id": "c3_ap01_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "大气边缘在屏外亮成一条细线。穿过第一条云带时，船身轻轻颤，节奏均匀，像底下有人用指节敲桌沿。再往下，海面露出来：大片深蓝夹着几块浅色，从轨道上分不清是礁还是滩。",
      "next": "c3_ap02"
    },
    "c3_ap02": {
      "id": "c3_ap02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "右上角，素月缓缓越过云层，苍白表面散着大小环形山。沧澜只有这一颗卫星。航道图叠上去，几条人工航路绕着它走，在行星前交汇。",
      "next": "c3_ap03"
    },
    "c3_ap03": {
      "id": "c3_ap03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“素月，单卫星，无行星环，磁场正常。”诺瓦切到登陆说明，指尖点过一行行数据，“空气能呼吸，气压比舰里高一档。海况重，下海都穿救生背心，扣带互相检查一遍。”",
      "next": "c3_ap04"
    },
    "c3_ap04": {
      "id": "c3_ap04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "澜港从云缝里露出轮廓，沿海岸拉成长条，一头深水泊位，一头礁石。空港在城北，一条着陆带被海水围着，两侧排着低矮厂房和临海养殖槽。",
      "next": "c3_ap04_b"
    },
    "c3_ap04_b": {
      "id": "c3_ap04_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“一点零五个标准，比舰内重三成左右。”诺瓦盯着重力读数，“落地走慢点，别学铎兰跳舱门。他跳过，膝盖疼三天。”",
      "next": "c3_ap05"
    },
    "c3_ap05": {
      "id": "c3_ap05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉站在主屏右后方，离舷窗三步、战术台四步：“进港十一项。第七项要机组确认外骨骼损伤。”\n她顿了一下：“灰鸢挂架在死航线裂的那道口，我还没补报。”",
      "next": "c3_ap06"
    },
    "c3_ap06": {
      "id": "c3_ap06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“现在补。落地前写进清单，原因栏填挂载应力，把刚才的测量值附上。”",
      "next": "c3_ap07"
    },
    "c3_ap07": {
      "id": "c3_ap07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "warm",
      "tone": "duty",
      "speaker": "vera",
      "text": "“马上补。”她翻到第七项写两行，笔别回胸口，“挂载应力，测量值也附了。”",
      "next": "c3_ap07_b"
    },
    "c3_ap07_b": {
      "id": "c3_ap07_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_port_land",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "港务频道：渡鸦号，着陆带二，进港航线清空，地面风速七级，阵风十一级，横风上限八级，允许进近。停了一拍，又补：泊位东侧第三排，机库备有两台吊车，用不用自定。",
      "next": "c3_ap08",
      "presentationScene": "planet_approach"
    },
    "c3_ap08": {
      "id": "c3_ap08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "着陆带迎面压来：先见白色浪线，再见礁石被潮水泡出的黑，最后是一排排褪色混凝土框。起落架触地，船身一沉，舷窗外溅起大片浅水。这里重力更重，你扶着战术台站直，膝盖比平时费劲。",
      "next": "c3_ap08_b"
    },
    "c3_ap08_b": {
      "id": "c3_ap08_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "引导车从跑道旁开来，车顶黄灯闪烁。牵引杆接上，整艘船被拖着穿过水泥地，停进低矮机库之间。舷窗外，栈桥上晾着渔网，几个孩子边跑边回头看。",
      "next": "c3_cy00"
    },
    "c3_cy00": {
      "id": "c3_cy00",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "接舷手续、卸货单都办完，天色偏黄昏。街灯没亮，店里先亮；雨两小时前停了，屋檐还在滴水。伊芙娜把三小时地面时间写进排班：补给、修件、吃饭，各记各的单。三小时，一分不多给。",
      "next": "c3_cy01"
    },
    "c3_cy01": {
      "id": "c3_cy01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "港区街面湿着，雨停不久。矮房外墙管线成排，屋檐下没收的衣服往下滴水，一下一下打在装卸轨上。渡鸦号的人放了三小时地面时间。",
      "next": "c3_cy01_b"
    },
    "c3_cy01_b": {
      "id": "c3_cy01_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "街上照常过日子：空车一节节滑过装卸轨，路口热食车掀开锅盖，白汽糊掉半张招牌。小孩蹲在水沟边看了一会儿，起身走了。霜环外环见不着这个，船上更见不着。",
      "next": "c3_cy02"
    },
    "c3_cy02": {
      "id": "c3_cy02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰把单子拍进你手里，背面蹭着铜臂的油：“十八号栈房后那台民用泵，昨天烧了线圈。我答应今晚修出水。”\n他翻过纸：“这面是菜。看准了，膳食舱骂罐头骂了三天，零件都没它们难伺候。”",
      "next": "c3_cy03"
    },
    "c3_cy03": {
      "id": "c3_cy03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉落后你右侧半步，背着偏大的灰蓝救生背心，胸口还贴着前任主人的旧姓名条。她手指缩在袖口，白胶布缠到第二指节。看街跟看仪表一个路数：先看边，再看中间，最后才看人。",
      "next": "c3_cy03_b"
    },
    "c3_cy03_b": {
      "id": "c3_cy03_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "买菜单是三行手写字，中间一行被红笔圈了两圈：鱼干不要最便宜的。落款是膳食舱值班员，名字后头画了一只小锅。",
      "next": "c3_cy04"
    },
    "c3_cy04": {
      "id": "c3_cy04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“鲜菜四公斤，鱼干两公斤，鸡蛋十二个。”薇拉照着单子核一遍，“还得问能不能按周结。对方要是不肯，我就不问第二遍。我们那边这么教的。”",
      "next": "c3_cy05"
    },
    "c3_cy05": {
      "id": "c3_cy05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "街口头一家杂货铺，门口挂塑料帘，印着一条洗白的鱼。店里亮着灯，柜台摆玻璃罐，五十来岁的女人正擦秤盘，膝边趴着条老狗。",
      "next": "c3_cy05_b"
    },
    "c3_cy05_b": {
      "id": "c3_cy05_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "罐里是腌菜干货，封纸压着日期。墙上木牌写着今日价钱，三行里有一行划掉重写。门外空车滑过装卸轨，小铃铛响了一路。",
      "next": "c3_cy06"
    },
    "c3_cy06": {
      "id": "c3_cy06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉在柜台前站直，递出清单：“您好，渡鸦号下来的。要鲜菜四公斤、鱼干两公斤、鸡蛋十二个。”\n她顿了顿：“想问能不能按周结账。您不方便的话，我不再问第二遍。”",
      "next": "c3_cy07"
    },
    "c3_cy07": {
      "id": "c3_cy07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "抹布停在秤盘上。女店主看看她，又看看你，眉毛挑了起来。老狗抬了抬眼皮，配合地汪了一声，又趴回去。台秤指针晃两下，停在零位。",
      "next": "c3_cy08"
    },
    "c3_cy08": {
      "id": "c3_cy08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "等了一会儿，薇拉慢慢收回清单：“那……不打扰了。”\n手垂到身侧，她望你一眼，清单攥在指间，折回去一半又停住。",
      "next": "c3_choice_market"
    },
    "c3_choice_market": {
      "id": "c3_choice_market",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "女人把抹布搭上肩，目光在薇拉和你之间来回转，等谁先开口。",
      "choices": [
        {
          "id": "c3_mk_rescue",
          "label": "接话救场：按这条街的口气把话说圆，说船上的姑娘头回上街。",
          "next": "c3_cy_a1",
          "reaction": "女人笑出声，笑到一半自己咳了两下，回手就往秤上抓菜。她说头回上街都这样，她自己头回买菜，把整条街的价问了三遍。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_mk_rescue",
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
          "id": "c3_mk_hold",
          "label": "放手让她自己收尾：退到一边，让她按自己的方式谈完。",
          "next": "c3_cy_b1",
          "reaction": "薇拉看你一眼，把清单重新摊平。这回她照着店主的问话一条条答，答得慢，没再提第三条。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_mk_hold",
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
          "id": "c3_mk_leave",
          "label": "换一家。你折起清单，朝店主点头，带她掀帘出去。",
          "next": "c3_cy_c1",
          "reaction": "薇拉跟着出来，在帘外站定：“第二家铺子，一百二十米，步行两分钟。”她记得一点没错，说这话时眼睛还盯着脚边的水洼。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_mk_leave",
              "value": true
            }
          ]
        }
      ]
    },
    "c3_cy_a1": {
      "id": "c3_cy_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "女人边抓菜边问：哪条船，停多久，鸡蛋要不要挑大的。你一句她一句，秤盘越堆越高，最后她塞进两把干辣椒：“船上没这个，拿去试。”",
      "next": "c3_cy_a2"
    },
    "c3_cy_a2": {
      "id": "c3_cy_a2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉盯着秤盘，结账时接过两只袋子：“这些，一共多少？”\n问完抿了抿嘴，回头看你，把袋口攥得死紧。",
      "next": "c3_cy_a3"
    },
    "c3_cy_a3": {
      "id": "c3_cy_a3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "出了帘子，薇拉走到第二个路口才把袋子换手：“那两把辣椒，收据上没写。”\n她看你：“送我们的？回船怎么记？”",
      "next": "c3_cy_a4"
    },
    "c3_cy_a4": {
      "id": "c3_cy_a4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰从栈房那头过来，伸手接过袋子：“她送的。真要记，写我。”\n“这家雷姐，男人十六年前跑外环，回家趟数还没汛期多。下回来报一声船上下来的，她照样塞。”",
      "next": "c3_cy_a5"
    },
    "c3_cy_a5": {
      "id": "c3_cy_a5",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“雷姐。”薇拉念了一遍，低头看袋里多出的辣椒，“那下回，我带只空袋子来。”",
      "next": "c3_cy_a6"
    },
    "c3_cy_a6": {
      "id": "c3_cy_a6",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "三只袋子，你拎一只，她拎两只。街灯在湿路面亮起来，把一长串影子投在装卸轨上晃。",
      "next": "c3_cy_a6_b"
    },
    "c3_cy_a6_b": {
      "id": "c3_cy_a6_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "街对面有人收衣服，顺手关窗。雷姐把塑料帘拉下一半，狗钻出来跟了三步，自己折回去。",
      "next": "c3_cy_b6_b"
    },
    "c3_cy_b1": {
      "id": "c3_cy_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“鱼干四条。鸡蛋……不挑，照价来。”薇拉答完，站着等下一问。\n女店主把秤盘往前一推：“你这姑娘，问一句答一句，机器啊？”",
      "next": "c3_cy_b2"
    },
    "c3_cy_b2": {
      "id": "c3_cy_b2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉停半秒：“不是。抱歉，我头一回自己买鱼干。讲价一般从多少起？”\n她下意识举起清单，又压低，盯着店主等答案。",
      "next": "c3_cy_b3"
    },
    "c3_cy_b3": {
      "id": "c3_cy_b3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "女人看了她一会儿，把鱼干重数一遍，多添一条：“下回想买多少直接说，带钱来就行。”扎紧袋口，往柜台边一推：“拎这儿，底下沾水。”",
      "next": "c3_cy_b4"
    },
    "c3_cy_b4": {
      "id": "c3_cy_b4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "出了门，薇拉翻看多出的鱼干，标签印着店址和手写日期：“还多给一条。”\n她望向帘子：“我刚都准备走了，以为她会赶人。”",
      "next": "c3_cy_b5"
    },
    "c3_cy_b5": {
      "id": "c3_cy_b5",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“你后来直接问价，她就知道怎么接。”你说，“下回照样问。”",
      "next": "c3_cy_b6"
    },
    "c3_cy_b6": {
      "id": "c3_cy_b6",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "鱼干尖角从纸袋里戳出来，蹭着你的掌心。往回走，薇拉的步子变了，一路在数铺面，数到第七家自己停了。",
      "next": "c3_cy_c4_b"
    },
    "c3_cy_b6_b": {
      "id": "c3_cy_b6_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "到第二个路口，她把清单翻面，在最底下添了一行：下次带空袋子。写完折好，折痕压得很齐。",
      "next": "c3_cy09"
    },
    "c3_cy_c1": {
      "id": "c3_cy_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "第二家铺门口堆着空桶，柜台后的男人正给旧线圈缠胶布。你没提买菜，先说要找泵。男人手上停了半拍，抬头问你们船上有没有会看电容的。",
      "next": "c3_cy_c2"
    },
    "c3_cy_c2": {
      "id": "c3_cy_c2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把两只袋子放门外，进去翻开线圈：“第三圈烧了。绕回去时得换个方向。”\n男人看她三秒，把改锥递了过来。",
      "next": "c3_cy_c3"
    },
    "c3_cy_c3": {
      "id": "c3_cy_c3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "线圈绕完，薇拉在裤子上擦干手，回头找你：“菜照平时价，比隔壁便宜。”\n她看一眼改锥：“这次先修东西才搭上话。下回我想先开口问人。”",
      "next": "c3_cy_c4"
    },
    "c3_cy_c4": {
      "id": "c3_cy_c4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把袋子分开：菜自己拎，鱼干给你，鸡蛋兜在怀里，两条胳膊收得很紧。",
      "next": "c3_cy_c4_b"
    },
    "c3_cy_c4_b": {
      "id": "c3_cy_c4_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "第二家铺门外的空桶积了半桶雨水，漂着一只塑料盖。你们走过时，男人在背后喊：下午还下雨，记得把桶收进屋。",
      "next": "c3_cy09"
    },
    "c3_cy09": {
      "id": "c3_cy09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“北边矿站退下来的，退役单还挂着。”他挑出烧坏的线圈，铜线烧穿的洞比指甲盖还大，“两台新泵压在联合物资处等报关。这儿急着用水，只能买旧货回来修。”\n他捏着线圈摇头：“钱花两遍，干活还是这堆老铜线。”",
      "next": "c3_cy10"
    },
    "c3_cy10": {
      "id": "c3_cy10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉蹲下，把泵铭牌和旧线圈编号抄进小本子。她没吭声，抄完翻给你看：泵一个号，矿站退役单一个号，差一位数。",
      "next": "c3_cy11"
    },
    "c3_cy11": {
      "id": "c3_cy11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_v9_ch03_port_pump",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰装回线圈，合闸通电。泵吭哧两声，水上来了。他甩甩铜手指：“问谁修的，就说机库阿吉斯。”\n他压低声音：“也替我递句话，一〇七、一一二两台新泵卡在报关。有门路的，帮忙问问。”",
      "next": "c3_cy12",
      "presentationScene": "city"
    },
    "c3_cy12": {
      "id": "c3_cy12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_v9_ch03_port_pump",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“这话留给谁听？”薇拉问。",
      "next": "c3_cy12_v8_doran",
      "presentationScene": "city"
    },
    "c3_cy14": {
      "id": "c3_cy14",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "港区民政所设在码头后的老楼，门口牌子褪了色，写着户籍、婚姻、死亡登记三个窗口。第三个窗口今天只开半天，号牌发到四十一，刚叫到九。",
      "next": "c3_cy15"
    },
    "c3_cy13_b": {
      "id": "c3_cy13_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“手续问到了。”诺瓦翻开观测板，“旧档三档：公开凭船号，限船级找船长签字，封存要安全处批条。”\n她点第二栏：“六年前那次失踪在这一档。让伊芙娜签字，就能看。”",
      "next": "c3_cy14"
    },
    "c3_cy15": {
      "id": "c3_cy15",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦在楼梯口等你们，观测板夹在腋下：“六年前霜环外环失踪备案，这里列了十一条。看这条。”\n她把屏幕递近：“薇拉·厄兰，二十四岁。备案职务栏写的是码头军需栈房资料员。”",
      "next": "c3_cy16"
    },
    "c3_cy16": {
      "id": "c3_cy16",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“查一〇七号矿站报关单，撞上了这个名字。”诺瓦合上观测板，“这页怎么翻出来的，我也存了档。问起来有原单可对。”",
      "next": "c3_cy17"
    },
    "c3_cy17": {
      "id": "c3_cy17",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "军需栈房在港区最深处：铁门、猫、外墙挂着一排旧缆绳。看门的姓石，六十出头，左手缺半根小指。你们进去时，他正把缆绳按号分三堆，动作慢，没一根分错。",
      "next": "c3_cy18"
    },
    "c3_cy18": {
      "id": "c3_cy18",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "石师傅抬眼看了薇拉一下，手里拆股的缆绳停住。低下头，拇指又顺着原绳股慢慢分开。",
      "next": "c3_cy19"
    },
    "c3_cy19": {
      "id": "c3_cy19",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "“六年前，军需栈房归外环管。”石师傅嗓子发干。他放下缆绳，右手小指抵着裤缝：“你们查哪条？”",
      "next": "c3_choice_veteran"
    },
    "c3_choice_veteran": {
      "id": "c3_choice_veteran",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "栈房铁门半开，外面的雨打在缆绳上，顺着绳股往下淌。薇拉站在你左后方，手缩在袖口里。",
      "choices": [
        {
          "id": "c3_vt_front",
          "label": "正面说来意：把薇拉的名字、编号和旧机组名单全摊到桌上。",
          "next": "c3_cy_d1",
          "reaction": "你说完，石师傅看了薇拉很久，才问：“这姑娘自己知道多少？”",
          "effects": [
            {
              "type": "flag",
              "key": "c3_vt_front",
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
          "id": "c3_vt_ask",
          "label": "先提报关单：用两台泵的单号开口，让他自己决定谈不谈人。",
          "next": "c3_cy_e1",
          "reaction": "石师傅把缆绳重新分三堆，分完第一堆才开口：“单号能查，人名也能查。前者不用问安全处，后者要。”",
          "effects": [
            {
              "type": "flag",
              "key": "c3_vt_ask",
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
          "id": "c3_vt_step",
          "label": "让她自己问。你退到门口。",
          "next": "c3_cy_f1",
          "reaction": "薇拉上前半步，站到缆绳堆前。她看着石师傅，三秒后才开口。你留在她身侧，听她说完。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_vt_step",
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
    "c3_cy_d1": {
      "id": "c3_cy_d1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "你把名字说出口：薇拉·厄兰，编号 AU-11。说完才发觉栈房静得能听清雨滴从缆绳落到水泥地上。",
      "next": "c3_cy_d2"
    },
    "c3_cy_d2": {
      "id": "c3_cy_d2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "石师傅转身进里屋。抽屉发涩，拉到第二次才开。他捧出个铁皮盒，盒漆只剩一角，掀开是一叠皮筋捆着的旧纸和一张硬卡。",
      "next": "c3_cy_d2_b"
    },
    "c3_cy_d2_b": {
      "id": "c3_cy_d2_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "里屋窄，墙上钉两层木架，摆着缆绳样品和旧账本。窗台一只无盖搪瓷缸，缸底留着茶渍圈。铁皮柜里除了文件图纸，还塞着一把不能用的量规。",
      "next": "c3_cy_d3"
    },
    "c3_cy_d3": {
      "id": "c3_cy_d3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "“她是我的领航。”石师傅把硬卡推过柜台，“六年前出事那天，我在地面。后来等到的，就这几样。”\n卡片上，年轻女人穿联合作训飞行服，左肩名字条整整齐齐。",
      "next": "c3_cy_d4"
    },
    "c3_cy_d4": {
      "id": "c3_cy_d4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "柜台玻璃压着水汽，硬卡边角卷了毛。照片里的女人黑短发参差，左颊垂一绺长发，灰绿眼睛，左瞳外缘一圈深色环。\n你抬头。柜台前这张脸连脖子右侧那颗小痣都落在同一处。雨檐滴水，没人先开口。",
      "next": "c3_cy_d5"
    },
    "c3_cy_d5": {
      "id": "c3_cy_d5",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉双手托着卡片，拇指卡在白边，指腹压出一道白印。\n“这不是我。”\n她盯了很久，檐水顺着门缝往里淌，才补上第二句：“我天天在镜子里见这张脸。可她的事，我一件都不知道。”",
      "next": "c3_cy_d6"
    },
    "c3_cy_d6": {
      "id": "c3_cy_d6",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "铁皮盒底压着一份发脆的复印件。死亡登记栏写得清楚：霜环外环，失踪，认定死亡，姓名薇拉·厄兰，年龄二十四，认定日期六年前十一月九日。\n石师傅抽出来，沿着柜台推过去，指尖在日期上点了点，示意薇拉收好。",
      "next": "c3_cy_d7"
    },
    "c3_cy_d7": {
      "id": "c3_cy_d7",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "石师傅从盒底摸出塑封袋，里面一只机械秒表，表盘停在 00:00，表壳右侧刻着姓名缩写。\n“空救生艇里捞的，捞上来就停了。”他捏着袋边，没松手，“一直留着。总想着她回来会找这块表。”",
      "next": "c3_cy_d8"
    },
    "c3_cy_d8": {
      "id": "c3_cy_d8",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_old_face_watches",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉解下颈绳上的秒表，搁到塑封袋旁，表壳磕在柜面上，轻轻一声。\n两只表同款，表盘都停在零位。她那只表壳空着，袋里那只右侧刻着姓名缩写。",
      "next": "c3_cy_d9",
      "presentationScene": "city"
    },
    "c3_cy_d9": {
      "id": "c3_cy_d9",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_old_face_watches",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_knows_fake_id",
          "value": true
        }
      ],
      "text": "两只表并排搁在柜台上，表盘映着门外灰白的天光。雨声从门槛底下淌进来。\n石师傅的手压在裤缝上，指节绷得发白；薇拉盯着那张硬卡，眼皮没动一下。",
      "next": "c3_cy10a",
      "presentationScene": "city"
    },
    "c3_cy_e1": {
      "id": "c3_cy_e1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你把两台泵的单号抄在旧报纸边角：一〇七，一一二。退役单和报关单差了一位。\n石师傅低头对了两遍，把两个报角拼到一起，手指压住接缝，半天没挪。",
      "next": "c3_cy_e2"
    },
    "c3_cy_e2": {
      "id": "c3_cy_e2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "“报关单，明天我托人问。”石师傅把报角叠齐，掌心按在折痕上。\n他抬眼又看薇拉，声音沉了一格：“这张脸我认识。六年前，她死了。”",
      "next": "c3_cy_e3"
    },
    "c3_cy_e3": {
      "id": "c3_cy_e3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "他转身进里屋，捧出一只铁皮盒，抽屉涩得拉开两下才动。皮筋捆着旧纸和一张硬卡。\n卡上的人黑短发参差，左颊留一绺长发，灰绿眼睛，左瞳外缘一圈深环。硬卡塑封边已经泛黄。",
      "next": "c3_cy_e4"
    },
    "c3_cy_e4": {
      "id": "c3_cy_e4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "你离卡片两米，离柜台前那个活人半步。两米够看清五官，半步用不着看清。\n薇拉没动，手指在袖口里蜷紧，腕上的白胶布让灯照出一道亮。",
      "next": "c3_cy_e5"
    },
    "c3_cy_e5": {
      "id": "c3_cy_e5",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“她是哪天……”薇拉盯着卡片，又问一遍，“登记写的哪天？”\n石师傅说，六年前，十一月九日。\n她低声跟着念了一遍，嘴唇动了动，攥住袖口，指节顶起一层布。",
      "next": "c3_cy_e6"
    },
    "c3_cy_e6": {
      "id": "c3_cy_e6",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_old_face_watches",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "盒底塑封袋里躺着一只机械秒表，停在 00:00，表壳右侧刻着姓名缩写。\n薇拉解下颈绳上那只，并排放上柜台。同款两只，她那表壳干干净净，一个字没有。",
      "next": "c3_cy_e7",
      "presentationScene": "city"
    },
    "c3_cy_e7": {
      "id": "c3_cy_e7",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_old_face_watches",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_knows_fake_id",
          "value": true
        }
      ],
      "text": "石师傅把报角收进抽屉，回头将死亡登记复印件推过来：“这份拿去，原件留我这儿。”\n松手后又添一句：“她要问起我，就说小石。”",
      "next": "c3_cy10a",
      "presentationScene": "city"
    },
    "c3_cy_f1": {
      "id": "c3_cy_f1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我想查薇拉·厄兰，二十四岁，六年前在霜环外环失踪。能查到她当年的编号吗？我现在用 AU-11，是另一份档案。”\n她把抬起的手放回柜台边，站直，等石师傅答话。",
      "next": "c3_cy_f2"
    },
    "c3_cy_f2": {
      "id": "c3_cy_f2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "石师傅看了她很久，眼神从脸挪到袖口，又挪回来。铁皮盒拿出来时，他掌心在盖上停了一下才掀开。\n盒里一张硬卡、一叠旧纸、一只塑封袋。",
      "next": "c3_cy_f3"
    },
    "c3_cy_f3": {
      "id": "c3_cy_f3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "硬卡上的年轻女人黑短发参差，左颊垂一绺长发，灰绿眼睛，左瞳外缘一圈深环。\n死亡登记复印件写着：霜环外环，失踪，认定死亡，认定日期六年前十一月九日，年龄二十四。两张纸并排，照片和名字对得上。",
      "next": "c3_cy_f4"
    },
    "c3_cy_f4": {
      "id": "c3_cy_f4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉两手扣住柜台边沿：“我的报到文件上，也写着这个名字。”\n她抬眼，声音放轻：“我想知道她从前的事。您能讲讲吗？”",
      "next": "c3_cy_f5"
    },
    "c3_cy_f5": {
      "id": "c3_cy_f5",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_old_face_watches",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "石师傅把塑封袋推到她面前。里面的机械秒表停在 00:00，表壳右侧刻着姓名缩写。\n薇拉解下颈绳那只，并排放好。同款，她那只表壳无字，表带却磨得发亮。",
      "next": "c3_cy_f6",
      "presentationScene": "city"
    },
    "c3_cy_f6": {
      "id": "c3_cy_f6",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_old_face_watches",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_knows_fake_id",
          "value": true
        }
      ],
      "text": "“她是我的领航。这只刻字的，从空救生艇里找回来。”石师傅点了点塑封袋，又看另一只表，“你这只和她同款，怎么到你手里，我说不上来。”\n他把死亡登记复印件对折推来：“她的名字和日期，都在这上面。”",
      "next": "c3_cy10a",
      "presentationScene": "city"
    },
    "c3_cy10a": {
      "id": "c3_cy10a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "雨小了。薇拉把复印件收进救生背心内袋，两只秒表装进同一只袋，袋口折了三折，隔着布按了按，站了一会儿。\n走到门口，她在门槛上蹭净鞋底的水，才迈上街。",
      "next": "c3_cy11a"
    },
    "c3_cy11a": {
      "id": "c3_cy11a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦在街对面等着，观测板夹在腋下，两条细辫被雨气打湿：“登记和石师傅的话对得上。”\n她看了看薇拉，压低声音：“你和照片里的人是什么关系，这栏我先填不确定。还得往下查。”",
      "next": "c3_cy12a"
    },
    "c3_cy12a": {
      "id": "c3_cy12a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“先这么写吧。”薇拉把背心内袋按平，“她的事还有这些人记着。我的表从哪儿来，也得找。”",
      "next": "c3_cy13a"
    },
    "c3_cy13a": {
      "id": "c3_cy13a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "一只猫从栈房墙头跳下来，正落在两人中间，抖了抖身上的水，甩了薇拉一裤脚，走开了。\n街灯次第亮起，港区泡在湿橙色里，积水的车辙一条条反光。",
      "next": "c3_cy14a"
    },
    "c3_cy14a": {
      "id": "c3_cy14a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出港区时，灰鸢的挂架已经修好，新销子比旧件粗一档。十八号栈房后那台泵还在抽水，响得人耳朵发麻，泵壳上印着刚才那只手的掌痕。",
      "next": "c3_cy15a"
    },
    "c3_cy15a": {
      "id": "c3_cy15a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "港区广播：风暴带自东向西经过澜湾，预计后天傍晚进湾，海面风力升至九级，锚点浮标转入维护。\n停了两秒，电流响过一遍：作业窗口只留到风暴进湾前，夜航船一律推迟出港。",
      "next": "c3_cy16a"
    },
    "c3_cy16a": {
      "id": "c3_cy16a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "从今晚算，离风暴进湾还有两天。够把港区该核的字核完，再跑一趟台地。\n那座基站的备用电源还挂着，记录仪的时间戳是核对死航线第二段锚链的最后办法。眼下，这最后办法只剩唯一一趟。",
      "next": "c3_cy17a"
    },
    "c3_cy17a": {
      "id": "c3_cy17a",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜在栈房门口摊开地图，指节压住卷边：“台地来回四小时。今晚回船，天亮上坡。”\n她接通机库：“派重载车，把灰鸢和夜枭送北台地待命，天亮前到。我们开两辆改装车上去。”\n收起电台，她点向东岬：“今晚够绕一段海堤，到检修道就回船。去不去？”",
      "next": "c3_choice_detour"
    },
    "c3_choice_detour": {
      "id": "c3_choice_detour",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "地图摊在弹药箱上。东岬那条线是铅笔添的，轻得快要看不见；台地线印得清清楚楚。两条线在坡底旧堤口碰头。",
      "choices": [
        {
          "id": "c3_dt_coast",
          "label": "走东岬：今晚沿海堤绕一圈，明早再上坡。",
          "next": "c3_co01",
          "reaction": "伊芙娜把地图折起收好。走海堤到检修道就回船，车留在堤口；明早接上诺瓦，再同上台地。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_dt_coast",
              "value": true
            }
          ]
        },
        {
          "id": "c3_dt_direct",
          "label": "海堤先不去，明天七小时全留给台地。",
          "next": "c3_dt_d1",
          "reaction": "伊芙娜指腹在台地线上按了一下：“行，明天专跑这趟。风暴过后路基得断一半，该查的全查完再下来。”",
          "effects": [
            {
              "type": "flag",
              "key": "c3_dt_direct",
              "value": true
            }
          ]
        }
      ]
    },
    "c3_dt_d1": {
      "id": "c3_dt_d1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "钥匙抛过来，你抬手接住。“今晚回船，天亮出发。薇拉跟我一台，你和诺瓦一台。上去用短报，报编号。”\n她指尖在地图上敲了敲：“台地这趟七小时。路上想聊就聊，下坡以后该忙了。”",
      "next": "c3_sf01"
    },
    "c3_co01": {
      "id": "c3_co01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "东岬海堤上了年头，石板让海风磨得发涩，缝里钻出一层贴地草。太阳压在海面上，把石板烤成暖褐色。\n远处澜港的灯一盏盏亮起，在水线拉成白绳；出海渔船排队回湾，桅顶绿灯一颗接一颗，慢吞吞往家挪。",
      "next": "c3_co02"
    },
    "c3_co02": {
      "id": "c3_co02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜把改装车停在堤口检修道，从后座拎出两只保温壶，一只塞给你，一只夹在自己腋下。\n拧开盖，白汽扑脸，汤还烫嘴。味道照旧淡，淡得能照出人影，胜在热。",
      "next": "c3_co03"
    },
    "c3_co03": {
      "id": "c3_co03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“一千二百米，到那边堤口等我们。”伊芙娜喝口汤，被烫得眯了下眼，“我陪薇拉走慢点。”\n她望向远处灯火，声音低下来：“六年前我来这儿接过人。等到最后，没接着。”",
      "next": "c3_co04"
    },
    "c3_co04": {
      "id": "c3_co04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你走前头。身后两串脚步一前一后，都不快。海风掀起薇拉背心的旧姓名条，啪地拍回去，又掀起。\n她的影子贴着石板缝往前挪，忽长忽短。",
      "next": "c3_co04_b"
    },
    "c3_co04_b": {
      "id": "c3_co04_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "堤下海水清得见底。退潮水洼里横着一只蟹，举着一只钳子跟石头较劲。薇拉在水洼边停了两秒，看了看，跟上来，什么也没说。",
      "next": "c3_co05"
    },
    "c3_co05": {
      "id": "c3_co05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜把保温壶往石台上一搁，壶盖在石面上转了半圈：“背心右边鼓着一块，是那份复印件吧。”\n她放慢步子：“你准备交给谁？”",
      "next": "c3_co06"
    },
    "c3_co06": {
      "id": "c3_co06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“还没想好交给谁。”薇拉隔着背心摸了摸内袋，“基廷核档，应该会要这张纸。交上去，名字那栏就得改成待核。”",
      "next": "c3_co07"
    },
    "c3_co07": {
      "id": "c3_co07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜隔着外套碰了碰锁骨下方：“锁骨底下那块板，编号 XR-03，是打进去的。”\n“有人替我在文件上划掉过那串编号。换成空白身份，任务更方便往我这儿派。那张纸，我到现在都记得。”",
      "next": "c3_co08",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c3_co08": {
      "id": "c3_co08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“联合那边要你去档案室当面核对。人在编制里，往后每次出港都得加签一份身份确认表。我先把几条路讲给你。”",
      "next": "c3_co09"
    },
    "c3_co09": {
      "id": "c3_co09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“外环矿站可以找赤垣在澜港的接应线，先问货价。去了以后编号撤掉，也没担保人。”\n她收回手：“灰塔会开书面条件，给什么都有代价。再就是留船，这条最后一起算。”",
      "next": "c3_co10"
    },
    "c3_co10": {
      "id": "c3_co10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉望着堤下水：“先等等。我想知道去了做什么，靠什么过日子，还有……什么时候能走。”\n她抬起头：“问清楚了我再选。”",
      "next": "c3_co11"
    },
    "c3_co11": {
      "id": "c3_co11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“好，我去要原文。”伊芙娜弯腰收保温壶，壶底磕了下石台，“每家一份。你自己逐条看，含糊的地方划出来，一起问。”",
      "next": "c3_co11_b"
    },
    "c3_co11_b": {
      "id": "c3_co11_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "堤上起风，带着咸味和一点鱼腥。远处港区亮成一片，灯串连到最靠海那排就断了，再过去是礁石，黑黢黢的，没灯。",
      "next": "c3_co12"
    },
    "c3_co12": {
      "id": "c3_co12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那我等原文。”薇拉跟着走了几步，脚底蹭过一块松动的石板，忽然问，“六年前，你在这儿等的是谁？”",
      "next": "c3_co12_b"
    },
    "c3_co12_b": {
      "id": "c3_co12_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "堤上倒扣着一条小木船，船底积了一汪清水，映着半个天。伊芙娜望向回港的渔船，桅顶绿灯随浪一沉一浮。",
      "next": "c3_co15"
    },
    "c3_co15": {
      "id": "c3_co15",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "回到堤口，天边乌云压得更低。伊芙娜把钥匙插进锁孔，回头看了眼后座两只空保温壶：“下回带一只就够。”\n你拉开车门，汤味还留在车里。",
      "next": "v6_c3_coast_overnight"
    },
    "c3_sf01": {
      "id": "c3_sf01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "天亮出发前，港务的过夜滞留费已经记上船账。基廷签的六小时许可昨晚到期，舰上照单认了。\n机库回话：重载车已把灰鸢和夜枭送上北台地。你们开两辆改装车上坡，轮胎咬着层状岩盘旋，上午的硬光斜切岩脊，云影跑得比车快。",
      "next": "c3_sf01_b"
    },
    "c3_sf01_b": {
      "id": "c3_sf01_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "车往上盘，港区在窗外一截截缩水。到第一个回头弯，底下露出渡鸦号：四百二十米旧船，海军蓝装甲，阶梯状方船头，三条侧开口开了一条，机库的灯亮在船腹里。",
      "next": "c3_sf02"
    },
    "c3_sf02": {
      "id": "c3_sf02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "旧基站在台地北侧，三座混凝土壳子半埋进岩里，顶上一根天线歪着，风一过就吱呀响。\n其中一座还挂着备用电源，指示灯每四秒亮一次，亮的时候，壳子里有细小的电流声跟着爬。",
      "next": "c3_sf03"
    },
    "c3_sf03": {
      "id": "c3_sf03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦架起观察台，三条线接进接口，手指在数据卡上一敲：“记录仪还能用，时钟准。先对第二段锚链过点时间。”\n她调出两组数字：“算出偏移量，就能查那次改写用了哪套口令。”",
      "next": "c3_sf04"
    },
    "c3_sf04": {
      "id": "c3_sf04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“二十分钟。对不上就把东西拆回车里。”伊芙娜的声音从短报里压过来，背景全是风，“风暴到前要封路，别磨蹭。”\n她把车停在坡脚最平的岩面，熄火，靠着车门守。",
      "next": "c3_sf05"
    },
    "c3_sf05": {
      "id": "c3_sf05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_plateau_record",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录仪吐出的纸带上，第二段锚链过点时间比联合预测早了四分十一秒。\n诺瓦把纸带按在岩面，铅笔沿着两行数字划过去，两头对不上，中间空出一小截，沙粒正好填进去。",
      "next": "c3_sf05_b",
      "presentationScene": "surface"
    },
    "c3_sf05_b": {
      "id": "c3_sf05_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_plateau_record",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基站里积着细沙，门框被风磨出一道浅槽。墙上还留着值班表，最后一格停在六年前，字让太阳晒白了。\n记录仪缩在墙角，漆皮成片翘起，指示灯亮起来时，才给它添一点颜色。",
      "next": "c3_sf06",
      "presentationScene": "surface"
    },
    "c3_sf06": {
      "id": "c3_sf06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_plateau_record",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“四分十一秒，对上了。”诺瓦用笔尖点住两行数字，“我们过点前，浮标编号被人改过。动手的人在这座基站留了校验码。”\n她调出旧记录：“机器认不出这串码，扔进异常项放了六年。今天倒给我们翻出来了。”",
      "next": "c3_sf07",
      "presentationScene": "surface"
    },
    "c3_sf07": {
      "id": "c3_sf07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_plateau_record",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“抄下校验码，原件留在原位。”",
      "next": "c3_sf08",
      "presentationScene": "surface"
    },
    "c3_sf08": {
      "id": "c3_sf08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_plateau_record",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "anchor_key_fragment_2",
          "value": true
        }
      ],
      "text": "“好了，四行。”诺瓦把校验码抄在纸带背面，笔尖一顿，添了两个字：不确定。\n“这格归操作人，查到再填。有人动过手脚，这条已经对上了。”",
      "next": "c3_sf09",
      "presentationScene": "surface"
    },
    "c3_sf09": {
      "id": "c3_sf09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "指示灯第四次亮。诺瓦从维护口拆下外部记录接口，拧紧螺丝，盖好板，把线一圈圈卷起。\n“昨天在栈房，她一直盯着照片。”她手上的动作慢下来，“报告还得填她的反应。我写了几笔，又划掉。”",
      "next": "c3_sf09_b"
    },
    "c3_sf09_b": {
      "id": "c3_sf09_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基站还留着一组旧电量记录：六年前十一月八日夜到九日凌晨，主电源连断四次。纸边泡过水，末行只剩半截：二十三时四十七分，外部请求接入，来源未登记。\n诺瓦照抄下来，在旁边打了个问号。",
      "next": "c3_sf10"
    },
    "c3_sf10": {
      "id": "c3_sf10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“那就先不写。空着。”",
      "next": "c3_sf11"
    },
    "c3_sf11": {
      "id": "c3_sf11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“空着他们还会退回来，让我补读数。”诺瓦合上观测板，扣好搭扣，“先写不确定，留着以后查。”\n她收好笔：“这段就到这儿。再聊，我又得添一份接触说明。”",
      "next": "c3_sf12"
    },
    "c3_sf12": {
      "id": "c3_sf12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "风掀起纸带尾，诺瓦拿记录仪压住，从背包里掏出三块压缩饼和两个水袋：“船上的饭点赶不上。饼还热，趁早吃。”\n饼咸得发苦，你咽两口就拧水袋。三个人挤在基站背风处，把最后一块掰成三份，渣子落在膝盖上。",
      "next": "c3_sf13"
    },
    "c3_sf13": {
      "id": "c3_sf13",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉吃完自己那份，把纸角上的碎渣拢进掌心：“铎兰上次拿汤泡这个，软得多。”\n她捏着剩下一点饼边，认真发问：“我照时间泡，怎么总比他的硬？”",
      "next": "c3_sf13_b"
    },
    "c3_sf13_b": {
      "id": "c3_sf13_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "基站背风侧有块平岩，坐上去正好挡风。台下是一整片海，云影一块接一块掠过水面。\n风里带着晒干草的气味，还有石头被太阳烤热后的干热。",
      "next": "c3_sf14"
    },
    "c3_sf14": {
      "id": "c3_sf14",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦笑出了声：“他那会儿正跟人吵架，早泡过头了。下回你也找个人吵，吵完保准软。”\n她掰了半块饼塞进嘴里，冲薇拉扬了扬下巴。",
      "next": "c3_sf15"
    },
    "c3_sf15": {
      "id": "c3_sf15",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦去拆观察台，薇拉留在背风处没动。她把纸袋叠成方形，压在一块小石头下，望向台地外的海。\n云影从她脸上滑过，又慢慢折回来。",
      "next": "c3_sf16"
    },
    "c3_sf16": {
      "id": "c3_sf16",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“有件事想问你。”她把手放在膝头，转过脸来，“等任务结束，你最想做什么？”",
      "next": "c3_choice_plateau"
    },
    "c3_choice_plateau": {
      "id": "c3_choice_plateau",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉望着你，等一个回答。坡下，伊芙娜的车灯亮了一下又灭，短报跟着响起来。",
      "choices": [
        {
          "id": "c3_pl_ship",
          "label": "“我要这艘船完整地飞出去。船在，人才有地方站。”",
          "next": "c3_sf_a1",
          "reaction": "她说记下了，又追问半句：船完整以后呢？你一时没答上，她没催，等你拧好水袋盖，还在等。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_pl_ship",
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
          "id": "c3_pl_truth",
          "label": "“我要那条航线明天还亮着。谁的名字写在上面无所谓，灯不能灭。”",
          "next": "c3_sf_b1",
          "reaction": "她慢慢点头，目光越过你，落在远处浮标上。铅笔在本子上划了两下，把这句话记了下来。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_pl_truth",
              "value": true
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
            }
          ]
        },
        {
          "id": "c3_pl_crew",
          "label": "“我想我们五个往后还能坐在一起吃饭。”",
          "next": "c3_sf_c1",
          "reaction": "薇拉把目光从坡下车灯收回来，停在你脸上。“五个……”她轻声念了一遍，嘴唇动了动，低头把水袋的盖子拧紧。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_pl_crew",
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
        }
      ]
    },
    "c3_sf_a1": {
      "id": "c3_sf_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“船完整以后呢？”\n你想了想，说要看下个月航线通不通，眼下没定。\n薇拉把水袋往你这边挪了挪：“那我下个月再问。到时得想出一件。”",
      "next": "c3_sf17"
    },
    "c3_sf_b1": {
      "id": "c3_sf_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉望向海上浮标：“灯亮着，后头的船就能照这条路走。”\n她转回来，头发被风吹到嘴边：“我也想它们回来。明天这时候，再看看。”",
      "next": "c3_sf17"
    },
    "c3_sf_c1": {
      "id": "c3_sf_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“你、伊芙娜、铎兰、诺瓦……还有我。”薇拉轻轻呼出一口气，“原来你说的是我们五个。”\n她把水袋放回你手边：“吃饭给我留个位子。靠着你坐就行。”",
      "next": "c3_sf17"
    },
    "c3_sf17": {
      "id": "c3_sf17",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉摸到背心内袋里折了三折的复印件，手停在那儿：“还有件事。我到底怎么来的？”\n“来澜港以前，我照手册做，连首页的名字都没怀疑。现在翻开，就想起那张照片。”",
      "next": "c3_sf18"
    },
    "c3_sf18": {
      "id": "c3_sf18",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“挂耳快撑不住时，是你报的左手位置。我照你说的收推力，才把人接回来。这些事，我记着。”",
      "next": "c3_sf19"
    },
    "c3_sf19": {
      "id": "c3_sf19",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把水袋递给你，双手放平在膝上，坐了一会儿才掏出本子。\n“那我把这件事写在第一页。”她翻到记名字的位置，笔尖顿了顿，“以后翻开先看见它。”",
      "next": "c3_sf20"
    },
    "c3_sf20": {
      "id": "c3_sf20",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "坡下传来两声短报：风暴提前。你们收起观察台，回望北侧基站。指示灯照旧每四秒亮一次，岩面上的沙粒被风吹得乱跑。",
      "next": "c3_sf20_b"
    },
    "c3_sf20_b": {
      "id": "c3_sf20_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "surface",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "收线时，诺瓦把纸带卷进筒，筒口封了两道胶带。薇拉折起椅子，靠基站墙站了一会儿。\n台地边，西边的云压过来，把远海切成明暗两块。",
      "next": "c3_lb01"
    },
    "c3_lb01": {
      "id": "c3_lb01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "system",
      "text": "港务广播：北侧海面发现不明浮体，七到九具，正朝岸线释放小型无人机。港区居民即刻向东侧高处疏散。\n广播重复第二遍，电流杂音盖住了最后两个字。",
      "next": "c3_lb02"
    },
    "c3_lb02": {
      "id": "c3_lb02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "伊芙娜一把拉开车门：“灰鸢、夜枭，从台地直接起飞。母舰在浅海外，无人机在抢北侧三座基站。”\n她手指戳向坡下：“那是这一带唯一高点。让它们占住，整个澜湾锚点都会被接成中继站。”",
      "next": "c3_lb03"
    },
    "c3_lb03": {
      "id": "c3_lb03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“港区建筑禁射。看清目标再开火，追到浅海线就停，外海有母舰火力。”\n伊芙娜摔上车门：“我守坡下短波中继，你带两机打。频道不关。”",
      "next": "c3_lb04"
    },
    "c3_lb04": {
      "id": "c3_lb04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢从北侧岩面跃起，推进器喷口扫得碎石四散。左肩异色板在硬光里闪了一下。\n夜枭咬在右后方，两片侦测翼半展，探测臂下压，贴着岩脊掠过。",
      "next": "c3_lb05"
    },
    "c3_lb05": {
      "id": "c3_lb05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“第一组六台，高一百二，速度七十。北偏东十七度！”\n薇拉盯死前排：“全飞基站。这点载荷打不穿混凝土。它们冲天线来的。”",
      "next": "c3_lb06"
    },
    "c3_lb06": {
      "id": "c3_lb06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“先切第一组。你压高度，把航线往东逼；我从北面兜。”",
      "next": "c3_lb07"
    },
    "c3_lb07": {
      "id": "c3_lb07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“收到。”夜枭压到一百米以下，贴岩脊横切。第一组被迫东抬，队形拉成斜线。\n灰鸢从排头切进去，首台打着旋栽在岩地，碎片崩出老远。",
      "next": "c3_lb08",
      "sceneIf": [
        {
          "scene": "shot_c3_antenna_defense",
          "forbids": [
            "c3_lb_harbor",
            "c3_lb_split"
          ]
        }
      ],
      "presentationScene": "landbattle"
    },
    "c3_lb08": {
      "id": "c3_lb08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二组从海面冒头，飞得极低，贴着防潮堤顶刮过来。尘土罩住整条堤面，货轨上一节空车厢被掀翻，滚下坡，砸在礁石上变了形。",
      "next": "c3_lb09"
    },
    "c3_lb09": {
      "id": "c3_lb09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“第二组八台，两段式！前段打天线，后段扑关节。”\n薇拉转动探测头：“引信认金属。我收起右侧探测臂，从侧面报距离。”",
      "next": "c3_choice_firefight"
    },
    "c3_choice_firefight": {
      "id": "c3_choice_firefight",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "基站屋顶只剩两根天线。第二组压到坡脚上方六十米，队形从中间断开，一截扑天线，一截绕侧后。",
      "choices": [
        {
          "id": "c3_lb_antenna",
          "label": "先保基站：两截都拦在北坡外，天线一根不丢。",
          "next": "c3_lb_a1",
          "reaction": "夜枭横到北坡上空，长焦逐个咬住第二截，引信距离一个接一个往外蹦。灰鸢在岩面急转两次，硬把两截顶回去。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_lb_antenna",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            }
          ]
        },
        {
          "id": "c3_lb_harbor",
          "label": "先保港区：放弃基站天线，把机群引到空滩再打。",
          "next": "c3_lb_b1",
          "reaction": "你把战线往东拉，天线挨了头一轮。基站屋顶腾起白烟，港区疏散车队正好穿过堤口，一辆没停。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_lb_harbor",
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
          "id": "c3_lb_split",
          "label": "两台分头：你去港区上空，夜枭守基站。",
          "next": "c3_lb_c1",
          "reaction": "“我守基站。”夜枭掉头横到天线前。薇拉连报三遍引信距离，第三遍有几个数字挤在同一口气里。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_lb_split",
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
              "amount": -1
            }
          ]
        }
      ]
    },
    "c3_lb_a1": {
      "id": "c3_lb_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "第一截打散在两座基站之间，第二截被逼到岩脊后。灰鸢左肩擦过一块碎片，替换件添了新印，没裂。\n两根天线都在，指示灯照旧每四秒亮一次。",
      "next": "c3_lb10",
      "sceneIf": [
        {
          "scene": "shot_c3_antenna_defense",
          "requires": [
            "c3_lb_antenna"
          ],
          "forbids": [
            "c3_lb_harbor",
            "c3_lb_split"
          ]
        }
      ],
      "presentationScene": "landbattle"
    },
    "c3_lb_b1": {
      "id": "c3_lb_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "一根天线被打掉，基站屋顶腾起白烟，转眼散进风里。你把整群无人机引到空滩，在湿沙上逐架击落，机体砸进浅水，溅起一排排水柱。",
      "next": "c3_lb10",
      "sceneIf": [
        {
          "scene": "shot_c3_empty_beach_intercept",
          "requires": [
            "c3_lb_harbor"
          ],
          "forbids": [
            "c3_lb_antenna",
            "c3_lb_split"
          ]
        }
      ],
      "presentationScene": "landbattle"
    },
    "c3_lb_c1": {
      "id": "c3_lb_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢赶到港区上空，第二组已经分三段：一段扑天线，一段扑码头，一段低空盘旋。你截住码头那段，装卸轨被掀掉两节。\n基站通讯没断，探测臂报数隔几秒来一次，越报越短。",
      "next": "c3_lb10",
      "sceneIf": [
        {
          "scene": "shot_c3_split_harbor",
          "requires": [
            "c3_lb_split"
          ],
          "forbids": [
            "c3_lb_antenna",
            "c3_lb_harbor"
          ]
        }
      ],
      "presentationScene": "landbattle"
    },
    "c3_lb10": {
      "id": "c3_lb10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“西侧又来！”薇拉喘了口气，声音发紧，“第三组九台，贴水面，正往港区拐。车队就在前头！”",
      "next": "c3_lb11"
    },
    "c3_lb11": {
      "id": "c3_lb11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "伊芙娜短波切进来，浪声盖过半句：“车队过西堤口还要八分钟。渡鸦号在锚地，这儿开不了火。”\n“港务派了两条渔政艇，火力扛不住。灰鸢、夜枭，接住这波。”",
      "next": "c3_lb12"
    },
    "c3_lb12": {
      "id": "c3_lb12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢下去。夜枭留高处看水线，把浮体位置喂给渔政艇。”",
      "next": "c3_lb13"
    },
    "c3_lb13": {
      "id": "c3_lb13",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“夜枭三百米，红外开。浮体七个，水下还藏两个。”\n位置送进渔政频道：“第一艘注意右舷，七十米，有东西在动！往那边压会撞上。”",
      "next": "c3_lb14"
    },
    "c3_lb14": {
      "id": "c3_lb14",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢落在西堤口外的湿沙上，脚陷进去半米。堤面上车队头灯一串接一串东移，尾车还拖在浪线后头。",
      "next": "c3_lb14_b"
    },
    "c3_lb14_b": {
      "id": "c3_lb14_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_dyke_evacuate",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "沙水还在脚边翻，第一台无人机已经冲出浪线：速度七十，高度不到二十米，直扑尾车。\n你横撞过去，把它按进浅水。第二台从侧面咬来，碎片敲在胸甲上，闷响。",
      "next": "c3_lb15",
      "presentationScene": "landbattle"
    },
    "c3_lb15": {
      "id": "c3_lb15",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "shot_c3_dyke_evacuate",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“左膝外侧磕破，我自己的。”薇拉吸了口气。刚才急横切，座舱肘护板甩到最外，膝盖撞上操纵台下横梁。\n“脚踏还能踩，我接着报。”夜枭稳住高度，探测臂仍追着水线。",
      "next": "c3_lb16",
      "presentationScene": "landbattle"
    },
    "c3_lb16": {
      "id": "c3_lb16",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“车队过堤口了。灰鸢撤出浪线，夜枭接一下！”伊芙娜的声音压过电流，“残敌交渔政艇。大浮体打不动，先拖住。”",
      "next": "c3_lb17"
    },
    "c3_lb17": {
      "id": "c3_lb17",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢退出浪线时，右腿液压响了一声，不重，却听得清。\n夜枭落地没用右腿承重，先拿左机械手撑住堤面，再慢慢放平右腿。右腿外侧接口箱离地只隔一层沙。",
      "next": "c3_lb18"
    },
    "c3_lb18": {
      "id": "c3_lb18",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "landbattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“夜枭接口箱有划痕，还能用。”薇拉切到灰鸢读数，声音绷直，“你右腿液压低百分之十四。得收，再打撑不住。”",
      "next": "c3_sb01"
    },
    "c3_sb01": {
      "id": "c3_sb01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "system",
      "text": "港务广播：两艘母舰级浮体进入澜湾西口，正向近海释放大型无人机。所有渔船、运输船撤向东侧水道。\n末尾编号念得飞快，念完直接切警报音。",
      "next": "c3_sb02"
    },
    "c3_sb02": {
      "id": "c3_sb02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“西口还有十七条撤离船，最大一条四十六人。”伊芙娜短波里混着浪声，“渡鸦号近防炮只能护水道，够不到西口。你们两台过去，把船接进来！”",
      "next": "c3_sb03"
    },
    "c3_sb03": {
      "id": "c3_sb03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“水深二十三米，浮体吃水九米，能逼上浅堆。”薇拉报得飞快，“风浪九级，低过三十米会被浪遮住。得留一台在高处看。”",
      "next": "c3_sb04"
    },
    "c3_sb04": {
      "id": "c3_sb04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“你守高处。灰鸢下去。”",
      "next": "c3_sb05"
    },
    "c3_sb05": {
      "id": "c3_sb05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“等等。灰鸢右腿液压低百分之十四，掠海那段得单腿承重，落地一软就是一堆废铁。”薇拉抢进频道，背景里浪声砸得麦克风发闷，“夜枭推力小，右腿完好。低处我下，更稳。”",
      "next": "c3_sb05_b"
    },
    "c3_sb05_b": {
      "id": "c3_sb05_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "两艘渔政艇掐灭航灯，只剩桅顶一颗绿灯，贴着堤脚往西口蹭。浪把船身掀歪，又硬推回来。灰鸢吊在五十米高处，探照灯压低，在船队前头的水面剖开一条窄亮线。",
      "next": "c3_choice_sea"
    },
    "c3_choice_sea": {
      "id": "c3_choice_sea",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "西口水道，十七条船挤成两列，船帮贴船帮。浪一抬，最高的那条甲板上全是人，雨衣、麻袋、孩子，谁都没地方退。",
      "choices": [
        {
          "id": "c3_sea_swap",
          "label": "改令：夜枭压低浮体，灰鸢上高位带船队。",
          "next": "c3_sb_a1",
          "reaction": "“收到，低处归我。”夜枭擦着灰鸢座舱掠过，右探测臂收紧，两片侦测翼哗地展开，机头扎向浪线。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_sea_swap",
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
          "id": "c3_sea_push",
          "label": "按原令：灰鸢下去，右腿的账回头再算。",
          "next": "c3_sb_b1",
          "reaction": "“夜枭上高位。”薇拉把机体拔到四百米，浮体一转，报数追着浪头砸下来。全是方位、距离、角度，半句废话没有。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_sea_push",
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
          "id": "c3_sea_both",
          "label": "两台一起下：一台拦浮体，一台贴船队。",
          "next": "c3_sb_c1",
          "reaction": "两台机体同时压进浪线。伊芙娜在短波里静了两秒，只回一句“知道了”，转头下令渔政艇全灯熄灭。",
          "effects": [
            {
              "type": "flag",
              "key": "c3_sea_both",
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
              "amount": -1
            }
          ]
        }
      ]
    },
    "c3_sb_a1": {
      "id": "c3_sb_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭一头扎进西口，第一排浪从机腹劈开，水顺着两片侦测翼甩成两道白幕。左手标准机械手扣住第一艘浮体的试射口，硬按进水里。第二艘刚要转舵，灰鸢从高处砸下来，一记打飞它的转向桨。",
      "next": "c3_sb_a2",
      "sceneIf": [
        {
          "scene": "shot_c3_sea_nightowl",
          "requires": [
            "c3_sea_swap"
          ],
          "forbids": [
            "c3_sea_push",
            "c3_sea_both"
          ]
        }
      ],
      "presentationScene": "seabattle"
    },
    "c3_sb_a2": {
      "id": "c3_sb_a2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“第一艘哑了。第二艘正往浅堆冲！”薇拉的声音被浪头拍碎，又顶回来，“它想搁浅当炮台。推回深水，还是放它上去？”",
      "next": "c3_sb_a3",
      "sceneIf": [
        {
          "scene": "shot_c3_sea_nightowl",
          "requires": [
            "c3_sea_swap"
          ],
          "forbids": [
            "c3_sea_push",
            "c3_sea_both"
          ]
        }
      ],
      "presentationScene": "seabattle"
    },
    "c3_sb_a3": {
      "id": "c3_sb_a3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“让它搁。上了浅堆它自己下不来，省得现在跟它耗。”",
      "next": "c3_sb_a4",
      "sceneIf": [
        {
          "scene": "shot_c3_sea_nightowl",
          "requires": [
            "c3_sea_swap"
          ],
          "forbids": [
            "c3_sea_push",
            "c3_sea_both"
          ]
        }
      ],
      "presentationScene": "seabattle"
    },
    "c3_sb_a4": {
      "id": "c3_sb_a4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二艘浮体一头拱上浅堆，船身歪过三十度，试射口朝天，抬都抬不起来。夜枭撤到它头顶，右腿贴着水面两米转向，外侧接口箱底刮过礁石，火星刚溅出来就被浪吞了。",
      "next": "c3_sb06"
    },
    "c3_sb_b1": {
      "id": "c3_sb_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢扎进浪线，右腿每蹬一次都比左腿慢半拍。第一艘浮体的试射口被打哑，代价是右膝液压管崩开一道口，橙色油膜贴着浪尖铺出去。第二艘被硬顶出西口，掉头往深海里逃。",
      "next": "c3_sb_b2"
    },
    "c3_sb_b2": {
      "id": "c3_sb_b2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“灰鸢右腿漏油。还能飞，落地那条腿会软。”\n薇拉紧跟着报点：“堤口西侧二十米硬岩，东侧四十米湿沙。沙会陷，岩会滑。选一个，我盯着。”",
      "next": "c3_sb_b3"
    },
    "c3_sb_b3": {
      "id": "c3_sb_b3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“湿沙。陷进去我认。”",
      "next": "c3_sb_b4"
    },
    "c3_sb_b4": {
      "id": "c3_sb_b4",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢砸在堤口东侧四十米的湿沙上，右腿一沉，机身朝右猛歪。你拿左臂插进沙里撑住，硬把机体顶正。浪从背后扑上来，埋过膝盖，又哗地退走。",
      "next": "c3_sb06",
      "sceneIf": [
        {
          "scene": "shot_c3_sea_graykite",
          "requires": [
            "c3_sea_push"
          ],
          "forbids": [
            "c3_sea_swap",
            "c3_sea_both"
          ]
        }
      ],
      "presentationScene": "seabattle"
    },
    "c3_sb_c1": {
      "id": "c3_sb_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "两台机体同时压进浪线。灰鸢在第一艘浮体上撕开口子；夜枭绕到第二艘侧后，左手标准机械手扣死转向桨，连轴座一起扳歪。\n交错时，机械手擦着灰鸢右肩甲上方过去，间距不到一米。",
      "next": "c3_sb_c2"
    },
    "c3_sb_c2": {
      "id": "c3_sb_c2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“你右肩上方，一米。”薇拉的报位追着手臂走，“保持，我过得去。”\n右臂探测臂锁着灰鸢机背，直到两机错开才松开。",
      "next": "c3_sb_c3"
    },
    "c3_sb_c3": {
      "id": "c3_sb_c3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "身后，两列船队一艘接一艘挤过西口。最大的那条装了四十六个人，甲板上有人朝机体抬了抬手。没喊，喊了也听不见。",
      "next": "c3_sb06",
      "sceneIf": [
        {
          "scene": "shot_c3_sea_both",
          "requires": [
            "c3_sea_both"
          ],
          "forbids": [
            "c3_sea_swap",
            "c3_sea_push"
          ]
        }
      ],
      "presentationScene": "seabattle"
    },
    "c3_sb06": {
      "id": "c3_sb06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号近防炮在水道两侧点出两串短射，最后三台无人机冒着黑烟栽进海里。十七条船全部穿过西口，计时十一分钟。最后一盏尾灯沉进雨幕，港务才把警报降下一档。",
      "next": "c3_sb07"
    },
    "c3_sb07": {
      "id": "c3_sb07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "seabattle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“两台都回港区。”伊芙娜压着频道底噪，“你陪薇拉去医务舱，让军医看左膝。现在就去，别在机库磨蹭。”",
      "next": "c3_rp01"
    },
    "c3_rp01": {
      "id": "c3_rp01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两台机体一前一后落进港区北侧维护位，冲掉沙盐，从尾坡道滑进渡鸦号机库，锁死检修位。灰鸢右腿液压管整根换新；夜枭外壳多了两道划痕，右腿外侧接口箱糊着细沙，壳体没变形。薇拉下梯时左脚先落，右腿一软，手扶住栏杆才没跪。医务兵在操作台边清创上药，缠两圈绷带。她坐台沿，没让人扶。",
      "next": "c3_rp02"
    },
    "c3_rp02": {
      "id": "c3_rp02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰端来一锅面，锅盖蒙着赭红布巾：“昨天的老汤，刚下的面。自己拿碗，捞慢了就等着吃面坨。”\n锅往折叠桌上一墩：“晚班那份留了，回去灶上热，别把锅烧干。我刚刷的。”",
      "next": "c3_rp03"
    },
    "c3_rp03": {
      "id": "c3_rp03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "四个人挤在折叠桌边分面。碗不够，薇拉拿自己那只呼号杯凑合，热汤一冲，面在杯底缩成一小团。她吃得很慢，嚼一口，撒一点盐，再嚼一口，眼睛盯着杯沿，跟上工一样较真。",
      "next": "c3_rp04"
    },
    "c3_rp04": {
      "id": "c3_rp04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“停，第三回了。再倒下去，这锅面只能兑水喝。”诺瓦伸手把盐罐抄走，“给我吧，你负责吃，我负责让它能吃。”",
      "next": "c3_rp04_v8_vera"
    },
    "c3_rp05": {
      "id": "c3_rp05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "吃完谁也没急着起身。伊芙娜把明天的安排压在桌角：天亮前试灰鸢液压，白天照汛前检修单把两台机体过一遍，天黑前签完该签的字。薇拉洗净自己的杯子，倒扣架上，端着药盒去医务舱换药，路过时顺手按灭三盏顶灯。",
      "next": "c3_q101"
    },
    "c3_q101": {
      "id": "c3_q101",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "船靠进港区三号泊位，舷梯外一排夜灯泡在雨里。回船已经夜里十一点，机库两台机体都锁好了，换下的灰鸢右腿液压管搁在支架上，还滴着油。薇拉膝外的擦伤在维护位处理过，这会儿一个人待在医务舱，重新缠了两圈绷带，药盒放回原处，标签朝外。医务舱只亮里侧一盏灯，走道灯压到夜间一半。",
      "next": "c3_q101_b"
    },
    "c3_q101_b": {
      "id": "c3_q101_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "夜班照旧清货舱、查过夜机位，舰桥每两小时记一次航况。伊芙娜在战斗记录末尾补了几笔：灰鸢右腿液压管已换，夜枭接口箱正常；一人擦伤，已处理。写完，她合上夹板，把笔卡回槽里。",
      "next": "c3_q102"
    },
    "c3_q102": {
      "id": "c3_q102",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉把一只旧袋子搁上桌，抽出两张纸摊平：一张硬卡翻拍，石师傅只准她拍一次；一张死亡登记复印件。两张并排摆正，两根手指压在纸角，指节发白。",
      "next": "c3_q103"
    },
    "c3_q103": {
      "id": "c3_q103",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你停在医务舱门口，脚没迈进去。她既没让开，也没赶人，低头盯着那张翻拍照片：参差的黑色短发，左颊垂下一绺长发，灰绿眼睛，左瞳外缘一圈深环。",
      "next": "c3_q104"
    },
    "c3_q104": {
      "id": "c3_q104",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "她没出声。医务舱的白灯落在她左侧头发上，那绺长发垂到下巴，位置和照片里分毫不差。压着纸角的手指上，白胶布被灯照得发亮。",
      "next": "c3_q105"
    },
    "c3_q105": {
      "id": "c3_q105",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "过了很久，她把两张纸叠齐，沿旧折痕折了三折，塞进救生背心内袋，按下扣子。手很稳。然后她抬头看你，一个字也没说。",
      "next": "c3_q106"
    },
    "c3_q106": {
      "id": "c3_q106",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "player",
      "text": "“今晚要不要我去门口，把基廷拦在外面。”",
      "next": "c3_q107"
    },
    "c3_q107": {
      "id": "c3_q107",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“不用拦。他迟早要来核。”灯暗下一档，她的手在开关上停了两秒。\n“你留一会儿。我现在想有人在。”",
      "next": "c3_q108"
    },
    "c3_q108": {
      "id": "c3_q108",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你没走，拉过桌边的折叠椅坐下。两个人中间隔着一张桌、两杯凉水。她两手搭在膝上，背挺得笔直，过了很久，肩膀才往下塌了一格。",
      "next": "c3_q109"
    },
    "c3_q109": {
      "id": "c3_q109",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉盯着桌沿，指尖在木纹上蹭了一下：“你小时候，有没有谁送过你一样东西，喜欢到一直留着？别人来要，你也舍不得还。”",
      "next": "c3_q110"
    },
    "c3_q110": {
      "id": "c3_q110",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“有。一件旧夹克，别人说是我哥的。袖口穿烂了，我也没还。”",
      "next": "c3_q111"
    },
    "c3_q111": {
      "id": "c3_q111",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "warm",
      "tone": "duty",
      "speaker": "vera",
      "text": "“都穿破了，还留着。”她摸到颈绳上的秒表，拇指在表壳上蹭了蹭，“这只是我原本带的，没刻字，一直停在零位。”\n她把表壳攥进掌心：“为什么到我手里，我还不知道。可我想一直带着。”",
      "next": "c3_q112"
    },
    "c3_q112": {
      "id": "c3_q112",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "走道尽头传来脚步声，经过门口，往舰桥去了。桌上两杯水早凉透。薇拉把一杯推到你面前，自己端起另一杯抿了一口，眉头皱紧，最后还是仰头喝干。",
      "next": "c3_q113"
    },
    "c3_q113": {
      "id": "c3_q113",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "舰内广播：明日十八点三十分，港区民政所二楼，移交单核对。涉及人员提前十分钟到位。",
      "next": "c3_ci01"
    },
    "c3_ci01": {
      "id": "c3_ci01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "次日十八点半，澜港的雨细成雾。风把路面积水推出一层细纹，街灯亮了，临街店门还半敞着，报关行门口只剩几个人缩在檐下。基廷把核对地点钉在旧民政所二楼，理由摆得明白：户籍原件不能出港。规定就印在门口须知上，换地方得另行申请。",
      "next": "c3_ci02"
    },
    "c3_ci02": {
      "id": "c3_ci02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷把两份文件并排摊开，纸角对着桌沿：“六年前，霜环外环失踪登记。薇拉·厄兰，二十四岁。”\n他一只手按住另一份：“本舰报到文件。薇拉·厄兰，AU-11，外貌约二十二。同一个名字，两份身份。今天核这个。”",
      "next": "c3_ci02_b"
    },
    "c3_ci02_b": {
      "id": "c3_ci02_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二楼窗户朝着海，雨痕在玻璃上斜着往下爬。屋里摆了三张桌，印台、订书机、空白登记表各占一角。书记员把公章搁在桌沿，章柄朝外。这屋办事的人都懂，章摆在外头，是给来人看的。",
      "next": "c3_ci03"
    },
    "c3_ci03": {
      "id": "c3_ci03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“身份栏暂挂，最终认定交档案室。”基廷翻出移交单，指尖点在编号上，“AU-11 随下一班交通艇当面核对，核完再登记编制。按安全处移交程序办。”",
      "next": "c3_ci04"
    },
    "c3_ci04": {
      "id": "c3_ci04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“交接单先给我看一遍。”",
      "next": "c3_ci05"
    },
    "c3_ci05": {
      "id": "c3_ci05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "单子两页。首页写移交事由、时间、接收单位；次页对方已经填好：接收条件、医学评估，底下还压着一行小字，核对期间不得担任机体操作岗。落款空着，等薇拉签。",
      "next": "c3_ci06"
    },
    "c3_ci06": {
      "id": "c3_ci06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把两页逐字看完，手指压在第三行：“身份未核，所以撤下机体操作岗。这以前就有，还是专门加给我的？”",
      "next": "c3_ci07"
    },
    "c3_ci07": {
      "id": "c3_ci07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“这次加的。”基廷的目光落在她手指上，“夜枭存着死航线第二段解码。核对期间禁你接触机体，防止解码被带走。”",
      "next": "c3_ci08"
    },
    "c3_ci08": {
      "id": "c3_ci08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉拿起笔，握了片刻：“命令是：明天早上六点，编号 AU-11 带个人物品登交通艇，接受身份核对，核对期间不得担任操作岗。是否执行。”她一字不差地复述完，连停顿都照着原文。",
      "next": "c3_ci09"
    },
    "c3_ci09": {
      "id": "c3_ci09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷点头。窗外港区正在卸昨天的货，装卸轨的撞击声一波接一波传进来。纸上那行空白还空着，等第一个字落下去。",
      "next": "c3_ci10"
    },
    "c3_ci10": {
      "id": "c3_ci10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我不想。”声音不高，也没加重。她把笔轻轻搁在纸上，笔身压住那行空白，笔尖朝外。",
      "next": "c3_ci11"
    },
    "c3_ci11": {
      "id": "c3_ci11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷的手停在文件夹上，抬眼看向薇拉，等她往下说。门口，伊芙娜收住了脚步。",
      "next": "c3_ci12"
    },
    "c3_ci12": {
      "id": "c3_ci12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“再说一遍，我记。”基廷把纸转到她面前，笔也推过去，“完整写进这一行。照原话，一个字别改。”",
      "next": "c3_ci13"
    },
    "c3_ci13": {
      "id": "c3_ci13",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我不想被移交。核对在这儿做，该签的我签。”薇拉盖上笔帽，“我要留在夜枭上，叫什么名字也由我定。”\n她把笔放到纸的左侧，笔帽扣得严丝合缝。",
      "next": "c3_ci14"
    },
    "c3_ci14": {
      "id": "c3_ci14",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷慢慢合上文件夹：“口头拒绝正式命令，列入现场记录。强制移交暂缓。”\n他看向门外，雨雾里人影晃动：“三家的人都在街上。现在动手，事情就大了。”",
      "next": "c3_ci15"
    },
    "c3_ci15": {
      "id": "c3_ci15",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“今晚零点为限。之前把去向写在纸上，我照它往上递。”基廷把单子留在桌上，“逾时，就递原移交程序。想好再交。”",
      "next": "c3_ci16"
    },
    "c3_ci16": {
      "id": "c3_ci16",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜带上门，走廊里只剩你们三个人。楼下货车短促地鸣了一声笛，有人扯着嗓子喊货位号。澜港的日子照旧往下过，跟这间屋子没半点关系。",
      "next": "c3_ci17"
    },
    "c3_ci17": {
      "id": "c3_ci17",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“你的话我听见了。”伊芙娜看了眼表，“零点也是三边回复时限。他们盯着你，也盯着下一段解码。”\n“回船，把材料摊开。剩下的在那儿谈，别在别人屋檐下吵。”",
      "next": "c3_inside01"
    },
    "c3_inside01": {
      "id": "c3_inside01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "city",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "回到泊位，你们把今天摆上桌：基廷的移交单、赤垣货价表、灰塔收件编号、栈房死亡登记复印件。伊芙娜把原件锁进舰桥抽屉，钥匙挂回腰间；诺瓦将栈房复印件塞进证物袋，编号写上当天日期。基廷的时限还压在单子上：今晚零点，或者按程序递。",
      "next": "c3_orb01"
    },
    "c3_orb01": {
      "id": "c3_orb01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号已经进入沧澜轨道，主机熄火，按巡航姿态缓缓自转。二十一点四十分离港：船从三号泊位拖到长跑道尽头，两机挂架锁死，三台主机依次点火，甲板在 1.05 g 里猛震一下才抬头。澜港在雨幕里缩成一条橙色湿线。基廷带着文件夹随舰核对，港区来接人的交通艇被留在地面。伊芙娜把船带离泊位，下一场会谈就在本舰记录灯下展开。",
      "next": "c3_orb02"
    },
    "c3_orb02": {
      "id": "c3_orb02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "离港三十七分钟，重力回到 0.8 g。沧澜在舷窗下转成一道蓝白弧线，那颗苍白的卫星从右下角慢慢升起来。机库里，铎兰照汛前检修单把夜枭右腿外侧接口箱复位通电，接缝打上封印标记。维修记录写“汛前临时断电，复位通电”，值班签名栏里是薇拉的字。",
      "next": "c3_orb03"
    },
    "c3_orb03": {
      "id": "c3_orb03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“跟上来了。联合护航艇四十公里，灰塔观测艇十一公里。”两条跟踪线钉在主屏下方，地面频道也跟着亮起，“赤垣还在用三年前就该废的代号。这频道命倒长。”\n她扫了一眼射界：“两条艇都留在外面，等我们回话。”",
      "next": "c3_br01"
    },
    "c3_br01": {
      "id": "c3_br01",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号舰桥嵌在半环形操纵台中间。主屏切成三格：左格是澜湾风暴云图，右格钉着两条跟踪线，中格是舷外的行星弧线。船已经在轨道上，机库那两台机体锁死在架上。",
      "next": "c3_br01_b"
    },
    "c3_br01_b": {
      "id": "c3_br01_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录灯只亮两颗：一颗打战术台，一颗打主屏。座椅全转向屏幕，按键上贴着手写便签，日期还是昨天的。战术台上压着三份纸，磁扣各咬住蓝、暗红、橙三种纸边。",
      "next": "c3_br02"
    },
    "c3_br02": {
      "id": "c3_br02",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第一份是基廷的移交单，两页，第三行那行小字还压在那儿。第二份是赤垣借军需栈房递来的接应线，写在货价表背面，头一句先问压舱矿石什么价。第三份是灰塔观测登记，七行条款，底下附着一张观测排期。",
      "next": "c3_br03"
    },
    "c3_br03": {
      "id": "c3_br03",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷立在战术台侧边：“联合仍按当面核对办。保留编号，人在编制。移交期间不做医学处置，我签字担保。”\n他翻到第二页，指尖点在落款处：“你签这儿。”",
      "next": "c3_br04"
    },
    "c3_br04": {
      "id": "c3_br04",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“若档案室认定你就是六年前失踪的那位，要按她的档案重登。”基廷的手指点过姓名和年龄栏，“名字留下，年龄更正，编制重排。签之前看清这条。”",
      "next": "c3_br05"
    },
    "c3_br05": {
      "id": "c3_br05",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰把货价表翻了个面，铜手指点在背面第三行：“接头词在这儿。那边认这个，人过去了再登记。”\n他把纸往前一推：“线接到底下栈房。真要在那边落脚，过冬的矿站、住人的屋子，都得自己找。”",
      "next": "c3_br06"
    },
    "c3_br06": {
      "id": "c3_br06",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铜指节压着纸面：“我在那儿熬过冬。天黑得早，活计一分不少。饿得前胸贴后背，再难吃也得往下咽。”\n他抬眼看薇拉：“去了得从头认人、找活。这些账，也一并算进去。”",
      "next": "c3_br07"
    },
    "c3_br07": {
      "id": "c3_br07",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦把第三份纸推过来，纸边添了两行批注：“灰塔要活体神经读数，三十天，每天两次。”\n她指甲划到第七行：“这里写可撤回，下一句却要先做医疗评估，评估人还归他们指定。得连起来看，别只读前半句。”",
      "next": "c3_br08"
    },
    "c3_br08": {
      "id": "c3_br08",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“身份由观测局登记，不并进联合档案。这句是那边口头答的。”诺瓦点了点批注，“我让他们补书面确认。纸到了，再拿它当保证。”",
      "next": "c3_br09"
    },
    "c3_br09": {
      "id": "c3_br09",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜立在战术台后：“还可以留船。联合移交单、赤垣接应线、灰塔排期，三条路都还挂着。”\n她望向舷窗：“守轨道锚位，等天气，也盯他们的动静。这段日子，船得扛住。”",
      "next": "c3_br09_b"
    },
    "c3_br09_b": {
      "id": "c3_br09_b",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "通讯台开着三个窄带频道，各留一条最低接收线。蓝线挂着安全处呼号，暗红线挂一段货价，橙线每十分钟吐一次对时脉冲。三条线都没人说话，舱里静得只剩三颗小灯挨个明灭。",
      "next": "c3_br10"
    },
    "c3_br10": {
      "id": "c3_br10",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“你在民政所说的，我原话递上去。”伊芙娜看着薇拉，“三家要求一起附上，零点前送出。他们各自盯着什么，摆到一张桌上，看得清楚。”",
      "next": "c3_br11"
    },
    "c3_br11": {
      "id": "c3_br11",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉逐行读完，手掌压住三份纸：“联合核完，把我派去哪儿？赤垣那边，做什么才住得下来？”\n她把灰塔那份拨到灯下：“这里有三十天。到期能不能直接走，还要等谁评估？”\n“这些问清楚，我才好选。”",
      "next": "c3_br12"
    },
    "c3_br12": {
      "id": "c3_br12",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“零点以前，把条件、期限、能带的东西写全。夜枭先留船上。”薇拉把笔帽拧开，“材料齐了，我定去向。”",
      "next": "c3_br13"
    },
    "c3_br13": {
      "id": "c3_br13",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏右下角的时间跳到二十三点四十七。三份纸摊在战术台上，磁扣各压一角。基廷站着，铎兰坐着，诺瓦翻开观测板又合上。苍白的卫星滑出画面边缘，两条跟踪线一条没灭，地面频道还亮着。",
      "next": "c3_br14"
    },
    "c3_br14": {
      "id": "c3_br14",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜转向你：“轮到我们回话。你提这条船下一步怎么走，三边都听着。别替他们省话。”",
      "next": "c3_choice_name"
    },
    "c3_choice_name": {
      "id": "c3_choice_name",
      "kind": "choice",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "三份纸压在战术台中央，蓝、暗红、橙三色纸边露在外头。薇拉站在对面，笔帽拧开，笔尖悬着，等你给这条船一个答复。",
      "choices": [
        {
          "id": "c3_nm_concord",
          "label": "把联合那页推过去：改成随本舰核对，由薇拉本人签字。",
          "next": "c3_nm_a1",
          "reaction": "基廷翻正第二页，划掉“随交通艇回档案室”，改成“随船至联合港当面核对”。改完，他把笔递过来，笔尖朝自己。",
          "effects": [
            {
              "type": "flag",
              "key": "vera_true_name_known",
              "value": true
            },
            {
              "type": "flag",
              "key": "vera_refused_once",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_coordinates",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 2
            }
          ]
        },
        {
          "id": "c3_nm_scarlet",
          "label": "把货价表交给她，让她自己定走不走那条不画进图的路。",
          "next": "c3_nm_b1",
          "reaction": "铎兰把货价表推到薇拉面前，工具箱钥匙往纸边一搁，伸手压住被风扇掀起的纸角。",
          "effects": [
            {
              "type": "flag",
              "key": "vera_true_name_known",
              "value": true
            },
            {
              "type": "flag",
              "key": "vera_refused_once",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_coordinates",
              "value": true
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 2
            }
          ]
        },
        {
          "id": "c3_nm_spire",
          "label": "接灰塔条件：观测单元装在本舰，船上远程配合排期。",
          "next": "c3_nm_c1",
          "reaction": "诺瓦把“本舰远程观测”的答复和补充要求赶在零点前发出去。二十分钟后回执进来：同意排期后移、单元装船，但要一名常驻技术员。诺瓦应声：“我来。”",
          "effects": [
            {
              "type": "flag",
              "key": "vera_true_name_known",
              "value": true
            },
            {
              "type": "flag",
              "key": "vera_refused_once",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_coordinates",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
            }
          ]
        },
        {
          "id": "c3_nm_aboard",
          "label": "三份先放着。船守轨道锚位，等薇拉拿全条件，同时盯三边动静。",
          "next": "c3_nm_d1",
          "reaction": "三份纸留在台心，一只磁扣压住三角。基廷看了两秒，扣上文件夹；铎兰把货价表折回原痕；诺瓦往观测局频道发回一行：暂缓。",
          "effects": [
            {
              "type": "flag",
              "key": "vera_true_name_known",
              "value": true
            },
            {
              "type": "flag",
              "key": "vera_refused_once",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_coordinates",
              "value": true
            },
            {
              "type": "flag",
              "key": "crew_split",
              "value": true
            }
          ]
        }
      ]
    },
    "c3_nm_a1": {
      "id": "c3_nm_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉翻到第二页，在追加要求栏写下两行：核对过程本人在场；结果出来前，AU-11 不撤销。\n她签上名，把笔推回去，手指压着新写的墨迹：“两行和正文一起递。”",
      "next": "c3_nm_a2"
    },
    "c3_nm_a2": {
      "id": "c3_nm_a2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷撕下移交单首页副本，对折塞进文件夹内侧。他说这份附件单独递，不并进原来两份。伊芙娜在战术台下按了两键，重开一颗记录灯，白光照亮台面。",
      "next": "c3_ret_a1"
    },
    "c3_ret_a1": {
      "id": "c3_ret_a1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "会谈散后，薇拉自己回住舱，带上该带的：两份复印件、两只秒表、写到第一页的小本子。她没收拾行李，只把床铺叠平，借来的杯子放回架上。经过机库，又在检修单上确认接口箱那一栏，签名写“随船核对”。",
      "next": "c3_ship_concord"
    },
    "c3_nm_b1": {
      "id": "c3_nm_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把背面三行读了两遍，手指停在第3行接头词上：“安顿的事我记着。先从登记名字开始，我想去试。”\n她折好货价表，和两份复印件一起塞进背心内袋，按上扣子。",
      "next": "c3_nm_b2"
    },
    "c3_nm_b2": {
      "id": "c3_nm_b2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰把工具箱钥匙挂回腰带：“这条线我走过三回。送货，接人，还有一回……领遗体。”\n他顿了顿，铜手指在腰带上敲了一下：“半路想回来，就让当地人找阿吉斯。话能传到我这儿。”",
      "next": "c3_ret_b1"
    },
    "c3_ret_b1": {
      "id": "c3_ret_b1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "次日午后，一条没有编号的小艇从渡鸦号轨道下降，落在澜湾外湾浮标北侧。渡鸦号守着锚位，按约定无线电静默。一个半小时后，小艇靠回舷梯，薇拉自己跨进舱。她靴上沾着水泥灰，袖口带着渔货舱的腥味，内袋多了一张字条：此接应线自今日起存在。\n“接上了。”她抬眼看你，“那边有人认得我了。”",
      "next": "c3_ret_b2"
    },
    "c3_ret_b2": {
      "id": "c3_ret_b2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "又过了一夜。凌晨转移窗口打开，渡鸦号抬升航位，澜湾的雨带从舷窗边一点点退远。主循环降到低档，铎兰把工具箱第二格锁进三号货舱柜子，钥匙挂回原处。那半格空位还留着，标签平贴在格沿。",
      "next": "c3_ship_scarlet"
    },
    "c3_nm_c1": {
      "id": "c3_nm_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把第七条重读一遍，在空白处补上一句：每一条观测读数，都要有她本人的接收记录。\n“原七条，加这条，一起生效。”她签完名把纸推回去，“以后要改，也得先经我同意。”",
      "next": "c3_nm_c2"
    },
    "c3_nm_c2": {
      "id": "c3_nm_c2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦在技术员栏填上自己的名字：“我陪你做完三十天。他们给技术员空着期限，我补上了，跟观测期一起结束。”\n她把两行批注推给薇拉：“三十天以后还要人，另写申请。”",
      "next": "c3_ret_c1"
    },
    "c3_ret_c1": {
      "id": "c3_ret_c1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "观测单元最后还是上了舰：主桅后的伸缩臂腾出一格，灰塔箱体焊在减震托架上，线缆穿过舱壁，接进诺瓦的观测台。\n装完，诺瓦让薇拉亲手接第一条数据线：“拔下来，再接一次。拆装都得在你手上过一遍。”",
      "next": "c3_ret_c2"
    },
    "c3_ret_c2": {
      "id": "c3_ret_c2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "入轨第二夜，渡鸦号在晨昏线外调了一次姿态。观测箱挂在船外，泛着一层冷光。薇拉把第一组读数念了两遍：一遍给诺瓦，一遍给记录器。锚链第二段解码只交一半，另一半留在夜枭存储器里，读取口令写在她自己的本子上。",
      "next": "c3_ship_spire"
    },
    "c3_nm_d1": {
      "id": "c3_nm_d1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我现在不选哪家。等空着的地方补齐，再来问我。没补齐，谁也别替我填。”",
      "next": "c3_nm_d2"
    },
    "c3_nm_d2": {
      "id": "c3_nm_d2",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“我就报：三方同时要人，船上暂未决定。”伊芙娜收拢三份材料，“守轨道锚位，等天气，看他们怎么回。”\n她看向铎兰：“你不是说要回赤垣一句？”",
      "next": "c3_nm_d3"
    },
    "c3_nm_d3": {
      "id": "c3_nm_d3",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“回。船还在，货没定。”铎兰把折好的货价表塞进工装口袋，“听见这句，他们就懂了。都是干活的，不用把话说透。”",
      "next": "c3_ret_d1"
    },
    "c3_ret_d1": {
      "id": "c3_ret_d1",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十六小时后，风暴带扫过澜湾，港区的引导灯重新亮起来。渡鸦号还守在锚位，等来的还是那三份没补齐条件的请求。机库接口箱早就通了电；值班表上，伊芙娜和铎兰被排进不同班次，两个人都签了字。",
      "next": "c3_ship_neutral"
    },
    "c3_ship_concord": {
      "id": "c3_ship_concord",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "零点前，基廷把改过的移交单副本留在舰桥。伊芙娜把下一段转移航向敲进导航核心：先去联合港外汇合点，再定后续。锚链第二段解码留船，读取要你和诺瓦两组口令。薇拉在机库补签汛前检修单：夜枭右腿外侧接口箱已通电，接缝封印完好。",
      "next": "out_ch3_concord"
    },
    "c3_ship_scarlet": {
      "id": "c3_ship_scarlet",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "接头完成的确认经澜港军需栈房转来，附了下次联络频率。薇拉把频率抄在手写字条背面，收回内袋。伊芙娜替她收起用过的备用手电，铎兰去核回艇油耗。导航核心里的锚链第二段解码多了一份改写过的通航记录：矿物名对不上，电码对得上。",
      "next": "out_ch3_scarlet"
    },
    "c3_ship_spire": {
      "id": "c3_ship_spire",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "半小时后，安装回执进来：观测单元登记在舰，常驻技术员诺瓦，期限三十天。诺瓦打印两份，一份给薇拉，一份贴到舰桥便签板底下，磁扣压住四角。夜枭存储器留锚链第二段一半解码，读取口令写在薇拉的本子上。",
      "next": "out_ch3_spire"
    },
    "c3_ship_neutral": {
      "id": "c3_ship_neutral",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "值更交接时，三份没签字的要求还压在战术台上，磁扣各压一角。伊芙娜下令任何人不得私下接三方通讯，铎兰当场说做不到，两个人谁也没收回这话。机库里，夜枭右腿外侧接口箱照汛前检修单通了电，封条完好，签名栏里是薇拉的字。",
      "next": "out_ch3_neutral"
    },
    "out_ch3_concord": {
      "id": "out_ch3_concord",
      "kind": "chapterOutcome",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch3_concord",
      "continuesTo": "ch04",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch3_concord",
          "value": true
        },
        {
          "type": "standing",
          "who": "concord",
          "amount": 1
        }
      ],
      "text": "凌晨窗口打开，渡鸦号沿沧澜轨道滑向联合港外汇合点。护航艇留在四十公里外，不进射界，也不走。移交单改成了“随船核对”，第三行小字划掉，旁边是薇拉手写的两行要求。结果出来前，船上谁都不许替她念那个名字。机库接口箱通电，封印完好。薇拉把签过的核对页夹进夜枭检查夹，回到二号位。下次核对，她要亲手交出这页。",
      "next": null
    },
    "out_ch3_scarlet": {
      "id": "out_ch3_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch3_scarlet",
      "continuesTo": "ch04",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch3_scarlet",
          "value": true
        },
        {
          "type": "standing",
          "who": "scarlet",
          "amount": 1
        }
      ],
      "text": "赤垣那条接应线上，有人认出了薇拉。她离船一个半小时，回来时靴上沾着港区水泥灰，字条收在背心内袋。导航核心的通航记录被改写了一行：矿物名不符，电码相符。凌晨窗口打开，渡鸦号离开澜湾锚位，沿轨道抬升。接口箱通电，封印完好。薇拉回到二号位，把频率存进私人终端。往后再问路，频道那头有人认她的声音。",
      "next": null
    },
    "out_ch3_spire": {
      "id": "out_ch3_spire",
      "kind": "chapterOutcome",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch3_spire",
      "continuesTo": "ch04",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch3_spire",
          "value": true
        },
        {
          "type": "standing",
          "who": "spire",
          "amount": 1
        }
      ],
      "text": "当夜，渡鸦号带着三十天观测条款留在沧澜轨道，观测单元装在主桅后的伸缩臂上。条款贴在显眼处，第七行底下多了两行诺瓦手写的批注。夜枭存储器留一半解码；机库接口箱通电，封印完好。夜班开始，薇拉带着写有读取口令的本子坐进二号位。诺瓦来取副本，先敲了敲台边，等她翻到授权页。",
      "next": null
    },
    "out_ch3_neutral": {
      "id": "out_ch3_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch03",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch3_neutral",
      "continuesTo": "ch04",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch3_neutral",
          "value": true
        },
        {
          "type": "flag",
          "key": "crew_split",
          "value": true
        }
      ],
      "text": "渡鸦号停在沧澜轨道锚位，行星下方的雨带慢慢散开。三份没签字的要求留在舰桥战术台，磁扣压着纸角。讨论收了尾，舰桥排下一班值更。舷窗外的苍白卫星转过去时，值班表上两个挨着的名字，已经被分进了不同班次。",
      "next": null
    },
    "v6_c3_coast_overnight": {
      "id": "v6_c3_coast_overnight",
      "kind": "dialogue",
      "chapter": "ch03",
      "scene": "quarters_closed",
      "speaker": "narration",
      "expression": "neutral",
      "tone": "off_duty",
      "text": "回舰后，你把沾满沙的鞋踢在门边，拉上遮光帘。走廊里有人来还两只保温壶，壶盖磕在一起，叮的一声。\n次日清晨，诺瓦拎着记录仪等在舱门外。她先朝你举了举手里那只满壶，又拿下巴指了指通往码头的走道。",
      "next": "c3_sf01"
    },
    "c3_cy12_v8_doran": {
      "id": "c3_cy12_v8_doran",
      "kind": "dialogue",
      "chapter": "ch03",
      "speaker": "doran",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "铎兰把工具一件件收进包里，最后用力扣紧袋口：“先放栈房。街上有人听得懂，会顺着他们那条线传出去。”",
      "next": "c3_cy13_b"
    },
    "c3_rp04_v8_vera": {
      "id": "c3_rp04_v8_vera",
      "kind": "dialogue",
      "chapter": "ch03",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "薇拉抿了一小口，停了一拍：“这回正好。”她把杯子往桌子中间推了半寸，眼神扫过你们，示意都尝尝。",
      "next": "c3_rp05"
    }
  }
};

export default CHAPTER;
