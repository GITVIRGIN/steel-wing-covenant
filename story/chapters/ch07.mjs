// 钢翼盟约 — 第七章 · 归港（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 7,
  "id": "ch07",
  "nodeIdPrefix": "c7_",
  "title": "第七章 · 归港",
  "badge": "第七章",
  "status": "complete",
  "entry": "c7_01",
  "nextChapter": "ch08",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "计划目标。本轮按用户口径写到一条主干路径 14,000–15,000，实测值记在 contentActual 与 ch07-notes.json。"
  },
  "contentActual": {
    "mainPathCjk": 14539,
    "corpusCjk": 19759,
    "nodes": 168,
    "choices": 6,
    "choiceOptions": 19,
    "boundedWalks": 64,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch07-selfcheck.mjs：按引擎语义（requires / nextIf / variants / 选项顺序 / effects）从 c7_01 遍历；主干路径只统计该路径上真正显示过的文本（节点文本或命中的变体 + 被选项的文案 + 反应），不把互斥分支相加。G23 修复轮改跑 64 条有界走法（4 个前置状态 × 16 个取项模式）：14,436–14,588（中位 14,518）；报告值取 ch6-concord 种子、每个选择取第一个可用项的路径：14,539 / 148 节点 / out_ch7_concord。972 种组合只登记为声明值，不再全枚举。G26 文案修复（c7_53 与四个章末结果里去掉元叙述式的章节指代）之后按引擎口径复算的数字以 FULL_GAME_PLAN.json 与 FULL_GAME_READY.json 的登记为准；本条自检记录按当时的字节原样保留。"
  },
  "decisions": [
    "c7_choice_dock",
    "c7_choice_meal",
    "c7_choice_archive",
    "c7_choice_ivna",
    "c7_choice_deal",
    "c7_choice_wreck"
  ],
  "outcomeNodeIds": [
    "out_ch7_concord",
    "out_ch7_scarlet",
    "out_ch7_spire",
    "out_ch7_neutral"
  ],
  "scenes": [
    "hangar",
    "messhall",
    "quarters",
    "commandroom",
    "medbay",
    "bridge",
    "battle",
    "orbit",
    "shot_c7_dock_clamped",
    "shot_c7_key_cut",
    "shot_c7_awaiting_ring",
    "shot_c7_graykite_blocks_hook",
    "shot_c7_release_boundary",
    "shot_v9_ch07_archive_desk"
  ],
  "companionMilestones": {
    "ivna": [
      "在进港清单第一页看见自己的档案号排在货之前，要求把“到达前已建号”写进记录",
      "在医务舱拿过表格自己填、自己签，并要求谈判时由她在场",
      "在舰桥上把自己的编号从交易里拿回来：不管主角最后怎么选，她不接受别人替她签字"
    ],
    "doran": [
      "在坞架底下被旧同事喊住，第一次不用联络员的口吻说话，聊的是吊车和谁家孩子上学",
      "把修理册子留在工具箱第一格，写清哪一段旧管、哪一盒密封圈是从哪儿拿的",
      "出港时用港里现成的工装卸掉坞架的液压夹，把二号泵的旧毛病一起带上路"
    ],
    "nova": [
      "把灰塔的追捕写成流程漏洞：借用港务自己的污染处置流程，让坞架按规程放船",
      "把条款原文录进观测摘要，署名她自己的观测编号",
      "把观测编号写在值班板上，让每一个要签字的人先看见"
    ],
    "vera": [
      "在医务舱说出「不要替我决定」——主角和基廷的条件都在场",
      "把夜枭接口壳的复查记录自己抄一份交给伊芙娜，不再等人来问",
      "出港时驾驶夜枭，用探测臂的照明通道给坞架测距，全程没有挂点、没有武器"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch7_concord": {
      "chapter": "ch07",
      "title": "章末结果 · 落笔",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "你在回收条款下签了名。渡鸦号换来坞位、备件和配额，XR-03 的编号进了安全处调取册。伊芙娜还站在舰桥上，随时能被调走。",
      "consequences": [
        "工单当天生效：二号泵、货舱门框压条与两套接插件都排进了维修表，费用走安全处的应急科目。",
        "伊芙娜的编号进入可转移资产清单；她照常值勤，但每一次靠港都要做一次状态确认。",
        "条款已经生效。基廷合上文件夹，等着下一次按条款调取舰上记录。"
      ],
      "nextHook": "条款附件第二页压着一项没有写日期的处置令，编号栏已经填好了。",
      "continuesTo": "ch08",
      "continueHint": "第八章从「船修好了、名字卖出去了一半、调取随时会来」继续。"
    },
    "out_ch7_scarlet": {
      "chapter": "ch07",
      "title": "章末结果 · 当面退件",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "你把条款原样退回港务记录口，全港调阅记录都留了这一笔。船自己开出去，二号泵的备件由外环矿站先垫。",
      "consequences": [
        "港区的公开记录里多了一份谁都能调阅的条款文本；安全处当天收回三份副本，第四份已经在外环的货单上。",
        "二号泵的替换件记在赤垣名下，利息以后再说——铎兰把这一笔写进了工具箱第一格的账本。",
        "渡鸦号在联合的舰籍被挂起：它现在是一条有名字、没有籍的船。"
      ],
      "nextHook": "外环垫付了两段旧管。下一次他们需要船、人手或物资时，渡鸦号得兑现这份人情。",
      "continuesTo": "ch08",
      "continueHint": "第八章从「船挂着外环的人情、没有联合舰籍、条款文本已经在别人手里」继续。"
    },
    "out_ch7_spire": {
      "chapter": "ch07",
      "title": "章末结果 · 观测中",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "条款没签，副本转进灰塔观测通道。渡鸦号从“待归档”改成“观测中”，安全处的调取令卡在流程里。",
      "consequences": [
        "灰塔给这条船加了一个观测编号；此后每一段航线都会被记录，包括不愿意被记录的那几段。",
        "调取令没有撤销，只是被压在流程里。基廷合上文件夹的时候说了两个字：迟早。",
        "诺瓦的公开摘要里多了一行条款原文，她用自己的观测编号署名，承担了发布责任。"
      ],
      "nextHook": "观测编号给你挡了一次扣押，也把这条船的位置变成了公开信息。",
      "continuesTo": "ch08",
      "continueHint": "第八章从「船上多了一个观测编号、调取令停在流程里」继续。"
    },
    "out_ch7_neutral": {
      "chapter": "ch07",
      "title": "章末结果 · 原封退回",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "条款原封退回，没留副本给任何一家。船出了港，修不了的部位照旧摆着，追捕令也没撤。",
      "consequences": [
        "二号泵还是老样子，回程要靠值班表盯着压力，铎兰把巡检间隔从四小时改成两小时。",
        "伊芙娜的编号仍在原有档案里。安全处的文件继续有效，执行暂缓。",
        "三方都在观望：一条不收任何人条件的船，在霜环航道里比一条有归属的船更麻烦。"
      ],
      "nextHook": "你手里那份原件是唯一的凭据，而复印件在谁手上，你并不知道。",
      "continuesTo": "ch08",
      "continueHint": "第八章从「船带着旧伤、谁的面子都没给、追捕令还挂着」继续。"
    }
  },
  "nodes": {
    "c7_01": {
      "id": "c7_01",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_dock_clamped",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号在联合港三号坞架前收住，最后三十米靠余速滑进去。港务两条拖索先咬住船头，姿控只负责对正坞槽。\n四排液压夹从船头扣到船尾，一排接一排压死。船身轻晃一下，熄火。机库顶上的灰落下来，没人抬手掸。",
      "next": "c7_02",
      "presentationScene": "hangar"
    },
    "c7_02": {
      "id": "c7_02",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "港务广播：泊位链接完成。渡鸦号，三项清单今日提交：货物、乘员、待修条目，缺项不排坞位。\n港务广播：四号泊位工作灯供至二十点，超时按分钟计费。\n港务广播：外来人员登舰，须由本舰人员全程陪同，违者记入港区黑档。",
      "next": "c7_03"
    },
    "c7_03": {
      "id": "c7_03",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "清单纸质，一式三联，第二联交港区档案口。舰籍那栏填得规整：环带联合防务军，第三小队，渡鸦号。状态栏两个墨字：待核。\n再往下，人员档案一行：XR-03 · 卡列尔。建号时间，六天前。那个钟点渡鸦号还在外环补给线上排队加油。",
      "next": "c7_04",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c7_04": {
      "id": "c7_04",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰把清单翻到背面，又折回来，铜手指在纸沿弹了两下。\n“泵、门框压条、夜枭右腿空壳里的线束。三样港里都能修，可没工单号，检修班连工具包都不肯拎。”\n指节敲住第二行：“这个号倒批得快。船还在补给线上，档案先替我们建好了。”",
      "next": "c7_05"
    },
    "c7_05": {
      "id": "c7_05",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“检验员要看夜枭腿上的接插件。复查记录我抄好了。”薇拉把记录板递过来，字排得像尺子压过，“原壳、空载、接插件断电，封条编号也在上面。他们漏问了一项，我补上。”\n手按着板边没松：“这一页并进清单报，还是我单独带他们去核？”",
      "next": "c7_06"
    },
    "c7_06": {
      "id": "c7_06",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜抽走第一页，举到坞架灯下。\n“六天前建号，今天船才到港。”纸推到记录员面前，“照实写：本舰抵港之前，港区已有这份档案。”\n记录员写完最后一行，她才松开纸角：“给我留一联。”",
      "next": "c7_choice_dock"
    },
    "c7_choice_dock": {
      "id": "c7_choice_dock",
      "kind": "choice",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "港务稽核员守在梯口，笔帽叼在嘴里，等你落笔。铎兰抱臂靠在货舱门边。诺瓦把终端转了半圈，屏幕上泊位排表刚刷新：安全处一条交通艇，十一个小时前已经靠港。",
      "choices": [
        {
          "id": "c7_dock_full",
          "label": "全申报：夜枭的接插件、货舱里的结构件、拆下的接收机残件，一项不落。",
          "next": "c7_dock_full_x",
          "reaction": "稽核员一项一项照抄。写到“接收机残件”，笔停了，抬眼核一遍字符，再把编号补全。\n回执分两联。港区那联他收走，留舰那联压在铎兰手里，让他签收。",
          "effects": [
            {
              "type": "flag",
              "key": "dock_declared",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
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
          "id": "c7_dock_slot",
          "label": "按清单报：只列“待鉴定结构件”，细节留到正式问询再说。",
          "next": "c7_dock_slot_x",
          "reaction": "稽核员照着清单抄，到“待鉴定结构件”那一行，笔尖画了个圈。圈住的东西一律排进鉴定队列，归港务技术科，泊位管不着。\n工单申请表往下传了一手，二号泵那行被挪到了第二页。",
          "effects": [
            {
              "type": "flag",
              "key": "dock_slotted",
              "value": true
            },
            {
              "type": "flag",
              "key": "pump_deferred",
              "value": true
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            }
          ]
        },
        {
          "id": "c7_dock_third",
          "label": "请第三方：让外环船级社的验船师来港验一遍这份清单。",
          "next": "c7_dock_third_x",
          "reaction": "验船师比港务慢到，量得比港务细。蹲在夜枭那条腿边一刻钟，空壳上每个螺孔都拍照，最后在清单上落四个字：与报相符。\n外环船级社的圆章盖在纸角，港区的方章盖在旁边。两个章隔着一指宽，谁也不碰谁。",
          "effects": [
            {
              "type": "flag",
              "key": "dock_thirdparty",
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
    "c7_dock_full_x": {
      "id": "c7_dock_full_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“残件也报了。”铎兰把回执折两折，铜指抹平折痕，“行。往后谁翻这一页，先到港区档案口排队。就是慢，今天下午的坞位八成得让出去。”\n他把回执塞进工具箱第一格，压在一本记零件号的旧册子下面：“搁这儿，丢不了。”",
      "next": "c7_07"
    },
    "c7_dock_slot_x": {
      "id": "c7_dock_slot_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“‘待鉴定结构件’。”铎兰把工单申请翻了两遍，啧了一声，“五个字，省事。二号泵只能等明早。”\n笔别回耳后：“今晚泵要响，我下去按。你守通讯，别让我钻在底下喊破嗓子。”\n申请表折好塞进工具箱：“留着。以后查起来，前头总有这一行挡着。”",
      "next": "c7_07"
    },
    "c7_dock_third_x": {
      "id": "c7_dock_third_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“签完了。”照片编号抄进数据卡，“外环船级社在港区就这一个验船师，排队慢。好处是港务想改他签过的字，得再请人上船量一遍。”\n卡推回颈边：“我让他顺路看了货舱门框。压条裂两处，铎兰，另一处补进工单。”\n照片背面抄了验船师检查台的频段，和署名钉在一起。原件有争议，顺着这条线找签字的人当面核。",
      "next": "c7_07"
    },
    "c7_07": {
      "id": "c7_07",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "港区的流程比船走得慢。货检、乘员登记、待修条目核价，三张纸在四个窗口之间转，最后落到安全处桌面，换一个工单号。\n值班表贴在机库立柱上，第一行印着“待命”，后面空三格。伊芙娜把笔递给记录员：“空着的先别填。”",
      "next": "c7_07a"
    },
    "c7_07a": {
      "id": "c7_07a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "乘员登记另起一张纸：上舰的人报编号、军籍，再填“身体状况”。渡鸦号乘员表上有三个军籍章过了期，最旧那枚盖在十四个月前。\n港区文员把表推回来：这一栏空着，档案口不收。",
      "next": "c7_07b"
    },
    "c7_07b": {
      "id": "c7_07b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“过期的三个章，名单给我。”伊芙娜拿过乘员表，在空白处写下三个呼号，“送换的事我压着，责任栏填我的名字。”\n表推回文员面前：“身体状况照实写。吃药就填‘服药中’，药名留在医务舱的表上。”",
      "next": "c7_08"
    },
    "c7_08": {
      "id": "c7_08",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "doran_port_greeting",
          "value": true
        }
      ],
      "text": "坞架底下有人喊铎兰。来的人穿港务作业服，袖口磨得发白，手里拎着液压软管接头。\n“阿吉斯？你还活着。”\n“活着。三号库那台吊车呢，还喘气？”\n铎兰摘下手套，铜手背跟他拳头对撞一下。两人从吊车聊到今年上学的孩子，旧货单和旧航线都搁在这几分钟外。那人拎着接头回去干活，铎兰盯着他背影，直到人拐进库房。",
      "next": "c7_09"
    },
    "c7_09": {
      "id": "c7_09",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“七号泊位，安全处的交通艇。比我们早到十一个小时。”诺瓦转过终端，船名栏只有编号，“下来四个人，两个进办公室，两个上坞架。”\n她往下划一页：“我们的泊位也动过。昨天排二号，下午挪到三号，去档案口得绕大半个港区。”\n笔尖点在更改时间上：“有人提前替我们排好了。”",
      "next": "c7_10"
    },
    "c7_10": {
      "id": "c7_10",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“设备照常封存，凭工单开。”伊芙娜站在机库中间，声音不高，字字落地，“货舱钥匙在我这儿。夜枭开壳，一样先拿工单。”\n值班表折好收进口袋：“去吃饭。四十分钟后，军官到会议室。”",
      "next": "c7_11"
    },
    "c7_11": {
      "id": "c7_11",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "港区有自己的钟点。坞架灯按班次亮，广播整点报风况，三号泊位外的吊车把滤网一箱箱从货驳上放下，落地声隔着船壳传进来。\n有人在机库门口喊开饭。第二条广播还没念完，餐厅门已经给推开了。",
      "next": "c7_12"
    },
    "c7_12": {
      "id": "c7_12",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅门一推开，热气糊了满脸。加热台风扇转一圈响一声。桌上三样东西：腌菜、罐头肉、干面，豁口碗摞在盆边，两罐糖水梨立着，标签泡得看不清字。\n港区送来的燃料棒还堆在门边，等吃完饭再抬进库房。",
      "next": "c7_13"
    },
    "c7_13": {
      "id": "c7_13",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“第四档别碰，定时器卡死，面下去就成糊。”铎兰在加热台后卷起袖子，铜手撑住台沿，“港区算盘打得精，连食堂班车表都贴到咱们门口。我搭进去半个午饭点，换来那盒密封圈的提货单。”\n纸包推过来，两张饼还烫手：“趁热。外环的价，费牙。”",
      "next": "c7_14"
    },
    "c7_14": {
      "id": "c7_14",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦把新打的泊位表摊开，纸边还热。\n“又一条交通艇，第三条。听声音，先尖一下，再沉下去。”笔点着空格，“货驳闷，拖船高。这条刚进港，还没靠稳。”\n笔递到你手里：“猜停哪儿。猜中我请港区咖啡，猜错你去还终端。”",
      "next": "c7_15"
    },
    "c7_15": {
      "id": "c7_15",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉坐在长桌最里头，拿自己的旧勺子慢慢吃面。两罐糖水梨摆在桌上，一罐在她面前，拉环没动。\n“这两罐留给值班的人，还是现在开？”罐子推到桌子中间，她看向你，“我想尝一块。”",
      "next": "c7_16"
    },
    "c7_16": {
      "id": "c7_16",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜端着热水过来，抿一口，眉头拧起来：“这水像从管壁上刮下来的。”\n杯子朝铎兰抬了抬：“提二号泵备件，报‘通用循环组件’，货号三百一十段。港区认这套编号。”\n看了眼表，她放下杯子：“我去医务舱领表。你们吃完再来。”",
      "next": "c7_choice_meal"
    },
    "c7_choice_meal": {
      "id": "c7_choice_meal",
      "kind": "choice",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅里人不多。值班的、刚下班的，还有两个坞架工蹲在门边啃饼。桌上热着，窗外坞架的灯一格一格亮。离夜班口令还早。",
      "choices": [
        {
          "id": "c7_meal_fix",
          "label": "把加热台定时器拆开看看。第四档的毛病，多半是触点脏了。",
          "next": "c7_meal_fix_x",
          "reaction": "定时器拆下来，触点果然烧出一个小坑。刮净，剪一条薄垫片垫上，第四档的指针不再抖。\n加热台重新亮起，蹲在门边的两个坞架工回头瞟一眼，又转回去。",
          "effects": [
            {
              "type": "flag",
              "key": "meal_fix",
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
          "id": "c7_meal_game",
          "label": "拿笔在泊位表空格里填一个号。",
          "next": "c7_meal_game_x",
          "reaction": "你们离开餐厅前，第三条交通艇靠上七号泊位，表上原定的九号仍空着。\n诺瓦在结果旁画了个圈，写两个字，把咖啡券压在纸底下。",
          "effects": [
            {
              "type": "flag",
              "key": "meal_game",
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
          "id": "c7_meal_vera",
          "label": "拉开罐头，自己先尝一勺，再把罐子推到薇拉手边。",
          "next": "c7_meal_vera_x",
          "reaction": "糖水甜。梨软得没剩多少味道。\n薇拉看你吃过，才用自己的旧勺子舀一块。这回吃得快，最后把空罐转了半圈，让标签冲着自己。",
          "effects": [
            {
              "type": "flag",
              "key": "meal_vera",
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
    "c7_meal_fix_x": {
      "id": "c7_meal_fix_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“触点烧出坑还能出厂，港区这批货就这成色。”铎兰把工具插回围裙兜，从锅里捞两勺面分进两个碗，“你这手比我那台老钳床稳。第四档以后归你管。”\n他没问你要不要，碗直接推过来，筷子横在碗沿。",
      "next": "c7_ms_10"
    },
    "c7_meal_game_x": {
      "id": "c7_meal_game_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“表上九号，实际七号。”纸折起又展开，她指尖按着那个空格，“排表的人知道多少，开船的人又知道多少……我想对对看。”\n咖啡券推过来：“记上，明天请你。”\n你收券，她没起身：“你一直没问，我为什么连这个都记。”",
      "next": "c7_ms_10"
    },
    "c7_meal_vera_x": {
      "id": "c7_meal_vera_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“甜。”薇拉放下空罐，“上次在补给栈吃到，餐车发的，一人一勺。”\n旧勺擦净，用布卷好：“这只勺子是我自己买的。第一件。”\n布卷进口袋，她又拿起空罐看底：“这个也留给我吧。”",
      "next": "c7_ms_10"
    },
    "c7_ms_10": {
      "id": "c7_ms_10",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "饭点过去，餐厅关掉几盏顶灯，只留台面灯。加热台风扇还转，门边那箱燃料棒等着人搬。\n坞架广播开始报午班交接口令。长桌上的空碗一只只摞起来，最上面那只歪着，铎兰伸手扶正。",
      "next": "c7_ms_10b"
    },
    "c7_ms_10b": {
      "id": "c7_ms_10b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "门边两个坞架工吃完，把空碗端到加热台前。年长那个用袖子抹了抹碗边，问铎兰借扳手，说去紧坞架护栏的螺栓。\n“借工具要押东西。”铎兰说。那人从兜里摸出一枚港区代币放上台面。代币打着三号库的印，边角磨圆了。",
      "next": "c7_ms_10c"
    },
    "c7_ms_10c": {
      "id": "c7_ms_10c",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“三号库，这枚我认得。”代币进了围裙兜，扳手抽出来递过去，“上个月你们液压车漏油，把我们货驳垫布全泡透。垫布钱呢？”\n那人摆手，叫他去找上个月夜班班长，拎着扳手出门。铎兰朝门口哼一声，转身收碗。",
      "next": "c7_ms_10d"
    },
    "c7_ms_10d": {
      "id": "c7_ms_10d",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“你收了一张过期的汤票。”诺瓦拢起桌上的糖纸，“三号库代币只能在他们的食堂当天用。扳手还借出去了。”\n糖纸丢进回收桶，她回头看你：“修理长这本账，你看明白没有？”",
      "next": "c7_ms_10e"
    },
    "c7_ms_10e": {
      "id": "c7_ms_10e",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“汤归你。”铎兰在水槽边回了一句，“垫布钱先欠着。下回船坏在外环，总得找得到肯开库门的人。”\n他拍拍围裙上的面粉，朝桶偏头：“挪开点，挡我放锅了。”",
      "next": "c7_ms_10f"
    },
    "c7_ms_10f": {
      "id": "c7_ms_10f",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅窗外是坞壁，看不见星。两个值班船员把收音机调到港区公用频道，频道里放一支老曲子。播到一半插进风况播报，念完，曲子又接回去。\n诺瓦把音量拧小一格：坞架广播还得听，漏一句就得多跑一趟。",
      "next": "c7_ms_10g"
    },
    "c7_ms_10g": {
      "id": "c7_ms_10g",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉听了一会儿：“这一段每周都放吗？”",
      "next": "c7_ms_10g_v8_doran"
    },
    "c7_ms_11": {
      "id": "c7_ms_11",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“锅归你洗。”铎兰合上锅盖，冲桌子对面抬下巴，“谁最后动那碟腌菜，谁洗。”\n围裙从钩上摘下，想了想又挂回去：“洗完把水槽擦干。港区海汽重，铁件搁一夜就起斑。”",
      "next": "c7_ms_12"
    },
    "c7_ms_12": {
      "id": "c7_ms_12",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“我最后动腌菜，是你把它推到我这边来的。”碗摞好，她还是端起来，“锅我洗。明天终端你自己去还，我不替你排队。”\n走到水槽前，她回头瞟了一眼泊位表：“对了，纸我留着。以后大概用得上。”",
      "next": "c7_ms_13"
    },
    "c7_ms_13": {
      "id": "c7_ms_13",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“记纸上好。记纸上，以后翻得出来。”铎兰拎起门边那箱燃料棒，一次搬两层，“这台加热台我在两条船上修过。前一条船，它坏那天正好换船长。”\n箱子放下，他拍掉手上的灰：“随口一说，别多想。会议室叫人呢，你先上去。”",
      "next": "c7_ms_14"
    },
    "c7_ms_14": {
      "id": "c7_ms_14",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "走廊尽头，作战会议室的门开着。投影航道图上，三号坞架标成蓝点，旁边钉一张纸，工单编号栏空着。\n值班板上，今天这一格原本该写“离港”，现在只落了“待命”两个字。",
      "next": "c7_17"
    },
    "c7_17": {
      "id": "c7_17",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "港区给每人发一只周转箱，塑料的，盖上能当凳子。箱侧印着规定：一人一件，超重按货价收费，一公斤八块。\n船员舱走廊只够两人侧身过。如今两边各摆一列箱子，谁经过都得把手里的东西先举高。",
      "next": "c7_18"
    },
    "c7_18": {
      "id": "c7_18",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你的储物格没剩什么：一件备用内衬，一只掉了把的杯子，还有折成三角的改装单。第一天的字迹洇开了一点。\n格底压着一块没拆封的抛光布，铎兰塞进来的，当时说机库里用得上。布还在，机库那边倒先不太用得上了。",
      "next": "c7_19"
    },
    "c7_19": {
      "id": "c7_19",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "onEnter": [
        {
          "type": "flag",
          "key": "left_ledger",
          "value": true
        }
      ],
      "text": "“八块一公斤，拿工具算货钱，真敢开价。”铎兰从周转箱里捞出一把铜色扳手，掂了掂，放回工具箱，“工具跟船走。这只箱子塞两件衣裳够了。”\n他摊开修理册：日期、部位、谁接的线，最后一页画着三号机库走线图。\n“册子也留船上。”册子塞回工具箱第一格，“万一换人来修，别让他一上手就剪错线。”",
      "next": "c7_20"
    },
    "c7_20": {
      "id": "c7_20",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "left_card",
          "value": true
        }
      ],
      "text": "诺瓦的箱子在走廊最里侧，盖开着，一整盒空白数据卡，一张没写过。\n她抽出一张，低头写几个字，插进告示栏下的卡槽。那一格留给下一位住这条走廊的人。\n“写的是泊位号。”她说，“谁捡到谁用。反正我脑子里记得住。”",
      "next": "c7_21"
    },
    "c7_21": {
      "id": "c7_21",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉的周转箱里放着作训服、旧勺子和一只照片纸袋。照片摊开，全是夜枭右腿空壳的螺孔，背面标着日期和位置。\n“给中尉的那份我抄好了。这一套想放进船上记录柜。”袋口压平，“船要是被收走，柜子也跟着走，查那只壳子的人能找着。”\n她看看空出来的箱底：“照片放过去，我这些东西一个袋子就装下了。箱子还留吗？”",
      "next": "c7_22"
    },
    "c7_22": {
      "id": "c7_22",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "left_record",
          "value": true
        }
      ],
      "text": "记录柜在走廊中段，第三个抽屉，钥匙挂在旁边钩子上。薇拉把纸袋放进去，登记条上写日期、位置编号和“复查件”，签名签的是呼号。\n笔挂回钩子，她退后半步，看抽屉合严，才转身。",
      "next": "c7_22a"
    },
    "c7_22a": {
      "id": "c7_22a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你那只箱子还空一半。备用内衬、掉了把的杯子、没拆封的抛光布，三样放进去，箱底还露着；折成三角的改装单最后也塞进去，压在衣服底下。\n走廊里有人喊“这一箱写谁的名字”，喊到第二遍，有人索性把箱子抬到灯下找标签。",
      "next": "c7_23"
    },
    "c7_23": {
      "id": "c7_23",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜坐在扣好的周转箱上，标签三栏填得齐整：编号、品名、重量。\n“医务舱的表领到了，你那张还没填。”她递来笔，“箱里两双手套、一本条令。还有一件，别问。”\n手掌压了压箱盖：“船被收回，我就去岸上调度台。先把眼前的事办完。帮我抬到坡道口，过矮门时放低些。”",
      "next": "c7_24"
    },
    "c7_24": {
      "id": "c7_24",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "箱子在走廊摞到第三层，坞架工的推车堵住最窄那段。诺瓦的箱子空着半箱，铎兰的超重两公斤。港区的人说超重按货价收，一公斤八块。\n薇拉抽出自己箱子的上层隔板，搁到墙边：“我这儿有地方。”",
      "next": "c7_24b"
    },
    "c7_24b": {
      "id": "c7_24b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "推车在两排箱子中间卡死，港区工人只好一件件卸。走廊另一头，第二辆车堵在压力门口，车上堆着滤网、旧管和几箱密封圈，都是三个小时内要用的。\n标签有人贴串了格：一只写着“机务”的箱子进了“观测”那一列。贴标签的文员已经下班。",
      "next": "c7_24c"
    },
    "c7_24c": {
      "id": "c7_24c",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉揭下错贴的标签，照箱上原编号重写一张，贴回正确那列。\n“补给栈有一箱零件也这么串过。晚了十一天。”她把字压平，“送到时，等它的泵已经换掉了。”\n笔挂回墙钩，她沿旁边几只箱子的编号又看了一遍。",
      "next": "c7_24d"
    },
    "c7_24d": {
      "id": "c7_24d",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“老库管听了得点头。”铎兰接过两盒螺栓，顺手把另一只错放的箱子翻正，“一天几百张，贴急了就串。幸亏你在这儿逮住。”\n他把你脚边的箱子扛上肩：“这只我带。后面帮我看着矮门，我顾得上箱角，顾不上脑袋。”",
      "next": "c7_25"
    },
    "c7_25": {
      "id": "c7_25",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“让修理长的工具进僚机的箱子，机务条例里这叫什么来着。”铎兰嘴上翻条例，手已经把两盒螺栓放进薇拉的箱子，放之前拿布擦了一遍。\n“擦干净是怕蹭花箱子。”他对薇拉说，“这两盒刚从油槽边拿过来。”",
      "next": "c7_26"
    },
    "c7_26": {
      "id": "c7_26",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉接过标签，蹲下填好自己的呼号。到舰籍那栏，笔停了。\n“这儿填哪一行？港区表上有好几个名字。”笔递到你这边，“你指给我，我自己抄。”\n你写下那三个字。她照着描一遍，又拿箱上编号核对，墨迹压得比印字还深。",
      "next": "c7_27"
    },
    "c7_27": {
      "id": "c7_27",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "箱子一只只抬到坡道口，排成两列。空出的格子里留着胶带印和几根线头，船像刚被人搬过一次家。\n广播响两下，安全处专线接入：渡鸦号，军官到三号会议室。\n伊芙娜把最后一只箱子靠墙放稳，抬手抚平袖标。",
      "next": "c7_28"
    },
    "c7_28": {
      "id": "c7_28",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "out_ch6_concord"
          ],
          "text": "会议室的投影已经打开。校准站带回的数据还在灰塔复核队列里。渡鸦号航线记录最后一段写着“协助观测”，落款是联合的编号。"
        },
        {
          "requires": [
            "out_ch6_scarlet"
          ],
          "text": "会议室的投影已经打开。校准站带回的数据分成两份，一份进了联合复核队列，一份跟着外环货单走了。渡鸦号航线记录最后一段没有落款。"
        },
        {
          "requires": [
            "out_ch6_spire"
          ],
          "text": "会议室的投影已经打开。校准站带回的数据挂在灰塔公开摘要上，谁都能调阅。渡鸦号航线记录最后一段的编号归观测局。"
        },
        {
          "requires": [
            "out_ch6_neutral"
          ],
          "text": "会议室的投影已经打开。校准站带回的原始数据仍锁在舰内记录柜。渡鸦号航线记录最后一段只写了日期。"
        }
      ],
      "text": "会议室的投影已经打开。渡鸦号航线记录摊在长桌中央，最后一段空着，后面是白纸。",
      "next": "c7_29"
    },
    "c7_29": {
      "id": "c7_29",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_keating",
          "value": true
        }
      ],
      "text": "基廷把文件夹放在长桌中央，在对面坐下。高领制服扣到顶，黑手套没摘。\n“工单送到我这儿了。”文件夹转向你们，“我签这一栏，港区才排坞位。”\n三页纸逐页铺平：“维修条件在这里。看完再问，我等。”",
      "next": "c7_30"
    },
    "c7_30": {
      "id": "c7_30",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“签字即生效。渡鸦号恢复联合舰籍，回维修序列。坞位、备件、燃料按第三类优先级供给；欠下的配额，从我的应急科目划。”\n指尖移到第二条：“XR-03 的编号转进安全处调取册。调取令到了，持有单位四十八小时内移交给我们指定对象。人暂可留舰，编号先转。”",
      "next": "c7_31",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c7_31": {
      "id": "c7_31",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“XR-07 和写入钥匙，一并交安全处保管。”基廷按住第三条，“实物可留原址封存。钥匙不得复制、转运，不得交第三方。”\n手往下指：“这两项样本，条款生效期间不能再拿去跟别人交换。以前订下的约定，同样作废。”",
      "next": "c7_32"
    },
    "c7_32": {
      "id": "c7_32",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“第五条：样本失控转移，执行回收。”基廷指尖停在末行，“依据第七号原型处置令。执行条件由我签。”\n纸推过桌面中线，停在战术灯下：“看到这里。问吧。”",
      "next": "c7_33"
    },
    "c7_33": {
      "id": "c7_33",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "clause_read_in_room",
          "value": true
        },
        {
          "type": "flag",
          "key": "kill_order_known_to_crew",
          "value": true
        }
      ],
      "text": "会议室静下来。记录器指示灯亮着，一圈一圈转。\n铎兰的手压在桌沿，铜色指节抵住桌面；诺瓦的笔悬在半空，笔尖聚起一点墨；薇拉两手叠在膝上，背挺得比刚才直；伊芙娜不看文件，只盯着基廷那只黑手套，看它会不会去拿笔。",
      "next": "c7_34"
    },
    "c7_34": {
      "id": "c7_34",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“第七号原型处置令。”伊芙娜翻到会议记录空白页，笔尖点住页眉，“执行条件写在哪一栏？请指出来。”",
      "next": "c7_34_v8_keating"
    },
    "c7_35": {
      "id": "c7_35",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“港区登记号。”诺瓦抬起笔尖，停在纸上，“哪一年发的，发给谁，谁签的字。念慢点，我记。”",
      "next": "c7_35_v8_keating"
    },
    "c7_36": {
      "id": "c7_36",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_v9_ch07_archive_desk",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "variants": [
        {
          "requires": [
            "know_vester_method"
          ],
          "text": "“灰塔怎么算，你们有人亲眼见过。”基廷的手套压住纸角，“维斯特要干净数据，就让一条航道彻底失效一次。他出样本，我立档。”\n他看向你们带回的记录：“校准站那点东西，够他再写一个案例。你指望他看完就收手？”"
        },
        {
          "requires": [
            "nova_report_public"
          ],
          "text": "“你们那份公开摘要，港区已经传了两手。”基廷翻正那一页，“观测局一经发布，我就无权撤回。”\n指尖落到签字栏：“所以我想现在谈。等更多人来问，这一栏未必还归我办。”"
        }
      ],
      "text": "“配额有来处。”基廷并拢手指，点在经费栏，“安全处应急科目，序列补偿。回收一台样本，持有单位领一份维修配额，按吨位算。够你们这条船进两次干船坞。”\n“钱直接进渡鸦号维修账。二号泵、门框压条、那两份备件申请，都从这里走。”",
      "next": "c7_37",
      "presentationScene": "commandroom"
    },
    "c7_37": {
      "id": "c7_37",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_v9_ch07_archive_desk",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“泵的备件，签完多久进坞？”铎兰松开桌沿，铜指在膝上蹭了两下，“给个准数。”",
      "next": "c7_37_v8_keating",
      "presentationScene": "commandroom"
    },
    "c7_38": {
      "id": "c7_38",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_v9_ch07_archive_desk",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷转向长桌另一头：“AU-11，你的档案我也能办。”\n“收回原件，重新发一份干净的，服役记录照填。走正式代理渠道提交，手续不复杂。”\n薇拉的手还叠在膝上。她扫一眼那三页纸，指节上的白胶布压得发白，没接话。",
      "next": "c7_39",
      "presentationScene": "commandroom"
    },
    "c7_39": {
      "id": "c7_39",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "基廷合上文件夹：“不签，另一张表就填‘脱管单位’。回执系统一发出去，联合各港的水、燃料、备件申请全部退回。”\n“第七号原型处置令也会从归档转追回。到那一步，用不着我再签。”\n夹起文件夹起身：“十五点，最后一个签字窗口。纸留给你们，要复印现在去。”",
      "next": "c7_40"
    },
    "c7_40": {
      "id": "c7_40",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷在门口停了半步，让外面两个人先走。门合上，记录器灯还亮，投影上的蓝点还在三号坞架闪。\n条款留在桌面，三页，第二页右下角折过一道。伊芙娜伸手抚平折角，又照原样折回去。",
      "next": "c7_41"
    },
    "c7_41": {
      "id": "c7_41",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“泵撑不到霜环。”铎兰按住到货表第三页一行，“‘通用循环组件’，第四栏。看附图，这个接口能直接接上。”\n“签字四小时，不签等下一季。”表合上，手没松开，“你们怎么答我都跟船走。可泵等不了，得先把它算进去。”",
      "next": "c7_42"
    },
    "c7_42": {
      "id": "c7_42",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“十一座联合港能补给，按我们船型，进得去七座。”诺瓦在纸上圈了两行，“这两座不查联合舰籍，都在外环。一个归赤垣，一个矿站自管。”\n航线接到港名下面：“从霜环过去，手里只剩这一段路。”\n纸推到你面前。她停住笔：“别的我还在找。眼下能用的就这些。”",
      "next": "c7_43"
    },
    "c7_43": {
      "id": "c7_43",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“记录员，记原话。”伊芙娜看着空白页，“第五条引用第七号原型处置令。执行条件留白，由基廷签。”\n抬头扫过长桌：“还有意见，现在提，一起留档。”\n最后看向你：“十五点前答复。想好，写下来给我。”",
      "next": "c7_44"
    },
    "c7_44": {
      "id": "c7_44",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉按页码收齐三张纸，双手压住纸边。\n“第三条要钥匙。”她抬头看你，“钥匙还在船上，保管人是我们的人。交出去以前，总得让保管人知道。”\n写 AU-11 的那一页压在下面，她没抽出来。",
      "next": "c7_choice_archive"
    },
    "c7_choice_archive": {
      "id": "c7_choice_archive",
      "kind": "choice",
      "chapter": "ch07",
      "scene": "shot_v9_ch07_archive_desk",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影上，三号坞架的蓝点转了一圈。港区档案口终端就在会议室这侧，屏幕暗着，输登记号才会亮。离十五点还有两小时五十分。",
      "choices": [
        {
          "id": "c7_arc_read",
          "label": "调原始登记：编号、登记时间、附件页码，一项项对。",
          "next": "c7_arc_read_x",
          "reaction": "终端亮起，档案页一页页翻过去。登记号、时间、附件页码都对得上。只有一处空着：第三条后面的日期栏。这一条留了开放期限。",
          "effects": [
            {
              "type": "flag",
              "key": "archive_visited",
              "value": true
            },
            {
              "type": "flag",
              "key": "archive_crosschecked",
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
          "id": "c7_arc_share",
          "label": "录一份观测副本：让诺瓦把条款原文发进灰塔公开摘要。",
          "next": "c7_arc_share_x",
          "reaction": "摘要索引号很快生成，三页原文排进公开栏。署名按观测局规矩写：只写观察员编号，不挂舰名。四分钟后，港区回执系统弹出受理提示。",
          "effects": [
            {
              "type": "flag",
              "key": "archive_shared_spire",
              "value": true
            },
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
              "type": "standing",
              "who": "concord",
              "amount": -1
            }
          ]
        },
        {
          "id": "c7_arc_none",
          "label": "不碰原件，只问一句：调取令上，谁能签字。",
          "next": "c7_arc_none_k",
          "reaction": "问题递出去，答复来得比预想快。会议室门开一条缝，外面的人把回话带进来，又把门带上。",
          "effects": [
            {
              "type": "flag",
              "key": "archive_unopened",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            }
          ]
        }
      ],
      "presentationScene": "commandroom"
    },
    "c7_arc_read_x": {
      "id": "c7_arc_read_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“登记六天前就有，生效日期却空着。”屏幕拉回去，“他们随时能填。”\n她让记录员抄下日期栏和页码，等写完才关终端：“留好。以后填哪一天，拿今天这份对。”",
      "next": "c7_arc_note"
    },
    "c7_arc_share_x": {
      "id": "c7_arc_share_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“三页都发出去了，回执也到了。”截屏存进数据卡，“公开栏谁都能调。那位少校现在看不看，外面都有这份条款。”\n抬头看你：“署的是我的观测编号。舰名没挂，记清楚。”",
      "next": "c7_arc_note"
    },
    "c7_arc_none_k": {
      "id": "c7_arc_none_k",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“两级签字，经办人和审批人。”门外回话传进来，后半句基廷亲自补上，“经办人是我，审批人在总部序列科。”\n“他们一年盖不了几次章。真落到你们船上的，还是我这一笔。”",
      "next": "c7_arc_note"
    },
    "c7_arc_note": {
      "id": "c7_arc_note",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录器把会议记录推到桌上，纸还热。伊芙娜签字，笔递给诺瓦；诺瓦签完递给铎兰；铎兰在“机务”栏写下名字，笔还给记录员。\n军官签完，记录员在薇拉那一栏填上“在场”。",
      "next": "c7_45"
    },
    "c7_45": {
      "id": "c7_45",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“散会。医务表十五点前送回港区，我去一趟。”伊芙娜收好会议记录，走到门口停下。\n“还有，谁想替我谈，先来找我。”她没回头，“名字是你签，调走的是我。”\n门合上，桌面投影还亮着。",
      "next": "c7_46"
    },
    "c7_46": {
      "id": "c7_46",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "医务舱灯比别处亮。港区送来的表一式两份压在检查床上：普通体检栏人人都有，下面一栏加粗，体内植入接口者必须申报，未申报不提供港区医疗服务。\n伊芙娜先坐上检查床，袖子卷到肘部，锁骨下那道平直旧痕对着检查灯。",
      "next": "c7_47"
    },
    "c7_47": {
      "id": "c7_47",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“我自己填。”伊芙娜接过笔，依次写位置、编号、最后一次维护日期。\n“维护人填本人。舷梯下就是扫描门，藏不过去，省得他们拿漏报做文章。”\n两张表分开，你那张递回来：“体重重填。别抄以前那个数。”",
      "next": "c7_48"
    },
    "c7_48": {
      "id": "c7_48",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉敲了敲门，把复查记录放到伊芙娜手边。\n“这份给你的核好了。右腿原壳、空载、接插件断电，照片页码也对了。”她按住附页，“柜里另留一份。岸上来问，可以拿那份核。”\n伊芙娜翻到背面，数过页数，收进夹子。",
      "next": "c7_48a"
    },
    "c7_48a": {
      "id": "c7_48a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“这份进附件。”纸角对齐，“柜里的留船。你自己那份随身带，到了检查台，你得拿得出来。”\n日期写下去，笔尖压得纸背起痕：“三份，各自放好。”",
      "next": "c7_49"
    },
    "c7_49": {
      "id": "c7_49",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜放下袖口，扣好扣子：“‘编号先走，人不必离舰’。我还在这儿值勤，可从调取令生效那天起，哪天去哪儿，就有人替我排了。”\n她看着你：“修船条件可以谈。谈到我这条，我要在场。别等名字都签完才来告诉我。”",
      "next": "c7_50"
    },
    "c7_50": {
      "id": "c7_50",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "医务舱送风口一直响。港区时钟走到十三点二十，秒针一格一格挪。走廊脚步经过门口，渐渐远去。检查床上表格纸边翘着，签字栏空着。\n伊芙娜起身，把两份表叠在一起，站在床沿等你落笔。",
      "next": "c7_choice_ivna"
    },
    "c7_choice_ivna": {
      "id": "c7_choice_ivna",
      "kind": "choice",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "表格右下角空着签字栏。伊芙娜的笔搁在旁边，笔尖朝你这边。港区时钟分针又走一格。",
      "choices": [
        {
          "id": "c7_ivna_herself",
          "label": "把笔递回去：让她自己谈，你只做担保人，站在旁边。",
          "next": "c7_ivna_herself_x",
          "reaction": "伊芙娜接过笔，在签字栏下添一行小字：谈话时在场人员三名。\n笔帽扣上，动作比平时慢半拍。",
          "effects": [
            {
              "type": "flag",
              "key": "ivna_speaks",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 2
            }
          ]
        },
        {
          "id": "c7_ivna_you",
          "label": "不递笔：你去谈，让她留在舱里等结果。",
          "next": "c7_ivna_you_x",
          "reaction": "两份表收进你的夹子。伊芙娜看着你收，没伸手拦。\n袖标往上推了推，像是有话，最后只报了一个时间：十四点四十分，会议室。",
          "effects": [
            {
              "type": "flag",
              "key": "player_speaks",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": -1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            }
          ]
        },
        {
          "id": "c7_ivna_record",
          "label": "答应由她谈，加一个条件：全程记录，谈成的条件写成正式附件。",
          "next": "c7_ivna_record_x",
          "reaction": "记录员名字报给港区，附件格式从档案口要了一份。\n伊芙娜把名字填进签字栏，在页脚写下“附件”两个字。",
          "effects": [
            {
              "type": "flag",
              "key": "ivna_speaks",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_record",
              "value": true
            },
            {
              "type": "trust",
              "who": "ivna",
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
    "c7_ivna_herself_x": {
      "id": "c7_ivna_herself_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“好。编号不动，值勤不动；要调取，写日期和理由。”伊芙娜收好表格，“这三件我来谈。谈不成，我自己担。”\n走到门边，夹子压在胸前：“进门站我旁边，让我先说。”",
      "next": "c7_med_note"
    },
    "c7_ivna_you_x": {
      "id": "c7_ivna_you_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“那就在会议记录上署你的名字。”伊芙娜声音没抬高，“这次答复由你作出，我的意见另列。”\n那一页翻出来，压在最上面：“以后有人拿调取令来，我要能指给他看，是谁答的。”\n门开了。她站到走廊里，等你先走。",
      "next": "c7_med_note"
    },
    "c7_ivna_record_x": {
      "id": "c7_ivna_record_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“好，日期和理由都写进附件。”伊芙娜夹好格式表，“他们要改，连附件一起改。每一处我都看。”\n她转向诺瓦：“你记。写完念给我听，我签。”",
      "next": "c7_med_note"
    },
    "c7_med_note": {
      "id": "c7_med_note",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_refused_trade_once",
          "value": true
        }
      ],
      "text": "薇拉站在门边，等伊芙娜扣好夹子，才抬头。\n“基廷提的那份干净档案，是我的。”她看着你，“谈到那条，叫我进去。用什么名字，我自己签。”\n手指离开门框，后一句放得更清楚：“不要替我决定。”",
      "next": "c7_med_after"
    },
    "c7_med_after": {
      "id": "c7_med_after",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“听见了。让她自己签。”伊芙娜冲薇拉点头，“随身那份记录别丢。往后有新的复查结果，直接送我这儿，一并补进附件。”\n港区时钟指到十三点四十。走廊尽头有人喊军官上舰桥。",
      "next": "c7_51"
    },
    "c7_51": {
      "id": "c7_51",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_dock_clamped",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥主屏把三号坞架剖开：锁扣咬死船腹，燃料管线上挂着“待批”，备件申请栏空得刺眼。\n战术台摊着会议记录、港区到货表和手写值班表，纸角被风扇吹得直掀。伊芙娜立在台侧，铎兰还卷着袖口，诺瓦把观测终端架上扶手，薇拉站定在主屏前。港区时钟跳到十三点四十五。",
      "next": "c7_52",
      "presentationScene": "bridge"
    },
    "c7_52": {
      "id": "c7_52",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“报准备。主泵在线，二号泵四成，不并网。”伊芙娜压平左肩袖标，指尖沿坞架剖面往下走，“手动释放口在下沿，班车二十分钟一趟。燃料阀在港务值班室，远程控制。”\n她敲了敲四号泊位：“两条拖船十七点交班，第三条蹲在坞架外。离港准备走第二套程序：机库加压，两台机二级战备。先就位。”",
      "next": "c7_53"
    },
    "c7_53": {
      "id": "c7_53",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "onEnter": [
        {
          "type": "flag",
          "key": "order_read_to_crew_verbatim",
          "value": true
        }
      ],
      "text": "夹子放上战术台，薇拉翻出那份附件。\n“第七号原型处置令。‘桥接复位权限’，执行条件：‘样本失控转移’。”她指尖压着那行字滑过去，“作战会议室我念过。有人没听见。请你们也看。”\n夹子摊在桌子正中，没人合上。",
      "next": "c7_54"
    },
    "c7_54": {
      "id": "c7_54",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“二号泵四成，一小时查一次轴承温度，撑死二百小时。密封环一响，立刻停机。”铎兰指节压住到货表，“三号库有两段旧管，口径对得上，我去拖回来配。密封圈用工具箱里自备的两盒。”\n他把表一合：“正式维修等他们。应急这口我先顶上。签不签随你，别把泵晾着。”",
      "next": "c7_55"
    },
    "c7_55": {
      "id": "c7_55",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“签回联合舰籍，我这头也得出账。”诺瓦调出观测记录，橙色袖口扫过屏幕，“观测局会把我从观察员名册上划掉。下一份记录交哪儿，我得先找好抽屉。”\n港口清单拉回主屏：“七座补给港，不签只剩两座。那两座的航线，我们只吃透一段。账都摊在这儿，连我那份一起算。”",
      "next": "c7_56"
    },
    "c7_56": {
      "id": "c7_56",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜双手撑住战术台：“编号是我的，船归你指挥。押船条件，我得在场；谈我去处，得我签字。”\n她扫过全舰值班表，纸边被指尖压出一道弯：“真只够保一样，先保船。我的勤务会做完。往后谁来排我的日程，签字前说清楚。”",
      "next": "c7_57"
    },
    "c7_57": {
      "id": "c7_57",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“夜枭燃料满，冷却满，接口壳空着，探测臂可用。”薇拉报完，眼睛仍钉在坞架剖面上，“班车时刻也核了。港区第二班十八点换岗，前后二十分钟车上没人。”\n时刻表推到一边：“要退答复、要挪人，就掐这段空档。”",
      "next": "c7_57a"
    },
    "c7_57a": {
      "id": "c7_57a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“主航道又直又宽，三道检查站。”诺瓦放大港区外围图，笔尖戳向另一条灰线，“废料通道，垃圾驳专用。慢，窄，尽头还拐死弯。”\n她把渡鸦号轮廓拖上去，四百二十米船身横躺过通道口。“这儿省掉检查，弯里连本带利赔回去。”",
      "next": "c7_57b"
    },
    "c7_57b": {
      "id": "c7_57b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“走主航道。”伊芙娜一笔划掉弯道，红线压过废料通道，“污染规程摆着，请拖船带离。废料通道留给垃圾驳。”\n规程页拍在航道图旁边：“被拦就报编号。我跟他们谈。”",
      "next": "c7_58"
    },
    "c7_58": {
      "id": "c7_58",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "港区回执系统在战术台角落一格一格跳：待答复，截止十五点。三页条款摊在桌面，第二页折角原封未动。\n主屏一角，七号泊位的交通艇亮着系泊灯，船身纹丝不动。距十五点还有一小时十分。",
      "next": "c7_choice_deal"
    },
    "c7_choice_deal": {
      "id": "c7_choice_deal",
      "kind": "choice",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "战术台输入栏亮着，光标一格一格吞着时间。港区频道里，值班员照规程又报了一遍钟点。四个人都在看你。",
      "choices": [
        {
          "id": "c7_deal_sign",
          "label": "签：名字落在三页纸上，工单立刻生效。",
          "next": "c7_deal_sign_x",
          "reaction": "你在三页纸上逐一落名，记录员把舰上小圆章盖得端正。\n两分钟后，回执转绿：坞位预约受理，备件申请受理，二号泵检修排在十九点。系统给出预计十七点后的解锁时刻；工单的实物交付栏，依旧空着。",
          "effects": [
            {
              "type": "flag",
              "key": "deal_accepted",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_holds_lever",
              "value": false
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 2
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": -1
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": -1
            }
          ]
        },
        {
          "id": "c7_deal_public",
          "label": "拒签，明着退：走港务记录口，讨一张退件回执。",
          "next": "c7_deal_public_x",
          "reaction": "三页纸逐页扫描、盖章、退回，港务记录口给出退件编号。明码频道没加密，十一个泊位全听见这次退件。\n战术台上，回执系统从灰色跳成一种没见过的橙色。",
          "effects": [
            {
              "type": "flag",
              "key": "deal_refused_public",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_holds_lever",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -2
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 2
            },
            {
              "type": "trust",
              "who": "doran",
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
          "id": "c7_deal_spire",
          "label": "拒签，把档留给观测局：先让灰塔给这条船挂观测编号。",
          "next": "c7_deal_spire_x",
          "reaction": "诺瓦把本次约定的摘要副本递进灰塔。两分钟内回执弹回，编号挂在渡鸦号登记号下面；港务随即把船改成“观测中”。\n安全处扣押流程卡在第一步：舰籍栏顶着观测局，原受理对象得重新核定。",
          "effects": [
            {
              "type": "flag",
              "key": "deal_refused_spire",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_holds_lever",
              "value": true
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "trust",
              "who": "nova",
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
          "id": "c7_deal_alone",
          "label": "不签，也不递给任何一家：原件退回，船上只留拍照件。",
          "next": "c7_deal_alone_x",
          "reaction": "三页纸扫描存档，原件按退件流程退回。港务回执系统蹦出第三种状态：未答复。值班员在频道里念了两遍，舌头跟这词不熟。\n战术台上那个橙色方块一直闪，值班员把它拨进待处理栏。",
          "effects": [
            {
              "type": "flag",
              "key": "deal_refused_alone",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_holds_lever",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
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
    "c7_deal_sign_x": {
      "id": "c7_deal_sign_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "专线一通，先听见纸页翻动。\n“签字收到了。三号坞位，工单已开，备件走应急科目。”基廷停了一下，“接下来的调取日期和内容，由我通知。”\n又翻过一页：“日期看准。别误了交接。”",
      "next": "c7_59"
    },
    "c7_deal_public_x": {
      "id": "c7_deal_public_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰把退件编号描粗，啪地按在舰桥记录板上：“收好。哪天有人说没退过，拿这张糊他脸上。”\n他重新卷起袖口：“坞位取消，泵归我。三号库那两段旧管，量完就下去装。通讯给我留一条，别全占着。”",
      "next": "c7_59"
    },
    "c7_deal_spire_x": {
      "id": "c7_deal_spire_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“观测编号挂上了。”回执放大，编号贴在我们登记号底下，“想动船，先向观测局解释。”\n她关掉终端，手还按在盖子上：“船位也写进公开栏了。我知道。”\n隔了片刻才接下去：“这笔账我算过。能让我们先出港。”",
      "next": "c7_59"
    },
    "c7_deal_alone_x": {
      "id": "c7_deal_alone_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“原件退回，拍照件留船。”伊芙娜把回执夹进会议记录，“这份条款，谁也没拿到我的签字。”\n她抬头看你，目光压了两秒：“下次再问我的去处，叫我自己答。”",
      "next": "c7_59"
    },
    "c7_59": {
      "id": "c7_59",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_dock_clamped",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "回执颜色一变，坞架灯跟着换了一组。负责十九点那班的班长来核工单，港务值班员隔着舷窗回了几句，开工栏还停在“预约”。\n三号坞架锁扣仍咬得死死的。离十五点还剩四十分钟，战术台上四张纸一张不少：会议记录、到货表、值班表，加上那张退件或受理回执。",
      "next": "c7_60",
      "presentationScene": "bridge"
    },
    "c7_60": {
      "id": "c7_60",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“拖船位置齐了。两条在四号泊位，十七点交班；第三条守在坞架外。”诺瓦逐个标上主屏，“液压夹听港务中央系统。想手动开，得有人下到夹子边。班车二十分钟一趟。”\n她点住燃料管线：“这个阀远程控制。值班员动一下，加注就断。出港前得盯死。”",
      "next": "c7_61"
    },
    "c7_61": {
      "id": "c7_61",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“第二套程序。”伊芙娜照着值班表点名，“主泵接应急线，二号泵不并网。机库加压，两台机二级战备。港区来问，报自检。”\n她目光落到你身上：“去看钥匙。定了回来报我。”",
      "next": "c7_62"
    },
    "c7_62": {
      "id": "c7_62",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你从舰桥下来。港区广播正报当天第二次风况，升降梯擦着机库上沿往下沉。\n三号坞架把船体箍得死紧，坞壁上的液压夹一排排亮着指示灯。机库闸门开了半扇，维护灯已经切到工作档，白得晃眼。",
      "next": "c7_63"
    },
    "c7_63": {
      "id": "c7_63",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰把两段旧管拖到泵舱口，卡尺卡在内径上，嘴里念着尺寸。夜枭右腿外壳开着第二道检查口，接插件断了电，插座贴着封条。\n钥匙盒锁在机库钥匙柜里，柜门贴着登记条：谁开、何时开、为什么开。三栏空着，等一只手来填。",
      "next": "c7_64"
    },
    "c7_64": {
      "id": "c7_64",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“内径差半毫米，磨掉能接。”手套夹到腋下，卡尺搁回台面，“钥匙盒是我们封的，呼号也在。交出去，我拆封条；留下，我挪进泵舱暗格。要拆芯片，切割台就在旁边。”\n他斜了眼那把锯：“最后一种做完，这套桥写不进航点。再想用，得重做授权芯片。这账你得算明白。”",
      "next": "c7_65"
    },
    "c7_65": {
      "id": "c7_65",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉把托盘摆上工具台：钥匙壳、接插件、指甲盖大的电路板，一件件排齐。\n“授权芯片。桥要把数据写进锚点，先过它。”她指住那块板，“取掉以后，航道能读，锚点现值能读。写入断开。”\n退开半步，手垂回身侧，等你开口。",
      "next": "c7_66"
    },
    "c7_66": {
      "id": "c7_66",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "deal_accepted"
          ],
          "text": "签过字的条款摊在工具台，第三条折着角：写入钥匙的保管权一并移交，不得复制，不得转运。港区回执系统已把它列进交接清单，签字栏空着。\n旁边是钥匙盒、零件托盘，还有那把切薄板的锯。"
        }
      ],
      "text": "条款没生效，钥匙按船上的老规矩办：谁封的谁开，登记条写进同一本册子。\n工具台上摊着三样东西：钥匙盒、零件托盘，还有那把切薄板的锯。机库外，坞壁上的液压夹一排排亮着灯，把船体钉在架上。",
      "next": "c7_choice_wreck"
    },
    "c7_choice_wreck": {
      "id": "c7_choice_wreck",
      "kind": "choice",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "登记条摊在钥匙柜门上，三栏全空。铎兰站在泵舱口，卡尺还捏在手里；薇拉守着托盘。谁也没先伸手。",
      "choices": [
        {
          "id": "c7_key_return",
          "label": "交还：按清单把钥匙移交，封条换成港区的。",
          "next": "c7_key_return_x",
          "reaction": "钥匙盒从舱壁取下。登记条落下两行：移交人、接收人，呼号签全。港区的人啪地贴上封条，一联回执钉回机库舱壁。\n回执系统给这项打了个绿色勾。",
          "effects": [
            {
              "type": "flag",
              "key": "key_returned",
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
          "id": "c7_key_keep",
          "label": "带走：钥匙留船，保管链不动，只把封条重贴一遍。",
          "next": "c7_key_keep_r",
          "reaction": "托盘收走，钥匙盒重新贴封。封条压平，指腹抹过两遍，保管人呼号还留在原位。\n登记条备注栏添一行：按船内保管链继续执行。",
          "effects": [
            {
              "type": "flag",
              "key": "key_kept",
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
          "id": "c7_key_destroy",
          "label": "拆毁现有授权芯片，切断这套桥的航点写入通道。",
          "next": "c7_key_destroy_x",
          "reaction": "芯片挑出来，压上切割台。薄锯走过，电路板裂成三块，碎屑扫进回收盒，编号落进回收记录。\n钥匙壳和接插件重新封存：读取保留，现有写入通道断开。",
          "effects": [
            {
              "type": "flag",
              "key": "key_destroyed",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -2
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
    "c7_key_return_x": {
      "id": "c7_key_return_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“收到了。钥匙进港区封存库，登记在安全处移交册。”专线那头翻过一页，基廷报出库房编号，把尾数又念一遍。\n“回执保管好。以后查去向，认这个号。”\n通话切断。机库舱壁上，新回执已经钉牢。",
      "next": "c7_key_note"
    },
    "c7_key_keep_r": {
      "id": "c7_key_keep_r",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "nextIf": [
        {
          "requires": [
            "deal_accepted"
          ],
          "next": "c7_key_breach_x"
        }
      ],
      "text": "钥匙盒回到舱壁原位，登记条压回柜门内侧。机库另一头，第一段旧管挂上吊钩，铁链绷得笔直。\n铎兰把卡尺别在腰后，弯腰掀开泵室盖板，铁腥味顺着板缝顶上来。",
      "next": "c7_key_note"
    },
    "c7_key_breach_x": {
      "id": "c7_key_breach_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "onEnter": [
        {
          "type": "flag",
          "key": "key_kept_against_clause",
          "value": true
        }
      ],
      "text": "“钥匙清单还空着。”纸页翻到第三条，基廷说，“条款要移交原件保管权，我这儿只收到副本。这项记未完成。”\n他报出港区封存库编号：“清单留我这儿。补交时间等通知。”\n那头落笔，专线掐断。",
      "next": "c7_key_note"
    },
    "c7_key_destroy_x": {
      "id": "c7_key_destroy_x",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“供电正常，读取正常，写入断开。”薇拉把钥匙壳放回托盘，“再想写锚点，得重做授权芯片。港区没这种工装，只能回原来的地方找。”\n托盘推进封存柜，锁舌咬合，柜钥匙交到记录员手里。登记条写明芯片已毁，三块碎片按回收编号归档。",
      "next": "c7_key_note",
      "sceneIf": [
        {
          "scene": "shot_c7_key_cut",
          "requires": [
            "key_destroyed"
          ],
          "forbids": [
            "key_returned",
            "key_kept"
          ]
        }
      ],
      "presentationScene": "hangar"
    },
    "c7_key_note": {
      "id": "c7_key_note",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "机库挂钟走到十六点二十。泵室盖板卸在旁边，坏管切掉一截，三号库拖回的旧管正拿卡箍试装。夜枭腿上的封条换了新的，编号首尾相接。\n坞壁外，吊车换过一班人，货箱砸地的闷响隔着船壳传进来。",
      "next": "c7_67"
    },
    "c7_67": {
      "id": "c7_67",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "卡箍压到位，铎兰才从泵室爬出来，满手黑油往抹布上蹭。纸包里掏出三张饼，凉得发硬，他拿刀背一磕，掰成三份。\n“咬得动就吃。”一份搁上工具台，顺手把扳手挪开半寸，“以前跑外环，赶上口热的，那叫过节。”",
      "next": "c7_68"
    },
    "c7_68": {
      "id": "c7_68",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“先把饼离扳手远点。”诺瓦从梯子上探下半截身子，两条辫子垂下来，“上回搁图纸上，粘了三天，字揭掉半个。”\n她丢下一只小铁盒，两包糖在里面哐啷乱撞：“小卖部买的，找零一分没少。先到先挑。”",
      "next": "c7_69"
    },
    "c7_69": {
      "id": "c7_69",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉搁下记录板，蹲到糖盒边，指腹捏过两处封口。\n“这包压过，那包是平的。里面一样吗？”\n“一样。”\n她拿起有压痕的那包：“我要这个。箱角压的，印子正好对得上。”",
      "next": "c7_70"
    },
    "c7_70": {
      "id": "c7_70",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“港区会重压封口。退货那批，能压得比新货还平。”诺瓦撕开剩下那包，倒出两颗糖，“想分，看箱子胶带。跑过一趟的，边上起毛。”\n一颗塞进铎兰手里：“下次带你认。半包糖学费，先欠着。”",
      "next": "c7_70b"
    },
    "c7_70b": {
      "id": "c7_70b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“听一个。”诺瓦把终端凑近，放了两秒就掐掉，“拖船，还是货驳？”\n问完就去拿糖，钱的事半个字不提。坞架上吊车正好落了一趟货，闷响隔着船壳滚进来。",
      "next": "c7_70c"
    },
    "c7_70c": {
      "id": "c7_70c",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“拖船。”薇拉话出口就摇头，“等等，货驳。两次低频，声钝，带着载重。”\n糖纸被她折成小方块，边角压得笔直：“声纹课我学过，合格线六成。刚才那一下，也就六成把握。”\n她抬眼看向诺瓦，等答案。",
      "next": "c7_70d"
    },
    "c7_70d": {
      "id": "c7_70d",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“六成就先答，又不扣你薪水。”铎兰扣上泵室盖板，扳手挂回墙上，“我听轴承响，十四年才敢报八成。糖倒从来没少吃。”\n他拍掉手心灰，朝回收桶抬抬下巴：“纸放这儿。今晚顺手收干净，明早还得验封条。”",
      "next": "c7_70e"
    },
    "c7_70e": {
      "id": "c7_70e",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "糖纸落进回收桶，机库静下来。外头吊车又挪了一趟，落地声比刚才轻；泵室里，换上的旧管热胀，响动隔得越来越长。\n薇拉夹着记录板站在夜枭支撑架旁，耳尖跟着泵室里的动静，数了一会儿。",
      "next": "c7_71"
    },
    "c7_71": {
      "id": "c7_71",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“行了，再教下去，港区该把你们留下验货。”铎兰含着糖，拍拍泵室盖板，“听，旧管压住了，声顺了。夜里再听，比昨天低半档。”\n他接着收工具，挂钩一件件碰响，铁皮味里混着一点甜。",
      "next": "c7_72"
    },
    "c7_72": {
      "id": "c7_72",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "十六点五十，港区广播开始念夜班岗位编号，一串数字在机库里嗡嗡打转。活收了大半，只剩泵室那段旧管还轻轻热胀。\n薇拉站在夜枭支撑架旁，笔尾抵着下唇，记录板一直没合。",
      "next": "c7_73"
    },
    "c7_73": {
      "id": "c7_73",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "十七点整，港区回执系统弹出一行红字：渡鸦号，你舰冷却回路样本检出污染。按港务污染处置规程，须由拖船带至外环待命环，人员不得离舰，坞架液压夹自动释放。\n下一行挂着规程编号，末尾是签发的值班员工号。",
      "next": "c7_74"
    },
    "c7_74": {
      "id": "c7_74",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“批下来了。”诺瓦从梯子上跳下来，半包糖还攥在手里，“二号泵回油口有铁屑，取样口就在旁边。上周实测读数填进污染申报，样本是我们自己的。”\n她点开手册：“第六条。污染一报，港务四十分钟内必须移船。超时算他们责任。”规程页停在屏上，“核过三遍，就等回执。”",
      "next": "c7_75"
    },
    "c7_75": {
      "id": "c7_75",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "港务广播：渡鸦号，污染处置规程第六条生效。坞架液压夹四分钟内释放，拖船带往七号待命环。\n港务广播：人员不得离舰，主机关闭，姿控移交拖船。主机关闭指令已下达。\n港务广播：待命环内禁止一切作业。",
      "next": "c7_76"
    },
    "c7_76": {
      "id": "c7_76",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“主机切热备，保持在线。”伊芙娜按住台沿，指节发白，“机库准备出库，二号泵不并网，主泵留四成。先跟拖船走。”\n指尖戳向待命环边线：“不先开火。第一发出去，责任砸我们头上。越过这条线，才出港务管辖。”",
      "next": "c7_77"
    },
    "c7_77": {
      "id": "c7_77",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“二号机出库。坞架内侧，离船四十米。”频道里灌着液压泵的轰鸣，薇拉的声音压得又平又快，“探测臂三通道正常，左臂空置，燃料满载。无外挂载荷。”\n半秒：“我在你右后方。边线看得见。”",
      "next": "c7_78"
    },
    "c7_78": {
      "id": "c7_78",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "机库减压，白雾从侧门两边喷涌而出。灰鸢先出，夜枭跟后半拍。两台机贴着船腹滑过三处侧面开口，坞壁维护灯一盏盏往后退成虚线。\n拖船两条索已经吃上船头。主机没关，船被钢索拽着往待命环走，快慢全捏在拖船手里。",
      "next": "c7_79"
    },
    "c7_79": {
      "id": "c7_79",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“闸门闭了，机库二次加压完成。”泵室风声里夹着铎兰的嗓子，“卡箍压住，盖板扣好，六十七度，撑得住。封存柜锁了，钥匙在我身上。”\n他回头吼一嗓子让人站稳，又切回频道：“两名作业员都在内侧安全区。下面归我。”",
      "next": "c7_80"
    },
    "c7_80": {
      "id": "c7_80",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_awaiting_ring",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "待命环悬在港区外，一圈空泊位，几根标杆挑着孤灯。环里没结构，只有黑。\n两条回收艇从内侧抬起头，一左一右，艇艏齐刷刷咬着拖船方向。探照灯全黑着，频道里只丢来一组呼号。",
      "next": "c7_81",
      "presentationScene": "battle"
    },
    "c7_81": {
      "id": "c7_81",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_awaiting_ring",
      "expression": "serious",
      "tone": "combat",
      "speaker": "keating",
      "variants": [
        {
          "requires": [
            "deal_accepted"
          ],
          "text": "“渡鸦号，签过的第三条仍然有效。”基廷说，“先核钥匙清单，再交 XR-03 的调取回执。两项核清，回收艇让路。”\n“没办完的，我这儿继续记未完成。”"
        },
        {
          "requires": [
            "deal_refused_public"
          ],
          "text": "“退件回执我收到了。”基廷在明码里把编号念完，才接下去，“退件是你们的权利，回收任务照常。两条艇就在船头。”\n他按了一下通讯键：“我这儿暂记未答复。听众多，也还是这份回执。”"
        },
        {
          "requires": [
            "deal_refused_spire"
          ],
          "text": "“观测局的编号，我看到了。”频道里滋滋响了几秒，基廷等杂音退下去，“那就重新走受理流程。”\n“复核完成前，两条回收艇守住待命环。不能放你们离开。”"
        },
        {
          "requires": [
            "deal_refused_alone"
          ],
          "text": "“未答复状态，我最多留四十八小时。”基廷说，“到时登记脱管，处置令转追回。”\n他停了停：“现在配合，手续还能留在这张表上。”"
        }
      ],
      "text": "“渡鸦号，两条回收艇，四名执行员。”基廷的声音切进频道，语速一点没变，“配合，按移交流程走；冲出去，我按拦截登记。”\n他留出半秒：“出了环，你们照样得找港补给。”",
      "next": "c7_82",
      "presentationScene": "battle"
    },
    "c7_82": {
      "id": "c7_82",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“回收艇，这里渡鸦号。”伊芙娜把外部频道留着，“我们照港务规程执行污染处置，拖船带离，人员留舰。要登船，先出示港务扣押令。核实前，保持距离。”\n外线一断，她转向操舵位：“主泵六成，取待命环外侧切线。出环转第二段。等口令。”",
      "next": "c7_83"
    },
    "c7_83": {
      "id": "c7_83",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "左艇先动，斜插到船头正前，甩出一条磁力索。右艇贴着船尾钻过来，索头砸上第三圈装甲，弹了两下，咬住。\n拖船看见那根索，先松自己一根线，把索往回收。",
      "next": "c7_84"
    },
    "c7_84": {
      "id": "c7_84",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“右后索，第三圈装甲。吸点在推进器上游。”薇拉报出位置时，夜枭已经贴了上去，“我用左手，探测臂照住它。”\n左手压死索头，五指扣进索身，往外硬掰。探测臂稳稳测距，灯束钉住吸点。索头松出半圈，崩开。",
      "next": "c7_85"
    },
    "c7_85": {
      "id": "c7_85",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_graykite_blocks_hook",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "左索收不回去，回收艇索性贴近，艇艏抓钩直扑船头三号开口。灰鸢横插进去，左肩那块颜色不一样的替换板迎上去，把撞击全揽在自己身上。\n抓钩刮过肩板，装甲凹下去一块。整机被撞偏半个身位，背包三段推进立刻点火，把姿态硬掰回来。",
      "next": "c7_86",
      "presentationScene": "battle"
    },
    "c7_86": {
      "id": "c7_86",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“左肩凹了两指！卡箍没断，挂钩还在。”铎兰眼睛没离开读数，“泵室七十度，舱里稳着。下次拿机械手推它艇艏，索一松就撤。”\n他把那块肩板圈进检修图：“这点坑回港我敲，手工锤就够。别急着给我添换件单。”",
      "next": "c7_86a"
    },
    "c7_86a": {
      "id": "c7_86a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第二钩从左舷扫来，咬在二号开口上缘。主泵六成，船身开始偏转，索身绷得嗡嗡响，受力全压上装甲环。\n机库里两只周转箱滑到墙边，撞得铁皮乱响。固定索一节节抽紧，缆绳上的指示块一格一格往后跳。",
      "next": "c7_86b"
    },
    "c7_86b": {
      "id": "c7_86b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“灰鸢，照铎兰说的，从内侧顶住艇艏。离舷侧推进器远些。”伊芙娜盯着环线，“二号机继续测距，守外圈。”\n“十秒。顶过这一下，我们就出环。”",
      "next": "c7_87"
    },
    "c7_87": {
      "id": "c7_87",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“回收艇，报扣押令编号。落款是港务，还是安全处？”诺瓦切进公用频段，把问话晾在明码里。\n“港务的令只管本港环内。安全处的令不走港务回执，指挥不了港务回收艇。”她把规程原文念到末尾，“越界无效。你们艇艏已经到线边了。”",
      "next": "c7_88"
    },
    "c7_88": {
      "id": "c7_88",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "keating",
      "variants": [
        {
          "requires": [
            "deal_refused_public"
          ],
          "text": "“我的令不经港务回执，港务的艇同样不能越界。”基廷说，“那几条，你们翻得很准。”\n“回收艇留在环内。渡鸦号，舰籍、补给、下次靠港，都放到下一份文件上接着办。”"
        },
        {
          "requires": [
            "deal_refused_spire"
          ],
          "text": "“按观测中登记，等总部序列科复文。”基廷把这句话念给执行员听，“期限还没给。”\n他切回渡鸦号频道：“这一轮到待命环为止。眼下没有越界追击的名目。艇撤回去。”"
        },
        {
          "requires": [
            "deal_refused_alone"
          ],
          "text": "“四十八小时，从未答复回执起算。”基廷停了一拍，“你们把后面的手续都留给我了。”\n两条回收艇报过呼号，收起前压，改为保持距离。"
        },
        {
          "requires": [
            "deal_accepted"
          ],
          "text": "“你们的签字还在第二页。”纸页一翻，基廷说，“第三条保管权移交留着开放期限。钥匙怎么处置，我按交接记录往下办。条款不会跟着离港作废。”\n“回收艇撤回界内，让他们走。”"
        }
      ],
      "text": "“两条艇，收在界内。”基廷下令，“外侧已经换了辖区，继续追要重新申请。原地待命。”\n两条回收艇依次应声，掉头缩回待命环内侧标杆旁。",
      "next": "c7_89"
    },
    "c7_89": {
      "id": "c7_89",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "shot_c7_release_boundary",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "拖船在待命环边缘解索，掉头回港。渡鸦号把主机推到六成，船体顺着环外切线滑出去，两条回收艇的轮廓很快沉到船尾灯后面。\n夜枭收进灰鸢右后方，两台机在回舰航线上并住，相距一百二十米，同速。扫描屏上没有新目标。",
      "next": "c7_90",
      "presentationScene": "battle"
    },
    "c7_90": {
      "id": "c7_90",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“按站位报损。”伊芙娜把手从战术台上移开，翻出值班板空白的一页。",
      "next": "c7_90a"
    },
    "c7_90a": {
      "id": "c7_90a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "报损一条条汇上值班板，一行一条，不称呼，不署名：动力——主泵六成，二号泵离线，温度回落；结构——左肩板凹损一处，无贯穿；人员——全员在舰，无伤。\n伊芙娜听完最后一条，才写下离港时间，字很小：“回收两台机，机库加压。”",
      "next": "c7_91"
    },
    "c7_91": {
      "id": "c7_91",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十分钟后，沧澜的弧线从主屏下缘托起来，港区缩成弧线上巴掌大的一片亮光。通讯频道静了，只剩航道播报的例行数字。\n渡鸦号甩开港区控制圈，滑进一条缓慢转动的轨道。",
      "next": "c7_92"
    },
    "c7_92": {
      "id": "c7_92",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主屏切回航道图，港区缩成一粒光点。霜环方向仍是一截熟悉的空白，没亮。\n会议记录、到货表、值班表、港区回执，四份纸叠在战术台。伊芙娜把最上面那份翻到末页，留出一行空位，给航行日志收尾。",
      "next": "c7_92a"
    },
    "c7_92a": {
      "id": "c7_92a",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三天补给：水、滤网、干粮，照这张核。”铎兰翻过清单，“密封圈缺港区答应那盒，没领出来。自备两盒先拿去修泵了。”\n他在册子里补一行：“三号库旧管两段，记清。哪边欠的、哪边用掉的，回头一笔笔对，别搅成一锅粥。”",
      "next": "c7_93"
    },
    "c7_93": {
      "id": "c7_93",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "variants": [
        {
          "requires": [
            "meal_fix"
          ],
          "text": "“肩板明早敲。”铎兰画出那块凹坑，“厨房定时器今天倒走准了，那玩意儿才磨人。这块板，三锤子的事。”\n“二号泵四成，两小时查一次温度。三号库旧管两段，配咱们自备的两盒圈。旧管熬过这轮热胀，卡箍再紧。”"
        }
      ],
      "text": "“肩板明天敲。”铎兰在检修单上画出那个坑，“二号泵四成，两小时查一次温度。旧管卡箍再过一轮热胀，我复紧。”\n工具箱第一格的册子摊开，三号库旧管两段、自备密封圈两盒，分栏落笔。欠三号库那笔，他自己去对。",
      "next": "c7_94"
    },
    "c7_94": {
      "id": "c7_94",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "variants": [
        {
          "requires": [
            "meal_game"
          ],
          "text": "“日志附件三行：离港时间、港区状态、艇的呼号。”诺瓦转过终端，“泊位表也留着，压在我观测记录下面。”\n她点了点那几个空格：“三个都猜对了。这个别写进证据，算我赢的。”"
        },
        {
          "requires": [
            "archive_shared_spire"
          ],
          "text": "“条款三页原文都在公开摘要里。”诺瓦念过索引号，“署的是我的观测编号，没挂舰名。”\n索引单独存好：“这个入口能申请撤下，也能停止新增分享。别人已经拿走的副本收不回，这点你得记住。”"
        }
      ],
      "text": "“离港时间、港区状态、回收艇呼号，日志附件三行，齐了。”诺瓦合上终端，“观测记录我另存，放自己卡里。”\n数据卡按回颈边，她拍了拍：“署我的名。那份我留着。”",
      "next": "c7_95"
    },
    "c7_95": {
      "id": "c7_95",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "variants": [
        {
          "requires": [
            "key_destroyed"
          ],
          "text": "回收记录“啪”地压上战术台，编号朝上：“芯片碎块三件，连号。重做授权芯片得找原来那种工装。在那之前，桥只能读。”\n她指尖点住回收日期：“这条写进航行日志。谁拆的，什么时候拆的，都留着。”"
        },
        {
          "requires": [
            "meal_vera"
          ],
          "text": "“夜枭状态，第三页。”薇拉翻开记录板，“右腿原壳封条换新，接插件断电；左臂空置，探测臂三通道正常。”\n等你看过，她补了一句：“糖水梨空罐洗好了，收在柜子里。以后能装小零件，尺寸量过。”"
        }
      ],
      "text": "“夜枭状态：封条换新，接插件断电；左臂空置，探测臂三通道正常。”薇拉把记录板放上战术台，人没走。\n“航行日志写完，我想先看。”她看着你，“核过我报的那几项，再交记录员。”",
      "next": "c7_96"
    },
    "c7_96": {
      "id": "c7_96",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "ivna_holds_lever"
          ],
          "text": "“我的编号，仍由我自己确认。”伊芙娜合上会议记录，“调取令来了，我本人答。写进日志，署我的编号。”\n她看你一眼：“这句话别替我改。”"
        },
        {
          "requires": [
            "deal_accepted"
          ],
          "text": "伊芙娜把回执抚平：“编号已经入调取册。值勤照常，靠港按他们的周期做状态确认。”\n“日志记清：答复人是你，条款三页，附件一份。”她拉正袖口，抬头，“我的意见，当面跟你说。”"
        }
      ],
      "text": "“最后一行你写。”伊芙娜搁下笔，“离港时间，港区状态，手里还剩什么。按实记。”\n她合起值班表：“写完念一遍。我们四个都听着。”",
      "next": "c7_98"
    },
    "c7_97": {
      "id": "c7_97",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舷外静了。沧澜的弧线占去半个视野，蓝色从边缘的亮处一路沉进暗面；云带很薄，底下的岩石大陆露出硬边。一颗苍白的小卫星从画面右上慢慢挪进来。\n远处，几枚锚点浮标的冷光排成一列。船体没有新爆闪，只剩三台推进器尾部三簇固定的光。",
      "next": "c7_99"
    },
    "c7_98": {
      "id": "c7_98",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "onEnter": [
        {
          "type": "flag",
          "key": "met_vester",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "know_vester_method"
          ],
          "text": "“从三号坞架出去那段，我全程看到了。”维斯特说，“港务按自己的规程放船，回收艇停在边界。两处都清楚，我留了回放。”\n“航道数据还缺霜环那一段。最近亮度有变化，观测台正在算下一次熄暗的时刻。”"
        }
      ],
      "text": "“渡鸦号，阿德里安·维斯特。”信号干而清楚，“港口那一页收到了，归档处理，不计入观测样本。”\n“霜环的校准间隔正在缩短。观测台在等下一次熄暗。”\n停了几秒：“你们也留意时间。”",
      "next": "c7_98b"
    },
    "c7_98b": {
      "id": "c7_98b",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“间隔确实在缩。”三组数字并排放大，“再上次二十六天，上次十九天。照这个走，下一次三到五天。”\n她另开一层信号图：“霜环方向多了六条没报船名的。三条走联合航线，两条走外环旧路。剩那条一直蹲着，动都没动。”",
      "next": "c7_98c"
    },
    "c7_98c": {
      "id": "c7_98c",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“按三天准备。”伊芙娜在值班板上把日期圈死，“三天补给，二号泵四成。两台机整备提前一天完。”\n她盯住那六条信号：“继续监视，保持距离。没动的那条也记进值班表，一有变化就报。”",
      "next": "c7_97"
    },
    "c7_99": {
      "id": "c7_99",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "航行日志最后一行，在安静里落笔：离港时间、港区状态、留在船上的东西——钥匙柜里的登记条、走廊告示栏下那张卡、记录柜第三个抽屉里的复查件，还有工具箱第一格的册子。\n记录员念了一遍。念到“钥匙”，声音停住，等保管人点了头，才往下念。",
      "next": "c7_100"
    },
    "c7_100": {
      "id": "c7_100",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "kill_order_deferred_to_finale",
          "value": true
        }
      ],
      "nextIf": [
        {
          "requires": [
            "deal_accepted"
          ],
          "next": "c7_land_concord"
        },
        {
          "requires": [
            "deal_refused_public"
          ],
          "next": "c7_land_scarlet"
        },
        {
          "requires": [
            "deal_refused_spire"
          ],
          "next": "c7_land_spire"
        },
        {
          "requires": [
            "deal_refused_alone"
          ],
          "next": "c7_land_neutral"
        }
      ],
      "text": "航向定死。渡鸦号把船头掰向霜环，港区的灯火在船尾一点点缩小，最后融进沧澜弧线的亮边里。",
      "next": "c7_land_neutral"
    },
    "c7_land_concord": {
      "id": "c7_land_concord",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "keating_resolved",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "key_returned"
          ],
          "text": "钥匙移交回执打了勾，港区封存库编号钉在机库舱壁。坞位和备件另挂在预约栏，十九点检修没轮到，船已出港。\n二号泵靠旧管应急接回，仍按四成限用。回执上的几行字，往后都能拿出来对。"
        },
        {
          "requires": [
            "key_destroyed"
          ],
          "text": "港区交接单第三栏附着芯片回收记录：碎块三件，编号齐全。销毁留了痕，条款里的义务也还挂着。\n十九点检修预约没兑现，新备件没装船。二号泵靠旧管应急，渡鸦号带着一套只能读的桥离港。"
        }
      ],
      "text": "受理回执夹进会议记录：坞位和备件有了预约，实物交付栏空着。十九点检修班还没开工，渡鸦号已经离港。\n二号泵靠旧管应急接回，仍按四成限用。安全处调取册里的编号、那份有效条款，跟着船一起上路。",
      "next": "out_ch7_concord"
    },
    "c7_land_scarlet": {
      "id": "c7_land_scarlet",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "onEnter": [
        {
          "type": "flag",
          "key": "keating_resolved",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "dock_thirdparty"
          ],
          "text": "“验船师签过的清单，复印件随外环货单走了。”铎兰折好三号库收条，“收货方填矿站仓库，两边各留一单。往后谁改一笔，两边都得对上。”\n“旧管撑得住。返程我盯温度。”"
        }
      ],
      "text": "“退件回执贴好了。三号库这两段旧管，外环先垫，件记赤垣名下。”铎兰在册子上划清一栏，“密封圈是我们自备两盒，别把这个也记到人家头上。”\n他关掉半边工具台灯：“联合舰籍挂起，好在外环还认船名。泵我盯，航道你盯。”",
      "next": "out_ch7_scarlet"
    },
    "c7_land_spire": {
      "id": "c7_land_spire",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "onEnter": [
        {
          "type": "flag",
          "key": "keating_resolved",
          "value": true
        }
      ],
      "variants": [
        {
          "requires": [
            "archive_shared_spire"
          ],
          "text": "“条款原文在公开摘要里，船的登记号下面也挂了观测编号。”诺瓦扣好终端包，“以后我的观测先署自己编号，再进船档。流程改回去，得补理由。”\n她掀开值班板：“霜环校准间隔，明天起逐日对。”"
        }
      ],
      "text": "“观测编号抄到值班板上了。”诺瓦收起回执，“有人要动船，先找观测局。我们开到哪儿，他们也看得见。”\n她盯着屏上跟着船位挪动的那串编号，过了一会儿才移开眼：“先把这段路走完吧。”",
      "next": "out_ch7_spire"
    },
    "c7_land_neutral": {
      "id": "c7_land_neutral",
      "kind": "dialogue",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "key_destroyed"
          ],
          "text": "“条款退回，写入芯片毁了，我的编号没转进新册。”伊芙娜扣上值班板，“船得自己留，修船的东西也得自己凑。”\n“二号泵四成，两小时查一次。日志写离港时间，坐标先空着。”"
        },
        {
          "requires": [
            "key_kept"
          ],
          "text": "“条款退回，钥匙还在船上，我的编号没转进新册。”伊芙娜检查钥匙柜封条，“三家都会再来问。条件先递给我，别替我应。”\n指尖在值班板上点了一下：“二号泵四成，两小时查一次。”"
        }
      ],
      "text": "“条款退回了，我的编号没转进新册。”伊芙娜核过值班板上的名字，“再来谈我的去处，由我答。”\n“二号泵四成，两小时查一次。日志记离港时间，坐标先留空。”",
      "next": "out_ch7_neutral"
    },
    "out_ch7_concord": {
      "id": "out_ch7_concord",
      "kind": "chapterOutcome",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch7_concord",
      "continuesTo": "ch08",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch7_concord",
          "value": true
        },
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ],
      "text": "渡鸦号带着已生效的条款离开联合港。坞位、备件申请获准，十九点检修却没开工；船上照旧拿旧管应急，港区新件未兑现。XR-03 的编号进了安全处调取册，钥匙的实际处置也留了底。\n伊芙娜照常值勤，下次靠港起，须按指定周期确认状态。预约和配额留在港区账上，何时兑现，没有新答复。\n前面是霜环航道。那份归档文件，会比你们先到下一处检查台。"
    },
    "out_ch7_scarlet": {
      "id": "out_ch7_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch7_scarlet",
      "continuesTo": "ch08",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch7_scarlet",
          "value": true
        }
      ],
      "text": "渡鸦号把条款明着退回。港区档案留着回执，明码频道报过编号，外环也压着一份可调阅的副本。\n应急修泵的两段旧管出自三号库，外环先垫，件记赤垣名下；密封圈用掉船上自备两盒。港区答应补的那盒没领到，十九点正式检修也没开工。铎兰把这些分栏记进工具箱里的册子。\n联合舰籍被挂起，渡鸦号仍顶着原名驶向霜环。一出管制范围，熟人的外环频道又一条条响了。"
    },
    "out_ch7_spire": {
      "id": "out_ch7_spire",
      "kind": "chapterOutcome",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch7_spire",
      "continuesTo": "ch08",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch7_spire",
          "value": true
        }
      ],
      "text": "条款没签，本次约定的摘要副本提交给灰塔。港务把渡鸦号记成“观测中”，安全处扣押卡在受理环节，调取令仍未撤销。\n观测编号挂在船的登记号下面。船走到哪儿，位置就记到哪儿。维斯特在离港后接入频道，提起正在变暗的霜环航道。\n值班板换上新航向，那串观测编号仍跟着船位移动。",
      "variants": [
        {
          "requires": [
            "archive_shared_spire"
          ],
          "text": "条款没签。先前公开的三页原文还在摘要索引里，本次约定的摘要副本也照交；流出去的副本不会随离港收回。\n港务把船记成“观测中”，扣押流程停在受理环节，调取令仍然有效。观测编号挂在渡鸦号登记号下面，跟着船位走。\n维斯特的频道又提起正在变暗的霜环。你望向主屏，新航向旁仍亮着那串编号。"
        }
      ]
    },
    "out_ch7_neutral": {
      "id": "out_ch7_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch07",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch7_neutral",
      "continuesTo": "ch08",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch7_neutral",
          "value": true
        }
      ],
      "text": "谈判原件退回，渡鸦号没有再向任何一家补交副本。船离港，二号泵靠旧管应急，四成运行，两小时查一次温度；左肩凹坑留到回港再敲。\n伊芙娜的编号仍在原有档案里，安全处文件继续有效，执行暂缓。三方都盯着这条没接新条件的船。\n前面是霜环航道。你把值班表翻过一页，上面的名字没换。",
      "variants": [
        {
          "requires": [
            "archive_shared_spire"
          ],
          "text": "谈判原件退回，渡鸦号没有再新交副本。先前送进公开摘要的三页条款仍挂在外头，流出的副本收不回。\n二号泵靠旧管应急，四成运行，两小时查一次温度，左肩凹坑留到回港再敲。伊芙娜的编号仍在原有档案里，安全处文件继续有效，执行暂缓。\n船向霜环去。公开索引留在诺瓦卡里，值班表上仍是熟悉的名字。"
        }
      ]
    },
    "c7_34_v8_keating": {
      "id": "c7_34_v8_keating",
      "kind": "dialogue",
      "chapter": "ch07",
      "speaker": "keating",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“附件第二页，现在空着。”基廷说，“需要时由我填。”\n伊芙娜的笔尖压在纸上，没挪半分。他把正页又推近一寸：“今天签不签，先答这一页。”",
      "next": "c7_35"
    },
    "c7_35_v8_keating": {
      "id": "c7_35_v8_keating",
      "kind": "dialogue",
      "chapter": "ch07",
      "speaker": "keating",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "“A-19-0706。六天前，上午九点四十，经办人是我。”基廷报得飞快，“入档不用你们签字，启用时才要。”\n诺瓦把时间记在泊位表旁，两个日期并排压在一格。",
      "next": "c7_36"
    },
    "c7_37_v8_keating": {
      "id": "c7_37_v8_keating",
      "kind": "dialogue",
      "chapter": "ch07",
      "speaker": "keating",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "“四小时。应急科目，跳过常规申购。”基廷翻到货表，“不签就按这张排。哪天轮到，你自己找。”\n铎兰把表拖到面前，第一眼先找型号栏。",
      "next": "c7_38"
    },
    "c7_ms_10g_v8_doran": {
      "id": "c7_ms_10g_v8_doran",
      "kind": "dialogue",
      "chapter": "ch07",
      "speaker": "doran",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "“周日下午三点，三号库点播台。电话先打进去的人点。”铎兰把最后一只碗扣进沥水架，碗底磕出一声脆响。",
      "next": "c7_ms_10g_v8_vera"
    },
    "c7_ms_10g_v8_vera": {
      "id": "c7_ms_10g_v8_vera",
      "kind": "dialogue",
      "chapter": "ch07",
      "speaker": "vera",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "薇拉翻开小本子，把台号一笔一画记下：“那我下周也能点。就这段。”\n广播切进来，曲子断在半截。她的笔尖停在纸上，耳朵还朝着喇叭，等后半句。",
      "next": "c7_ms_11"
    }
  }
};

export default CHAPTER;
