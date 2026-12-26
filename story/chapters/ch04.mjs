// 钢翼盟约 — 第四章 · 校准（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 4,
  "id": "ch04",
  "nodeIdPrefix": "c4_",
  "title": "第四章 · 校准",
  "badge": "第四章",
  "status": "complete",
  "entry": "c4_01",
  "nextChapter": "ch05",
  "contentTarget": {
    "mainPathCjk": 14000,
    "note": "本轮口径：一条正常完整主干路径 ≥14,000 中文可读字符，目标区间 14,000–15,000（catalog.mjs 里 ch04 登记的 13,000 是旧目标，真实值以 contentActual 为准，由宿主整合时同步）。"
  },
  "contentActual": null,
  "decisions": [
    "c4_choice_box",
    "c4_choice_killorder",
    "c4_choice_trade",
    "c4_choice_word",
    "c4_choice_crew"
  ],
  "outcomeNodeIds": [
    "out_ch4_concord",
    "out_ch4_scarlet",
    "out_ch4_spire",
    "out_ch4_neutral"
  ],
  "scenes": [
    "orbit",
    "reactor",
    "hangar",
    "quarters",
    "commandroom",
    "medbay",
    "bridge",
    "battle",
    "shot_c4_receiver_detach",
    "shot_c4_receiver_empty",
    "shot_c4_shielded_arc",
    "shot_c4_buoy_cables",
    "shot_c4_pulse_hit",
    "shot_c4_pulse_cover",
    "shot_c4_key_four_parts",
    "shot_v9_ch04_reactor_arc",
    "shot_v9_ch04_quarters_cards"
  ],
  "companionMilestones": {
    "ivna": [
      "她是击杀令的目标，且是当众从薇拉嘴里听到原文的",
      "她要求薇拉不要替她决定，也要求主角不要把那张报价单签成她的名字",
      "接收机离机的值班记录由她签字，责任链写在明面上"
    ],
    "doran": [
      "指令接收机是他亲手拆下来的：手工锉过的卡箍、两颗非标螺栓；外部防护壳原样回装，壳里补了一块现裁的内盖",
      "他第一次为一个零件道歉——为一个他骂过的卡箍，因为那是有人为了护着那条腿磨出来的"
    ],
    "nova": [
      "把三边的开价写成一张两列的表，最后自己划掉灰塔那一行",
      "坚持先读队列，也坚持把绕过防拆电路的风险写进自己那一栏"
    ],
    "vera": [
      "主动要求把指令接收机从自己机体上拆掉、外部防护壳留在原地，并说清代价（失去空中诊断通道、安全处会少一个回执）",
      "在会议室当众念出击杀令原文，而不是让别人念",
      "说不清自己要什么，但明确说出不要什么，并且把「不要拿她换零件」说给伊芙娜听",
      "复位口令有了确定状态位：vera_word_used 或 vera_word_refused"
    ]
  },
  "endings": {},
  "outcomes": {
    "out_ch4_concord": {
      "chapter": "ch04",
      "title": "章末结果 · 进值班链",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "桥的钥匙挂进渡鸦号值班链，由伊芙娜保管，摘要在舰内留底。击杀令原文进了正式记录，落款是四个人的呼号。",
      "consequences": [
        "安全处的回收条款第一次出现在一份由舰上联署的记录里——它不再只是一张纸，但也有了一个可以拿来核对的对象。",
        "联合的护航艇没有开火，也没有离开。它只是把渡鸦号的舷号在管制频道里念了一遍，然后跟到了下一个航段。",
        "第五枚浮标活着，霜环航道剩下半条线；矿站的补给单在接收队列里排到了第一位。"
      ],
      "nextHook": "轴上的维修配额、半条航道和十四个矿站的存量，会在第五章碰头。",
      "continuesTo": "ch05",
      "continueHint": "第五章从「这条船还在联合序列里、纪录干净但有编号、必须替外环矿站跑一趟配给」继续。"
    },
    "out_ch4_scarlet": {
      "chapter": "ch04",
      "title": "章末结果 · 手抄一份",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "桥的钥匙随铎兰的零件船下了地面。矿站自己抄了一份，线由他们自己守；击杀令抄件顺着老频道传进外环。",
      "consequences": [
        "外环矿站第一次拿到一份带编号的回收条款，他们把它抄在食堂墙上，也抄进了下个月的公告。",
        "渡鸦号在联合的值班记录里留下了一次未回复的定向呼叫，安全处的收件栏空着。",
        "半条航线上多了一段没有编号的路标，是矿站用旧货舱门改的，只亮给认识的人看。"
      ],
      "nextHook": "把线交给矿站自己守之后，这条船下一次要往哪儿补给，答案不在图上了。",
      "continuesTo": "ch05",
      "continueHint": "第五章从「联合序列还在，但补给与航线都开始依赖外环矿站自己的办法」继续。"
    },
    "out_ch4_spire": {
      "chapter": "ch04",
      "title": "章末结果 · 当众晒账",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "桥的钥匙交到诺瓦手里，全份封进灰塔档案，摘要同时在三条频道公开。维斯特的实验从此得有人逐项核对。",
      "consequences": [
        "灰塔的记录里，渡鸦号从一个变量变成了一个有问号的名字；观测艇不再贴近，但每隔一段时间会重新校准一次距离。",
        "那四枚失效浮标的数据进了一条可供各方引用的公共索引，维斯特不能再声称那是无人观测的失败。",
        "渡鸦号自己的记录器里只剩摘要与一条备注：全份不在船上。"
      ],
      "nextHook": "公开了一半的锚链数据，会有人来对账，也会有人来销毁另一半。",
      "continuesTo": "ch05",
      "continueHint": "第五章从「数据已经公开一半、灰塔开始按自己的方式记录这条船」继续。"
    },
    "out_ch4_neutral": {
      "chapter": "ch04",
      "title": "章末结果 · 拆成四份",
      "route": "neutral",
      "routeName": "渡鸦号自己",
      "summary": "桥的钥匙拆成四份，四个同伴一人一份，凑齐才能用。三个外人都没摸到，舰上也没有完整备份。",
      "consequences": [
        "三方同时收到了同一条回绝：数据在船上，摘要在船上，谁要全份就上船来谈。",
        "击杀令的原文封在记录器里，四个人的呼号写在封条上；船上的人知道它在那儿，外面的人只知道它不存在。",
        "半条航道的账，这条船第一次是完全用自己的补给去还的。"
      ],
      "nextHook": "钥匙拆开容易，四份凑齐就得有人在同一个时间站在同一个房间里。",
      "continuesTo": "ch05",
      "continueHint": "第五章从「三方都被回绝、钥匙分成四份、船只能用自己的补给跑这趟配给」继续。"
    }
  },
  "nodes": {
    "c4_01": {
      "id": "c4_01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号贴着沧澜晨昏线飞完第九圈。\n主屏上的航迹排得比尺子还齐：左前四十公里，联合护航艇卡着间距，不进射界，也不让航路；右后十一公里，灰塔无人艇钉成一颗死钉；更远处，赤垣地面电台隔一会儿喊一嗓子，用的还是三年前就该注销的代号。\n三家都没开火。三家都没走。\n主循环压到最低，走道里只剩泵机和换气扇喘气。",
      "next": "c4_02"
    },
    "c4_02": {
      "id": "c4_02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“护航艇四十公里，观测艇十一，射程外。地面电台只报时。”伊芙娜把战术台拨到你面前，左手按住台沿。\n一张纸递过来：九小时，四枚浮标熄灭。\n“值班不变，两人一班。守位，谁也不许先动。”",
      "next": "c4_03"
    },
    "c4_03": {
      "id": "c4_03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“四枚，全算自己灭的？”你把纸单摆正，指尖点在‘熄灭’两个字上，“那我们守在这儿等什么？”",
      "next": "c4_04"
    },
    "c4_04": {
      "id": "c4_04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“第五枚。”诺瓦把屏幕转过来。三家跟踪者的方位旁列着失效间隔：一小时四十一分、一小时三十八分、一小时四十四分、一小时四十分钟。第三列只有一句：完整外壳，解算失效。\n“壳没坏，先坏的是算出来的路。灰塔管这叫校准。同一个错喂沿线七遍，第八遍灯就灭。”\n她点了点空列，指甲在玻璃上敲出一声轻响：“照这个速度，第五枚剩六小时。沧澜通外环，到时候只剩半条线。”",
      "next": "c4_05"
    },
    "c4_05": {
      "id": "c4_05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "开火以前，管制频道先响。客套话磨完，对面沉了两拍，跟踪器移了一格，停住。",
      "variants": [
        {
          "requires": [
            "out_ch3_concord"
          ],
          "text": "联合护航艇先开口，报完舷号，发来航道通告：建议渡鸦号四十八小时内进沧澜港区补给检修。末尾压着安全处收件章，红章盖得端正，签收栏空着，等你填编号。"
        },
        {
          "requires": [
            "out_ch3_scarlet"
          ],
          "text": "地面电台换了个人，一口气报完矿站存货，嗓子干得发沙。\n“剩半条就先用半条，别断在我们头上。”\n说完直接关机。频道里只剩另外两个跟踪器的载波声，一高一低，磨得人牙酸。"
        },
        {
          "requires": [
            "out_ch3_spire"
          ],
          "text": "观测艇先挪了一格，把一份时刻表推进你的接收队列：校准窗口排成行，末尾附一句，渡鸦号可自行决定留不留在窗口内。\n落款是灰塔观测局编号，没写名字。"
        },
        {
          "requires": [
            "out_ch3_neutral"
          ],
          "text": "三家都停在跟踪距离上，航路照旧堵着。\n频道里一直有低低的载波声，像有人贴着铁皮磨指甲。诺瓦伸手把音量拧小。"
        }
      ],
      "next": "c4_06"
    },
    "c4_06": {
      "id": "c4_06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“右舷三组主动扫描，三合一探测臂读数和跟踪表一致。”薇拉站在战术台右后方，两手背着。\n停了两秒，另一条时间线被她推到主屏正中：“这组信号，表上没有。”\n十一次单向信号，间隔最短十九分钟，最长两小时零六分。\n“收件的是夜枭右腿外侧接收机。原防护壳没动过，只收不发。”",
      "next": "c4_07"
    },
    "c4_07": {
      "id": "c4_07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“起始时间呢？第一枚灯灭之前，还是之后？”",
      "next": "c4_08"
    },
    "c4_08": {
      "id": "c4_08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“第一枚灭的时候，我当它是干扰。”薇拉顺着时间线往下看，指尖停在第一处断点，“十一次，一次没报。这条我补，写明是我压下的，连同当时的判断依据。”",
      "next": "c4_09"
    },
    "c4_09": {
      "id": "c4_09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "orbit",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“报告回来再补。”伊芙娜切进频道，“交接单上‘无需检查’是谁签的，先把人找出来。”\n“五分钟后下反应堆舱。你、铎兰、薇拉，把支路断电顺序认清楚。夜枭留三号机库，别给它通电。”",
      "next": "c4_r01"
    },
    "c4_r01": {
      "id": "c4_r01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "反应堆舱的震动从脚底顶上来。主回路在栅栏后转着冷蓝的光，检修道只容一人过，扶手上糊着薄油，一摸黏手。\n甲板中段那截加粗线缆干管，是全船唯一能把无线电彻底掐死的地方。盖板敞着，里面已铺好两层屏蔽套。\n夜枭在两层甲板外的三号机库，右腿还架在固定架上。这头断干净电，才能去那头动刀。\n薇拉距干管三步，双手背在身后，没碰旁边的工具箱。",
      "next": "c4_r02"
    },
    "c4_r02": {
      "id": "c4_r02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“拆掉右腿外侧接收机，原防护壳留下。”薇拉抬手指向通往机库的支路。\n“十一次信号，内容我无权看。安全处拿它给我下指令，我签了‘无需检查’收下，带上船。舰队接收机体时，一样没拿到检查权。”\n她把手收回来：“这一只，我不想再带着飞。”",
      "next": "c4_r03"
    },
    "c4_r03": {
      "id": "c4_r03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“拆掉以后，那条腿怎么查？原来的办法还走得通吗？”",
      "next": "c4_r04"
    },
    "c4_r04": {
      "id": "c4_r04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“补一块内盖，封住空出来的线缆口。空中诊断到此为止。”薇拉答得很快，“以后停机、开壳、拉硬线，外面还得有人接。交战中要查，夜枭只能原地等。”\n“另外，断开之后，安全处少一次回执。他们马上会知道。”\n指节抵在护栏上，她补完最后一句：“两件事我都算过。还是拆。”",
      "next": "c4_r05"
    },
    "c4_r05": {
      "id": "c4_r05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“看这儿。”铎兰蹲下，拿内六角敲了敲法兰螺栓，响声发闷，“支路从这头通到三号位右腿挂点，中间没有第二个接头。先在这头封死，才能去那边下刀。”\n“冷拆得停主循环。卸压加切割四十分钟，船跟着漂四十分钟。机库刀口离液压管八厘米，手一歪，整条腿换新。”\n他收起内六角：“带电拆我不干。防拆电路先报信，再烧箱子，手还在里头。还剩一条：登记人自己走交接流程，开锁。”",
      "next": "c4_r06"
    },
    "c4_r06": {
      "id": "c4_r06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“流程里还埋着一笔。”诺瓦的声音从舱内频道传来，“交接记录写进薇拉的档案。解锁后，待执行指令排在目录前头。”\n键盘声断在半截。\n“第一眼该她看。”诺瓦说，“我想先看，可它不认我。”",
      "next": "c4_r07"
    },
    "c4_r07": {
      "id": "c4_r07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“诺瓦，屏幕留给她。”伊芙娜接过频道，“登录人是薇拉，我和你都替不了。薇拉，你拿主意。”\n她顿了一下：“定了叫我，值守记录我签字。”",
      "next": "c4_r08"
    },
    "c4_r08": {
      "id": "c4_r08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“三种都行。”薇拉握着护栏，胶布边起了毛，眼睛盯着敞开的干管，“我要它停止接收。先办成这一件。”",
      "next": "c4_choice_box"
    },
    "c4_choice_box": {
      "id": "c4_choice_box",
      "kind": "choice",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三条路摆在干管盖板上。停主循环冷拆最稳，耗时也最长；带电硬读几分钟就有结果，代价是那封回执；走章程让她本人解锁，干净合规，可里面写了什么，她会先看到。\n接收机仍挂在夜枭腿上，随舱体震动轻碰底板，一下，又一下。",
      "choices": [
        {
          "id": "c4_box_coldcut",
          "label": "停主循环冷拆。船漂四十分钟，断电和切割一次做完。",
          "next": "c4_r09",
          "reaction": "配电盘逐格熄下去，泵机停了。整条船静得能听见手汗从扶手上拉开的声音。\n主循环等到切割结束才重新升档，跟踪表上，渡鸦号漂了整整四十分钟。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "spire",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c4_box_coldcut",
              "value": true
            }
          ]
        },
        {
          "id": "c4_box_live",
          "label": "带电硬读，诺瓦先取队列。接受接收机发出回执的风险。",
          "next": "c4_r09",
          "reaction": "旁路夹咬上接口第三秒，走道灯闪了一下。通信阵列收到一条七毫秒的回应，发信人不在三家跟踪者里。\n诺瓦没抬头，只把时刻记在屏幕角落，接着往下翻。",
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
              "key": "c4_box_live",
              "value": true
            },
            {
              "type": "flag",
              "key": "c4_box_receipt_sent",
              "value": true
            }
          ]
        },
        {
          "id": "c4_box_procedure",
          "label": "让薇拉按交接流程自己解锁，待执行指令由她先看。",
          "next": "c4_r09",
          "reaction": "薇拉把手按上读取器，指纹通过，屏幕换成她档案的底色。解锁花了十一秒。\n授权通过时，夜枭腿上那只接收机响了一声，像里面有人拨了开关。腿部总线随即断开；要看队列，得等它装进屏蔽箱、搬进干管、合上屏蔽套。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c4_box_procedure",
              "value": true
            }
          ]
        }
      ]
    },
    "c4_r09": {
      "id": "c4_r09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "决定写进值班板，油笔在板上顿了一下。三个人沿泵机段检修梯上爬，穿中甲板回到三号机库。\n夜枭右腿仍架在固定架上。外侧旧防护壳被维护灯照得发冷，壳盖开着，接收机只剩一根线缆、两颗螺栓连着机身。",
      "next": "c4_h01"
    },
    "c4_h01b": {
      "id": "c4_h01b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“黄线里三个人够了。”诺瓦贴好读取器封条，抱着屏幕退到线外，“要递东西喊我，别再往里挤。”",
      "variants": [
        {
          "requires": [
            "c4_box_live"
          ],
          "text": "“回执发出去了，零点十七分，七毫秒。”诺瓦收起旁路夹，“这是它发信的时间。断电、离机各记一次，三个时刻别抄混。”"
        }
      ],
      "next": "c4_h02"
    },
    "c4_h01": {
      "id": "c4_h01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三号机库封了一半，黄警戒线从卷帘门一直拉到工具墙。吊梯收在顶上，液压管车靠墙，维护灯只亮着三号位那一排，冷白的光里飘着细铁屑。\n夜枭停在位里，右腿压着三个固定架。外侧旧防护壳还挂在原位，盖板敞开，接收机露在外面。灰鸢歇在隔壁，左肩那块深浅不一的替换件正对走道，牵引钩垂着。\n机库比走廊冷，空气里是液压油和铁屑的味。",
      "next": "c4_h01b"
    },
    "c4_h02": {
      "id": "c4_h02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三号位封场。右腿总线断电，液压卸压，读数先报。”伊芙娜站在黄线外，值班板夹在臂弯，笔帽已经拔了，“铎兰动手，其余退到线后。”\n她抬下巴示意你：“夜枭你带。开工检查你做，字你签。”",
      "next": "c4_h03"
    },
    "c4_h03": {
      "id": "c4_h03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“右腿总线已断，液压归零，三点支撑……第三架发飘。”薇拉爬上检修台，跪在装甲板上，掌心压住底座，“垫片差半毫米，我补。”\n薄片塞进底座，缠胶布的指腹把它抹平。她重读：“稳了。能切。”",
      "next": "c4_h04"
    },
    "c4_h04": {
      "id": "c4_h04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“两颗非标螺栓，牙距小半档。”铎兰退松一圈，把割枪挂到支架旁，“上一个人留了余量，怕震松，也怕拧死。这手感我懂。”\n“我只开卡箍和壳扣，线先不碰。总线开关盯紧，拿钳子的手，今晚还得拿筷子。”",
      "next": "c4_h05"
    },
    "c4_h05": {
      "id": "c4_h05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_c4_receiver_detach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "割枪声撞在机库墙上，变成一连串闷响。卡箍断口烧出橙红，铎兰拿铜臂外侧挡住飞屑，右手用钳子把断口撬开。\n壳盖卸下，接收机脱了腿。吊钩把它提起来时，钢丝绳往下沉了一截：四十一公斤，比看着重。\n壳里空出的底板磨得发亮，板脚一圈旧油渍，恰好是接收机底面的轮廓。",
      "onEnter": [
        {
          "type": "flag",
          "key": "interface_box_removed",
          "value": true
        }
      ],
      "next": "c4_h06",
      "presentationScene": "hangar"
    },
    "c4_h06": {
      "id": "c4_h06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "他逐根退线，到第三十四根停手，抽出原先供电的两根扣进封座。“原壳装回去，半截接口保留。剩下的针接地面硬线，照样读得出数。”\n内盖裁好，先试装，再取下来磨边。\n“凉透再合盖。以后查这条腿，停机、开壳、拉线，人在外头拿工具，少一步都不行。”",
      "next": "c4_h07"
    },
    "c4_h07": {
      "id": "c4_h07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_c4_receiver_empty",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“轻了。”薇拉从检修台下来，站到夜枭右腿边，伸手碰空底板上的油印，掌心也印上一圈。\n擦完手，她看向内盖：“多久查一次？我想自己盯。”",
      "next": "c4_h07b",
      "presentationScene": "hangar"
    },
    "c4_h07b": {
      "id": "c4_h07b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_c4_receiver_empty",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“三百小时，或者进大气层之前，哪个先到算哪个。”铎兰扣严内盖，用铜指节逐个敲过四角，再装回原壳，换一对标准螺栓。\n“从今天起算。外罩还是这只，挂点没挪，别拿出库日期来偷这三百小时。我给你写在腿上。”",
      "next": "c4_h07c",
      "presentationScene": "hangar"
    },
    "c4_h07c": {
      "id": "c4_h07c",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“今天起三百小时，进大气层前再加一次。”薇拉掏出日志，笔尖抵住纸面，“两项都单开记录。”",
      "next": "c4_h08"
    },
    "c4_h08": {
      "id": "c4_h08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“零点四十一，接收机离机。阿吉斯动手，我监督。”伊芙娜写完，点着处置单，“决定是你签的。有人问起，先让他看这一页，别让地勤替你答。”\n她合上板子：“装箱，送干管中段。铎兰看设备，诺瓦贴封条。前角谁抬？”",
      "next": "c4_h09"
    },
    "c4_h09": {
      "id": "c4_h09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“装箱，不能留在机库过夜。”你拉紧手套，走到前角，“铎兰，前面我来。”",
      "next": "c4_q01"
    },
    "c4_q01": {
      "id": "c4_q01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "交班后，住舱顶灯只亮一半，走道尽头的共用小桌上点着一盏台灯。两只保温桶搁在桌边，一桶汤，一桶热水，桶盖缝里飘着咸香；磁扣杯排成行，杯底各写着呼号。\n舱壁换了新的洗衣表，第三行的名字被铅笔涂去，旁边重写了一遍，字号明显更小。\n暖气垫歪在长凳下，插头垂着没插。",
      "next": "c4_q02"
    },
    "c4_q02": {
      "id": "c4_q02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“两小时，谁提浮标谁洗桶。”诺瓦把牌拍在桌上，“缺两张十，红口粮券顶数，普通牌照自己的点数算。”\n她推给薇拉一只杯子：“先用这个。杯底有上一位住户的编号，AU-09，还没刮。”",
      "next": "c4_q03"
    },
    "c4_q03": {
      "id": "c4_q03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“AU-09……”薇拉翻过杯底，指腹慢慢刮平旧胶印，刮下的胶屑在灯下卷成一小撮，“一期结业名单里有它，外环补员名单也有。两份隔了四个月。”\n她把杯子放回桌上，把手转回原方向：“杯子倒一直留在这里。”",
      "next": "c4_q04"
    },
    "c4_q04": {
      "id": "c4_q04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“我的也记一下。”诺瓦发三张牌，自己留一张，“别往我汤里兑热水。淡得跟涮锅水似的，咽不下。”\n她撬开保温桶，白汽扑上脸，眯起一只眼，倒半杯：“咸一点才像汤。”",
      "next": "c4_q05"
    },
    "c4_q05": {
      "id": "c4_q05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“好，记你名字后头，第二行。”薇拉看了眼她的杯子，“下回盛汤，按这个来。”",
      "next": "c4_q06"
    },
    "c4_q06": {
      "id": "c4_q06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“别真写进正式那份。”诺瓦看完牌，扣回桌上，“你一记，我就得请饭；请饭还要占周末。先饶了我的周末。”\n她把脚从凳横上放下来，推来一张券：“来，你先出。赢了再跟我讨。”",
      "next": "c4_q07"
    },
    "c4_q07": {
      "id": "c4_q07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "桌角放着两只没开的罐头：咸鱼汤和糖渍豆。第三罐塞在柜子最里头，纸标上印着旧批号。\n台灯下摊着一块暖气垫，插头挂在凳腿边；走道另一头的热水器每隔十几秒响一次，铁皮敲击似的。",
      "next": "c4_q15"
    },
    "c4_q15": {
      "id": "c4_q15",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "热水器又响了，这回连着三声，像里面有人拿铁片敲壳。出水口只吐半杯，其余全是气泡。\n侧面贴着维护标，末次日期停在三年前，旁边有人用铅笔添了四个字：不要摇它。",
      "next": "c4_q16"
    },
    "c4_q16": {
      "id": "c4_q16",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“还写着别摇。”你把桶挪到接水口，一手按住侧面把手，“帮我盯杯子，八分满喊我。”",
      "next": "c4_q17"
    },
    "c4_q17": {
      "id": "c4_q17",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把杯子放到出水口下，另一只手压稳桶沿。\n你摇到第三下，机器闷闷一响，热水沿杯壁落下去，杯底浮起一圈细泡。\n“二百小时该除垢，超了三百四十。”她俯身看清贴纸，“我补张条，贴今天看得见的地方。下回得把里头的垢刮净。”",
      "next": "c4_q08"
    },
    "c4_q08": {
      "id": "c4_q08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“挑一罐。”你把罐头推过去，“挑定不换，这桌的规矩。”",
      "next": "c4_q09"
    },
    "c4_q09": {
      "id": "c4_q09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉舀一勺糖渍豆含住，腮帮子僵了一下，抽出勺子把罐头推回。\n“太甜。吃不了。”\n她走到柜前，抱出最里头那罐旧批号咸鱼汤，开盖闻了闻：“换这个。刚才那条规矩，我得破一次。”",
      "next": "c4_q10"
    },
    "c4_q10": {
      "id": "c4_q10",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_v9_ch04_quarters_cards",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“好，第一周就敢挑。”诺瓦把糖渍豆揽过去，“还怕你端啥吃啥，白操心。”\n她比了比牌，输掉半张券：“桶我洗。洗衣表第三行谁写的？那字也得认认。”",
      "next": "c4_q11",
      "presentationScene": "quarters"
    },
    "c4_q11": {
      "id": "c4_q11",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_v9_ch04_quarters_cards",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我写的。三点到四点没人用，想洗衣服。”薇拉转着空杯，杯底在桌上磨出半圈轻响，“滚筒锁过一次，我会开，省得排队等人。”\n看你们点头，她拿回牌，按自己的顺序摆好。",
      "next": "c4_q18",
      "presentationScene": "quarters"
    },
    "c4_q18": {
      "id": "c4_q18",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦摊开发好的牌，旁边压着两张补缺的红口粮券。\n“谁小谁洗桶。凉水，热的留给汤。”勺子在桌沿敲了两下，“翻吧。”",
      "next": "c4_q19"
    },
    "c4_q19": {
      "id": "c4_q19",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把黑七搁到桌面中央。诺瓦低头看自己那张红三，手伸向旁边顶十的红券。\n“发完以后还能换？”薇拉问。\n诺瓦捏着券角，先看她，再看桌上那张七。",
      "next": "c4_q20"
    },
    "c4_q20": {
      "id": "c4_q20",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“让你逮着了。”诺瓦把红券放回去，“桶我洗。下回换券开局先讲，别摸到三才想起来。”\n她指指牌盒：“新规矩你帮我记，我去找副齐的。”",
      "next": "c4_q21"
    },
    "c4_q21": {
      "id": "c4_q21",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "头顶松掉的检修板还在响，风从缝里钻出来，一下一下扫过凳背。\n你拿一张用过的口粮券，折两折塞进板缝，声停了。\n诺瓦抬头看了看，没说话，低头收牌。台灯下，杯里的热水慢慢转凉，白汽退成杯壁上一圈水痕。",
      "next": "c4_q22"
    },
    "c4_q22": {
      "id": "c4_q22",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "台灯照到的舱壁上有块留言板，钉着十几张便签：找袜子的，借充电线的，最顶上那张字最大：三号洗衣机滚筒卡过一次，别硬开门，等值班的人来。\n薇拉在板前站了一会儿，撕下一张空白便签，用铅笔写了三行，拿图钉按在倒数第二排。",
      "next": "c4_q23"
    },
    "c4_q23": {
      "id": "c4_q23",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“灰袜子，滚筒夹层，靠门那侧。”薇拉念完三行，把纸角压平，“它就卡在那儿。先找这条缝，别再把整个滚筒拆了。”",
      "next": "c4_q24"
    },
    "c4_q24": {
      "id": "c4_q24",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“三行，还有地方。”诺瓦走近，把松动的图钉按到底，“板子归你管，零碎报修也往这贴。楼上那张有半面墙大，我照样找不到要的。”",
      "next": "c4_q12"
    },
    "c4_q12": {
      "id": "c4_q12",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_v9_ch04_quarters_cards",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“谁嫌你字小，就给他留一行，让他自己找。”她收好牌，提起桶，“去睡会儿。两点反应堆舱见，还剩那只箱子等着。”",
      "next": "c4_q13",
      "presentationScene": "quarters"
    },
    "c4_q13": {
      "id": "c4_q13",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把杯子丢进回收格，杯底磕出一声轻响。她转回来从凳底拖出暖气垫，插电试了试温度，垫子被推到桌子靠墙一侧，你平时坐的位置。\n桌上两只杯子的把手被她转到同一边，靠里那只挪开半指。她这才拿起手套，往门口走。",
      "next": "c4_q14"
    },
    "c4_q14": {
      "id": "c4_q14",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "走道灯又熄一排，只剩台灯周围一圈亮。远处有人出来接水，拖着一只空桶，鞋底在格栅上一路响过来。\n桌角那罐糖渍豆剩一半，盖子没扣严，糖水在灯下亮着。",
      "next": "c4_x01"
    },
    "c4_x01": {
      "id": "c4_x01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "一点五十六，干管中段封好。接收机锁进屏蔽箱，夹在两层屏蔽套之间，接缝贴着诺瓦的封条。箱面还温着，像刚断电的暖气片。\n铎兰把检修灯挂上扶手，光只照得到机箱和三双鞋。",
      "variants": [
        {
          "requires": [
            "c4_box_coldcut"
          ],
          "text": "主循环回到低档，脚下又有泵声。接收机封入屏蔽箱，卡在两层屏蔽套中间；盖板胶带上留着两枚指印，是诺瓦断电前按下的。\n铎兰把检修灯扭过来，光落在机箱和三双鞋之间。"
        },
        {
          "requires": [
            "c4_box_live"
          ],
          "text": "旁路夹搁在检修灯旁，红漆上沾着一点衣袋线屑。\n移机前那封回执发出后，三方没改航向，只把最近的观测艇撤远两公里，又复核了距离。诺瓦看完跟踪表，把屏幕转回机箱。"
        },
        {
          "requires": [
            "c4_box_procedure"
          ],
          "text": "读取器上还留着薇拉档案的底色。解锁那十一秒的访问记录，想必已排进安全处收件队列，前后压着许多条记录。\n干管盖板蹭掉一小块灰，留下手掌压过的形状。"
        }
      ],
      "next": "c4_x02"
    },
    "c4_x02": {
      "id": "c4_x02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“电压压低三成，让它以为还挂在夜枭腿上待机。”诺瓦蹲到箱后，把两支旁路夹接上针脚，屏幕架在膝头，“自检一过，队列就放出来。”\n“机箱和屏蔽套别碰。等我敲完这行，话也先攒着。”",
      "next": "c4_x03"
    },
    "c4_x03": {
      "id": "c4_x03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“低三成，它也可能当场烧给你看。”铎兰咬掉一只手套塞到腰后，“自检过不去，放电、擦除、回执一套接一套。先看准自己往哪退。”\n他挪到走道拐角，铜肘抵住扶手，把身子缩进转角后。",
      "next": "c4_x04"
    },
    "c4_x04": {
      "id": "c4_x04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“退路留好了。”诺瓦盯着针脚，“让它再待下去，收来的每条指令都得靠猜。我开了。”\n第一行落下，箱里轻响一声。",
      "next": "c4_x05"
    },
    "c4_x05": {
      "id": "c4_x05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_v9_ch04_reactor_arc",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "自检走到第四步，机箱右侧封板弹开半寸。一道蓝白电弧从针脚跃上干管管壁，走道瞬间亮透。\n铎兰右手正搭在管壁上，被弹开两步撞上栅栏，手套焦味直冒；薇拉半跪箱左，右小腿贴着管壁，电弧沿屏蔽套边缘掠过，裤脚烧掉一块。\n红色应急灯亮了六秒。泵声重新压下来时，屏幕停在第一页：队列目录，十九行。",
      "next": "c4_x06",
      "sceneIf": [
        {
          "scene": "shot_c4_shielded_arc",
          "requires": [
            "c4_box_live"
          ],
          "forbids": [
            "c4_box_coldcut",
            "c4_box_procedure"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "c4_x06": {
      "id": "c4_x06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_v9_ch04_reactor_arc",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“反应堆舱，先报人。”伊芙娜的声音压住噪声，“伤到哪？队列还剩多少？”",
      "next": "c4_x07",
      "presentationScene": "reactor"
    },
    "c4_x07": {
      "id": "c4_x07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_v9_ch04_reactor_arc",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“右手背两块，小臂擦破皮，能动。”铎兰抬了抬手，“封板开了，针脚没断，队列吐出来了。”\n他用铜左手把屏蔽套边角压回去：“薇拉裤脚焦了一块，比我轻。先看住目录，舰医等等再说。”",
      "next": "c4_x08",
      "presentationScene": "reactor"
    },
    "c4_x08": {
      "id": "c4_x08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我还走得动。”薇拉捏掉裤脚焦边，碎屑落进格栅，“双层封条记在两点零三分。这个时刻也留着，下回开箱要拿它核对今天。”",
      "next": "c4_x09"
    },
    "c4_x09": {
      "id": "c4_x09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“我记。机箱断电，你们留在下层。”伊芙娜说，“目录看完报我。内容带到会议室，别在走道里谈。”",
      "next": "c4_x10"
    },
    "c4_x10": {
      "id": "c4_x10",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“十九行。前十六行是回执、同步、例行应答。”诺瓦滑到第十七行，又往回翻了一格。\n她松开键盘：“还有指令附件。A级，收件人长机，两件。”",
      "next": "c4_x11"
    },
    "c4_x11": {
      "id": "c4_x11",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“给我。”薇拉伸出手。\n她没看诺瓦，也没看你，手就悬在半空，掌心向上，缠着两圈起毛的白胶布。",
      "next": "c4_x12"
    },
    "c4_x12": {
      "id": "c4_x12",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "屏幕到了她手里。她站着读完，一只手攥紧屏框，拇指在边上按出白印。\n读完后她停了几秒，按灭屏幕，把耳后那绺长发往耳后别，别了两次才别住。\n她看了一眼走道，又看了一眼还没合上的干管。",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_knows_kill_order",
          "value": true
        }
      ],
      "next": "c4_x12b"
    },
    "c4_x12b": {
      "id": "c4_x12b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“看完了。去会议室。”\n薇拉把屏幕夹在腋下，走到过道口，屏幕边角还留着一线冷蓝。她回身等你们跟上。",
      "next": "c4_x13"
    },
    "c4_x13": {
      "id": "c4_x13",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“先给伊芙娜过目，还是直接念？”",
      "next": "c4_x14"
    },
    "c4_x14": {
      "id": "c4_x14",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“叫大家来。”薇拉说，“到会议室，我当着他们念。”",
      "next": "c4_m01"
    },
    "c4_m01": {
      "id": "c4_m01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "作战会议室在舰桥下一层。长桌焊死在地板上，航道图投在白墙：蓝线是航路，琥珀色标着三方。墙角那串擦过又写上的旧编号还在，光扫过去，能看见浅印。\n桌上摊着两块值班板、一副耳机，第四个人在机库频道听着。\n薇拉把屏幕立到桌心，站着没坐。",
      "next": "c4_m02"
    },
    "c4_m02": {
      "id": "c4_m02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“先问你。”伊芙娜翻开空白页，“读下去，进正式记录。不愿意，我记口头汇报，附件原样封存。”\n笔搁在纸边，停在薇拉伸手够得到的地方：“想怎么留？”",
      "next": "c4_m03"
    },
    "c4_m03": {
      "id": "c4_m03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“进记录。”\n薇拉调大字号，逐句念出来，中间没停。\n“附加条款，第三项。样本 XR-03，代号伊芙娜·卡列尔，随舰期间列为可回收资产。”",
      "next": "c4_m04",
      "onEnter": [
        {
          "type": "flag",
          "key": "know_xr03",
          "value": true
        }
      ]
    },
    "c4_m04": {
      "id": "c4_m04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“若该样本出现失控转移倾向，或经长机判定不可控，即执行回收。回收优先于护航任务，无需二次授权。执行方式由现场判断。”\n屏幕转了半圈，三行编号对着桌边每个人。她坐下，两手放上膝盖。\n“下面是附件。第一件是权限说明，第二件在我们手上。”",
      "next": "c4_m05"
    },
    "c4_m05": {
      "id": "c4_m05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜松开桌沿，手压到膝上。\n“判定权给长机，责任也给长机。”她抬下巴朝你，“这笔账分得真快。我看清了。”",
      "next": "c4_m06"
    },
    "c4_m06": {
      "id": "c4_m06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "她转向薇拉：“条令是你带来的，你的意见我听。轮到怎么处置我，让我自己答。”\n值班板往前推了一寸，停在薇拉面前。",
      "next": "c4_m07"
    },
    "c4_m07": {
      "id": "c4_m07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“好。你那份你来答。”薇拉拿起板子，“涉及我自己的部分，我也要念完。”\n她在空页写下‘已宣读’，把纸转给伊芙娜。",
      "next": "c4_m08"
    },
    "c4_m08": {
      "id": "c4_m08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“签发人缩在这个编号后面。”诺瓦圈出三处字段，“往下追，先追到队列，追不到哪只手签的字。”\n她又点住触发条件：“执行那栏倒写得很直白：经长机判定。有人算准了，船上总会有人替他按。”",
      "next": "c4_m09"
    },
    "c4_m09": {
      "id": "c4_m09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "机库频道里工具落地一响。\n“我懂的不多。”铎兰说，“这十几年，卡列尔那台机我换过四次液压管、两次座舱盖。提回收，我想到的是拆下来的坏连杆。”\n他停了停：“这页纸放哪儿你们定。第二格别放，那格是给别人留的。”",
      "next": "c4_m10"
    },
    "c4_m10": {
      "id": "c4_m10",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“原文和签发信息放一起。”你把屏幕转正，“以后谁来问，先给他看全。现在定它留哪儿。”",
      "next": "c4_choice_killorder"
    },
    "c4_choice_killorder": {
      "id": "c4_choice_killorder",
      "kind": "choice",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "条款原文亮在屏幕上，四个呼号等它落笔。\n一条路是变成船上的正式记录，四人联署存档；一条路是封回记录器，等正式申诉渠道出现；还有一条，把它送出制度伸手够不到的地方。\n投影照白墙壁，三方标记并排悬着，没一个亮起。",
      "choices": [
        {
          "id": "c4_order_log",
          "label": "写进渡鸦号值班记录，四个呼号联署，谁都不准删。",
          "next": "c4_t01",
          "reaction": "诺瓦把原文拷进值班记录主表。四个呼号挨着签，顺序照值班表，没按军衔。\n回执一分四十七秒后才弹回来，比平常慢。安全处收件口大概头一次见这条船主动发东西。",
          "effects": [
            {
              "type": "trust",
              "who": "ivna",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "c4_order_log",
              "value": true
            }
          ]
        },
        {
          "id": "c4_order_seal",
          "label": "不进公共记录。原件封回记录器，只留两行摘要。",
          "next": "c4_t01",
          "reaction": "原件封进记录器，摘要只留两行，干巴巴的：某日某时收到一份关于本舰舰员的附加条款，编号如下。\n四个呼号写在封条背面，字很小。封条是薇拉亲手按上的，按完她在裤缝上擦了擦手指。",
          "effects": [
            {
              "type": "trust",
              "who": "nova",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c4_order_seal",
              "value": true
            }
          ]
        },
        {
          "id": "c4_order_send",
          "label": "抄一份，走矿站老频率送到外环。",
          "next": "c4_t01",
          "reaction": "抄件走老频率发了三遍，第三遍才有人应。对面只回四个字：收到了，谢。\n发信记录的发信人栏空着，时间戳两点三十一分。\n诺瓦盯了那空格两秒，关掉窗口。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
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
              "amount": -2
            },
            {
              "type": "flag",
              "key": "c4_order_send",
              "value": true
            }
          ]
        }
      ]
    },
    "c4_t01": {
      "id": "c4_t01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "接收机静下来后，通讯灯一盏接一盏亮起。三家跟踪者轮番开口：安全处窄带专线、观测艇转来的干净信号、赤垣那条早该作废的老频率。\n三次呼叫相隔不到二十分钟，值班记录只写一行：三方同时接触。",
      "next": "c4_t02"
    },
    "c4_t02": {
      "id": "c4_t02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“渡鸦号，联合安全处，基廷。”窄带把他的声音磨得很薄，“两点零三分，接收机停止回执。核过收件记录和你们舰位，才打这通电话。”\n“附加条款是我签的字。”他说，“想问哪条，逐条问，我来答。”",
      "variants": [
        {
          "requires": [
            "keating_onboard"
          ],
          "text": "基廷推门进来，灰色文件夹平放桌上，人仍站着。\n“两点零三分，接收机停止回执。我在舰上，这回当面核。”\n他扫过桌边众人：“附加条款是我签的。想问哪一条，逐条问，我来解释。”"
        }
      ],
      "next": "c4_t03"
    },
    "c4_t03": {
      "id": "c4_t03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“判定人却写成长机。”伊芙娜戴上一只耳机，另一耳留空，“少校，要什么一次说完。我记着。”",
      "next": "c4_t04"
    },
    "c4_t04": {
      "id": "c4_t04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“你们缺主换热器，我批配额，按渡鸦号接口改型，四十八小时到港提。卡列尔档案改回留舰观察，白鹭事故那几句我来修。辅机二期保留编制，编号不动。”\n条件报完，基廷停住。\n“交接收机原件、桥上两段坐标，钥匙归联合保管，换这三项。条款可以留在船上，决定也由你们担。请答复。”",
      "next": "c4_t05"
    },
    "c4_t05": {
      "id": "c4_t05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "text": "“渡鸦号，维斯特。”观测艇送来的声音平稳干净，“盒子打开了，里头有几页，我知道。”\n“前四枚浮标失效的完整原始数据，我给。第五枚窗口内的无干扰离开走廊，我给。辅机二期右腿外壳的备用封座，与你们留下的半截接口同型号。”\n“条件只占一段时间：四点十分到五点四十，待在第五枚浮标五十公里外。”",
      "next": "c4_t06"
    },
    "c4_t06": {
      "id": "c4_t06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“第五枚也灭，十四个矿站拿什么过冬？”",
      "next": "c4_t07"
    },
    "c4_t07": {
      "id": "c4_t07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vester",
      "text": "“现货够四个月零十一天。”维斯特答得很快，“外环共管仓按去年的调拨走，够用。整条线失效，我才能拿到完整失败模型。明春照我的图重开，误差小得多。”\n“今晚保住第五枚，四十天内它照样会坏。你们能留下的，也只有一个冬天。”\n频道沉了两秒，他等你们算这笔账。",
      "next": "c4_t08"
    },
    "c4_t08": {
      "id": "c4_t08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“四份数据是真的，封座型号也对。”诺瓦在屏上敲两下，“价开得太准。箱子里有什么，他全知道。”\n她标出观测艇方位：“我们答应哪项，都替他添一组读数。谈价都没停观测。”",
      "next": "c4_t09"
    },
    "c4_t09": {
      "id": "c4_t09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "scarlet_voice",
      "text": "“霜环老频率。渡鸦号，听清，后头还有人排队等我这台电台。”风机声里有人吼了一嗓子，随即抬高声音，“油三十吨，跟船走；干货补满。沧澜到外环，我们认手工路标，旧货舱门改的，只给熟人亮。”\n“桥上坐标抄一份，条款也抄一份。我们钉食堂墙上，下个月来的人自己看。”\n他补一句：“你们新来那个，编号太长。报名字，我们记得住。”",
      "next": "c4_t10"
    },
    "c4_t10": {
      "id": "c4_t10",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我说点煞风景的。”铎兰在机库频道慢吞吞开口，“换热器漏了三周，我用了三种胶，干一层糊一层。少校给的型号，真装得上。”\n“要回绝，给我留点找件的时间。这一千多公里还得跑，泵也得先修。我再翻翻库存。”",
      "next": "c4_t11"
    },
    "c4_t11": {
      "id": "c4_t11",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“四点十分开窗口。在那之前定进退。”伊芙娜把三个标记并齐，“他们拿出来的东西，船上都缺。拒了，就得另找过冬货。”\n她把值班板背面转向你：“我的名字不参加报价。先写这条。”",
      "next": "c4_t12"
    },
    "c4_t12": {
      "id": "c4_t12",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“往哪走，我还没定。东西先留这儿，我接着看。”薇拉把三块屏并排放正。\n“先把两条摆上桌：复原，我拒绝；以后飞哪、叫什么，我自己挑。”\n她看向伊芙娜：“还有中尉。谁拿她换东西，我就把夜枭停回三号位，退任务。这条也写进去。”",
      "next": "c4_t13"
    },
    "c4_t13": {
      "id": "c4_t13",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦写下三家名字，把给出和索取分列两栏。写到灰塔，笔尖抵住纸面，随后整行划掉。\n“路是真的，数据也是真的。”她扣上笔帽，“可十四个站的冬季配额得一起等，归还日期还空着。它们等不起。”",
      "next": "c4_t14"
    },
    "c4_t14": {
      "id": "c4_t14",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“那我接着糊。”铎兰嗓门里添了劲，“先熬过冬天。排班给我留检修档，别全塞成护航。胶不认值班表，该漏照漏。”\n频道里响起两声铜指节敲工具箱的脆响。",
      "next": "c4_t15"
    },
    "c4_t15": {
      "id": "c4_t15",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“底线钉在这一页。能换的，逐项摆出来谈。”",
      "next": "c4_choice_trade"
    },
    "c4_choice_trade": {
      "id": "c4_choice_trade",
      "kind": "choice",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三个频道全亮着，三边都在等一句准话。值班记录摊开，空白只剩最后一截。\n第五枚浮标倒计时一小时零九分。桌角水杯凉透，杯底压着一圈湿印。",
      "choices": [
        {
          "id": "c4_trade_concord",
          "label": "回联合：维修配额和档案能谈；条款当着记录撤回，锚点数据一步不出船。",
          "next": "c4_med01",
          "reaction": "回信按值班记录格式发走：条目、时间、双方。末行钉死一句：数据不离船。\n四十七分钟后，港区回提货窗口编号，后头跟一串型号，收件人写渡鸦号。",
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
              "key": "c4_trade_concord",
              "value": true
            }
          ]
        },
        {
          "id": "c4_trade_scarlet",
          "label": "回赤垣：油料和手工路标要，条款抄件再送一份；锚点数据等他们守完这个冬天再谈。",
          "next": "c4_med01",
          "reaction": "回复只有三行：坐标、时间，外加一句催他们别迟到。\n半小时后，矿站老频率切成连续载波，航线上挂了东西，等船路过自取。发信人栏照旧空着。",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "c4_trade_scarlet",
              "value": true
            }
          ]
        },
        {
          "id": "c4_trade_spire",
          "label": "回灰塔：前四枚浮标原始数据要，用数据换数据；第五枚不用他让，我们自己进。",
          "next": "c4_med01",
          "reaction": "数据包准点到，十一个文件，校验码全对。末尾附一行：进了窗口不拦，记录照写。\n诺瓦逐个验完，把那行打印出来拍在值班板背面。正面照旧钉着四条底线。",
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
              "key": "c4_trade_spire",
              "value": true
            }
          ]
        },
        {
          "id": "c4_trade_none",
          "label": "三家都先不回。把四条底线写进值班记录，谁先动谁先露底。",
          "next": "c4_med01",
          "reaction": "四条底线抄上末页：原始数据留舰；舰员先活；协议必须能撤；第五枚浮标不能灭。\n三个频道一直开着，跟踪器纹丝不动。渡鸦号停在轨道上，硬等到四点零七分。",
          "effects": [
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
              "type": "flag",
              "key": "c4_trade_none",
              "value": true
            }
          ]
        }
      ]
    },
    "c4_med01": {
      "id": "c4_med01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "医务舱检查灯白得扎眼。两张固定床空一张，另一张帘子拉了一半。耗材柜门敞着，最上层烧伤敷料压着一卷没拆的白胶带。\n铎兰把右小臂搭在托盘边，掌心朝上。手背两块焦痕，小臂外侧蹭掉一层皮。\n角柜上躺着一只割下来的卡箍，断口还留着割枪烤出的橙灰。",
      "next": "c4_med02"
    },
    "c4_med02": {
      "id": "c4_med02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉卷起裤脚坐到床沿，袜子褪到脚踝：“小腿外侧，十一厘米，起水泡了。放着不疼，碰到才疼。”\n她低头扫一眼，把悬着的脚往里收了收。",
      "next": "c4_med03"
    },
    "c4_med03": {
      "id": "c4_med03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“灯放低。”你把检查灯压到膝边，剪开敷料，“凉水冲十一分钟。受不了就喊停，别为了让我好受硬忍。”",
      "next": "c4_med04"
    },
    "c4_med04": {
      "id": "c4_med04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "脚掌刚落地，冷水冲上去，她脚趾一下蜷紧。\n“等一下。”她吸了口气，脚背绷直，“水压低一档，再来。”",
      "next": "c4_med05"
    },
    "c4_med05": {
      "id": "c4_med05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "水压降下来，她不躲了，看着敷料一层层盖上去。胶带她自己撕成四段，递你两段，另两段贴在膝盖上方；贴前先用指腹把毛边抹平。\n帘外，铎兰把手背伸到冷风下吹，铜手指一根根屈伸，练抓握。",
      "next": "c4_med06"
    },
    "c4_med06": {
      "id": "c4_med06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“刚才那句骂，我收回。”铎兰盯着角柜上的卡箍。\n“手工磨的，一圈棱角全倒了圆，浅槽是怕磨着腿上线缆。我上午还嫌它长得怪。”卡箍被他放回零件盒，“人家留了心，是我眼瞎。”\n“卡列尔，听见就行，别逼我再说第二遍。”",
      "next": "c4_med07"
    },
    "c4_med07": {
      "id": "c4_med07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "伊芙娜守在门口，等敷料贴完才开口。\n“下次这条腿报警，叫我。停机一起看。”视线从薇拉扫到你，“四点零七出机。先坐稳，束带扣死，再踩舵。别蹭开伤口，我不想到医务舱再点一次名。”",
      "next": "c4_med08"
    },
    "c4_med08": {
      "id": "c4_med08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "medbay",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“第三格试过了，不夹腿。”薇拉放下裤脚，脚掌踩实地面，才让开检查床。\n剩下的白胶带被她卷齐，放回最上层，卷口朝里。",
      "next": "c4_br01"
    },
    "c4_br01": {
      "id": "c4_br01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥半环操纵台，主屏劈成两半：左边霜环锚点图，五枚浮标灭了四枚；右边是记录器两份碎片索引，编号从死航线一路排到沧澜地表接收站。\n战术台中央压着诺瓦的手写便签：全份等于两段碎片，摘要等于校验码加时间戳。\n舷窗外，行星云带贴着加强肋缓慢掠过。",
      "next": "c4_br02"
    },
    "c4_br02": {
      "id": "c4_br02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“两段碎片都在记录器里。”伊芙娜按住索引，“下船前说清：谁保管，谁能调，谁能作废。今晚我们去保灯，明年谁管它，也在这几行里。别回头再吵一遍。”",
      "next": "c4_br03"
    },
    "c4_br03": {
      "id": "c4_br03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“九个校验块拼一份，三家拿同一份。”诺瓦的声音混在键盘声里，“来源谁都验得了。全份先留着吧。我还没见过谁拿到第一份，不伸手要第二份的。”",
      "next": "c4_br04"
    },
    "c4_br04": {
      "id": "c4_br04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“灰塔拿摘要对账，赤垣抄上墙，联合夹进值班记录。”薇拉扫过两条索引，“这些都猜得到。下一枚浮标往哪边亮，看原件在谁手里。”",
      "next": "c4_br05"
    },
    "c4_br05": {
      "id": "c4_br05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“摘要同时发三家，原件留舰。想要全份，先拿这条航道整个冬天的维护记录来换；拿不出来，就接着看摘要。”",
      "next": "c4_br06"
    },
    "c4_br06": {
      "id": "c4_br06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三条。”伊芙娜翻过便签，“摘要同时公开，发信人渡鸦号，记本班时间。原件留在记录器，两个呼号联署才能取，其中一位必须是舰务官。每次调阅都登记，我们也不例外。”\n她写完递过笔：“你先签。”",
      "next": "c4_br07"
    },
    "c4_br07": {
      "id": "c4_br07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你签第一行，伊芙娜签第二行。薇拉在第三行落下呼号，字小，每一笔都压得很实。\n三份校验块分头送进港区管制队列、观测艇收件口、矿站老频率。最后那边只回四个字，连标点都省了。\n出动通知发到各舱：四点零七分起飞。",
      "next": "c4_qz01"
    },
    "c4_qz01": {
      "id": "c4_qz01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "起飞前二十分钟，住舱走道已经空了。夜班扎在机库，轮休的窝在铺上。洗衣表第三行小字旁边多了个铅笔对勾。\n小桌上两只杯子，一只倒满热水，白汽在台灯光柱里慢慢往上爬。\n薇拉坐在长凳上，飞行服穿了一半，袖子垂在腰间，手里捏着冷面团，正一圈圈拆指头上的旧胶布。",
      "next": "c4_qz02"
    },
    "c4_qz02": {
      "id": "c4_qz02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“热水，给你的。”\n薇拉把旧胶布团丢到桌角，撕开新的一段，从食指绕到中指，末圈压牢，摊开双手松了松指节。",
      "next": "c4_qz03"
    },
    "c4_qz03": {
      "id": "c4_qz03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "杯子被她推近半寸。面团掰成两半，一半装进纸袋，一半留给自己。\n台灯照着她半张侧脸。停在零点的秒表别在外套上，随呼吸一下一下碰着纽扣。",
      "next": "c4_qz04"
    },
    "c4_qz04": {
      "id": "c4_qz04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“这个也甜。刚才那罐豆子，你舀一勺就撂下了，我还以为罐子得罪你了。”",
      "next": "c4_qz05"
    },
    "c4_qz05": {
      "id": "c4_qz05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这个能吃。”薇拉又咬一口，“比那罐强。”\n她用手背试了试杯壁，把杯子推到中间，又缩回一点，末了把杯把转向你。",
      "next": "c4_qz06"
    },
    "c4_qz06": {
      "id": "c4_qz06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "接杯时，你的手指碰到她指节，新胶布黏面微微发凉。她没缩手，也没作声，只把面团换到另一只手。\n走道那头舱门一响，有人翻身，铺板跟着吱了一声。",
      "next": "c4_qz07"
    },
    "c4_qz07": {
      "id": "c4_qz07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“口令在我手里。”你放下杯子，“附件里白纸黑字写的判定人，也是我。”",
      "next": "c4_qz08"
    },
    "c4_qz08": {
      "id": "c4_qz08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“看过了。使用后进哪条队列，写得清楚。”薇拉放下面团，掌心平放膝上。\n她盯着桌面上的面粉印：“念不念，你选。念了以后，那段时间我完全听你的。说明书上是这么写的。”",
      "next": "c4_qz10"
    },
    "c4_qz10": {
      "id": "c4_qz10",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“回来以后，壳盖我自己查，螺栓我自己拧。”杯子挪进桌里，靠墙那侧空出一块，“铎兰的手今晚烫过，我想让他歇一回。”\n她翻过手掌，右臂内侧旧接口疤在灯下浅浅连到肘边。",
      "next": "c4_qz11"
    },
    "c4_qz11": {
      "id": "c4_qz11",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“行。三号抽屉有扭矩扳手，钥匙找铎兰拿。”你把杯子搁到空位，“他问起，就说我答应过了。你自己去取，别让他亲手递。”",
      "next": "c4_qz12"
    },
    "c4_qz12": {
      "id": "c4_qz12",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉看了你一会儿：“灰鸢左肩那块，颜色老对不上。是坏了换的，还是一开始就没配成套？”",
      "next": "c4_qz13"
    },
    "c4_qz13": {
      "id": "c4_qz13",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“接手就这样，档案那栏空着。”你敲了敲桌面，“哪天查出它从哪儿来的，回来告诉我。我请你喝那罐不甜的豆子。”",
      "next": "c4_qz14"
    },
    "c4_qz14": {
      "id": "c4_qz14",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那我先记来源不明。”薇拉说，“我那只接收机，序列号磨没了，表里只填待补。”\n她想了一会儿，自己把话否了：“不一样。你的来处没人写，我那个是被人磨掉的。得分开记，再找原始记录。”",
      "next": "c4_qz15"
    },
    "c4_qz15": {
      "id": "c4_qz15",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉抹平纸袋折痕：“靠港以后，你们通常去哪儿？上回我跟着队伍，走到哪都有人催时间。我想自己逛一次，空手也行。”",
      "next": "c4_qz16"
    },
    "c4_qz16": {
      "id": "c4_qz16",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“我少下去。招待所排队能排到腿麻，船上好歹有张铺、有洗手池。”你握着杯子，“下去多半是找零件，顺路吃口热的。有家摊子的腌菜汤还行，咸得刚好。”",
      "next": "c4_qz17"
    },
    "c4_qz17": {
      "id": "c4_qz17",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那下回我自己走。时间表不带。”薇拉把纸袋口折好，“回来给你们挑一罐，不太甜的，我先尝。难吃就归铎兰。”",
      "next": "c4_qz09"
    },
    "c4_qz09": {
      "id": "c4_qz09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把冷掉的半个面团包回纸袋，塞进外套口袋，起身穿好袖子，从领口一路扣到最下面一颗。\n到舱门口又停住，回头看了一眼桌上那杯没动过的水。",
      "next": "c4_qz09b"
    },
    "c4_qz09b": {
      "id": "c4_qz09b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "quarters",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“还剩四分钟。把水带上，这里马上关一排灯，杯子留着会被收走。”\n薇拉扶着门框，等你起身才转身。",
      "next": "c4_w01"
    },
    "c4_w01": {
      "id": "c4_w01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦把五行字甩上墙：“附件第一件，桥接复位权限。长机判定接驳失控，口头使用，自动归档。收件人仍是安全处。”\n她点住末行：“念过就留记录。往后他们能拿这张纸证明，本舰确实用过她的桥接。”\n“可要是作战里她被人拉走，我们能立刻拉回来的，也只有这一句。”",
      "next": "c4_w02"
    },
    "c4_w02": {
      "id": "c4_w02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“他们把我的编号写成可回收，又把你的嘴当开关。”伊芙娜盯着同一页，“两件事塞一份文件，倒真替他们省纸。”\n她转向你：“决定用，就说出你认可的任务理由。我的处境，我自己应付。”",
      "next": "c4_w03"
    },
    "c4_w03": {
      "id": "c4_w03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉夹着头盔站在投影下：“我再补一句。念过以后，那段时间桥接只认你的指令。我自己想做什么，也得听这条。”\n“你选。定了，我去三号位。”",
      "next": "c4_choice_word"
    },
    "c4_choice_word": {
      "id": "c4_choice_word",
      "kind": "choice",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "五行字映在桌面，光压在薇拉摊开的手旁。\n念出来，接下来十几分钟她绝对可靠，自动归档也会替安全处留一份她桥接被启用的证明。\n不念，她今晚只能凭自己的判断飞。那份判断里有一样别人没教过的东西：她想做什么。",
      "choices": [
        {
          "id": "c4_word_use",
          "label": "念出口令，让她接下来十几分钟只听你指挥。",
          "next": "c4_w04",
          "reaction": "你念得很稳，前后不到两秒。\n投影右下角跳出小字：使用记录已归档。\n薇拉站直，头盔夹紧，肩背往后收了一寸。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": -2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "vera_word_used",
              "value": true
            }
          ]
        },
        {
          "id": "c4_word_refuse",
          "label": "不念，删掉队列里的授权行和归档说明。",
          "next": "c4_bt01",
          "reaction": "删除用了三秒，队列末尾留一行灰字：条目已移除，操作人已记录。\n诺瓦盯着那行字，两秒没出声，键盘灯在她指下灭了又亮。\n薇拉把头盔换到右手，先出门。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 2
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "vera_word_refused",
              "value": true
            }
          ]
        },
        {
          "id": "c4_word_keep",
          "label": "这次不念。抄上便签锁进工具箱第二格，需要时再决定。",
          "next": "c4_w05",
          "reaction": "你把五行字抄上便签，折成三角塞给铎兰。他放进工具箱第二格，钥匙转两圈，揣回口袋。\n薇拉看着，下巴轻轻一压，没多说。",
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
              "key": "vera_word_refused",
              "value": true
            },
            {
              "type": "flag",
              "key": "c4_word_kept",
              "value": true
            }
          ]
        }
      ]
    },
    "c4_w04": {
      "id": "c4_w04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“收到。二号位就位。”\n和其他标准回报一样，短，干净，一个字不多。她转身出门，鞋底敲在格栅上的节奏都没变。",
      "next": "c4_bt01"
    },
    "c4_w05": {
      "id": "c4_w05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“放我这格。”铎兰的声音从机库频道插进来，“什么时候要动，来找我。先说清楚，再开锁。”\n工具箱合拢，搭扣响了两声。",
      "next": "c4_bt01"
    },
    "c4_bt01": {
      "id": "c4_bt01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "四点零七分。三号机库减压归零，卷帘门升起，门框挂满白霜。\n灰鸢先出，夜枭卡在右后。两机离库，舰内重新加压，重力切回三成，走道里没固定的东西全滑出一寸。\n前方三百二十公里，第五枚浮标悬在黑里，只剩一个亮点。",
      "next": "c4_bt02"
    },
    "c4_bt02": {
      "id": "c4_bt02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“第五枚桅杆正对我们。平台从外侧灌错误序列，两轮自检就熄灯。”伊芙娜报完目标，语速不降，“拦缆线，别让序列进桅杆。护航艇还在四十公里外，别先惹它。”",
      "next": "c4_bt03"
    },
    "c4_bt03": {
      "id": "c4_bt03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "nova",
      "text": "“三架探路，四架带缆，平台无人。”诺瓦敲键盘，“它们要给桅杆挂线，挂上就送序列。九十秒一轮自检，两轮同一个错数，灯灭。”\n“线头碰到之前拦住。只此一次。”",
      "next": "c4_bt04"
    },
    "c4_bt04": {
      "id": "c4_bt04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“右前上方三架，一百七十公里。四架带缆机还在平台腹侧。”薇拉接着报，“接近速度每秒二点一公里。八十一秒到交会点。”",
      "next": "c4_bt05"
    },
    "c4_bt05": {
      "id": "c4_bt05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "player",
      "text": "“我先拦。薇拉，右后半位，盯缆线。别追机身，切不开就喊我。”",
      "next": "c4_bt06"
    },
    "c4_bt06": {
      "id": "c4_bt06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "第一架探路机从上方扑下。你侧身让过前缘，左肩那块异色替换板顶上翼根，两具机身擦出一大片碎屑，探路机在左侧断成两截。\n右腿外板被刮掉一块，警报叫一声就哑了。\n远处四架带缆机贴着平台腹侧下滑。",
      "next": "c4_bt07"
    },
    "c4_bt07": {
      "id": "c4_bt07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“右腿外板掉了一块，回来别拿那个角度踩舵。”铎兰敲了两下工具，“夜枭原壳螺栓全上到位了。先顾你们外头。”",
      "next": "c4_bt08"
    },
    "c4_bt08": {
      "id": "c4_bt08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_c4_buoy_cables",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭从左下方插上。第一根缆被左机械手攥住，腕关节一扣，断在离桅杆十四米处；第二根横过机身，被她前臂压断。\n第三根绕开她，搭上桅杆中段。线头咬死，指示灯从琥珀色跳成红色。",
      "next": "c4_bt09",
      "presentationScene": "battle"
    },
    "c4_bt09": {
      "id": "c4_bt09",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "shot_c4_buoy_cables",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“第三根挂上桅杆中段。四十一秒！”薇拉声音压紧，“徒手抓不净，我缺工具。”",
      "next": "c4_bt10",
      "presentationScene": "battle"
    },
    "c4_bt10": {
      "id": "c4_bt10",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“本舰打缆线，避开桅杆，给夜枭让出位置。”伊芙娜紧跟着点你，“灰鸢，退三公里，出弹道。”",
      "next": "c4_bt11"
    },
    "c4_bt11": {
      "id": "c4_bt11",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "舰炮曳光从左侧犁过去，缆线断在桅杆外侧，弹开的线头抽出一道白痕。\n自检倒计时归零。浮标指示灯暗了半秒，又亮起，序列没进去。\n平台腹侧四架带缆机同时拉起，其中一架掉头朝你们压来。",
      "next": "c4_bt11a"
    },
    "c4_bt11a": {
      "id": "c4_bt11a",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“护航艇逼近两公里，火控没开。”伊芙娜说，“灰鸢，航向不变，解除目标锁定。别递借口给它。”",
      "next": "c4_bt11b"
    },
    "c4_bt11b": {
      "id": "c4_bt11b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“序列卡在平台中继器里，桅杆没收到。”薇拉报来读数，“中继器在腹侧，拖着自己的缆。我够得到。”",
      "next": "c4_bt11c"
    },
    "c4_bt11c": {
      "id": "c4_bt11c",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭收平探测臂，贴着浮标太阳能板外缘切过去。第一根缆擦过肩甲，第二根被左手攥住。\n中继器在离手两米处炸开，碎片敲在浮标板上，闷响。\n平台推进器亮了一回，掉头偏向观测艇。",
      "next": "c4_bt12"
    },
    "c4_bt12": {
      "id": "c4_bt12",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“采集脉冲盯上夜枭桥接了！”诺瓦的键盘声猛地掐断，“它拿的是旧图，在找右腿端口。接收机早拆了，现在屏蔽在本舰干管里。平台不知道。”",
      "next": "c4_bt13"
    },
    "c4_bt13": {
      "id": "c4_bt13",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "narration",
      "text": "脉冲砸下，夜枭的机身白成一块。\n冲击波横推灰鸢半米，操纵杆在你掌心磕得发麻。",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "脉冲砸亮夜枭机身。\n她没躲，钉在二十秒前定下的位置，抬起右臂探测臂挡住朝桅杆溢出的光。机身被推横半米，站位一寸没挪。"
        },
        {
          "requires": [
            "vera_word_refused"
          ],
          "text": "脉冲把夜枭照得发白。\n薇拉自己改向，从侧面横切进来，把夜枭挡在脉冲和灰鸢左后之间。余波仍把灰鸢横推半米，操纵杆在你手里磕得虎口发麻。"
        }
      ],
      "next": "c4_bt13b",
      "sceneIf": [
        {
          "scene": "shot_c4_pulse_hit",
          "requires": [
            "vera_word_used"
          ]
        },
        {
          "scene": "shot_c4_pulse_cover",
          "requires": [
            "vera_word_refused"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "c4_bt13b": {
      "id": "c4_bt13b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“右腿读数偏半度，目视对不上。能走，跑起来会绊。”薇拉一口气报完。",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“二号位在位。”\n只报站位。声调跟会议室里复述授权时一模一样。"
        },
        {
          "requires": [
            "vera_word_refused"
          ],
          "text": "“刚才是我自己拐的。”薇拉紧接着说，“壳盖掀了，内盖还在，腿能动。”"
        }
      ],
      "next": "c4_bt14"
    },
    "c4_bt14": {
      "id": "c4_bt14",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“自己能回吗？不行就停，我过去接。别硬撑。”",
      "next": "c4_bt15"
    },
    "c4_bt15": {
      "id": "c4_bt15",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“能。”薇拉停了一拍，“我自己回。你别过来。”",
      "next": "c4_bt16"
    },
    "c4_bt16": {
      "id": "c4_bt16",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "平台腹侧最后一架带缆机掉头，缆线拖着扫过桅杆旁，在太阳能板上刮出一串火星。\n第五枚浮标还亮着，中途黑过一秒。桅杆中段那道白痕在灯下清清楚楚。\n平台提速，朝观测艇方向退去。",
      "next": "c4_bt17"
    },
    "c4_bt17": {
      "id": "c4_bt17",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vester",
      "text": "“四点四十一，第五枚通过自检。”维斯特语速不变，“这一格，你们拿到了。”\n“四份完整失效曲线已收到。加上这回干预，够我写一个冬天。”\n“诸位名字，我会照实列进去。”",
      "next": "c4_bt18"
    },
    "c4_bt18": {
      "id": "c4_bt18",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“返航。夜枭先入，灰鸢在门口留一个身位。”伊芙娜说，“护航艇又动了，还在射程外。别让它挤进回收线。”",
      "next": "c4_bt19"
    },
    "c4_bt19": {
      "id": "c4_bt19",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "nova",
      "text": "“三次识别询问，一个字没换。”诺瓦手指飞快，“观测艇在捞平台残片。好歹上面没人，今晚总算有件事省心。”",
      "next": "c4_bt20"
    },
    "c4_bt20": {
      "id": "c4_bt20",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭先进。她在机库上方悬了两秒，左手扶住舱门框，右臂三镜头探测臂收进锁定位，靠左腿关节和三次短促姿控喷流，把右腿一格一格收进来。右腿先落地，机身往右沉，又被她硬撑住。\n灰鸢跟着进门。卷帘落下，机库加压，门框白霜化开，顺格栅流成一道细线。\n墙上计时器停在五点零二分。",
      "next": "c4_bt21"
    },
    "c4_bt21": {
      "id": "c4_bt21",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“夜枭留架上，我来。”铎兰爬上检修台，先查腿再查壳，“锁扣断了一个，内盖还卡着。再飞，这片壳可能全掉。”\n他摸出卡箍盒看了一眼，塞回口袋：“灰鸢右腿外板明早修，先顾这条腿。今晚谁也别催。”",
      "next": "c4_h21"
    },
    "c4_h21": {
      "id": "c4_h21",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "机库维护灯关了一半。灰鸢和夜枭都停在架上，机体带着舱外的寒气，装甲边沿往下滴水，落在格栅上，一声，隔一会儿又一声。\n工具车靠墙当桌，保温桶敞着口，热汤的白气在冷空气里笔直往上冲。检修台上摊着掀开的壳盖，锁扣断口还咧着嘴。",
      "next": "c4_h22"
    },
    "c4_h22": {
      "id": "c4_h22",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“端着，趁热。”铎兰把一碗塞给薇拉，自己留一碗，“检修台全是油，坐箱子。这盖用了十年，结实。”\n他先坐下去示范，铜肘磕在铁盖上，蹦出一声脆响。",
      "next": "c4_h23"
    },
    "c4_h23": {
      "id": "c4_h23",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“有件事非说不可。”诺瓦蹲在货箱上敲碗，“连咸三天，我的舌头都快腌成咸菜了。明天谁去跟厨房提一句？提完我就闭嘴。”",
      "next": "c4_h24"
    },
    "c4_h24": {
      "id": "c4_h24",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“我去。先夸两句，再让他少搁半勺。”铎兰喝干碗底，“你去了，第一句没说完，他准以为你要换厨子。”\n他抹净碗沿，搁到桶边。",
      "next": "c4_h24b"
    },
    "c4_h24b": {
      "id": "c4_h24b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦倒掉半碗剩汤，勺子插回桶里，顺手把工具车上的扳手按尺寸排齐。铎兰的规矩，她照办，边排边摸笔，准备在架上标尺寸。\n薇拉收拢四只空碗，把自己的垫在最底下，碗把逐个转朝同一边，最后用手背压了压，确认不倒。\n换班的人从走道经过，往机库看了一眼，没进来。",
      "next": "c4_h25"
    },
    "c4_h25": {
      "id": "c4_h25",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜把最后一块面饼掰成四份，逐一分出去。递到薇拉手里时，她停了半秒。那只手缠着胶布，指节蹭着干掉的液压油。\n四个人捧着饼吃起来。远处泵机低鸣，近处机体冷却发出轻响，勺子偶尔碰一下碗沿。",
      "next": "c4_h25b"
    },
    "c4_h25b": {
      "id": "c4_h25b",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“还剩半碗。”薇拉提起勺子，先给伊芙娜添满，再给自己舀一点，“这点咸，喝得下。”\n她坐回箱上，慢慢放下腿，让敷料避开箱角。",
      "next": "c4_h26"
    },
    "c4_h26": {
      "id": "c4_h26",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“明早拆壳盖喊我。”空碗搁到膝头，“这回教我拆。以后自己的维护，我也想搭手。”",
      "next": "c4_h27"
    },
    "c4_h27": {
      "id": "c4_h27",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜点头，把四只碗收进桶里，用袖子抹了抹桶盖。\n五点十八分，走道灯一排排亮过来。换班的人到了，汤味还赖在机库里不走。",
      "next": "c4_f01"
    },
    "c4_f01": {
      "id": "c4_f01",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "五点二十一分，舰桥。\n第五枚浮标连过两次自检，另外四枚照旧黑着，霜环航道还是半条。护航艇跟着转了半个轨道，距离四十公里。\n损伤清单摊在战术台，十四行。第三行主换热器，第七行夜枭右腿壳盖。",
      "next": "c4_f02"
    },
    "c4_f02": {
      "id": "c4_f02",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“两段碎片还在，离港前定保管人。三家价都回完了，我们得留自己的安排。”伊芙娜把索引推到桌心。\n三张通道并排：“这回落笔就照办，谁也别回头翻案。”",
      "next": "c4_f03"
    },
    "c4_f03": {
      "id": "c4_f03",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "诺瓦把便签贴到索引上方：“四种，麻烦我也顺手列了。”\n“交舰务官，档案干净，调一次跟一次联合编号。铎兰带走，矿站抄图守线，缺件还得指望他们送。交灰塔，全份封存、摘要公开，往后得认它们管过。”\n她点到最后：“分四片。谁也少不了，调一次凑四个人。这个最难保管。”",
      "next": "c4_f04"
    },
    "c4_f04": {
      "id": "c4_f04",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“这次我不投票，钥匙牵着整条船。”薇拉按住碎片编号，“我只要一份摘要留舰。全份交谁、哪天交、谁签，都写清。我要找时，照这页能找到。”",
      "next": "c4_f05"
    },
    "c4_f05": {
      "id": "c4_f05",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“今天定。写进值班记录，签了字就照办。”",
      "next": "c4_choice_crew"
    },
    "c4_choice_crew": {
      "id": "c4_choice_crew",
      "kind": "choice",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录器索引停在桌心，两段碎片加起来只有巴掌大的读取头。\n半条航道、十四个矿站、三道收件口，外加船上四个人的名字，都盯着这把钥匙落进谁的口袋。",
      "choices": [
        {
          "id": "c4_key_ivna",
          "label": "交给伊芙娜：钥匙进渡鸦号值班链，摘要留船，调阅有记录。",
          "next": "out_ch4_concord",
          "reaction": "伊芙娜接过读取头，登记进舰务官柜子，采两次指纹，填三栏：时间、位置、调阅人。\n她在值班记录末尾添一行：本舰回绝三方报价，原因见上。写完广播全船：离轨，航向霜环外环。",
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
              "key": "bridge_key_holder",
              "value": "ivna"
            },
            {
              "type": "flag",
              "key": "bridge_key_ivna",
              "value": true
            }
          ]
        },
        {
          "id": "c4_key_doran",
          "label": "交给铎兰：副本随他下船到矿站，线由他们自己抄、自己守。",
          "next": "c4_f06",
          "reaction": "铎兰用三层防静电布裹好读取头，塞进工具箱第二格，钥匙挂上脖子，贴着锁骨。\n临走前，他从零件盒里摸出那块断口发白的卡箍，揣进兜里：“留个念想。”",
          "effects": [
            {
              "type": "trust",
              "who": "doran",
              "amount": 1
            },
            {
              "type": "standing",
              "who": "scarlet",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "bridge_key_holder",
              "value": "doran"
            },
            {
              "type": "flag",
              "key": "bridge_key_doran",
              "value": true
            }
          ]
        },
        {
          "id": "c4_key_nova",
          "label": "交给诺瓦：全份进灰塔封存档案，摘要在三条频道同步公开。",
          "next": "c4_f07",
          "reaction": "诺瓦打包全份，附九个校验块，收件口填灰塔观测局公共索引，抄送另外两家。\n上传前她截下文件列表，贴到值班板背面。正面照旧是四条底线，拿胶带压得死死的。",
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
              "key": "bridge_key_holder",
              "value": "nova"
            },
            {
              "type": "flag",
              "key": "bridge_key_nova",
              "value": true
            }
          ]
        },
        {
          "id": "c4_key_ship",
          "label": "谁也不给：读取头拆成四份，四人各持一份，凑齐才算数。",
          "next": "c4_f08",
          "reaction": "读取头拆成四片，分别装袋。伊芙娜收进内袋，铎兰锁进工具箱，诺瓦挂到颈绳内侧，薇拉把最后一袋放进救生背心内衬。\n四只袋子各写一个呼号。四份凑齐，才是一颗完整的读取头。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "bridge_key_holder",
              "value": "crew"
            },
            {
              "type": "flag",
              "key": "bridge_key_ship",
              "value": true
            }
          ]
        }
      ]
    },
    "c4_f06": {
      "id": "c4_f06",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“我搭零件船走一趟，把抄本送过去。”铎兰说，“路标他们自己挂，抄完自己关灯。有人留饭，我就拿你们等汤当由头。”\n出门前，他又按了两遍工具箱搭扣，确认锁死。",
      "next": "out_ch4_scarlet"
    },
    "c4_f07": {
      "id": "c4_f07",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“这回要改，得先改他们自己的公共索引。”她截下上传回执，“这套账我熟。现在轮到他们解释改动。”",
      "next": "out_ch4_spire"
    },
    "c4_f08": {
      "id": "c4_f08",
      "kind": "dialogue",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“以后调一次，得把四个人叫进同一间屋。”她给内衬贴好一圈白胶布，放进自己那一片，“挑个大家都没出事的日子吧。”\n背心扣紧，掌心按过那块硬处，确认从外面看不出来。",
      "next": "out_ch4_neutral",
      "sceneIf": [
        {
          "scene": "shot_c4_key_four_parts",
          "requires": [
            "bridge_key_ship"
          ],
          "forbids": [
            "bridge_key_ivna",
            "bridge_key_doran",
            "bridge_key_nova"
          ]
        }
      ],
      "presentationScene": "bridge"
    },
    "out_ch4_concord": {
      "id": "out_ch4_concord",
      "kind": "chapterOutcome",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch4_concord",
      "continuesTo": "ch05",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch4_concord",
          "value": true
        }
      ],
      "text": "六点十分，渡鸦号离了沧澜轨道。护航艇送到巡逻区边界，管制频道念完舷号，掉头。\n击杀令按会议室签下的决定留存。港区回一行：收件已登记，编号待复核。维修窗口压在安全处桌角，没落到船上。\n读取头进舰务官柜子，两次指纹、三个字段；摘要留在记录器底座下。矿站队列排第一，补给单三个数：干货、油料、冬装，按十四座矿站存量分。拿得到和拿不到的都在单上，主换热器那栏空着。\n内盖复查登记在三百小时后，登记人填她的呼号，末行添小字：当天不排飞行班。",
      "variants": [
        {
          "requires": [
            "c4_trade_concord"
          ],
          "text": "六点十分，渡鸦号离开沧澜轨道。护航艇送到巡逻区边界停住，管制频道念完舷号，掉头返航。\n击杀令照会议室签下的决定留存。四十八小时维修窗口编号贴在战术台侧面，型号后一行小字：需携舰接受核查。\n读取头进舰务官柜子，两次指纹、三个字段；摘要留在记录器底座下。矿站队列排第一，补给单三个数：干货、油料、冬装，按十四座矿站存量分。\n薇拉的内盖复查写在三百小时后，登记栏是她一笔一画填的呼号。下方添小字：第三百小时当天不排飞行班。"
        }
      ]
    },
    "out_ch4_scarlet": {
      "id": "out_ch4_scarlet",
      "kind": "chapterOutcome",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch4_scarlet",
      "continuesTo": "ch05",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch4_scarlet",
          "value": true
        }
      ],
      "text": "清晨，渡鸦号把零件船放进轨道。铎兰随船下地送抄本，顺口问矿站还剩多少油。\n联合值班记录添两行：一次没回应的定向呼叫，一次没署名的转发。护航艇绕了两圈，停在港区上空。\n抄件走老频率发两遍，第二遍才有人应，回字很短，署名栏空着。\n半条航道上，十四个点照排班收货。这回不靠配额：干货按矿站存量表分，油料按余量分，先紧最远两个点。矿站的人从旧舱门裁块临时内盖，比原件厚两毫米；薇拉自己装进右腿外侧旧壳，外罩、颜色、挂点没动，照报三百小时复查。",
      "variants": [
        {
          "requires": [
            "c4_trade_scarlet"
          ],
          "text": "清晨，渡鸦号放出零件船，铎兰随船下地。\n半小时后，沧澜到外环第一段手工路标亮了：旧货舱门改的，只对熟人亮。矿站油料从这天起记渡鸦号账上。\n击杀令抄件走老频率，对方回：收到了，谢。发信人栏空着。值班记录多一条未回应的定向呼叫。护航艇绕两圈，停在港区上空。\n半条航道上，十四座矿站照排班卸货。补给头回不靠配额：干货油料由矿站仓库出，账记在食堂墙上。矿站用旧舱门边角料裁内盖，厚两毫米；薇拉装进夜枭右腿旧壳，外罩挂点颜色没动。复查照报三百小时。"
        }
      ]
    },
    "out_ch4_spire": {
      "id": "out_ch4_spire",
      "kind": "chapterOutcome",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch4_spire",
      "continuesTo": "ch05",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch4_spire",
          "value": true
        }
      ],
      "text": "全份上传十九分钟，索引地址收到三份回执：港区、矿站老频率、观测艇。\n维斯特的观测艇没再靠近，只重校一次距离，停在离航方向侧后。记录照写：渡鸦号干预第五枚浮标，附四份失效曲线。\n本舰记录器只留摘要和备注：全份不在船上。文件列表截图进了诺瓦私人柜子，和空白数据卡搁在一起。\n外环十四座矿站同天收到公开摘要，五座回信，问的都是同一件事：线上驳船哪天能来。补给单排进队列：干货、冬装。索引地址抄上值班板正面，字小一号，抄完把笔递给薇拉签呼号。"
    },
    "out_ch4_neutral": {
      "id": "out_ch4_neutral",
      "kind": "chapterOutcome",
      "chapter": "ch04",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "outcomeId": "out_ch4_neutral",
      "continuesTo": "ch05",
      "onEnter": [
        {
          "type": "flag",
          "key": "out_ch4_neutral",
          "value": true
        }
      ],
      "text": "给三方的回绝只有一条：数据在船上，摘要在船上，要全份就上船谈。\n拆读取头前，伊芙娜在值班记录写下末行：本舰即日离开沧澜轨道，赴霜环外环送配给。护航艇跟到巡逻区边界，观测艇留下收平台残片，矿站老频率每四小时报一次天气。\n补给单照矿站存量表排：干货、油料、冬装，十四个点，最近一个在三天航程外。主换热器还是三种胶糊的那台机器，铎兰准备糊到入冬。\n薇拉把那片缝进救生背心内衬。起飞前，她去洗衣房开了滚筒锁死的机器，四个人的工装一起洗了。"
    }
  }
};

export default CHAPTER;
