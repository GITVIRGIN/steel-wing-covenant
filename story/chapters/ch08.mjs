// 钢翼盟约 — 第八章 · 霜环反攻（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 8,
  "id": "ch08",
  "nodeIdPrefix": "c8_",
  "title": "第八章 · 霜环反攻",
  "badge": "第八章",
  "status": "complete",
  "entry": "c8_01",
  "nextChapter": "ch09",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "本轮用户口径：一条主干路径 ≥14,000 个中文可读字符，目标 14,000–15,000；互相排斥的分支不相加。"
  },
  "contentActual": {
    "mainPathCjk": 14823,
    "corpusCjk": 18316,
    "nodes": 327,
    "choices": 7,
    "options": 23,
    "outcomes": 4,
    "measuredAt": "2026-09-12",
    "method": "drafts/ch08-selfcheck.mjs（临时自检脚本，非交付物）：按引擎语义（requires / nextIf 先命中先用再回落 next / variants / 选项顺序 / effects）从 c8_01 有界遍历；主干路径只统计该路径上真正显示过的文本（命中的变体或基准文本 + 被选项的文案与选项反应），互相排斥的分支不相加。CJK 判定与 catalog.mjs 的 countingMethod 相同（3400-4DBF / 4E00-9FFF / F900-FAFF）。G26 文案修复（c8_292 把\"主角\"改成第二人称\"你\"）之后按引擎口径复算的数字以 FULL_GAME_PLAN.json 与 FULL_GAME_READY.json 的登记为准；本条自检记录按当时的字节原样保留。",
    "routeWitness": {
      "mainPath_allFirstAvailable": 14823,
      "out_ch8_concord": {
        "min": 14783,
        "max": 15177
      },
      "out_ch8_scarlet": {
        "min": 14795,
        "max": 15181
      },
      "out_ch8_spire": {
        "min": 14808,
        "max": 15194
      },
      "out_ch8_neutral": {
        "min": 14796,
        "max": 15190
      },
      "chipIntact": {
        "out_ch8_concord": {
          "min": 14783,
          "max": 14860
        },
        "out_ch8_scarlet": {
          "min": 14795,
          "max": 14864
        },
        "out_ch8_spire": {
          "min": 14808,
          "max": 14877
        },
        "out_ch8_neutral": {
          "min": 14796,
          "max": 14873
        }
      },
      "chipDestroyed": {
        "out_ch8_concord": {
          "min": 15100,
          "max": 15177
        },
        "out_ch8_scarlet": {
          "min": 15112,
          "max": 15181
        },
        "out_ch8_spire": {
          "min": 15125,
          "max": 15194
        },
        "out_ch8_neutral": {
          "min": 15113,
          "max": 15190
        }
      },
      "minimumWitnessedPath": 14783
    },
    "tone": {
      "combat": 3540,
      "duty": 7350,
      "off_duty": 3933
    },
    "note": "四条章末结果在芯片完好/被毁两组前置状态下各有见证路径：完好路线 14,783–14,877，被毁路线 15,100–15,194；最短的一条 14,783 个 CJK 字符，全部满足 ≥14,000 硬口径，被毁路线因新增 c8_br01–c8_br05 修复段落高出原 14,000–15,000 目标带（详见 ch08-notes.json 的 stateRepairG24）。可达性来自离散选择组合枚举（7,766 条，未触上限）＋ 64 条确定性随机路径＋ 16 条定向见证路径；这是有界遍历，不是形式化证明，也不枚举 trust / standing 数值。"
  },
  "decisions": [
    "c8_choice_fleet",
    "c8_choice_ultimatum",
    "c8_choice_vote",
    "c8_choice_repair",
    "c8_choice_chain",
    "c8_choice_wing",
    "c8_choice_arrive"
  ],
  "outcomeNodeIds": [
    "out_ch8_concord",
    "out_ch8_scarlet",
    "out_ch8_spire",
    "out_ch8_neutral"
  ],
  "scenes": [
    "orbit",
    "bridge",
    "commandroom",
    "reactor",
    "battle",
    "ship_rail",
    "hangar",
    "hangar_docked",
    "shot_c8_main_ring_repair",
    "shot_c8_bypass_prepare",
    "shot_c8_chain_cut",
    "shot_c8_keyboard_salvage",
    "shot_c8_tug_cuts_chain",
    "shot_c8_finger_game",
    "shot_c8_nightowl_inner_folded",
    "shot_c8_graykite_inner",
    "shot_c8_nightowl_inner",
    "shot_c8_ivna_receiver",
    "shot_c8_antenna_remote_defense",
    "shot_c8_antenna_defense",
    "shot_c8_beacons_relit",
    "shot_v9_ch08_vote_table",
    "shot_v9_ch08_hangar_wrench"
  ],
  "companionMilestones": {
    "ivna": [
      "表决：她第一次在记录里公开站在你一边，把 XR-03 的编号摆上桌，要求那一行写\"自愿\"",
      "把回收条款钉进锚地作业日志：要执行，就得有人在上面签名"
    ],
    "doran": [
      "用本该送去矿站的水泵备件修好第三台主环，自己留在环舱里看着它",
      "把工具箱交给薇拉保管，锁着的那一格一起交出去"
    ],
    "nova": [
      "把观测数据公开到底：观察员登记当场失效，她被灰塔从名单上划掉",
      "把\"对照组\"这三个字写成能被别人引用的句子"
    ],
    "vera": [
      "在观察廊第一次说出自己想要什么，并且当场把最后一块桃子拿走",
      "在机库里当着伊芙娜的面，主动要求驾驶夜枭承担探测任务"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch8_concord": {
      "chapter": "ch08",
      "title": "章末结果 · 记在联合名下",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "第七段的钥匙由渡鸦号写入，登记走联合那一册。本舰标成“执行中”作业船，开火指令在那一栏下面自动过期。",
      "consequences": [
        "锚地内线的作业位给了渡鸦号，三号主环烧到红，人都在。",
        "回收条款被抄进锚地作业日志：再执行一次，就得有人签名。",
        "矿区恢复了照明，航道控制权仍由联合登记保管。"
      ],
      "nextHook": "校准序列没有取消，只是被推迟到本舰修得动的时候。维斯特要的那条干净数据，还差一个对照组。",
      "continueHint": "终章从「锚地的钥匙已经在联合的登记里，而校准还没开始」继续。",
      "continuesTo": "ch09"
    },
    "out_ch8_scarlet": {
      "chapter": "ch08",
      "title": "章末结果 · 矿区点灯",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "钥匙按外环接收机自己的登记写入，联合登记表上找不到这一段。矿站调度席头一回自己念出锚点编号。",
      "consequences": [
        "渡鸦号贴在外缘，赤垣的拖船卡在本舰和联合炮线之间。",
        "第七段重新亮起时，亮的是矿区维护的灯。",
        "联合没有开火，也没有走：两条护航舰停在内线，把这件事记成\"待核实\"。"
      ],
      "nextHook": "钥匙交出去容易，收回来难；本舰现在站在两种登记之间，任何一边都可以说自己是来\"恢复秩序\"的。",
      "continueHint": "终章从「锚点归矿站维护，联合的舰队还在内线」继续。",
      "continuesTo": "ch09"
    },
    "out_ch8_spire": {
      "chapter": "ch08",
      "title": "章末结果 · 签在对照组",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "本舰把整条重写记录公开，署名“校准对照”。灰塔只能把渡鸦号写进对照组，那条干净数据从此不再干净。",
      "consequences": [
        "维斯特的实验还在跑，但每一段都得挂上本舰的名字。",
        "诺瓦的观察员登记失效，她本人留在舰上，那张失效的卡仍由她随身带着。",
        "公开的一半数据让三方都不敢先开火：谁先动，谁就成了被记录的那一方。"
      ],
      "nextHook": "记录公开之后，剩下的一半就成了所有人想要的东西；本舰手里那半条命，也被写进了目录。",
      "continueHint": "终章从「数据公开了一半，三方都被钉在自己的声明上」继续。",
      "continuesTo": "ch09"
    },
    "out_ch8_neutral": {
      "chapter": "ch08",
      "title": "章末结果 · 钥匙留舰",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "本舰把重写留在自己的核心里，第七段只对渡鸦号亮着。三支舰队的灯全转过来，暂时对峙，谁都没先动。",
      "consequences": [
        "钥匙没有交给任何一方，也没有被任何人夺走。",
        "矿区、联合、灰塔同时派人来谈，来的人都只带了一句话和一份空白的交接单。",
        "渡鸦号停在暗段中间，靠自己的接收机看路。"
      ],
      "nextHook": "一条船握着整段航道的路标，能撑多久不取决于火力，取决于船上四张椅子还坐着谁。",
      "continueHint": "终章从「一艘半条命的船站在三支舰队中间，钥匙在船上」继续。",
      "continuesTo": "ch09"
    }
  },
  "nodes": {
    "c8_01": {
      "id": "c8_01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar_docked",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "离港后，渡鸦号顺着主航道往第七段锚地走。交班铃一响，几个刚下点的地勤端着饭盆钻进机库，挨着工具箱坐下，热气把冷舱壁熏出一层白雾。有人嫌汤淡，有人嫌汤咸，铁勺敲得盆沿叮当响。你和薇拉穿过走道，先撞上来的是热汤味，混着机油和腌菜。",
      "next": "c8_307"
    },
    "c8_02": {
      "id": "c8_02",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "out_ch7_concord"
          ],
          "text": "三页条款已经生效，伊芙娜的编号进了安全处调取册。坞位、备件还挂在预约上，十九点的检修没能开工。渡鸦号先按污染规程被拖离港区，靠旧管应急开到这里。"
        },
        {
          "requires": [
            "out_ch7_scarlet"
          ],
          "text": "公开退件编号还贴在记录板上，联合舰籍已经挂起。三号库那段旧管由外环先垫，铎兰把账记到赤垣名下。渡鸦号跟着拖船沿主航道离开，港区的正式检修和新件都没等来。"
        },
        {
          "requires": [
            "out_ch7_spire"
          ],
          "text": "观测编号挂在渡鸦号登记号下面。那笔交易让扣押停在受理环节，也给航迹添了一双眼睛。船还是被港务拖船沿主航道带离，没兑现的检修预约留在港里。"
        },
        {
          "requires": [
            "out_ch7_neutral"
          ],
          "text": "渡鸦号退了这次条款，由港务按污染处置规程用拖船带进主航道，到待命环边解索。没找到新靠山，十九点的维修和港区新件都没兑现，二号泵还靠换接的旧管撑着。"
        }
      ],
      "text": "离港回执还压在通讯台边。十九点那场检修没等到，新备件也没装船。港务按污染处置规程派拖船把渡鸦号带上主航道，出了待命环才解索。眼下这点燃料，只够一次加速。",
      "next": "c8_03"
    },
    "c8_03": {
      "id": "c8_03",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三个高度上各挤着一支舰队的灯，锚地被夹在中间。联合两条护航舰压在近轨，身后拖着一串补给艇；赤垣三条改装货船贴着外缘排开，货舱门全敞着；灰塔两条白船停在极向，末尾那条瘦长的校准船，连航行灯都没开。",
      "next": "c8_04"
    },
    "c8_04": {
      "id": "c8_04",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "onEnter": [
        {
          "type": "flag",
          "key": "fleet_converged",
          "value": true
        }
      ],
      "text": "锚地交通圈如今挤进四支队伍。第四支只有一条船，就是本舰。三方频道互不相通，本舰台面上却同时亮着三个呼叫灯，红得扎眼。",
      "next": "c8_05"
    },
    "c8_05": {
      "id": "c8_05",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：锚地管制频道占用中。联合管制、赤垣突击队、灰塔校准三个队列同时呼叫本舰。请指定接收顺序，未接队列转为留言。",
      "next": "c8_06"
    },
    "c8_06": {
      "id": "c8_06",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三条声音一块儿挤进来。通讯台切成三条窄带，一条压着一条：有人报编号，有人报时间，剩下那个什么都不报，开着麦等，电流声里只有呼吸。",
      "next": "c8_07"
    },
    "c8_07": {
      "id": "c8_07",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "text": "“阿德里安·维斯特，灰塔校准序列。”背景静得只剩电流声，“零点，第七段按计划失效一次。答复改不了时间。”\n“零点前的位置和航迹，原样发来。交换条件：记录里只出现渡鸦号的船名。船名以外，不列。”",
      "next": "c8_08"
    },
    "c8_08": {
      "id": "c8_08",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "校准船停在交通圈最外一条腿上，比赤垣货船还远。航行灯关着，姿态一次没修。它压根没打算靠过来。",
      "next": "c8_09"
    },
    "c8_09": {
      "id": "c8_09",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“渡鸦号，穆尔·基廷。”联合专线亮起，“你们的离港在安全处没结案，两台样本机体、那个待处置编号，都还挂在账上。”\n“两小时内到内线登舰点，交 AU-11 处置单和 XR 系列去向。照程序办，船员编制还能保。”",
      "next": "c8_10"
    },
    "c8_10": {
      "id": "c8_10",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "keating_onboard"
          ],
          "text": "屏幕还认得上回基廷登舰留下的专线标记，声音接进通讯干管。这回他在联合护航舰上，处置单从远端发来；通讯台边没有他的文件夹，也没见押送班。"
        },
        {
          "requires": [
            "keating_resolved"
          ],
          "text": "基廷改从联合护航舰中转，念的还是那份处置单。渡鸦号留着核过的纸本，对折痕正压着同一个编号。"
        }
      ],
      "text": "基廷经联合护航舰中转接入。通讯台核了那份处置单，编号跟以前一样。人不在渡鸦号上，声音倒像已经站到桌边。",
      "next": "c8_11"
    },
    "c8_11": {
      "id": "c8_11",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "scarlet_voice",
      "text": "“赤垣靛字队。第七段我们量过，灯顶多撑两个钟头，灰塔就要把它抽空。”那头有人催着报距离，声音顿了一拍才接上，“往后靠这排灯跑的人，得拿眼睛和运气顶。”\n“你们有钥匙，我们有船有人。借一段，外环给你们留走廊。谁拦，我们开火。”",
      "next": "c8_12"
    },
    "c8_12": {
      "id": "c8_12",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "外缘三条货船里，有一条把货舱门全敞开了。舱里停着两条拖船，还有一排没挂弹的无人机。矿站的调时灯从舱门里照出来，一条一条打在舱壁上，影子拖得老长。",
      "next": "c8_13"
    },
    "c8_13": {
      "id": "c8_13",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“先核自己的。”伊芙娜压低三路音量，“燃料还够几次，主环能撑多久，第七段几点到限。”\n“这些没算清，哪家的条件都先别答。”",
      "next": "c8_14"
    },
    "c8_14": {
      "id": "c8_14",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“燃料够一次像样的变轨，想再改线就得找拖船。”铎兰的声音带着环舱回响，“三号主环进港就在掉压，修到一半，船先被拖出来了，跟端上桌又撤火的汤一样。”\n“停哪条线上，这回得一次选准。没人肯白拖我们回头。”",
      "next": "c8_15"
    },
    "c8_15": {
      "id": "c8_15",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“七枚，四暗三亮。”四个熄灭时刻排成一行，“每隔十一分钟掉一枚，序号位一样。有人按顺序在抽，抽到中间停了一下。”\n她放大最后三条回波，屏幕只剩三根细线：“停在哪个位置还看不出来。眼下就剩它们回话。”",
      "next": "c8_16"
    },
    "c8_16": {
      "id": "c8_16",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "锚链的规矩缩在交通图角落：一段无主时，谁先把校时写进去，这一段就归谁。写入窗口只够试一次，手慢就没了。",
      "next": "c8_17"
    },
    "c8_17": {
      "id": "c8_17",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“{callsign}，看这三个时间。”诺瓦把航迹叠到同一张图上，“我们直进内线十九分钟，联合两条护航舰的火力圈正好罩住那儿。赤垣拖船到段边，十二分钟。”\n她点住最外那条船：“灰塔没动。可它的序列一开，别人写进去的数据都得过它的校准。”\n“硬闯、撤退都赶不上。只能在这几分钟差里找路。”",
      "next": "c8_18"
    },
    "c8_18": {
      "id": "c8_18",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "交通屏上，三个队列的等待时间各自往下咬：联合剩九分钟，赤垣十一分钟；灰塔那条不显倒计时，只挂一行“等待信号”。",
      "next": "c8_19"
    },
    "c8_19": {
      "id": "c8_19",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“这些我记下来了。”薇拉翻出矿站的表，“第七段也给外环接收机校时。灯全灭以后，矿站的钟会漂。”\n“照这张表，三天后就能看出偏差。会偏多少，我还报不了。”",
      "next": "c8_20"
    },
    "c8_20": {
      "id": "c8_20",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "通讯台三个呼叫灯一块儿闪。九分钟以后，第一条队列转成留言，第二条紧跟上来。",
      "next": "c8_choice_fleet"
    },
    "c8_choice_fleet": {
      "id": "c8_choice_fleet",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你把手按在通讯台上。三条队列，只有一条能先开口。",
      "choices": [
        {
          "id": "c8_fleet_union",
          "label": "先接联合管制：把程序走完，让本舰在锚地记录里有个合法位置。",
          "next": "c8_opt_fleet_union",
          "reaction": "联合管制席报出一串流程号，把本舰标成“未备案进场，待核”。基廷的队列退到第二顺位，等的时候一句话没插。\n听筒里只剩他的呼吸，比那段通牒还齐整。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_fleet_union",
              "value": true
            }
          ]
        },
        {
          "id": "c8_fleet_scarlet",
          "label": "先接赤垣：问清走廊多宽、拖船带多少油，还有先动手这账算谁的。",
          "next": "c8_opt_fleet_scarlet",
          "reaction": "赤垣回得很快：走廊宽六百米，拖船自带给养，先动手的一方算联合的。\n报完这组数字，他们没问本舰叫什么。",
          "effects": [
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_fleet_scarlet",
              "value": true
            }
          ]
        },
        {
          "id": "c8_fleet_spire",
          "label": "先接灰塔：让维斯特把“零点”讲明白，包括失效边界和校准时限。",
          "next": "c8_opt_fleet_spire",
          "reaction": "维斯特没寒暄，直接念三个时间段：失效一分钟，空窗四十六分钟，校准接管两小时。念完就停，等本舰自己算。\n诺瓦把这行字圈了起来，圈得很重。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_fleet_spire",
              "value": true
            }
          ]
        }
      ]
    },
    "c8_opt_fleet_union": {
      "id": "c8_opt_fleet_union",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "程序号一栏一栏填完，本舰呼号头一回出现在锚地交通表上。填到第四栏，管制席要本舰报一次实时船况。",
      "next": "c8_21"
    },
    "c8_opt_fleet_scarlet": {
      "id": "c8_opt_fleet_scarlet",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "赤垣把走廊四个角点发了过来，航迹画得笔直。调度员在末尾添了一句：走廊只在第七段断掉以后生效。",
      "next": "c8_21"
    },
    "c8_opt_fleet_spire": {
      "id": "c8_opt_fleet_spire",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "灰塔把三个时间段列成一张表，每行都留着签名栏。三个签名栏，全空着，纸面干净得刺眼。",
      "next": "c8_21"
    },
    "c8_21": {
      "id": "c8_21",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "第一条队列接进来，另外两条也没挂断。联合报编号，赤垣报角点，灰塔报时间段，三路声音挤在一只耳机里，谁也不让谁。你把音量逐路调低，按次序记。",
      "next": "c8_22"
    },
    "c8_22": {
      "id": "c8_22",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“舰桥汇总。三个时间放同一屏。”伊芙娜按住通讯台，“外发信息从现在起，两人核过再送。”",
      "next": "c8_23"
    },
    "c8_23": {
      "id": "c8_23",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜把白袖标往上推了一格，先跨进升降梯。铎兰从机库报上来一句：第三号主环还在掉压，掉得不快，一直没停。",
      "next": "c8_24"
    },
    "c8_24": {
      "id": "c8_24",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "升降梯门合上时，舷窗里那排暗掉的浮标正好灭到第五枚。剩下两枚还亮着，十一分钟一颗。",
      "next": "c8_50"
    },
    "c8_50": {
      "id": "c8_50",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥主屏切成三块，每块一张脸、一条声纹。伊芙娜站在中央战术台后面扣安全束带，动作跟起飞前一样慢。",
      "next": "c8_51"
    },
    "c8_51": {
      "id": "c8_51",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“诺瓦，三行。”空白纸推过去，“各家要什么，先列。交换条件写旁边，没答的留空。”",
      "next": "c8_52"
    },
    "c8_52": {
      "id": "c8_52",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“联合要 AU-11 处置单和 XR 系列去向；赤垣要钥匙，要一段碎片；灰塔要我们留在原位，交完整航迹。”写完，笔尖停在旁栏，“要价齐了。能还回去什么，得逐项问。”",
      "next": "c8_53"
    },
    "c8_53": {
      "id": "c8_53",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三块屏上，三个人都没关自己的镜头。联合背后是护航舰作战室，赤垣背后是货舱，灰塔那边只有一把空椅子和一卷摊开的数据纸带。空椅子上没人，纸带却一直在走。",
      "next": "c8_54"
    },
    "c8_54": {
      "id": "c8_54",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "text": "“零点后还使旧校时的船，记作未校准变量，航迹登记重写。那份记录跟船三年。”维斯特把时间栏推向镜头。\n“留在段外的，只记录，不干预。原状保留，做对照。”",
      "next": "c8_55"
    },
    "c8_55": {
      "id": "c8_55",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他念“对照组”三个字，腔调跟报时间段没差别。法务席还在逐项核附件，记录员在纸带上添了一行编号，手指都没停。",
      "next": "c8_56"
    },
    "c8_56": {
      "id": "c8_56",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“他缺的就是这份原状。”诺瓦指住渡鸦号航迹，“我们停着，他白得一组没受干预的参照。另一边按计划毁灯，两边拿来比。”\n红笔圈住船位：“我们不动，他照样能填表。”",
      "next": "c8_x01"
    },
    "c8_x01": {
      "id": "c8_x01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“从头对一遍。”诺瓦翻开记录，“霜环锚地的无人母舰，死航线，沧澜海上封锁，再到静默壁校准站。每回都毁过一段航道。”\n她把第七段接到末尾：“这一段留到今天。哪一步是谁动的，时间戳都还在。”",
      "next": "c8_x02"
    },
    "c8_x02": {
      "id": "c8_x02",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“第七段里，他想拿到什么？”",
      "next": "c8_x03"
    },
    "c8_x03": {
      "id": "c8_x03",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“实验组，他主动让航道失效；对照组，要原状保留。”两列分开，“靠这份报告，他能决定哪段重新校准，哪段继续封。”\n她点了点本舰那一列：“我们停着，他省事。我们一动，他就得多记一笔干预。”",
      "next": "c8_57"
    },
    "c8_57": {
      "id": "c8_57",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“条件没说完。”基廷从联合护航舰专线接话，“报到以后，AU-11 可按编制留用，XR-03 按留舰观察结案，两项都不进回收。”\n他把第一页转向镜头：“渡鸦号解除武装，钥匙交联合登记。锚地后续归安全处办。价钱就这些。”",
      "next": "c8_58",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c8_58": {
      "id": "c8_58",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他举的那张纸是打印的，页眉印着联合流程号。右下角留一栏签名，横线画得笔直，就等人落笔。",
      "next": "c8_59"
    },
    "c8_59": {
      "id": "c8_59",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "scarlet_voice",
      "text": "“话挑明，不借，我们也切。”赤垣那头敲了下台面，“两条拖船够干。可切完校时写不回去，矿区照旧摸黑跑冬季航线。”\n“你们手上那件东西补上，矿站才能自己拿钥匙，自己守这段灯。”",
      "next": "c8_60"
    },
    "c8_60": {
      "id": "c8_60",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "环形战术台上，三个呼叫灯齐在同一高度。伊芙娜把三行字往中间推，指节压住最下面那行，压得纸角发白。",
      "next": "c8_61"
    },
    "c8_61": {
      "id": "c8_61",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜把三条航迹合到一起：“动，要碰三家。停着，灰塔拿我们做对照，联合来收，赤垣自己下刀，照样记我们在场。”\n她抬眼：“别等谁替我们留空位。先把能做的说清。”",
      "next": "c8_62"
    },
    "c8_62": {
      "id": "c8_62",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“写入口有两个条件。”薇拉在暗段里点了一下，“接收机得进去，接缝形状也得量出来。”\n“本舰接收机够用。那张图，得有人飞进去取。”",
      "next": "c8_63"
    },
    "c8_63": {
      "id": "c8_63",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "屏上那卷纸带抖了一下。灰塔校准船开始转天线，一盏接一盏，转得很稳。",
      "next": "c8_64"
    },
    "c8_64": {
      "id": "c8_64",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“序列提前了，最后三枚并在一块儿处理，刚暗的第五枚也算进去。”诺瓦重置计时器，“眼前亮着两枚。从现在算，一小时四十分到零点。”\n结果推到你面前：“{callsign}，第二遍也是这个数。他在赶进度。”",
      "next": "c8_65"
    },
    "c8_65": {
      "id": "c8_65",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "战术台把三家的最后通牒摊上同一张图。三条线都指着第七段，谁都不肯先画到中间。",
      "next": "c8_choice_ultimatum"
    },
    "c8_choice_ultimatum": {
      "id": "c8_choice_ultimatum",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜把外发键推到桌子中间。三条队列都在等你开口。",
      "choices": [
        {
          "id": "c8_ult_open",
          "label": "把三条队列并成一条：观测数据、条款编号、本舰船况，原样发出，三家同时收。",
          "next": "c8_opt_ult_open",
          "reaction": "记录员把这封回执念了一遍，确认三个队列都在收。赤垣先回“收到”，联合那边停了几秒；灰塔没回话，校准船的天线停住一格。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_ult_open_record",
              "value": true
            }
          ]
        },
        {
          "id": "c8_ult_spire",
          "label": "只回灰塔：接受观察组登记，换一条进段通道和零点前的静默。",
          "next": "c8_opt_ult_spire",
          "reaction": "维斯特给了一条通道号，没要签名。他说本舰进段后停一切主动发射，求救也算。\n诺瓦抄下通道号，在底下划了一道粗线。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "c8_ult_spire_lane",
              "value": true
            }
          ]
        },
        {
          "id": "c8_ult_concord",
          "label": "只回联合管制：按条令报全船况与损伤，申请一次进段作业许可。",
          "next": "c8_opt_ult_concord",
          "reaction": "管制席收了本舰申报，把“进段作业”四个字念了两遍。基廷在旁听席问作业内容，伊芙娜答六个字：重写锚点校时。\n管制席没拒也没批，只回“待定”。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "c8_ult_concord_slot",
              "value": true
            }
          ]
        }
      ]
    },
    "c8_opt_ult_open": {
      "id": "c8_opt_ult_open",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "回执发出去，本舰通讯台静下来。三条队列在读同一份东西，收件灯陆续亮起，回复栏还空着。",
      "next": "c8_66"
    },
    "c8_opt_ult_spire": {
      "id": "c8_opt_ult_spire",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "通道号落到导航台上，航线贴着校准船投影走。本舰发射机标成静默，自动信标都得关。",
      "next": "c8_66"
    },
    "c8_opt_ult_concord": {
      "id": "c8_opt_ult_concord",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "申报进了管制席队列，编号排在两条补给艇后面。待定的意思很直白：本舰可以动，出了事，责任按申报时间算，锅自己背。",
      "next": "c8_66"
    },
    "c8_66": {
      "id": "c8_66",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“这次答复我签发，记进通讯日志。责任署我的名。”伊芙娜收起回执，转向诺瓦，“开作战会议室。四个都来，把具体行动定下来。”",
      "next": "c8_67"
    },
    "c8_67": {
      "id": "c8_67",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜解下安全束带，把战术台上三行字撕下折好，塞进胸袋。走之前她看了眼主屏，三块屏里的人都还坐着。",
      "next": "c8_100"
    },
    "c8_100": {
      "id": "c8_100",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "作战会议室的门从里面锁上。锁舌落下，门外脚步声远去。长桌固定在地板上，投影把锚地图横铺在桌面中央，第七段那一弧是灰的，只有两个点亮着。",
      "next": "c8_101"
    },
    "c8_101": {
      "id": "c8_101",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "墙角旧编号擦过好几遍，漆底下还认得出一个‘7’。桌子这头坐着四个人：伊芙娜、铎兰、诺瓦、薇拉。",
      "next": "c8_102"
    },
    "c8_102": {
      "id": "c8_102",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "bridge_write_disabled"
          ],
          "text": "“各自说，原话进日志。有分歧现在提。”笔搁在桌中间，“一次加速，三号主环掉压。还有，港里拆了写入授权，接收机现在只读。要写，先补插座上的授权。”"
        },
        {
          "requires": [
            "key_returned"
          ],
          "text": "“各自说，原话进日志。有分歧现在提。”笔搁到桌中间，“一次加速，三号主环掉压。原钥匙已经交进港库，接收机现在只读。”\n“要写，先备这次自签的一次性旁路。本人确认、公示记录，一样不能少。”"
        }
      ],
      "text": "“各自说，原话进日志。有分歧现在提。”笔搁在桌中间，“底数先记：一次加速，三号主环掉压，接收机目前能写。”",
      "next": "c8_103"
    },
    "c8_103": {
      "id": "c8_103",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三号环能救。”铎兰点了点工具箱，“缺这个规格的封圈。全船就一枚，配给时留下的，原本给矿区水泵。”\n“装上本舰，那台泵就报废。”手离开箱盖，“这笔先说前头。你们定下要干什么，我再领。”",
      "next": "c8_104"
    },
    "c8_104": {
      "id": "c8_104",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦把投影一角拉近，第七段那两个亮点在桌面上放大成两枚浮标，中间隔一条很细的接缝。",
      "next": "c8_105"
    },
    "c8_105": {
      "id": "c8_105",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "variants": [
        {
          "requires": [
            "ivna_holds_lever"
          ],
          "text": "“我的名字先写。”她把日志转来，“港里保住的决定权还在。要谈我的编号，当面找我，别拿这次作业替我换条件。”\n“第七段要 XR 接口，舰上只有我能挂。写的时候我进接收舱，退出战术序列。自愿，XR-03，伊芙娜·卡列尔，写全。”"
        }
      ],
      "text": "“我的名字先写。”她把日志转来，“第七段写入口要 XR 接口对接，舰上只有我能挂。”\n“写的时候我进接收舱，退出战术序列。记自愿。编号照填：XR-03，伊芙娜·卡列尔。”",
      "next": "c8_106",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c8_106": {
      "id": "c8_106",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_vote_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她摘下左肩的白袖标，压在桌上“自愿”那一行。袖标一离肩，领口松了半指，锁骨下那圈接缝的边露出来一点。",
      "next": "c8_107",
      "presentationScene": "commandroom"
    },
    "c8_107": {
      "id": "c8_107",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“写给矿区，安全处照样不会放过我的编号，这我清楚。”伊芙娜看完那份条款，“这次作业我自己签。别再拿我的编号去换他们点头。”",
      "next": "c8_108"
    },
    "c8_108": {
      "id": "c8_108",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰把这话抄进日志，笔尖顿了顿，在后面添上“附议”，签下名字，笔画压得很重。",
      "next": "c8_109"
    },
    "c8_109": {
      "id": "c8_109",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三号环归我，封圈我领，矿区泵那笔也记我。”工具箱拉近，“写给哪边都一样，我守环舱，等船停下。”\n他按住箱扣：“轴怎么响，哪根管子抖，我耳朵比表先知道。差一点就报。”",
      "next": "c8_110"
    },
    "c8_110": {
      "id": "c8_110",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "know_doran_scarlet"
          ],
          "text": "说这话时，铜色左手五指一根一根按上桌面，指节磕出轻响，像在清点要带走的东西。"
        }
      ],
      "text": "说完，他把工具箱从桌下拖出来搁在脚边，箱子磕在地板上，闷响一声；锁着的那格朝外。",
      "next": "c8_111"
    },
    "c8_111": {
      "id": "c8_111",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_vote_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影转到诺瓦那边。她从颈绳上摘下一张数据卡，辫梢扫过桌面，指甲在卡背划出一道白痕。",
      "next": "c8_112",
      "presentationScene": "commandroom"
    },
    "c8_112": {
      "id": "c8_112",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“我想把整条观测公开。代价先说：灰塔会注销我的观察员登记，这张卡十分钟内失效。”\n她把卡推到桌子中间：“我愿意担。原件攥在一家手里，往后他们爱怎么讲就怎么讲，我们只能追着讨说法。”",
      "next": "c8_113"
    },
    "c8_113": {
      "id": "c8_113",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_vote_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "卡片停在“自愿”那一行旁边，跟白袖标并排，中间只隔一指宽。",
      "next": "c8_114",
      "presentationScene": "commandroom"
    },
    "c8_114": {
      "id": "c8_114",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我申请进段探测，第三小队二号机，AU-11。”薇拉抬头看向伊芙娜，“夜枭能同时读长焦、红外和信号。探测臂在校准船扫描里是沉默件。后座是数据柜，减重后的操纵余量也够。”",
      "next": "c8_115"
    },
    "c8_115": {
      "id": "c8_115",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三条都成立，申请我签。”她把表拉过来，“探测位给长机还是给你，舰桥定。”\n笔没收起：“还有话？”",
      "next": "c8_116"
    },
    "c8_116": {
      "id": "c8_116",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“有。”薇拉的手停在申请表旁，抬头看伊芙娜。\n“我要飞。”",
      "next": "c8_117"
    },
    "c8_117": {
      "id": "c8_117",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "会议室里没人马上接话，通风机的低鸣一下清楚起来。铎兰的笔停在日志板上，诺瓦抬起头，伊芙娜看了她三秒，把这一句也写进日志。",
      "next": "c8_118"
    },
    "c8_118": {
      "id": "c8_118",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这句也写上了，一个字没落。”铎兰抬起笔，“以后翻日志，别说我抄错。”\n他朝薇拉晃了晃那一行：“我在船上见过的申请，数这个最省纸。”",
      "next": "c8_119"
    },
    "c8_119": {
      "id": "c8_119",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影上，第七段的接缝闪了一下。接收机弹出一段实时读数：灰塔的抽条序列又往前跳了一格。",
      "next": "c8_120"
    },
    "c8_120": {
      "id": "c8_120",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“四个人的意见都在这儿。”伊芙娜翻到新页，“现在定登记归属。写完第七段，钥匙进谁的册子？”\n“定下这条，后面全按它排。”",
      "next": "c8_choice_vote"
    },
    "c8_choice_vote": {
      "id": "c8_choice_vote",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_vote_table",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "长桌上，四双眼睛都落在你这边。日志板翻到新的一页。",
      "choices": [
        {
          "id": "c8_vote_concord",
          "label": "走联合的登记：作业写进管制席的序列，同时把回收条款抄进锚地日志。",
          "next": "c8_opt_vote_concord",
          "reaction": "伊芙娜把这条念完，签名，写时间。诺瓦在下面补一行：公开范围＝锚地日志，不含观测原件。\n铎兰从配给柜清单上划掉封圈，改写成“舰内使用”，笔尖顿了一下。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_vote_concord",
              "value": true
            }
          ]
        },
        {
          "id": "c8_vote_scarlet",
          "label": "走矿区的登记：校时写给外环接收机，这一段以后由他们自己维护。",
          "next": "c8_opt_vote_scarlet",
          "reaction": "铎兰先在日志上签名，才抬头。他说这条签得最快，也最不好看。\n诺瓦把公开范围改成外环调度席加三座矿站接收机，后面的名单留了空行。",
          "effects": [
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_vote_scarlet",
              "value": true
            }
          ]
        },
        {
          "id": "c8_vote_spire",
          "label": "走公开的登记：整条重写记录署名“校准对照”，让三方同时看见维斯特那一次失效。",
          "next": "c8_opt_vote_spire",
          "reaction": "诺瓦把卡拿回手里，翻过来压在日志页上：公开件要署她自己的编号。\n伊芙娜提醒她，这一步走完，灰塔名单上就没她了。她回了一句“知道”，名字照签。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_vote_spire",
              "value": true
            }
          ]
        },
        {
          "id": "c8_vote_ship",
          "label": "谁的登记都不进：本舰自己写，钥匙留在船上，要谈就来船边谈。",
          "next": "c8_opt_vote_ship",
          "reaction": "伊芙娜把这条写得最慢，写完在下面添一行：本舰对该段无维护义务，亦不承担对外供给。\n薇拉在日志边角补了两个字：“收到”，停了一瞬，划掉，改成“明白”。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_vote_ship",
              "value": true
            }
          ]
        }
      ],
      "presentationScene": "commandroom"
    },
    "c8_opt_vote_concord": {
      "id": "c8_opt_vote_concord",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "管制席的序列号抄进日志第二栏。伊芙娜把纸折好，跟三条通牒并在一起。",
      "next": "c8_121"
    },
    "c8_opt_vote_scarlet": {
      "id": "c8_opt_vote_scarlet",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "外环调度席号抄进日志。铎兰把工具箱横过来，压在那一页上，铜指在箱扣上敲了两下。",
      "next": "c8_121"
    },
    "c8_opt_vote_spire": {
      "id": "c8_opt_vote_spire",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "公开件字段填完：署名栏是诺瓦的观察员编号，附件栏写“待现场生成”。",
      "next": "c8_121"
    },
    "c8_opt_vote_ship": {
      "id": "c8_opt_vote_ship",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "日志上只留本舰船名，后面没有登记号。伊芙娜签完这一页，合上日志板。",
      "next": "c8_121"
    },
    "c8_121": {
      "id": "c8_121",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“按这个表决安排。”日志翻回附件，“安全处那份回收条款也抄进锚地作业日志，编号、页码、抄送都齐。”\n她点住落款栏：“以后谁执行，谁在这儿签，别替别人落笔。散会前核完。”",
      "next": "c8_122"
    },
    "c8_122": {
      "id": "c8_122",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "keating_resolved"
          ],
          "text": "条款编号本舰早核过一遍，这回把页码钉进锚地日志就算完。基廷那份单子从此不算本舰私事。"
        }
      ],
      "text": "条款的编号、页码核了两遍，抄送栏填了三家：管制席、赤垣调度席、灰塔校准序列。\n抄写员在页脚补了一句：本页只登记条款，不写结论。",
      "onEnter": [
        {
          "type": "flag",
          "key": "recovery_clause_logged",
          "value": true
        }
      ],
      "nextIf": [
        {
          "requires": [
            "keating_resolved"
          ],
          "next": "c8_123"
        }
      ],
      "next": "c8_kp01"
    },
    "c8_kp01": {
      "id": "c8_kp01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "诺瓦在抄送栏下补一行：条款登记，答复未到，不计解决。\n这行字跟着日志日期留在原处，等一个能把它划掉的人。",
      "onEnter": [
        {
          "type": "flag",
          "key": "keating_clause_pending_finale",
          "value": true
        }
      ],
      "next": "c8_123"
    },
    "c8_123": {
      "id": "c8_123",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "抄送发出四十一秒，联合管制席回了“已收”，赤垣报回调度席号，灰塔那栏只落一个时间戳，多一个字都没有。",
      "next": "c8_124"
    },
    "c8_124": {
      "id": "c8_124",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "散会时铎兰先走，提着工具箱出门，箱角在门框上磕了一下也懒得扶。脚步沿铁梯响下去，直奔反应堆舱。",
      "next": "c8_125"
    },
    "c8_125": {
      "id": "c8_125",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "门刚合上，船身震了一下。闷响从脚底传上来，像有人从船底抽走一块长铁板。桌上水杯贴着磁扣，晃两下，没倒。",
      "next": "c8_126"
    },
    "c8_126": {
      "id": "c8_126",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：反应堆舱报告三号主环压力归零。接收机报警：第七段反馈脉冲。舰桥，请确认航向保持。",
      "next": "c8_150"
    },
    "c8_150": {
      "id": "c8_150",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "反应堆舱里的动静像有人隔着铁皮一直敲。检修走道窄得只能侧身，扶手上全是凝在漆面上的手印。三号主环那侧的红灯把冷蓝色主回路切成一段一段。",
      "next": "c8_151"
    },
    "c8_151": {
      "id": "c8_151",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰卸到第三颗螺栓，压力表贴零不动。他用手背碰了碰壳外壁，立刻缩回来，骂了半句又咽回去。",
      "next": "c8_152"
    },
    "c8_152": {
      "id": "c8_152",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“泄压阀先开，环体保住了。”灯照进阀座，“歪了半毫米，封圈整片卷边，得换。”\n报给舰桥：“眼下最多三成推力，中间还得停一次降温。”",
      "next": "c8_153"
    },
    "c8_153": {
      "id": "c8_153",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_main_ring_repair",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉蹲在走道另一侧，检修灯夹在肩上，两手稳住环壳吊带。吊带得手摇，摇一圈，壳口才挪不到一指宽。",
      "next": "c8_154",
      "presentationScene": "reactor"
    },
    "c8_154": {
      "id": "c8_154",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_main_ring_repair",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“吊带第三圈有毛刺，我换了受力边。”她抬头，让灯对准刻度，“封圈座这面偏零点四毫米，先磨平，再装。”\n“灯别停，我要一直看着这条线。”",
      "next": "c8_155",
      "presentationScene": "reactor"
    },
    "c8_155": {
      "id": "c8_155",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_main_ring_repair",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这眼够准。谁教你磨阀座的？”话问出口又收住，“先干活。第三格最上面那盒研磨膏拿来，以后归你管。”",
      "next": "c8_156",
      "presentationScene": "reactor"
    },
    "c8_156": {
      "id": "c8_156",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她起身去拿研磨膏，回来顺手把走道上松了的线束绑回管夹。绑完才想起该报一声，又没说。",
      "next": "c8_157"
    },
    "c8_157": {
      "id": "c8_157",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“还烧了一处。”铎兰指向穿舱段，“反馈从接收机馈线灌回来，这截断了。”\n“接收机本身还在。得给它重绕供电，才写得了。”",
      "next": "c8_158"
    },
    "c8_158": {
      "id": "c8_158",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "穿舱段夹在两堵隔壁之间，手伸不进去，只能从辅机总线上绕条临时线。临时线口径只有原线一半。",
      "next": "c8_159"
    },
    "c8_159": {
      "id": "c8_159",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“临时线太细，供一次写入够，连着再来一轮撑不住。”薇拉看着负荷表，“这趟只能写一次。接缝量准再送，不能留到下次改。”",
      "next": "c8_160"
    },
    "c8_160": {
      "id": "c8_160",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜的声音从舱内广播里下来，短得没半点余量：舰桥要能撑多久的时间表，三行。",
      "next": "c8_161"
    },
    "c8_161": {
      "id": "c8_161",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“磨面装圈，三十八分钟；移到第七段，全推力二十六分钟。”铎兰依次报数，“修好的三号环连续吃重最多四十分钟，再往后衬里变形。”\n“分项记，别给我重开表。燃料也只够这一趟。”",
      "next": "c8_162"
    },
    "c8_162": {
      "id": "c8_162",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "时间表报上舰桥，主屏回了一行：灰塔序列又往前跳了一格，剩余一小时二十二分。",
      "next": "c8_163"
    },
    "c8_163": {
      "id": "c8_163",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“修理三十八，加航程二十六，六十四分钟。到零点还剩八十二。”薇拉把两项接上计时条，“我们能早到十八分钟。”\n“那十八分钟用来冷却馈线、拼接缝图。接着写，正好压到零点后。”",
      "next": "c8_x10"
    },
    "c8_x10": {
      "id": "c8_x10",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“写完往哪走，也现在定。”伊芙娜从短频里说，“这次加速用掉，就没油再回来。”",
      "next": "c8_x11"
    },
    "c8_x11": {
      "id": "c8_x11",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“联合内线，赤垣外缘，或者留暗段。”铎兰用手指划了三处，“看写完以后谁在那儿接，谁替我们挡炮口。别光挑图上近的，近处的炮口也近。”",
      "next": "c8_x12"
    },
    "c8_x12": {
      "id": "c8_x12",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“留暗段，本舰就是这段唯一带校时的船。”薇拉看着航道图，“别人要过路，得先问我们的钟。”\n“补给得自己找，三号环也只剩一件备件。这个一起记上。”",
      "next": "c8_164"
    },
    "c8_164": {
      "id": "c8_164",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这十八分钟也得让封圈坐稳。”计时条按回面前，“各组按作业表干，轮休的坐下，通道给干活的人让出来。”\n“到点我报。”",
      "next": "c8_165"
    },
    "c8_165": {
      "id": "c8_165",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "他掀开工具箱，从最底层摸出那枚封圈。封圈外裹着黄油纸，纸上印着矿站的水泵型号。",
      "next": "c8_166"
    },
    "c8_166": {
      "id": "c8_166",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“这一枚领给三号环，矿区水泵那笔也算进去。”铎兰先拉过日志，“今年冬天他们得重新报件，这话别漏。”\n他签下名字：“渡鸦号领用，经手铎兰。写完，开工。”",
      "next": "c8_167"
    },
    "c8_167": {
      "id": "c8_167",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "薇拉把黄油纸折平，夹进工具箱盖内侧的便签堆。底下大多空白，最上面那张只写了半个字，笔画断在中间。",
      "next": "c8_168"
    },
    "c8_168": {
      "id": "c8_168",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "磨面时两人换了三次手。第十四分钟，隔壁吊带滑了一格，环壳压下两指宽，一条线束被夹断，火花噼啪打在铎兰袖口上。",
      "next": "c8_169"
    },
    "c8_169": {
      "id": "c8_169",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“先停。扣子勾住手套了，手没事。”吊带重新稳住，“铎兰，左边垫木头，挂点往我这边移一格。我这儿有栏杆，撑得住。”",
      "next": "c8_170"
    },
    "c8_170": {
      "id": "c8_170",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "她摘下手套看了一眼，手背一道红痕，没破。这段也写进作业记录，三行，原因一栏填“挂点偏移”，字迹没抖。",
      "next": "c8_171"
    },
    "c8_171": {
      "id": "c8_171",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“对，标这儿。”铎兰拿油笔在她画的挂点上敲了敲，“下回谁来拆，少挨一扳手。”\n他把扭矩扳手塞过来，指节在表盘上一弹：“最后三圈。你读数，我盯表，超一格就停。”",
      "next": "c8_172"
    },
    "c8_172": {
      "id": "c8_172",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第三十八分钟。压力表指针从零爬到第一格，顿了三秒，又顶过半格。三号环里的动静从当当敲铁皮，拧成一条不断气的闷吼，隔着靴底往小腿里钻。",
      "next": "c8_173"
    },
    "c8_173": {
      "id": "c8_173",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：三号主环恢复，可用推力七成。接收机馈线已接辅机总线，写功率一次。舰桥确认用电分配，重复，舰桥确认。",
      "nextIf": [
        {
          "requires": [
            "bridge_write_disabled"
          ],
          "next": "c8_br01"
        },
        {
          "requires": [
            "key_returned"
          ],
          "next": "c8_br01"
        }
      ],
      "next": "c8_174"
    },
    "c8_br01": {
      "id": "c8_br01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：接收机写入插座自检未通过。授权芯片缺失，写入联锁保持关闭，接收机维持只读。重复，插座不可写。",
      "next": "c8_br02"
    },
    "c8_br02": {
      "id": "c8_br02",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "插座里只剩一圈光秃秃的接触框。原授权芯片在港里切成了三块，按回收编号封存，谁也拼不回一枚完好备件。\n备件箱翻到底，第二枚连影子都没有。等登记处补发，得熬到下一班船。眼前这趟窗口不等人。",
      "next": "c8_br03",
      "variants": [
        {
          "requires": [
            "key_returned"
          ],
          "text": "原钥匙整件进了港库，芯片也在那儿，移交回执压在航次记录里。舰上这只插座只剩接触框，眼下只能按自签作业准备一次性旁路。\n本人签名和公示还没走，接收机仍锁在只读。旁路烧的是新件，交出去的原芯片回不来。"
        }
      ]
    },
    "c8_br03": {
      "id": "c8_br03",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“眼前这枚旁路，只够烧一把。一趟，写完就熔断，接收机退回只读。下回再写，硬件、针组全得重造。”\n夹具咔一声扣上插座，他抬眼扫过众人：“谁签？先把名字落下来，别把责任推给一台死机器。”",
      "next": "c8_br04"
    },
    "c8_br04": {
      "id": "c8_br04",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“我签。”短频里伊芙娜的声音没有起伏，“登记第七段无主段自签作业：写什么、谁写、何时写，抄送三家。”\n停半秒，“哪一笔是谁动的，都得查得到。记录里少来‘改好了’这种话。”",
      "next": "c8_br05"
    },
    "c8_br05": {
      "id": "c8_br05",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "接触框压回座，薇拉量了三遍，第三遍才点头。铎兰剪掉铅封，夹具合拢。红灯跳绿，一次性的旁路接通。\n诺瓦把签名页抄送三家；二号泵的备用控制板还在封箱里，封条没撕。",
      "onEnter": [
        {
          "type": "flag",
          "key": "bridge_write_disabled",
          "value": false
        },
        {
          "type": "flag",
          "key": "bridge_write_restored",
          "value": true
        },
        {
          "type": "flag",
          "key": "bridge_write_restore_cost_paid",
          "value": true
        }
      ],
      "next": "c8_174",
      "sceneIf": [
        {
          "scene": "shot_c8_bypass_prepare",
          "requires": [
            "key_destroyed",
            "bridge_write_restored",
            "bridge_write_restore_cost_paid"
          ],
          "forbids": [
            "ev6_w8_spent",
            "ev6_w8_bypass_burned"
          ]
        },
        {
          "scene": "shot_c8_bypass_prepare",
          "requires": [
            "key_returned",
            "bridge_write_restored",
            "bridge_write_restore_cost_paid"
          ],
          "forbids": [
            "ev6_w8_spent",
            "ev6_w8_bypass_burned"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "c8_174": {
      "id": "c8_174",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“分电。”伊芙娜手掌压住三排开关的护盖，逐个报数，“正常负荷只够两项：船速、接收机、生活与货舱，三选二。停哪一项，你现在报。”\n“三项全开，下面得留人肉身守过载。代价先压在他们肩上。定，接线员等着。”",
      "next": "c8_choice_repair"
    },
    "c8_choice_repair": {
      "id": "c8_choice_repair",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三排闸刀贴着掌心，塑料护盖底下有轻微震颤。铎兰提着绝缘手套，薇拉握着记录板，两道视线一起压到你的右手上。\n报顺序。",
      "choices": [
        {
          "id": "c8_repair_speed",
          "label": "保船速和接收机：拉掉货舱、生活舱供电，所有人挤进三个加压舱，冷着飞完这趟。",
          "next": "c8_opt_repair_speed",
          "reaction": "全船暖气一格接一格熄掉。货舱减压灯亮起，住舱门一扇扇打开，人裹着毯子往机库和餐厅撤，拖鞋踩得走道啪啪响。\n铎兰把三号环功率表掰到“航速优先”，头也不抬：“机库门口那台加热器别关，那儿塞着人。”",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_repair_cold_ship",
              "value": true
            }
          ]
        },
        {
          "id": "c8_repair_receiver",
          "label": "保接收机和照明供暖：航速压到六成，慢点飞，把那一次写入机会攥牢。",
          "next": "c8_opt_repair_receiver",
          "reaction": "三号环推力压在六成。计时器余量从十八分钟滑到九分钟，舰桥里伊芙娜把进段航线整条重排。\n薇拉推回目镜，报数：“慢下来，接缝要到过站第二圈才出现。我们得再绕一圈。”",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_repair_slow_write",
              "value": true
            }
          ]
        },
        {
          "id": "c8_repair_all",
          "label": "三排全合：环舱和机库留人挂绳手动压住，功率顶满，代价下面先扛。",
          "next": "c8_opt_repair_all",
          "reaction": "铎兰没废话，招手把环舱两人叫到跟前，安全绳往肩上一套，扣死。\n“三号环这么顶，最多四十分钟。到点侧面作业区一个人都不许留。”\n薇拉翻到作业记录新页，落下一行：“四十分钟，撤。”",
          "effects": [
            {
              "type": "flag",
              "key": "c8_repair_overdrive",
              "value": true
            },
            {
              "type": "flag",
              "key": "ship_damage_high",
              "value": true
            }
          ]
        }
      ]
    },
    "c8_opt_repair_speed": {
      "id": "c8_opt_repair_speed",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舱壁先起了一层白毛霜，手指按上去，化开又立刻冻住。走道上人人套着两层工装。机库那台加热器前挤成一排：四只搪瓷杯、一双湿袜子，还有半块搁在铁皮上的冷馒头。",
      "next": "c8_175"
    },
    "c8_opt_repair_receiver": {
      "id": "c8_opt_repair_receiver",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "生活用电保住了，舷窗边那排小灯亮得稳，热水台也还在冒气。新进段航线分成两圈：第一圈只量，第二圈才写。计时器红字跳得很慢，慢得能盯着数字一位一位往下掉。",
      "next": "c8_175"
    },
    "c8_opt_repair_all": {
      "id": "c8_opt_repair_all",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号环功率表掰到顶，整条舱壁开始嗡鸣，牙根跟着发酸。说话得贴到耳朵边吼。走道尽头，两个人的安全绳一圈一圈挂上扶手，铁扣碰得叮当响。",
      "next": "c8_175"
    },
    "c8_175": {
      "id": "c8_175",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰拎起工具箱，几十斤的铁家伙往下一坠，咚地落在薇拉脚边。箱盖拍了两下，锁着的那一格正朝上，黄铜锁孔被灯照得发亮。",
      "next": "c8_176"
    },
    "c8_176": {
      "id": "c8_176",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "箱子往前一推，滑到薇拉膝边：“你拿着。第二格钥匙在盖里侧，黄胶布底下。那些纸慢慢看，哪条坐标不对，找真走过那条路的人核，别听写报告的人吹。”\n他拍了两下箱角：“开打前搬进舱，拿绳扎牢。搁甲板上，我一个急转就把它喂给太空。”",
      "next": "c8_177"
    },
    "c8_177": {
      "id": "c8_177",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉按住箱扣，指节压得发白：“我会收好。纸我自己看。看不懂，再问。”",
      "next": "c8_178"
    },
    "c8_178": {
      "id": "c8_178",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "工具箱被拖到走道里侧。薇拉用靴尖抵了抵箱角，试稳，把自己的手套压在盖子上，转身去看三号环第二道表。手套边角露在箱沿外，谁路过都看得见。",
      "next": "c8_179"
    },
    "c8_179": {
      "id": "c8_179",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥短报砸进频道：接收机咬住第七段边缘，段内暂时干净，没有别的信号。\n舷窗外，赤垣拖船泊在段外，主推口熄着，一动不动。",
      "next": "c8_180"
    },
    "c8_180": {
      "id": "c8_180",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "doran",
      "text": "“到位了。这段该断气了。”铎兰抹一把监视屏上的灰，“灰塔那帮人盼着我们原地当标本。行，这回给他记个加急件。”\n他扭头朝围观的人挥手：“看可以，腿站栏杆外头，别堵我扳手。”",
      "next": "c8_200"
    },
    "c8_200": {
      "id": "c8_200",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号船头一沉，压向第七段。三号环尖啸拔高，整舰钢板跟着抖。\n沧澜的蓝色弧边甩到左舷，锚点浮标的冷光一条接一条，贴着舷窗向后削过去。",
      "next": "c8_201"
    },
    "c8_201": {
      "id": "c8_201",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢弹射离舱，左肩挂钩吊着机库那把切割钳，钳口两道钢丝勒得死紧。\n夜枭压右后方三百米，探测臂贴到最低位，一声不吭。",
      "next": "c8_202"
    },
    "c8_202": {
      "id": "c8_202",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“缆桥两点四公里，双缆，预张力还在。”标点跳上灰鸢屏，“第一刀切下缆。第二刀落我标的点，偏出两米，断头会甩回来。”\n“标点收到了吗？”",
      "next": "c8_203"
    },
    "c8_203": {
      "id": "c8_203",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“灰鸢，切完就撤，别恋战。夜枭读数直送舰桥，接缝图急用。”\n伊芙娜切进告警频，声线压低：“联合截击机两架，从我们下方拉起。”",
      "next": "c8_204"
    },
    "c8_204": {
      "id": "c8_204",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "两架联合截击机从内线仰起，绕外侧弧线压来。没开火，明码频道先砸下一句：“离开作业区，重复，离开作业区。”",
      "next": "c8_205"
    },
    "c8_205": {
      "id": "c8_205",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "keating",
      "text": "“渡鸦号，进入未校准段，即按入侵登记。”联合专线里，基廷的语速没变，“退出作业区，停船，接受登舰。最后一次通知。”",
      "next": "c8_206"
    },
    "c8_206": {
      "id": "c8_206",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“收到。答复编号已发，请查收。”她故意停足一秒，让对面把那串数字听清，才切回队内频，“灰鸢，进。夜枭照住右侧。”",
      "next": "c8_207"
    },
    "c8_207": {
      "id": "c8_207",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢主推推到底，背脊一震。缆桥在两千米外绷成一条细黑线，横切在视野正中。\n夜枭横切到右翼，探测臂咔嗒抬平，三点冷光同时锁定。",
      "next": "c8_208"
    },
    "c8_208": {
      "id": "c8_208",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“截击机九百米，咬在我右后。”镜头轻轻一偏，“我留着它的读数，不陪它撞。”\n“灰鸢，一点钟方向，缆桥还有四百米。”",
      "next": "c8_c01"
    },
    "c8_c01": {
      "id": "c8_c01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "头一架截击机猛然拉起，肚皮贴着灰鸢头顶掠过。第二架从下方贴上来，两股尾焰一上一下，把灰鸢夹在中间，逼它收油门。",
      "next": "c8_c02"
    },
    "c8_c02": {
      "id": "c8_c02",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢保持速度。”你把操纵杆压左，抬左肩从上方截击机肚皮底下钻过去，尾流把另一架甩成个黑点，“夜枭，完整航迹送舰桥，别只报当前一个点。”",
      "next": "c8_c03"
    },
    "c8_c03": {
      "id": "c8_c03",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“航迹已送。下方那架转到六点，一千一百米，没锁定。”\n薇拉盯着它的航向：“它在拿机头挤你离开缆桥。暂时没开火，别先给它借口。”",
      "next": "c8_c04"
    },
    "c8_c04": {
      "id": "c8_c04",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“甩开它。灰鸢压到六成，放它超前，再切进去。”伊芙娜停半拍，“夜枭，提前取接缝第三点，别等它回头。”",
      "next": "c8_c05"
    },
    "c8_c05": {
      "id": "c8_c05",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢猛收推力，两架截击机一下冲到前头。等它们转过半圈回过味，缆桥已经重新落回灰鸢脚下。",
      "next": "c8_c06"
    },
    "c8_c06": {
      "id": "c8_c06",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "机库插进来一句短报：两架机外壳温差都在限内，切割钳钢丝没松。说完就掐了频道，连个尾音都没多占。",
      "next": "c8_c07"
    },
    "c8_c07": {
      "id": "c8_c07",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "缆桥两百米。灰鸢收拢双脚，左肩压低，对准下缆第六节，速度稳在红线内，一格没加。\n夜枭的标点在前面逐节亮起，一格接一格。",
      "next": "c8_209"
    },
    "c8_209": {
      "id": "c8_209",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第一发砸在灰鸢鼻尖前。曳光擦着舷侧掠过，落点离缆桥只剩几十米，冲击波把机身拍得一偏。\n联合在拿最外沿那点余量递话：再往前，下一发就不打偏了。",
      "next": "c8_210"
    },
    "c8_210": {
      "id": "c8_210",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "scarlet_voice",
      "text": "“赤垣拖船进场。外端归我们抓，你们管好自己那头。”电流嘶了一声，“听见没，拖船到位。联合要敢对它开火，矿区就接这一笔，连本带利。”",
      "next": "c8_211"
    },
    "c8_211": {
      "id": "c8_211",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "赤垣拖船从外缘斜切进场，船身两侧挂着两条报废系缆，拖在尾后乱甩。炮口没转，也没瞄谁，船头径直顶向缆桥另一端。",
      "next": "c8_212"
    },
    "c8_212": {
      "id": "c8_212",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“灰塔在记。船、灰鸢、拖船，一条一条打时间戳，连我们吸气呼气都记一笔。”回波铺满主屏边缘。\n她切进环舱：“三号环稳住。四十分钟热限，从第一刀起算，我替你们盯表。”",
      "next": "c8_213"
    },
    "c8_213": {
      "id": "c8_213",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "缆桥在正前方摊开，两条平行黑线，每条小臂粗，绷得笔直发亮。\n夜枭的标点钉在下缆第六节上，一闪，一闪，等着第一刀。",
      "next": "c8_choice_chain"
    },
    "c8_choice_chain": {
      "id": "c8_choice_chain",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "切割钳抬到缆桥上方，钳口两条钢丝映着浮标冷光。第一刀落点就在手边，这一段的断法、记在谁名下，全看下一秒。",
      "choices": [
        {
          "id": "c8_chain_clean",
          "label": "只断缆桥：两刀全按夜枭标点落，浮标本体一个指头不碰。",
          "next": "c8_opt_chain_clean",
          "reaction": "第一刀切进去，干脆利落。第二刀刚落在标点，断缆猛地回弹半米，抽在灰鸢左肩外沿，把切割钳从挂钩上打飞。\n钳子打着转飘进黑里。缆桥断开，两枚浮标本体完好，一声没吭。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_chain_cut_clean",
              "value": true
            }
          ]
        },
        {
          "id": "c8_chain_board",
          "label": "切缆桥，顺手拆走最后一枚浮标的键板：断了，也给本舰留个能攥在手里的实证。",
          "next": "c8_opt_chain_board",
          "reaction": "灰鸢先切靠船一端，钳子暂扣挂钩。夜枭左机械手死死扶住卸力的缆头，右侧三联镜头缩进护罩。\n灰鸢拔下键板塞进背包夹层，再取回钳子斩断远端。两机同时松手后撤，夜枭左掌擦掉一块漆。这一趟多花四分钟。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c8_chain_took_board",
              "value": true
            }
          ]
        },
        {
          "id": "c8_chain_scarlet",
          "label": "把这一刀让给赤垣拖船：本舰只负责记录，谁的名字最后沾在这段上，由他们自己扛。",
          "next": "c8_opt_chain_scarlet",
          "reaction": "拖船抡起两把系缆切刀，从外端硬啃，切口毛糙得像被狗啃过。本舰接收机全程录音录像，连拖船自己的编号广播一并收进去。\n缆桥一断，拖船横过船身，替本舰堵在联合射线上。",
          "effects": [
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_chain_scarlet_cut",
              "value": true
            }
          ]
        }
      ]
    },
    "c8_opt_chain_clean": {
      "id": "c8_opt_chain_clean",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "断口分开那一秒，第七段剩下两枚浮标同时熄火。整条航道的冷光从远到近一排排暗下去，最后连舷窗上的反光也黑了。",
      "next": "c8_214",
      "sceneIf": [
        {
          "scene": "shot_c8_chain_cut",
          "requires": [
            "c8_chain_cut_clean"
          ],
          "forbids": [
            "c8_chain_took_board",
            "c8_chain_scarlet_cut"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_opt_chain_board": {
      "id": "c8_opt_chain_board",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "键板离槽，浮标抖了抖。灰鸢把板子塞进背包夹层，夜枭先松开左手，两机贴地退到断缆外。\n舰桥在待机表上划掉四分钟：冷却等待只剩十四分钟。第七段全暗，那块键板还在背包里发着一点微光。",
      "next": "c8_214",
      "sceneIf": [
        {
          "scene": "shot_c8_keyboard_salvage",
          "requires": [
            "c8_chain_took_board"
          ],
          "forbids": [
            "c8_chain_cut_clean",
            "c8_chain_scarlet_cut"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_opt_chain_scarlet": {
      "id": "c8_opt_chain_scarlet",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "断口猛地弹开，拖船外壳被扫出一道白痕，漆皮当场翻卷。它一步没退，横过船身，把浮标死死挡在联合射线前。\n第七段全暗。",
      "next": "c8_214",
      "sceneIf": [
        {
          "scene": "shot_c8_tug_cuts_chain",
          "requires": [
            "c8_chain_scarlet_cut"
          ],
          "forbids": [
            "c8_chain_cut_clean",
            "c8_chain_took_board"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_214": {
      "id": "c8_214",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "反馈脉冲顺着接收机馈线倒灌回来。渡鸦号舷侧检修盖板轰一声崩飞，连带索挂在外面乱甩。\n机库震动把一名甲板工掀下挂梯，人摔在钢板上，右肩当场抬不起来。",
      "onEnter": [
        {
          "type": "flag",
          "key": "anchor_chain_broken_once",
          "value": true
        },
        {
          "type": "flag",
          "key": "ship_damage_high",
          "value": true
        }
      ],
      "next": "c8_215"
    },
    "c8_215": {
      "id": "c8_215",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "system",
      "text": "广播：第七段失联。接收机馈线温度超限，写功率保留。舰内气密正常，无泄漏。各舱立即报人数，重复，各舱报人数。",
      "next": "c8_216"
    },
    "c8_216": {
      "id": "c8_216",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vester",
      "text": "“零点前十八分钟，第七段失效。人为操作，计划脚本尚未触发。”维斯特念完，笔尖在纸带上一点。\n“提前干预的时刻也齐了。很好。这一组，完整保留。”",
      "next": "c8_217",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_took_board"
          ],
          "text": "“零点前五分钟，第七段失效。灰鸢回收键板，多耗四分钟。”两个时刻并排放着，“计划脚本尚未触发。谁先动、用了多久，都在这儿。”"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "“零点前九分钟，第七段失效。进场比原计划晚九分钟，脚本尚未触发。”维斯特在纸带上添了一行，“差值一并保留。”"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "“零点前十四分钟，第七段失效。灰鸢回收键板，多耗四分钟。”两个时刻并排，“计划脚本尚未触发。这一笔，单列。”"
        }
      ]
    },
    "c8_217": {
      "id": "c8_217",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“我们这一手被他记进表了。他自己先抽这段的记录，也压在下面。”诺瓦指尖点住更早那列时间戳，“是他先动的，顺序改不了。”\n她切进环舱：“铎兰，还能写几次？”",
      "next": "c8_218"
    },
    "c8_218": {
      "id": "c8_218",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“一次。馈线还烫，等凉回限内才准接。”那头哐当掉了件工具，他不耐烦地踢开。\n“现在谁也别给它送电。断口在穿舱段，伸爪子进去补都够不着。”",
      "next": "c8_219"
    },
    "c8_219": {
      "id": "c8_219",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "两架联合截击机缩回内线，机头不再压来。管制席用明码吐出一串编号，随即掐成静默。\n赤垣拖船停在断口外侧，船身横着，像一道焊在航道上的门闩。",
      "next": "c8_220"
    },
    "c8_220": {
      "id": "c8_220",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "断头擦过灰鸢挂钩，刮掉一条漆，钩体没变形；切割钳已经飘出视野，只剩个小黑点。\n夜枭收到右侧，探测臂折回收拢位，臂尖掉漆的地方在近光里发白。两机开始核对回舰航迹。",
      "next": "c8_221",
      "variants": [
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "键板卡死在灰鸢背包夹层，切割钳收回挂架，挂钩没变形。\n夜枭收到右侧，刚才扶缆的左机械手掌擦掉一块漆；右侧三联镜头缩在护罩后。两机开始核对回舰航迹。"
        },
        {
          "requires": [
            "c8_chain_scarlet_cut"
          ],
          "text": "赤垣拖船的断缆记录还在回传，数据一格一格往接收机里掉。灰鸢那口切割钳没出手，仍原样挂在随行挂架上。\n夜枭收拢到右侧，两机核对回舰航迹，把断口外侧的位置让给拖船。"
        }
      ]
    },
    "c8_221": {
      "id": "c8_221",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“挂钩没变形，钳子丢了。”薇拉报完，镜头往回一收，“先回舰。十八分钟，我把刚才那些点拼成接缝图。”",
      "next": "c8_222",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_scarlet_cut"
          ],
          "text": "“灰鸢，钳子没出手，回舰交给地勤收。”入口标牌亮起，“先接冷却管，九分钟后进段。接缝图用带回来的点拼。”"
        },
        {
          "requires": [
            "c8_chain_scarlet_cut"
          ],
          "text": "“灰鸢，钳子没出手，回舰交地勤收。”入口标牌亮起，“十八分钟，拼齐接缝图再进段。”"
        },
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_took_board"
          ],
          "text": "“挂钩能用，钳子收住了。”入口标亮，“先接冷却管，只剩五分钟。接缝图我用带回来的点接着拼。”"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "“挂钩能用，钳子丢了。”入口标亮，“接冷却管，九分钟后再进段。接缝图用带回来的点接着拼。”"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "“挂钩能用，钳子收好了。”计时屏圈出回收键板的时刻，“多花四分钟，冷却等待还剩十四。回去拼图。”"
        }
      ]
    },
    "c8_222": {
      "id": "c8_222",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“回收两机，机库加压。”伊芙娜切进全舰广播，“第七段旧登记解除，下一趟本舰领航。各舱照原分工，十八分钟后进段。”",
      "next": "c8_250",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_took_board"
          ],
          "text": "“回收两机，机库加压。第七段旧登记解除。”她卡着秒表报时，“各舱按原分工，五分钟后再进段，一秒不等。”"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "“回收两机，机库加压。第七段旧登记解除。”她卡着秒表报时，“各舱按原分工，九分钟后再进段。”"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "“回收两机，机库加压。第七段旧登记解除。”她卡着秒表报时，“各舱按原分工，十四分钟后再进段。”"
        }
      ],
      "nextIf": [
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "next": "c8_300"
        }
      ]
    },
    "c8_250": {
      "id": "c8_250",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "左舷观景廊是渡鸦号最冷、也最空的一截。脚下就是加强肋，靴底一落，回声顺着地板往前跑。\n窗框内侧结着一圈薄霜。谁把手掌按上去，留下个湿印子，过几秒又冻硬回来。",
      "next": "c8_251"
    },
    "c8_251": {
      "id": "c8_251",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "热水台前弯着四个人。队尾那位腋下夹着空搪瓷杯，怀里搂一床医务舱借来的毯子，边角一块碘酒印怎么洗都发黄。\n水流细得可怜，接满一杯，队才往前挪半步。",
      "next": "c8_252"
    },
    "c8_252": {
      "id": "c8_252",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "机库摔下来的甲板工占着长椅一头，右胳膊吊在绷带架里，正用左手一点一点把杯子往膝盖上挪。\n旁边那位干脆替他按着杯盖，另一只手还扶着他的肘。",
      "next": "c8_253"
    },
    "c8_253": {
      "id": "c8_253",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“搁桌上，别拿一只手跟杯盖拼命。”铎兰托住杯底，“洒了算我的，我擦。”\n他低头在工具袋里掏：“找个夹子卡椅边，省得你一直端着，胳膊不酸？”",
      "next": "c8_254"
    },
    "c8_254": {
      "id": "c8_254",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "一只弹簧夹从工具袋底摸出来，咔、咔试了两下，夹在长椅边沿。杯子往里一塞，稳了，就是歪着脖子。",
      "next": "c8_255"
    },
    "c8_255": {
      "id": "c8_255",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦从餐厅那头晃过来，腋下夹着一只瘪罐头，橙红夹克口袋里插满数据卡，手里还晃着把改锥。\n走近了，她先扭头看窗外的灯，第二眼才落到人身上。",
      "next": "c8_256"
    },
    "c8_256": {
      "id": "c8_256",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“补给那天剩的桃罐头。铁皮瘪了，里头没漏。”诺瓦把改锥插回口袋，“压柜子里好些天，今天开了大家分。”\n她朝铎兰一摊手：“钳子呢？这圈边咬死了，改锥撬不动。”",
      "next": "c8_257"
    },
    "c8_257": {
      "id": "c8_257",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“改锥一打滑，盖子能飞人脸上，今天可没医务舱空床。”铎兰手伸进工具袋，摸到一半停住，“机库那把切割钳，刚跟着灰鸢喂了太空。”\n他换了个兜翻：“找个近手的。”",
      "next": "c8_258",
      "variants": [
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "“改锥一打滑，盖子能飞人脸上。”铎兰翻着工具袋，“机库切割钳跟灰鸢回来了，地勤正收，别为一罐桃子去催命。”\n他换个兜：“我找样近手的。”"
        },
        {
          "requires": [
            "c8_chain_scarlet_cut"
          ],
          "text": "“改锥一打滑，盖子能飞人脸上。”铎兰翻着工具袋，“那把切割钳没开张，随灰鸢回了机库。地勤正收，别去催。”\n他换个兜：“我找样近手的。”"
        }
      ]
    },
    "c8_258": {
      "id": "c8_258",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "摊了摊手，他干脆把左前臂那只铜色义肢伸进工具袋，翻了半天，拎出一把没柄的旧扳手。\n罐头抵在长椅横梁上，他一点一点压着撬边，铜手指敲得铁皮当当响。",
      "next": "c8_259"
    },
    "c8_259": {
      "id": "c8_259",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“慢点，毯子垫在下头。”诺瓦伸手扶住罐头，“糖水浇一毯子，晚上谁坐这儿谁粘裤子。”\n盖子翘起一条缝，她探头一数：“开了。五块，个头不小。”",
      "next": "c8_260"
    },
    "c8_260": {
      "id": "c8_260",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "罐头蹲在长椅正中，五块黄桃泡在糖水里，罐壁还挂着水珠。最上面那块碎了，边角塌着，泡得发软。\n几个人围了一圈，眼睛都盯着，手却都背在身后。",
      "next": "c8_261"
    },
    "c8_261": {
      "id": "c8_261",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“一人一块。碎的也占一个名额，别嫌。”铎兰把罐头往中间推了推，“先拿。盯久了桃子也不会自己长腿。”",
      "next": "c8_262"
    },
    "c8_262": {
      "id": "c8_262",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉蹲在长椅边，目光把每块黄桃比了一遍，最后叉走最小的那块。咬下去，慢慢嚼完，把勺子放回罐里，脸上什么也没写。",
      "next": "c8_263"
    },
    "c8_263": {
      "id": "c8_263",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦盯着她的勺子：“你又挑最小的。这儿没人拿尺子量配给，想吃哪块拿哪块。”\n勺子点了点旁边那块：“大的也软了，尝尝？”",
      "next": "c8_264"
    },
    "c8_264": {
      "id": "c8_264",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这块先吃完。”薇拉看了眼她指的那块，认真记下，“下一罐，我拿大的。”",
      "next": "c8_265"
    },
    "c8_265": {
      "id": "c8_265",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“说好了，下一罐最大的给你留着。”铎兰低头瞅罐底，“剩这块碎的搁这儿。谁还饿就下勺子，别不好意思，也别倒。”",
      "next": "c8_266"
    },
    "c8_266": {
      "id": "c8_266",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "罐头盖扣回原样，压在长椅一角。铎兰转身摸出那只开胶的旧靴子，拿机库顺来的垫片胶往鞋底糊，厚厚一层，挤出白边。",
      "next": "c8_267"
    },
    "c8_267": {
      "id": "c8_267",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这层太冷，胶粘不住。”薇拉把胶管标签转向他，指尖点在第三行，“至少零上五度，压三十分钟。你抹这么厚，一碰就滑。”",
      "next": "c8_268"
    },
    "c8_268": {
      "id": "c8_268",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰低头看了半天标签：“修了十四年船，今天让一管胶给办了。”\n“先压着。回来挪到暖和处，五度以上再计时三十分钟。这鞋今晚别上脚。”他把靴子摆正，“养护时间你帮我记一嘴，我忙起来准忘。”",
      "next": "c8_269"
    },
    "c8_269": {
      "id": "c8_269",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "靴子压在长椅脚边，鞋跟朝天。养护计时还没开头，铎兰在胶管标签上划了个记号，等回暖处再算。\n他坐回椅子里，把手拢进袖口，望着窗外那排灯，眼皮越来越沉。",
      "next": "c8_270"
    },
    "c8_270": {
      "id": "c8_270",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“猜个先后。窗外这六个目标，谁下一个动？”诺瓦搓着杯壁，指尖在窗上点了一圈，“我押联合那两架截击机，队形刚松过一口气。输的明天包洗热水台。”",
      "next": "c8_271"
    },
    "c8_271": {
      "id": "c8_271",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“赤垣拖船。刚才横过来那下，主推口一直没熄，随时能走。”",
      "next": "c8_272"
    },
    "c8_272": {
      "id": "c8_272",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“晚了。它刚才就已经动了。”诺瓦朝窗外抬抬下巴，啪地合上本子，“这笔记我赢。热水台留给你，明天记得多接两壶。”\n她偏过头去看下一盏灯，不接你瞪过去的眼神。",
      "next": "c8_273"
    },
    "c8_273": {
      "id": "c8_273",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "窗外那排灯里，赤垣拖船果然先动了。船头慢吞吞又扭两度，停住。\n诺瓦在本子上划下一道，没写名字，笔尖得意地敲了两下。",
      "next": "c8_274"
    },
    "c8_274": {
      "id": "c8_274",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“七枚，全暗。”薇拉盯着第七段那片黑，“我数过三遍。还想再数一遍。”",
      "next": "c8_275"
    },
    "c8_275": {
      "id": "c8_275",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“那就数。顺便替我听一耳朵广播。”铎兰往椅背上一靠，闭眼，“我合半分钟眼。水还有就赶紧喝，待会儿一忙，剩半杯都是凉的。”",
      "next": "c8_276"
    },
    "c8_276": {
      "id": "c8_276",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“校准船还在收我们的姿态和发射记录，一分钟都没断。”诺瓦扫了眼终端，“刚才那十几分钟，也在里头。”\n终端被她倒扣在膝头：“工作说完了。”",
      "next": "c8_277"
    },
    "c8_277": {
      "id": "c8_277",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“让它收。”铎兰抬了抬空罐头，“我们分了五分钟桃子。这一条，也让它收个全乎的，回去慢慢馋。”",
      "next": "c8_278"
    },
    "c8_278": {
      "id": "c8_278",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "廊道尽头，伊芙娜端着杯子站了一会儿。没坐，先看表，又挨个看窗外六条船的位置。杯里的水还没凉，她就把杯子放下了。",
      "next": "c8_279"
    },
    "c8_279": {
      "id": "c8_279",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“还有十二分钟，机库到位。”伊芙娜抬眼报时，“两机地面准备，挂件复检。薇拉，进段前交接缝图，关键读数另列三行。”",
      "next": "c8_280",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_took_board"
          ],
          "text": "“还有四分钟，机库同步准备。”她报时，“飞行员就位后接着复核。薇拉，把算好的接缝图先交来。”"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "“六分钟，机库同步准备。”她报时，“飞行员一就位就复核。薇拉，算好的接缝图先拿来。”"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "“十分钟，机库到位。”她报时，“两机准备，挂件复检。薇拉，算好的接缝图先交。”"
        }
      ]
    },
    "c8_280": {
      "id": "c8_280",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜走得很快。硬靴底踩上这种地板该是一串响，她偏偏把脚跟压着，只放出半截声音，人已经拐过廊角。",
      "next": "c8_281"
    },
    "c8_281": {
      "id": "c8_281",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "廊道里的人陆陆续续散了。有人往机库赶，有人回住舱翻厚衣服。长椅上只剩那只罐头盒、两床毯子，还有一团没散尽的热气。",
      "next": "c8_g01"
    },
    "c8_g01": {
      "id": "c8_g01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "靠墙的暖气立管上搭着三只袜子和一副手套，刚洗过，袜口、手套边都用线头缝了各自的记号，怕拿混。\n管子烫手。袜子滴下的水顺着墙根走，在踢脚线上积出亮晶晶一小条。",
      "next": "c8_g02"
    },
    "c8_g02": {
      "id": "c8_g02",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "热水台前，一个地勤两手各端一只杯子占着位置。后面的人等得冒火，指节在台面上嗒嗒敲。\n前头那位回头解释，两只杯子都是替别人接的。",
      "next": "c8_g03"
    },
    "c8_g03": {
      "id": "c8_g03",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“两杯没事，报一声替谁接的。”铎兰往队尾让了半步，“接满就送，别站这儿把两杯都晾成凉水。”",
      "next": "c8_g04"
    },
    "c8_g04": {
      "id": "c8_g04",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "地勤报了个名字，后头排队的人肩膀一松，火气散了，把杯子往前挪了挪。\n热水台咕噜一声烧开，白汽腾起来，糊住半面舷窗。",
      "next": "c8_g05"
    },
    "c8_g05": {
      "id": "c8_g05",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "吊着胳膊的甲板工挪到薇拉对面坐下，用那只完好的左手在她头发的高度横着一比。手比得不太准，意思很清楚：左边那一绺长出来了。",
      "next": "c8_g06"
    },
    "c8_g06": {
      "id": "c8_g06",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“自己剪。四十天一次，用量尺旁边那把小剪子。”薇拉捻了捻左侧长绺，“这绺特意留的，挡不到视线。剪完拿它一比，就知道歪没歪。”",
      "next": "c8_g07"
    },
    "c8_g07": {
      "id": "c8_g07",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“后脑那块，我看得见。”诺瓦伸手比了比范围，“要不要我顺手修平？两分钟。”\n剪子还在桌上，她没碰，等薇拉开口。",
      "next": "c8_g08"
    },
    "c8_g08": {
      "id": "c8_g08",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“不用，谢谢。”薇拉把手放下来，“有人拿着剪刀站我背后，这事我做不了。”\n“头发我自己来。”",
      "next": "c8_g09"
    },
    "c8_g09": {
      "id": "c8_g09",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“好。”诺瓦没多问，把一面巴掌大的小镜子递过去，“盥洗室那面的。照完挂回去，明早还一队人等着挤。”",
      "next": "c8_g10"
    },
    "c8_g10": {
      "id": "c8_g10",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉侧过身，借小镜子和窗玻璃两层反光看后脑。看清那块边缘，合上镜子递还：“看到了，谢谢。”",
      "next": "c8_g11"
    },
    "c8_g11": {
      "id": "c8_g11",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "吊胳膊的甲板工把左手搭上膝盖，摊开三根手指，又慢悠悠收回一根。冲薇拉一抬下巴：来一局？",
      "next": "c8_g12"
    },
    "c8_g12": {
      "id": "c8_g12",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_finger_game",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两人同时亮手指，谁喊的数正好等于两边指头之和，谁赢。薇拉连报四局，一局没中。\n甲板工把完好的左手收了又摊，摊了又收，等她再来。",
      "next": "c8_g13",
      "presentationScene": "ship_rail"
    },
    "c8_g13": {
      "id": "c8_g13",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_finger_game",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“等等。你每次出三根，肩膀先动。”薇拉盯住他的左手，往后靠了靠，“再来。”",
      "next": "c8_g14",
      "presentationScene": "ship_rail"
    },
    "c8_g14": {
      "id": "c8_g14",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她又输两局，随后连扳四局。甲板工用左手直拍膝盖，拍到痛处，嘶了一声，又笑得直抽气。\n诺瓦在旁边悄悄记了笔账，被问起就把纸一翻，说还差最后一局再算。",
      "next": "c8_x20"
    },
    "c8_x20": {
      "id": "c8_x20",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "廊道尽头的计时器冷冰冰报数：距进段九分钟。没人起身，大家照轮休表继续窝着，热水队伍往前挪了一格。",
      "next": "c8_g15",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_took_board"
          ],
          "text": "计时器报数：距进段三分钟。最后一批机师把杯中水一口灌净，拎着外套往机库赶，热水台让给接班的地勤。"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "计时器报数：距进段四分钟。机师们把剩水灌净，杯子往台上一搁，边走边套外套，热水台留给地勤。"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "计时器报数：距进段七分钟。没人提前动，轮休表照旧，热水队伍又往前挪了一格。"
        }
      ]
    },
    "c8_g15": {
      "id": "c8_g15",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "扬声器滋啦一声通了电，有人接上播放器，塞进一盘边角磨白的旧磁带。带子早被拉长，第一首歌从头到尾拖半拍，副歌那两句糊成一锅粥，照样有人跟着晃腿。",
      "next": "c8_g16"
    },
    "c8_g16": {
      "id": "c8_g16",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“又把这盘翻出来了，上一任通讯兵留的。”诺瓦跟着慢半拍的副歌轻轻哼，“个个都说该修，没一个动手。结果全船把这一版慢的，唱得比原调还熟。”",
      "next": "c8_g17"
    },
    "c8_g17": {
      "id": "c8_g17",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“电机转速正常，压带轮磨平了，带子在打滑。”薇拉侧耳听了两小节，“换个轮子，音高就能回来。”",
      "next": "c8_g18"
    },
    "c8_g18": {
      "id": "c8_g18",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“你先别惦记那只轮子。”诺瓦抿着嘴笑，“真修好了，我们全船还得从头学唱，多费嗓子。”",
      "next": "c8_g19"
    },
    "c8_g19": {
      "id": "c8_g19",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "第二首放到一半，扬声器咔嚓断了，舰桥要这条线传话。\n廊道安静下来，只剩暖水管滴答、滴答，和那扇结满霜花的窗。",
      "next": "c8_282"
    },
    "c8_282": {
      "id": "c8_282",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉没跟着散。她抱着罐头坐到最里面那张长椅，紧贴窗边。玻璃上有一道从里往外划的细痕，窗外正对第七段，黑得像一口井。",
      "next": "c8_283"
    },
    "c8_283": {
      "id": "c8_283",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "罐盖掀开，勺子探进去，把最后那块碎黄桃连糖水一并挖出来，送进嘴里。一滴糖水顺着勺沿滑下，落在手背的白胶布上。",
      "next": "c8_284"
    },
    "c8_284": {
      "id": "c8_284",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“最后那块我也吃了。”薇拉把空罐放在膝上，顿了顿，“还没吃够。”",
      "next": "c8_285"
    },
    "c8_285": {
      "id": "c8_285",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“还想要什么？”你把杯子搁到窗台上，转过身，“说出来听听。”",
      "next": "c8_286"
    },
    "c8_286": {
      "id": "c8_286",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我要飞进去。探测那趟给我。”薇拉捏着勺子，指节停在罐沿，“夜枭能把图量齐。我也想自己去。”",
      "next": "c8_287"
    },
    "c8_287": {
      "id": "c8_287",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "勺子搁在空罐沿上，叮一声。薇拉两手压着膝盖，坐得笔直，等你开口。\n窗外第七段黑得像被谁用刀挖走，只有锚点还亮着一粒冷光。",
      "next": "c8_288"
    },
    "c8_288": {
      "id": "c8_288",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“听见了。到了机库，申请你亲口交给主管。我站你旁边。”",
      "next": "c8_289"
    },
    "c8_289": {
      "id": "c8_289",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“好。”指节在长椅边缘敲了两下，“回来以后，这儿也留给我吧。第三节，靠窗这半边。”",
      "next": "c8_290"
    },
    "c8_290": {
      "id": "c8_290",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“铎兰还拿这半边粘鞋呢。胶味三天散不掉。”",
      "next": "c8_291"
    },
    "c8_291": {
      "id": "c8_291",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“鞋粘好，他就穿走了。”她看了眼那条长椅，“第三节，靠窗。我回来还坐这儿。”",
      "next": "c8_292"
    },
    "c8_292": {
      "id": "c8_292",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她伸手把你的杯子转过去，指腹在杯沿缺口上停住，又举起自己的杯子对灯照了一遍。\n两只杯子换了位，完好的那只推到你手边。",
      "next": "c8_293"
    },
    "c8_293": {
      "id": "c8_293",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这缺口会磕牙。”破口转了半圈，朝向里侧，“先用我的。柜子里有新的，记得换。”",
      "next": "c8_294"
    },
    "c8_294": {
      "id": "c8_294",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "有豁口的那只收在她膝头，两手圈着，拇指刚好堵住破口。",
      "next": "c8_295"
    },
    "c8_295": {
      "id": "c8_295",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "窗外六条船的航行灯在玻璃上排出两行，红点挪得很慢。\n薇拉领口滑出那只秒表，表盘上，指针死在原处。",
      "next": "c8_296"
    },
    "c8_296": {
      "id": "c8_296",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“它一直停着，我每天看一眼。”她把秒表按回领口，“确认它还没走。”\n指腹在表壳上蹭了一下：“哪天想让它走，我自己上发条。”",
      "next": "c8_297"
    },
    "c8_297": {
      "id": "c8_297",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“进段以后，接缝对不上就喊停。”她看着你，“给我三秒核算。算完我答你。”",
      "next": "c8_298"
    },
    "c8_298": {
      "id": "c8_298",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“等你三秒。三秒一到，我按自己的判断走。你别嫌我快。”",
      "next": "c8_299"
    },
    "c8_299": {
      "id": "c8_299",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“够了。”薇拉把勺子收回罐头盒，站起身，“走吧，机库在叫。”",
      "next": "c8_300"
    },
    "c8_300": {
      "id": "c8_300",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "system",
      "text": "广播：第三小队，三号机库，两机地面准备。加压完成，挂件复检进行中，距进段五分钟。",
      "next": "c8_301",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write",
            "c8_chain_took_board"
          ],
          "text": "广播：三号机库，两机回收后三分钟，地面复检完成。第三小队飞行员登机，距进段两分钟。"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "广播：三号机库，两机回收后七分钟，地面复检完成。第三小队飞行员登机，距进段两分钟。"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "text": "广播：第三小队，三号机库，两机地面准备。加压完成，挂件复检进行中，距进段五分钟。"
        }
      ]
    },
    "c8_301": {
      "id": "c8_301",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "机库加压完毕，气压表的针顶在绿区。灰鸢停二号位，左肩牵引钩空着；夜枭占三号位，侦测翼按复检指令张开。\n回收后的并行地面作业刚收尾，改装件和挂件全压在签过字的清单上。飞行员逐项确认，随后登机。",
      "next": "c8_302"
    },
    "c8_302": {
      "id": "c8_302",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "地勤把侦测翼锁扣复检表举到薇拉眼前。第四扣刚才卡过，现已排正。\n她不让签字，要求再开合一次。翼片咬合，指示灯转绿。机库主管在对应格划了核准。",
      "next": "c8_303"
    },
    "c8_303": {
      "id": "c8_303",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三块镜片擦得发亮。验收时薇拉指住第二块边缘，让地勤停手。她要核那道旧碰伤和补偿记录。痕迹还在，位置对得上。",
      "next": "c8_304"
    },
    "c8_304": {
      "id": "c8_304",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“长焦能用。红外会留一道固定偏移，补偿值写进当班记录，明天交接一起说。”\n她扫了眼右腿：“外侧空壳照旧，不往上面加东西。”",
      "next": "c8_305"
    },
    "c8_305": {
      "id": "c8_305",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "地面作业单上记着后座减重：数据柜已卸，清空的记录匣固定到位。\n两名地勤在吊装栏和锁固栏签完名。薇拉沿柜边绕一圈，伸手试拉固定带，带扣纹丝不动。",
      "next": "c8_306"
    },
    "c8_306": {
      "id": "c8_306",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "灰鸢左肩下方挂好两具短程拦截器。弹药检查员念编号，你照着射控指示逐项核对。\n签完字，检查员瞥了眼肩板外沿那道浅痕，朝梯子抬下巴：可以上机。",
      "next": "c8_317"
    },
    "c8_307": {
      "id": "c8_307",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "机库角落的加热器上支着从厨房借来的大锅，锅底那圈黑怎么刷都像焊死的。\n面条和罐头菜在滚汤里翻，香味顺着维护灯照的过道散开，几个刚下架子的地勤已经开始咽口水。",
      "next": "c8_308"
    },
    "c8_308": {
      "id": "c8_308",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“排队，刚从架子上下来的先来，一人一勺。”铎兰左臂横在锅沿前，铜色义肢被蒸汽熏得发亮，“端着去旁边吃，别在这儿替我挡风。挡久了，我真派你再爬一趟。”",
      "next": "c8_309"
    },
    "c8_309": {
      "id": "c8_309",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "货箱和工具箱并成一排，垫平当桌。工具箱盖上的旧漆被碗底磨出一块亮痕，锁着的那格朝里。",
      "next": "c8_310"
    },
    "c8_310": {
      "id": "c8_310",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "空碗往箱盖上一墩，诺瓦斜眼看铎兰：“这回准放了？上回谁搁个水杯，你瞪了人家半班。”",
      "next": "c8_311"
    },
    "c8_311": {
      "id": "c8_311",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“放吧，箱盖比你们的手稳。”铎兰先捧起自己那碗，筷子在碗沿一磕，“吃，锅要凉了。”",
      "next": "c8_312"
    },
    "c8_312": {
      "id": "c8_312",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉目光落在箱盖锁孔上，端碗挪开，蹲到一旁搁在膝头。先抿两口汤，才低头吃面。",
      "next": "c8_313"
    },
    "c8_313": {
      "id": "c8_313",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "铎兰伸手压住那一角：“箱盖能放，锁孔这一圈空出来。蹲着吃也行，碗别挨着。油滴进去，明天谁开箱谁骂我。”",
      "next": "c8_314"
    },
    "c8_314": {
      "id": "c8_314",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“离锁孔十四厘米，碗口朝里，不会滴。”碗在膝上放稳，她抬眼看向诺瓦，“你别碰箱子就行。”",
      "next": "c8_315"
    },
    "c8_315": {
      "id": "c8_315",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“行，十四厘米归你守。”诺瓦笑着把碗挪远，“我站这边。洒了算我的，湿了算铎兰的。”",
      "next": "c8_316"
    },
    "c8_316": {
      "id": "c8_316",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "旁边地勤听见“十四厘米”，跟着笑出声，还把自己的碗往里挪了一点。\n薇拉抬头看了看他们，绷着的脸松开一点，低头继续吃面。",
      "next": "c8_h01"
    },
    "c8_h01": {
      "id": "c8_h01",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两个地勤从热水里提起漆桶，桶壁还滴着水。夜枭停在三号位，支架旁的地面位号磨掉了一截，露出底漆。\n趁常规维护的空隙，他们打算把这圈“3”补上。",
      "next": "c8_h02"
    },
    "c8_h02": {
      "id": "c8_h02",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "硬纸漏板边角泡过水，那个“3”的圆弧缺了一小块。两人蹲在漆桶边商量：照原样描，还是补圆。",
      "next": "c8_h03"
    },
    "c8_h03": {
      "id": "c8_h03",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“补圆。缺口是漏板坏的，别跟着它描。”铎兰蹲下看过旧漆痕，“这个3原本就是手画的，画它的人早下船了。”\n“漆调稠点，轮子天天从这儿拖。涂薄了，跑两趟又见底。”",
      "next": "c8_h04"
    },
    "c8_h04": {
      "id": "c8_h04",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "刷子递到薇拉手里。她把袖子往上卷两圈，蹲下，用刷尖沿着刮出的旧痕慢慢走了一圈。",
      "next": "c8_h05"
    },
    "c8_h05": {
      "id": "c8_h05",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“偏了一点五厘米。”刷子悬在半空，“要重画，得等这层干。等吗？”",
      "next": "c8_h06"
    },
    "c8_h06": {
      "id": "c8_h06",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“不等，认得出3就行。”铎兰瞟了一眼，“空下来再练。这笔先留着，刷子收好，别蹭新袖子上。”",
      "next": "c8_h07"
    },
    "c8_h07": {
      "id": "c8_h07",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_hangar_wrench",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "空碗摞成一摞，诺瓦朝工具板抬了抬下巴：“那把内六角谁用完没登记？标签还空着。”\n她点了点刚领面的地勤：“我押他，一锅碗。”",
      "next": "c8_h08",
      "presentationScene": "hangar"
    },
    "c8_h08": {
      "id": "c8_h08",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_hangar_wrench",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "工具板前，那地勤把内六角取下来看了看，又挂回原位，撕张标签写名字。\n笔用绳拴在板子上，绳长二十厘米，他攥着笔写了三遍才把名字写全。",
      "next": "c8_h09",
      "presentationScene": "hangar"
    },
    "c8_h09": {
      "id": "c8_h09",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_hangar_wrench",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“他补标签而已，没拿去用。”诺瓦说完自己先笑出声，“行，这锅我洗。”\n干布递向薇拉：“帮我擦。站远点，别又蹭上新漆。”",
      "next": "c8_h10",
      "presentationScene": "hangar"
    },
    "c8_h10": {
      "id": "c8_h10",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_v9_ch08_hangar_wrench",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "洗锅的地方在机库角上，水管只出冷水，锅底那圈黑得拿钢丝球硬刮。\n两人一个洗一个擦，中间隔只水桶，还有一句关于水温的争执。",
      "next": "c8_h11",
      "presentationScene": "hangar"
    },
    "c8_h11": {
      "id": "c8_h11",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“厨房借的，还回去得干净。下顿还想借呢。”诺瓦把锅翻面又搓一遍，“边这一圈你再擦擦，上回留了道印子，伙房记了半宿。”",
      "next": "c8_h12"
    },
    "c8_h12": {
      "id": "c8_h12",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“上回是隔壁班。”薇拉抹过锅沿，换块干布，“这回我擦三遍。你可以检查。”",
      "next": "c8_h13"
    },
    "c8_h13": {
      "id": "c8_h13",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦笑着拧干布，水珠砸在靴面上。三号位常规检查收尾，地勤把梯子搬回墙边。\n她朝那边抬手一挥，把布搭在锅沿。",
      "next": "c8_h15"
    },
    "c8_h15": {
      "id": "c8_h15",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "还锅时，伙房的人从箱底翻出一张面票，背面写的日期就是今天。\n那人举着票在门口问了一圈，没人认领，只好夹进值班本，等领票的回来。",
      "next": "c8_h16"
    },
    "c8_h16": {
      "id": "c8_h16",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“哦，寿星那碗面。”铎兰捏起票对灯看日期，“谁今天过生日？自己举手，别等我挨个认脸。”",
      "next": "c8_h17"
    },
    "c8_h17": {
      "id": "c8_h17",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "一个舱面兵把手举到半截又放下。他说本来不打算讲，讲出来就得请客。船上现在连包腌菜都算硬菜，请不起。",
      "next": "c8_h18"
    },
    "c8_h18": {
      "id": "c8_h18",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“欠着，等找着补给再请。”铎兰笑了一声，“今天先分这点饼干。”\n他朝维护灯边看：“找个能立住的东西，插上。”",
      "next": "c8_h19"
    },
    "c8_h19": {
      "id": "c8_h19",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "有人从加热器旁找来一根短焊条，拿胶带裹在饼干上，立在工具箱盖。\n又搬来一盏维护灯从侧面照。饼干影子被拉得老长，像一根点不着的蜡烛。",
      "next": "c8_h20"
    },
    "c8_h20": {
      "id": "c8_h20",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“寿星先吹，别忙讲话。”诺瓦把饼干摆正，“想讲两句也行。讲慢了，这块可有人先下嘴。”",
      "next": "c8_h21"
    },
    "c8_h21": {
      "id": "c8_h21",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉压低声音问：“祝词怎么说？我只会……祝你下一个考核周期顺利。”\n她看向举过手的舱面兵：“这句可以吗？”",
      "next": "c8_h22"
    },
    "c8_h22": {
      "id": "c8_h22",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“可以，听着还像回事。”最大那块饼干推到寿星面前，“我们平时就这一套，最大的归你。”\n他指了指维护灯：“灯吹不灭，对着影子吹。吃完收干净，别给下班的人留一地渣。”",
      "next": "c8_h14"
    },
    "c8_h14": {
      "id": "c8_h14",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“锅还了，灯留着。”铎兰把箱盖上的饼干渣扫进掌心，“收好东西，各归当班位子。谁落下扳手，明天自己来领骂。”",
      "next": "c8_v7_arrival",
      "nextIf": [
        {
          "requires": [
            "c8_chain_cut_clean"
          ],
          "next": "c8_317"
        },
        {
          "requires": [
            "c8_chain_took_board"
          ],
          "next": "c8_317"
        },
        {
          "requires": [
            "c8_chain_scarlet_cut"
          ],
          "next": "c8_317"
        }
      ]
    },
    "c8_317": {
      "id": "c8_317",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "机库主管核完最后一项复检，夹着出动表走到三号位前。\n薇拉跟过去，站到夹板旁，等最后一笔签字。",
      "next": "c8_318"
    },
    "c8_318": {
      "id": "c8_318",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“主管，我再确认一次：夜枭进内圈探测的申请。三条理由已交舰桥。两机编队照填，灰鸢长机，夜枭僚机。”\n笔接到手里：“探测那栏，请记上由我本人申请。”",
      "next": "c8_319"
    },
    "c8_319": {
      "id": "c8_319",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "夹板停在半空。两个蹲在起落架旁的地勤齐齐抬头，压缩机还在嘶鸣。\n几道目光从薇拉手里的笔挪到夹板，再挪到她左肩的白袖标上。",
      "next": "c8_320"
    },
    "c8_320": {
      "id": "c8_320",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "主管看了你一眼。签字笔在他指间转了一圈，笔帽还没拔。",
      "next": "c8_choice_wing"
    },
    "c8_choice_wing": {
      "id": "c8_choice_wing",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出动表第一行空着你的名字。探测位给谁，笔尖落下去就算数。",
      "choices": [
        {
          "id": "c8_wing_vera_probe",
          "label": "探测位给薇拉：夜枭进内圈量接缝，灰鸢在外圈掩护。接缝图由她亲手交。",
          "next": "c8_opt_wing_vera",
          "reaction": "她在“探测”栏写下自己的编号，把笔还给主管，咔一声按上笔帽。\n地勤翻页，开始念夜枭的挂件。她一条条答，比平时快，下一问还没落音就接上了。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "c8_wing_vera_probe",
              "value": true
            }
          ]
        },
        {
          "id": "c8_wing_swap",
          "label": "换位：灰鸢进内圈探测，夜枭守外线报敌情。灰鸢得逐点停住校核，测距航路时限从四十六分钟砍到二十分钟。",
          "next": "c8_opt_wing_swap",
          "reaction": "薇拉在出动表上圈出三个测点：“灰鸢按这个顺序走。误差上限两米，多绕一次就少测一个点。”\n她在图边补了一段修正短弧，推到你手里，转身去给舰桥近防报外线方位。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c8_wing_swap",
              "value": true
            }
          ]
        },
        {
          "id": "c8_wing_delegate",
          "label": "探测位给她，最后一步也给她：第二圈进不进，由她在座舱里拍板，舰桥只递数据。",
          "next": "c8_opt_wing_delegate",
          "reaction": "主管把出动表翻回来，问谁担这个责任。\n你答：“她担她那一趟，我担我这一趟，签两个名字。”\n薇拉把编号写在第二行，后面添了四个字：自行判断。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 2
            },
            {
              "type": "flag",
              "key": "c8_wing_vera_go",
              "value": true
            }
          ]
        }
      ]
    },
    "c8_opt_wing_vera": {
      "id": "c8_opt_wing_vera",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出动表抄送舰桥。短频里当场甩回两个字：“照办。”\n主管核过飞行员呼号，夹板塞进隔舱。",
      "next": "c8_321"
    },
    "c8_opt_wing_swap": {
      "id": "c8_opt_wing_swap",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出动表抄送舰桥。伊芙娜批回来：进段航线改单圈通过，接收机极化参数重排。",
      "next": "c8_321",
      "variants": [
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "出动表抄送舰桥。伊芙娜批复两机换位，接收机极化参数重排。进段仍按慢速方案走两圈：灰鸢第一圈逐点测距，第二圈跟船写入。"
        }
      ]
    },
    "c8_opt_wing_delegate": {
      "id": "c8_opt_wing_delegate",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "出动表上落了两个名字，抄送舰桥。伊芙娜批四个字：“权限照给。”\n末尾多画一道横线。",
      "next": "c8_321"
    },
    "c8_321": {
      "id": "c8_321",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "座舱盖弹开，机库维护灯切到最亮一档，白光照得装甲发青。\n两人各自爬梯上机。地勤在下面把氧气阀和束带逐一对扣，扣一声，报一声。",
      "next": "c8_322"
    },
    "c8_322": {
      "id": "c8_322",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“回来的时候，两台机各归各位。”铎兰站在架子下仰头，铜色左臂搭在梯架上，“别让我夜里守着空架子等人。”\n他挥了挥手：“行了，上机。”",
      "next": "c8_323"
    },
    "c8_323": {
      "id": "c8_323",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "机库开始泄压，舱压表一格一格往下掉，门口警示灯从琥珀翻成红。\n地勤撤进隔舱，隔着观察窗比了个拇指朝上的手势。两架机同时松刹车。",
      "next": "c8_350"
    },
    "c8_350": {
      "id": "c8_350",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "两架机从三号位弹出去，机库灯缩成一条细线。\n灰鸢向左压坡，夜枭向右展开。渡鸦号船身随后从两机中间碾过去，三号环在船尾拖出一条笔直的亮线。",
      "next": "c8_351"
    },
    "c8_351": {
      "id": "c8_351",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第七段一片黑。七枚浮标全灭，只剩金属弧面反着沧澜的白光。\n航道图上，本舰缩成一条没路标、没登记的线。",
      "next": "c8_352"
    },
    "c8_352": {
      "id": "c8_352",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“夜枭按表进内圈，第一圈只量，别贴接缝。”伊芙娜点过两机呼号，“灰鸢守外线，挡住联合。”\n“频道保持。听清就动。”",
      "next": "c8_353",
      "variants": [
        {
          "requires": [
            "c8_wing_swap",
            "c8_repair_slow_write"
          ],
          "text": "“灰鸢进内弧，第一圈取点，第二圈沿原点位跟船写入。”她把两条航迹分开，“夜枭守外线，报敌机和射线，近防归舰桥。”\n“测距航路二十分钟。一处报完，立刻走下一处。”"
        },
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢进内弧，逐点停住校核。”她把两条航迹分开，“夜枭守外线，报敌机和射线，近防归舰桥。”\n“测距航路二十分钟。一处报完，立刻走下一处。”"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "“夜枭第一圈取点，第二圈跟船写入。灰鸢守外线。”伊芙娜确认船速，“六成。漏点留第二圈补。舰桥跟着夜枭读数转。”"
        }
      ]
    },
    "c8_353": {
      "id": "c8_353",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "variants": [
        {
          "requires": [
            "c8_wing_swap",
            "c8_repair_slow_write"
          ],
          "text": "灰鸢沿第一圈逐点停住，用被动测距对旧图核对。夜枭守外线，截击机来向一露头就报舰桥。\n十分钟，灰鸢量完第一圈，沿第二圈把新测点喂给接收机。"
        },
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "灰鸢先入内弧。每到一个标点，收推力，等读数稳住，再报舰桥。夜枭三联镜头死盯外线。\n八分钟，接缝图拼全。二十分钟的测距航路啃掉八分钟。"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "渡鸦号六成航速绕行。夜枭把第一圈测点逐个交上来，灰鸢钉在外线。\n八分钟，船到第二圈入口，接收机跟着同一组测点转向。"
        },
        {
          "requires": [
            "c8_wing_vera_go"
          ],
          "text": "夜枭掠到第二枚浮标旁。薇拉先收外侧侦测翼，绕开一块翻转的断板，换短弧切进去。\n四分钟，第一圈量齐。灰鸢跟着改线守外侧，把截击机按在视界外。"
        },
        {
          "requires": [
            "c8_wing_vera_probe"
          ],
          "text": "夜枭第一个扎进段里，两片侦测翼展开，三块镜片依次扫过浮标外弧。灰鸢卡在它外侧。\n四分钟，第一圈测点齐了。接缝图钉上舰桥主屏。"
        }
      ],
      "text": "夜枭先入段，灰鸢卡在外弧。四分钟，第一圈测点齐活，接缝图钉上舰桥主屏，等写入。",
      "next": "c8_354",
      "sceneIf": [
        {
          "scene": "shot_c8_nightowl_inner_folded",
          "requires": [
            "c8_wing_vera_go"
          ],
          "forbids": [
            "c8_wing_swap",
            "c8_repair_slow_write"
          ]
        },
        {
          "scene": "shot_c8_graykite_inner",
          "requires": [
            "c8_wing_swap"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_354": {
      "id": "c8_354",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“接缝量到了。双缆断口偏三十厘米，两点间距比旧图短七百米。”标点甩上主屏，“写入拿这两个点作基准，后半段才接得上。”",
      "next": "c8_355",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢第二组数据收到，误差两米，边界已标进图。”镜头转开，“本舰按灰鸢测点调天线。我盯外线。”"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c8_nightowl_inner",
          "forbids": [
            "c8_wing_swap",
            "c8_wing_vera_go"
          ]
        },
        {
          "scene": "shot_c8_nightowl_inner",
          "requires": [
            "c8_repair_slow_write"
          ],
          "forbids": [
            "c8_wing_swap"
          ]
        },
        {
          "scene": "shot_c8_nightowl_inner_folded",
          "requires": [
            "c8_wing_vera_go"
          ],
          "forbids": [
            "c8_wing_swap",
            "c8_repair_slow_write"
          ]
        },
        {
          "scene": "shot_c8_graykite_inner",
          "requires": [
            "c8_wing_swap"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_355": {
      "id": "c8_355",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“联合护航舰压进来了，两条，内线拦阻队形。”诺瓦把外侧框进屏里，“赤垣三条货船围成弧。灰塔校准船头一回开了主推。”\n“都来抢写完以后的站位。浮标旁边快挤成码头早市了。”",
      "next": "c8_356"
    },
    "c8_356": {
      "id": "c8_356",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "校准船主推轻得几乎没读数，船头只偏十一度。航行灯全灭，频道里一声不吭，整条船挪到这一段外侧。",
      "next": "c8_357"
    },
    "c8_357": {
      "id": "c8_357",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vester",
      "text": "“干预项又多一笔。”维斯特从外线切入，“每行数据都挂你们的呼号。”\n“把接缝图交给我。剩下的我写，我能把这组记录接完整。”",
      "next": "c8_358"
    },
    "c8_358": {
      "id": "c8_358",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“先写完。报告以后再说。”伊芙娜切回指挥窄频，“接收机准备。我进接收舱。”",
      "next": "c8_359"
    },
    "c8_359": {
      "id": "c8_359",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "接收舱在舰桥后面，一扇窄门隔开。\n伊芙娜把左肩白袖标重新别正，坐进那张带束带的椅子，将领口往下拉开一寸。",
      "next": "c8_360"
    },
    "c8_360": {
      "id": "c8_360",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“接口挂上，我报三遍状态。第三遍结束自动锁定。”伊芙娜扣死束带，“指挥窄频留给我，普通呼叫转诺瓦。”\n“按接收机计时。到限就报。”",
      "next": "c8_361"
    },
    "c8_361": {
      "id": "c8_361",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_ivna_receiver",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第一遍。第二遍。第三遍。尾音落地，舱门灯由琥珀翻蓝，接口锁死。\n她肩膀往椅背里沉了半寸，指节还扣着扶手。",
      "next": "c8_362",
      "presentationScene": "battle"
    },
    "c8_362": {
      "id": "c8_362",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "shot_c8_ivna_receiver",
      "expression": "serious",
      "tone": "combat",
      "speaker": "system",
      "text": "广播：接收机进入写序列。第一刀后的回收、冷却和取点已耗二十二分钟，剩余写窗口十八分钟。馈线温度上限告警，全舰停止非必要用电。",
      "next": "c8_363",
      "variants": [
        {
          "requires": [
            "c8_wing_swap",
            "c8_repair_slow_write"
          ],
          "text": "广播：接收机进入写序列。测距航路剩十分钟，主环热限二十一分钟，按较早期限收束。剩余写窗口十分钟。全舰停止非必要用电。"
        },
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "广播：接收机进入写序列。测距航路剩十二分钟，主环热限十四分钟，按较早期限收束。剩余写窗口十二分钟。全舰停止非必要用电。"
        },
        {
          "requires": [
            "c8_repair_slow_write"
          ],
          "text": "广播：接收机进入写序列。主环热限剩二十三分钟，先于测距航路到限。剩余写窗口二十三分钟。全舰停止非必要用电。"
        }
      ],
      "presentationScene": "battle"
    },
    "c8_363": {
      "id": "c8_363",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "联合截击机第二次压上来，贴着灰鸢腹下钻过，高度压得极低。\n机头对准本舰背部的校时接收天线，正在下降。",
      "next": "c8_364"
    },
    "c8_364": {
      "id": "c8_364",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢压低，从中间切，把射界挡到船身外。”你拉死操纵杆，“夜枭留在接缝上，别跟过来。读数接着报。”",
      "next": "c8_365",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢守第三测点，左肩朝外，继续报数。”你稳住机身，“夜枭靠船背，报下切线。舰桥近防封住天线前面。”"
        }
      ]
    },
    "c8_365": {
      "id": "c8_365",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢横切进去，两架截击机被硬生生别开。一架从灰鸢腹下钻过，一发擦在本舰背部天线座旁，外壳削飞一块。\n天线没歪。",
      "next": "c8_c10",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "夜枭掠过舰背外侧，两架截击机来向投上主屏。近防短点射沿那两条线扫出去，硬逼对方分开。\n一发擦过天线座，外壳飞起一角。灰鸢在内弧收到新偏移量，重新咬住测点。"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c8_antenna_remote_defense",
          "requires": [
            "c8_wing_swap"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_c10": {
      "id": "c8_c10",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "被分开的两架没退。从灰鸢两侧重新拉起，一左一右夹死，硬把它往本舰外面挤。",
      "next": "c8_c11",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "分开的两架转向内弧，直扑灰鸢第三测点。夜枭在外线看见交叉，立刻把方位甩给舰桥。\n灰鸢测距刚稳住，挪位就得从头算。"
        }
      ]
    },
    "c8_c11": {
      "id": "c8_c11",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“我往船背靠，机身横在天线前。”你收拢灰鸢姿态，“它们还想打，先从我这儿过。”",
      "next": "c8_c12",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢不离测点，左肩迎着它们。”你盯死测距表，“夜枭沿船背走，交叉线报舰桥。近防先护天线，我把这一轮量完。”"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c8_antenna_defense",
          "forbids": [
            "c8_wing_swap"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_c12": {
      "id": "c8_c12",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢贴着本舰背鳍飞。两侧截击机把距离压到六百米，谁都没开第二发。\n频道里，写序列提示音一格一格往前顶。",
      "next": "c8_c13",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "夜枭沿船背换了两次高度，镜头死咬两架截击机。舰桥近防跟着报数转向。\n灰鸢把稳住的三点读数送出去，才挪向下一段短弧。"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c8_antenna_defense",
          "forbids": [
            "c8_wing_swap"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_c13": {
      "id": "c8_c13",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "keating",
      "text": "“渡鸦号，你们舰背那根接收天线正压在射线上。”基廷的专线信号清晰，“停写。我让截击机退出。最后一次。”",
      "next": "c8_c14"
    },
    "c8_c14": {
      "id": "c8_c14",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“写序列继续。”伊芙娜在指挥窄频里回得干脆，“灰鸢，位置稳住。再撑一分四十秒。”",
      "next": "c8_c15",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“写序列继续。”伊芙娜在指挥窄频里报时，“灰鸢，下一组测点还有一分四十秒。夜枭盯外线，近防跟你的方位走。”"
        }
      ]
    },
    "c8_c15": {
      "id": "c8_c15",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "一分四十秒，两架截击机切了三次，灰鸢就重复了三次同一个动作：把机身横到天线前，要打先撞我。\n第三次切进来，联合那架先退出了。",
      "next": "c8_c16",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "一分四十秒，灰鸢在第三测点钉住三次。截击机每次准备切入，夜枭就报下切角，舰桥近防提前封死那一线。\n最后一组距离回传，联合那架才退到外弧。"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c8_antenna_remote_defense",
          "requires": [
            "c8_wing_swap"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_c16": {
      "id": "c8_c16",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“一架退了。另一架还在我这边，带干扰吊舱。”薇拉盯着信号，“干扰开了。我能继续读，图上会缺一段。”",
      "next": "c8_c17",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“另一架对着灰鸢开干扰，我把位置送近防。”薇拉压着语速，“灰鸢，第三点可能断一下。原始读数先留住。”"
        }
      ]
    },
    "c8_c17": {
      "id": "c8_c17",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "干扰在接缝图上撕出一道空白，宽得能吞掉半个浮标。\n薇拉把探测臂转开，改吃被动信号，缺口甩给舰桥补。",
      "next": "c8_c18",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "干扰在灰鸢传回的图上撕开一道空白。夜枭仍在外线咬住干扰机，舰桥把上一轮旧图和灰鸢刚报的三个测点叠到一起。\n主屏上的缺口开始收窄。"
        }
      ]
    },
    "c8_c18": {
      "id": "c8_c18",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“接上了。旧图加刚才三个点，误差还在限内。”薇拉把夜枭稳在缝上，“继续写。我不换位置。”",
      "next": "c8_c19",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“舰桥用灰鸢三点补好了，误差两米内。”镜头死留外线，“干扰机再转我就报。灰鸢去下一点。”"
        }
      ]
    },
    "c8_c19": {
      "id": "c8_c19",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号舰背的接收天线转到位。第七段第一枚浮标咬住本轮新校时，旧值被新数覆盖，金属壳轻震一下。\n余下浮标接在同一序列后面，写入继续。",
      "next": "c8_366",
      "onEnterIf": [
        {
          "forbids": [
            "ev6_w8_spent"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w8_spent",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_consumed",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "bridge_write_restored",
            "ev6_w8_spent"
          ],
          "forbids": [
            "ev6_w8_bypass_burned"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w8_bypass_burned",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        }
      ]
    },
    "c8_366": {
      "id": "c8_366",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“读数没断，天线座零点二的偏移已补进计算。”薇拉骤然拔高音量，“灰鸢，右后有影子。别回头，往我这边走。”",
      "next": "c8_367",
      "variants": [
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢新数据已转接收机，天线座零点二的偏移也补进计算。”薇拉甩来一个方位，“右后有一架。沿标好的短弧走，我给距离。”"
        }
      ]
    },
    "c8_367": {
      "id": "c8_367",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "赤垣拖船横插进来，把联合第二发挡在自己外壳上。装甲添了一道白痕，船身猛地一晃。\n它没还击，炮口一直空着。",
      "next": "c8_368"
    },
    "c8_368": {
      "id": "c8_368",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "scarlet_voice",
      "text": "“拖船破了一个舱，人齐！”赤垣频道里夹着粗喘和电流杂音，“还能挡两次。第三次你们自己躲。”\n“别停，写你们的！”",
      "next": "c8_369"
    },
    "c8_369": {
      "id": "c8_369",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "接收机提示音一格一格往前推。接缝图上两条细线一道道咬合，后半段还敞着口。",
      "next": "c8_370"
    },
    "c8_370": {
      "id": "c8_370",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“一分二十秒。”铎兰死盯馈线，“三号环从第一刀算的热限，表没重开。”\n“按这个余量收尾。别再给我加功率。”",
      "next": "c8_371"
    },
    "c8_371": {
      "id": "c8_371",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "接缝合到最后一节。校准船天线齐刷刷转过来，开始写自己的校准序列。\n两组写入在同一个频道上迎面撞上。",
      "next": "c8_372"
    },
    "c8_372": {
      "id": "c8_372",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "nova",
      "text": "“他的校准来抢后半段了。”两列时间戳并排贴上，“我们领先四百毫秒。最后一枚谁先落数，记谁的时间。”\n她接通环舱：“还能再挤一点功率吗？”",
      "next": "c8_373"
    },
    "c8_373": {
      "id": "c8_373",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“没有了。再加，馈线就断。”铎兰嘴唇几乎贴住送话口，“抢最后那一节的读数。别动我的功率。”",
      "next": "c8_374"
    },
    "c8_374": {
      "id": "c8_374",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“夜枭，最后一节直接读。读到就报，不等图。”你把灰鸢压向右侧截击机，“右边我挡，别让它瞄见天线。”",
      "next": "c8_375",
      "variants": [
        {
          "requires": [
            "c8_wing_vera_go"
          ],
          "text": "“夜枭，最后一点你自己判断。缺什么直接说。”你把灰鸢横在右侧，“近防继续护天线。我守这里。”"
        },
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢去最后一点，读到直报舰桥。”你沿短弧压过去，“夜枭留外线，镜头盯接收天线和我后方。近防跟着你的报线走。”"
        }
      ]
    },
    "c8_375": {
      "id": "c8_375",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“读到了。末枚旧校时差十一毫秒，比图上小。”数甩出去，“接收机，取这个。现在。”",
      "next": "c8_376",
      "variants": [
        {
          "requires": [
            "c8_wing_vera_go"
          ],
          "text": "“接缝边有新碎片，贴过去来不及。我用刚才三点补。”薇拉报出结果，“末枚差十一毫秒。接收机，取数。现在。”"
        },
        {
          "requires": [
            "c8_wing_swap"
          ],
          "text": "“灰鸢数据包收到，末枚旧校时差十一毫秒。”薇拉接通转发，“原数送出。接收机，现在。”"
        }
      ]
    },
    "c8_376": {
      "id": "c8_376",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "system",
      "text": "广播：三号环舱，写序列完成，剩余写窗口四十秒。接收机转入冻结，四十秒后钳位。",
      "next": "c8_377"
    },
    "c8_377": {
      "id": "c8_377",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第七段第一枚浮标亮起，接着第二枚。亮得比原来慢，光也浅，写进去的是本舰自己的校时。",
      "next": "c8_378",
      "sceneIf": [
        {
          "scene": "shot_c8_beacons_relit",
          "requires": [
            "ev6_w8_spent"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c8_378": {
      "id": "c8_378",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "通道一开，三方同时往段里挤。联合两条护航舰走内线，赤垣货船贴外缘，校准船落在最外侧。\n渡鸦号带着两架机插到第七段中段，前面就是锚地核心区。",
      "next": "c8_choice_arrive"
    },
    "c8_choice_arrive": {
      "id": "c8_choice_arrive",
      "kind": "choice",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "接收机把这次校时握在四十秒钳位里。四十秒后，它会按此刻挂在舰上的登记发出去。三方都在等你这一句。",
      "choices": [
        {
          "id": "c8_arrive_concord",
          "label": "按联合登记发出去：校时进管制席的作业序列，回收条款同时归档。",
          "next": "out_ch8_concord",
          "reaction": "你报出联合登记号。诺瓦把它填进发送栏，留一份本舰回执，等管制席确认。",
          "effects": [
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_arrive_concord",
              "value": true
            }
          ]
        },
        {
          "id": "c8_arrive_scarlet",
          "label": "按矿区登记发出去：校时挂到外环调度席，这段以后由矿站自己维护。",
          "next": "out_ch8_scarlet",
          "reaction": "你确认外环调度席的登记。铎兰接通矿区频道，请那边核对接收机，再报一次站号。",
          "effects": [
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_arrive_scarlet",
              "value": true
            }
          ],
          "requires": [
            "c8_vote_scarlet"
          ]
        },
        {
          "id": "c8_arrive_spire",
          "label": "按公开登记发出去：整条重写署名“校准对照”，让这次失效变成一份公开记录。",
          "next": "out_ch8_spire",
          "reaction": "你确认公开整条记录。诺瓦核过附件，把自己的编号填进署名栏，按下发送。",
          "effects": [
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c8_arrive_spire",
              "value": true
            }
          ],
          "requires": [
            "c8_vote_spire"
          ]
        },
        {
          "id": "c8_arrive_ship",
          "label": "不进任何登记：校时留在本舰核心里，只对本舰亮，要谈就来船边谈。",
          "next": "out_ch8_neutral",
          "reaction": "你要求保留本舰使用。诺瓦撤下这一轮的对外登记，另存处置记录；先前已经发出的资料仍按原记录留在外面。",
          "effects": [
            {
              "type": "flag",
              "key": "c8_arrive_ship",
              "value": true
            }
          ]
        }
      ]
    },
    "out_ch8_concord": {
      "id": "out_ch8_concord",
      "kind": "chapterOutcome",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch8_concord",
      "continuesTo": "ch09",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch8_concord",
          "value": true
        },
        {
          "type": "flag",
          "key": "finale_ready",
          "value": true
        }
      ],
      "text": "联合作业序列号在最后四十秒落进接收机。渡鸦号停到内线，三号主环烧得发红，船上的人都还在。\n第七段校时进入联合登记，矿区的接收机照旧只能靠灯导航；回收条款随作业记录归档，日后要执行，还得在锚地日志上签字。\n接缝图留了副本，渡鸦号舰背天线座那零点二的偏移也记着补偿值。伊芙娜走出接收舱，手一时抬不起来。看见你，她还是说：“自愿那一栏，是我自己签的。”"
    },
    "out_ch8_scarlet": {
      "id": "out_ch8_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch8_scarlet",
      "continuesTo": "ch09",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch8_scarlet",
          "value": true
        },
        {
          "type": "flag",
          "key": "finale_ready",
          "value": true
        }
      ],
      "text": "外环调度席的登记号在第二十九秒进了接收机。第七段重新亮起来时，亮的是矿区维护的灯，联合登记表上这段还空着。\n渡鸦号贴在外缘，赤垣拖船卡在本舰和联合炮线之间，破掉的舱门还开着；联合两条护航舰停在原位，把这件事记成“待核实”。\n铎兰把工具箱留在薇拉手里，自己回了环舱；诺瓦的数据卡还剩一张；伊芙娜出接收舱后先问的，是矿区调时对不对。"
    },
    "out_ch8_spire": {
      "id": "out_ch8_spire",
      "kind": "chapterOutcome",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch8_spire",
      "continuesTo": "ch09",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch8_spire",
          "value": true
        },
        {
          "type": "flag",
          "key": "finale_ready",
          "value": true
        }
      ],
      "text": "第三十一秒，公开件送进三家队列。诺瓦的观察员编号署在上面，四分钟后灰塔把她从名册注销。她仍留在渡鸦号上，失效的数据卡收在颈绳里。\n第七段校时随整条重写记录公开。本舰的主动干预、维斯特先前的抽条以及各自时间戳都在“校准对照”公开件里，不能再被讲成一段原状未动的航道。\n三方都没撤。渡鸦号停在它们中间，本轮写入已完成，临时馈线退出写路，只留回读。"
    },
    "out_ch8_neutral": {
      "id": "out_ch8_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch08",
      "scene": "battle",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch8_neutral",
      "continuesTo": "ch09",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch8_neutral",
          "value": true
        },
        {
          "type": "flag",
          "key": "finale_ready",
          "value": true
        }
      ],
      "text": "最后十秒，本轮对外登记撤下，只保留本舰接收机使用新校时。第七段这一轮写入已经发生，先前发出的记录也还在各自收件方手里；三支舰队停住，等船上的答复。\n渡鸦号留在段中，舷侧检修盖板还挂在系留索上。三号环降回低档，铎兰守着已到高负荷限时的表，没把它拨回去。\n伊芙娜守接收舱，铎兰守环舱，诺瓦守记录。薇拉把工具箱固定在自己座位下，新的呼叫又一条条进来了。"
    },
    "c8_v7_arrival": {
      "id": "c8_v7_arrival",
      "kind": "dialogue",
      "chapter": "ch08",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号在外缘熄掉主推力，靠残余速度滑进锚地交通圈。沧澜的蓝色边缘压在屏幕下沿，第七段锚点的浮标排成一条弧，七枚里有四枚不亮了。",
      "next": "c8_02"
    }
  }
};

export default CHAPTER;
