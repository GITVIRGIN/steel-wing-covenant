// 钢翼盟约 — 终章 · 盟约（单一事实源，已合并 v6/v7/v8 修订）
export const CHAPTER = {
  "number": 9,
  "id": "ch09",
  "nodeIdPrefix": "fx_",
  "title": "终章 · 盟约",
  "badge": "终章",
  "status": "complete",
  "entry": "fx_01",
  "nextChapter": null,
  "contentTarget": {
    "mainPathCjk": 14000,
    "minMainPathCjk": 14000,
    "maxPreferredMainPathCjk": 15000,
    "note": "本轮用户口径：经由五个结局中任何一个的一条正常主干路径都要 ≥14,000 中文可读字符，目标区间 14,000–15,000。FULL_GAME_PLAN.json 登记的 13,000 是旧值，整合时以 contentActual 的实测量为准。"
  },
  "contentActual": {
    "mainPathCjk": 14615,
    "corpusCjk": 25181,
    "nodes": 301,
    "choices": 5,
    "choiceOptions": 19,
    "endings": 5,
    "mainPathByEnding": {
      "ending_concord_final": 14615,
      "ending_scarlet_final": 14311,
      "ending_spire_final": 14204,
      "ending_together": 14287,
      "ending_reset": 14466
    },
    "boundedPathRange": [
      14121,
      14615
    ],
    "measuredAt": "2026-09-12",
    "method": "drafts/ch09-selfcheck.mjs：按引擎语义（requires / nextIf / variants / choices / effects）从 fx_01 推进；主干路径只统计该路径真正显示过的文本（节点文本或命中变体 + 被选项 label 与 reaction），不把互斥分支相加；语料总量统计全章节点文本、变体、选项文案与 reaction 之和。CJK = /[\\u3400-\\u4DBF\\u4E00-\\u9FFF\\uF900-\\uFAFF]/，不含标点、空白、数字与拉丁字母。G26 文案修复（fx_08 / fx_16 / fx_16a / fx_63 / fx_c_05 去掉元叙述式的章节指代、袖标写成备用条）与资格旗标收口点后，按引擎口径复算的数字以 FULL_GAME_PLAN.json 与 FULL_GAME_READY.json 的登记为准；本条自检记录按当时的字节原样保留。"
  },
  "decisions": [
    "fx_choice_side",
    "fx_choice_bridge",
    "fx_choice_clause",
    "fx_choice_word",
    "fx_choice_stay",
    "v6_h1_offer_check",
    "v6_h1_offer_stop",
    "v6_h1_offer_commit",
    "v6_h1_rescue_choice",
    "v6_h1_evidence_choice",
    "v6_h1_real_stop_choice",
    "v6_concord_018",
    "v6_concord_047",
    "v6_concord_075",
    "v6_scarlet_018",
    "v6_scarlet_050",
    "v6_scarlet_083",
    "v6_spire_018",
    "v6_spire_047",
    "v6_spire_069",
    "v6_together_018",
    "v6_together_047",
    "v6_together_077",
    "v6_watch_choice_1",
    "v6_watch_choice_2",
    "v6_watch_choice_3",
    "v6_exodus_choice_1",
    "v6_exodus_choice_2",
    "v6_exodus_choice_3",
    "v6_lightship_choice_1",
    "v6_lightship_choice_2",
    "v6_lightship_choice_3",
    "v6_returned_choice_1",
    "v6_returned_choice_2",
    "v6_returned_choice_3"
  ],
  "outcomeNodeIds": [
    "ending_concord_final",
    "ending_scarlet_final",
    "ending_spire_final",
    "ending_together",
    "ending_reset",
    "ending_common_clock_hidden",
    "ending_watch_final",
    "ending_exodus_final",
    "ending_lightship_final",
    "ending_returned_final"
  ],
  "scenes": [
    "battle",
    "bridge",
    "commandroom",
    "reactor",
    "hangar",
    "ship_rail",
    "messhall",
    "orbit",
    "planet_approach",
    "city",
    "coast",
    "ship_rail_harbor",
    "bridge_harbor",
    "hangar_docked",
    "messhall_closed",
    "quarters",
    "medbay",
    "hold",
    "shore_receiver",
    "coast_night",
    "spacebattle",
    "seabattle",
    "ground_workshop",
    "shoreside_room",
    "hangar_duo",
    "workshop",
    "surface",
    "shot_c9_joint_assets",
    "shot_c9_early_sequence",
    "shot_c9_intercept_charge",
    "shot_c9_w9_active",
    "shot_bridge_sealed_close",
    "shot_bridge_dismantled_close",
    "shot_c9_vera_word_control",
    "shot_o1_regular_convoy",
    "shot_cost_reset_takeover",
    "shot_h1_inner_worksite",
    "shot_h1_three_worksites",
    "shot_h1_outer_worksite",
    "shot_h1_observers_extracted",
    "shot_h1_records_or_detention",
    "shot_h1_records_secured",
    "shot_h1_vester_detained",
    "shot_h1_live_stop",
    "shot_h1_stopwatch_moves",
    "shot_c9_w9_new_seat",
    "shot_o1_cargo_tow",
    "shot_o1_bulk_release",
    "shot_o1_auditors_evac",
    "shot_o1_tender_whole",
    "shot_o2_crowded_lane",
    "shot_o2_nightowl_bomb",
    "shot_o2_graykite_bomb",
    "shot_o2_resident_handoff",
    "shot_o3_calibration_rescue",
    "shot_o3_independent_instruments",
    "shot_o3_limit_service",
    "shot_o4_supply_rescue",
    "shot_o4_paid_shore_work",
    "shot_civilian_escort_two",
    "shot_o5_lock_tow",
    "shot_o5_tow_released",
    "shot_o5_crew_raft",
    "shot_o5_lock_board",
    "shot_o5_lock_precise",
    "shot_o6_migrants_board",
    "shot_o6_space_rearguard",
    "shot_o6_sea_transfer_rescue",
    "shot_o6_port_support",
    "shot_o7_buoy_salvage",
    "shot_o7_power_conversion",
    "shot_o7_civilian_repair",
    "shot_o7_fixed_lightship",
    "shot_o8_transport_rescue",
    "shot_o8_sealed_evac",
    "shot_o8_external_drive",
    "shot_o8_independent_departure",
    "shot_v9_ch09_mess_cards"
  ],
  "companionMilestones": {
    "ivna": [
      "编号与第五条在会议室里当面答完：她拒绝被当成一笔账，编号自己留着（fx_31、fx_33a、fx_choice_clause）",
      "接驳座由她执行，代价在反应堆舱里当场写清（fx_17a、fx_55、fx_60、fx_60a）",
      "五个结局里她的位置各自写完整：留舰进册、脱离编制做航道教官、干净身份与季度复核、留在船上做副手、只剩编号"
    ],
    "doran": [
      "桥的硬件由他执行，材料清单与用量用在他自己的嘴上写在桌上（fx_18a、fx_54、fx_58）",
      "工具箱第二格的处置在每个结局里都有明确落点（挂进清单、留在船上、熔掉钥匙、换锁）",
      "出港战斗里灰鸢的左肩替换板是他自己交出去的撞击面（fx_47、fx_47a、fx_48a、fx_48b）"
    ],
    "nova": [
      "校准队列、四十四号令与死航线残页在阵列自己的值班台上摊开，方式取决于她报告是否已经公开（fx_41）",
      "报告的结论栏与去留由她自己写、自己签；公开与否的后果在每个结局里各写一次（fx_39d、fx_59、fx_p_10、fx_t_05）",
      "她把自己写的那一条念给全舰听（fx_39d、fx_41、fx_50）"
    ],
    "vera": [
      "自己提出并执行测距记录：执行之前与执行之后两段校验值，由她自己署名（fx_25、fx_39e、fx_46a、fx_61c）",
      "在会议室里自己说出不签：执行人那一栏写的是 AU-11（fx_32）",
      "复位口令的最终处置由她当面听完并用自己的一行字收尾（fx_64、fx_66、fx_choice_word、fx_67）",
      "名字的结局由她自己签领：留名、签领、换身份、写在自己的日志上、只剩收到（五个结局各一段）"
    ]
  },
  "endings": {
    "ending_concord_final": {
      "id": "ending_concord_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 编入护航",
      "route": "concord",
      "routeName": "环带联合",
      "summary": "渡鸦号回到正规护航编制，配给与维护挂在监督条款下。人员签字与设备实物分册留档，出了事能逐格查到人。",
      "consequences": [
        "第七段与外环三个站的配给表绑在一起，按月公开；矿站那张回执上写着泵房第二台机重新开起来了。",
        "维斯特被从校准名册移到复核栏，权限没有恢复；他写的那套方法被钉在失败案例的附录上。",
        "基廷在会议室里把第五条处理完，回安全处写说明；档案里那一页执行人栏是空的。"
      ],
      "closure": {
        "mechanism": "记录与维护辖区交回联合护航序列，第七段的配给与公开核对由在场各方继续监督。{bridge_status}",
        "ship": "渡鸦号编入联合护航序列，进坞大修，编制保留；二号泵的旧管换成新的，最大加速度补回一档。",
        "companions": [
          "伊芙娜：留舰，编号进入正式序列，维护人一栏由她自己签；担保人一栏写着主角的呼号。",
          "铎兰：继续做机修长，影子线路挂上“储备配件”的名目写进船上清单，工具箱第二格照旧开着。",
          "诺瓦：被召回灰塔，仍保留私人频道；观测卡留下一部分在船上的档案柜里。",
          "薇拉：编制内、有编号、有担保人；她在登记说明上自己签领了那个名字，并开始照着表提要求。"
        ],
        "protagonist": "正式的联合军官，第三小队在册，档案里写着担保人一栏；呼号照旧被舰上的人叫。"
      },
      "classification": "ordinary",
      "characterStates": {
        "ivna": {
          "role": "联合护航序列 · 第三小队指挥",
          "faction": "concord"
        },
        "doran": {
          "role": "渡鸦号机修长",
          "faction": "concord"
        },
        "nova": {
          "role": "灰塔观测员 · 私人频道联络",
          "faction": "spire"
        },
        "vera": {
          "role": "联合护航序列机师 · 姓名由本人签领",
          "faction": "concord"
        }
      }
    },
    "ending_scarlet_final": {
      "id": "ending_scarlet_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 外环通航",
      "route": "scarlet",
      "routeName": "赤垣解放阵线",
      "summary": "矿站自己派人守线，渡鸦号留在外环跑补给。放弃联合保障后，燃料、维修和误点的账都由船上自己扛。",
      "consequences": [
        "二十一个锚标由矿站自己的维护队逐个点亮，亮一盏报一盏，维护班次写进矿站的表。",
        "维斯特的失败案例贴在矿站公告板上，正文没有他的名字；那一行写着不得进入第七段作业区。",
        "联合保留配给表的发放权，失去这一段的独家路权；路径审计把渡鸦号从护航名册上划掉。"
      ],
      "closure": {
        "mechanism": "锚点维护由矿站出人承担，渡鸦号在外环补给与护航，放弃联合的常规补给保障。{bridge_status}",
        "ship": "渡鸦号船籍注销，挂矿站的船牌，在外环跑补给与运输，靠运单结账。",
        "companions": [
          "伊芙娜：脱离联合编制，担任矿站航道教官，姓名与责任由本人签认。",
          "铎兰：回三〇九号站做外环联络员，修理册子留给船上的接班人。",
          "诺瓦：作为独立观测员署名，灰塔除名；已经公开的资料继续保留在原公开范围。",
          "薇拉：自己签领姓名，以独立机师身份参加需要她、也经她同意的工作。"
        ],
        "protagonist": "不再是军官，只是渡鸦号上那个有呼号的人；军籍证件交回，名册上只留班次。"
      },
      "classification": "ordinary",
      "characterStates": {
        "ivna": {
          "role": "外环矿站航道教官",
          "faction": null
        },
        "doran": {
          "role": "三〇九号站 · 外环联络员",
          "faction": "scarlet"
        },
        "nova": {
          "role": "独立观测员",
          "faction": null
        },
        "vera": {
          "role": "独立机师 · 姓名由本人签领",
          "faction": null
        }
      }
    },
    "ending_spire_final": {
      "id": "ending_spire_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 有限校准",
      "route": "spire",
      "routeName": "灰塔观测局",
      "summary": "渡鸦号靠一份有限校准合同换到合法航权。已公开的证据照旧可查，每份个人数据仍按本人划定的范围处理。",
      "consequences": [
        "维斯特的案例由塔自己写成失败的案例公开，第四个月他被调去整理旧档案。",
        "附件三的三条由诺瓦自己写：结论栏归观测员本人、检查不查人、她可以随时退出合同。",
        "船员各自的档案同时变干净：代价写成一张季度检查表，贴在储物格旁边。"
      ],
      "closure": {
        "mechanism": "灰塔保留有限校准合同，原始记录的既有公开范围和个人同意边界继续生效。{bridge_status}",
        "ship": "渡鸦号成为灰塔的合同船，拿到合法航权，代价是每季度一次船体与记录检查，范围写死在附件三。",
        "companions": [
          "伊芙娜：拿到干净的合法身份，档案上的“样本”被划掉，代价是每季度一次复核。",
          "铎兰：第一次用自己的全名签维修合同，合同里保住了“旧件可留用”那一条。",
          "诺瓦：升任观测员，第一份独立报告的结论栏写的是“不确定”。",
          "薇拉：用两段校验值换到合法身份，签了长期观察条款；条款末尾是她自己的签名。"
        ],
        "protagonist": "灰塔档案里的长期观察对象，档案内容可查；舰上的人仍然照着呼号叫你。"
      },
      "classification": "ordinary",
      "characterStates": {
        "ivna": {
          "role": "持合法身份的机师 · 定期本人复核",
          "faction": null
        },
        "doran": {
          "role": "独立签约机修长",
          "faction": null
        },
        "nova": {
          "role": "灰塔独立署名观测员",
          "faction": "spire"
        },
        "vera": {
          "role": "持合法身份的机师 · 本人确认观察边界",
          "faction": null
        }
      }
    },
    "ending_together": {
      "id": "ending_together",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 无档航行",
      "route": "together",
      "routeName": "渡鸦号自己",
      "summary": "渡鸦号照自己写的规矩独立跑船，靠维修、运输和护航挣口粮。神经桥接口停在只读状态，没再进任何一家的档案。",
      "consequences": [
        "第七段不再有独家控制权；维护队由矿站出人，读的权限写进他们自己的表。",
        "维斯特的整份数据没有写完，塔把这一段挂进未完成项，没有编案例号。",
        "第五条的原件留在船上；渡鸦号的规矩自己写，写在会议室记录本第一页。"
      ],
      "closure": {
        "mechanism": "本舰承担独立维修、运输与护航，锚点由矿站实际维护，各方均不获得本舰的独占接管权。{bridge_status}",
        "ship": "渡鸦号没有船籍、没有归属港，靠维修与运输活着；船上十一条规矩写在会议室记录本第一页。",
        "companions": [
          "伊芙娜：把袖标收进储物格，编制不交也不填表，留在船上做副手。",
          "铎兰：熔掉工具箱第二格的钥匙，把抽屉里的清单抄到抽屉外面。",
          "诺瓦：被灰塔除名，留舰做独立观测与联络；原始记录按既有公开和保管范围保留，私人卡只放个人补记。",
          "薇拉：拒绝复位口令、拒绝编制；名字写在自己的维护日志第一页第一行。"
        ],
        "protagonist": "没有编制、没有军衔，只有一个呼号和一条船；军籍档最后一页写着离职。"
      },
      "classification": "ordinary",
      "characterStates": {
        "ivna": {
          "role": "渡鸦号副手",
          "faction": null
        },
        "doran": {
          "role": "渡鸦号机修长 · 独立承接维修",
          "faction": null
        },
        "nova": {
          "role": "独立观测与联络",
          "faction": null
        },
        "vera": {
          "role": "独立机师 · 自行确认班次",
          "faction": null
        }
      }
    },
    "ending_reset": {
      "id": "ending_reset",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 服从命令",
      "route": "reset",
      "routeName": "无（代价结局）",
      "summary": "复位口令念出去，联合接管舰上编制和这一段调度。四位同行者还在各自岗位，那次选择已经改变了他们之间的距离。",
      "consequences": [
        "写入授权分三批上缴，接驳座的线束抽走并按联合规格封板；装备记录一天一行，没有空白。",
        "维斯特的实验被记成一次普通的校准事故，半年后他在另一条航道上继续做校准。",
        "档案干净、评价优秀；名册上你的那一行只有编号和班次，呼号那一栏空着。"
      ],
      "closure": {
        "mechanism": "联合接管本段调度与舰上编制，执行线束与写入路径按实际交接拆除；已经公开的记录继续存在。{bridge_status}",
        "ship": "渡鸦号回到联合序列，进坞大修，编制一个不少，四个人都在各自的岗位上。",
        "companions": [
          "伊芙娜：执行完最后一个命令，命令照流程交，不再跟主角多说一句。",
          "铎兰：换掉工具箱的锁，钥匙挂在腰间，不再动手修主角的机。",
          "诺瓦：报告里把呼号换成舰号，结论栏写的是“执行到位”。",
          "薇拉：答复只剩两个字；维护日志的备注栏空了一个月，没有再问过为什么。"
        ],
        "protagonist": "档案干净、评价优秀；登舰名册上只有编号和班次，呼号栏被留空。"
      },
      "classification": "cost"
    },
    "ending_common_clock_hidden": {
      "id": "ending_common_clock_hidden",
      "chapter": "ch09",
      "kind": "ending",
      "classification": "hidden",
      "title": "隐藏结局 · 零点共校",
      "route": "common-clock",
      "routeName": "三方共同维护",
      "summary": "独立证据、实际救援和兑现过的停止权，让三处愿意各留原件、共同互校。独占筹码交了出去，首班由船上担；神经桥没有新写入。",
      "consequences": [
        "原始指令舱由共同保管人开封，维斯特的签发权被暂停，后续追责由公开证据继续。",
        "过境船改用可复核的慢速范围，下一班按实际停止、重测和损失接手；通航需要持续有人愿意维护。",
        "个人的数据与操作边界由本人逐次确认，停止会带来减速或等待，也会被如实保留。"
      ],
      "closure": {
        "mechanism": "东点、外桥、内圈各留原始读数，逐段互校、公开交接；当班人可以叫停自己的操作。渡鸦号这一趟改用现场维护。{bridge_status}",
        "ship": "渡鸦号交出独占的原件与筹码，承担首班维护，以后照共同班表轮值。航行和补给按商定的办法走，后续班次由各方接替。",
        "companions": [
          "伊芙娜：守舰桥、带首班护航，亲自签认军籍和责任调查；以后的操作范围重新核准。",
          "铎兰：带维护班交接夹具和索具，班表上也写好了自己的回港假日。",
          "诺瓦：把原件交给共同保管人，供各方复核；报告保留自己的署名，个人资料另外征询本人。",
          "薇拉：参加测距，教接班人认读数，按自己签下的约定处理检查与口令。她按动了那只一直停在零位的秒表。"
        ],
        "protagonist": "你和其他当班人一起接受公开核对。船上少了独占的筹码，多了能接班的人。以后的航次里，你与薇拉继续商量工作，也慢慢安排工作以外的日子。"
      },
      "variants": [
        {
          "requires": [
            "ev6_h1_vester_detained"
          ],
          "consequences": [
            "维斯特与主观察席由检查组扣留，艇内原件当场封存；散失的外置记录仍需继续寻找和核对。",
            "过境船改用可复核的慢速范围，下一班按实际停止、重测和损失接手；通航需要持续有人愿意维护。",
            "个人的数据与操作边界由本人逐次确认，停止会带来减速或等待，也会被如实保留。"
          ]
        }
      ],
      "characterStates": {
        "ivna": {
          "role": "共同维护首班 · 舰桥负责人",
          "faction": "concord"
        },
        "doran": {
          "role": "现场维护班长",
          "faction": null
        },
        "nova": {
          "role": "共同保管与独立复核",
          "faction": null
        },
        "vera": {
          "role": "自愿测距与交班教学",
          "faction": null
        }
      }
    },
    "ending_watch_final": {
      "id": "ending_watch_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 护航团",
      "route": "watch",
      "routeName": "霜环共同护航团",
      "summary": "清场与求援之间，渡鸦号跟一线护航艇合力把民船送到下一处灯下。护航团按班表运转，指挥权交到下一班手里，航道没落在任何一方手里。",
      "consequences": [
        "共同护航先覆盖这一段，不取代所有港口和配给制度；下一班需要真实的燃料、人员与接班。",
        "获救艇员可以返港，加入护航团是新的自愿选择，不是救命之恩换来的服从。",
        "已完成写入、封座或拆除的事实保留，本支线没有调用新的神经写入。"
      ],
      "closure": {
        "mechanism": "联合负责主干登记，矿站报船期，灰塔交校准结果。护航团靠现有锚点和被动测距领航，按班表接送过境船，通行权由各方共同维持。",
        "ship": "渡鸦号成为共同护航团的轮值旗舰。油料、弹药和修理按现有余量安排；交班时，下一班接过指挥。",
        "companions": [
          "伊芙娜：负责当班护航指令，交班时签清责任；自己的值勤和身份手续也由她签。",
          "铎兰：继续做机修长，把修理册和待办工单交给接班人，排好自己的归港假日。",
          "诺瓦：保存各方都能复核的现场记录，医疗资料和私人通信另行保管。",
          "薇拉：留在二号位，轮班教民船观察手。她自己排课和休息，也约了慢船上的人去看日出。"
        ],
        "protagonist": "你继续当班指挥，为自己签下的护航安排负责。值勤结束，把位置交给下一班，才轮到你安排自己的时间。"
      },
      "variants": [
        {
          "requires": [
            "ev6_watch_escort_saved",
            "ev6_watch_delay_accepted",
            "ev6_watch_led_first"
          ],
          "consequences": [
            "受困护航艇保住了，渡鸦号多耗侧推并留下外板伤；回港要真实检修。",
            "船队错过一班潮窗，护航方承担等候期的取暖、口粮与伤员转送。",
            "渡鸦号领第一班，近场由同行艇保护，抵达后转送伤员并按时轮换。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_escort_saved",
            "ev6_watch_delay_accepted",
            "ev6_watch_relief_first"
          ],
          "consequences": [
            "受困护航艇保住了，渡鸦号多耗侧推并留下外板伤；回港要真实检修。",
            "船队错过一班潮窗，护航方承担等候期的取暖、口粮与伤员转送。",
            "同行艇领第一班，渡鸦号先送伤员，随后返回接班。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_escort_saved",
            "ev6_watch_boarding_used",
            "ev6_watch_led_first"
          ],
          "consequences": [
            "受困护航艇保住了，渡鸦号多耗侧推并留下外板伤；回港要真实检修。",
            "机务班完成无人锁架卸压，灰鸢多承受一段载荷；工具和肩板的损失进入实际检修。",
            "渡鸦号领第一班，近场由同行艇保护，抵达后转送伤员并按时轮换。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_escort_saved",
            "ev6_watch_boarding_used",
            "ev6_watch_relief_first"
          ],
          "consequences": [
            "受困护航艇保住了，渡鸦号多耗侧推并留下外板伤；回港要真实检修。",
            "机务班完成无人锁架卸压，灰鸢多承受一段载荷；工具和肩板的损失进入实际检修。",
            "同行艇领第一班，渡鸦号先送伤员，随后返回接班。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_escort_saved",
            "ev6_watch_ammo_spent",
            "ev6_watch_led_first"
          ],
          "consequences": [
            "受困护航艇保住了，渡鸦号多耗侧推并留下外板伤；回港要真实检修。",
            "有限弹药用于无人动力段，后续近场防护必须由同行艇分担。",
            "渡鸦号领第一班，近场由同行艇保护，抵达后转送伤员并按时轮换。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_escort_saved",
            "ev6_watch_ammo_spent",
            "ev6_watch_relief_first"
          ],
          "consequences": [
            "受困护航艇保住了，渡鸦号多耗侧推并留下外板伤；回港要真实检修。",
            "有限弹药用于无人动力段，后续近场防护必须由同行艇分担。",
            "同行艇领第一班，渡鸦号先送伤员，随后返回接班。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_crew_evacuated",
            "ev6_watch_delay_accepted",
            "ev6_watch_led_first"
          ],
          "consequences": [
            "艇员全部撤出，原艇留给牵引架；护航团少一条可用军艇，由同行者共同补位。",
            "船队错过一班潮窗，护航方承担等候期的取暖、口粮与伤员转送。",
            "渡鸦号领第一班，近场由同行艇保护，抵达后转送伤员并按时轮换。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_crew_evacuated",
            "ev6_watch_delay_accepted",
            "ev6_watch_relief_first"
          ],
          "consequences": [
            "艇员全部撤出，原艇留给牵引架；护航团少一条可用军艇，由同行者共同补位。",
            "船队错过一班潮窗，护航方承担等候期的取暖、口粮与伤员转送。",
            "同行艇领第一班，渡鸦号先送伤员，随后返回接班。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_crew_evacuated",
            "ev6_watch_boarding_used",
            "ev6_watch_led_first"
          ],
          "consequences": [
            "艇员全部撤出，原艇留给牵引架；护航团少一条可用军艇，由同行者共同补位。",
            "机务班完成无人锁架卸压，灰鸢多承受一段载荷；工具和肩板的损失进入实际检修。",
            "渡鸦号领第一班，近场由同行艇保护，抵达后转送伤员并按时轮换。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_crew_evacuated",
            "ev6_watch_boarding_used",
            "ev6_watch_relief_first"
          ],
          "consequences": [
            "艇员全部撤出，原艇留给牵引架；护航团少一条可用军艇，由同行者共同补位。",
            "机务班完成无人锁架卸压，灰鸢多承受一段载荷；工具和肩板的损失进入实际检修。",
            "同行艇领第一班，渡鸦号先送伤员，随后返回接班。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_crew_evacuated",
            "ev6_watch_ammo_spent",
            "ev6_watch_led_first"
          ],
          "consequences": [
            "艇员全部撤出，原艇留给牵引架；护航团少一条可用军艇，由同行者共同补位。",
            "有限弹药用于无人动力段，后续近场防护必须由同行艇分担。",
            "渡鸦号领第一班，近场由同行艇保护，抵达后转送伤员并按时轮换。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_watch_crew_evacuated",
            "ev6_watch_ammo_spent",
            "ev6_watch_relief_first"
          ],
          "consequences": [
            "艇员全部撤出，原艇留给牵引架；护航团少一条可用军艇，由同行者共同补位。",
            "有限弹药用于无人动力段，后续近场防护必须由同行艇分担。",
            "同行艇领第一班，渡鸦号先送伤员，随后返回接班。",
            "公共护航纪律约束包括渡鸦号在内的每艘船；获救者可以回家。",
            "桥的既有实际处置保持，本路线无额外写入。"
          ]
        }
      ],
      "characterStates": {
        "ivna": {
          "role": "共同护航轮值 · 舰桥指挥",
          "faction": null
        },
        "doran": {
          "role": "护航团机修长",
          "faction": null
        },
        "nova": {
          "role": "共同护航观测与联络",
          "faction": null
        },
        "vera": {
          "role": "二号位机师 · 民船观察教学",
          "faction": null
        }
      }
    },
    "ending_exodus_final": {
      "id": "ending_exodus_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 迁往澜港",
      "route": "exodus",
      "routeName": "沧澜自愿迁航",
      "classification": "ordinary",
      "summary": "渡鸦号把愿意走的人送过追赶和风浪，给留守的人留下能过日子的工具。船停进澜港，卸下远航战备，换来每天都要动手修补的新生活。",
      "consequences": [],
      "closure": {
        "mechanism": "迁居的人到澜港安顿，留守矿站的人收下滤网和工具，补给联络继续。矿权和航道争执仍在谈，船只照实测航迹出入。",
        "ship": "渡鸦号退出远航战备，停在旧港位，腾出住舱和救护床位，接上岸边的生活设施。将来若要远航，先找好岸上接替，再花几周复接设备。",
        "companions": [
          "伊芙娜：在港区教靠岸演练，下课后有自己的下午，可以陪居民走走海堤。",
          "铎兰：在工坊教修理，也跟当地师傅认电路。工具按借用清单归还，下午的活交给接班人。",
          "诺瓦：发当地潮报，接通家信；各方资料照原来的约定保管，病例留给本人。",
          "薇拉：参加近岸救援和小驳教学，在岸上租下一间房。她安排自己的出门和休息，也有了能请同伴吃饭的地方。"
        ],
        "protagonist": "你接下住处、救援和岸上补给的协调工作。每家去哪里、以后怎样过，都由他们自己来告诉你。"
      },
      "variants": [
        {
          "requires": [
            "ev6_exodus_heavy_cargo_left",
            "ev6_exodus_fuel_spent",
            "ev6_exodus_tools_lost"
          ],
          "consequences": [
            "加工机架留在矿站，迁居者先借岸上机具开工。",
            "居民保住矿料；母舰耗去赶路燃料，多停一夜并错过最早接驳潮。",
            "海难中先救人，旧工具和量具沉入深槽；借来的工具可开工，替不了家中旧物。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_heavy_cargo_left",
            "ev6_exodus_fuel_spent",
            "ev6_exodus_tools_recovered"
          ],
          "consequences": [
            "加工机架留在矿站，迁居者先借岸上机具开工。",
            "居民保住矿料；母舰耗去赶路燃料，多停一夜并错过最早接驳潮。",
            "人与工具一起上岸，灰鸢停机检修，冷暴露者接受额外医护；除盐修复需要真实工时。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_heavy_cargo_left",
            "ev6_exodus_ore_released",
            "ev6_exodus_tools_lost"
          ],
          "consequences": [
            "加工机架留在矿站，迁居者先借岸上机具开工。",
            "居民割舍这季矿料，母舰垫付首周起居；开店的本钱仍须重新积攒。",
            "海难中先救人，旧工具和量具沉入深槽；借来的工具可开工，替不了家中旧物。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_heavy_cargo_left",
            "ev6_exodus_ore_released",
            "ev6_exodus_tools_recovered"
          ],
          "consequences": [
            "加工机架留在矿站，迁居者先借岸上机具开工。",
            "居民割舍这季矿料，母舰垫付首周起居；开店的本钱仍须重新积攒。",
            "人与工具一起上岸，灰鸢停机检修，冷暴露者接受额外医护；除盐修复需要真实工时。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_machine_carried",
            "ev6_exodus_fuel_spent",
            "ev6_exodus_tools_lost"
          ],
          "consequences": [
            "加工机架抵岸，渡鸦号已拆去远航检修架，大检修依赖岸上工坊。",
            "居民保住矿料；母舰耗去赶路燃料，多停一夜并错过最早接驳潮。",
            "海难中先救人，旧工具和量具沉入深槽；借来的工具可开工，替不了家中旧物。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_machine_carried",
            "ev6_exodus_fuel_spent",
            "ev6_exodus_tools_recovered"
          ],
          "consequences": [
            "加工机架抵岸，渡鸦号已拆去远航检修架，大检修依赖岸上工坊。",
            "居民保住矿料；母舰耗去赶路燃料，多停一夜并错过最早接驳潮。",
            "人与工具一起上岸，灰鸢停机检修，冷暴露者接受额外医护；除盐修复需要真实工时。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_machine_carried",
            "ev6_exodus_ore_released",
            "ev6_exodus_tools_lost"
          ],
          "consequences": [
            "加工机架抵岸，渡鸦号已拆去远航检修架，大检修依赖岸上工坊。",
            "居民割舍这季矿料，母舰垫付首周起居；开店的本钱仍须重新积攒。",
            "海难中先救人，旧工具和量具沉入深槽；借来的工具可开工，替不了家中旧物。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        },
        {
          "requires": [
            "ev6_exodus_machine_carried",
            "ev6_exodus_ore_released",
            "ev6_exodus_tools_recovered"
          ],
          "consequences": [
            "加工机架抵岸，渡鸦号已拆去远航检修架，大检修依赖岸上工坊。",
            "居民割舍这季矿料，母舰垫付首周起居；开店的本钱仍须重新积攒。",
            "人与工具一起上岸，灰鸢停机检修，冷暴露者接受额外医护；除盐修复需要真实工时。",
            "迁居和留站均逐人确认，渡鸦号的长期港用改造已经实际开始。",
            "桥的实际处置完整继承，本线不重建或重开写入口。"
          ]
        }
      ],
      "characterStates": {
        "ivna": {
          "role": "港区靠岸演练教官",
          "faction": null
        },
        "doran": {
          "role": "岸上工坊 · 修理教学",
          "faction": null
        },
        "nova": {
          "role": "当地潮报与联络",
          "faction": null
        },
        "vera": {
          "role": "近岸救援与小驳教学",
          "faction": null
        }
      }
    },
    "ending_lightship_final": {
      "id": "ending_lightship_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 留下的灯船",
      "route": "lightship",
      "routeName": "外环维修灯船",
      "classification": "ordinary",
      "summary": "渡鸦号把远航准备交给一段慢船必经的水路，回收航标、改接供电，陪巡检班熬过第一次失准，最后把值班椅交到别人手里。灯照得不远，下一班有人回来接手。",
      "consequences": [],
      "closure": {
        "mechanism": "维修支路提供换电、修复和逐次测距，容量按工位和轮值人数公示。第七段主干仍照此前议定的办法运行，慢船在支路等候、交班、再出发。",
        "ship": "渡鸦号把远航功率和散热支路接到检修负荷上，保留姿态控制与短距转泊。恢复远航需要进坞几周，灯船的活也得先交给别处。",
        "companions": [
          "伊芙娜：排轮值、交接和停航表，对外报能接几条船，也在表上给大家留下休息。",
          "铎兰：带普通巡检人员认接头、换损件。第三班开工时，扳手已经交到别人手里。",
          "诺瓦：公布误差、停航和服务容量；后来的人测出新偏差，就带着记录回来改。",
          "薇拉：让巡检艇自己完成维修，按约定叫停失准作业。下班后，她会去补给船学做点心。"
        ],
        "protagonist": "你守着这段固定的维修支路，安排出动、等待与交接。下一班来时，椅子交出去，余下的时间归你自己。"
      },
      "variants": [
        {
          "requires": [
            "ev6_lightship_shell_saved",
            "ev6_lightship_continuous_charge",
            "ev6_lightship_convoy_held"
          ],
          "consequences": [
            "保住服务标壳体，母舰外板和空架受损，后续巡检的保温与工时较稳定。",
            "充电台连续运行，空机库无人时降温，临时检修须等待暖好的正式工位。",
            "第一批全队停等，灯船共同补偿失活菌种，额外供电挤掉一批电池充电。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_shell_saved",
            "ev6_lightship_continuous_charge",
            "ev6_lightship_convoy_split"
          ],
          "consequences": [
            "保住服务标壳体，母舰外板和空架受损，后续巡检的保温与工时较稳定。",
            "充电台连续运行，空机库无人时降温，临时检修须等待暖好的正式工位。",
            "先行轻船保住急货，灰鸢耗去返航以外余油，下一班出动与相应服务关闭。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_shell_saved",
            "ev6_lightship_warm_workshop",
            "ev6_lightship_convoy_held"
          ],
          "consequences": [
            "保住服务标壳体，母舰外板和空架受损，后续巡检的保温与工时较稳定。",
            "检修间维持温暖，充电班次减少，灯船为等候船承担基本取暖与口粮。",
            "第一批全队停等，灯船共同补偿失活菌种，额外供电挤掉一批电池充电。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_shell_saved",
            "ev6_lightship_warm_workshop",
            "ev6_lightship_convoy_split"
          ],
          "consequences": [
            "保住服务标壳体，母舰外板和空架受损，后续巡检的保温与工时较稳定。",
            "检修间维持温暖，充电班次减少，灯船为等候船承担基本取暖与口粮。",
            "先行轻船保住急货，灰鸢耗去返航以外余油，下一班出动与相应服务关闭。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_open_frame",
            "ev6_lightship_continuous_charge",
            "ev6_lightship_convoy_held"
          ],
          "consequences": [
            "只收回标芯，开放检修架多占一趟舱外工时，普通巡检艇需在遮蔽位置靠稳。",
            "充电台连续运行，空机库无人时降温，临时检修须等待暖好的正式工位。",
            "第一批全队停等，灯船共同补偿失活菌种，额外供电挤掉一批电池充电。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_open_frame",
            "ev6_lightship_continuous_charge",
            "ev6_lightship_convoy_split"
          ],
          "consequences": [
            "只收回标芯，开放检修架多占一趟舱外工时，普通巡检艇需在遮蔽位置靠稳。",
            "充电台连续运行，空机库无人时降温，临时检修须等待暖好的正式工位。",
            "先行轻船保住急货，灰鸢耗去返航以外余油，下一班出动与相应服务关闭。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_open_frame",
            "ev6_lightship_warm_workshop",
            "ev6_lightship_convoy_held"
          ],
          "consequences": [
            "只收回标芯，开放检修架多占一趟舱外工时，普通巡检艇需在遮蔽位置靠稳。",
            "检修间维持温暖，充电班次减少，灯船为等候船承担基本取暖与口粮。",
            "第一批全队停等，灯船共同补偿失活菌种，额外供电挤掉一批电池充电。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        },
        {
          "requires": [
            "ev6_lightship_open_frame",
            "ev6_lightship_warm_workshop",
            "ev6_lightship_convoy_split"
          ],
          "consequences": [
            "只收回标芯，开放检修架多占一趟舱外工时，普通巡检艇需在遮蔽位置靠稳。",
            "检修间维持温暖，充电班次减少，灯船为等候船承担基本取暖与口粮。",
            "先行轻船保住急货，灰鸢耗去返航以外余油，下一班出动与相应服务关闭。",
            "普通巡检人员独立完成停机、更换和回报，Vera离岗休息后服务仍可交接。",
            "灯船仅提供有限局部服务；桥的原处置保留，没有额外写入。"
          ]
        }
      ],
      "characterStates": {
        "ivna": {
          "role": "灯船轮值负责人",
          "faction": null
        },
        "doran": {
          "role": "灯船维护与巡检培训",
          "faction": null
        },
        "nova": {
          "role": "灯船实测与通航公告",
          "faction": null
        },
        "vera": {
          "role": "自愿轮值机师 · 巡检教学",
          "faction": null
        }
      }
    },
    "ending_returned_final": {
      "id": "ending_returned_final",
      "kind": "ending",
      "chapter": "ch09",
      "title": "结局 · 带人归来",
      "route": "returned",
      "routeName": "个案救援与转诊通道",
      "classification": "ordinary",
      "summary": "阿肆带来的新运输单问出五种回答。渡鸦号截停回收船，留下三人照护，把另外两人送去自己挑的地方。薇拉后来带着自己的打算离舰，获救的人没被编成新队伍。",
      "consequences": [],
      "closure": {
        "mechanism": "求助的人、接诊的医护与有限的床位接成一条联络线。程序证据按约定公开，住址和病例由本人决定交给谁。第七段和桥接装置仍按此前的处置保管。",
        "ship": "渡鸦号保留机动母舰的用途，划出临时床位与复查空间。部分补给港不再接纳它；下一次出航前，船上得先补齐维修、燃料和医疗耗材。",
        "companions": [
          "伊芙娜：接下船舶问询，带船寻找能接受救治条件的泊位。",
          "铎兰：腾出三张床，留好担架通道，再回机库修受扭的挂件。想学修理的人，等歇够了再来找他。",
          "诺瓦：分别保存转运影像、动作记录与各人的证言。缺失的原件单独注明，医疗资料按本人同意交接。",
          "薇拉：逐个听取去留意见，替阿棠联系了民用接收艇。后来她坐普通交通艇陪同转诊，夜枭留舰检修。"
        ],
        "protagonist": "你继续协调这条船能接下的救援。有人留下，有人离舰。你和薇拉在回信里说起近况，也商量下一次见面。"
      },
      "variants": [
        {
          "requires": [
            "ev6_returned_early_rescue",
            "ev6_returned_drive_captured",
            "ev6_returned_port_fees_spent"
          ],
          "consequences": [
            "先接人再断中继，保住连续实时记录，本舰最初的航迹已被接收区获知。",
            "完整接住无人驱动箱，保留收索原件；本舰多耗姿态燃料，灰鸢挂钩须检修。",
            "民用医护及时完成设备检查；四天泊费消耗储备，本舰大修推迟。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_rescue",
            "ev6_returned_drive_captured",
            "ev6_returned_outer_station"
          ],
          "consequences": [
            "先接人再断中继，保住连续实时记录，本舰最初的航迹已被接收区获知。",
            "完整接住无人驱动箱，保留收索原件；本舰多耗姿态燃料，灰鸢挂钩须检修。",
            "外环站接手有限照护，船上付出更长航行与耗材；进一步设备检查仍须转诊等待。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_rescue",
            "ev6_returned_drive_destroyed",
            "ev6_returned_port_fees_spent"
          ],
          "consequences": [
            "先接人再断中继，保住连续实时记录，本舰最初的航迹已被接收区获知。",
            "切离并打停无人驱动箱，消耗弹药并失去该原件；人的回话与外部影像仍在。",
            "民用医护及时完成设备检查；四天泊费消耗储备，本舰大修推迟。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_rescue",
            "ev6_returned_drive_destroyed",
            "ev6_returned_outer_station"
          ],
          "consequences": [
            "先接人再断中继，保住连续实时记录，本舰最初的航迹已被接收区获知。",
            "切离并打停无人驱动箱，消耗弹药并失去该原件；人的回话与外部影像仍在。",
            "外环站接手有限照护，船上付出更长航行与耗材；进一步设备检查仍须转诊等待。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_relay_cut",
            "ev6_returned_drive_captured",
            "ev6_returned_port_fees_spent"
          ],
          "consequences": [
            "先断外部中继，减少追踪，转运实录不再连续，接驳多用保温与医疗物资。",
            "完整接住无人驱动箱，保留收索原件；本舰多耗姿态燃料，灰鸢挂钩须检修。",
            "民用医护及时完成设备检查；四天泊费消耗储备，本舰大修推迟。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_relay_cut",
            "ev6_returned_drive_captured",
            "ev6_returned_outer_station"
          ],
          "consequences": [
            "先断外部中继，减少追踪，转运实录不再连续，接驳多用保温与医疗物资。",
            "完整接住无人驱动箱，保留收索原件；本舰多耗姿态燃料，灰鸢挂钩须检修。",
            "外环站接手有限照护，船上付出更长航行与耗材；进一步设备检查仍须转诊等待。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_relay_cut",
            "ev6_returned_drive_destroyed",
            "ev6_returned_port_fees_spent"
          ],
          "consequences": [
            "先断外部中继，减少追踪，转运实录不再连续，接驳多用保温与医疗物资。",
            "切离并打停无人驱动箱，消耗弹药并失去该原件；人的回话与外部影像仍在。",
            "民用医护及时完成设备检查；四天泊费消耗储备，本舰大修推迟。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        },
        {
          "requires": [
            "ev6_returned_early_relay_cut",
            "ev6_returned_drive_destroyed",
            "ev6_returned_outer_station"
          ],
          "consequences": [
            "先断外部中继，减少追踪，转运实录不再连续，接驳多用保温与医疗物资。",
            "切离并打停无人驱动箱，消耗弹药并失去该原件；人的回话与外部影像仍在。",
            "外环站接手有限照护，船上付出更长航行与耗材；进一步设备检查仍须转诊等待。",
            "五位当事人分别确认去向；三位登舰、两位选择民用接收，不同意加入任何队伍也得到照护。",
            "Vera自行陪同转诊，夜枭留舰检修；关系与任务的以后均需继续由当事人作答。"
          ]
        }
      ],
      "characterStates": {
        "ivna": {
          "role": "救援船舰桥负责人",
          "faction": null
        },
        "doran": {
          "role": "救援船机修与舱室改造",
          "faction": null
        },
        "nova": {
          "role": "运输见证与医疗联络",
          "faction": null
        },
        "vera": {
          "role": "独立转诊陪行与获救者联络",
          "faction": null
        }
      }
    }
  },
  "outcomes": {},
  "nodes": {
    "fx_01": {
      "id": "fx_01",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "霜环锚地的灯排成冷白点阵，从舷窗左侧铺到看不见的尽头。外圈是联合护航群，中间航道挤着赤垣矿砂船，灰塔四条校准补给艇卡死咽喉。渡鸦号夹在三种涂装之间，四百二十米船身，三段推进环各对一方。炮口全盖着，没人先眨眼。",
      "next": "fx_01a"
    },
    "fx_01a": {
      "id": "fx_01a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "联合三艘护航舰，炮口罩着炮口。赤垣十四条矿砂船，货架焊满临时支架。灰塔四条校准艇没炮，尾部天线死咬锚标。阵列读数每跳一格，三边各有一条频道报时，秒数咬得死紧。",
      "next": "fx_01b"
    },
    "fx_01b": {
      "id": "fx_01b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "三边都没打算先开火，可昨夜那场谁都记着：渡鸦号干过什么，各家手里一份，正式通话里还留着回音。锚标阵列正中那串灯最齐，冷白一排，谁都不肯先移开视线。",
      "variants": [
        {
          "requires": [
            "out_ch8_concord"
          ],
          "text": "联合护航群里，有人认出渡鸦号舷侧褪色的旧编号。队列给这条外包船留的位置，比别家靠里半格。矿砂船队和校准艇停在外圈，等联合频道点名。"
        },
        {
          "requires": [
            "out_ch8_scarlet"
          ],
          "text": "矿砂船队把渡鸦号的呼号写进自家名单，登记比舰上的答复还早一步。联合护航群停在外圈，灰塔校准艇守着咽喉位，三边隔着一截空档互相盯。"
        },
        {
          "requires": [
            "out_ch8_spire"
          ],
          "text": "校准阵列在阵列外缘给渡鸦号留了只读观测位。联合护航群和矿砂船队各占一边，中间空出那个位置，三边的灯都压得很低，读数却越跳越快。"
        },
        {
          "requires": [
            "out_ch8_neutral"
          ],
          "text": "三边都记着昨夜那场，各自避开阵列轴线。渡鸦号停在阵列西南侧，三条频道静了半分钟，随后只剩很轻的报位声，一声接一声。"
        }
      ],
      "next": "fx_02"
    },
    "fx_02": {
      "id": "fx_02",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“全舰进入战斗岗位。重力压到零点三，束带扣紧。”\n伊芙娜手掌压在炮位授权栏上：“解锁要双签，我签一个。灰鸢，十二分钟上弹射位；夜枭在二号位待命。”",
      "next": "fx_02a"
    },
    "fx_02a": {
      "id": "fx_02a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号横在阵列西南侧，三段推进环只转两段，二号泵在低速上打摆。三边船都停在射程边缘，炮口纹丝不动。锚标灯沿船身排过去，装甲补丁一块压一块，补丁缝里的旧漆都照得清清楚楚。",
      "next": "fx_03"
    },
    "fx_03": {
      "id": "fx_03",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“三号锚标正在重写。信号从灰塔补给艇尾部出来。”测距框扣死那圈天线，“序列跟静默壁一致，功率高三档。探测臂录着，一秒不落。”",
      "next": "fx_04"
    },
    "fx_04": {
      "id": "fx_04",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“下一轮校准还有十九分钟。过境船四十一条，十七条挂外环货牌。”诺瓦把队尾放大，“看这条老货船，去三〇七号站，泵件和滤网都在上面。已经进段了。”",
      "next": "fx_04a"
    },
    "fx_04a": {
      "id": "fx_04a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "队尾那条老货船挂三〇七号站货牌，货架上绑着两台泵、九箱滤网。矿站排程算得死：货晚到九天，泵房就得停一台；停一台，每天少四百吨水，出水还带渣。",
      "next": "fx_04b"
    },
    "fx_04b": {
      "id": "fx_04b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“九天，是矿站还能扛的极限。”诺瓦翻到另一张排程，“这里一黑，四十一条船全得等。队尾错过冻结线，那两台泵就要拖到明年春天。维斯特要的四十分钟，卡的就是这个点。”",
      "next": "fx_04c"
    },
    "fx_04c": {
      "id": "fx_04c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "公共频段弹出两行书面指令。联合护航群：写入授权属联合资产，按序列指令原位待机，重复，原位待机。矿砂船队：外环船队按既有航路继续前进，各舰保持射界净空。两行并排挂同一块屏，箭头指向相反。",
      "next": "fx_04d"
    },
    "fx_04d": {
      "id": "fx_04d",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“他们让本舰待机，矿船继续走。从现在起，指令到达、货船过点，全部记时。”两条指令并排钉在屏上，“签发人别漏。”",
      "next": "fx_05"
    },
    "fx_05": {
      "id": "fx_05",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vester",
      "text": "“灰塔观测局校准序列，首席观测员维斯特。渡鸦号，原位停留四十分钟，无线电静默。我要完整记录这次失效，交战不计入观测条件。四十分钟后，航道归谁我不管。”",
      "next": "fx_06"
    },
    "fx_06": {
      "id": "fx_06",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“他要看完整个失效过程，还把这些船关在段里。我们动手，他那份‘无人干预’的对照就废了；我们不动，送泵船得摸黑走四十分钟。”",
      "next": "fx_06b"
    },
    "fx_06b": {
      "id": "fx_06b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "主屏跳出一行联合护航群指令：写入授权属联合资产，渡鸦号原位待机四十分钟，不得写入、不得公开记录。落款只有签发序列，连个名字都没留。",
      "next": "fx_06c"
    },
    "fx_06c": {
      "id": "fx_06c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "笔尖在日志上顿了顿，压出一道深痕。“原文存好。你拿主意，我写理由，替本舰签字。待机令一并存档。”",
      "next": "fx_07"
    },
    "fx_07": {
      "id": "fx_07",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "doran",
      "text": "“挂架在拉。左肩敲平了，先凑合用。”铎兰的声音混在卸压声里，“灰鸢上三号位，气闸还要八分钟。出去利索点，别磨蹭，这甲板经不起第二回超压。”",
      "next": "fx_07a"
    },
    "fx_07a": {
      "id": "fx_07a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "三号机库正在减压。灰鸢从挂架走下来，站进三号弹射位，左肩那块异色替换板在维护灯下更显旧。气闸倒计时从八分钟开始跳，地勤把最后两辆管车推进固定架，轮锁咔哒扣死。",
      "next": "fx_07b"
    },
    "fx_07b": {
      "id": "fx_07b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“夜枭空载出，侦测翼收好。探测臂护罩拆了，全场都能录。”薇拉扫一眼挂件表，“左机械手系索、回收。”",
      "next": "fx_08"
    },
    "fx_08": {
      "id": "fx_08",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜的战术台上摊着授权设备经手记录，边上压着三段校样和旧签收单。铎兰刚补完接口检查，上一趟作业的读数还留在接收页，油笔在页角画了个圈。",
      "variants": [
        {
          "requires": [
            "bridge_write_disabled"
          ],
          "text": "战术台上压着旧接口作业记录。写入口停用了，最后一趟的读数仍留在接收页。铎兰把待用硬件清单拨到一边，没算进耗尽那一路。"
        },
        {
          "requires": [
            "key_returned"
          ],
          "text": "原钥匙和授权芯片进了港区封存库。伊芙娜摆上桌的是移交回执，旁边留着三段校样和舰内只读接收记录；原芯片不在船上。"
        },
        {
          "requires": [
            "key_kept"
          ],
          "text": "钥匙盒还压在战术台底下，原芯片留在操作座里。没签完的移交单夹着上一趟作业记录，条款第三条旁仍旧空白。伊芙娜把它摊到灯下。"
        }
      ],
      "next": "fx_09"
    },
    "fx_09": {
      "id": "fx_09",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "赤垣一条矿砂船先动。船头硬横进联合射界和货船之间，姿势难看，位置卡死。联合拦截屏瞬间亮起推进器读数。三号锚标记忆区吃进第一段写入。",
      "next": "fx_10"
    },
    "fx_10": {
      "id": "fx_10",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“这一段被置空了。”薇拉顺着测距图圈出还留在段里的船，“路标一撤，它们只能自己摸出口。改前改后我都录了，暂不转发。”",
      "next": "fx_11"
    },
    "fx_11": {
      "id": "fx_11",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“位置摆在这儿。”伊芙娜逐条点过三条航向，“回联合，替他们守主锚线；护矿船，舷侧贴着射界；给灰塔开窗口，先逼他们交账；退到外侧，三边都会来找。选一个。”",
      "next": "fx_choice_side"
    },
    "fx_choice_side": {
      "id": "fx_choice_side",
      "kind": "choice",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三条航道灯全亮着。谁先动，谁先亮底牌。",
      "choices": [
        {
          "id": "fx_side_concord",
          "label": "把渡鸦号编回联合队列，替联合守主锚线。",
          "next": "fx_12",
          "reaction": "渡鸦号重新编入联合护航序列。舷侧旧编号还在，队里人一眼认得。交换条件：拦截屏给矿砂船让出六分钟宽的缝，过时按舰队自己的表走。伊芙娜把起止时间抄上便签，拍在台沿。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_side_concord",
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
          "id": "fx_side_scarlet",
          "label": "横船拦截：把渡鸦号卡在联合射界与矿站货船之间。",
          "next": "fx_12",
          "reaction": "渡鸦号抢在矿砂船前头占住空档。联合拦截屏的测距钉上来，三号舷侧装甲温度一格一格往上爬。矿砂船立刻转发渡鸦号位置，后面的船一条接一条跟上，船灯连成串。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_side_scarlet",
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
          "id": "fx_side_spire",
          "label": "开观测窗：给灰塔让出窗口，先把维斯特的账本摊开。",
          "next": "fx_12",
          "reaction": "诺瓦把校准队列拷贝推上公共信道，补给艇顿了一拍才答话。窗口开四十秒，够阵列重算这一段校验值，也够三边看清他们要抹哪一段。四十秒，一秒不多。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_side_spire",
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
        },
        {
          "id": "fx_side_ship",
          "label": "外撤独立：退到锚地外侧，保持独立航位，先听三方开价。",
          "next": "fx_12",
          "reaction": "渡鸦号退到锚标阵列外侧，三段推进环降到怠速。三边频道静了几秒，接着三个声音同时要解释。薇拉在二号位转动探测臂，朝三边各扫一遍，三组距离依次上屏。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_side_ship",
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
    "fx_12": {
      "id": "fx_12",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "三边各退半格，锚标阵列的灯还亮着。过境船一条接一条往前挪，队列里只剩简短的过点信号。",
      "variants": [
        {
          "requires": [
            "fx_side_concord"
          ],
          "text": "联合队列排到前头，矿砂船从六分钟的缝里一艘艘挤过，第三艘货架绑着泵件，绑带勒得嘎吱响。灰塔补给艇把校准功率压回原档，没停。"
        },
        {
          "requires": [
            "fx_side_scarlet"
          ],
          "text": "矿砂船贴着渡鸦号船尾走，联合拦截屏把距离卡在射程边缘。灰塔降了一档校准功率，序列没有停。等你先出错，他们有的是耐心。"
        },
        {
          "requires": [
            "fx_side_spire"
          ],
          "text": "四十秒窗口走完，三边拿到同一份校验值。联合队列前压半格，矿砂船往航道外侧挪。灰塔挂起校准序列，但没取消。"
        },
        {
          "requires": [
            "fx_side_ship"
          ],
          "text": "三边都退了半格，没人想当着渡鸦号记录仪先开火。锚标阵列外侧空出一段临时通道，过境船一条条穿过去。"
        }
      ],
      "next": "fx_12a"
    },
    "fx_12a": {
      "id": "fx_12a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "三边各回一行字，全写给记录仪：联合要渡鸦号报站位和授权状态；矿站要各舰留出射界净空，船队继续走；灰塔要一个明确对接时间。三条到达时间记在舰桥同一页上，分秒不差。",
      "next": "fx_13"
    },
    "fx_13": {
      "id": "fx_13",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“十二分钟后，作战会议室。三方各派一个能签字的线上。”伊芙娜示意值班员转发，“这段时间谁改航位，先报。别让我从测距屏上自己发现。”",
      "next": "fx_14"
    },
    "fx_14": {
      "id": "fx_14",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三条回执七分钟内到齐，都应下入会，各附一页条件。诺瓦按三种涂装排在长桌投影上，导航图居中，第七段还是灰色。桌角保温壶咕嘟响了一声，没人去管。",
      "next": "fx_15"
    },
    "fx_15": {
      "id": "fx_15",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你拉开椅子坐下。长桌焊在地板上，桌沿能摸到泵机震动。投影里三条频道各留一行：联合要渡鸦号交出写入授权与记录，序列保管，航道恢复配给表；赤垣要锚点维护权回矿站，外环自己出人守；灰塔要一个继续校准的窗口，用维斯特的原始数据换。三边同意先停火四十分钟。",
      "next": "fx_15b"
    },
    "fx_15b": {
      "id": "fx_15b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_c9_joint_assets",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "桌上摊着过境队列、矿站排程和三段校样校验值。第四份是授权设备经手记录，和舰内接收页并排核。投影把第七段标灰，旁边两行备注：写入已挂起，接管方未定。纸角卷着，被搪瓷杯压住。",
      "next": "fx_15e",
      "presentationScene": "commandroom"
    },
    "fx_15e": {
      "id": "fx_15e",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "改写锚点的步骤不难，难的是谁有资格按下确认：接上接驳座，读全段校验值，把新值写回去。全程四十分钟，链上每格留一次记录。写完后，路径审计里会多一行经手记录，擦不掉。",
      "next": "fx_16"
    },
    "fx_16": {
      "id": "fx_16",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_c9_joint_assets",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“先把家底点清。”伊芙娜翻过驾驶舱移交清单，“舱体照单处理完了。今天只谈三样：接口现况和经手记录、三段校样、诺瓦那份队列拷贝。三边要哪项，写明白，别趁乱伸手。”",
      "variants": [
        {
          "requires": [
            "out_ch1_concord"
          ],
          "text": "“驾驶舱早在霜环锚地封存归档，不在舰上。”伊芙娜把档案处回执搁到一边，“今天点三项：接口现况和经手记录、三段校样、校准队列拷贝。”"
        },
        {
          "requires": [
            "out_ch1_spire"
          ],
          "text": "“驾驶舱数据链当时交给灰塔，舱体按霜环锚地清单移交，已经不在这条舰上。”伊芙娜翻页，“今天点接口现况和经手记录、三段校样、诺瓦的队列拷贝。”"
        },
        {
          "requires": [
            "out_ch1_neutral"
          ],
          "text": "“驾驶舱还封在本舰货舱，清单、封条都核过。”伊芙娜把那页单独夹好，“今天另谈三项：接口现况和经手记录、三段校样、校准队列拷贝。别混账。”"
        },
        {
          "requires": [
            "out_ch1_scarlet"
          ],
          "text": "“驾驶舱按霜环锚地那次的定论留舰，封条没动。”伊芙娜在保管清单旁打勾，“今天谈接口现况和经手记录、三段校样、校准队列拷贝。舱体另列。”"
        }
      ],
      "next": "fx_16a",
      "presentationScene": "commandroom"
    },
    "fx_16a": {
      "id": "fx_16a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“接触框量过，线缆绝缘也查过。”铎兰指节敲了敲检查单，“夜枭右腿外壳还是原装，拆掉的是里头接收机。别把空壳算进料单，谁写错谁自己抱着睡。”",
      "next": "fx_16b",
      "variants": [
        {
          "requires": [
            "key_returned"
          ],
          "text": "“原钥匙进港库了，芯片不在舰上。”铎兰抽出移交回执，再点检查单，“接触框和线缆绝缘我都查过。夜枭右腿还是原壳，接收机拆走，里头空着。做新座别惦记那壳子，空锅煮不出饭。”"
        }
      ]
    },
    "fx_16b": {
      "id": "fx_16b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“碎片只有一段，死航线那次抄下来的。缺的两段得在窗口里现补，多花十二分钟，还要耗一块别人补不上的备件。拆了，没处哭。”",
      "variants": [
        {
          "requires": [
            "anchor_key_fragment_1",
            "anchor_key_fragment_2",
            "anchor_key_fragment_3"
          ],
          "text": "“三段齐了：死航线、行星地表、静默壁。”诺瓦把校验值逐条叠上，“三处都对得上。谁要另说一套，带原始读数来比。”"
        },
        {
          "requires": [
            "anchor_key_fragment_2",
            "anchor_key_fragment_3"
          ],
          "text": "“凑出两段：行星地表、静默壁。缺的在死航线，窗口里现补多花十二分钟，备件也多算一件。”"
        },
        {
          "requires": [
            "anchor_key_fragment_1",
            "anchor_key_fragment_2"
          ],
          "text": "“手头两段：死航线、行星地表。缺静默壁那截，逐字对表能把缺口压到六分钟，剩下的让阵列自己报。”"
        }
      ],
      "next": "fx_17"
    },
    "fx_17": {
      "id": "fx_17",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“真要再写，只能动二号泵唯一的备用控制板，配那组备用针，另做新座。旧操作座同时退使能。”铎兰圈住料单两行，“做完最大加速度掉一档，接驳的人得坐满全程测试。夜枭右腿空壳不用碰。”",
      "variants": [
        {
          "requires": [
            "bridge_write_disabled"
          ],
          "text": "“旧写路停了，按开关也救不回来。要再写，得拿二号泵唯一的备用控制板配针组另做。”铎兰把工单转过来，“连测试四十分钟，最大加速度掉一档，还得有人坐接驳座。夜枭空壳别动。”"
        }
      ],
      "next": "fx_17a"
    },
    "fx_17a": {
      "id": "fx_17a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“我坐过。”伊芙娜指腹按了按后颈，“接上后，四十分钟航道数据全往这里灌。水温、锚标电量，一段接一段。下来手抖一刻钟，耳朵还嗡。看护的人记牢，别让我自己下梯。摔了，档案里不好写。”",
      "next": "fx_18"
    },
    "fx_18": {
      "id": "fx_18",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“公开最省硬件，但得等三处核完回证。”诺瓦逐页翻处置单，“封存快，写入口和钥匙随封条归档，以后过锚点要报备。拆了就彻底断掉本舰写路。三种都留只读记录，后续维修得有人到场。选哪条都行，别指望包售后。”",
      "next": "fx_18a"
    },
    "fx_18a": {
      "id": "fx_18a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“一块控制板、一个封座、两把切割钳、一组备用针。”铎兰逐行点过，“板拿走，二号泵少一层保险；针用完，第三套拿什么做？本航次没有。领料找我，少一件都得问。我这儿没长备件，变不出来。”",
      "next": "fx_18b"
    },
    "fx_18b": {
      "id": "fx_18b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“他们那张表只会多记一次‘维护’，看不出谁动的手。”诺瓦把签发链拖到旁边，“维斯特想让自己的数值亮整个冬天，却不肯在这格签名。经手记录一起留下，签名栏空着，看他拿什么圆。”",
      "next": "fx_19"
    },
    "fx_19": {
      "id": "fx_19",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“夜枭右腿我查了三遍，里面空着，插座也断了。”薇拉合上维护日志，“这几套方案我还没定。动手前把步骤讲清，我要一起确认。”",
      "next": "fx_20"
    },
    "fx_20": {
      "id": "fx_20",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“要写，我坐接驳座。条款先在这屋答完，再轮到我签。”她把执行栏拉到面前，“薇拉的意见单列。有异议现在提；定下来我去换衣服，别到时候再喊停。”",
      "next": "fx_20a"
    },
    "fx_20a": {
      "id": "fx_20a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“三方各存签字件，本舰也留底。”诺瓦逐个打开收件栏，“口头答复先录，签字没回，那项就标待确认。谁要赖账，记录里见。”",
      "next": "fx_20b"
    },
    "fx_20b": {
      "id": "fx_20b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“第七段一直灰着，三〇七号站就得停一台泵，每天少四百吨水。”伊芙娜看向矿站频道，“到时这个决定，得有人当面跟矿上解释。别指望一张纸单能替他们接水。”",
      "next": "fx_20c"
    },
    "fx_20c": {
      "id": "fx_20c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“真走不了这段，我去打听影子线路。”铎兰把老货船货单拽过来，“借矿站的货架，把两台泵拖过去。绕路慢，我认。总比让矿上拿雪水煮滤网强。工钱先省，回程拉空箱也行。”",
      "next": "fx_20d"
    },
    "fx_20d": {
      "id": "fx_20d",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“送泵的路你找，改数这条我盯。”诺瓦敲了敲三处接收点，“下回再有人动第七段，外面得有原件可查。全压回本舰，别人只能等我们回来解释。”",
      "next": "fx_20e"
    },
    "fx_20e": {
      "id": "fx_20e",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“封死以后，锚标谁来修？”薇拉指着三段校样，“维护队得读得懂这些。只给一张名单，名单不顶扳手用，坏了照样等灰塔。”",
      "next": "fx_20f"
    },
    "fx_20f": {
      "id": "fx_20f",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“教会他们。读取范围写进移交单。”伊芙娜把维护队那行划到自己名下，“课我来排，缺的班从休息里补。谁嫌课多，让他来舰桥值一夜班。诺瓦，记下。”",
      "next": "fx_20g"
    },
    "fx_20g": {
      "id": "fx_20g",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“那几个管泵的我熟。”铎兰看着货单站号，“冬天的水、滤网、煤，都从这儿走。一天少四百吨，他们先关小一半出水阀；信送到时，早按人头分完了。谁讲先来后到，谁家孩子渴着。”",
      "next": "fx_21"
    },
    "fx_21": {
      "id": "fx_21",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“上一趟干了什么，照作业记录各自留着。”你把待用材料表压到接口记录旁，“这次再写，代价是二号泵唯一的备用控制板加针组，改接新座，旧操作座退使能，推进冗余也少一层。也可以封座、公开记录，或者拆掉写入路径。现在定本轮处置，别等别人替我们写账单。”",
      "next": "fx_choice_bridge"
    },
    "fx_choice_bridge": {
      "id": "fx_choice_bridge",
      "kind": "choice",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "投影上那段灰色航道还在闪。三边回执都压着同一句：你们怎么处置桥。没人开口催，倒计时替他们催。",
      "choices": [
        {
          "id": "fx_bridge_onewrite",
          "label": "再写一次：用唯一泵备用板配针组改接新座，担推进降档，写完封座。",
          "next": "fx_22",
          "reaction": "伊芙娜签下本轮作业申请。铎兰把封箱号填进材料栏，在‘二号泵最后备用板’下面划了两道，油笔差点戳穿纸。诺瓦记下承诺与成本，正式拆装等现场准备。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_bridge_onewrite",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_rebuild_promised",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": true
            }
          ]
        },
        {
          "id": "fx_bridge_seal",
          "label": "封存：封死写入口，只留只读权限和完整记录。",
          "next": "fx_22",
          "reaction": "铎兰把复量后的封座尺寸写进工单，墨迹未干又核了一遍。伊芙娜签授权封存，钥匙随记录归档。投影航道还灰着，设备等现场断电封座。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_bridge_seal",
              "value": true
            },
            {
              "type": "standing",
              "who": "concord",
              "amount": 1
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": false
            }
          ]
        },
        {
          "id": "fx_bridge_public",
          "label": "公开：把校准方法和全部原始记录发给三方与矿站。",
          "next": "fx_22",
          "reaction": "诺瓦把校准方法和全部原始记录各发一份：联合路径审计、矿站登记处、灰塔公开接收端。核完发件序号，她抬头：“本舰自己的读数也在里头。从这份起，谁都能对着查。”",
          "effects": [
            {
              "type": "flag",
              "key": "fx_bridge_public",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_records_public",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": false
            }
          ]
        },
        {
          "id": "fx_bridge_dismantle",
          "label": "拆解：物理拆除写入口，零件分袋保管。",
          "next": "fx_22",
          "reaction": "铎兰在工单上标出切割位置，铅笔又把二号泵那栏圈住：“这个别动。”单子放回工具盒，等现场施工。拆完后本舰保留读取，要改航道，另找现场维护。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_bridge_dismantle",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": false
            }
          ]
        }
      ]
    },
    "fx_22": {
      "id": "fx_22",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "处置定下，四十分钟停火窗口开始倒计时。铎兰取工具，诺瓦归拢收件栏，伊芙娜把现场工序摊满桌面。投影右上角跳出 39:59，红字一格一格往下啃。",
      "variants": [
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "停火窗口开始倒数。铎兰取来切割、封座两套工具，核对二号泵备用板封箱号。诺瓦整理数据包，伊芙娜去换接驳服。拆装等现场确认。"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "停火窗口开始倒数。诺瓦复核刚发往三处的记录，校验值和发件序号并排留档。铎兰把本舰底本收进匣里，再核对封座工具，封条压在匣盖下。"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "停火窗口开始倒数。铎兰确认反应堆舱写入支路能断电，取来切割钳；伊芙娜在工单上签明由本舰拆除。工具备在手边，动手前还要复核。"
        }
      ],
      "next": "fx_23"
    },
    "fx_23": {
      "id": "fx_23",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“切割放左边，封座放右边。用完归位。”铎兰点了点工具盒，“备用控制板还在第三格封着，封条别给我磕破。真领出去，这船就没第二块，磕坏了拿工资赔。”",
      "next": "fx_24"
    },
    "fx_24": {
      "id": "fx_24",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“原件留舰。联合路径审计收校验值，矿站收读取版，灰塔先收他们自己采的读数。”诺瓦逐个点开收件栏，“照约定范围发，已经外发的记录照旧留着。要附意见，名字签下面。”",
      "next": "fx_25",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "“三处收的都是校准方法和全套原始记录，发件序号在这儿。”诺瓦把三行回证并排留好，“本舰留底，外面副本继续公开。以后补哪页另写日期，别把发过的范围缩回去。”"
        }
      ]
    },
    "fx_25": {
      "id": "fx_25",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我去录测距。动手前一次，收尾再一次，两段存同一张卡。”薇拉翻开空白页，“哪儿改过、哪儿封住，回来一对就清楚。”",
      "next": "fx_26"
    },
    "fx_26": {
      "id": "fx_26",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“准。夜枭二号位等，灰鸢守弹射位。”伊芙娜扫了眼舱门，“安全处的封包还在外头，纸单别捂馊了。先把它答完，再动桥。”",
      "next": "fx_26a"
    },
    "fx_26a": {
      "id": "fx_26a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录本翻到新页，四行标题空着。工具盒被铎兰塞到桌下，免得挡投影；三封回信由诺瓦原样贴进记录；薇拉把维护日志搁在桌角，没翻开。保温壶的盖子被人顺手拧紧了。",
      "next": "fx_27"
    },
    "fx_27": {
      "id": "fx_27",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "安全处交通艇从联合补给舰那侧靠过来，贴死渡鸦号三号泊位。只下来一个人，手里一只灰硬壳夹。引擎没熄，喷口低低地响。",
      "variants": [
        {
          "requires": [
            "keating_resolved"
          ],
          "text": "交通艇停在三号泊位，来的人提着同一只灰硬壳夹；上次归港文件里已有一栏答复，他这趟来把那栏收尾。"
        },
        {
          "requires": [
            "met_keating"
          ],
          "text": "来人只有一个：穆尔·基廷，深蓝高领制服，黑手套，那只灰硬壳夹上次摆在归港会议室。交通艇贴住三号泊位，引擎没熄，喷口贴着甲板吹灰。"
        }
      ],
      "next": "fx_27a"
    },
    "fx_27a": {
      "id": "fx_27a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "夹里四页：条款第五条、第七号原型处置令、一张调阅记录、一张空白答复页。调阅记录写明这六个月谁动过它：安全处自己三次，联合路径审计一次，还有一次没署名。没署名那行，墨色比旁边都深。",
      "next": "fx_28"
    },
    "fx_28": {
      "id": "fx_28",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷没坐。他把第五条和第七号原型处置令并排铺开，点了点旧签发日期。执行人栏还写着辅机序列二期 AU-11，后面的章没作废。油墨被灯一照，泛着冷光。",
      "next": "fx_28b"
    },
    "fx_28b": {
      "id": "fx_28b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "空白页分接受、拒绝两栏，底下留执行时间和签名位。纸角渗着上一张表的复写压痕，字迹认不出，只剩几道按得很重的框线，一直透到正面。",
      "next": "fx_29"
    },
    "fx_29": {
      "id": "fx_29",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“接受，或拒绝。今天我得带回一条答复。”纸页转向你们，“封包定的是零点。过时不答，系统照原条款走，执行人自动填 AU-11。看清再落笔，两份都行，别让我空手回艇。”",
      "next": "fx_30"
    },
    "fx_30": {
      "id": "fx_30",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“归港谈过这笔：交出样本，换应急维修配额。按这船吨位，够进一次大修。”两份表压齐，“编号留下，账清；编号带走，责任挂我头上。两种收尾我都办过。”",
      "next": "fx_30a"
    },
    "fx_30a": {
      "id": "fx_30a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“第十二条：样本编号随舰编制变更，由原单位处置。”基廷念完，手指按在签名栏，指节压得纸页发皱，“我带回去的纸，得有日期、有负责人。你们也一样。”",
      "next": "fx_31"
    },
    "fx_31": {
      "id": "fx_31",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“编号归我。别把我填进货单，也别写进样本栏。要写，就在这张桌上写，当着四个人的面写。”",
      "next": "fx_31a"
    },
    "fx_31a": {
      "id": "fx_31a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "话音落下，记录员抬手示意稍等，补完最后几个字。基廷的手指在夹边停了半秒，才移开。投影上第七段还灰着，两位记录员的笔都没停，谁说了什么、谁没开口，全落在同一条时间轴上。",
      "next": "fx_32"
    },
    "fx_32": {
      "id": "fx_32",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“AU-11，那栏写的是我。”薇拉把答复页推回半寸，指尖压在‘执行人’上，“上次没签。今天照旧。”",
      "variants": [
        {
          "requires": [
            "vera_word_refused"
          ],
          "text": "“AU-11，那栏是我。”薇拉看着基廷，“校准舱那次，我憋了很久才说出不要。这回不用等。我不签。”"
        },
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“你念过口令，我答过收到。当时身体还照着做。”薇拉把手压在自己这侧桌沿，“它现在仍管用。可那声收到不算我的签字。这张纸，我不签。”"
        }
      ],
      "next": "fx_33"
    },
    "fx_33": {
      "id": "fx_33",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "keating",
      "text": "“拒绝，就得有人接责任。”三张处理页摊开，“当场作废第五条，我回安全处解释，解释到明年也算我的。公开全文和签署链，我不拦。还有一条：编号进册，条款无限期挂起。旧账留着，处置停下。纸不催人，零点催。选好，我填。”",
      "next": "fx_33a"
    },
    "fx_33a": {
      "id": "fx_33a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“编号我留着。那是联合的旧档案，归我管。”她把维修页拨到一边，“配额另谈。条款今天结，写到我这栏，听我本人答。别拿扳手换我点头。”",
      "next": "fx_34"
    },
    "fx_34": {
      "id": "fx_34",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“航道的事，外面三方在等。这张纸的事，屋里办完。”你把答复页移到灯下，“最后一条说清，再去接驳座。”",
      "next": "fx_choice_clause"
    },
    "fx_choice_clause": {
      "id": "fx_choice_clause",
      "kind": "choice",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "灰硬壳夹摊在桌上，第五条那页一直没翻。窗外三边锚标灯隔着舷窗，在纸上排成一串冷白点。",
      "choices": [
        {
          "id": "fx_clause_revoke",
          "label": "当场作废：让基廷在桌上划掉第五条，编号留在册上。",
          "next": "fx_35",
          "reaction": "基廷从口袋掏出笔，在那条上划了两道，填上当天日期和自己的编号。笔尖刮过纸面，声音干脆。伊芙娜看他写完，把那一页翻扣朝上。走廊广播正好报三号泊位潮汐表。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_clause_revoke",
              "value": true
            },
            {
              "type": "flag",
              "key": "keating_resolved",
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
          "id": "fx_clause_publish",
          "label": "公开：把条款全文、签署链和档案操作发给三方与矿站。",
          "next": "fx_35",
          "reaction": "诺瓦把那一页分三段扫描，标清每栏日期和经手人。基廷没拦，只把空文件夹合上。数据发出九分钟，联合路径审计回了收条，矿站也回了。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_clause_publish",
              "value": true
            },
            {
              "type": "flag",
              "key": "keating_resolved",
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
          "id": "fx_clause_trade",
          "label": "交易：编号进册，条款无限期挂起，不再落刀。",
          "next": "fx_35",
          "reaction": "基廷在登记页写下编号、吨位和一句挂起，笔速很慢。写完收笔，他说这条会跟着船，直到有人愿意再翻。伊芙娜没看那页，只把编号念了一遍，确认写的是自己，数字咬得很清楚。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_clause_trade",
              "value": true
            },
            {
              "type": "flag",
              "key": "keating_resolved",
              "value": true
            },
            {
              "type": "flag",
              "key": "ivna_reported",
              "value": true
            }
          ]
        }
      ]
    },
    "fx_35": {
      "id": "fx_35",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "keating",
      "text": "“答复收到。执行时间我回去改，改完给本舰回执。”基廷收好复写件，“按编号归档，后续调阅照常申请。”",
      "variants": [
        {
          "requires": [
            "fx_clause_revoke"
          ],
          "text": "“第五条作废，我签的。回安全处的说明我来写。”基廷把作废页留在桌上，“执行时间现在改，回执给你们。”"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "“全文既然公开，清空执行时间的回执也一起发。”基廷收起抄件，“我回去办，不让零点那条继续走。”"
        },
        {
          "requires": [
            "fx_clause_trade"
          ],
          "text": "“编号进册，条款无限期挂起。”基廷核了一遍日期，“以后谁要重启，让他自己签，自己解释。”"
        }
      ],
      "next": "fx_36"
    },
    "fx_36": {
      "id": "fx_36",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“回执我等着。”她收好自己那份，“基廷少校，零点那条，不许再挂在任何人名下。路上办完，别让我追到安全处去要。”",
      "next": "fx_37"
    },
    "fx_37": {
      "id": "fx_37",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "基廷合上文件夹，搭扣轻响。他在会议室门口看了眼那段灰色航道，没再说话，推门离开。交通艇解开三号泊位缆绳，停火倒计时还在投影上走。",
      "variants": [
        {
          "requires": [
            "keating_resolved"
          ],
          "text": "基廷扣好文件夹，在门口停一步，望了眼投影上的灰色航道，推门离开。交通艇退出三号泊位，停火倒计时留在原处，没重开。"
        }
      ],
      "next": "fx_37a"
    },
    "fx_37a": {
      "id": "fx_37a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "安全处回执是复写纸，一式两份：一份钉进渡鸦号航次档案，一份他带走。钉书针穿过纸角，压出个小坑。交通艇解缆时，联合护航群正在收拢队形，三号泊位指示灯由绿转黄。",
      "next": "fx_38"
    },
    "fx_38": {
      "id": "fx_38",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉盯着那张收好的答复页。\n“这回怎么答的、谁签的字，都留档了。我也留一份。”",
      "next": "fx_39"
    },
    "fx_39": {
      "id": "fx_39",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“阵列没停，队列又前挪十九秒。”诺瓦点着倒计时，“停火还剩二十九分钟。他还盼着我们被那张纸拖住。纸拖不住人，倒计时拖得住。”",
      "next": "fx_39a",
      "variants": [
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "“公开条款那份回执，我们多等九分钟。”诺瓦指着倒计时，“停火还剩二十。阵列没停，队列又前挪十九秒，该动了。”"
        }
      ]
    },
    "fx_39a": {
      "id": "fx_39a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "伊芙娜翻到新页，写下四行标题，笔推到桌子中央，滚了半圈停住。\n“出动前各说一遍。这页随航次档案走。”",
      "next": "fx_39b"
    },
    "fx_39b": {
      "id": "fx_39b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“铎兰报硬件，诺瓦报记录，薇拉报飞行，执行归我。”伊芙娜点了点第一栏，“有异议现在提，改完再合本。”",
      "next": "fx_39c"
    },
    "fx_39c": {
      "id": "fx_39c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“硬件归我。先断电，后面照选定的切割或封座工单做。”铎兰拎起工具盒掂了掂，“第二格我来开，东西照本舰清单领。夜枭原壳留全，取料先问我。别自己翻我箱子，翻乱了不认。”",
      "next": "fx_39d"
    },
    "fx_39d": {
      "id": "fx_39d",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“移交件、封条、附录我核，结论我签。”诺瓦在空白处划一道线，“最后若还要压记录，异议我写这儿。你们不同意，也签旁边。”",
      "next": "fx_39e"
    },
    "fx_39e": {
      "id": "fx_39e",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“夜枭这趟录测距，只录不发。回来把前后两段交诺瓦。”薇拉拿起笔，“动手前叫我。要写我的解释，留给我自己说。”",
      "next": "fx_39f",
      "nextIf": [
        {
          "requires": [
            "c6_data_certified",
            "dock_thirdparty",
            "c3_sea_swap",
            "nova_report_public"
          ],
          "next": "v6_h1_offer_001"
        },
        {
          "requires": [
            "c6_data_certified",
            "dock_thirdparty",
            "c3_sea_swap",
            "fx_records_public"
          ],
          "next": "v6_h1_offer_001"
        },
        {
          "requires": [
            "c6_data_certified",
            "dock_thirdparty",
            "cargo_extra",
            "nova_report_public"
          ],
          "next": "v6_h1_offer_001"
        },
        {
          "requires": [
            "c6_data_certified",
            "dock_thirdparty",
            "cargo_extra",
            "fx_records_public"
          ],
          "next": "v6_h1_offer_001"
        },
        {
          "requires": [
            "c6_data_certified",
            "dock_thirdparty",
            "cargo_recount",
            "nova_report_public"
          ],
          "next": "v6_h1_offer_001"
        },
        {
          "requires": [
            "c6_data_certified",
            "dock_thirdparty",
            "cargo_recount",
            "fx_records_public"
          ],
          "next": "v6_h1_offer_001"
        }
      ]
    },
    "fx_39f": {
      "id": "fx_39f",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“执行归我。谁改主意，来划自己那行，当面讲。”伊芙娜合上本子，“各就位。窗口还剩二十七分钟。别背后改，纸上有名字。”",
      "next": "fx_39g",
      "nextIf": [
        {
          "requires": [
            "ev6_h1_committed",
            "ev6_h1_receipts_confirmed",
            "ev6_h1_stop_right_proven",
            "ev6_h1_manual_only"
          ],
          "next": "v6_h1_001"
        }
      ],
      "variants": [
        {
          "requires": [
            "ev6_h1_committed"
          ],
          "text": "“我守舰桥和主航向。”伊芙娜合上新页，“各按刚才说定的范围动。先护过境船，再把下一班要用的测点量清。”"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "“执行归我。谁改主意，来划自己那行，当面说。”伊芙娜合上本子，“各就位。算上等回执的九分钟，停火还剩十八分钟。”"
        }
      ]
    },
    "fx_39g": {
      "id": "fx_39g",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "四行写完，本子合上，压到镇纸下。投影上的灰色航道还在闪；桌那头有人拎起工具盒，椅子在地板上刮出半格。走廊外，机库作业灯已经亮到第三排。",
      "next": "fx_40"
    },
    "fx_40": {
      "id": "fx_40",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "停火终点没到，校准阵列先动。补给艇尾部天线转向正面，三号锚标开始接收整段写入。过境船还在段里，领头的才走到一半。倒计时成了摆设。",
      "next": "fx_40a",
      "sceneIf": [
        {
          "scene": "shot_c9_early_sequence",
          "forbids": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "fx_40a": {
      "id": "fx_40a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "写入队列在屏上往下滚，第一格已到七成。送泵件的老船在第七段走了大半，船尾航行灯在测距里一明一暗。阵列放电功率从一千八跳到两千四。",
      "next": "fx_41"
    },
    "fx_41": {
      "id": "fx_41",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "nova",
      "text": "“先接阵列值班台。”诺瓦把队列表推到最前，“四十四号令的印章、死航线残页那两个号码，一起发过去。让值班的人自己核：对照组缺的那条船，现在在哪儿？”",
      "variants": [
        {
          "requires": [
            "nova_report_public"
          ],
          "text": "“公共信道和阵列值班台一起接。摘要公开两天了，队列表、四十四号令印章、残页那两个号码都能查。”诺瓦放大一行，“值班台，核这条。船还在段里。”"
        },
        {
          "requires": [
            "vester_control_group_exposed"
          ],
          "text": "“静默壁那条缺项我记着。对这两个号码，再查对照组那行。”诺瓦接上阵列值班台，“先发我们记的缺项，拿你们底本自己核。”"
        }
      ],
      "next": "fx_41a"
    },
    "fx_41a": {
      "id": "fx_41a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "阵列值班台把广播重放两遍。补给艇艇艏转向渡鸦号，主桅校准灯改常亮。队列表继续往前走，老货船过了第七段三分之二，货架绑带在测距里一根根数得清。",
      "next": "fx_42"
    },
    "fx_42": {
      "id": "fx_42",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vester",
      "text": "“对照组已经缺了一段，你还要毁掉剩下的？”维斯特的声音压过值班频段，“三十七个月，就剩这个窗口。渡鸦号，撤掉干预，让序列走完。最后一次。”",
      "next": "fx_43"
    },
    "fx_43": {
      "id": "fx_43",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "阵列值班台静了几十秒。值班观测员在同一个频段念过境名单，四十一艘，念到送泵件那条老船时停顿一拍。他报出编号，按观测局规程改第二道签名：段内有船，序列不成立。",
      "next": "fx_43a"
    },
    "fx_43a": {
      "id": "fx_43a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "序列灯才灭一半，补给艇上又亮起一道压过值班观测员的指令灯。联合拦截屏把测距打在补给艇上，没开火。三边频道同时有人报出同一坐标：三号锚标。",
      "next": "fx_44"
    },
    "fx_44": {
      "id": "fx_44",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "补给艇序列灯灭了一半，三秒后又亮回来，有人直接从艇上用首席观测员权限给阵列下第二条指令。沿锚标牵引索方向，一道切割装药点火被两台机体的测距同时记下。",
      "next": "fx_44a"
    },
    "fx_44a": {
      "id": "fx_44a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢从三号弹射位弹出，夜枭吊在一百二十米后。两机贴着锚标阵列外缘绕行，主缆在测距里绷成一根线。阵列放电功率继续爬升，索上电荷读数两千七百。",
      "next": "fx_45"
    },
    "fx_45": {
      "id": "fx_45",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“灰鸢挡索，夜枭全程录。只打装药，不打人。”伊芙娜点开炮位授权，“第一道我签，第二人复核。三号舷侧离牵引索远一点。”",
      "next": "fx_45a"
    },
    "fx_45a": {
      "id": "fx_45a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“灰鸢确认出位。夜枭守侧后，一百二十米，别入射界。”伊芙娜切到炮位，“近防打装药，主炮待机。等第二道授权亮。”",
      "next": "fx_46"
    },
    "fx_46": {
      "id": "fx_46",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢接第一下，顶不住就退。夜枭从索背后拍，别进射界。”牵引索压进视野，“炮位盯装药，把她的退路留出来。”",
      "next": "fx_46a"
    },
    "fx_46a": {
      "id": "fx_46a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vera",
      "text": "“右侧后方，一百二十米。”薇拉的测距框咬住阵列，“再近就吃碎片，我停这儿。灰鸢转身先报，我跟着换角。”",
      "next": "fx_47"
    },
    "fx_47": {
      "id": "fx_47",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“左肩迎上去。挂钩两道锁扣死，回收再开。”铎兰盯着受力表，“索走三号舷侧外缘，离装甲远些。上月那层漆还没补匀，别给我再开道口子！”",
      "next": "fx_47a"
    },
    "fx_47a": {
      "id": "fx_47a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢把左肩横到牵引索和阵列之间。第一段装药点火信号跳到视野左前方，护板随即被碎片敲出一串白点。夜枭测距框仍压在索后，没抖。",
      "next": "fx_48"
    },
    "fx_48": {
      "id": "fx_48",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "装药在牵引索上炸开，火光一闪即灭，碎片先砸到护板上。灰鸢横肩顶住，整台机被掀得转了半圈，异色替换板凹进一掌深。副索断了，主缆还在。夜枭从索后贴过去，探测臂把点火到断裂的读数全录下。",
      "next": "fx_48a",
      "sceneIf": [
        {
          "scene": "shot_c9_intercept_charge",
          "forbids": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "fx_48a": {
      "id": "fx_48a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "半秒后，第二段装药炸开。灰鸢顶着还挂着的主缆，整机被推离十几米，左肩凹痕又深一截，气密未失。断开的副索甩向外侧；夜枭咬住侧后距离，镜头跟着主缆摆。",
      "next": "fx_48b"
    },
    "fx_48b": {
      "id": "fx_48b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "doran",
      "text": "“气密还在，那块板能敲。挂钩还剩一道锁，别硬拽！”铎兰嗓子发劈，“沿索退，锁开到底再收缆。主缆断了，我几年工资都不够赔。”",
      "next": "fx_49"
    },
    "fx_49": {
      "id": "fx_49",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "serious",
      "tone": "combat",
      "speaker": "vera",
      "text": "“主缆还在，三号锚标记忆区没丢。副索断了。”薇拉核过三份时间戳，平直的调子突然拔高，“送泵船出段了。两台泵还绑在架上，滤网也在。”",
      "next": "fx_49a"
    },
    "fx_49a": {
      "id": "fx_49a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "三号锚标记忆区在两次放电之间稳住，校验值退回队列开始前那档。阵列值班台把这段状态标成挂起，记录里附上夜枭录的两段读数。",
      "next": "fx_50"
    },
    "fx_50": {
      "id": "fx_50",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "校准补给艇序列灯全灭。值班观测员在公开频段报出：序列中止，权限冻结，首席观测员随艇回塔复核。三条舰队频道里，只有联合路径审计回了一个编号。",
      "next": "fx_51"
    },
    "fx_51": {
      "id": "fx_51",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "vester",
      "text": "“把记录收好。”维斯特停了一会儿，频道里传来纸页合拢的轻响，“这套对照，我会在别处补完。另一台仪器，另一条航道，总有下一个冬天。到时你们这份也会放到我桌上。”",
      "variants": [
        {
          "requires": [
            "nova_report_public"
          ],
          "text": "“既然公开了，就把我的名字留全。”频段里传来合夹声，“仪器和方法归塔。这次失败，我亲自写进报告。”"
        }
      ],
      "next": "fx_51a"
    },
    "fx_52": {
      "id": "fx_52",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "补给艇掉头朝塔的方向离开。值班观测员接手后续核查。灰鸢沿回收索滑进三号机库；加压后，铎兰登上梯架，按了按左肩凹下的替换板，板面弹回一点，发出一声闷响。",
      "next": "fx_53"
    },
    "fx_51a": {
      "id": "fx_51a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "battle",
      "expression": "neutral",
      "tone": "combat",
      "speaker": "narration",
      "text": "补给艇解缆离位，甲板上没观测员出来。阵列名册里，维斯特那栏后面添了‘待核’。值班观测员接过权限，写下名字，旁边注明所依据的规程。",
      "next": "fx_52"
    },
    "fx_53": {
      "id": "fx_53",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "补给艇走了，首席权限冻结。舰桥按现有航位警戒，投影上那张停火表缺了一块，没人补，也没人重新倒数。你们沿反应堆舱窄道走到接驳座旁，拆装、测试、后续操作各记各的实际用时。主回路在脚下低鸣，旧扶手磨亮的一截反着工作灯。",
      "next": "fx_53a"
    },
    "fx_53a": {
      "id": "fx_53a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "工作灯打到座边。铎兰展开接口检查单，对着实物一项项核：旧写路、接触框、封座。核完，把要用的工具码到手边。",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "灯头转向写入口。铎兰翻着现场互校记录。备用控制板和针组还在原封箱里，封条没动，封箱号也念了一遍。"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "铎兰核对唯一备用控制板和针组的封箱号，念一个，诺瓦勾一个。医疗包搁在走道边。正式拆装做完、测试过了，才轮到接驳座供电。"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "铎兰把封座和绝缘盖摆到灯下。诺瓦递来封条。伊芙娜照清单点待归档的物件，已经移交的原授权件，拿原回执对去向。"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "三个接收点的回证留在屏幕上。铎兰把封座摆正，等实际发出、实际接收逐项对完，再封。"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "铎兰拿记号笔在壳体上点出剪针位置。三个零件袋一字排开。只读显示和写入路径分两边核，不混着来。"
        }
      ],
      "next": "fx_54"
    },
    "fx_54": {
      "id": "fx_54",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“先看供电，再看针组和封座。”灯往下压了压，“照今天选的那张工单做。别跟我说差不多，差不多三字在我这儿会漏电。”",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“现场互校的记录放这边。备用箱别开，今天用不着，封条留到下一班再拆。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“先领唯一那块泵备用板和针组。旧座退使能，新座再测试。”铎兰把材料栏转过来，“一件件看着我领。真要开写，另报。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“断写入电。绝缘盖在里，封座在外。”铎兰让开只读线，“随座物件照单装箱。交过的原件，用回执核。读线留这边。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“接收回证齐了再封。”铎兰点了点屏幕，“外面留公开件，本舰留底本。封条和回证放一处，别丢三落四。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“写入电先断。剪一组，装一袋，别混。”铎兰拨开旁边的线，“只读这根不动，最后再测。”"
        }
      ],
      "next": "fx_55",
      "nextIf": [
        {
          "requires": [
            "ev6_w9_request_active"
          ],
          "next": "fx_v6_w9_prepare"
        }
      ]
    },
    "fx_55": {
      "id": "fx_55",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“按工单点名。设备谁核，人谁看，现在报。别给我报糊涂账。”",
      "next": "fx_56",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“备用材料原样留着。”伊芙娜看了眼封箱，“下一班照现场互校记录交接，谁签的字谁认。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“束带我自己查。设备就绪再供电。”伊芙娜挨个看过去，“薇拉守走道，听读数，也听停。铎兰，断路器归你。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“封条我签。断过哪些接点，写清楚。”伊芙娜翻到装箱页，“钥匙、随座物件照实点。旧移交回执附后。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“三处回证收齐，我签封条。公开件继续留外面，清单按这个范围写，别事后加页不认。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“剪一组，停一下。”伊芙娜守着标记，“诺瓦核完只读线，再剪下一组。”"
        }
      ]
    },
    "fx_56": {
      "id": "fx_56",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“我在走道外。现在报哪一项，你指给我。”",
      "next": "fx_56a",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“三处互校的读数在那边。我留着，等下一班来核。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“我听着。”薇拉让出走道，“设备报就绪，人员另答。谁喊停，我直接叫铎兰断电。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“我盯只读线。封座压下去，旧记录得还在，新请求得挡在外面。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“接收灯我看。几处亮，报几处。封完再查本舰这一路。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“只读线找到了。你剪完一组叫我，我重查。”"
        }
      ]
    },
    "fx_56a": {
      "id": "fx_56a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“走道清了。下一项看设备，别跳。”",
      "next": "fx_57",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“现场互校那页核完了。备用箱封条也还在。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“断路器前面清好了，医疗包在我手边。”薇拉看向新座，“先确认这套设备。就绪了，再给接驳座供电。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“写入电断了，只读显示正常。封条号记下了。”薇拉停在检查页上，“压紧，再查一次。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“回证一份份进，底本留好了。写入电已断，能压封座。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“写入电断开。旧记录还能读。”薇拉把检查页往下挪一行，“先动这组？我看对应的读线。”"
        }
      ],
      "nextIf": [
        {
          "requires": [
            "ev6_w9_needs_legacy_prepare"
          ],
          "next": "fx_v6_w9_legacy_prepare"
        }
      ]
    },
    "fx_57": {
      "id": "fx_57",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "泵机段的灯打得惨白，封座、针组、料袋在台面上摊成一条线。诺瓦翻开作业页，笔尖贴着实物一件件点下去。动过的、没动过的，都得在这盏灯下对上号。对不上，谁也别想走。",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "备用箱原封，蹲在墙角吃灰。铎兰把现场互校作业页和接口清单并排压平，铜义肢的指节在箱号上敲了两下，只核本轮选定的几项：只读、封拆状态。领料栏空着。"
        },
        {
          "requires": [
            "ev6_w9_complete"
          ],
          "text": "一次性写入收工。旧操作座退出使能，封座压到位，咔一声闷响。铎兰复核封条和用掉的材料，作业记录还是同一份，纸角卷了点边。"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "铎兰复核新装的那套座，报测试通过。伊芙娜确认人员边界，接驳座开始供电。进度条往前挪一格，薇拉把时间报给舰桥，嗓子压得很低。"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "铎兰断开写入供电，沿对角把封座压紧，扭到听得见的那一声。诺瓦在封条背面写下只读校验值，伊芙娜落笔签名。钥匙、随座物件、旧移交回执，照单归档。"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "诺瓦把核完的原始记录和方法说明发给三处接收点，一份份听完回证。先前公开的副本还留在外面，谁也收不回来。铎兰压紧封座，只读线留在外侧。公开、封存，各记各的完成时间。"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "铎兰照标记剪断写入针，断口齐得像切豆腐，零件分装三袋。诺瓦重核只读显示。伊芙娜确认最后一组写入路径拆完。"
        }
      ],
      "next": "fx_57a",
      "onEnterIf": [
        {
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_material_paid",
            "ev6_w9_ready"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_started",
            "ev6_w9_complete"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w9_started",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_ready",
              "value": false
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": false
            },
            {
              "type": "flag",
              "key": "fx_ivna_seat",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "forbids": [
            "ev6_h1_manual_only"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "forbids": [
            "ev6_h1_manual_only"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "fx_records_public",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "forbids": [
            "ev6_h1_manual_only"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_dismantled",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": false
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c9_w9_active",
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_material_paid",
            "ev6_w9_started"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_complete",
            "ev6_terminal_dismantled"
          ]
        },
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled",
            "ev6_w9_complete"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_57a": {
      "id": "fx_57a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "几个人把手里的活停了。实物一排，读数一屏，嘴里的数跟着眼睛走，一项一项对，谁报的数跟眼前对不上就当场喊停。",
      "next": "fx_57b",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "诺瓦翻到现场互校交接页。铎兰在封箱号旁边连敲两下。备用控制板和针组没领，领料栏空得理直气壮。"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "写入走到中段，舱里的灯抖了一下。伊芙娜报自己的状态，薇拉在走道外复诵。铎兰一只手按在断路器上，没挪。设备读数、人员读数，分开记。"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "封座压紧，铎兰松手，退半步让伊芙娜复查。诺瓦把留下的校验值又读一遍。封条正反两面拍照，归进记录。"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "三处回证收齐，诺瓦把它们压在原始记录旁边。铎兰让开位置。伊芙娜沿着封座螺丝一颗颗复查，拧过的用油笔点了个点。"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "零件袋按剪下的先后排好。铎兰捏起一截断针，把剪口亮给两人看。诺瓦对着只读席，把旧记录又读了一遍。"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c9_w9_active",
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_material_paid",
            "ev6_w9_started"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_complete",
            "ev6_terminal_dismantled"
          ]
        },
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        },
        {
          "scene": "shot_bridge_dismantled_close",
          "requires": [
            "fx_bridge_dismantle",
            "ev6_terminal_dismantled",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_sealed",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_57b": {
      "id": "fx_57b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“对上了。”屏幕光标停在最后一行，“照眼前实物收尾。错一件，今天就不算完。”",
      "next": "fx_58",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“这页记的是三处现场互校。备用板和针组原封没动，领料栏空着，我签了。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“中段对上了，活还没干完。”诺瓦的笔尖悬在空格上方，“最后确认完，再落结束时间。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“旧记录还读得出来，写入的路让封座隔死了。”诺瓦把结论填进去，“记封存。今天到这一步为止，没再写一个字。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“三处回执都到了。原始记录、方法说明，一样没落。”回证排到封座照片旁，“公开归公开，封座归封座。分开记。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“只读核完了，断针数也对得上。”诺瓦合上零件页，“今天记拆除。以前做过的作业，还留在原处。”"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c9_w9_active",
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_material_paid",
            "ev6_w9_started"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_complete",
            "ev6_terminal_dismantled"
          ]
        },
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        },
        {
          "scene": "shot_bridge_dismantled_close",
          "requires": [
            "fx_bridge_dismantle",
            "ev6_terminal_dismantled",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_sealed",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_58": {
      "id": "fx_58",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "doran",
      "text": "“做完了。料单、封条、只读检查，都在这儿。”铎兰把工具收进盒里，扣锁啪地扣死，“拿走前再点一遍。少一张纸，回头别赖我。”",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“备用箱封条没动，一件没领。现场互校的单子夹好，原样交下一班。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“这一遍写完就收手。新座封好，旧座退了使能。”铎兰在两行领料后打勾，“板和针都用掉了。最大加速度降一档，回港就按这个余量飞。第三套，这航次变不出来。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“封座压死了，归档物件点齐。只读的、旧的，都在。”铎兰扣上工具盒，“备用板、备用针，一根没领。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“封座好了。回证带齐，公开过的范围别漏。”铎兰拍了拍备用箱，“板和针还在这儿，谁也别给我记成用掉了。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“断针分袋装好，只读也复查过了。”铎兰把钳子擦净放回盒里，“拆下的摆这边。那箱备用板和针原地没动，谁也别记串。”"
        }
      ],
      "next": "fx_59",
      "onEnterIf": [
        {
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_started"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_complete"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w9_complete",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_consumed",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_ready",
              "value": false
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": false
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        },
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled",
            "ev6_w9_complete"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_h1_manual_only"
          ]
        },
        {
          "scene": "shot_bridge_dismantled_close",
          "requires": [
            "fx_bridge_dismantle",
            "ev6_terminal_dismantled",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_sealed",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_59": {
      "id": "fx_59",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“船队按现测范围走。没核准的那段，现场维护组还在量呢，量完才轮到放行。”",
      "next": "fx_59a",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“三处正交接这轮互校。备用硬件还压在舰上，下一班照现场读数放船。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“新写入核准了，三号锚标切到这组值。”诺瓦点过最后两条船，“过线，放行。作业页照单移交。先前公开的那份，还在外面晾着。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“上一趟的作业跟这次的实测都读得出来。船队先慢行，受限段继续量。”封座照片压到旁边，“本舰这回做到封存为止，一步不多走。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“三处回证一张不少。现场组正照原件和方法放船，受限段还得接着核。”诺瓦合上发件页，“公布、封座，两件事都结了。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“留下的只读记录，现场组核过了。受限区段继续慢行，往后修正用他们的设备。”诺瓦瞥了眼三只零件袋，“本舰这条写路，拆干净了。”"
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        },
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_terminal_sealed",
            "bridge_write_disabled",
            "ev6_w9_complete"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "ev6_h1_manual_only"
          ]
        },
        {
          "scene": "shot_bridge_dismantled_close",
          "requires": [
            "fx_bridge_dismantle",
            "ev6_terminal_dismantled",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_sealed",
            "ev6_w9_started",
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_59a": {
      "id": "fx_59a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“封面都附齐了。联合那份写接管范围，矿站那份写维护时段，本舰留来源和经手人。”诺瓦指过四栏，指节在灰塔那页停住，“这份记到今天。以后的新测量，让他们派人到场。以前发出去的记录照旧。”",
      "next": "fx_60",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "“原始记录和方法说明，三处都是全套。”诺瓦一份份掀开接收封面，“联合这页写接管范围，矿站这页写维护时段，本舰留来源和经手人。灰塔照已公开的版本封档。往后新测的，另起日期。”"
        }
      ]
    },
    "fx_60": {
      "id": "fx_60",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "warm",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“手套给我。这里收利索，去机库帮铎兰扶灰鸢的左肩板。别磨蹭。”",
      "next": "fx_60a",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "“互校记录夹进封皮，备用箱照原样封存。这里核完就过去，铎兰一个人扶不住肩板。”"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "“手套先搁一边，我喝口水。手还抖，给我一刻钟，就一刻钟。灰鸢左肩板等人齐了再卸，铎兰会喊你。”"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "“手套给我。封条和钥匙我带去舰桥。”伊芙娜把东西拢进臂弯，“灰鸢左肩板要两个人扶，去机库找铎兰。”"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "“回证和封条我一起带舰桥。手套收好，接着去帮铎兰卸灰鸢左肩板，别让他等。”"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "“三袋零件和移交单放一处，我带去舰桥。铎兰先收钳子。你到机库等他，一块儿卸左肩板。”"
        }
      ]
    },
    "fx_61": {
      "id": "fx_61",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "接驳座旁的检查收了尾，主干管还在脚底下喘。走道那头，金属磕着盒子响了两声，有人把工具一件件扣回槽里。舰桥转来三方催问，问的竟是同一件事：今天之内，渡鸦号回哪封信。值班员把到达时间写进日志，笔尖在纸上顿了一顿。",
      "next": "fx_61a"
    },
    "fx_61a": {
      "id": "fx_61a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "机库重新加压，气压表爬到绿区。灰鸢停在二号维修架，左肩替换板卸在旁边，凹痕敲回去大半，没补漆，露着底下的原色。夜枭的探测臂护罩装回去了，侦测翼收着，右腿外侧那块旧壳上落了薄薄一层灰。",
      "next": "fx_61b"
    },
    "fx_61b": {
      "id": "fx_61b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "warm",
      "tone": "duty",
      "speaker": "doran",
      "text": "“敲回来了，纹路没裂。漆明天补。”铎兰拍了拍卸下的肩板，“又替你挨一回。换班记得给它擦干净。挂钩两道锁都开着——谁收的索？绕得比我还齐。”\n地勤把肩板吊回灰鸢左肩，沿对角复紧固定件。铎兰逐颗复检，两道锁重新扣死，才在工单上签字。",
      "next": "fx_61c"
    },
    "fx_61c": {
      "id": "fx_61c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“两份分好了，前后读数全在卡上。”卡递过去，“这份归档。我留的那份夹日志里，机体哪儿伤了也一笔一笔记着。”",
      "next": "fx_61d"
    },
    "fx_61d": {
      "id": "fx_61d",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“现场的处置我签过字了，照实物清单入库。”伊芙娜接过返程表，“先核机况，再算航时。下一班照原表。谁要加休，直接报我，别自己扛。”",
      "next": "fx_61e",
      "variants": [
        {
          "requires": [
            "ev6_w9_material_paid"
          ],
          "text": "“二号泵的备用板已经吃进去了。最大加速度降一档，返程航时给我重算。”伊芙娜把机况表压在签过字的作业页旁，“下一班照原表。谁要加休，报我，别硬撑。”"
        }
      ]
    },
    "fx_61e": {
      "id": "fx_61e",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“阵列值班台来补收记录了。发过去的是核准外发的那份。”收条啪地展开，“看抬头，这回是值班台。没人再等首席观测员代签了。”",
      "next": "fx_62"
    },
    "fx_60a": {
      "id": "fx_60a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰扣好工具盒，诺瓦把记录码齐。伊芙娜抱着核对过的物件往舰桥去。薇拉关掉工作区一半的灯，最后一个走出走道。",
      "deriveFlags": {
        "vera_bond_close": {
          "who": "vera",
          "min": 4
        }
      },
      "next": "fx_60b",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "伊芙娜夹走现场互校记录。铎兰收好工具。薇拉最后扫了眼备用箱封条，把走道照明拧回值班亮度。"
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "text": "一刻钟后，伊芙娜喝完半杯温水，握了握拳。束带收回座边，她起身走了两步，薇拉收好医疗包。铎兰和诺瓦把这次作业的料与记录过了一遍。"
        },
        {
          "requires": [
            "fx_bridge_seal"
          ],
          "text": "封座照片、随座物件和封条副本照单装箱。已移交的原授权件，照旧拿回执核。只读显示还亮着。伊芙娜拎起归档箱去舰桥，薇拉最后关掉工作灯。"
        },
        {
          "requires": [
            "fx_bridge_public"
          ],
          "text": "三处回证和本舰底本各留一份，封座照片归到同一页。伊芙娜带着清单离开走道。薇拉把工作灯调回值班亮度。"
        },
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "三个零件袋沿清单排开，断针照片附在原始记录后面。伊芙娜接走移交箱。薇拉关掉工作灯，只读席还亮着一条边。"
        }
      ]
    },
    "fx_60b": {
      "id": "fx_60b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“前后两段都拷在卡上，时间戳一个没漏。”副本对半分开，“这份给诺瓦，另一份夹我日志里。”",
      "nextIf": [
        {
          "requires": [
            "vera_bond_close"
          ],
          "next": "fx_60c"
        }
      ],
      "next": "fx_61"
    },
    "fx_60c": {
      "id": "fx_60c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "reactor",
      "expression": "warm",
      "tone": "duty",
      "speaker": "vera",
      "text": "“还有这一页，我想自己写。”薇拉按住维护日志，指腹压在封面上，“你以前问的那些事，我都记着。哪些进航次记录，哪些留给我自己，我会写清楚。”\n她把笔别回封面，“我先去洗手，再回二号位。”",
      "onEnter": [
        {
          "type": "flag",
          "key": "vera_bond_close",
          "value": true
        }
      ],
      "next": "fx_61"
    },
    "fx_62": {
      "id": "fx_62",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥只剩值班的人。三号锚标旁，核准的通行范围在屏幕上亮着，蓝线一格一格压过第七段。最后两条过境船先后报位。伊芙娜叫薇拉带维护日志上来，在战术台旁给她留了位置。",
      "next": "fx_63"
    },
    "fx_63": {
      "id": "fx_63",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“再说口令。”伊芙娜翻到安全处那页，纸角折得发白，“接收机拆了，外部控制通道断了。身体留下的反应还在。知道那几个字的人，仍可能用得上。”",
      "next": "fx_64"
    },
    "fx_64": {
      "id": "fx_64",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "vera",
      "text": "“日志、报告、诺瓦的卡里，都有。”薇拉挨个看过去，“先告诉我，往后怎么用、怎么留。我听明白了，再记进自己那份。”",
      "next": "fx_65"
    },
    "fx_65": {
      "id": "fx_65",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "nova",
      "text": "“本舰这三份，我动得了。安全处的原封包，我动不了。”诺瓦在屏幕上点出三个文件，“划掉、封存、交给本人，随你。外面的副本、人的记性，不会跟着一起消失。本舰往后引用，照今天这行说明走。”",
      "next": "fx_66"
    },
    "fx_66": {
      "id": "fx_66",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "你把三份文件拖到薇拉也能看清的位置。\n“删掉、封存，或者交还本人。今天把本舰能做的写清楚。别再把这一条当普通备注糊弄过去。”",
      "next": "fx_choice_word"
    },
    "fx_choice_word": {
      "id": "fx_choice_word",
      "kind": "choice",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "战术台屏幕上并排摊着三份记录，同一句话出现三次。薇拉站在旁边，等这一行落笔。",
      "choices": [
        {
          "id": "fx_word_erase",
          "label": "抹掉船上的三份，只留一行：该条款已停止执行。",
          "next": "fx_67",
          "reaction": "诺瓦在三个文件里划掉那一行，末尾补上日期和一句停止执行。备注里留了一行：安全处仍持有原始封包。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_word_erased",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_word_settled",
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
          "id": "fx_word_seal",
          "label": "写进正式记录并封存，谁要调都得走申请。",
          "next": "fx_67",
          "reaction": "伊芙娜把口径写成三行：来源、权限、处理方式，签了名。诺瓦把这一页加进航次档案附录，标上调阅流程。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_word_sealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_word_settled",
              "value": true
            }
          ]
        },
        {
          "id": "fx_word_hand",
          "label": "把那一页和口令的处置权一起交给薇拉。",
          "next": "fx_67",
          "reaction": "诺瓦把三个文件调到薇拉终端上，权限改成她的编号。战术台边只剩她对着屏幕。其他人回各自岗位，留她写完。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_word_handed",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_word_settled",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": 1
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c9_vera_word_control",
          "forbids": [
            "fx_word_settled"
          ]
        }
      ],
      "presentationScene": "bridge"
    },
    "fx_67": {
      "id": "fx_67",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“写好了。记在维护日志最后一行，别处不写，一个字也不多写。”",
      "variants": [
        {
          "requires": [
            "fx_word_erased"
          ],
          "text": "“写好了。停止执行那一行我又抄了一遍。签名栏空着，最后由我本人签。”"
        },
        {
          "requires": [
            "fx_word_sealed"
          ],
          "text": "“写好了。封存那页我核了三遍，调阅流程抄了一份给档案柜。以后有人问，我拿这份出来。”"
        },
        {
          "requires": [
            "fx_word_handed"
          ],
          "text": "“写好了。权限收在我这儿，先不动。哪天想改，我再签新的一页。”"
        }
      ],
      "next": "fx_67a"
    },
    "fx_67a": {
      "id": "fx_67a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "记录写完，诺瓦把三份文件的时间戳对齐，盖上船上的章。舰桥时钟跳到下一个整点。走廊里有人推工具车经过，轮子在门槛上颠了一下。",
      "next": "fx_68"
    },
    "fx_68": {
      "id": "fx_68",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三边的正式答复九十分钟以后到。除了值班的，都去吃饭，把手洗干净。谁要在这九十分钟里再跟我谈航道，我送他去泵舱数螺丝，一颗一颗数。”",
      "next": "fx_68a"
    },
    "fx_68a": {
      "id": "fx_68a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "交班和接班的人在舰桥门口照了个面。诺瓦把数据卡塞回胸前口袋。铎兰回机库收最后一批工具。薇拉夹着维护日志走到走廊拐角，步子才慢下来。",
      "next": "fx_69"
    },
    "fx_69": {
      "id": "fx_69",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "左舷观察廊的舷窗结了层薄霜。有人拿指头在霜上画了三个方框，写成呼号的头两个字母，又用手背抹掉一半。窗外准许通行的锚标灯亮着。受限区那块红标还钉在侧屏上，没人去揭。",
      "next": "fx_70"
    },
    "fx_70": {
      "id": "fx_70",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“水壶密封圈又漏了。我拿二号位的旧件顶着，能撑到进港。”铎兰拧了拧壶盖，水珠顺着台面往下滚，“谁最后倒了水不擦，我把他的杯子锁进工具箱第二格。说到做到。”",
      "next": "fx_70a"
    },
    "fx_70a": {
      "id": "fx_70a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦从兜里摸出一副缺两张的牌，摊在长椅上，教薇拉打一种三个人记分的牌戏。薇拉听了一遍，先问两张牌一般大怎么算，又问输了要干嘛。",
      "next": "fx_70b"
    },
    "fx_70b": {
      "id": "fx_70b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“欠两壶水，我记着。”薇拉按住记分纸，眼睛黏在那两张牌上，“一样大，先出的赢？下局让我先出。再来一次。”",
      "next": "fx_70c"
    },
    "fx_70c": {
      "id": "fx_70c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "观察廊里只剩长椅、水壶和那副缺角的牌。记分纸压在壶盖底下，边角让水汽泡软了。舷窗上的霜被擦开一块，又一点点结回去。走廊另一头有人推工具车过去，轮子在门槛上颠了一下。",
      "next": "fx_71"
    },
    "fx_74c": {
      "id": "fx_74c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“靴子是我的。水刚擦过，又滴了。”诺瓦把信夹在膝下，起身摸抹布，“两页半的信，船上、配给、新袜子，写到最后还是赌局。壶里给我留点水，擦完要喝。”",
      "next": "fx_74d"
    },
    "fx_74d": {
      "id": "fx_74d",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "换班后，观察廊的人少了一半。舷窗上的霜让手掌擦出几块亮处。外面三方还停在原航位。水壶灌满了，壶底垫着抹布，省得加速时滑下去。",
      "next": "fx_75"
    },
    "fx_71": {
      "id": "fx_71",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“标签笔借我。这次归档的东西得写明白。”处置单放到一边，手指又点到轮休表上，“这个‘周末’栏，填值班，还是留空？”",
      "next": "fx_72",
      "variants": [
        {
          "requires": [
            "ev6_terminal_dismantled"
          ],
          "text": "“标签笔借我。三袋断针分开贴，哪袋留舰，写清楚。”薇拉收好零件页，手指点到轮休表上，“这个‘周末’栏，填值班，还是留空？”"
        }
      ]
    },
    "fx_72": {
      "id": "fx_72",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“写想干什么。空着也行。”铎兰指过上面几行，“睡觉的、补袜子的，这个写看舷窗——诺瓦。你写你的。找人搭伴时翻一翻，省得满船喊。”",
      "next": "fx_72a"
    },
    "fx_72a": {
      "id": "fx_72a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那我写去机库看夜枭。下班以后去，坐一会儿。”薇拉写完，笔尖离了纸，抬头，“这样直接交就行？”",
      "next": "fx_73"
    },
    "fx_73": {
      "id": "fx_73",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“留言板上的赌局今天先结一个：六个人赌补给船先到，三个人赌我们先被叫回去开会，还有一个赌三边都拖到明天。我押输了，认。手套挂加强肋上烘着，等会儿我自己拿。”",
      "next": "fx_73a"
    },
    "fx_73a": {
      "id": "fx_73a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“明天再教。牌我先收。”她把牌塞回盒里，盒子在掌心磕了两下，“三号更衣室那盏灯，倒可以拿来开个局。我修了两回，扳手都不合尺寸。铎兰，你那套小的借我？”",
      "next": "fx_74"
    },
    "fx_74": {
      "id": "fx_74",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "舷窗外，三方的船把航行灯调成待机色。锚标阵列的灯一盏盏暗下去，只剩航道中线那一串。观察廊里有人晾手套，有人把杯子挪到热水壶边。话题拐到晚饭。广播报了下一班值守名单。",
      "next": "fx_74a"
    },
    "fx_74a": {
      "id": "fx_74a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "加强肋上挂着一双湿靴子，鞋底对着通风口，水在下面滴出一小滩。公用热水壶蹲在长椅边，壶嘴结着一层白垢。留言板最底下钉着张报修便签：谁把三号更衣室的灯修一下。",
      "next": "fx_74b"
    },
    "fx_74b": {
      "id": "fx_74b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“白垢明天拿醋泡。今天凑合喝。”他拿袖子擦掉壶底的水，“谁的靴子？滴一路了。还有那张修灯的条，字我认得。上个月也是他贴的，我打赌这回还是他。”",
      "next": "fx_74c"
    },
    "fx_75": {
      "id": "fx_75",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“溅到你了，抱歉。”伊芙娜收回湿袖子，往长椅边上让了让，“我坐一刻钟。你去餐厅的话，替我带杯水，常温。听说面又咸了。”",
      "next": "fx_75a"
    },
    "fx_75a": {
      "id": "fx_75a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把手套摊在膝头晾。窗外三方的船都熄了推进，锚标灯在窗框间一格一格退过去。她把手套翻了个面，让掌心对着风。广播报过时间，送风口又响起来。",
      "next": "fx_75b"
    },
    "fx_75b": {
      "id": "fx_75b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“这条船的泵声，我听了七年。”伊芙娜侧耳听了半分钟，眉头没动，“今天沉些。明早叫铎兰一块儿听。你先去，面要凉了。我坐会儿就来。”",
      "next": "fx_76"
    },
    "fx_76": {
      "id": "fx_76",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅加热台关了，锅盖边还冒气。留言板上钉着赌局，下面压着半张补给清单。角落有人把汤碗摞成三摞，最上面那只碗底垫了张便签，写着面条留给夜班，纸角拿酱油瓶压着。",
      "next": "fx_76b"
    },
    "fx_76b": {
      "id": "fx_76b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "腌菜罐还是昨天的样子，只剩半罐。几双筷子搁在罐边，罐盖翻过来当了小碟子。台上有两个水壶：一壶刚烧，一壶是昨天剩的温水。补给单上用铅笔画了三道：盐、醋、一套新螺丝刀。",
      "next": "fx_76c"
    },
    "fx_76c": {
      "id": "fx_76c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "桌上摆着三副筷子。有一副给晚来的人，筷子头朝外。谁也没问给谁留的。",
      "next": "fx_76a"
    },
    "fx_76a": {
      "id": "fx_76a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "开饭前，诺瓦先把输掉那注结掉，名字旁划了一道短杠。其余几注还等消息。押‘明天’的人专门来看过一眼，端着碗走了。水壶旁多了张加水便签，字歪歪扭扭。",
      "next": "fx_77"
    },
    "fx_77": {
      "id": "fx_77",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“面我下的。盐放多了找诺瓦，她早认了。”铎兰拿锅铲挡住桌角，“这玩意儿今天当过扳手，别再拿来敲桌子。锅我刷，碗你们收。”",
      "next": "fx_77b"
    },
    "fx_77b": {
      "id": "fx_77b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“我今天不吃面，把带来的两份罐头吃了，再放要过期。泵舱那边的管子声不对。明早头一件事叫人去紧一遍，今晚先歇着，检修排到明早。薇拉，你那半碗不够，我罐头匀你一半。”",
      "next": "fx_77c"
    },
    "fx_77c": {
      "id": "fx_77c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "夜班来端留好的那锅面。锅盖一掀，蒸汽把留言板纸边熏得翘起来。有人信纸写到一半被叫去交班，笔往盐罐旁一插。缺口的碗收走，干净新碗摆回原处，旁边添了双筷子。",
      "next": "fx_77a"
    },
    "fx_77a": {
      "id": "fx_77a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "桌上碗筷收了一半，醋瓶和盐罐挪到桌子正中间。留言板那边的灯比昨天暗些，纸页依旧钉得整整齐齐。窗外锚标灯一格一格排过去，和昨天同一个地方亮着。",
      "next": "fx_78"
    },
    "fx_78": {
      "id": "fx_78",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“行，盐是我放的。”诺瓦喝了口水，眼睛又落回你的碗里，“可姜是我的，那片给我。水壶排班照赌约来，别趁吃饭偷偷换名字。”",
      "next": "fx_78a"
    },
    "fx_78a": {
      "id": "fx_78a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦在记分纸末尾算了一行，最大的一笔是十七。她拿笔把那栏圈出来，翻回上一页重新对。",
      "next": "fx_78b"
    },
    "fx_78b": {
      "id": "fx_78b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“锅铲挂回去了。豁口那只碗放台边，我拿走。”旧碗收到一旁，手背在围裙上蹭了蹭，“灶边那半勺汤留给晚班，回来拌饭。别都舀了。”",
      "next": "fx_79"
    },
    "fx_79": {
      "id": "fx_79",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“再添半碗。今天这锅好吃。”薇拉动了动贴着胶布的手指，筷子在指间转了半圈，“慢慢拿，能握住。”",
      "next": "fx_79b"
    },
    "fx_79b": {
      "id": "fx_79b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_v9_ch09_mess_cards",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“牌留桌上。缺的两张明天补，空白卡写一和七。”诺瓦拿起旧卡壳掂了掂，“你那只备用壳，换两包盐？……那糖呢？”",
      "next": "fx_79c",
      "presentationScene": "messhall"
    },
    "fx_79c": {
      "id": "fx_79c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“半碗够了。”她把面碗往自己这边挪了挪，“吃完还得抄读数。夜枭右腿那只壳，明天交班前我再看一次。写完记录就回来。”",
      "next": "fx_79a"
    },
    "fx_79a": {
      "id": "fx_79a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“刚才又差点叫你观测对象。”诺瓦瞥了眼自己的记录，笔尖在纸上点了点，“叫惯了，收不住。下次提醒我，喊一声呼号就回来。”",
      "next": "fx_80"
    },
    "fx_80": {
      "id": "fx_80",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_v9_ch09_mess_cards",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“想添自己舀。别动灶边留晚班那点。”锅柄转过去，指关节敲了敲锅沿，“姜捞给诺瓦。我看它浮起来三回了。”",
      "next": "fx_80a",
      "presentationScene": "messhall"
    },
    "fx_80a": {
      "id": "fx_80a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“吃不下了，还剩一点。”薇拉把姜挑进小碟，推到诺瓦左手边，“你的。碗我待会儿一起洗。”",
      "next": "fx_80b"
    },
    "fx_80b": {
      "id": "fx_80b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“标签笔给我。凳子腿又松了，先垫一下。”铎兰蹲在桌边，仰头打量那只空碗，“你今天话不多，吃得倒不少。这条不用我替你写单子了吧？”",
      "next": "fx_80c"
    },
    "fx_80c": {
      "id": "fx_80c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“罐头还够，这种最耐放。泵昨晚响了一宿，明早排人看。”碗递向水池，水声一响，“桌子收完就散。我去舰桥领值班表。”",
      "next": "fx_81"
    },
    "fx_81": {
      "id": "fx_81",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_v9_ch09_mess_cards",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜在表上划掉一行。\n“连续站满四小时的，下一班休息。时长漏记的，明早拿记录找我补。别让我追着问。”",
      "next": "fx_81a",
      "presentationScene": "messhall"
    },
    "fx_81a": {
      "id": "fx_81a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“家里问我这半年忙什么，我写‘船上做记录’。”诺瓦把信纸折了一道，“锚标这段……再想想怎么写。补给船还没到，明天改也来得及。”",
      "next": "fx_82"
    },
    "fx_82": {
      "id": "fx_82",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "锅端到水池边，热水一开，蒸汽直往暖光灯上扑。外面三边的正式答复还有四十分钟。先收餐具，等通讯台通知。有人把最后半碗面倒进自己碗里。有人拿抹布把桌子擦了三遍。",
      "next": "fx_82a"
    },
    "fx_82a": {
      "id": "fx_82a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "锅底汤倒掉，水池滤网捞了一遍。台面灯留一盏，给下一班照路。门口时钟走得很稳，四十分钟一格一格往下掉。大家趁这空当回舱洗漱。",
      "next": "fx_82b"
    },
    "fx_82b": {
      "id": "fx_82b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "走廊里有人抱着换洗衣服回舱，顺手把通风口晾的袜子收下来。餐厅的水壶重新灌满，壶嘴的垢刮掉一层。诺瓦卷起赌局名单，拿盐罐压住剩下的纸角。",
      "next": "fx_82c"
    },
    "fx_82c": {
      "id": "fx_82c",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你把最后两把椅子推回桌下。夜班那盏台面灯还亮着。门外脚步声散干净了。机库没歇工，隔着走廊传来断断续续的敲板声，一下，又一下。",
      "next": "fx_83"
    },
    "fx_83": {
      "id": "fx_83",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三方的正式答复陆续到齐。联合要按序列接管记录与维护辖区，恢复配给；矿站要自己派人守锚点，名单一直列到每个站；灰塔递来有限校准合同和数据调阅范围。写入口怎么移交，全得照舰上刚做完的实物处置填。三封信末尾催的是同一件事：渡鸦号，往哪边走。",
      "next": "fx_83a"
    },
    "fx_83a": {
      "id": "fx_83a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "中央战术台上，三方航位各占一角：联合护航群压在外圈，矿砂船排成两列，灰塔的一条补给艇停在第七段入口外。三封信的收条压在台边，同一只镇纸压着。最上面一张露出收件时间，墨迹还没干透。",
      "next": "fx_84"
    },
    "fx_84": {
      "id": "fx_84",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三条路都够得着。”伊芙娜依次切过岗位频道，指示灯挨个亮起，“机库、战术台、二号位，都在线。你选，我排航向。”",
      "next": "fx_84a"
    },
    "fx_84a": {
      "id": "fx_84a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号横在三方灯之间，四百二十米的船身补丁摞补丁。三段推进环只开着两段，二号泵低速打摆。机库画面里，灰鸢左肩板刚敲平，凹痕边掉了漆，和邻板颜色对不上。",
      "next": "fx_85"
    },
    "fx_85": {
      "id": "fx_85",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“作业页按约定发出去了。谁收了哪份，都有记录。”回证留在侧屏上，“接下来谈维护归谁、矿站向谁报事。以前发过的那些，照旧留在外面。”",
      "next": "fx_85a"
    },
    "fx_85a": {
      "id": "fx_85a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "三页纸并排推过来。“联合答应坞位、药品和季度配给。外环按自己的燃料价走，零件靠商船捎，先问清值班医生。灰塔给合法航权，每季查一次，范围照合同。开销都写在这儿，别光看抬头。”",
      "next": "fx_86"
    },
    "fx_86": {
      "id": "fx_86",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "“个人维护日志，我另留一份。”薇拉收好自己的卡，“名字等航道定了再答，我自己动笔。现在回二号位，等航向。”",
      "next": "fx_86a"
    },
    "fx_86a": {
      "id": "fx_86a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥门开着。值班员从走廊接来新一轮岗位确认：铎兰在机库，诺瓦在战术台，薇拉回了二号位。伊芙娜站在你身侧，手边压着三封回信。",
      "next": "fx_86b"
    },
    "fx_86b": {
      "id": "fx_86b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "值班员把三封信的位置重新核了一遍，收条按顺序压好。锚标阵列的灯一格一格亮到第七段中线。三方的船停在各自航位，推进器熄着。舰桥时钟跳过一格。回复键切到待发。",
      "next": "fx_87"
    },
    "fx_87": {
      "id": "fx_87",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "三方航位灯还亮在侧窗外。你核过最后一条岗位答复，拇指压下全舰通话键。\n“各岗注意。接下来这一程，按我报的航向走。一个都不许掉队。”",
      "next": "fx_87a"
    },
    "fx_87a": {
      "id": "fx_87a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥静下来，只剩通风和仪表的声响。三方各留一盏航行灯对着渡鸦号，航位纹丝不动。中央战术台上三封信摊开，等其中一封的编号被念出来。",
      "next": "fx_choice_stay"
    },
    "fx_choice_stay": {
      "id": "fx_choice_stay",
      "kind": "choice",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "narration",
      "text": "三封信摊在屏幕上，四个人各守其位。锚标阵列的灯从舷窗外照进来，落在中央战术台上，三种颜色照成一样亮。",
      "deriveFlags": {
        "vera_bond_close": {
          "who": "vera",
          "min": 4
        }
      },
      "choices": [
        {
          "id": "fx_stay_concord",
          "label": "归档：记录与维护辖区交联合序列，锚链恢复配给表，渡鸦号回队列。",
          "next": "v6_concord_001",
          "reaction": "伊芙娜把联合那封推到屏幕中央，逐条开始执行。移交清单第一栏写记录与维护辖区。写入口那栏按船上的现状照实填。诺瓦打开清单。铎兰在机库待命。",
          "requires": [
            "fx_side_concord"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "fx_final_concord",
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
          "id": "fx_stay_scarlet",
          "label": "通航：锚点维护权交回矿站，渡鸦号留在外环跑补给。",
          "next": "v6_scarlet_001",
          "reaction": "诺瓦把矿站那封推到中央，顺手调出船籍注销申请表。伊芙娜看了眼那张表，没立刻说话。",
          "requires": [
            "fx_side_scarlet"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "fx_final_scarlet",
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
          "id": "fx_stay_spire",
          "label": "校准报告：保留既有公开记录，签有限校准合同，换合法航权。",
          "next": "v6_spire_001",
          "reaction": "诺瓦把灰塔那封推到中央。附加条件是她自己写的那三条。伊芙娜念了一遍，问是不是每季都要来一次，然后站在战术台旁等你确认。",
          "requires": [
            "fx_side_spire"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "fx_final_spire",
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
          "id": "fx_stay_together",
          "label": "不写进任何档案：桥不再有写入这条出路，锚点交回矿站自己维护，船谁的都不归。",
          "next": "v6_together_001",
          "reaction": "伊芙娜把三封信一起推到屏幕边上，一封没选。诺瓦在记录里写下第一条：本舰不签署三方中任何一方的接管文本。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_final_together",
              "value": true
            }
          ]
        },
        {
          "id": "fx_stay_reset",
          "label": "服从：把复位口令念出去，让联合接管这一段。",
          "next": "fx_r_01",
          "reaction": "你把那几句话说出口。薇拉在二号位应了声收到，声音很平，和报到那天一样。伊芙娜看了你一眼，转回战术台，打开执行栏。",
          "effects": [
            {
              "type": "flag",
              "key": "fx_final_reset",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_word_spoken_final",
              "value": true
            },
            {
              "type": "trust",
              "who": "vera",
              "amount": -2
            }
          ]
        },
        {
          "id": "v6_choose_watch",
          "label": "接下队尾的求援，与愿意同行的人一起护送这批民船。接受公开轮值，不把护航团当私人武装。",
          "next": "v6_watch_001",
          "reaction": "你把本舰放回公共求援频道，报出能承担的护航范围和交班义务。伊芙娜通知机库。队尾又出了新状况，救援已经开始。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_public_vow",
              "value": true
            }
          ]
        },
        {
          "id": "v6_choose_exodus",
          "label": "回应矿站的自愿迁居请求，把愿意走的人送往沧澜。接受渡鸦号退出远航战备的代价。",
          "next": "v6_exodus_001",
          "reaction": "你请矿站分别接通想走、暂留和守站的人。伊芙娜让各部门报出真能让出的住舱和储备。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_exodus_migration_promised",
              "value": true
            }
          ]
        },
        {
          "id": "v6_choose_lightship",
          "label": "回收外侧服务标，把渡鸦号留下当维修灯船。交出随时远航的准备，担下有限而长期的轮值。",
          "next": "v6_lightship_001",
          "reaction": "你向等着的矿船报出临时服务范围，说明得先回收、试验、排班。铎兰开始核对能改接的航行支路。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_lightship_stay_promised",
              "value": true
            }
          ]
        },
        {
          "id": "v6_choose_returned",
          "label": "接下阿肆的新运输线索。先听当事人意愿，再拦仍在执行旧处置令的船。接受持续救援，也接受失去部分安全港。",
          "next": "v6_returned_001",
          "reaction": "你让阿肆只交她愿意给的新资料。薇拉开始逐人联络。伊芙娜让机库先算实际床位和接驳空间。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_returned_rescue_promised",
              "value": true
            }
          ]
        }
      ]
    },
    "fx_c_01": {
      "id": "fx_c_01",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "半小时内，渡鸦号重新编进联合护航序列。接收军官站在舰桥对着清单逐项点收：三段校样、校准队列原件、维护辖区记录。写入设备照当前实物和处置单移交。最后是本舰三条条件，伊芙娜念一条，对方在后面签一条，笔没停过。",
      "next": "fx_c_01a"
    },
    "fx_c_01a": {
      "id": "fx_c_01a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_o1_regular_convoy",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "护航序列的排布当场发下来：渡鸦号走配给队中段，前后各一艘护航舰。第七段的灯每天照配给表查一次。接收军官把值班表贴到舰桥门口，纸角拿磁条压住。字是打出来的。",
      "next": "fx_c_02",
      "presentationScene": "bridge"
    },
    "fx_c_02": {
      "id": "fx_c_02",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“第七段亮到冬季末。外环三站按月公开配给表，每季公布航道状态。”伊芙娜的指节停在末行，“公布前先通知矿站。这条是我加的，收据上也必须有。”",
      "next": "fx_c_02a"
    },
    "fx_c_02a": {
      "id": "fx_c_02a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_o1_regular_convoy",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "外环三个站的回执第三天到齐，每张就两行字：收到配给表，泵件已签收。三〇七号站那张后面多添了一句，说泵房第二台机重新开起来了，出水不带渣。",
      "next": "fx_c_03",
      "presentationScene": "bridge"
    },
    "fx_c_03": {
      "id": "fx_c_03",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第六天，维斯特的名字从校准名册挪到复核栏。灰塔对外只发了一行：静默壁外序列中止，首席观测员回塔复核，相关数据列入未完成项。权限没有恢复。他的方法从操作手册里整段抽走，单独钉进失败案例的附录。",
      "next": "fx_c_03a"
    },
    "fx_c_03a": {
      "id": "fx_c_03a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "阵列值班台在公开摘要末尾挂了一条：序列中止，过境船已有序通过，货船未报损伤。两名当班观测员各自签名。渡鸦号机体受损另记在本舰工单上。这一页，维斯特一个字没留。",
      "next": "fx_c_04"
    },
    "fx_c_04": {
      "id": "fx_c_04",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第五条那页的结果落在渡鸦号航次档案里：条款停止执行，执行人一栏空着。",
      "variants": [
        {
          "requires": [
            "fx_clause_revoke"
          ],
          "text": "第五条那页的结果落在渡鸦号航次档案里：条款当场作废。作废人穆尔·基廷，日期是锚地会合那天。安全处的回函两个月后才到，只有一页，说说明已收。"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "第五条那页的结果落在航次档案里：条款全文和签署链对外公开，执行人一栏空着。联合的路径审计把它编进公共档案，编号 P-9-14，谁都能查。"
        },
        {
          "requires": [
            "fx_clause_trade"
          ],
          "text": "第五条的处理写进航次档案：编号进正式序列，条款无限期挂起。日期留在锚地会合那天。往后有人提议重启，得重新审议。负责人那格还空着。"
        }
      ],
      "next": "fx_c_04a"
    },
    "fx_c_04a": {
      "id": "fx_c_04a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“维护人我自己填了。”伊芙娜合上登记表，指腹压过签名那一行，“要查，航行结束去调。第二页是我的签名，别再找别人代填。”",
      "next": "fx_c_05"
    },
    "fx_c_05": {
      "id": "fx_c_05",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "回港后头一个休息日，观察廊的霜化了一半。伊芙娜把洗过的备用带队袖标搭在加强肋上晾着，自己填一份编号登记表。维护人那栏，她写了自己的名字。",
      "next": "fx_c_05a"
    },
    "fx_c_05a": {
      "id": "fx_c_05a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "观察廊里多出两样东西：一只修好的公用热水壶，壶嘴的白垢泡干净了；一张新纸条贴在留言板上，写着谁的名字谁自己划。窗外港区落着小雨，锚标灯隔着水痕排成一条模糊的线。",
      "next": "fx_c_06"
    },
    "fx_c_06": {
      "id": "fx_c_06",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“二号位的名字，我加进培训名单了。她飞得稳，再排些班次。”伊芙娜翻到下页，“这张表以前总搁着。今天一块儿交。”",
      "next": "fx_c_06a"
    },
    "fx_c_06a": {
      "id": "fx_c_06a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“担保人填你的呼号。嫌麻烦，我就写舰长，分量差点，也够用。”笔递过来，“填完进档案柜第二格。别压工具箱上，铎兰会拿去垫脚。”",
      "next": "fx_c_07"
    },
    "fx_c_07": {
      "id": "fx_c_07",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“两箱都挂上了。储备配件，外环三站联采。”铎兰拍了拍清单，“查就照这张。第二格还在，钥匙挂台边。借什么先跟我打个招呼，别让我满机库翻。”",
      "next": "fx_c_08"
    },
    "fx_c_08": {
      "id": "fx_c_08",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦的召回令第三周到的。一张薄纸，落款压着灰塔观测局调度处的章。她没骂人，只把观测卡按顺序清了一遍，抽走两张，其余推回船上档案柜。",
      "next": "fx_c_08a"
    },
    "fx_c_08a": {
      "id": "fx_c_08a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅那天摆了两副牌：一副缺两张，一副新的。有人把诺瓦留下的观测卡套当记分板，写得密密麻麻。补给船当天到，捎来两箱信和一箱盐。",
      "next": "fx_c_08b"
    },
    "fx_c_08b": {
      "id": "fx_c_08b",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "收拾行李那天，餐桌上摆着两摞信：寄来的按收件人分好，待寄的等下一趟补给船。诺瓦把用空的卡套搁在旧牌旁，背面的分数已经擦不干净。灶边留着半勺汤，锅盖上压了张‘晚班’。",
      "next": "fx_c_09"
    },
    "fx_c_09": {
      "id": "fx_c_09",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“召回令接了。回去照样观测、领工资、写报告。”最后两张卡收进包里，拉链一拉，“私人频道留着。寄东西写港口编号，别写船名……谁先收到我从塔里寄的那件，还可以赌。”",
      "next": "fx_c_10"
    },
    "fx_c_10": {
      "id": "fx_c_10",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“名字留在编制里了。我写的那份说明，档案科也收了。”薇拉翻开轮休表，“周末这格，我填值完班去看夜枭。他们问算不算检查，我说不用。”",
      "next": "fx_c_10a"
    },
    "fx_c_10a": {
      "id": "fx_c_10a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这季两项都批了。探测臂零点校准改成每月一次，备用头盔换小一号。”她把尺寸圈出来，又点了一下，“这个给我用的。我先试过，才报上去。”",
      "next": "fx_c_11"
    },
    "fx_c_11": {
      "id": "fx_c_11",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "player",
      "text": "“你的档案里多了一行：第三小队，担保人一栏写着你的呼号。例行值班表照排。下一次出航，护送配给船走第七段。队长伊芙娜，二号位薇拉，灰鸢停在你的机位上。”",
      "next": "fx_c_11a"
    },
    "fx_c_11a": {
      "id": "fx_c_11a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "例行值班表贴在舰桥门口，四个名字按班次排开。机库工单上写着灰鸢左肩补漆和二号泵季度检查。战术台名册上，诺瓦的名字被划掉，旁边换了新观察员。",
      "next": "fx_c_12"
    },
    "fx_c_12": {
      "id": "fx_c_12",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_o1_regular_convoy",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "三个月后，渡鸦号带十四条配给船穿过第七段，回到沧澜港区。这一段航道的灯全亮着。中间那串比别处新，当月刚换。矿站的人在报表上把这条航道叫作大路。名字慢慢用开，后来印上了配给表。",
      "next": "fx_c_12a",
      "presentationScene": "planet_approach"
    },
    "fx_c_12a": {
      "id": "fx_c_12a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "shot_o1_regular_convoy",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "蓝色行星在队列前方缓缓转过来，大陆边线从云带底下露出。苍白的卫星挂在视野右上。十四条配给船排成两列开始减速。渡鸦号守在中间，尾部推进环压到低档。",
      "next": "fx_c_13",
      "presentationScene": "planet_approach"
    },
    "fx_c_13": {
      "id": "fx_c_13",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "当天晚饭还是面。盐放多了这事，诺瓦在信里也认了一回。留言板上的赌局结了，水位线比上回画高一格。新线旁边，又添了下一轮的名字。",
      "next": "fx_c_13a"
    },
    "fx_c_13a": {
      "id": "fx_c_13a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "收拾完桌子，有人留了一盏灯，把锅底的面汤盛出来放凉。第二天要交的表格压在盐罐下，最上面一张写着下季度值守安排。走廊尽头的机库还亮着半排维护灯，有人在做夜里复查。",
      "next": "ending_concord_final"
    },
    "ending_concord_final": {
      "id": "ending_concord_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "shot_o1_regular_convoy",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "归档。渡鸦号今日重新编入联合护航序列，原始记录与沿线维护辖区按签过字的条款交割。外环三个站的配给账照旧摊在明面上，谁都能查。{bridge_status}",
      "variants": [],
      "closure": {
        "mechanism": "锚链交回联合序列：写入授权、三段校样与校准队列原件按收据移交；写入权封存留档，第七段按收据亮到冬季末，外环三个站的配给表按月公开。",
        "ship": "渡鸦号编入联合护航序列，进坞大修，编制保留；二号泵的旧管换成新的，最大加速度补回一档。",
        "companions": [
          "伊芙娜：留舰，编号进入正式序列，维护人一栏由她自己签；担保人一栏写着主角的呼号。",
          "铎兰：继续做机修长，影子线路挂上“储备配件”的名目写进船上清单，工具箱第二格照旧开着。",
          "诺瓦：被召回灰塔，仍保留私人频道；观测卡留下一部分在船上的档案柜里。",
          "薇拉：编制内、有编号、有担保人；她在登记说明上自己签领了那个名字，并开始照着表提要求。"
        ],
        "protagonist": "正式的联合军官，第三小队在册，档案里写着担保人一栏；呼号照旧被舰上的人叫。"
      },
      "onEnter": [
        {
          "type": "flag",
          "key": "ending_concord_final_reached",
          "value": true
        }
      ],
      "outcomeId": "ending_concord_final",
      "presentationScene": "bridge"
    },
    "fx_s_01": {
      "id": "fx_s_01",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge_harbor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "答复二十分钟内做完：渡鸦号把三家的接管文本全推了回去，只签一份移交。清单上三行：第七段读权限、三段校样，还有一份今后由外环矿站自己维护的锚标名单。联合的接收军官把那页翻了两遍，问船籍在哪。伊芙娜把注销申请表推过去。",
      "next": "fx_s_02"
    },
    "fx_s_02": {
      "id": "fx_s_02",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge_harbor",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“注销以后，抚恤和配给户头转到矿站运单下。头三个月按运单结工钱，多出来的进公共柜。”手续页推到桌边，“要下船的今天报我。手续我办，不扣人。”",
      "next": "fx_s_03"
    },
    "fx_s_03": {
      "id": "fx_s_03",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge_harbor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "联合护航群夜里撤回外圈。走之前，把第七段配给表按季度发给所有在册矿站。注销回执上写着：退出联合护航序列，保留航道记录调阅权。路径审计把渡鸦号从护航名册划掉，换了一串新编号。",
      "next": "fx_s_04"
    },
    "fx_s_04": {
      "id": "fx_s_04",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge_harbor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第九天，维斯特的失败案例贴上了矿站公告板。标题是《一段被中止的校准序列》。正文不写名字，只有阵列值班台记录和夜枭两段读数。公告板最下面添了一行：此人不得进入第七段作业区。",
      "next": "fx_s_05"
    },
    "fx_s_05": {
      "id": "fx_s_05",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge_harbor",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第五条那页在矿站登记处留了存底：编号归本人，条款不再执行，执行人那栏空着。",
      "variants": [
        {
          "requires": [
            "fx_clause_revoke"
          ],
          "text": "第五条那页在矿站登记处留了存底：作废人穆尔·基廷，日期留在锚地会合那天。登记处的人在复印件背面添了四个字：收到，照办。"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "第五条那页全文进了矿站公共登记册。编号、日期、签署链都在，谁都能翻。基廷的交通艇一走，安全处没再来过人。"
        },
        {
          "requires": [
            "fx_clause_trade"
          ],
          "text": "矿站登记处留下第五条抄件：编号进册，条款无限期挂起。登记员在旁边添了一行：现阶段由外环自己守这一段。有人要重启处置，得重新提出，不能自动续上旧命令。"
        }
      ],
      "next": "fx_s_06"
    },
    "fx_s_06": {
      "id": "fx_s_06",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar_docked",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "闭门机库里只剩两格箱子。一格扳手和油壶，一格拆下来的旧件。修理册压在第一格最上头，归港那页写着三号库两段旧管、本舰自备两盒密封圈；港区许诺的一盒没领，十九点的维修和新件也没等来。灰鸢左肩补了漆，颜色还是跟旁边差一块，像给旧肩胛贴了张没对齐的膏药。",
      "next": "fx_s_07"
    },
    "fx_s_07": {
      "id": "fx_s_07",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar_docked",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“我回外环。铺位还留着，床底下压着九年前塞进去的一把扳手，锈没锈得回去看。”铎兰拍了拍箱盖，“联络员缺人，跑货单、收借条、给娃排班，都是碎嘴活。我熟。船要签什么，先过我这张嘴；替咱们签字的，也先来找我。”",
      "next": "fx_s_08"
    },
    "fx_s_08": {
      "id": "fx_s_08",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜把左肩那条白袖标折成三折，压进储物格最底层，标签上写了日期。矿站聘用页摊在手边：航道教官，聘期一年，可续。窗外锚标灯排成一线，比一个月前齐整。她把页角按平，格门推严，指腹在锁扣上停了一下。",
      "onEnter": [
        {
          "type": "flag",
          "key": "ivna_costume_civilian",
          "value": true
        }
      ],
      "next": "fx_s_08a"
    },
    "fx_s_08a": {
      "id": "fx_s_08a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "离船前两天，走廊里码了四只周转箱。谁的箱子谁写标签，油笔字一个比一个歪。铎兰把自己那两格腾出一半留给船上，剩下塞满工具和旧零件。公共水壶被人擦得能照出人影，加水排班重写，末尾落了三个签名。舷窗外的港区吊车整夜没停。",
      "next": "fx_s_09"
    },
    "fx_s_09": {
      "id": "fx_s_09",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "教案夹进聘用页。伊芙娜用指甲把纸角刮平：“编号我留着，核旧档案要用。处置权归本人。下个月开课，十四条矿砂船的副手先来。认灯好教，让他们看见不对就停船，难些。”",
      "next": "fx_s_10"
    },
    "fx_s_10": {
      "id": "fx_s_10",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“新航线这一周的观测发了一半。剩下那些带个人记录，等本人自己核完再说。”诺瓦把卡套翻个面，“除名通知倒跑得快。我贴这儿了，正好当书签。灰塔办事，裁人比盖章利索。”",
      "next": "fx_s_11",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "“原始航道记录还在那三处。新航线这周能公开的半数，我也发了。带个人信息的，等本人核。”诺瓦翻过卡套，“除名通知先到，纸硬，贴背面正好当索引。找页码挺顺手。”"
        }
      ]
    },
    "fx_s_11": {
      "id": "fx_s_11",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“表让我自己填。姓名写薇拉·厄兰，下面又签了一遍。”登记页在她手里摊平，“他们问以后改不改。我说不改。这是我自己签领的名字。”她读完，把纸沿折痕压回去，没让纸角翘起来。",
      "next": "fx_s_12"
    },
    "fx_s_12": {
      "id": "fx_s_12",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge_harbor",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“你交军籍证件那天，办事的人问要不要留副本。你说不用。”你把名册翻到那一页，“渡鸦号名册上还写着你的呼号。后面没军衔，只有班次和值班时间。挺好，省得有人半夜喊你长官。”",
      "next": "fx_s_13"
    },
    "fx_s_13": {
      "id": "fx_s_13",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "船籍一注销，渡鸦号挂上矿站自己的船牌，跑死航线上第一条公开航路。三处侧面开口塞满矿砂船备件，尾部三个推进环照旧转，二号泵照旧在低速档打摆。船是老样子，牌是新的。",
      "next": "fx_s_13a"
    },
    "fx_s_13a": {
      "id": "fx_s_13a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“日志开始不够写了。”薇拉翻到页边，那里挤着一行小字，“上面记机体，下面记今天去哪儿、碰到什么。以前交班只翻检查项。现在回头找一天，先看下面这行。”她拿笔在页脚画了个小方框，留给明天。",
      "next": "fx_s_14"
    },
    "fx_s_14": {
      "id": "fx_s_14",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "第一次跑这条航路，第七段的灯全是新换的。矿站维护队把二十一个锚标逐个点亮，亮一盏，报一盏，频道里安静得只剩报数声。渡鸦号压在本队最后，前面十四条矿砂船，货架上捆着今年冬天的泵件和滤网。舷窗右侧，蓝色行星和那颗苍白卫星慢慢转过去。",
      "next": "fx_s_15"
    },
    "fx_s_15": {
      "id": "fx_s_15",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "沧澜港区刚下过雨，路面积水把招牌照成两半。薇拉在五金铺前站了很久，买下一副手套、一把小手钻。价没砍下来，掌柜笑她外行，她也跟着笑了一下。纸袋提在手里，细绳勒进指节，她把袋口又折了一层。",
      "next": "fx_s_16"
    },
    "fx_s_16": {
      "id": "fx_s_16",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“手套大一号，里面还能垫一层。”薇拉转了转纸袋，“手钻给船上。铎兰那把用了十一年，早该换了。多收的两成没谈下来，老板说下次带船来再便宜……这句先记着。”纸袋换到另一只手，收据顺手塞进内袋。",
      "next": "fx_s_17"
    },
    "fx_s_17": {
      "id": "fx_s_17",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "city",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "两个人拎着纸袋往泊位走，经过堆场装卸轨。一列空货架车停在轨上，轮子还滴着雨水。港区的灯一盏一盏亮起来，防波堤那头潮水拍上来，退下去，一声接一声，稳得让人犯困。街角小店把当天货单贴在门框上，纸边被雨打卷，油墨晕开半个价钱。",
      "next": "ending_scarlet_final"
    },
    "ending_scarlet_final": {
      "id": "ending_scarlet_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "city",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "通航。锚点交给矿站自己的人守，渡鸦号留在外环拉补给。跑一趟烧掉多少燃料、磨坏多少零件，由肯留在这条线上的人分摊。霜环的锚标灯还亮着，下一批泵件已经靠上了货架。{bridge_status}",
      "closure": {
        "mechanism": "外环矿站共管锚点：第七段的读权限与维护名单交回外环，二十一个锚标由矿站自己的维护队点亮；联合失去这一段的独家路权，死航线上出现第一条公开航路。",
        "ship": "渡鸦号船籍注销，挂矿站的船牌，在外环跑补给与运输，靠运单结账。",
        "companions": [
          "伊芙娜：脱离联合编制，做矿站的航道教官；编号留着，但只是一个编号。",
          "铎兰：回三〇九号站，做外环矿站的联络员；修理册子留在船上的工具箱第一格。",
          "诺瓦：公开半数观测数据，被灰塔除名；署名的后面不带单位。",
          "薇拉：没有编制，自己签领了“薇拉·厄兰”这个名字；面板上填的姓名由她自己写。"
        ],
        "protagonist": "不再是军官，只是渡鸦号上那个有呼号的人；军籍证件交回，名册上只留班次。"
      },
      "onEnter": [
        {
          "type": "flag",
          "key": "ending_scarlet_final_reached",
          "value": true
        }
      ],
      "outcomeId": "ending_scarlet_final",
      "variants": []
    },
    "fx_p_01": {
      "id": "fx_p_01",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "合同十一页。塔保留校准权，写入权整条划掉；第七段原始数据公开一半，另一半留塔备核，已经发出去的观测报告照旧留存。渡鸦号换到合法航权，每季度一次船体与记录检查，范围钉在附件三。诺瓦逐项核完，把签字笔递过来，笔帽已经拔了。",
      "next": "fx_p_02",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "合同十一页。塔保留校准权，写入权整条划掉。第七段原始记录已经公开，三处接收回证附在合同后头；个人资料另列调阅范围。渡鸦号拿到合法航权，每季度接受一次船体与记录检查。诺瓦翻到自己写的附件三，逐项核完，把签字笔递过来。"
        }
      ]
    },
    "fx_p_02": {
      "id": "fx_p_02",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "nova",
      "text": "“附件三，我念三条：结论我写，塔不能代笔；登舰检查只查设备和列明记录，不做人员检查；我可以在场，也能提前退出合同。”诺瓦把笔收回去，“第三条磨了两遍，他们照样签了。签字的人大概没读到最后。”",
      "next": "fx_p_03"
    },
    "fx_p_03": {
      "id": "fx_p_03",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "维斯特的失败案例由灰塔自己落笔，公开的只有前半截：序列中止、对照组缺失、方法不成立。他的名字印在正文里，权限栏写着暂停。第四个月，校准名册上把他彻底划掉，调去整理旧档案。纸面上没写原因，订书钉倒是钉得很齐。",
      "next": "fx_p_04"
    },
    "fx_p_04": {
      "id": "fx_p_04",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第五条的处理页进了渡鸦号航次档案，抄件送进塔的备核栏。执行人一栏空着，旁边钉着锚地会合时的答复和签署记录。谁动的手，纸面不写；谁签过字，纸面留着。",
      "variants": [
        {
          "requires": [
            "fx_clause_revoke"
          ],
          "text": "第五条那一页写进航次档案：条款当场作废，作废人穆尔·基廷。抄件同时进了塔的备核栏，备注写的是“已终结，无需复核”。基廷签得很稳，像在给一台报废泵盖章。"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "第五条那一页写进航次档案：条款全文与签署链对外公开，编号 P-9-14。塔的备核栏收到公开版本，附了一行说明：本栏不再受理与该条相关的调阅。纸页公开了，门也顺手关上了。"
        },
        {
          "requires": [
            "fx_clause_trade"
          ],
          "text": "第五条那一页写进航次档案：编号进册，条款无限期挂起。塔的备核栏把它标成“暂停事项”，此后每季度的检查单多出一格，格子里填“无变化”。那一格像颗拔不掉的钉子，每季敲一遍。"
        }
      ],
      "next": "fx_p_05"
    },
    "fx_p_05": {
      "id": "fx_p_05",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "伊芙娜的档案上，“样本”两个字被黑笔划掉，旁边改成留舰人员、季度复核。纸塞回储物格，格门旁贴上一张便签，下一次检查的日期、检查员姓名挤在一起，字写得很小。墨迹干透，她把格门推严。",
      "next": "fx_p_06"
    },
    "fx_p_06": {
      "id": "fx_p_06",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "serious",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“检查员每季上船，我陪着。附件三写明范围，到了照页核。”伊芙娜把日期抄进储物格的小本，“翻记录我不喜欢。代价谈过，认。谁要折了我的页角，我盯着他展平。”",
      "next": "fx_p_07"
    },
    "fx_p_07": {
      "id": "fx_p_07",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铎兰在维修合同上写下全名：铎兰·阿吉斯。笔压得太重，三层复写纸把名字拓到后面两页。他对着那行字看了一会儿，拇指抹掉旁边的纸屑。\n“这张签我自己。以前这种位置，只填船号加日期。”",
      "next": "fx_p_08"
    },
    "fx_p_08": {
      "id": "fx_p_08",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“三层复写，写一笔得使两遍劲。”铎兰甩了甩手腕，“十八行正好。旧件准留，不用全换。诺瓦帮我添的，欠她半杯茶；另半杯洒工单上了，纸还黏着。”",
      "next": "fx_p_09"
    },
    "fx_p_09": {
      "id": "fx_p_09",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "升任观测员的批文和季度检查通知同一天送到。诺瓦交出头一份独立报告，写第七段冬季状态；结论栏只填三个字：不确定。后头钉着三页读数，每页签名、日期，一个角都没卷。",
      "next": "fx_p_09a"
    },
    "fx_p_09a": {
      "id": "fx_p_09a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "批文到的那晚，餐厅煮面。盐下得正好，没人再偷偷往锅里添水。检查员留下的空白表被裁成排班卡，边角还印着灰塔的表头。锅底最后那点汤倒进值班员的大碗，昨日的班条压在碗边，被热气熏得发软。",
      "next": "fx_p_10"
    },
    "fx_p_10": {
      "id": "fx_p_10",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“‘不确定’三个字，我改了四遍。塔回话说，结论可接受。”诺瓦把报告塞回柜子，“以前这种结论会让人抄走。现在……算了。你要看？第一格，自己翻，别折角。”",
      "next": "fx_p_11"
    },
    "fx_p_11": {
      "id": "fx_p_11",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉的身份是用数据换的。第七段两段校验值，换一张合法登记。代价写在观察条款里：编号进长期观察名单，每季度报一次行踪。末尾她签了自己的名字，笔画比前面填表时重。",
      "next": "fx_p_12"
    },
    "fx_p_12": {
      "id": "fx_p_12",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“十七行，我都看过。副本留在日志里。每季报船位。”她点中其中一栏，“没答应提供的，填‘无可奉告’。诺瓦核过，说这样写合规。写这四个字的时候，我笔画放得最慢。”",
      "next": "fx_p_12a"
    },
    "fx_p_12a": {
      "id": "fx_p_12a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“条款在第二页，下面两行先空着。”薇拉翻过去，“每天交的检查照填。这个月我排了两天周末：一天轮值，一天去机库。去机库那天不领检查单。”她在那行字后面画了个小勾，笔尖把纸面按出一个小坑。",
      "next": "fx_p_13"
    },
    "fx_p_13": {
      "id": "fx_p_13",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你的名字进了灰塔观察名单，编号后头标着长期。档案比一年前厚了三倍，里面的页你都能调，包括自己写的那几页。舰上的人照旧叫呼号，检查员来了也照呼号叫，把那一串字念得比编号顺口。",
      "next": "fx_p_14"
    },
    "fx_p_14": {
      "id": "fx_p_14",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "沧澜轨道静得能听见循环泵换挡。渡鸦号停在合同划定的航路上，行星的弧线压在舷窗下半截，苍白色卫星缩在画面一角，远处几枚锚标浮标排成一线冷光。船身外没有爆闪，只有反上来的蓝白，把仪表台照得发青。",
      "next": "fx_p_14a"
    },
    "fx_p_14a": {
      "id": "fx_p_14a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "轨道上的日子按表走。早上核两遍锚标读数，中午擦仪器、照工单查接头，晚上整理当日记录。留言板上的排班卡一张张翻面，背面写满临时差事；舷窗外那片蓝白反光挪得很慢，慢得人开始跟循环泵的节拍打哈欠。",
      "next": "fx_p_15"
    },
    "fx_p_15": {
      "id": "fx_p_15",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "季度检查的交通艇从船尾离船，推进器在船壳上留下一串细响。诺瓦把余下的空白表分进各柜，用完的排班卡翻面当便签。最下面添了一行：下次检查前后，谁值夜班。旁边还画了口小锅，锅里冒着三根热气。",
      "next": "fx_p_16"
    },
    "fx_p_16": {
      "id": "fx_p_16",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅里，有人对着补给单比价，把两家矿站的报价抄到同一张纸上，油笔差点戳穿纸背。赌局又开一轮，押得最准的人管一个月热水壶。表格卡翻面当便签，背面还留着检查员的编号，没人舍得扔。",
      "next": "ending_spire_final"
    },
    "ending_spire_final": {
      "id": "ending_spire_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "orbit",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "校准报告。合法航权拿一份有限校准合同换来。诺瓦的署名独立保留，涉及她本人的条目，一项一项由她过目。先前公开到哪一步，往后仍停在哪儿。她把自己的名字签在最后一行，笔尖压得很深。{bridge_status}",
      "variants": [],
      "closure": {
        "mechanism": "数据公开一半：第七段的原始记录半公开，塔只保留校准权，写入权整条划掉；维斯特的实验被写成失败的案例，由塔自己的公开栏署名。",
        "ship": "渡鸦号成为灰塔的合同船，拿到合法航权，代价是每季度一次船体与记录检查，范围写死在附件三。",
        "companions": [
          "伊芙娜：拿到干净的合法身份，档案上的“样本”被划掉，代价是每季度一次复核。",
          "铎兰：第一次用自己的全名签维修合同，合同里保住了“旧件可留用”那一条。",
          "诺瓦：升任观测员，第一份独立报告的结论栏写的是“不确定”。",
          "薇拉：用两段校验值换到合法身份，签了长期观察条款；条款末尾是她自己的签名。"
        ],
        "protagonist": "灰塔档案里的长期观察对象，档案内容可查；舰上的人仍然照着呼号叫你。"
      },
      "onEnter": [
        {
          "type": "flag",
          "key": "ending_spire_final_reached",
          "value": true
        }
      ],
      "outcomeId": "ending_spire_final"
    },
    "fx_t_01": {
      "id": "fx_t_01",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "三封信并排推到屏幕边上，封口全拆了，一封没念。诺瓦在记录第一行写：本舰不签署三方中任何一方的接管文本。联合接收军官在频道里干等两分钟，底噪里传出他清嗓子的声音，然后改问：“你们打算怎么办。”",
      "next": "fx_t_02"
    },
    "fx_t_02": {
      "id": "fx_t_02",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“三份条件退回，开销重算。”伊芙娜的红笔逐项划过去，纸背都透了，“联合坞位自费。药和配给按市价。灰塔检查另找认可方。矿站运单接着谈。眼下工钱先从公共柜出，每一笔都过一遍。”",
      "next": "fx_t_03"
    },
    "fx_t_03": {
      "id": "fx_t_03",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“我留下，副手照做。袖标收好，编制表我自己填。”伊芙娜把三份答复并排压到桌上，“铎兰、诺瓦、薇拉，我都问过，全留。谁改主意，来划自己的名字，笔搁桌角。活先排，工钱我最后领。”",
      "next": "fx_t_04"
    },
    "fx_t_04": {
      "id": "fx_t_04",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar_docked",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铎兰从腰上解下工具箱第二格的钥匙，丢上焊台。钥匙烧红了，边角卷起来，他夹进台钳，一压到底，碎屑落在鞋面上。抽屉从此不上锁。借用清单抄一份贴在外头，写完，他用袖子抹掉台面上的灰。",
      "next": "fx_t_04a"
    },
    "fx_t_04a": {
      "id": "fx_t_04a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar_docked",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“借什么，在外头划一笔。写谁拿的、哪天还。”铎兰敲了敲没锁的抽屉，“昨天借走两枚长螺丝，还回来多一枚短的。我先收着，总用得上。一周点一次，缺了再补。”他顿了顿，“短的也算利息。”",
      "next": "fx_t_05"
    },
    "fx_t_05": {
      "id": "fx_t_05",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall_closed",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "“这两周的补记放在私人卡里。原始记录还按原来说好的保管。”诺瓦从信封里抽出除名通知，签完名，把空信封折了两折，“拿去垫桌脚试试。桌子晃了一上午，这张纸比塔的批文厚。”",
      "next": "fx_t_06",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "“三处还能查原始记录。这张卡存的，是我这两周自己的补记。”诺瓦签完除名通知，空信封折起，塞到桌脚下，“稳了。总算派上点用场。比写自我检讨实用。”"
        }
      ]
    },
    "fx_t_06": {
      "id": "fx_t_06",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "维斯特那份数据到底没写完。对照组一段在公开记录里标成中止，灰塔把它挂进未完成项，连案例号都没编。第四个月，他调离校准序列，转去整理旧档案。实验名册上留着一个空格，新来的人翻到那页，不知道该不该补笔。",
      "next": "fx_t_07"
    },
    "fx_t_07": {
      "id": "fx_t_07",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第五条那一页没进任何一方的册子。它夹进渡鸦号自己的航次档案，编号留在船上，跟维修单和货单挤在同一格。谁要查，先得把船上的旧账翻完。",
      "variants": [
        {
          "requires": [
            "fx_clause_revoke"
          ],
          "text": "第五条那一页当场作废。作废人穆尔·基廷。原件夹进渡鸦号航次档案，联合那边只留一张作废复写纸，蓝得发虚。编号留在船上。"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "第五条那一页的全文早发出去了，公共端存了副本。渡鸦号留原件，背面写了四个字：到此为止。墨是新的，纸角压得很平。"
        },
        {
          "requires": [
            "fx_clause_trade"
          ],
          "text": "第五条无限期挂起，编号进过联合的册子。原件留在渡鸦号航次档案。往后有人提议重启，仍得重新办理、重新答复，章得重新盖。旧命令不会因为哪个到期日自己续上。"
        }
      ],
      "next": "fx_t_08"
    },
    "fx_t_08": {
      "id": "fx_t_08",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“矿站寄来的登记表，我还没填。先这么过。”薇拉翻开日志第一页，纸角已经起毛，“名字在第一行，我自己写的。有人问，就给他看这页。别的不用翻。”",
      "next": "fx_t_09",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "fx_t_09": {
      "id": "fx_t_09",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“你的军籍档在联合那边封存了。最后一页写离职，理由栏空着，像谁写到一半懒得编。”你把名册合上，“渡鸦号名册上，你名字后面只有呼号和班次。没军衔，担保人那一栏也空着。省纸。”",
      "next": "fx_t_10"
    },
    "fx_t_10": {
      "id": "fx_t_10",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "commandroom",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号没有归属港，也没有船籍，靠维修和运输吃饭：给矿站拖货架，给港区送零件，偶尔替两条商船跑一段护航。规矩自己定，写在会议室记录本第一页，一共十一条，页边被翻得起了毛。",
      "next": "fx_t_11"
    },
    "fx_t_11": {
      "id": "fx_t_11",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "沧澜海岸，浪线一层层推上来，白沫在礁石上碎开。伊芙娜穿着普通工作衫，袖标没戴，靴子搁在防潮堤上，赤脚踏进浅水，冷得整张脸皱起来。薇拉在旁边看了一会儿，弯腰解开鞋带，也把靴子脱了。",
      "onEnter": [
        {
          "type": "flag",
          "key": "ivna_costume_civilian",
          "value": true
        }
      ],
      "next": "fx_t_11a"
    },
    "fx_t_11a": {
      "id": "fx_t_11a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“比想的冷。”伊芙娜往浅处退了半步，脚趾在沙里蜷了一下，“石头露出来了，看脚下。回去擦干脚再穿靴子，湿袜子晾通风口。今天的活在下午，上午还能再来。防潮堤那条路我记住了，没坑。”",
      "next": "fx_t_12"
    },
    "fx_t_12": {
      "id": "fx_t_12",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“我还想等一次退潮。”薇拉低头看水线，脚踝被浪推了一下，“表上写傍晚，每天晚四十多分钟。我想亲眼看差多少。你脚边有石头，绿色那片别踩，滑。”",
      "next": "fx_t_13"
    },
    "fx_t_13": {
      "id": "fx_t_13",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "“下趟给三〇七号站拖两台泵，回来带滤网。按吨收，够这个月工钱，剩下的进公共柜。”伊芙娜沿岸往回走，靴子拎在手里，“船修到下月中。铎兰又给灰鸢左肩开了补漆单，还是那个色，还是对不上。”",
      "next": "fx_t_14"
    },
    "fx_t_14": {
      "id": "fx_t_14",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "回到防潮堤，伊芙娜摸了摸袜口，湿了半圈。她拧掉水，把袜子塞进靴筒，准备拎回船上烘。薇拉在日志页边记下一笔，也没穿袜子，脚背上沾着一层细沙。岸风把栏杆上晾的衣服吹平，衣角啪啪打着铁杆。",
      "next": "fx_t_14a"
    },
    "fx_t_14a": {
      "id": "fx_t_14a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "潮水又推上一层，湿沙糊掉脚印。两个人拎着靴子走上防潮堤，裤脚卷得一边高一边低。港区远处亮起第一排灯。装卸轨那边有人收工，货架车一辆接一辆推进库里，轮缘刮着轨道，吱呀声传出很远。",
      "next": "fx_t_15"
    },
    "fx_t_15": {
      "id": "fx_t_15",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "渡鸦号离开沧澜那天，走的是一条没有编号的航线。蓝色行星和那颗苍白色卫星缩在船尾，越来越小。前头是外环的暗处，矿站维护队正在那一段换灯，锚标一盏接一盏亮起。船身外只有反照的蓝白光，引擎压在一档，舱里能听见勺子碰碗的声音。",
      "next": "fx_t_16"
    },
    "fx_t_16": {
      "id": "fx_t_16",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐桌边，铎兰摊开刚核过的借用清单，一枚短螺丝压住纸角，螺丝帽上还沾着油。通风口又挂上湿袜子，旁边标着各人的名字，风一吹，袜尖轻轻打转。锅里的面好了，白汽顶起锅盖。诺瓦舀了口汤，在自己纸上记了一笔：盐，刚好。",
      "next": "ending_together"
    },
    "ending_together": {
      "id": "ending_together",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "coast",
      "expression": "warm",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "不进任何一份档案。第七段归矿站自己维护，渡鸦号靠修船、跑运输、接护航养活自己。我的袖标压在箱底，名字只写在自己的日志上。海风从防潮堤那头吹过来，带着咸味。{bridge_status}",
      "variants": [
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "不进任何一份档案。第七段归矿站维护，渡鸦号靠修船、运输、护航挣自己的口粮。袖标压在箱底，名字写在我自己的日志上。排回程班时，薇拉把自己的名字填进紧挨着的一格，落笔前先问那一班她想跟谁搭伴。表格传到下一行，没人催她。{bridge_status}"
        }
      ],
      "closure": {
        "mechanism": "本舰承担独立维修、运输与护航，锚点由矿站实际维护，各方均不获得本舰的独占接管权。{bridge_status}",
        "ship": "渡鸦号没有船籍、没有归属港，靠维修与运输活着；船上十一条规矩写在会议室记录本第一页。",
        "companions": [
          "伊芙娜：把袖标收进储物格，编制不交也不填表，留在船上做副手。",
          "铎兰：熔掉工具箱第二格的钥匙，把抽屉里的清单抄到抽屉外面。",
          "诺瓦：被灰塔除名，留舰做独立观测与联络；原始记录按既有公开和保管范围保留，私人卡只放个人补记。",
          "薇拉：拒绝复位口令、拒绝编制；名字写在自己的维护日志第一页第一行。"
        ],
        "protagonist": "没有编制、没有军衔，只有一个呼号和一条船；军籍档最后一页写着离职。"
      },
      "onEnter": [
        {
          "type": "flag",
          "key": "ending_together_reached",
          "value": true
        }
      ],
      "outcomeId": "ending_together"
    },
    "fx_r_01": {
      "id": "fx_r_01",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "二十六分钟后，移交完成。联合接收军官带两名记录员上船，依次核对写入路径处置记录、三段校样、校准队列原件和航海日志副本。执行人一栏填本舰呼号，没有名字，章盖得端端正正。",
      "next": "fx_r_02"
    },
    "fx_r_02": {
      "id": "fx_r_02",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "serious",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“命令执行完了。记录我签过，放战术台上。”伊芙娜把三张单子压齐，指腹在边缘抹平，“接驳座读数、封条号、相关移交回执，都在。以后照这个位置交。你不用再解释，解释也不进档。”",
      "next": "fx_r_03"
    },
    "fx_r_03": {
      "id": "fx_r_03",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "联合接收组照实物拆收写入针和执行线束。剪下的零件逐袋复点，袋口扎紧，编号写在黄胶带上；仍留在座上的接点做完隔离。零件分批登记上缴，干管压好封板。只读副本和先前公开的副本留着。第七段转回配给表调度，往后谁要调阅，先找接管方登记。",
      "next": "fx_r_04",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_terminal_dismantled",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_terminal_sealed",
          "value": false
        },
        {
          "type": "flag",
          "key": "bridge_write_disabled",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_old_writer_retired",
          "value": true
        }
      ]
    },
    "fx_r_04": {
      "id": "fx_r_04",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "校准序列中止，官方归档写成普通校准事故：设备故障，序列中断，无人员损伤。维斯特的名字没进官方正文。半年后他的权限栏恢复，调去另一条航道继续做校准，这一页得写申请才查得到。外头传过的记录收不回来；半年后有人援引，公开栏指向的还是同一段校验值。",
      "next": "fx_r_05"
    },
    "fx_r_05": {
      "id": "fx_r_05",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第五条那一页随档案归档，最后一行写“已处理”，没附说明，也没人追问。",
      "variants": [
        {
          "requires": [
            "fx_clause_revoke"
          ],
          "text": "当天作废的那一页随档案归档。半个月后补来的版本里，作废记录换成一行“已处理”；作废人签名栏空着，日期也空着。墨迹很新，装订孔却对得严丝合缝。"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "两周后，官方档案换上“已处理，不再受理”的新页，执行人栏还填着那个编号。公开的条款和签署链留在公共端，日期没动，新页也没收走那些副本。新页压得住卷宗，压不住外头那些副本。"
        },
        {
          "requires": [
            "fx_clause_trade"
          ],
          "text": "挂起的那一条归档时改成“已处理”。编号进了册子，下面挂一行小字：后续由原单位处置。原单位不会再来问你了。纸页一合，事情就留给下一任去头疼。"
        }
      ],
      "next": "fx_r_06"
    },
    "fx_r_06": {
      "id": "fx_r_06",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "铎兰给工具箱换了新锁，钥匙重新挂回腰上，走一步响一下。灰鸢例行维护排在第二天上午，工单上签名的是他，动手的是地勤里最年轻的那个。左肩替换板补了漆，颜色还是跟旁边对不上，新来的小子盯着看了半天，被铎兰敲了一记安全帽。",
      "next": "fx_r_06a"
    },
    "fx_r_06a": {
      "id": "fx_r_06a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "hangar",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "机库的早晨照旧从维护灯亮起。地勤把工具车推到位，按工单顺序做例行检查。最年轻的那个管灰鸢，先看左肩，再看挂钩，手指在漆面上摸了又摸。铎兰在旁边台子上写工单，签完名，走开时关掉一半灯，把另一半留给还在干活的年轻人。",
      "next": "fx_r_07"
    },
    "fx_r_07": {
      "id": "fx_r_07",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "诺瓦的报告按时交了上去。结论栏写本舰执行到位，建议保持现有编制。全文没有你的名字；前后两版她只改同一处，把呼号换成舰号。改完，她把原稿折好，夹进自己的卡套最里层。",
      "next": "fx_r_08"
    },
    "fx_r_08": {
      "id": "fx_r_08",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“维护日志交了，备注空着。探测臂零点正常，右腿外壳复查完，插座断开。”薇拉翻到值守表，指节在日期上敲了两下，“下次二十七日。要提前到位，提前通知。我按你报的时间排。”",
      "next": "fx_r_08a"
    },
    "fx_r_08a": {
      "id": "fx_r_08a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "观察廊的霜化了一半，窗框上手指画出的方框还在，边沿被水汽洇得发虚。薇拉每天这时经过，腋下夹着维护日志，不快不慢，鞋跟在大约第三块地砖上磕出一声轻响。封面按顺序贴好标签，三次复查日期排得齐整。",
      "next": "fx_r_09"
    },
    "fx_r_09": {
      "id": "fx_r_09",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "你的档案干净了。这次处置评价优秀，备注栏写服从命令、处置得当。登舰名册上那一行只剩编号和班次。新值班员照着编号点名，念完，翻过下一页，纸页在灯下抖了一声。",
      "next": "fx_r_10"
    },
    "fx_r_10": {
      "id": "fx_r_10",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "渡鸦号回到联合护航序列，进坞大修。二号泵换新件，三处侧面开口重新刷漆，尾部三个推进环换过衬垫。熟悉的名字还在各自岗位栏，只是交接的时候，开始按编号答复。新漆盖住了旧划痕，舱里那股机油味淡了。",
      "next": "fx_r_10a"
    },
    "fx_r_10a": {
      "id": "fx_r_10a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "大修后的头一周，值班表照旧按班次走，交接各报编号。餐厅按点开饭，机库按工单开工，医务舱每周做一次常例检查。舰桥门口告示板贴着维修后的复查安排，纸角压了磁条；有人把开饭时间圈了两道，笔迹又被擦淡了。",
      "next": "fx_r_11"
    },
    "fx_r_11": {
      "id": "fx_r_11",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "舰桥值班表上，你的班次在第二列。交接时，接班的军官报编号，你答的也是编号，两个字，干净利落。主屏航道图恢复成配给表的样子，第七段那一行状态灯是绿的，没人再多问一句。",
      "next": "fx_r_12"
    },
    "fx_r_12": {
      "id": "fx_r_12",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅留言板上还钉着那张赌局，几个人的名字挤在同一行，墨迹被热气熏得发糊。桌子分开了，四个人各端各的碗。诺瓦尝了口面，放下筷子去接水；另外几个低头吃完，先后离开，碗沿磕在回收架上，一声比一声轻。",
      "next": "fx_r_12a"
    },
    "fx_r_12a": {
      "id": "fx_r_12a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅的钟走得准，饭点一到就开饭。四个人分坐两张桌子，谁先来谁先吃，吃完各收碗。留言板上的赌局名单重新钉齐，赢家名字后面画了个圈。那一注夹在名单后头，纸角慢慢卷起，没人去压。",
      "next": "fx_r_13"
    },
    "fx_r_13": {
      "id": "fx_r_13",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "ship_rail",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "薇拉拿着维护日志走过走廊，看见你，朝你抬了抬下巴，脚步没停。日志夹在腋下，封面依次贴着三次复查的标签，边角翻得起毛。窗框上手指画出的方框还在，她的鞋跟照旧在第三块地砖上磕了一声。",
      "next": "fx_r_14"
    },
    "fx_r_14": {
      "id": "fx_r_14",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "下一次出航，护送配给船回沧澜。渡鸦号走在队列中间。蓝色行星在前方慢慢转过来，苍白色卫星从晨昏线后升起，半边还浸在暗里。舰上广播报了一次编队位置，再没别的声音，只剩循环泵低低地顶着耳膜。",
      "next": "fx_r_14a"
    },
    "fx_r_14a": {
      "id": "fx_r_14a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "编队按时轮换。早上核配给，中午交值守，晚上汇总记录。饭还是面和罐头，值夜的多领一块饼干，没人争。检查单传到第三栏，笔尖停了一下，又照前一页填下去，纸面连个顿号都没多出来。",
      "next": "fx_r_15"
    },
    "fx_r_15": {
      "id": "fx_r_15",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "planet_approach",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "narration",
      "text": "第七段重新按配给表运行。外环三个站的报表统一递到联合路径审计，按季度公布。矿站泵件照常送到，三〇七号站泵房没停过。这些事都记在舰桥航行日志里，一天一行，没有空白，也没有谁多写一句。",
      "next": "fx_r_16"
    },
    "fx_r_16": {
      "id": "fx_r_16",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "餐厅的灯关得比平时早。桌面擦干净，留言板上的纸页重新钉齐，图钉按颜色排了一遍。有人把你的杯子收进柜子，跟别的杯子摆成一排，杯底朝上，看不出哪只是谁的。杯沿上还有一圈没洗掉的茶渍。",
      "next": "fx_r_16a"
    },
    "fx_r_16a": {
      "id": "fx_r_16a",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "messhall",
      "expression": "neutral",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "最后一只杯子摆回去，柜门合上，锁扣轻轻一响。台面只留夜班那盏灯。通风口挂着几双袜子，写着名字的标签被风掀动，翻过去，露出背面空白。餐厅里没人说话，汤锅在灶上咕嘟了一声，又安静下来。",
      "next": "ending_reset"
    },
    "ending_reset": {
      "id": "ending_reset",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "bridge",
      "expression": "neutral",
      "tone": "duty",
      "speaker": "vera",
      "text": "服从。复位口令我念了，对面回了收到。锚链交回联合，第七段又照配给表发东西，桥被拆散，零件分几批运去上缴。维斯特那场实验在档案里落成一桩普通的校准事故。渡鸦号回到护航序列，编号登记，班次照表排。备注那一栏留白，没人问该填什么。",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "服从。复位口令念完，听见一声收到。锚链由联合收回，第七段重新按配给表发放，桥拆成零件，分批上缴。维斯特那场实验在官方归档里落成一桩普通校准事故；发出去的公开记录却收不回，半年后有人拿它作依据，翻到的仍是同一串校验值。渡鸦号归回护航序列，编号上册，值守照表轮。备注栏依旧空着，像从来没启用过。"
        },
        {
          "requires": [
            "fx_clause_publish"
          ],
          "text": "服从。复位口令念出去了，回话是收到。锚链回到联合手里，第七段恢复配给表，桥拆成零件分批上缴。第五条的新归档件上写着‘已处理’；已经公开的那页还留在公共档案里，连同原来的发布日期和联署名。两页纸各说各的，也没人再去对齐。维斯特的实验被归成一桩普通校准事故。渡鸦号回到护航序列，编号上册，值守照表走。备注栏空着。"
        }
      ],
      "closure": {
        "mechanism": "锚链被联合收回，第七段恢复配给表运行；写入授权按桥上已经发生的状态分批上缴，接驳座的线束整根抽走并按联合规格封板；维斯特的实验在官方归档里被记成一次普通的校准事故，已经公开的记录留在公开栏里。",
        "ship": "渡鸦号回到联合序列，进坞大修，编制一个不少，四个人都在各自的岗位上。",
        "companions": [
          "伊芙娜：执行完最后一个命令，命令照流程交，不再跟主角多说一句。",
          "铎兰：换掉工具箱的锁，钥匙挂在腰间，不再动手修主角的机。",
          "诺瓦：报告里把呼号换成舰号，结论栏写的是“执行到位”。",
          "薇拉：答复只剩两个字；维护日志的备注栏空了一个月，没有再问过为什么。"
        ],
        "protagonist": "档案干净、评价优秀；登舰名册上只有编号和班次，呼号栏被留空。"
      },
      "onEnter": [
        {
          "type": "flag",
          "key": "ending_reset_reached",
          "value": true
        }
      ],
      "outcomeId": "ending_reset",
      "sceneIf": [
        {
          "scene": "shot_cost_reset_takeover",
          "requires": [
            "fx_final_reset"
          ]
        }
      ],
      "presentationScene": "bridge"
    },
    "v6_h1_offer_001": {
      "id": "v6_h1_offer_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "“等等，那一页先别翻过去。港区验船师回话了。”\n投影上并排铺开三样东西：认证过的原始读数副本、船级社拍的结构照片和署名、矿站答应派拖船的一行短函。诺瓦把结构照片挪开半掌宽，空出的一格留给现场测量。",
      "expression": "pensive",
      "next": "v6_h1_offer_002",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_h1_offer_seen",
          "value": true
        }
      ]
    },
    "v6_h1_offer_002": {
      "id": "v6_h1_offer_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "“结构照片搁一边，它管的是船体和机体受的力。航道什么样，得派人到现场量。”诺瓦点开验船师的签名，放大到占满半边屏幕，“他肯按上回那套办法到场见证签收。认证读数作起点，矿站出人，三处实测凑齐了，再谈互相校对。哪一项动过，哪一项重测。少一处签字，整段不算数。”",
      "expression": "serious",
      "next": "v6_h1_offer_003"
    },
    "v6_h1_offer_003": {
      "id": "v6_h1_offer_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "doran",
      "text": "“矿站肯接，是看在前几趟送去的东西面上。”铎兰把矿站频道拉到近处，音量拧了半格，“那帮人我熟，心里有疙瘩会当面骂出来，骂完才肯干活。要人出船，危险在哪儿、退路怎么走，都得先摊开说，别拿公文垫肚子。”",
      "expression": "serious",
      "next": "v6_h1_offer_004"
    },
    "v6_h1_offer_004": {
      "id": "v6_h1_offer_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“三处各留各的原始读数。我的数据往外交之前，我得先听清接它的人叫什么。”\n秒表落在桌沿，表壳磕在记录本上，发出一声轻响，指针仍停在 00:00。",
      "expression": "pensive",
      "next": "v6_h1_offer_005",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“你用过那个口令。我的手那会儿明明想松，身子还是照着做完了。”薇拉把秒表搁到桌沿，隔着记录本看向你，“这回数据要交出去，我得先听见接收人的名字。停不停，由我开口。”"
        }
      ]
    },
    "v6_h1_offer_005": {
      "id": "v6_h1_offer_005",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“先对三处回证，再试停止。”伊芙娜给舰桥留了条待命口信，回身把计时器按在桌上，“原定准备照常推进。各位花两分钟，把自己能做到哪一步讲清楚。做不到的，现在说，别等上了航道再改口。”",
      "expression": "serious",
      "next": "v6_h1_offer_check"
    },
    "v6_h1_offer_check": {
      "id": "v6_h1_offer_check",
      "chapter": "ch09",
      "kind": "choice",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "narration",
      "expression": "serious",
      "text": "主屏上并排停着三条回证，每条末尾都空着一小块，等现场签名。另一侧，原定出动表的末栏已经填满，起飞时刻用红笔圈过。",
      "choices": [
        {
          "id": "h1_check_receipts",
          "label": "先核三个实际接收点的回证，问明白每一处肯担哪一段。",
          "next": "v6_h1_offer_006",
          "reaction": "你把出动表往旁边一推，朝诺瓦抬了抬下巴，让她接短频。她的手指已经搭在发话键上。"
        },
        {
          "id": "h1_keep_original",
          "label": "照议定方案起飞，把这份交叉记录收好，留给日后。",
          "next": "fx_39f",
          "reaction": "诺瓦把三条回证归档，逐条记下送达时刻。窗口一关，伊芙娜接着排出动，椅子腿在地板上刮了一声。"
        }
      ]
    },
    "v6_h1_offer_006": {
      "id": "v6_h1_offer_006",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "联合的值班审计员先念了校时差，随后指出认证副本末页缺了一角。她手里拿的就是同一份认证材料，指腹在缺口上蹭了一下，没吭声，圈出视野里能确认的两枚锚标，落笔写下当班时间。",
      "expression": "serious",
      "next": "v6_h1_offer_007"
    },
    "v6_h1_offer_007": {
      "id": "v6_h1_offer_007",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "doran",
      "text": "铎兰拎起矿站那条线，开口先问昨晚那台泵还响不响，等对面答完才说锚标。矿站有两条拖船肯动，船长的条件也直白：航道什么情况、怎么回收，先讲明白。他们只应到外侧缆桥为止，多一米都不挪。",
      "expression": "warm",
      "next": "v6_h1_offer_008"
    },
    "v6_h1_offer_008": {
      "id": "v6_h1_offer_008",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "“末尾一条回证出自校准艇的值班组。她们肯在本艇读数旁留住原始序号，交班时让下一组重新签名。”诺瓦点了点屏幕最下方那行编号，“主观察席的结论会跟这一行摆在一起。谁要涂改，就得先解释两份对不上的记录。”",
      "expression": "serious",
      "next": "v6_h1_offer_009"
    },
    "v6_h1_offer_009": {
      "id": "v6_h1_offer_009",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "player",
      "text": "“把每处点头答应的事逐条念出来。拖船到哪止步、原件归谁过目、下一班谁来接，都照他们原话记，一个字别替他们润色。念完，让各自确认。”",
      "expression": "serious",
      "next": "v6_h1_offer_010"
    },
    "v6_h1_offer_010": {
      "id": "v6_h1_offer_010",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "名字都留在主屏上，三行字挨得紧紧的。诺瓦把光标停在中间：“联合审计员盯东点，矿站看外桥，值班组管内圈。材料三处都拿到了，各自的段落也认领了。眼下只确认到这一步。人到了再量，用实测数彼此核对，谁也别替谁签字。”",
      "expression": "serious",
      "next": "v6_h1_offer_011",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_h1_receipts_confirmed",
          "value": true
        }
      ]
    },
    "v6_h1_offer_011": {
      "id": "v6_h1_offer_011",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“舰桥和主航向我负责。”伊芙娜的手掌压在接驳座那一栏上，指节发白，“这回由三处做现场维护，本舰管报测点、护住人，不下新的写入。哪一步需要动接驳座，先回来问我，别自己逞能。”",
      "expression": "serious",
      "next": "v6_h1_offer_012"
    },
    "v6_h1_offer_012": {
      "id": "v6_h1_offer_012",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“测距归我。我喊停，我这条通道就断。已经送出去的读数原样留着，后头怎么走，接手的说了算。”\n她把一只夹着测试线的小盒推到你跟前，手指点了点那盏亮着的白灯，指腹在灯罩边停了半拍。",
      "expression": "serious",
      "next": "v6_h1_offer_013"
    },
    "v6_h1_offer_013": {
      "id": "v6_h1_offer_013",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "player",
      "text": "“总发闸我看住。你那条通道一停，我立刻掐掉后续转发，舰桥拿少了这组读数的方案重排航向。”你的手按在闸柄护盖上，没往下压。",
      "expression": "serious",
      "next": "v6_h1_offer_014",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“那个口令我用过，记录里抹不掉。今天你愿意走到哪一步，你自己定。”你的手搭在总发闸边，指节贴住冷冰冰的护盖，“你通道一停，我就撤后续转发，重排航向。”"
        }
      ]
    },
    "v6_h1_offer_014": {
      "id": "v6_h1_offer_014",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰把测试线压在一枚空白记录片的触点上。白灯顺着边缘绕满一圈，桌上计数自零起跳，数字跳得飞快。伊芙娜挪到能看清你手的位置，诺瓦翻开本子，笔尖悬在纸上方，先记下这次试验的起始时刻。",
      "expression": "neutral",
      "next": "v6_h1_offer_015"
    },
    "v6_h1_offer_015": {
      "id": "v6_h1_offer_015",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“停。”\n她没提高音量，只把这两个字咬得很清。",
      "expression": "serious",
      "next": "v6_h1_offer_stop"
    },
    "v6_h1_offer_stop": {
      "id": "v6_h1_offer_stop",
      "chapter": "ch09",
      "kind": "choice",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "narration",
      "expression": "serious",
      "text": "白灯第二圈将尽，计数器贴着整圈刻度往上爬。你的右手已经按在总发闸上，掌心全是汗。",
      "choices": [
        {
          "id": "h1_stop_now",
          "label": "现在就切掉后续转发，让校验停在这里。",
          "next": "v6_h1_offer_016",
          "reaction": "总发闸被你压到底，咔的一声。没来得及送出的半圈数据扣在本地，白灯定在最后的刻度上。"
        },
        {
          "id": "h1_finish_test",
          "label": "等这一圈走完，再收试验。",
          "next": "v6_h1_offer_refused",
          "reaction": "你慢了半拍。薇拉自己按了那侧的断开钮，白灯熄掉，指节还压在按钮上没有挪。",
          "effects": [
            {
              "type": "trust",
              "who": "vera",
              "amount": -1
            },
            {
              "type": "flag",
              "key": "ev6_h1_stop_denied",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_h1_offer_refused": {
      "id": "v6_h1_offer_refused",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“就到这里。我的通道我自己留着，刚才那段记录也留着。这套共同操作，我先不参加。”\n她把小盒收回去，后退半步，站定，等伊芙娜重新点名。鞋跟并拢时发出很轻的一声。",
      "expression": "angry",
      "next": "v6_h1_offer_refused_2"
    },
    "v6_h1_offer_refused_2": {
      "id": "v6_h1_offer_refused_2",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“照原定方案走。诺瓦，试验结果原样存档，别添注。”伊芙娜把笔帽扣上，“签字仍归各人自己，等会儿核准时再当场报一遍。谁的名字谁认。”",
      "expression": "serious",
      "next": "fx_39f"
    },
    "v6_h1_offer_016": {
      "id": "v6_h1_offer_016",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "doran",
      "text": "“断了，后头没再转出去。”\n铎兰抽出记录片，摆在你们当中。计数钉在同一个数上，后半段空着，白得扎眼。",
      "expression": "serious",
      "next": "v6_h1_offer_017"
    },
    "v6_h1_offer_017": {
      "id": "v6_h1_offer_017",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "这一回真停了。\n她看完记录片，手指才离开断开钮，在裤缝上蹭掉汗：“这一段我签字。下一段如何，到时候再问我。”",
      "expression": "serious",
      "next": "v6_h1_offer_018",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_h1_stop_right_proven",
          "value": true
        }
      ]
    },
    "v6_h1_offer_018": {
      "id": "v6_h1_offer_018",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "“原件得送到共同保管人手里，我们自己也要接受核查。”诺瓦的目光扫过三行接收人，指尖在桌面上依次点过，“测点报错、船被耽误，全写在公开页上。先前攥着没放的那一份，今天交出去，谁也别留底。”",
      "expression": "serious",
      "next": "v6_h1_offer_019"
    },
    "v6_h1_offer_019": {
      "id": "v6_h1_offer_019",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“首班渡鸦号先顶。联合和矿站各出一组人，接班的班次排实。”伊芙娜在第一行落下名字，笔锋压得很重，“军籍、船籍、赔付，事后逐项办。我签第一个，后面谁退，先把名字划在我后头。”",
      "expression": "serious",
      "next": "v6_h1_offer_020"
    },
    "v6_h1_offer_020": {
      "id": "v6_h1_offer_020",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“这趟我愿意飞。回来之后，交班怎么交，我想亲眼看一遍。”\n她把秒表收进掌心，侧身让开桌边一条道，没催你。表壳在她掌心硌出一道白印。",
      "expression": "pensive",
      "next": "v6_h1_offer_commit"
    },
    "v6_h1_offer_commit": {
      "id": "v6_h1_offer_commit",
      "chapter": "ch09",
      "kind": "choice",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "narration",
      "expression": "serious",
      "text": "三处许下的范围、停止试验的结果，全已核对完毕，白纸黑字摊在桌上。走新方案，就要撤掉本舰这一轮神经写入的申请，把原件公开，还得接下首班维护。笔就压在页边。",
      "choices": [
        {
          "id": "h1_adopt_common",
          "label": "走三方现场互校。撤回本轮神经写入，把独占的凭据交出去。",
          "next": "v6_h1_offer_021",
          "reaction": "你在新页末尾签了呼号，把本舰本轮神经写入的申请一笔划掉，笔尖划破了一层纸。诺瓦把这一页同时发往三处接收点。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_committed",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_h1_manual_only",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_request_active",
              "value": false
            }
          ]
        },
        {
          "id": "h1_return_original",
          "label": "保留核验与停止试验的成果，照原定方案出动。",
          "next": "fx_39f",
          "reaction": "新页被你折好夹进记录本。薇拉收起试验记录，走回方才站的位置，鞋跟正好落在第三块地砖上。"
        }
      ]
    },
    "v6_h1_offer_021": {
      "id": "v6_h1_offer_021",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "doran",
      "text": "“外接测距线、牵引挂件，多一样不带。”铎兰把备用箱塞回柜子，柜门关得砰一声，“板和针不领。旧件耗了多少、哪条线路烧过，照旧账留着。这趟的活，外头三处的人干，咱们只带眼睛和扳手。”",
      "expression": "serious",
      "next": "v6_h1_offer_022"
    },
    "v6_h1_offer_022": {
      "id": "v6_h1_offer_022",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“夜枭备好了。飞的时候守什么边界，按刚才签的那一行来。”\n她回身看了你一眼，先一步出了会议室，门帘在她身后轻轻晃了两下。",
      "expression": "serious",
      "next": "fx_39f"
    },
    "v6_h1_001": {
      "id": "v6_h1_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "记录本刚合上，内圈校准艇就转了天线。最前面的补给船收推力，后头两条跟着偏航。三号锚标把新偏差往外送，旧图上的安全间距一格一格缩窄。警报没响，主屏上的间距数字先红了。",
      "expression": "neutral",
      "next": "v6_h1_002"
    },
    "v6_h1_002": {
      "id": "v6_h1_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“提前动了。”诺瓦依次按下三条声道，指节敲得飞快，“东点留原始序号。外桥先别接。内圈，收到什么报什么，别替我总结。”",
      "expression": "serious",
      "next": "v6_h1_003"
    },
    "v6_h1_003": {
      "id": "v6_h1_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "主屏三个小窗依次亮起。东点是一串跳动的距离。外桥举着一块手写时刻的油布夹板，边角被风掀得直抖。内圈先传来几秒断续的呼吸声，然后开始报数。三个地方，各用各的钟。",
      "expression": "neutral",
      "next": "v6_h1_004",
      "sceneIf": [
        {
          "scene": "shot_h1_inner_worksite",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_004": {
      "id": "v6_h1_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vester",
      "text": "“三套钟，三组临时人手。”维斯特盯着慢下来的船列，镜片上映着三条航迹线，“一条船错半个身位，后面全得重排。下一个脉冲到了还没核完，谁来收场。”",
      "expression": "serious",
      "next": "v6_h1_005"
    },
    "v6_h1_005": {
      "id": "v6_h1_005",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“过境船减速两成，间距放到旧图上限。”伊芙娜依次点名，语速像敲钉子，“渡鸦号占外侧，灰鸢护尾。夜枭去东点。量过的再报，没量的闭嘴。”",
      "expression": "serious",
      "next": "v6_h1_006"
    },
    "v6_h1_006": {
      "id": "v6_h1_006",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“东点外壳在转。右臂探测镜头开两组，左手贴标。”薇拉压住操纵杆，机体在断缆旁稳住，“先找固定的边，反复量。量不准就别回话。”",
      "expression": "serious",
      "next": "v6_h1_007"
    },
    "v6_h1_007": {
      "id": "v6_h1_007",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭收起一片侦测翼，侧身从两截断缆间挤过去。左手机械手扣住检修环，右臂三联镜头贴着壳体旧铆线扫过去。同一个点，薇拉量了三次，才把第一组读数送回舰桥。",
      "expression": "neutral",
      "next": "v6_h1_008",
      "sceneIf": [
        {
          "scene": "shot_h1_three_worksites",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_008": {
      "id": "v6_h1_008",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "doran",
      "text": "“环座到铆线，旧图上白纸黑字画过这段。”他把标记甩给拖船，“照线靠，别凭手感。回收索先扣死，人站稳，再摸扳手。”",
      "expression": "serious",
      "next": "v6_h1_009"
    },
    "v6_h1_009": {
      "id": "v6_h1_009",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "两条拖船咬上锚标，先互报索具，再各派一组人往壳上刷现场标记。第一遍核对比舰桥计划多耗二十秒。补给船的船帮已经蹭到航道边线，擦出一串火花。",
      "expression": "neutral",
      "next": "v6_h1_010",
      "sceneIf": [
        {
          "scene": "shot_h1_outer_worksite",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_010": {
      "id": "v6_h1_010",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“船尾偏了，一个姿态喷口哑火。”两次测距报完，她补一句，“它自己回不来。我还在东点，隔三千米。”",
      "expression": "worried",
      "next": "v6_h1_011"
    },
    "v6_h1_011": {
      "id": "v6_h1_011",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢看见了。左肩顶上去，先把相对速度压死。舰桥，它屁股后面那条船，往外挪一格。”",
      "expression": "serious",
      "next": "v6_h1_012"
    },
    "v6_h1_012": {
      "id": "v6_h1_012",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "左肩替换板撞上补给船尾梁。闷响没传进真空，灰鸢却被反推拧了半圈，耳机里锁扣咔一声咬死。另一侧，载着原始读数的观测艇正滑出内圈。接记录片的距离一秒比一秒远。",
      "expression": "neutral",
      "next": "v6_h1_013"
    },
    "v6_h1_013": {
      "id": "v6_h1_013",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“原件到观测艇外舷了，得有人伸手接。”两条路线叠上主屏，“夜枭去，东点重测。灰鸢去，舰桥接护尾，得烧一段应急推力。匣子还在往外飘，每秒都在远离。”",
      "expression": "serious",
      "next": "v6_h1_014"
    },
    "v6_h1_014": {
      "id": "v6_h1_014",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“现在选，选完就动。损失报上来，后面的班我排。”",
      "expression": "serious",
      "next": "v6_h1_rescue_choice"
    },
    "v6_h1_rescue_choice": {
      "id": "v6_h1_rescue_choice",
      "chapter": "ch09",
      "kind": "choice",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "expression": "serious",
      "text": "补给船尾梁压在灰鸢左肩上，金属吱嘎。观测艇拖着原件往外走，灯越来越小。东点、外桥、机库三处的人都在等一句话。",
      "choices": [
        {
          "id": "h1_hold_civilians",
          "label": "灰鸢留下护尾。夜枭从东点抽身接原件，重测和护板损伤，两笔账都记你们头上。",
          "next": "v6_h1_hold_001",
          "reaction": "你把左肩推力限位降一格，替换板继续压着尾梁。夜枭松开检修环，标准机械手收回来，侧身扑向观测艇。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_graykite_scarred",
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
          "id": "h1_raven_take_tail",
          "label": "渡鸦号自己上来顶尾梁。灰鸢腾出手去接原件，烧本舰那截应急推力。",
          "next": "v6_h1_relay_001",
          "reaction": "伊芙娜接过护尾航向。本舰牵引缆咬上补给船尾梁，绞盘嘎吱吃住侧向力。舰桥确认接替，灰鸢才松开肩，拧身扑向观测艇。舰尾三段推进环依次烧亮。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_raven_reserve_used",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_h1_hold_001": {
      "id": "v6_h1_hold_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭贴着观测艇外侧的光带穿过，左手一伸，把封装匣捞住。先扣上本机挂点，再发锁闭确认。等薇拉绕回东点，原先那条铆线早转进阴影里了。",
      "expression": "neutral",
      "next": "v6_h1_hold_002"
    },
    "v6_h1_hold_002": {
      "id": "v6_h1_hold_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我重新找边。东点先套上一轮核准的范围。回收索上的人，全部退到标记外面。”\n她报得慢，一条一条等回声。",
      "expression": "serious",
      "next": "v6_h1_hold_003"
    },
    "v6_h1_hold_003": {
      "id": "v6_h1_hold_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "左肩换了板，扛着全船的分量，又往下陷了一指。你把操纵手柄压死，跟着补给船的翻转一点一点拧姿态。尾梁一脱离航道边线，座舱里啪地亮起一盏护板应力灯。",
      "expression": "neutral",
      "next": "v6_h1_hold_004"
    },
    "v6_h1_hold_004": {
      "id": "v6_h1_hold_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "doran",
      "text": "“这块板得整片换，别抢着卸力，想提前散架？”铎兰盯着姿态数据，“补给船稳了。灰鸢，照我报的角度松肩，退。”",
      "expression": "serious",
      "next": "v6_h1_hold_005"
    },
    "v6_h1_hold_005": {
      "id": "v6_h1_hold_005",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“原件锁在挂点上，东点重测完了。刚才排队等我们的那条船，可以慢慢走了。”",
      "expression": "serious",
      "next": "v6_h1_015"
    },
    "v6_h1_relay_001": {
      "id": "v6_h1_relay_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "渡鸦号绞盘死咬主缆，侧向推进一档一档抬高，把转过头的补给船按回航道外缘。三号环温度表跳到红线边上。铎兰从机库走道冲向泵机段，手里还攥着一盏没顾上收的检修灯。",
      "expression": "neutral",
      "next": "v6_h1_relay_002"
    },
    "v6_h1_relay_002": {
      "id": "v6_h1_relay_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "doran",
      "text": "“应急推力就剩这一段，喂给它了。”铎兰冲进泵机段，“两机回收走普通进近，冷却余量留给主机。舰桥记一笔：回港能蹬的那一脚，刚才蹬没了。”",
      "expression": "serious",
      "next": "v6_h1_relay_003"
    },
    "v6_h1_relay_003": {
      "id": "v6_h1_relay_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "你贴着观测艇外壳伸手，把封装匣接过来。封条还挂在搭扣外，灰鸢左手托稳匣底，右手啪地锁进挂点。对面递交员看见锁闭灯转绿，才把自己的安全索收回去。",
      "expression": "neutral",
      "next": "v6_h1_relay_004"
    },
    "v6_h1_relay_004": {
      "id": "v6_h1_relay_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“东点读数完整，原件也接稳了。灰鸢从我后面过，回舰的线给你画好了。”",
      "expression": "serious",
      "next": "v6_h1_relay_005"
    },
    "v6_h1_relay_005": {
      "id": "v6_h1_relay_005",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“补给船稳住了。三号环回常规档。各舱准备低余量进近，接人。”",
      "expression": "serious",
      "next": "v6_h1_015"
    },
    "v6_h1_015": {
      "id": "v6_h1_015",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“匣子到了，东点也齐。三处报起始序号。”指尖悬在合并键上，“念完先别抢，等另外两处答完。”",
      "expression": "serious",
      "next": "v6_h1_016"
    },
    "v6_h1_016": {
      "id": "v6_h1_016",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "三条声道隔几秒先后报完。矿站那组念错一位，自己咬牙从头再念一遍。联合审计员没打断，等她念完，指尖点在两份记录差的那一行上。灰塔值班组把旧校时摆左边，现场实测摆右边，隔着屏幕对照。",
      "expression": "neutral",
      "next": "v6_h1_017"
    },
    "v6_h1_017": {
      "id": "v6_h1_017",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“找到一处偏差。天线转座在动，误差跟着转。”薇拉把那条铆线圈红，“原读数留着，我重来一轮。”",
      "expression": "serious",
      "next": "v6_h1_018"
    },
    "v6_h1_018": {
      "id": "v6_h1_018",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vester",
      "text": "“队尾又多一条船。”主观察席的接收灯亮起，“接收交给我，下一个脉冲前就能提速。你们还打算让它们等多久？”",
      "expression": "serious",
      "next": "v6_h1_019"
    },
    "v6_h1_019": {
      "id": "v6_h1_019",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“保持慢速。末尾三条过完，再放下一条。”伊芙娜切回值班组，“核自己的原始读数。准备好的，报名字。”",
      "expression": "serious",
      "next": "v6_h1_020"
    },
    "v6_h1_020": {
      "id": "v6_h1_020",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "第一条获准通过的矿砂船贴着外桥慢慢转头。船艏识别灯在三块屏幕上同时跨过同一条边线，三份记录对上了同一段读数。诺瓦圈出这一段，群发给队尾每一条船。",
      "expression": "neutral",
      "next": "v6_h1_021"
    },
    "v6_h1_021": {
      "id": "v6_h1_021",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "doran",
      "text": "“过了一条。外桥能换手，夹具一个都不许挪。”铎兰接上后面的拖船，“热水到了，先接保温袋。手冻成铁疙瘩，扳手都攥不住，还拧什么锚标。”",
      "expression": "serious",
      "next": "v6_h1_022"
    },
    "v6_h1_022": {
      "id": "v6_h1_022",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "内圈声道咔嚓断了。第三条回证只送出半行，后半截全是白噪。主观察席的标记还亮着。维斯特的校准艇已经调头，艇艏直指值班组外侧的舷门。",
      "expression": "neutral",
      "next": "v6_h1_023"
    },
    "v6_h1_023": {
      "id": "v6_h1_023",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“原件在那道舷门后头。”诺瓦把内圈画面放大到像素级，“维斯特要先接走整个值班组，再收回接收席。她们申请转艇，我把出口标出来。”",
      "expression": "angry",
      "next": "v6_h1_024"
    },
    "v6_h1_024": {
      "id": "v6_h1_024",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“舷门边有人，两根安全索挂着。夜枭去接。右镜头盯外侧，左手接回收环。”",
      "expression": "serious",
      "next": "v6_h1_025"
    },
    "v6_h1_025": {
      "id": "v6_h1_025",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "两片侦测翼收拢贴回机背，夜枭贴着艇艏下方的阴影滑过去。舷门里两名观测员套好舱外装具，互拍头盔密封，扣上同一组回收索。先推出一只封装盒，再送出拴着两个人的索具。夜枭左手扣死回收环，薇拉报出承载数，推力一点一点往回收。",
      "expression": "neutral",
      "next": "v6_h1_025a"
    },
    "v6_h1_025a": {
      "id": "v6_h1_025a",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "外线一道炮火斜掠过来，舷门照明当场炸灭。夜枭把载人的回收环拽到机体内侧，侧身拿装甲挡碎片。薇拉连减两次推力，等索上两人重新蜷稳，才顺着你让出的窄路退。",
      "expression": "neutral",
      "next": "v6_h1_026",
      "sceneIf": [
        {
          "scene": "shot_h1_observers_extracted",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_026": {
      "id": "v6_h1_026",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "player",
      "text": "“灰鸢在外头挡着。夜枭退回船背，把人交给舷侧接应组。”",
      "expression": "serious",
      "next": "v6_h1_027",
      "sceneIf": [
        {
          "scene": "shot_h1_observers_extracted",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_027": {
      "id": "v6_h1_027",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "维斯特的艇艏灯横扫过灰鸢左肩，白得刺眼。你把机体压下去，在渡鸦号舷门前让出一条窄路。接应组先扣住观测员，再接过封装盒，最后才勾住夜枭的挂点。",
      "expression": "neutral",
      "next": "v6_h1_028"
    },
    "v6_h1_028": {
      "id": "v6_h1_028",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“人和盒子都上舰了。观测员还醒着，那半行她要自己读完。窄频我转给诺瓦。”",
      "expression": "serious",
      "next": "v6_h1_028a"
    },
    "v6_h1_028a": {
      "id": "v6_h1_028a",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "两名观测员钻进气闸。加压灯转绿，接应组才解开安全索，把人按到固定椅上。一个还死死抱着封装盒，指头在搭扣上来回摩挲。诺瓦蹲到她抬眼就能看见的位置，把备用耳机搁在手边，等她点头，才接通声道。",
      "expression": "neutral",
      "next": "v6_h1_029"
    },
    "v6_h1_029": {
      "id": "v6_h1_029",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“给她开备用只读席，盒子搁手边。”离艇时刻添到页首，“内圈量过的那段照旧留着，换船以后的读数另标一栏。她点头就接通。”",
      "expression": "serious",
      "next": "v6_h1_030"
    },
    "v6_h1_030": {
      "id": "v6_h1_030",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "半行补齐。观测员报出自己离开旧艇的时刻，停了停，又点出原件上一处被改过的笔画。矿站的人用指甲沿着自己的副本一格一格数过去。联合审计员在同一行停住手。",
      "expression": "neutral",
      "next": "v6_h1_031"
    },
    "v6_h1_031": {
      "id": "v6_h1_031",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vester",
      "text": "“她们已经离岗。主观察席没有批转艇。谁允许你们换接收席？”他的声音没有起伏，“签发资格在我这里。拿回船上的东西，直接充作阵列记录，这一条不成立。”",
      "expression": "angry",
      "next": "v6_h1_032"
    },
    "v6_h1_032": {
      "id": "v6_h1_032",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“离艇时刻、带走的原件、换席后的数，三栏分开标。”诺瓦指向撤权栏，“要撤她们的资格，签这儿。三处同时收这一页。”",
      "expression": "serious",
      "next": "v6_h1_033"
    },
    "v6_h1_033": {
      "id": "v6_h1_033",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "维斯特的名字在撤权栏旁闪出来，又缩了回去。内圈另一名值班员插进短频：本艇留着相同底本。几秒后，联合护航艇回报，也看到了同一处改痕。",
      "expression": "neutral",
      "next": "v6_h1_034"
    },
    "v6_h1_034": {
      "id": "v6_h1_034",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "keating",
      "text": "基廷的声音切进联合专线。\n“主观察席，即刻停止对这一段航道的覆盖。当班组记录保全，人员移交检查艇。指令由我签发。安全处要问，请他们直接找我。”",
      "expression": "serious",
      "next": "v6_h1_035"
    },
    "v6_h1_035": {
      "id": "v6_h1_035",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "校准艇的序列灯熄灭两圈，最末一圈还亮着。艇身横向加速，朝外侧稀疏碎片带退去。一只外置记录舱被甩了下来，沿反方向打着旋。里面锁着主观察席的原始指令。",
      "expression": "neutral",
      "next": "v6_h1_036",
      "sceneIf": [
        {
          "scene": "shot_h1_records_or_detention",
          "requires": [
            "ev6_h1_manual_only"
          ],
          "forbids": [
            "ev6_h1_records_intact",
            "ev6_h1_vester_detained"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_036": {
      "id": "v6_h1_036",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“艇在退，记录舱也在往外飘。两只手只能稳稳接住一个方向。还有一组船在过境。灰鸢一走，本舰得多顶一段。”",
      "expression": "serious",
      "next": "v6_h1_037"
    },
    "v6_h1_037": {
      "id": "v6_h1_037",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“追艇，还是接记录舱，二选一。人接回来了，过境船还得护。”",
      "expression": "serious",
      "next": "v6_h1_evidence_choice"
    },
    "v6_h1_evidence_choice": {
      "id": "v6_h1_evidence_choice",
      "chapter": "ch09",
      "kind": "choice",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "expression": "serious",
      "text": "校准艇往外退，记录舱翻向另一侧碎片带。两头都在跑，中间最后一组过境船正慢慢转弯。",
      "choices": [
        {
          "id": "h1_guard_records",
          "label": "接住原始指令舱，留在过境船旁。追责，交给公开记录。",
          "next": "v6_h1_records_001",
          "reaction": "灰鸢调头扑向翻滚的记录舱。夜枭把校准艇的退路报给护航群，自己留在过境船旁。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_records_intact",
              "value": true
            }
          ]
        },
        {
          "id": "h1_detain_vester",
          "label": "截住维斯特的艇，交检查组扣留。外置原件可能散失，这笔账认了。",
          "next": "v6_h1_detain_001",
          "reaction": "灰鸢横切到校准艇外侧。夜枭记下记录舱最后坐标，把眼前这组过境船交回本舰引导。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_vester_detained",
              "value": true
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_h1_records_or_detention",
          "requires": [
            "ev6_h1_manual_only"
          ],
          "forbids": [
            "ev6_h1_records_intact",
            "ev6_h1_vester_detained"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_records_001": {
      "id": "v6_h1_records_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢左手扣住记录舱外沿，右手把它压上胸前回收架。外壳刮过左肩替换板，刺啦几声。等旋转停住，你把封条和序列灯拍给舰桥。",
      "expression": "neutral",
      "next": "v6_h1_records_002",
      "sceneIf": [
        {
          "scene": "shot_h1_records_secured",
          "requires": [
            "ev6_h1_manual_only",
            "ev6_h1_records_intact"
          ],
          "forbids": [
            "ev6_h1_vester_detained"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_records_002": {
      "id": "v6_h1_records_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“先别开匣，我发校验值。”诺瓦圈住接收栏，“三处收齐，交共同保管人开封。当班的人必须在旁边盯着。”",
      "expression": "serious",
      "next": "v6_h1_records_003"
    },
    "v6_h1_records_003": {
      "id": "v6_h1_records_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "维斯特的艇越过外线，退进护航群的阴影里。航向还挂在公开频段上。主观察席的签发权被三处依次标成暂停。记录舱压在灰鸢回收架上，封条没动。",
      "expression": "neutral",
      "next": "v6_h1_records_004"
    },
    "v6_h1_records_004": {
      "id": "v6_h1_records_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“灰鸢抱着它返航就行。外壳那根松线我替你盯着。最后一条过境船已经转过来了。”",
      "expression": "serious",
      "next": "v6_h1_038"
    },
    "v6_h1_detain_001": {
      "id": "v6_h1_detain_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "灰鸢贴住校准艇外侧，机身横过去，挤掉它最后一条转向线。检查艇从另一侧靠上，扣住外舷牵引环。艇艏挣了两次，推进器熄火。序列灯在检查组灯下排成一列。",
      "expression": "neutral",
      "next": "v6_h1_detain_002",
      "sceneIf": [
        {
          "scene": "shot_h1_vester_detained",
          "requires": [
            "ev6_h1_manual_only",
            "ev6_h1_vester_detained"
          ],
          "forbids": [
            "ev6_h1_records_intact"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_detain_002": {
      "id": "v6_h1_detain_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "keating",
      "text": "联合专线里，基廷逐项核对检查组的回报。\n“人员与主观察席均已控制。艇内数据原地封存，开封需两方在场。交接由我签。后续问到这一段，由我答复。”",
      "expression": "serious",
      "next": "v6_h1_detain_003"
    },
    "v6_h1_detain_003": {
      "id": "v6_h1_detain_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "nova",
      "text": "“外置舱撞裂了，拖船收班再捞，看能捡回多少。”诺瓦留住最后一帧画面，“手上三份认证够停掉这次覆盖。以前改过哪些字段，得翻艇里的原件。”",
      "expression": "worried",
      "next": "v6_h1_detain_004"
    },
    "v6_h1_detain_004": {
      "id": "v6_h1_detain_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“灰鸢归队。记录舱最后的位置留了坐标，航道安全再派人去。先接下一条船。”",
      "expression": "serious",
      "next": "v6_h1_038"
    },
    "v6_h1_038": {
      "id": "v6_h1_038",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "最后一条补给船进段，外桥夹具松了半扣。锚标外壳慢慢回转，刚量齐的边线又滑进阴影。三处校验灯同时由白转黄。等着放行的小艇紧贴边界停住，不动了。",
      "expression": "neutral",
      "next": "v6_h1_039"
    },
    "v6_h1_039": {
      "id": "v6_h1_039",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "doran",
      "text": "“受力变了向，夹具松了。”铎兰调出先前标线，“人先沿安全索退到另一侧，再重新扣。看见哪儿报哪儿，摸着什么也报，别猜。”",
      "expression": "serious",
      "next": "v6_h1_040"
    },
    "v6_h1_040": {
      "id": "v6_h1_040",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "外桥回报断断续续。一个工人退到安全索后头，另一个还蹲在夹具旁。他报了松扣位置，又说右手冻得使不上劲，要求换人。",
      "expression": "neutral",
      "next": "v6_h1_041"
    },
    "v6_h1_041": {
      "id": "v6_h1_041",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“换人。末班船继续等，黄灯范围留足。”伊芙娜切到接班组，“准备好再交。没人催他硬拧。”",
      "expression": "serious",
      "next": "v6_h1_042"
    },
    "v6_h1_042": {
      "id": "v6_h1_042",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我补外侧测点，给接班的人留一张近图。”薇拉调镜头，“左手承载，右镜头盯标线。灰鸢，后头那根漂缆，帮我挪开。”",
      "expression": "serious",
      "next": "v6_h1_043"
    },
    "v6_h1_043": {
      "id": "v6_h1_043",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "你把灰鸢牵引挂钩扣死在漂缆上，一点一点往外侧带。夜枭贴上锚标，左手按住检修环，三合一探测臂沿着标线慢慢扫。薇拉第一组数字报到一半，声音没了。",
      "expression": "neutral",
      "next": "v6_h1_044"
    },
    "v6_h1_044": {
      "id": "v6_h1_044",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“停。外壳在我手里滑了。松手，我重选抓点。”",
      "expression": "worried",
      "next": "v6_h1_045"
    },
    "v6_h1_045": {
      "id": "v6_h1_045",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "她的数据流钉死在屏幕中央。末班船的等待计时一秒一秒往下走。旧图上那块黄色区域压得够近了。舰桥回传的小窗里，伊芙娜盯着灰鸢的通话灯，手悬在总发闸旁。",
      "expression": "neutral",
      "next": "v6_h1_real_stop_choice"
    },
    "v6_h1_real_stop_choice": {
      "id": "v6_h1_real_stop_choice",
      "chapter": "ch09",
      "kind": "choice",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "expression": "serious",
      "text": "这一停，末班船就得在危险边界上多等一轮。薇拉的测距已经停了。",
      "choices": [
        {
          "id": "h1_honor_live_stop",
          "label": "同步停掉后续转发，让船队等她重新抓稳。灰鸢继续拖开漂缆。",
          "next": "v6_h1_live_stop_001",
          "reaction": "你朝舰桥打停发手势。灰鸢咬着牵引角度不松，三处黄灯留在原范围里。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_live_stop_honored",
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
          "id": "h1_cover_with_old_reading",
          "label": "弃用她的新数据，改拿已核准的旧范围领船。慢一截，绕行多出来的账你们担。",
          "next": "v6_h1_old_line_001",
          "reaction": "你把薇拉停下的位置原样钉在屏上，让舰桥改按此前核准的外侧边界。船队开始慢慢绕弯。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_h1_live_stop_honored",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_h1_last_convoy_detoured",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_h1_live_stop_001": {
      "id": "v6_h1_live_stop_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭松开左手，退到安全索外。薇拉重看一遍铆线，挑中一枚更低的检修环。先试承载，等机体彻底稳住，才申请下一轮测距。",
      "expression": "neutral",
      "next": "v6_h1_live_stop_002"
    },
    "v6_h1_live_stop_002": {
      "id": "v6_h1_live_stop_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“抓稳了。我重新开始。上一段的数只算到刚才的停止点。这一轮，先量外侧。”",
      "expression": "serious",
      "next": "v6_h1_live_stop_003",
      "sceneIf": [
        {
          "scene": "shot_h1_live_stop",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_h1_live_stop_003": {
      "id": "v6_h1_live_stop_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "三处各自记下停止与重启时刻。夜枭量完，刚接班的人把夹具重新扣紧。黄灯一盏一盏变回白色。末班船从等待处继续往前，灰鸢松开牵引索。",
      "expression": "neutral",
      "next": "v6_h1_live_stop_004"
    },
    "v6_h1_live_stop_004": {
      "id": "v6_h1_live_stop_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "player",
      "text": "“末班船通过。灰鸢松索。夜枭走回收线，我在后头压阵。”",
      "expression": "serious",
      "next": "v6_h1_046"
    },
    "v6_h1_old_line_001": {
      "id": "v6_h1_old_line_001",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "三处按旧范围给末班船画了条更大的弧。船长回报要晚一班进港。沿线接应拖船重新排队，把多绕出来的路一段一段接下去。",
      "expression": "neutral",
      "next": "v6_h1_old_line_002"
    },
    "v6_h1_old_line_002": {
      "id": "v6_h1_old_line_002",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "vera",
      "text": "“我退出来了。外桥近图还在，留给接班的人用。等他们重新扣紧，我们再量一次，给下一趟船用。”",
      "expression": "serious",
      "next": "v6_h1_old_line_003"
    },
    "v6_h1_old_line_003": {
      "id": "v6_h1_old_line_003",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "narration",
      "text": "夜枭和灰鸢守到夹具复位。末班船在远处报来通过时刻，迟到的一班照原样记下。港务处回了新的靠泊安排，接应组还守在那儿。",
      "expression": "neutral",
      "next": "v6_h1_old_line_004"
    },
    "v6_h1_old_line_004": {
      "id": "v6_h1_old_line_004",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "battle",
      "tone": "combat",
      "speaker": "ivna",
      "text": "“收到。绕行和等待，各由经手人签认。两机回收。下一班接着用已经量清的那一段。”",
      "expression": "serious",
      "next": "v6_h1_046"
    },
    "v6_h1_046": {
      "id": "v6_h1_046",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "hangar",
      "tone": "duty",
      "speaker": "narration",
      "text": "两台机体落回挂架，液压锁哐当咬住。机库加压灯转绿，铎兰先屈指敲了敲灰鸢左肩，又顺着夜枭的检修环摸了一圈。两张单子圈出不同的位置，油笔还咬在耳朵上，分别甩到各自梯架边。",
      "expression": "neutral",
      "next": "v6_h1_047"
    },
    "v6_h1_047": {
      "id": "v6_h1_047",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "hangar",
      "tone": "duty",
      "speaker": "doran",
      "text": "“灰鸢查挂钩，夜枭量左手限位。工具一摆齐，换班就开工。”他仰头打量左肩，朝另一边招手，“你从那边下来，别踩这块板，它今天已经够委屈了。”",
      "expression": "serious",
      "next": "v6_h1_048",
      "variants": [
        {
          "requires": [
            "ev6_h1_graykite_scarred"
          ],
          "text": "“左肩板整片换，别想贴块胶布糊弄过去。你从另一边下，扣件我来松。”铎兰圈出两处，“夜枭左手限位也重测。今晚维修班就啃这两块硬骨头，啃不完不下班。”"
        },
        {
          "requires": [
            "ev6_h1_raven_reserve_used"
          ],
          "text": "“两机先留架，都复检，谁也别想提前溜。”铎兰翻到泵机页，“护尾那段应急推力烧干了，回港只能常规进近。泵机段多守一班，工时记在护尾那张单上，赖不掉。”"
        }
      ]
    },
    "v6_h1_048": {
      "id": "v6_h1_048",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "hangar",
      "tone": "duty",
      "speaker": "vera",
      "text": "薇拉顺着夜枭的挂梯下来，最后两级停住，才让靴底落地。她盯着自己左手看了两秒，攥紧，松开，掌心朝你摊开。\n“灯线给我。我走里面那条。”",
      "expression": "pensive",
      "next": "v6_h1_048a"
    },
    "v6_h1_048a": {
      "id": "v6_h1_048a",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "hangar",
      "tone": "duty",
      "speaker": "player",
      "text": "你拎起落在最后一级的装备袋，挪过黄线。薇拉先摸了摸袋口，确认回收环挂扣还在，才慢慢接过背带。加压车从旁边轰隆碾过，两人等它走远，再侧身让出通道。",
      "expression": "neutral",
      "next": "v6_h1_049"
    },
    "v6_h1_049": {
      "id": "v6_h1_049",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "hangar",
      "tone": "duty",
      "speaker": "player",
      "text": "灯线递过去，你顺手把长索一圈圈收拢。机库那头有人拽开补给车，几只水杯沿车沿排开，热气刚冒头就被循环风扯散。",
      "expression": "neutral",
      "next": "v6_h1_050"
    },
    "v6_h1_050": {
      "id": "v6_h1_050",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "“三处第一轮对上了。”误读、重测、停止的位置被她一个一个摊开，“原始数一条没丢。维斯特的覆盖也挂在这条时间轴上，先发哪一项、谁接的手，顺着线头拽，都能拽回原处。”",
      "expression": "serious",
      "next": "v6_h1_051",
      "onEnter": [
        {
          "type": "flag",
          "key": "fx_records_public",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_h1_records_published",
          "value": true
        }
      ]
    },
    "v6_h1_051": {
      "id": "v6_h1_051",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“这批船过去了，下一趟照样得有人守。”班表拍在台面，“轮值、补给、退出以后怎么接，今天填齐。哪一班缺人，别拿纸糊，空着报上来。”",
      "expression": "serious",
      "next": "v6_h1_052"
    },
    "v6_h1_052": {
      "id": "v6_h1_052",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "narration",
      "text": "联合值班组愿留到下一个潮次，矿站答应再出条带生活舱的拖船，灰塔观测员要留自己的原始副本。三张班表陆续送到桌上，接得上的段落画了短线，没人接的格子就那么空着，白得扎眼。",
      "expression": "neutral",
      "next": "v6_h1_053"
    },
    "v6_h1_053": {
      "id": "v6_h1_053",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "doran",
      "text": "“首班我带俩熟环座的，夹具、回收索，先过一遍。”铎兰的手指戳在周四那格，“这天得有人接我的班。周五回港吃饭，那顿我欠得够久了，再欠下去债主都要收利息。”",
      "expression": "warm",
      "next": "v6_h1_054"
    },
    "v6_h1_054": {
      "id": "v6_h1_054",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "nova",
      "text": "“原件我带着跑三处，照约定交接，各处留副本。”诺瓦抽出单列的个人资料页，“新公开的先问本人。谁往后不再供数，把停止时间记下来，后面的校验另想办法。已经发出去的那段，照实留着。”",
      "expression": "serious",
      "next": "v6_h1_055"
    },
    "v6_h1_055": {
      "id": "v6_h1_055",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "vera",
      "text": "“夜枭能排测距班。每班开始前问我，收班把本机记录交我。”薇拉拿走标图，“外侧那三个点，我教下一班。哪些角度量不准，当面说清楚，别让人拿歪数据硬飞。”",
      "expression": "serious",
      "next": "v6_h1_056"
    },
    "v6_h1_056": {
      "id": "v6_h1_056",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "keating",
      "text": "“联合收下本轮公开记录，值班组参加复核。”基廷在专线那头顿了顿，“渡鸦号的临时编制需要重核。我的异议与签字一并带回。原件从今天起，移交共同保管人。”",
      "expression": "serious",
      "next": "v6_h1_057"
    },
    "v6_h1_057": {
      "id": "v6_h1_057",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "narration",
      "text": "你把一直留在本舰的几只封装匣推到桌面正中。三处的保管人挨个念封条，各留一份接收记录。纸页往外传，铎兰伸手压住最下面那一角，一直等到最后一个名字签完才松指头。松完手，他往裤子上蹭了蹭汗。",
      "expression": "neutral",
      "next": "v6_h1_058"
    },
    "v6_h1_058": {
      "id": "v6_h1_058",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "player",
      "text": "“原件按今天议定的交。班先排一个潮次，做完把记录带回来改。”减速和停航两份预案放到班表旁，“谁退出，照这张接。别让最后剩下那个人把空缺全顶了。”",
      "expression": "serious",
      "next": "v6_h1_059"
    },
    "v6_h1_059": {
      "id": "v6_h1_059",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "commandroom",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“这条我签。”伊芙娜圈出下一班的物资，“灯、索具、饭，第一批送出去。外面的人等着交班，饿着肚子换不了岗。”",
      "expression": "warm",
      "next": "v6_h1_060"
    },
    "v6_h1_060": {
      "id": "v6_h1_060",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "tone": "duty",
      "speaker": "narration",
      "text": "把维护交给下一班之前，你们回到接驳座旁。医疗包已经收走，备用控制板和针组还锁在封箱里。铎兰核对完先前选定的处置，把工作灯拧向写入口。",
      "expression": "neutral",
      "next": "v6_h1_061"
    },
    "v6_h1_061": {
      "id": "v6_h1_061",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "tone": "duty",
      "speaker": "doran",
      "text": "“今天没往神经桥发任何新写入。以前做过哪次作业、原授权件交到哪儿，照原记录留着，一个字不改。”铎兰把工作灯转过来，“现在只动眼前这个入口，按签过的封座或拆除办。”",
      "expression": "serious",
      "next": "v6_h1_062",
      "variants": [
        {
          "requires": [
            "ev6_w8_bypass_burned"
          ],
          "text": "“上一趟那枚一次性旁路烧成一截焦炭，旧件照原样入档。”铎兰核对备用箱封条，“这箱板和针一根没动。今天靠三处现场把船带过去，现在来收写入口。”"
        }
      ]
    },
    "v6_h1_062": {
      "id": "v6_h1_062",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "tone": "duty",
      "speaker": "narration",
      "text": "铎兰切掉写入口供电，把封座沿对角线压紧。伊芙娜守着工作灯，诺瓦把只读校验结果抄到封条背面。最后一颗螺丝拧到位，接收席上还亮着已经发出的记录。",
      "expression": "neutral",
      "next": "v6_h1_063",
      "variants": [
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "text": "铎兰照先前签过的位置一根根剪断写入针，剪下的金属件分装进三个袋子。伊芙娜逐袋点数，诺瓦把只读显示接回来。新控制板和针组还待在封箱里。"
        }
      ],
      "onEnterIf": [
        {
          "requires": [
            "fx_bridge_dismantle"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_dismantled",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": false
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        },
        {
          "forbids": [
            "fx_bridge_dismantle"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_bridge_sealed_close",
          "requires": [
            "ev6_h1_manual_only",
            "ev6_terminal_sealed",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_dismantled",
            "fx_bridge_dismantle",
            "ev6_w9_started"
          ]
        },
        {
          "scene": "shot_bridge_dismantled_close",
          "requires": [
            "ev6_h1_manual_only",
            "fx_bridge_dismantle",
            "ev6_terminal_dismantled",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_sealed",
            "ev6_w9_started"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "v6_h1_063": {
      "id": "v6_h1_063",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "tone": "duty",
      "speaker": "ivna",
      "text": "“实物核完，照片发三处。”伊芙娜签下最后一栏，“只读留着。下一班先看封条，拆下来的照着袋子点数。”",
      "expression": "serious",
      "next": "v6_h1_064"
    },
    "v6_h1_064": {
      "id": "v6_h1_064",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "tone": "duty",
      "speaker": "vera",
      "text": "她站在接驳座旁，看束带一条一条收回卡槽，把自己的秒表搁在座椅扶手上。\n“这轮结束了。我想留一个自己的时刻。”",
      "expression": "pensive",
      "next": "v6_h1_065"
    },
    "v6_h1_065": {
      "id": "v6_h1_065",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "班后，舱门被敲了三下，不轻不重。薇拉怀里夹着那只借走的水杯，进门先把杯子放桌上，又从口袋里摸出一张折得起毛的纸。走廊有推车滚过，轮子在门口顿了顿，才慢慢远去。",
      "expression": "neutral",
      "next": "v6_h1_066"
    },
    "v6_h1_066": {
      "id": "v6_h1_066",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“那几个字的事，我想说完。这回轮到我拿主意。我想好了。”\n她把纸在桌面摊平，两个角压了压，“你坐。”",
      "expression": "serious",
      "next": "v6_h1_067"
    },
    "v6_h1_067": {
      "id": "v6_h1_067",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“应急约定我留着，副本给你。用之前先问。”纸角被摆正，“能回答的时候，让我自己答。身体里的旧反应还在，后面的检查，我找阿肆一起做。”",
      "expression": "warm",
      "next": "v6_h1_068",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“这份口令副本，我销毁。”薇拉用指甲把折痕压平，“你用过它，我记得。往后还愿意一起飞，但这一部分，先收回来。”\n她停了停：“身体里的旧反应还在。后面的检查，我找阿肆一起做。”"
        }
      ]
    },
    "v6_h1_068": {
      "id": "v6_h1_068",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "她把副本重新折好，推到你伸手就够得着的地方，原件收回内袋。扣上暗扣，等你看见那个动作，她才把桌上这一份收走。",
      "expression": "neutral",
      "next": "v6_h1_069",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "她顺着折痕把副本撕开，丢进桌边废纸盒。你把盒子推到她手边，看她自己合上盖子。检查的时间你们定下了，身体里的旧反应还得接着处理。"
        }
      ],
      "onEnterIf": [
        {
          "requires": [
            "vera_word_used"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "fx_word_erased",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_word_handed",
              "value": false
            },
            {
              "type": "flag",
              "key": "fx_word_settled",
              "value": true
            }
          ]
        },
        {
          "forbids": [
            "vera_word_used"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "fx_word_handed",
              "value": true
            },
            {
              "type": "flag",
              "key": "fx_word_erased",
              "value": false
            },
            {
              "type": "flag",
              "key": "fx_word_settled",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_h1_069": {
      "id": "v6_h1_069",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "player",
      "text": "“好。”\n你朝桌上一指：“要不要添点热水？铎兰刚把保温壶搁在外面，壶胆还没凉。”",
      "expression": "warm",
      "next": "v6_h1_070"
    },
    "v6_h1_070": {
      "id": "v6_h1_070",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“要半杯。多了端出去会洒。”\n杯子往你这边推了推。她视线落在床边理好的装备袋上：“下一班之前，你会先去吃点东西吧？”",
      "expression": "warm",
      "next": "v6_h1_071"
    },
    "v6_h1_071": {
      "id": "v6_h1_071",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "quarters",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "你们端着杯子穿过走廊。到餐厅门口，薇拉先探头往里扫了一圈，朝一张空着两个位置的桌子指了指。杯子搁到一边，她用指尖压住被通风口掀起的餐巾角。",
      "expression": "neutral",
      "next": "v6_h1_072"
    },
    "v6_h1_072": {
      "id": "v6_h1_072",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "messhall",
      "tone": "off_duty",
      "speaker": "doran",
      "text": "“端走吃，还是坐这儿？”盘子往你们那边一推，勺背在空着的那格敲了两下，“机修班散摊了。眼下我就管这一勺，趁热，凉了别怪锅。”",
      "expression": "happy",
      "next": "v6_h1_073"
    },
    "v6_h1_073": {
      "id": "v6_h1_073",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "messhall",
      "tone": "off_duty",
      "speaker": "nova",
      "text": "诺瓦坐在靠窗那侧，袖口挽得一高一低。她舀了口汤，咂完嘴，把盐罐推回来。\n“这回够了。昨天手一抖加多了，灌完整杯水才把舌头救回来。”",
      "expression": "warm",
      "next": "v6_h1_074"
    },
    "v6_h1_074": {
      "id": "v6_h1_074",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "messhall",
      "tone": "off_duty",
      "speaker": "ivna",
      "text": "伊芙娜来得晚，手套先搭在椅背上，问旁边能不能挪出半个位置。铎兰给她舀了一勺热的，她低头尝了，咽下去，下巴朝桌上那盘一抬，让他也留在这儿。",
      "expression": "warm",
      "next": "v6_h1_075"
    },
    "v6_h1_075": {
      "id": "v6_h1_075",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "messhall",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "薇拉把盘子里的两样各尝一口，认真挑出更喜欢的那边，把不爱吃的那半拨到盘角。她吃得比你慢，杯子只下去一小半。你起身添水，她顺手按住一把快滑到桌沿的勺子。",
      "expression": "happy",
      "next": "v6_h1_076"
    },
    "v6_h1_076": {
      "id": "v6_h1_076",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "messhall",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "饭后有人还想瘫着，有人拎着杯子回舱。铎兰把盐罐塞回架子上，诺瓦抱着从餐厅借来的旧杂志晃走了，伊芙娜去取晾在通道尽头的外套。你和薇拉沿着观察廊慢慢往前逛。",
      "expression": "neutral",
      "next": "v6_h1_077"
    },
    "v6_h1_077": {
      "id": "v6_h1_077",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "ship_rail",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "舷窗外，第一班来接替渡鸦号的小艇已经贴到锚标。那组人先挂安全索，报上名字，然后在旧标记旁边量出新的三点。两份读数传上主屏，差的那一小格留着，等下一回复核。",
      "expression": "neutral",
      "next": "v6_h1_078"
    },
    "v6_h1_078": {
      "id": "v6_h1_078",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "ship_rail",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“这次我想从零开始，单独记一班。”\n她从领口下取出机械秒表，摊在掌心。表链在指间绕了一圈，末端轻轻磕在舷窗框上。",
      "expression": "pensive",
      "next": "v6_h1_079"
    },
    "v6_h1_079": {
      "id": "v6_h1_079",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "ship_rail",
      "tone": "off_duty",
      "speaker": "player",
      "text": "你看了眼那只停在零点的表：“现在想让它走了？”",
      "expression": "warm",
      "next": "v6_h1_080"
    },
    "v6_h1_080": {
      "id": "v6_h1_080",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "ship_rail",
      "tone": "off_duty",
      "speaker": "vera",
      "text": "“想。今天这一次由我开始。”\n表冠按下，咔的一声，她听见第一下走针才笑：“下班以后还得停。不然明天又分不清我到底忙了多久。”",
      "expression": "happy",
      "next": "v6_h1_081",
      "sceneIf": [
        {
          "scene": "shot_h1_stopwatch_moves",
          "requires": [
            "ev6_h1_manual_only"
          ]
        }
      ],
      "presentationScene": "ship_rail"
    },
    "v6_h1_081": {
      "id": "v6_h1_081",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "ship_rail",
      "tone": "off_duty",
      "speaker": "narration",
      "text": "秒针开始一格一格往前走。你们在窗边又多站了会儿，看下一班的人把第一枚夹具扣稳。值班频道报出新的交接时间，薇拉把表收回衣领下，和你并肩往住舱走。",
      "expression": "neutral",
      "next": "ending_common_clock_hidden"
    },
    "ending_common_clock_hidden": {
      "id": "ending_common_clock_hidden",
      "chapter": "ch09",
      "kind": "ending",
      "scene": "orbit",
      "tone": "off_duty",
      "speaker": "narration",
      "expression": "neutral",
      "text": "零点共用。三处各留一份原始读数，接班的人报上名字，把眼前这段重新核准。渡鸦号交出独占的原件，留在航道上做公开轮值。薇拉衣领下的秒表在走，首班从她按下表冠的那一下算起。",
      "closure": {
        "mechanism": "东点、外桥、内圈各留原始读数，逐段互校、公开交接；当班人可以叫停自己的操作。渡鸦号这一趟改用现场维护。{bridge_status}",
        "ship": "渡鸦号交出独占的原件与筹码，承担首班维护，以后照共同班表轮值。航行和补给按商定的办法走，后续班次由各方接替。",
        "companions": [
          "伊芙娜：守舰桥、带首班护航，亲自签认军籍和责任调查；以后的操作范围重新核准。",
          "铎兰：带维护班交接夹具和索具，班表上也写好了自己的回港假日。",
          "诺瓦：把原件交给共同保管人，供各方复核；报告保留自己的署名，个人资料另外征询本人。",
          "薇拉：参加测距，教接班人认读数，按自己签下的约定处理检查与口令。她按动了那只一直停在零位的秒表。"
        ],
        "protagonist": "你和其他当班人一起接受公开核对。船上少了独占的筹码，多了能接班的人。以后的航次里，你与薇拉继续商量工作，也慢慢安排工作以外的日子。"
      },
      "outcomeId": "ending_common_clock_hidden",
      "onEnter": [
        {
          "type": "flag",
          "key": "ending_common_clock_hidden_reached",
          "value": true
        }
      ]
    },
    "fx_v6_w9_prepare": {
      "id": "fx_v6_w9_prepare",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "speaker": "narration",
      "expression": "neutral",
      "tone": "duty",
      "text": "铎兰从封箱里拎出二号泵唯一一块备用控制板，拆下原端子，拿备用针组改接新座。他逐条核对原授权件去向，把舰内旧操作座退使能；现存旧件照实封装，已经移交港库的原芯片仍凭回执留档。焊点凉透，诺瓦念完测试结果，铎兰才报新座就绪。",
      "next": "fx_55",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "备用材料封箱不动，本轮按现场互校走，神经桥的写入申请已经撤回。"
        },
        {
          "requires": [
            "ev6_w9_complete"
          ],
          "text": "唯一这套新座的活儿已经干完，封条和旧件盒都在原位。本航次没有第三套材料，现场照原记录复核。"
        },
        {
          "requires": [
            "ev6_w9_started"
          ],
          "text": "唯一这套新座已经开工，材料去向和旧座退使能都有记录。现场继续核对这同一次操作。"
        },
        {
          "requires": [
            "ev6_w9_rechecked"
          ],
          "text": "铎兰指了指装好的那套新座，顺着原接线复测。唯一备用板的去向、旧座隔离都在记录里，现场只确认这套设备的状态。"
        }
      ],
      "onEnterIf": [
        {
          "requires": [
            "ev6_w9_material_paid"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w9_rechecked",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_material_paid",
            "ev6_w9_started",
            "ev6_w9_complete"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w9_material_paid",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_old_writer_retired",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_ready",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": false
            },
            {
              "type": "flag",
              "key": "ev6_w9_needs_legacy_prepare",
              "value": false
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c9_w9_new_seat",
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_material_paid",
            "ev6_old_writer_retired",
            "ev6_w9_ready"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_started",
            "ev6_w9_complete",
            "ev6_w9_rechecked"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_v6_w9_legacy_prepare": {
      "id": "fx_v6_w9_legacy_prepare",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "speaker": "narration",
      "expression": "neutral",
      "tone": "duty",
      "text": "铎兰从封箱里取出二号泵唯一一块备用控制板，拆原端子，以备用针组改接新座。他逐笔核对原授权件去向，把舰内旧操作座退使能。现存旧件照实封装，已移交港库的原芯片凭回执留档。焊点凉透，诺瓦念完测试结果，铎兰才报新座就绪。",
      "next": "fx_57",
      "variants": [
        {
          "requires": [
            "ev6_h1_manual_only"
          ],
          "text": "备用材料封箱不动，本轮按现场互校走，神经桥的写入申请已经撤回。"
        },
        {
          "requires": [
            "ev6_w9_complete"
          ],
          "text": "唯一这套新座的活儿已经干完，封条和旧件盒都在原位。本航次没有第三套材料，现场照原记录复核。"
        },
        {
          "requires": [
            "ev6_w9_started"
          ],
          "text": "唯一这套新座已经开工，材料去向和旧座退使能都有记录。现场继续核对这同一次操作。"
        },
        {
          "requires": [
            "ev6_w9_rechecked"
          ],
          "text": "铎兰指了指装好的那套新座，顺着原接线复测。唯一备用板的去向、旧座隔离都在记录里，现场只确认这套设备的状态。"
        }
      ],
      "onEnterIf": [
        {
          "requires": [
            "ev6_w9_material_paid"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w9_rechecked",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "fx_bridge_onewrite"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_material_paid",
            "ev6_w9_started",
            "ev6_w9_complete"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_w9_material_paid",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_old_writer_retired",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_w9_ready",
              "value": true
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": false
            },
            {
              "type": "flag",
              "key": "ev6_w9_needs_legacy_prepare",
              "value": false
            }
          ]
        }
      ],
      "sceneIf": [
        {
          "scene": "shot_c9_w9_new_seat",
          "requires": [
            "fx_bridge_onewrite",
            "ev6_w9_material_paid",
            "ev6_old_writer_retired",
            "ev6_w9_ready"
          ],
          "forbids": [
            "ev6_h1_manual_only",
            "ev6_w9_started",
            "ev6_w9_complete",
            "ev6_w9_rechecked"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "fx_v6_together_remove": {
      "id": "fx_v6_together_remove",
      "chapter": "ch09",
      "kind": "dialogue",
      "scene": "reactor",
      "speaker": "narration",
      "expression": "neutral",
      "tone": "duty",
      "text": "独立航行这句话，落到了实物上。铎兰打开断电后的写入路径，咔、咔，把执行针一排排剪下；旧座的使能接点也逐个隔开。伊芙娜对着零件袋清点，诺瓦守只读和公开记录。收完摊子，带实物清单回舰桥。",
      "variants": [
        {
          "requires": [
            "ev6_together_already_settled"
          ],
          "text": "你们照刚才选定的处置复核实物，封签和保管人的名字还在原处，没让人动过。{bridge_status} 确认完毕，伊芙娜带着同一份清单回舰桥。"
        },
        {
          "requires": [
            "ev6_together_already_dismantled"
          ],
          "text": "先前剪下的针组还躺在三个零件袋里。铎兰和伊芙娜逐件复核，诺瓦确认只读记录完整，公开过的副本照旧留着。你们带着同一份拆除清单回舰桥。"
        }
      ],
      "onEnterIf": [
        {
          "requires": [
            "v6_o4_disposition_done"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_together_already_settled",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "ev6_terminal_dismantled"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_together_already_dismantled",
              "value": true
            }
          ]
        },
        {
          "forbids": [
            "ev6_terminal_dismantled",
            "v6_o4_disposition_done"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_dismantled",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": false
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_old_writer_retired",
              "value": true
            }
          ]
        }
      ],
      "next": "fx_t_01",
      "sceneIf": [
        {
          "scene": "shot_bridge_dismantled_close",
          "requires": [
            "ev6_terminal_dismantled",
            "bridge_write_disabled"
          ],
          "forbids": [
            "ev6_terminal_sealed"
          ]
        }
      ],
      "presentationScene": "reactor"
    },
    "v6_concord_001": {
      "id": "v6_concord_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "联合把临时航位拨给了渡鸦号，正式编组还得等接收舰贴上来。主屏上的船名一行行往前挪，队尾空出一格。落后货船还卡在舷窗里：船尾只剩一台推进器亮着，船头正慢慢歪向另一边。",
      "next": "v6_concord_002"
    },
    "v6_concord_002": {
      "id": "v6_concord_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“货船被踢出本批了，嫌它速度不够。下一批得等六个小时。”\n“队尾我放大了。照这个偏法，它连眼前这段航位都守不住。留它在原地等，只会更糟。”",
      "next": "v6_concord_003"
    },
    "v6_concord_003": {
      "id": "v6_concord_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“十三个人，全在当班表上。最后一个数据包报泵房温度，已经压到红线以下。”\n“呼救栏还勾着‘可以自行处置’。十三个人在漏气的船里，表格替他们选了自力更生。到现在都没人改那一格。”",
      "next": "v6_concord_004"
    },
    "v6_concord_004": {
      "id": "v6_concord_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "放大的影像里，货船尾通道钻出一个人。手电举过头顶，朝这边闪了两下，灭了。\n光没了，那只胳膊还举着，又往上送了送，冲着舰桥这片黑。",
      "next": "v6_concord_005"
    },
    "v6_concord_005": {
      "id": "v6_concord_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“尾部检修口有人。灯我看见了。”\n“船首喷口每亮一次，船头就往同一边偏。还剩一组能动的，推力不均。”\n“我贴近测壳体。撑得住就带船走，先等我量完。”",
      "next": "v6_concord_006"
    },
    "v6_concord_006": {
      "id": "v6_concord_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“三〇七的泵件锁在船头封闭货位，扣得死。后面塞的全是两座站撤下来的废矿料，船尾压得直往下坠。”\n“后排柜子一放，船立马轻一截。可整条拖走烧的是咱们的油。先看余量，别逞能，把两条船一起搭进去。”",
      "next": "v6_concord_007"
    },
    "v6_concord_007": {
      "id": "v6_concord_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先让尾部的人撤。伊芙娜，把渡鸦号的临时航位挪到队尾。”\n“我去接那盏灯。灰鸢已经热机。”",
      "next": "v6_concord_008"
    },
    "v6_concord_008": {
      "id": "v6_concord_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“接收舰还在催渡鸦号归位。改位的八分钟，我去争。管制席已经接进频道。”\n“八分钟里查什么、人怎么带，一条条报给他们听。报完就动。后面的程序，我来接。”",
      "next": "v6_concord_009"
    },
    "v6_concord_009": {
      "id": "v6_concord_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先查能不能拖，再查人员怎么转。两机带牵引索出动，炮位对外警戒。”\n“八分钟到，由我报进展。灰鸢、夜枭，按这两项办。”",
      "next": "v6_concord_010"
    },
    "v6_concord_010": {
      "id": "v6_concord_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "两卷牵引索摆在灰鸢脚边，索头各缠一段亮布，回收时隔着黑也能认出来。\n铎兰把其中一卷塞进你手里，隔着飞行手套狠狠攥了一把，才转身去查夜枭的左掌。",
      "next": "v6_concord_011"
    },
    "v6_concord_011": {
      "id": "v6_concord_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“右边三块镜头都收在护罩里，贴近货架再开。左手只扶，吃力就松，别拿手掌当拖钩使。”\n“灰鸢的索绕货船龙骨，外头那层蒙皮挂不住整条船。”",
      "next": "v6_concord_012"
    },
    "v6_concord_012": {
      "id": "v6_concord_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“左掌只管把索送过去。吃上力，我就退到外侧报姿态。”\n“你松一次，我跟着松一次，免得把它扯成两截。”",
      "next": "v6_concord_013"
    },
    "v6_concord_013": {
      "id": "v6_concord_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "两台机滑出机库。护航队已经拐弯，渡鸦号吊在弧线末尾，阶梯舰首咬住掉队货船。\n三道尾喷收细，舰身往前挪一截，后头的空档就敞大一圈。",
      "next": "v6_concord_014"
    },
    "v6_concord_014": {
      "id": "v6_concord_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“尾部的人撤进去了。外门卡死，门框里有断线。”\n“灰鸢先走左下。门口那个还在找我们，我把灯压到他脚边，你从下面过。”",
      "next": "v6_concord_015"
    },
    "v6_concord_015": {
      "id": "v6_concord_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭的镜头灯打住检修口。门里那个人拖着最后一只工具袋翻过门槛，门后伸出两双手，一把将他拽了进去。\n内门合拢。外门还挂在铰链上，船体一转，露半截，又吞回黑里。",
      "next": "v6_concord_016"
    },
    "v6_concord_016": {
      "id": "v6_concord_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“灰鸢到龙骨下面了。两处承力点都在，索能挂。”\n“货柜释放锁也够得着，从外面就能开。”",
      "next": "v6_concord_017"
    },
    "v6_concord_017": {
      "id": "v6_concord_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“还剩五分钟。十三个人都进了前舱，坐在那儿等我们挂索或者放柜。”\n“后面就是拦阻区。队伍再往前挪，能借的掩护只会更薄。现在定案。”",
      "next": "v6_concord_018"
    },
    "v6_concord_018": {
      "id": "v6_concord_018",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "货船船尾还在偏。主屏上，两套方案并排亮着。\n前舱灯一直亮，十三个人没再发求救。",
      "choices": [
        {
          "id": "v6_o1_tow_hull",
          "label": "连船带走。渡鸦号开主推，两机挂索龙骨，泵件和废矿料全拖走。",
          "next": "v6_concord_a01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o1_hull_towed",
              "value": true
            }
          ],
          "reaction": "伊芙娜把主机推高一档。灰鸢先绷直牵引索，拉力刚稳住，渡鸦号燃料余量往下跳了一格。"
        },
        {
          "id": "v6_o1_release_bulk",
          "label": "放掉后排散柜。保住前舱、泵件和十三个人，让货船靠剩下的喷口自己追队。",
          "next": "v6_concord_a11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o1_bulk_released",
              "value": true
            }
          ],
          "reaction": "货船回了一次短灯。灰鸢移到释放锁旁，夜枭照着柜号逐个核对，后排散柜之外，一只不碰。"
        }
      ]
    },
    "v6_concord_a01": {
      "id": "v6_concord_a01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第一道索递过龙骨。夜枭左掌按住索头，细索在两机之间垂着，一寸寸绷直。\n货船偏转停住，紧跟着往回弹。灰鸢左肩负荷条直接顶到末端，红光贴着刻度闪。",
      "next": "v6_concord_a02"
    },
    "v6_concord_a02": {
      "id": "v6_concord_a02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“它弹回来了。右边先松。”\n“龙骨后半段有一道旧弯。照回弹的幅度收，把那点弯给它留着。再硬拉，力全挤到那道弯上。”",
      "next": "v6_concord_a03"
    },
    "v6_concord_a03": {
      "id": "v6_concord_a03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“右索松半档，左索不动。让它带着旧弯走。”\n“渡鸦号等我报稳，再加推力。”",
      "next": "v6_concord_a04"
    },
    "v6_concord_a04": {
      "id": "v6_concord_a04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第二次受力，货船没再回弹。渡鸦号拖着两道亮索缓缓加速，散柜在架上打摆，监控画面跟着抖。\n泵件货位扣得死。舱里有人把整只手掌按在了观察窗上。",
      "next": "v6_concord_a05",
      "sceneIf": [
        {
          "scene": "shot_o1_cargo_tow",
          "requires": [
            "v6_o1_hull_towed"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_a05": {
      "id": "v6_concord_a05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“稳住。拖到安全线再降速。这趟烧的是留着追赶的油，后头再想冲出去接谁，主机挤不出这份余量。”\n“我把账重算一遍。往后能办什么事，都得按现在这个航位来。”",
      "next": "v6_concord_019",
      "sceneIf": [
        {
          "scene": "shot_o1_cargo_tow",
          "requires": [
            "v6_o1_hull_towed"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_a11": {
      "id": "v6_concord_a11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第一只释放锁撬开。后排散柜滑出半个柜位，卡住。\n灰鸢左手把弯掉的卡爪掰回原位，夜枭的灯压住底槽。第二下震动传来，六只柜子依次脱离货架。",
      "next": "v6_concord_a12"
    },
    "v6_concord_a12": {
      "id": "v6_concord_a12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“前舱和泵件货位都在。六只柜子全离船了。”\n“灰鸢收手。第三只柜子的挂耳正从你背后转过来。”",
      "next": "v6_concord_a13",
      "sceneIf": [
        {
          "scene": "shot_o1_bulk_release",
          "requires": [
            "v6_o1_bulk_released"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_a13": {
      "id": "v6_concord_a13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "船身一下子轻了。船首喷口顺势把它扶正。\n漂走的散柜没炸，也没亮灯。矿站这一季攒下的回收料，在黑里散成一片越拉越宽的影子。",
      "next": "v6_concord_a14",
      "sceneIf": [
        {
          "scene": "shot_o1_bulk_release",
          "requires": [
            "v6_o1_bulk_released"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_a14": {
      "id": "v6_concord_a14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "sad",
      "text": "“这些废料本来能换过冬的密封件。六只柜子一撒，矿站的缺口就留在这儿了。”\n“泵件送到，这笔账也得讲清。密封圈进冷天最容易脆，缺哪几箱，我得让他们提前去找。”",
      "next": "v6_concord_a15",
      "sceneIf": [
        {
          "scene": "shot_o1_bulk_release",
          "requires": [
            "v6_o1_bulk_released"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_a15": {
      "id": "v6_concord_a15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“柜号我都留着。让货船先跟上，回去我把为什么放掉它们讲清楚。”\n“谁来收泵件，谁来听。”",
      "next": "v6_concord_019",
      "sceneIf": [
        {
          "scene": "shot_o1_bulk_release",
          "requires": [
            "v6_o1_bulk_released"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_019": {
      "id": "v6_concord_019",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "货船贴到渡鸦号侧后方。前舱观察窗上的手掌撤了，换出一块画着箭头的板，指向船身另一侧。\n那边缩着一条小艇，贴着货架，几乎埋进阴影里。",
      "next": "v6_concord_020"
    },
    "v6_concord_020": {
      "id": "v6_concord_020",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“联合的路径审计艇。识别箱让碎片打穿了，一直借货船电台喊，呼救混在货船频道里。”\n“艇上还有两名审计员。待救名单再加两位。”",
      "next": "v6_concord_021"
    },
    "v6_concord_021": {
      "id": "v6_concord_021",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“接收舰在拦阻区另一头。小艇报不出识别码，近防把它当未申报目标。”\n“说明递到管制席了，射界没改。先等我报路，别把艇直接推过去。”",
      "next": "v6_concord_022"
    },
    "v6_concord_022": {
      "id": "v6_concord_022",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“两个审计员的名字核实了，都在今天的出勤表上。”\n“我盯着管制席。你们先把艇从散柜后面带出来，让接收舰看清楚它完整的轮廓。”",
      "next": "v6_concord_023"
    },
    "v6_concord_023": {
      "id": "v6_concord_023",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "小艇挪出阴影，右舷裂开一道长口，外皮卷起薄薄一片。\n艇里的人拆下打坏的识别箱，抱到窗前，朝护航舰晃了晃，告诉它这里没人瞄着谁。",
      "next": "v6_concord_024"
    },
    "v6_concord_024": {
      "id": "v6_concord_024",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“右边那个人一直按着同伴的头盔锁，手没松过。识别箱已经抱到窗前。”\n“我贴到舷窗边问压力表。玻璃反光，现在看不清。”",
      "next": "v6_concord_025"
    },
    "v6_concord_025": {
      "id": "v6_concord_025",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“夜枭靠上去，镜头留在外面。灰鸢把艇和散柜分开。”\n“伊芙娜，盯住拦阻区的灯。”",
      "next": "v6_concord_026"
    },
    "v6_concord_026": {
      "id": "v6_concord_026",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭停在小艇旁，左掌扶住外侧把柄。\n舷窗里伸出四根手指，收回一根，再摊开，指向同伴胸前的压力表。薇拉看了一会儿，切到短频，声音压低。",
      "next": "v6_concord_027"
    },
    "v6_concord_027": {
      "id": "v6_concord_027",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“漏得更快了，他们说不准还能撑多久。两个人都愿意转。”\n“记录箱太重，抱箱的人攥着不放。我让他先搁座位上，他又指给我看连着的线。”",
      "next": "v6_concord_028"
    },
    "v6_concord_028": {
      "id": "v6_concord_028",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“箱子连着原记录机，拔开能带数据卡，机身得留下。”\n“灰鸢回收架左侧挂着咱们的外用气瓶，够一人接一段。先送过去，艇里翻不出第二只。”",
      "next": "v6_concord_029"
    },
    "v6_concord_029": {
      "id": "v6_concord_029",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "窗里的人把记录箱放到同伴膝上，从座位底下摸出一块布，塞进漏气的头盔锁边。\n布角很快被气流顶出来。他按回去，再按回去，没催谁。",
      "next": "v6_concord_030"
    },
    "v6_concord_030": {
      "id": "v6_concord_030",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“带回原机，才查得清谁改过队列。卡上只能验留下来的数据，能追的东西少一截。”\n“先把两个人送接收舰。人活着，才能接着找缺的那一段。”",
      "next": "v6_concord_031"
    },
    "v6_concord_031": {
      "id": "v6_concord_031",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“先接我们的气瓶。告诉艇里两个人：人可以转到灰鸢，箱子另想办法；也可以连艇拖。”\n“两条路都备着。等他们看清回收架，再报进来的方向。”",
      "next": "v6_concord_032"
    },
    "v6_concord_032": {
      "id": "v6_concord_032",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭左手把灰鸢的气瓶送到舷窗下面。两个人隔着玻璃看清接口，抬手比了个确认。\n拦阻区远端，两条护航舰开始挪位，安全缺口一点点收窄。",
      "next": "v6_concord_033"
    },
    "v6_concord_033": {
      "id": "v6_concord_033",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“护航舰转向时会互相遮住一段，够本舰带小艇穿过去。”\n“拖久了，近防会重新抓到它。路径一次定好。”",
      "next": "v6_concord_034"
    },
    "v6_concord_034": {
      "id": "v6_concord_034",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号把宽舰背横到审计艇前，舷灯打出一条短通道。\n凑近看，这条旧船占掉半面星空，三处矩形侧开口只剩一道还亮。",
      "next": "v6_concord_035"
    },
    "v6_concord_035": {
      "id": "v6_concord_035",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“我跟在左后报射线。你带人也好，带艇也好，都从左侧走。”\n“右边卷起来那块板会吃掉一截空隙。我先量，报完再收这一段索。”",
      "next": "v6_concord_036"
    },
    "v6_concord_036": {
      "id": "v6_concord_036",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“接收舰收到我们的位置了，医务组守在艇口。”\n“它不能越过自己的护航线。最后这段，得我们送完。”",
      "next": "v6_concord_037"
    },
    "v6_concord_037": {
      "id": "v6_concord_037",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“本艇识别码已经报给接收舰，他们认得。渡鸦号领你们进去，我持续报航位。”\n“我离得远，硬挤过去会堵住缺口。你们先过。”",
      "next": "v6_concord_038"
    },
    "v6_concord_038": {
      "id": "v6_concord_038",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "审计艇前窗擦出一块能看清的地方。抱记录箱的人把箱子放回座上，手里只剩一张薄数据卡。\n两样东西，他各指了指，等灰鸢靠近。",
      "next": "v6_concord_039"
    },
    "v6_concord_039": {
      "id": "v6_concord_039",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“人先走，箱子的插头一起带来，留个干净断口好验。拖整艇就挂后框，前框裂了，别碰。”\n“夜枭左手刚吃过力。这回索头递到就撤，重的交给灰鸢。”",
      "next": "v6_concord_040"
    },
    "v6_concord_040": {
      "id": "v6_concord_040",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“听清了。转移的人全程系在灰鸢回收架上，气瓶用刚接好的那只。”\n“连艇走由灰鸢牵引，渡鸦号遮外侧。”",
      "next": "v6_concord_041"
    },
    "v6_concord_041": {
      "id": "v6_concord_041",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "回收架上两个保险环各试了一遍。两道不同颜色的索亮给艇里看，等对方伸手比出明白，薇拉才退回外线。\n动作都放慢。频道里的话越来越少。",
      "next": "v6_concord_042"
    },
    "v6_concord_042": {
      "id": "v6_concord_042",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“我从你左后方报。中间听不见人声，就看灯。”\n“亮一次报位置，亮两次才能动。灯不亮，我还在量。”",
      "next": "v6_concord_043"
    },
    "v6_concord_043": {
      "id": "v6_concord_043",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "一束测距光擦过审计艇，落在远处的废柜上。接收舰的近防座转了半圈，停住，正好让渡鸦号舰体挡住。\n这道缝不会一直开着。",
      "next": "v6_concord_044"
    },
    "v6_concord_044": {
      "id": "v6_concord_044",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“缺口开了，跟我走。到中段本舰减一次速，你们趁那下靠过来。”\n“中段我看不见，夜枭接报。两次灯后再动，我等你们过完。”",
      "next": "v6_concord_045"
    },
    "v6_concord_045": {
      "id": "v6_concord_045",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“货船沿我们留的航迹走，先把十三个人送进安全区。”\n“灰鸢留到最后，和审计艇一起过。”",
      "next": "v6_concord_046"
    },
    "v6_concord_046": {
      "id": "v6_concord_046",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "货船缓缓从渡鸦号舰背下挪过。尾部检修口又亮了一次灯，这回光很稳，一直亮到它穿过第一条护航线。\n灰鸢前面只剩审计艇，和两个都不宽裕的办法。",
      "next": "v6_concord_047"
    },
    "v6_concord_047": {
      "id": "v6_concord_047",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "审计艇外皮还在漏气，封闭记录机固定在艇里。\n人可以马上转走。连艇带走，就得在火线上多停一段。",
      "choices": [
        {
          "id": "v6_o1_people_first",
          "label": "人先走。带出两名审计员、数据卡和干净断口，记录机机身留在艇里。",
          "next": "v6_concord_b01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o1_people_first",
              "value": true
            }
          ],
          "reaction": "灰鸢贴到艇口，回收架张开。夜枭递进第二道索头，两个人一前一后爬出艇门，气瓶软管接连绷直。"
        },
        {
          "id": "v6_o1_save_tender",
          "label": "连艇拖走。保住独立记录机，让审计员在原设备上说明队列改动。",
          "next": "v6_concord_b11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o1_audit_tender_saved",
              "value": true
            }
          ],
          "reaction": "艇里两个人重新扣好束带。灰鸢绕过裂开的前框，牵引索挂上后部承力框，夜枭左手扶住索头，对接完成。"
        }
      ]
    },
    "v6_concord_b01": {
      "id": "v6_concord_b01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第一个人爬上回收架，手里还攥着从记录机上拔下来的插头。第二个人想把断口包好，手指越来越慢。\n灰鸢再往艇口贴一点。给那只手留个能落下的地方。",
      "next": "v6_concord_b02",
      "sceneIf": [
        {
          "scene": "shot_o1_auditors_evac",
          "requires": [
            "v6_o1_people_first"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_b02": {
      "id": "v6_concord_b02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“两道索都扣上了。第二个人右脚还在艇门里。”\n“等一下。好，收。”",
      "next": "v6_concord_b03",
      "sceneIf": [
        {
          "scene": "shot_o1_auditors_evac",
          "requires": [
            "v6_o1_people_first"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_b03": {
      "id": "v6_concord_b03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢带着两个人离开艇口。审计艇轻轻转开，空舱里的记录机从窗前掠过。\n下一轮碎片擦破外壳时，数据卡已经压在你身后的密封袋里。",
      "next": "v6_concord_b04"
    },
    "v6_concord_b04": {
      "id": "v6_concord_b04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“人员到位。第二个人的头盔锁还在漏，气瓶压力只剩最后一段。”\n“渡鸦号减速的时候，留给我接上。”",
      "next": "v6_concord_b05"
    },
    "v6_concord_b05": {
      "id": "v6_concord_b05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号在中段压低推力，灰鸢趁空贴进舰背阴影。夜枭连亮两次灯，薇拉报出下一段距离。\n到接收舰艇口，先把两个人交给医务组，最后才从回收架上解下那袋数据卡。",
      "next": "v6_concord_b06"
    },
    "v6_concord_b06": {
      "id": "v6_concord_b06",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“卡能验。原机丢了，采集过程他们肯定要追着问。”\n“我把转移影像一并交过去，连舍弃机身那一下也留着。审计员问谁做的决定，我就把这几帧指给他。”",
      "next": "v6_concord_048"
    },
    "v6_concord_b11": {
      "id": "v6_concord_b11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "索扣上后框，小艇跟着灰鸢抬起船首。第一段很稳。滑到渡鸦号舰背下面，裂开的前框忽然往外翻，薄板卷向牵引索。\n灰鸢减速。夜枭的左手伸到一半，又缩回去。",
      "next": "v6_concord_b12"
    },
    "v6_concord_b12": {
      "id": "v6_concord_b12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“左掌到限了，不能再碰。”\n“灰鸢，艇尾往下压半度。照我报的角度，那片板能滑开。索别松，我在外面盯着它离开。”",
      "next": "v6_concord_b13"
    },
    "v6_concord_b13": {
      "id": "v6_concord_b13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "你照她报的角度压下去。卷板擦着牵引索滑开。\n渡鸦号为了等这一下，在缺口里多留了一段。一发近防弹擦破左舷外侧隔热层，黑碎屑从两台机头顶散过去。",
      "next": "v6_concord_b14",
      "sceneIf": [
        {
          "scene": "shot_o1_tender_whole",
          "requires": [
            "v6_o1_audit_tender_saved"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_b14": {
      "id": "v6_concord_b14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“左舷隔热层破了，内层没漏。牵引索稳住，最后这段别碰卷板。”\n“那排住舱今夜要冻人。叫他们抱毯子往里挪，余下的进坞再拆。”",
      "next": "v6_concord_b15",
      "sceneIf": [
        {
          "scene": "shot_o1_tender_whole",
          "requires": [
            "v6_o1_audit_tender_saved"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_concord_b15": {
      "id": "v6_concord_b15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "小艇拖进接收舰艇坞。舱门刚压到气密位，医务组就冲了进去。\n抱记录箱的人没先起身。他指着还在跳字的原始记录机，让同伴看清时间，才松开按住箱盖的手。",
      "next": "v6_concord_b16"
    },
    "v6_concord_b16": {
      "id": "v6_concord_b16",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“原机还在跑，哪一秒断过电都查得到。审计员又叫来一个值班的，两个脑袋凑在屏幕前。”\n“原件在他们自己手里。看完，我再把我们拍的角度交过去，省得回头说我们剪辑。”",
      "next": "v6_concord_048"
    },
    "v6_concord_048": {
      "id": "v6_concord_048",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "接收舰停在渡鸦号左前方。医务艇发回短报：人员安全。\n掉队货船也停稳了。前舱有人把一面洗白的布挂上观察窗，布上只有一个油笔画的大圈。",
      "next": "v6_concord_049"
    },
    "v6_concord_049": {
      "id": "v6_concord_049",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "warm",
      "text": "“那个圈是说，人都到齐了。我刚问过画圈的人。”\n“他说字写小了怕咱们看不清，干脆画个大的。我数了，十三个人，他说都在里面。”",
      "next": "v6_concord_050"
    },
    "v6_concord_050": {
      "id": "v6_concord_050",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“审计艇的警戒标记解除了。渡鸦号先停在接收舰旁边，等他们来问。”\n“离开原航位、穿拦阻区，两段都记着。图留好，问哪儿，就从哪儿放。”",
      "next": "v6_concord_051"
    },
    "v6_concord_051": {
      "id": "v6_concord_051",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“把两机收回来，人员先做检查。灰鸢和夜枭的录像可以直接交。”\n“涉及个人接口的材料，由本人确认。”",
      "next": "v6_concord_052"
    },
    "v6_concord_052": {
      "id": "v6_concord_052",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "机库重新加压。灰鸢左肩还绷在护住回收架的角度。\n地勤报解除，敲了敲舱盖。你连按两次开锁，两次都戳在错的位置。手指头不听使唤。",
      "next": "v6_concord_053"
    },
    "v6_concord_053": {
      "id": "v6_concord_053",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "worried",
      "text": "“先松手。开锁在下面一排，亮着的那个。”\n“我等你出来，再去报左掌。”",
      "next": "v6_concord_054"
    },
    "v6_concord_054": {
      "id": "v6_concord_054",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "舱盖升起，机库的凉气灌进头盔。薇拉站在梯子下面，灯随着你的脚步往下移。\n两脚落上甲板，灯才交到地勤手里。",
      "next": "v6_concord_055"
    },
    "v6_concord_055": {
      "id": "v6_concord_055",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "warm",
      "text": "“人都出来了，先去医务舱坐着。刚才还说自己能弄，你瞧瞧这双手，僵得跟腊肠一样。”\n“工具放下，我收。喘匀了再回来挑毛病，省得连螺母大小都看不清。”",
      "next": "v6_concord_d01"
    },
    "v6_concord_056": {
      "id": "v6_concord_056",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "medbay",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "舰医让你伸开手指，合拢，再伸开，挨个看有没有冻伤。\n薇拉坐在另一张床沿，撕下一块松开的胶布，团在掌心，攥了半天也没扔。",
      "next": "v6_concord_057"
    },
    "v6_concord_057": {
      "id": "v6_concord_057",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "medbay",
      "tone": "off_duty",
      "expression": "worried",
      "text": "“过船背那一段，我有一会儿看不见两名审计员。频道里只剩气瓶的呼吸声，嘶，嘶，一下接一下。”\n“我想听你再答一声，又怕正赶上你收索。回到这儿，耳朵里还塞着那个声音。”",
      "next": "v6_concord_058"
    },
    "v6_concord_058": {
      "id": "v6_concord_058",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "medbay",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“你报的两次灯，我都听见了。下回穿那种阴影，我在每段末尾回你一句。”\n“先让舰医把手上那块胶清掉，别攥出印子。”",
      "next": "v6_concord_059"
    },
    "v6_concord_059": {
      "id": "v6_concord_059",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "审计员过来时换了一副借来的手套，领口还压着医用胶带。\n他在货舱里先找到那十三名船员，逐个核对离队时的位置，最后才走向等在一边的伊芙娜。",
      "next": "v6_concord_060"
    },
    "v6_concord_060": {
      "id": "v6_concord_060",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“审计员盯住两条记录：移出这批序列，有管制签发；停止救援，那份签发找不到。”\n“两条怎么并到一起，是他现在要查的。相关席位正在答，他先来找当时值班的人。”",
      "next": "v6_concord_061"
    },
    "v6_concord_061": {
      "id": "v6_concord_061",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“离队前的录音在货船上，离队后的图像在我们这儿。中间差四十七秒。”\n“两头我都给他了。谁能翻出那四十七秒，我就接着对。先把这段标成缺失。”",
      "next": "v6_concord_062"
    },
    "v6_concord_062": {
      "id": "v6_concord_062",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "一个货船船员指着投影里的检修口，抬手比出自己举灯的位置。\n审计员跟着蹲下，挪到同样的高度看了一遍，站起来才在记录里补上那盏灯能被看见的方向。",
      "next": "v6_concord_063"
    },
    "v6_concord_063": {
      "id": "v6_concord_063",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“三〇七的泵件在前面那两板，封条都还在。让货船的人自己来点，点完搬走。”\n“后排废矿料怎么处置，得另开一口说。别跟泵件搅一锅。”",
      "next": "v6_concord_064",
      "variants": [
        {
          "requires": [
            "v6_o1_bulk_released"
          ],
          "text": "“三〇七的泵件在前面那两板，封条都在。废矿料六只散柜全放了，柜号和原本要换的密封件我列给了矿站。”\n“缺的下次再找。今天这两板，先让他们亲手点走。”"
        },
        {
          "requires": [
            "v6_o1_hull_towed"
          ],
          "text": "“货都在，最后一道封条也对上了。为了拖整条船，咱们花掉一次追赶的油，往后只能跟着这条队列慢慢走。”\n“货船的人先来点那两板泵件，点完就搬。”"
        }
      ]
    },
    "v6_concord_064": {
      "id": "v6_concord_064",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "船员把最前面的封条一根根摸过去。有人认出自己打的结，手指在结上停住，半天没挪开。\n搬运车推到旁边。薇拉等两板泵件装好，才去解自己的牵引索。",
      "next": "v6_concord_065"
    },
    "v6_concord_065": {
      "id": "v6_concord_065",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“接收舰又让我们先走，把货船排到六小时后。我回过去了：前舱就剩这点热，等完人又要冻坏。”\n“我跟它一起过。它走到哪一位，我就守到哪一位。”",
      "next": "v6_concord_066"
    },
    "v6_concord_066": {
      "id": "v6_concord_066",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“我也留在这儿。管制席要改位的理由，就把现在这条船给他们看。”\n“别光让他们看航位图。”",
      "next": "v6_concord_067"
    },
    "v6_concord_067": {
      "id": "v6_concord_067",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“货船可以重新编入本批，接收舰已经答应。渡鸦号这次改位，还得有人当面说明。”\n“我把申请送进正式队列。那段航迹准备好，管制席一定会要看。”",
      "next": "v6_concord_068"
    },
    "v6_concord_068": {
      "id": "v6_concord_068",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“航迹全交，绕过的检查点、走过的影子线路，全得摊在灯下。”\n“只接受这次个案问询，船就得停着，一项项答。先定我们担哪一种，我照着去办。”",
      "next": "v6_concord_069",
      "variants": [
        {
          "requires": [
            "v6_o1_people_first"
          ],
          "text": "“原机没带回来，审计员只能拿两个人的说明去核副本。”\n“全量航迹交出去，采购接点跟着曝光。退一步只做个案问询，这轮问不完，船也别想走。你定，我去递。”"
        },
        {
          "requires": [
            "v6_o1_audit_tender_saved"
          ],
          "text": "“原机送到了，队列改动能让他们独立查。”\n“全量航迹交出去，采购接点一样保不住。只做个案问询，船得停，逐条答这次为什么改位。我去跟管制席约。”"
        }
      ]
    },
    "v6_concord_069": {
      "id": "v6_concord_069",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“那两条采购线，用过航迹里几个接点。摊出去，以后买同一批零件就得排正式队列，多付钱，多等船。”\n“那几趟货从哪儿来的，我列好了。账有多厚，咱们自己先翻，别等到收货那天伸手摸个空口袋。”",
      "next": "v6_concord_070"
    },
    "v6_concord_070": {
      "id": "v6_concord_070",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“发出去的航迹只含位置、推进状态、操作时点。发送目录里没放个人接口文件，我逐项核过了。”\n“私密附件要调，审计员答应先找本人确认。清单在这儿，最后再看一眼。”",
      "next": "v6_concord_071"
    },
    "v6_concord_071": {
      "id": "v6_concord_071",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "薇拉拿过自己的终端，只勾了这次出动的航迹。个人接口那一栏空着。\n诺瓦逐项核过，她才按确认。终端上的灯灭下去，一直按着边缘的手指才松开。",
      "next": "v6_concord_072",
      "variants": [
        {
          "requires": [
            "fx_word_erased"
          ],
          "text": "薇拉拿过自己的终端，查了船上三份记录的处理回执。口令原来的位置只留着停止执行的注明。\n待提交清单上勾了这次救援的航迹。诺瓦核了一遍，确认灯灭，她才松手。"
        },
        {
          "requires": [
            "fx_word_sealed"
          ],
          "text": "薇拉在终端上核过封存附件的调阅流程。这次出动的航迹勾进提交目录，附件栏留空。\n那一页还封在航次档案里，要调阅得先递申请。诺瓦签下清单确认，灯灭，她才松手。"
        },
        {
          "requires": [
            "fx_word_handed"
          ],
          "text": "薇拉拿过自己的终端，归在她编号下的三个文件留在私人目录。提交栏里只放这次出动的航迹。\n诺瓦核过发送清单。确认灯灭，按着终端边缘的手才松开。"
        }
      ]
    },
    "v6_concord_072": {
      "id": "v6_concord_072",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“夜枭这一段航迹可以交。那几次转向我记得，问到我，就把当时那一帧打开。”\n“为什么往那儿飞，我来讲。还有看漏的那半秒，放旁边，一起看。”",
      "next": "v6_concord_073"
    },
    "v6_concord_073": {
      "id": "v6_concord_073",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“调查怎么问，我们留下答。货船今天得过去，前舱供热撑不起再排一班。”\n“基廷，把它从等待名单里划出去，给一句能发到船上的准话。”",
      "next": "v6_concord_074"
    },
    "v6_concord_074": {
      "id": "v6_concord_074",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“可以。接收舰已经给它留了位置，调查对象是渡鸦号这次改位。”\n“货船先走。这句我现在报给管制席。”",
      "next": "v6_concord_075"
    },
    "v6_concord_075": {
      "id": "v6_concord_075",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "外面，货船开始加压，泵件已经回到自己的货位。\n渡鸦号擅自改位，必须留一条可追查的解释。这次交什么代价，由你定。",
      "choices": [
        {
          "id": "v6_o1_disclose_track",
          "label": "公开全量航迹和本舰操作时点，认下影子采购线曝光的损失。个人接口附件留在此次公开范围之外。",
          "next": "v6_concord_c01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o1_full_track_disclosed",
              "value": true
            }
          ],
          "reaction": "航迹投上共用屏，停在最后一次确认。铎兰逐一点出要改成明面采购的接点，伊芙娜把对应航段圈进下一季航行计划。"
        },
        {
          "id": "v6_o1_accept_inquiry",
          "label": "保留完整航迹，接受这次救援的逐项问询。船留下等结果，货船立即离开。",
          "next": "v6_concord_c11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o1_board_of_inquiry",
              "value": true
            }
          ],
          "reaction": "伊芙娜申请一处停等航位，地勤卸下临时出动表。接收舰把问询时刻发来，名单上有你，也有薇拉；两栏各自确认。"
        }
      ]
    },
    "v6_concord_c01": {
      "id": "v6_concord_c01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "航迹公开以后，第一条异议来自联合自己的货运调度席。\n他们在渡鸦号离队的位置旁边贴了张旧调度图，指出那条船原本就没拿到完整的修正数据。屏幕上很快多出第二个参与核对的席位。",
      "next": "v6_concord_c02"
    },
    "v6_concord_c02": {
      "id": "v6_concord_c02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“他们开始追自己的上游了，屏上又多一个值班席。”\n“我们的原始包留着校验，哪段被改，都能翻回来对。先看他们怎么问，收到的新问题我转给当时操作的人。”",
      "next": "v6_concord_c03"
    },
    "v6_concord_c03": {
      "id": "v6_concord_c03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hold",
      "tone": "duty",
      "expression": "pensive",
      "text": "“两条采购线都换了接点。对面听说以后要走正式到货，先骂了我一顿，问我钱多得烧不烧手。”\n“骂完又追着问泵件到了没。我把船员按回去的封条拍给他，他这才闭嘴。”",
      "next": "v6_concord_c04"
    },
    "v6_concord_c04": {
      "id": "v6_concord_c04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "接收舰把货船重新排到队尾，渡鸦号紧跟在后面。\n原来的护航航位不再空着，旁边添了这次改位的公开索引。谁再调开那行名字，顺着索引就能看见货船还亮着的灯。",
      "next": "v6_concord_076"
    },
    "v6_concord_c11": {
      "id": "v6_concord_c11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "问询从回收架上那一眼开始，一格一格往前追。审计员请你离开房间，让薇拉自己讲一遍。\n她拿着终端走到门口，又转回来，把还在你手里的那卷亮索带走。",
      "next": "v6_concord_c12"
    },
    "v6_concord_c12": {
      "id": "v6_concord_c12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“这两个结，我要带给他看。第一回没扣牢，第二回才稳，录像里刚好被夜枭左手挡着。”\n“他要是按影像问‘为什么一次就扣好了’，我就把结摆出来，从第一次重新讲。”",
      "next": "v6_concord_c13"
    },
    "v6_concord_c13": {
      "id": "v6_concord_c13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "渡鸦号多停了一班。有人把冷掉的饭重新热了一遍，地勤趁这段时间卸下灰鸢的回收架，逐个检查保险环。\n货船在这一班结束前过了内线。船员发来靠妥短报，泵件没留在问询队列里。",
      "next": "v6_concord_c14"
    },
    "v6_concord_c14": {
      "id": "v6_concord_c14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“可以离泊了，调查还没完。下一份问题先送本舰，由当时做事的人来答。”\n“原泊位那一班已经错过，我重新排。货船到站的短报收好了，压在交班夹板上。”",
      "next": "v6_concord_076"
    },
    "v6_concord_076": {
      "id": "v6_concord_076",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "最后一只保险环卸下来，机库里静了几分钟。\n铎兰剪下磨坏的亮布，没扔，卷在空了的气瓶把手上。地勤问留着干嘛，他说下回看见它，就记得多备一只。",
      "next": "v6_concord_077",
      "variants": [
        {
          "requires": [
            "v6_o1_audit_tender_saved"
          ],
          "text": "最后一只保险环卸下来，机库里静了几分钟。\n左舷受损那排住舱的人把毯子搬进内侧，互相挪出放鞋的位置。擦破的隔热片进了维修框，留到靠港后给接收人员看，框边压着便签：左舷，等他们验。"
        }
      ]
    },
    "v6_concord_077": {
      "id": "v6_concord_077",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“去坐。刚才看你们下梯子，膝盖都打弯了，还硬撑着跟没事人一样。”\n“工具我慢慢点，谁借了没还，我认得那张脸。要喝热的自己端，空着手晃来晃去，回头又顺走我一把扳手。”",
      "next": "v6_concord_078"
    },
    "v6_concord_078": {
      "id": "v6_concord_078",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "观察廊靠东头那段还有点暖意。长椅上的毯子叠成两层。\n你刚坐下，薇拉抽走一层，折窄了垫到背后。她坐得比从前近了一点，脚下还留着够两个人转身的空隙。",
      "next": "v6_concord_079"
    },
    "v6_concord_079": {
      "id": "v6_concord_079",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“我等你回舰，把频道查了三遍。查第三遍的时候，自己都嫌多余。”\n“灰鸢明明已经进了回收线，我就是想再听你说一声。看见你下来，手才松开。”",
      "next": "v6_concord_080",
      "variants": [
        {
          "requires": [
            "c3_pl_crew"
          ],
          "text": "“你在台地说，想我们五个再坐一桌。刚才我就在想，得添两把椅子。”\n“等那两名审计员把手暖过来，请他们也来坐坐。到时候我让铎兰多盛两碗汤。”"
        },
        {
          "requires": [
            "c3_pl_ship"
          ],
          "text": "“你在台地说，要这条船完整地飞出去。今天我一路顺着渡鸦号的舷灯找，看到哪处缺了，就怕哪儿坏了。”\n“灰鸢回来以后，我才想起夜枭也在外面。先收自己的机。机修长要是知道，又得念我半天。”"
        },
        {
          "requires": [
            "c3_pl_truth"
          ],
          "text": "“你在台地说，明天航路上的灯还得亮着。刚才那个人举着检修灯，我就想起了这句话。”\n“那盏也算吧？手电快没电了，他还举着。我想先飞到他看得见的地方。”"
        }
      ]
    },
    "v6_concord_080": {
      "id": "v6_concord_080",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“下回每段末尾我都回你。你要是先回来，就把这条毯子留下。”\n“我出来以后去找你。别一个人把毯子全卷走。”",
      "next": "v6_concord_081"
    },
    "v6_concord_081": {
      "id": "v6_concord_081",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她低头去拨毯角的线头，拨了两次没拨好，索性松了手。\n窗外，货船亮着正常的航灯，跟着联合队列缓缓转过去。尾部那盏比旁边暗一点，却没有再灭。",
      "next": "v6_concord_082"
    },
    "v6_concord_082": {
      "id": "v6_concord_082",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“那就留这一条。你坐这头，我靠另一头。刚才绷得太久，背有点酸，别嫌我占地方。”\n“你要是回来得晚，我可能已经睡着了。轻点坐，给我留一截就行。”",
      "next": "v6_concord_083"
    },
    "v6_concord_083": {
      "id": "v6_concord_083",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "那盏暗一些的灯越过窗框，后面又跟来别的船。\n薇拉的后背靠上毯子，人慢慢坐松了。没多会儿，同一层毯子的另一端推到你手边。",
      "next": "v6_concord_084"
    },
    "v6_concord_084": {
      "id": "v6_concord_084",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“原来毯子在这儿。我还想拿去垫终端，拐了两个弯才找到，早知道就不找了。”\n“算了，你们靠着吧。我去找块旧布，省得机器往桌上一放，震得我耳机跟着响。”",
      "next": "v6_concord_085"
    },
    "v6_concord_085": {
      "id": "v6_concord_085",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“终端比人耐冻，旧布够用。这条廊还得守一会儿。”\n“旧布去问铎兰。我出来时他还在理工具，一把扳手擦得比脸干净。”",
      "next": "v6_concord_086"
    },
    "v6_concord_086": {
      "id": "v6_concord_086",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "诺瓦笑着走了。廊道尽头的门合上，薇拉跟着笑了一声，很轻。她把松开的袖口压平，重新靠回栏边。",
      "next": "v6_concord_087"
    },
    "v6_concord_087": {
      "id": "v6_concord_087",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“正式编组窗口开了。货船排我们前一位，它进去，渡鸦号就接上。”\n“歇够了回舰桥。接收军官在等，最后三条条件，当面点交。”",
      "next": "v6_concord_088",
      "variants": [
        {
          "requires": [
            "v6_o1_full_track_disclosed"
          ],
          "text": "“正式编组窗口开了，货船在前一位。公开航迹的索引随本舰走，那两条采购线转为明面，下个靠港按新接点办。”\n“歇好了来舰桥。接收军官在等，最后三条当面点交。”"
        },
        {
          "requires": [
            "v6_o1_board_of_inquiry"
          ],
          "text": "“接收窗口到了，货船已经占住前面航位。我们错过一班泊位，下个靠港有几项问询要答，问题直接交到当事人手上。”\n“慢点起。歇够了再来舰桥，最后移交我等你一起办。”"
        }
      ]
    },
    "v6_concord_088": {
      "id": "v6_concord_088",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "你回到舰桥，接收军官已经摘了外用头盔，在门口把潮手套叠成方块。他先朝货船方向扫一眼，才走到战术台前。伊芙娜把渡鸦号提的三条条件压在最上面，纸角磕了磕台面，等人当面点交。",
      "next": "fx_c_01"
    },
    "v6_concord_d01": {
      "id": "v6_concord_d01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "worried",
      "text": "“船背那半秒，我得重放给你们看。距离读数跳了两下，先报出一条空路，下一帧才扫到卷板。”\n“我先用了前一个数。第二帧出来，灯晚了半秒。”",
      "next": "v6_concord_d02"
    },
    "v6_concord_d02": {
      "id": "v6_concord_d02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "她走到夜枭挂架前，仰头看右臂护罩。第二块镜片边缘贴着一道细灰，转到维护灯下才显形。她摆手让地勤把擦镜布放下，指尖点住回放记录上的那一帧。",
      "next": "v6_concord_d03"
    },
    "v6_concord_d03": {
      "id": "v6_concord_d03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“灰是擦断板时蹭上的，先留着，别擦。”\n“灯往这边转，再压低点。对，停。站她刚才那个角度看，卷板缺一截，像不像还能从那儿钻过去？换我，也得盯第二眼。”",
      "next": "v6_concord_d04"
    },
    "v6_concord_d04": {
      "id": "v6_concord_d04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "地勤压低灯。镜片里，卷板边缘少了一小截。三个人换着站位看，挪到船背外摄像机的角度，那一截又回来了。同一片反光，差不到一个人的站位，成了两处地方。",
      "next": "v6_concord_d05"
    },
    "v6_concord_d05": {
      "id": "v6_concord_d05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“外摄像机拍全了，夜枭这个角度偏就缺一截。两份并排留，时间轴对上。”\n“审计员问那半秒等什么，我就给他开这两个窗口。薇拉当时能看见多少，一眼就有数。”",
      "next": "v6_concord_d06"
    },
    "v6_concord_d06": {
      "id": "v6_concord_d06",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“我在那儿收过一次推力，以为你在等我停稳，就没催灯。你觉得才半秒，我在索后面，觉得拖了半辈子。两个人都在猜对方。”",
      "next": "v6_concord_d07"
    },
    "v6_concord_d07": {
      "id": "v6_concord_d07",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“那条线还没量准，我先报了。想先给你一个方向，让灰鸢动起来，下一帧再补。”\n“看见卷板时，你已经在收索。话咽回去那一下，灯耽误了，也没来得及喊你。”",
      "next": "v6_concord_d08",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“那次口令以后，人一催，我就急着先给答案。今天还是这样：哪条线最顺眼先用哪条，想着下一帧再核。”\n“这个数是我自己挑的。没量准就该叫住你。卷板那一帧出来，晚了。”"
        }
      ]
    },
    "v6_concord_d08": {
      "id": "v6_concord_d08",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "回放停在两次刷新之间，那片模糊的反光钉在屏幕中央。铎兰没动擦镜布，站在旁边等她讲完。讲到一半，她抬头看你，手从进度条上挪开了。",
      "next": "v6_concord_d09"
    },
    "v6_concord_d09": {
      "id": "v6_concord_d09",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“下次画面再出这种空档，我先叫停。你在索后能撑几秒，立刻报我。”\n“停不了也得说。换角度，换路线。怕两个人闷着，等对面把话说完。”",
      "next": "v6_concord_d10"
    },
    "v6_concord_d10": {
      "id": "v6_concord_d10",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“我会报还能撑几秒。撑不住就改路线，眼前这一步也能放掉。你看见什么就说什么，别替我猜一个我想听的数。”",
      "next": "v6_concord_d11"
    },
    "v6_concord_d11": {
      "id": "v6_concord_d11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“这一项按你们俩的回放留档。外摄像机、夜枭、灰鸢各存一份，时间对不齐的地方标出来。以后复查，三个角度一起开。”",
      "next": "v6_concord_d12"
    },
    "v6_concord_d12": {
      "id": "v6_concord_d12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "伊芙娜合上夹板，去看回收架上两处受过力的焊缝。地勤把维护灯推回原位，镜片里那个假的空档跟着没了。铎兰这才拿起擦镜布，朝薇拉扬了扬，等她点头。",
      "next": "v6_concord_d13"
    },
    "v6_concord_d13": {
      "id": "v6_concord_d13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "warm",
      "text": "“擦吧。回放先留好，半秒也留着。”\n“他来问，我讲看见的那条空路，你讲牵引索几时开始吃劲。两边一摆，他怎么走出来的，自己看得懂。”",
      "next": "v6_concord_d14"
    },
    "v6_concord_d14": {
      "id": "v6_concord_d14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "off_duty",
      "expression": "worried",
      "text": "“我先坐会儿。刚才在梯子上还没觉着，站这儿腿倒软了。灯往那边挪一点，我想把地上这根线看清楚。”",
      "next": "v6_concord_d15"
    },
    "v6_concord_d15": {
      "id": "v6_concord_d15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "薇拉把线头塞进架脚里，跟你一块往医务舱走。到舱门口她停了一步，等你走到身边才接着走。鞋跟落在甲板上，一前一后，慢慢踩到同一个拍子上。",
      "next": "v6_concord_056"
    },
    "v6_scarlet_001": {
      "id": "v6_scarlet_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "赤垣的回话比正式交接来得还早。外环六条矿砂船卡在第七段入口，后面的八条又顶上来，货架挤成一条歪斜长龙。船与船之间全靠临时拖索拴着，谁多推一分，后头就有一段索绷成直线。",
      "next": "v6_scarlet_002"
    },
    "v6_scarlet_002": {
      "id": "v6_scarlet_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“短驳的、跑矿区的，能动的全叫来了。架子码得跟柜子一样高，底下承重差一倍。”\n“最后三条跟不上前船那个速度。再跟着加推，尾架连着柜子一块给拽下来。”",
      "next": "v6_scarlet_003"
    },
    "v6_scarlet_003": {
      "id": "v6_scarlet_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“联合撤的时候留了拦阻索，外侧只够一条宽船过。前头几条还在抢位。”\n“一条横过来，后头全堵到船尾。最窄那截我圈出来了，先看这儿。”",
      "next": "v6_scarlet_004"
    },
    "v6_scarlet_004": {
      "id": "v6_scarlet_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“渡鸦号！外环队尾！前船刹停了，我们主推收不下来，后头还拴着两条！”\n“从外头看，哪根索先绷的？三处电台一齐嚷，我分不清哪条要断！”",
      "next": "v6_scarlet_005"
    },
    "v6_scarlet_005": {
      "id": "v6_scarlet_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“外侧第二道索已经伸长，第三道还松。推力先保持，别跟前船加。”\n“我逐条叫编号。叫到谁，谁回位置，回完再动。”",
      "next": "v6_scarlet_006"
    },
    "v6_scarlet_006": {
      "id": "v6_scarlet_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“灰鸢接来索，夜枭领航。本舰在外侧挡漂移物。”\n“铎兰，叫你认识的船。每条留一个人守电台，换人先报，通讯不能断。”",
      "next": "v6_scarlet_007"
    },
    "v6_scarlet_007": {
      "id": "v6_scarlet_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先叫三〇九，他认得我。后头两条拉进同频段，等他报完再接话。”\n“柜号都记下来。架子真散了，少一块都得赔，光认得船长那张脸，找不回零件。”",
      "next": "v6_scarlet_008"
    },
    "v6_scarlet_008": {
      "id": "v6_scarlet_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "灰鸢牵引架上挂了两条长短不一的索，末端卡扣朝外。夜枭停在旁边，右臂护罩只开一半。铎兰把一枚民用通信转接头递给薇拉，站在梯子底下，教她分辨那几种带咳嗽腔的载波声。",
      "next": "v6_scarlet_009"
    },
    "v6_scarlet_009": {
      "id": "v6_scarlet_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“四种接收机挤在一个频段。最慢这台，一句话念两遍才收得齐。”\n“等它把编号念完，我再叫下一艘。后面的先别抢答，给它留空。”",
      "next": "v6_scarlet_010"
    },
    "v6_scarlet_010": {
      "id": "v6_scarlet_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“自己的指令听全再动。没听全就亮灯，我重报。”\n“灰鸢先托索。等最慢那条也接上话，再把后头的船往外带。”",
      "next": "v6_scarlet_011"
    },
    "v6_scarlet_011": {
      "id": "v6_scarlet_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "neutral",
      "text": "矿船的货架把第七段入口遮成一道会动的栅栏。灰鸢从架脚缝里钻过去，左肩几乎蹭上矿砂柜底。夜枭停在高处，三块镜片分看前、中、后三段，一艘一艘地点名。",
      "next": "v6_scarlet_012",
      "presentationScene": "battle"
    },
    "v6_scarlet_012": {
      "id": "v6_scarlet_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "serious",
      "text": "“前队第一条，左移半个船宽，挪完回我。中间第三条，保持。”\n“队尾那台慢接收机，先松右侧自己的索。我等你把编号念完。”",
      "next": "v6_scarlet_013",
      "presentationScene": "battle"
    },
    "v6_scarlet_013": {
      "id": "v6_scarlet_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "neutral",
      "text": "最慢那台电台把编号念齐了。第三道索垂下去一点，灰鸢把它从一只变形的架脚上托开。松下来的索在机体腕上绕了半圈，飘向没船的空处。货架间露出一条缝，能看见前船的尾灯。",
      "next": "v6_scarlet_014",
      "presentationScene": "battle"
    },
    "v6_scarlet_014": {
      "id": "v6_scarlet_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "serious",
      "text": "“来索托开了。前面的宽船能走，后头那些窄架船跟不上同一条弧。得给它们留两个转弯位。”",
      "next": "v6_scarlet_015",
      "presentationScene": "battle"
    },
    "v6_scarlet_015": {
      "id": "v6_scarlet_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "serious",
      "text": "“一口气撑开外侧通道，本舰就得顶住整条拦阻索。分两批过，药船能先走，重货多等一轮。它们的保温电不多了。”",
      "next": "v6_scarlet_016",
      "presentationScene": "battle"
    },
    "v6_scarlet_016": {
      "id": "v6_scarlet_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "worried",
      "text": "“本舰索座刚修过。硬顶这一轮，支撑得拆开重做。重货等久了也坏事，矿料冻成坨，到站得抡锤一块块敲。”\n“你算算：是让我们回来修铁，还是让岸上敲冻块。先把这笔工算上。”",
      "next": "v6_scarlet_017",
      "presentationScene": "battle"
    },
    "v6_scarlet_017": {
      "id": "v6_scarlet_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "serious",
      "text": "“药船先过，位置留给夜枭。重船走哪条通道，现在定。”\n“各船看自己的船宽。听不清就举灯，别硬跟前一条的弯。”",
      "next": "v6_scarlet_018",
      "presentationScene": "battle"
    },
    "v6_scarlet_018": {
      "id": "v6_scarlet_018",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o2_crowded_lane",
      "tone": "combat",
      "expression": "neutral",
      "text": "拦阻索在矿船之间抖成一根琴弦。渡鸦号可以短时把通道撑宽，也能留出两条窄弧，让船队分两批钻过去。",
      "choices": [
        {
          "id": "v6_o2_brace_lane",
          "label": "渡鸦号横身顶住索座，把通道撑到最宽，药船和重货船一批全放过去。",
          "next": "v6_scarlet_a01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o2_raven_braced_lane",
              "value": true
            }
          ],
          "reaction": "伊芙娜把舰体横过来，索座读数一格一格往上跳。灰鸢松开最外侧的来索，夜枭先把药船领进宽口。"
        },
        {
          "id": "v6_o2_split_convoy",
          "label": "按船宽分两批。药船先走，重货船关掉部分保温，等第二条窄弧。",
          "next": "v6_scarlet_a11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o2_convoy_split",
              "value": true
            }
          ],
          "reaction": "夜枭逐条点名，等第一批最后一艘回话才领航。后头的重货船压低推力，货架上的保温灯一片一片暗下去。"
        }
      ],
      "presentationScene": "battle"
    },
    "v6_scarlet_a01": {
      "id": "v6_scarlet_a01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号左舷慢慢贴上拦阻索，索座先吃住一段，外侧通道跟着撑宽。灰鸢把两只挤在一起的架脚托开，药船从中间穿过去，船首白灯在夜枭镜片上亮了一瞬。",
      "next": "v6_scarlet_a02"
    },
    "v6_scarlet_a02": {
      "id": "v6_scarlet_a02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“药船通过。第一条重船往我这边来，船尾收半格。宽度够，后两条各留一个转身位，照自己的船走。”",
      "next": "v6_scarlet_a03"
    },
    "v6_scarlet_a03": {
      "id": "v6_scarlet_a03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第四条船过到一半，索座后面的支撑板开始往里弓。铎兰让地勤撤出旁边的检修格，自己站到隔断后盯读数。最后一条宽船还差一截尾架，渡鸦号又硬顶了十几秒。",
      "next": "v6_scarlet_a04"
    },
    "v6_scarlet_a04": {
      "id": "v6_scarlet_a04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“过完了，松！支撑板往里弯了，今天再用这个点，舱壁得跟着遭殃。”\n“索座挂停用牌。回去我从里面撑，旁边检修格先空着，谁也别钻。”",
      "next": "v6_scarlet_a05"
    },
    "v6_scarlet_a05": {
      "id": "v6_scarlet_a05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“这个索座停用。后面换船尾的点，先让铎兰过目。”\n“刚才撤出来的人，挨个点名回声。隔断后面清空再收工具。”",
      "next": "v6_scarlet_019"
    },
    "v6_scarlet_a11": {
      "id": "v6_scarlet_a11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "药船跟着夜枭钻进外侧窄弧，第一批小船依次跟上。灰鸢压在第二批前头，一次只托一条索：重船先把船首转过去，尾架再一点一点带出来。",
      "next": "v6_scarlet_a12"
    },
    "v6_scarlet_a12": {
      "id": "v6_scarlet_a12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“三〇九后队，保温全让给驾驶舱了。柜壁咚咚响，矿料开始粘住，听着就知道到港有得忙。”\n“船还能转。尾架给我慢慢报，这儿看不见，怕刮上前面那条！”",
      "next": "v6_scarlet_a13"
    },
    "v6_scarlet_a13": {
      "id": "v6_scarlet_a13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“尾架还有半个柜位，先停这儿。我给你照后面那道索，松了再转。你的船已经出了最窄处，剩下这步自己看得到。”",
      "next": "v6_scarlet_a14"
    },
    "v6_scarlet_a14": {
      "id": "v6_scarlet_a14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第二批过的时候，前批药船的尾灯早看不见了。重货柜里结了一层冻壳，货船驾驶员把保温电一点一点接回去，有人隔着电台算到港要借几把大锤。",
      "next": "v6_scarlet_a15"
    },
    "v6_scarlet_a15": {
      "id": "v6_scarlet_a15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "pensive",
      "text": "“冻硬那几柜我跟他们一起卸，算我这班。药先到，重货把位置腾宽点，锤子也得多借几把。”\n“先让它慢慢化，留个人守着。冻货还按快卸工时催，手指头最先吃亏。”",
      "next": "v6_scarlet_019"
    },
    "v6_scarlet_019": {
      "id": "v6_scarlet_019",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "船队在拦阻索另一侧重新排成两列，前后都留出空档。夜枭挪到队尾。最后那台慢电台把‘已通过’念完，薇拉等那几个字从屏上消失，才翻下一页呼叫名单。",
      "next": "v6_scarlet_020"
    },
    "v6_scarlet_020": {
      "id": "v6_scarlet_020",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "warm",
      "text": "“最后一条也出来了。它把刚才的通道画在舱窗边，下次不用全靠听。后面八条的船宽收齐了，按现有两条弧继续过。”",
      "next": "v6_scarlet_021"
    },
    "v6_scarlet_021": {
      "id": "v6_scarlet_021",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“两条弧交给他们自己的领船。夜枭回本舰侧面，看下一段。”",
      "next": "v6_scarlet_022",
      "variants": [
        {
          "requires": [
            "v6_o2_raven_braced_lane"
          ],
          "text": "“两条弧交给他们自己的领船。本舰左舷索座暂时不能用，后头有牵引任务先找船尾那个。夜枭回本舰侧面，看下一段。”"
        },
        {
          "requires": [
            "v6_o2_convoy_split"
          ],
          "text": "“两条弧交给他们自己的领船。第二批重货已经冷了，靠港先留足慢卸位。夜枭回本舰侧面，看下一段。”"
        }
      ]
    },
    "v6_scarlet_022": {
      "id": "v6_scarlet_022",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "赤垣的联络频道里忽然多出一串短促的敲击声。铎兰抬头，示意诺瓦把频段留住。他没急着开口，听到第三组敲击，才报出自己的旧呼号。",
      "next": "v6_scarlet_023"
    },
    "v6_scarlet_023": {
      "id": "v6_scarlet_023",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“阿吉斯，你还在那条船上。正好。钥匙带过来，外环等够了。上游那几家再拿路灯叫价，就让他们走一回黑的。”",
      "next": "v6_scarlet_024"
    },
    "v6_scarlet_024": {
      "id": "v6_scarlet_024",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "angry",
      "text": "“共用锚点底下就是药船，你往灯下看！钥匙和写入口怎么处理，回报早给过你了。”\n“现在把装药收回去。要算账找我，先让这些船过去。”",
      "next": "v6_scarlet_025"
    },
    "v6_scarlet_025": {
      "id": "v6_scarlet_025",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“三号浮标外头那个拖挂载体，热源起来了。方向变了，正往支架上贴！”\n“拖头还挂着矿区旧标记。看这外挂位，它要自己接上浮标。”",
      "next": "v6_scarlet_026"
    },
    "v6_scarlet_026": {
      "id": "v6_scarlet_026",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“民船照原通道走，第三枚先绕开。灰鸢接内侧，夜枭报载体距离。”\n“炮位盯拖头。装药仓、民船方向禁射。等我报数再开炮。”",
      "next": "v6_scarlet_027"
    },
    "v6_scarlet_027": {
      "id": "v6_scarlet_027",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "三号浮标的灯在拖挂载体上拖出一道冷亮的边。载体上卡着矿井爆破队用过的旧夹具，夹具张开，对准浮标支架。它已经脱开原拖船，靠一组小喷口缓缓往前推。",
      "next": "v6_scarlet_028"
    },
    "v6_scarlet_028": {
      "id": "v6_scarlet_028",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“装药还没贴上。背面有牵引扣，我左手能把索递进去。”\n“前推喷口一直亮，夜枭拉不走它。叫拖船接力，扣好我就退。”",
      "next": "v6_scarlet_029"
    },
    "v6_scarlet_029": {
      "id": "v6_scarlet_029",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“叫三号民拖，刚从队尾回来那条。推进够，牵引头也是这个口径。”\n“两机靠近挂索，它只管拉。影像先给驾驶员，他得知道这回牵的是什么东西。”",
      "next": "v6_scarlet_030"
    },
    "v6_scarlet_030": {
      "id": "v6_scarlet_030",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "铎兰把装药载体的影像发到民用拖船上，没裁掉旁边那枚共用锚点。对面电台静了一会儿，先问货船是不是都过去了，再问该从哪一侧接索。",
      "next": "v6_scarlet_031"
    },
    "v6_scarlet_031": {
      "id": "v6_scarlet_031",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“三号民拖，接了。人先退回驾驶舱，我收外挂架。”\n“载体没离开浮标前，我只能慢加推力。盯着夹具报，别只盯索扣。”",
      "next": "v6_scarlet_032"
    },
    "v6_scarlet_032": {
      "id": "v6_scarlet_032",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“右侧镜头盯浮标，左手送索。你把牵引座转正，能接了就叫我。”\n“拉力接过去，我退到外侧给你报。夹具从哪边擦出来，我看得到。”",
      "next": "v6_scarlet_033"
    },
    "v6_scarlet_033": {
      "id": "v6_scarlet_033",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "民拖的外挂架一节节折收，驾驶舱前只剩那根粗重的牵引头。抢钥匙的拖头见它靠近，猛地横过船身，把自己塞进民拖和载体之间。",
      "next": "v6_scarlet_034"
    },
    "v6_scarlet_034": {
      "id": "v6_scarlet_034",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "angry",
      "text": "“别替那条军舰干活。这段路今天断了，明天他们才肯认这儿有人。灯护着，你们就等着一直排在最后。”",
      "next": "v6_scarlet_035"
    },
    "v6_scarlet_035": {
      "id": "v6_scarlet_035",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "angry",
      "text": "“三〇九就在你身后。那船是从井口一趟趟自己运出来的！灯一炸，它头一个往哪撞，你算过没有？”\n“夹具谁装的，我认得。船上谁守着泵，我也认得。先停手。问问他们，愿不愿跟你炸这一段。”",
      "next": "v6_scarlet_036"
    },
    "v6_scarlet_036": {
      "id": "v6_scarlet_036",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "抢钥匙的拖头不退。舷侧作业臂伸出来，去扯民拖的牵引索。民拖往后撤了半个船身，空出的口子立刻被一条赶来的矿船填上。前头的货船没听见这边吵，还跟着灯走。",
      "next": "v6_scarlet_037"
    },
    "v6_scarlet_037": {
      "id": "v6_scarlet_037",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“内侧又挤进来一条，收不到这边的频道。我去叫它停！”\n“灰鸢盯住作业臂，载体还在往前走。你守外侧，我先带这条矿船出去。”",
      "next": "v6_scarlet_038"
    },
    "v6_scarlet_038": {
      "id": "v6_scarlet_038",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“我看住它。夜枭去叫那条矿船退出内侧。能转发的领船，挨个帮着重复一遍。”",
      "next": "v6_scarlet_039"
    },
    "v6_scarlet_039": {
      "id": "v6_scarlet_039",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭从货船前头绕过去，镜头灯打出一道向外的弧。货船迟疑了一拍，跟着拐了。灰鸢把左臂横在抢索作业臂和民拖中间，爪尖擦过深色替换甲。",
      "next": "v6_scarlet_040"
    },
    "v6_scarlet_040": {
      "id": "v6_scarlet_040",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“领船接住民船频道，正往后转发。三号民拖到位，船尾牵引头已经转向载体。”\n“我压住抢索拖头。你们一个护船，一个挂索。谁去哪边，各自报。”",
      "next": "v6_scarlet_041"
    },
    "v6_scarlet_041": {
      "id": "v6_scarlet_041",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“夜枭挂索，左手只管对接，拉力全给民拖。灰鸢挂索，夜枭就领民船走。”\n“两边的人手齐了。谁去哪个位置，说定再动。到了装药旁边，没工夫临时教。”",
      "next": "v6_scarlet_042"
    },
    "v6_scarlet_042": {
      "id": "v6_scarlet_042",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“去载体，我等民拖吃住索再松左手。守船队，我把最慢那艘领到看得见我的地方。”\n“两边都备好了。你说去哪边，剩下那头我接。”",
      "next": "v6_scarlet_043"
    },
    "v6_scarlet_043": {
      "id": "v6_scarlet_043",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "浮标支架在载体镜头里越来越大。夹具往前挪一点，灯下的影子就短一截。民拖驾驶员报来外挂架清空，舰桥近防几乎同时转到抢索拖头正面。",
      "next": "v6_scarlet_044"
    },
    "v6_scarlet_044": {
      "id": "v6_scarlet_044",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“联合护航舰往这边来了。它们看见装药，没认出三号民拖。”\n“两条舰都压近，连转身的地方都没了。发识别过去，先把人拦在外头！”",
      "next": "v6_scarlet_045"
    },
    "v6_scarlet_045": {
      "id": "v6_scarlet_045",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“三号民拖的识别和作业方向一起发，让他们保持距离。拆装药我们自己做，新来的船停外围。”",
      "next": "v6_scarlet_046"
    },
    "v6_scarlet_046": {
      "id": "v6_scarlet_046",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“上游两条舰留在射界外。装药位置持续报我，我转接收舰。”\n“这一段他们看着。民船、民拖、两台机，都进了记录。这份记录，我留着。”",
      "next": "v6_scarlet_047"
    },
    "v6_scarlet_047": {
      "id": "v6_scarlet_047",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "上游两条护航舰减速了。抢索拖头趁着空当又往里拱。伊芙娜的近防打出一段短点射，弹着落在它前头空处，把它逼回外侧。装药载体照旧往前推。",
      "next": "v6_scarlet_048"
    },
    "v6_scarlet_048": {
      "id": "v6_scarlet_048",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“还有两次修正就贴上支架。现在挂，能从旁边拉开。”\n“真贴上去，整队船都得撤。灰鸢，背面扣位我送给你。该定了。”",
      "next": "v6_scarlet_049"
    },
    "v6_scarlet_049": {
      "id": "v6_scarlet_049",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢停在两条任务线的交叉口。下面的货船看得见，载体看得见，夜枭转向哪边也看得见。她没有抢着动，等你把自己那一项说清楚。",
      "next": "v6_scarlet_050"
    },
    "v6_scarlet_050": {
      "id": "v6_scarlet_050",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "民拖已经备好接索，领船也接通了民船频道。你亲自跑哪一项，另一项交给薇拉。她两边都备好了。",
      "choices": [
        {
          "id": "v6_o2_guard_convoy",
          "label": "灰鸢横在民船和抢索拖头之间守空档；夜枭给装药载体挂索，民拖负责拉开。",
          "next": "v6_scarlet_b01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o2_player_guarded_convoy",
              "value": true
            }
          ],
          "reaction": "你叫灰鸢移到最慢那条矿船外侧。夜枭从载体背面贴近，三号民拖展开牵引头，等薇拉递来的索扣。"
        },
        {
          "id": "v6_o2_recover_charge",
          "label": "灰鸢扑下去接载体；夜枭留在船队上空领航，舰桥继续压住抢索拖头。",
          "next": "v6_scarlet_b11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o2_player_recovered_carrier",
              "value": true
            }
          ],
          "reaction": "灰鸢压低到载体背面。夜枭转回矿船队尾，一艘一艘重报通道。民拖驾驶员照你给的方向把牵引头调正。"
        }
      ]
    },
    "v6_scarlet_b01": {
      "id": "v6_scarlet_b01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭左手攥住索头，从载体背面递向牵引扣。右臂护罩朝外，三块镜片轮着盯浮标、民拖和夹具。角度头一回没合上，她把索头收回来，等民拖转过牵引头，再送一次。",
      "next": "v6_scarlet_b02"
    },
    "v6_scarlet_b02": {
      "id": "v6_scarlet_b02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“接头坐进去了，民拖确认。我左手退出，退到外侧。现在慢拉，先带走船尾，前头的夹具会从支架旁边擦过去。”",
      "next": "v6_scarlet_b03"
    },
    "v6_scarlet_b03": {
      "id": "v6_scarlet_b03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "载体开始偏转。夹具掠过浮标支架，刮下几片旧漆，又擦上民拖收拢的外挂架，一截支架被拧得朝外翻。民拖没松索，顶着推力把它拖进预先清出的空区。",
      "next": "v6_scarlet_b04",
      "sceneIf": [
        {
          "scene": "shot_o2_nightowl_bomb",
          "requires": [
            "v6_o2_player_guarded_convoy"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_scarlet_b04": {
      "id": "v6_scarlet_b04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“装药带出来了，继续往空区拉！外挂架拧坏一截，下趟少挂一柜。”\n“主推还听使唤，人都在舱里。我先送到安全回收点。修架子的账，到了再算。”",
      "next": "v6_scarlet_b05",
      "sceneIf": [
        {
          "scene": "shot_o2_nightowl_bomb",
          "requires": [
            "v6_o2_player_guarded_convoy"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_scarlet_b05": {
      "id": "v6_scarlet_b05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢守着民船最后一次转弯。抢索拖头冲进来，你把机体横过去，没追着它离开通道。最后那条慢船转到了能听清的方向，夜枭回到队尾时，它已经在向民拖重复报安全位置。",
      "next": "v6_scarlet_b06"
    },
    "v6_scarlet_b06": {
      "id": "v6_scarlet_b06",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“船队全过，灰鸢撤出拦阻位。三号民拖，外挂架靠港我们一块修。”\n“先把装药送远。其他船沿原通道走，回收区这一段清空。”",
      "next": "v6_scarlet_051"
    },
    "v6_scarlet_b11": {
      "id": "v6_scarlet_b11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢从载体背面扣住牵引扣，用机体姿态抵住它最后那点偏转。索扣落下去，载体夹具贴着浮标支架滑过去。你松开左手，拉力交给民拖，自己留在侧面盯那道缝。",
      "next": "v6_scarlet_b12",
      "sceneIf": [
        {
          "scene": "shot_o2_graykite_bomb",
          "requires": [
            "v6_o2_player_recovered_carrier"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_scarlet_b12": {
      "id": "v6_scarlet_b12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“扣稳了，开始拉。灰鸢卸力，民拖按自己的推力走，我报夹具位置。”",
      "next": "v6_scarlet_b13",
      "sceneIf": [
        {
          "scene": "shot_o2_graykite_bomb",
          "requires": [
            "v6_o2_player_recovered_carrier"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_scarlet_b13": {
      "id": "v6_scarlet_b13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "载体离开支架，灰鸢随即退出。你赶回内侧，矿船还在一艘艘慢慢过。为了等最慢那台电台，夜枭把指令重发了三遍，尾部姿态喷口一直开着。",
      "next": "v6_scarlet_b14"
    },
    "v6_scarlet_b14": {
      "id": "v6_scarlet_b14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“最后这条转得慢，我得等它看清再走。姿态燃料低了，回去借你一个牵引点。”\n“这趟领完我就收机，今天飞不了第二趟。放短索时叫我一声。”",
      "next": "v6_scarlet_b15"
    },
    "v6_scarlet_b15": {
      "id": "v6_scarlet_b15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "最慢那条货船的船尾从支架旁转了出来。薇拉关掉多余的姿态修正，让夜枭沿着灰鸢放的短索滑向回收方向。报完油量，她没再硬撑机体，交给你一点点扶正。",
      "next": "v6_scarlet_b16"
    },
    "v6_scarlet_b16": {
      "id": "v6_scarlet_b16",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“看见短索了，就这么收回来。姿态油先补。这组余量今天吃光了，再出机得等加满。”\n“好在民拖的外挂架保住了，还能接下一班。少停一趟，就是一趟的钱。”",
      "next": "v6_scarlet_051"
    },
    "v6_scarlet_051": {
      "id": "v6_scarlet_051",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "共用锚点的灯没熄。装药载体被拖进空区，矿区爆破队的回收人员接住它，先切推进电源，再按他们自己的封存办法看着。抢索拖头卡在近防和民船中间，作业臂收了回去。",
      "next": "v6_scarlet_052"
    },
    "v6_scarlet_052": {
      "id": "v6_scarlet_052",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "scarlet_voice",
      "scene": "battle",
      "tone": "combat",
      "expression": "angry",
      "text": "“你们替那几家护住了灯，回头它们照样查你们的船。阿吉斯，这笔账你躲不开。”",
      "next": "v6_scarlet_053"
    },
    "v6_scarlet_053": {
      "id": "v6_scarlet_053",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“三〇九刚才就在装药底下。你要找阿吉斯，尽管来，我在码头等。”\n“先去问问船里那几个人，肯不肯拿自己试你这一下。问完了，再把账摆到桌上。”",
      "next": "v6_scarlet_054"
    },
    "v6_scarlet_054": {
      "id": "v6_scarlet_054",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "三〇九的货船先回了话，跟着又进来两条。三条船轮着报清人和货，把抢索拖头按在公共频道里，让它说明白，装药要炸到哪儿。",
      "next": "v6_scarlet_055"
    },
    "v6_scarlet_055": {
      "id": "v6_scarlet_055",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“载体最后的位置、浮标支架、民拖接索，都录全了。”\n“我留整段，两次改角度也在里头。每条领船发同一份。他们从自己的窗子里看见什么，接着往下说。”",
      "next": "v6_scarlet_056"
    },
    "v6_scarlet_056": {
      "id": "v6_scarlet_056",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“已经有船自己对起来了。三条领船各送一份，直接发过去。”\n“铎兰那些熟人意见也不全一样。让他们对着同一段画面说，哪一秒看漏了，都找得着。”",
      "next": "v6_scarlet_057"
    },
    "v6_scarlet_057": {
      "id": "v6_scarlet_057",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“护航舰退回上游，民船按原通道继续走。我们送到沧澜港外，再办船籍和维护移交。今天先卸装药和泵件那批货。”",
      "next": "v6_scarlet_058"
    },
    "v6_scarlet_058": {
      "id": "v6_scarlet_058",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "两台机回到挂架。机库里头一件事，是把牵引点重新过一遍。受过力的地方，铎兰绑了亮布，下一班地勤隔着老远就能看见。今天借出去的工具没回柜子，全摊在检查台上。",
      "next": "v6_scarlet_059"
    },
    "v6_scarlet_059": {
      "id": "v6_scarlet_059",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“这声音我认得。以前借扳手，他急得催我把柜子往外倒。如今一急，连路灯都要砸。”\n“到港我找他去。他肯听多少我管不了，药船今天停在哪儿，总得当着他的面说。”",
      "next": "v6_scarlet_060",
      "variants": [
        {
          "requires": [
            "open_hail"
          ],
          "text": "“霜环锚地那回你开明码，赤垣让了半条路。刚才这人，就在那段频道里。”\n“到港我问他：让过路的人，今天怎么敢往共用锚点底下塞炸药？两回我都听见了。”"
        },
        {
          "requires": [
            "route_shadow"
          ],
          "text": "“给咱们跑影子线路的货，他接过。那会儿船慢一点，他也会在电台里骂。今天倒想把整条路炸黑。”\n“到港我去找他，当面把药船的位置指给他看。跑这条线的人，总得让他听见。”"
        }
      ]
    },
    "v6_scarlet_060": {
      "id": "v6_scarlet_060",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“我跟你去。那条药船、三号民拖、刚才守频道的人，能来的都叫上。”\n“你讲怎么拦的，他们讲自己差点撞到哪儿。同一段从几边讲，听得更清楚。”",
      "next": "v6_scarlet_061"
    },
    "v6_scarlet_061": {
      "id": "v6_scarlet_061",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "sad",
      "text": "“我答应过他们，有出路就回来叫人。今天把通道护住了，倒有人嫌我挡路。”\n“这话我得亲耳听。回船骂两句不顶用。到了码头，我要问他到底把哪条船当自己人。”",
      "next": "v6_scarlet_062"
    },
    "v6_scarlet_062": {
      "id": "v6_scarlet_062",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“叫上我。最慢那条船是我领出来的，录像我自己留着。”\n“到时把画面打开，让他们从驾驶舱那头再讲一遍。有一段他们收不到频道，我想听听，那时候他们在等什么。”",
      "next": "v6_scarlet_063"
    },
    "v6_scarlet_063": {
      "id": "v6_scarlet_063",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "铎兰看了她一会儿，点头。旧呼号写上一条亮布，绑在带回来的牵引扣旁边，笔递过去。薇拉只写了‘夜枭’两个字，剩下的地方空着。",
      "next": "v6_scarlet_064"
    },
    "v6_scarlet_064": {
      "id": "v6_scarlet_064",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“降落序列到了。矿船走货物通道，渡鸦号先停外侧。”\n“装药那段影像放手边，港务要问。落地再开，别把降落短报和这件事挤进同一个频道。”",
      "next": "v6_scarlet_065"
    },
    "v6_scarlet_065": {
      "id": "v6_scarlet_065",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "planet_approach",
      "tone": "duty",
      "expression": "neutral",
      "text": "几小时后，沧澜从舷窗下方铺开。蓝海和岩陆之间缠着一层薄云，那颗苍白的卫星停在船队侧后方。药船先下降，重货船留足间隔，渡鸦号缀在最后一条的尾灯后面。",
      "next": "v6_scarlet_066"
    },
    "v6_scarlet_066": {
      "id": "v6_scarlet_066",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“到港先卸货，衣服、岗位照旧。注销和新班次等人货落稳再办。”\n“想接新班，去见往后一块干的人。第一班怎么交接，当面问明白。”",
      "next": "v6_scarlet_067"
    },
    "v6_scarlet_067": {
      "id": "v6_scarlet_067",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "澜港刚停雨，卸货台上的积水被推成一条细线。泵件落地，等货的人先摸封条，再摸自己带来的旧件，凑近了比尺寸。推车从人堆里挤过来。没人喊胜利，人人都在低头对单子。",
      "next": "v6_scarlet_068"
    },
    "v6_scarlet_068": {
      "id": "v6_scarlet_068",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "city",
      "tone": "duty",
      "expression": "warm",
      "text": "“先把这两板搬进干处。三〇九那边的人我去找，搬完回来叫我。冻在柜里的矿料也得有地方放。”\n“借了谁家的大锤，记得把柄擦干净再还。”",
      "next": "v6_scarlet_g01",
      "variants": [
        {
          "requires": [
            "v6_o2_convoy_split"
          ],
          "text": "“泵件先搬干处，冻矿等我一块卸。我去借长柄锤，给那几柜留个慢慢化开的位置，外壳经不起乱抡。”\n“药赶上了就好。这班重货我接，谁先来搭把手？”"
        },
        {
          "requires": [
            "v6_o2_raven_braced_lane"
          ],
          "text": "“泵件先搬进干处，其他货照顺序卸。我回船撑那块弯支板。”\n“索座后头不好站，港里找有空的人搭把手。今天过船快的那一段，是从这块铁上借出来的，修的时候仔细点。”"
        }
      ]
    },
    "v6_scarlet_069": {
      "id": "v6_scarlet_069",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "港区安排的第一项共同作业，在岸端接收间。屋里接着近港航标，墙上挂一排旧指示器，型号各不同。两只来自同一座矿站。其中一只修过三回，旋钮是从别的机器上拆来换的。",
      "next": "v6_scarlet_070"
    },
    "v6_scarlet_070": {
      "id": "v6_scarlet_070",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“先对近港这段，让第一班能自己看表。完整第七段的首航，等移交办完另排。”\n“今天试过哪几只，就在图上圈哪几只。长线那栏先留着。”",
      "next": "v6_scarlet_071"
    },
    "v6_scarlet_071": {
      "id": "v6_scarlet_071",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“这只和队尾那台同型，指针得停两拍。平时谁守它？你先坐，我在旁边看。”\n“照你平常的法子开。哪一下要等，报数时顺带告诉我，我核那一格。”",
      "next": "v6_scarlet_072"
    },
    "v6_scarlet_072": {
      "id": "v6_scarlet_072",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o2_resident_handoff",
      "tone": "duty",
      "expression": "neutral",
      "text": "油渍从值班员袖口一直糊到指节，指甲缝里嵌着洗不掉的黑。他坐上旧机器的凳子，先拿指节敲了两下外壳，听声，才去拧旋钮。指针晃了两个来回，贴住机身那道油笔描的细线，停稳。报出来的数小得可怜。薇拉把身子凑过去，几乎贴上刻度盘。",
      "next": "v6_scarlet_073",
      "presentationScene": "shore_receiver"
    },
    "v6_scarlet_073": {
      "id": "v6_scarlet_073",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o2_resident_handoff",
      "tone": "duty",
      "expression": "pensive",
      "text": "“线比刻度低半格。一直这样，还是今天才偏的？”\n“以前的交班数拿出来，跟今天对一遍。我刚接手这只表，得先摸清它的脾气。”",
      "next": "v6_scarlet_074",
      "presentationScene": "shore_receiver"
    },
    "v6_scarlet_074": {
      "id": "v6_scarlet_074",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o2_resident_handoff",
      "tone": "duty",
      "expression": "neutral",
      "text": "值班员从桌底抽出一块翻面的木板，背面密密麻麻记着一个冬天的数，粉笔灰蹭得发白。诺瓦把板子搬到窗口亮处，拿今天的读数一列一列往下对。伊芙娜推门出去，把下一班全叫了进来：从头再做一遍。",
      "next": "v6_scarlet_075",
      "variants": [
        {
          "requires": [
            "manifest_site"
          ],
          "text": "值班员从桌底抽出一块翻面木板，背面记着一个冬天的数。旁边压着上次交给矿站自行处置的第二套清单，纸角磨出了毛。诺瓦把两样东西一并挪到亮处，先问那份清单后来怎么用的，再接着核今天的数。"
        }
      ],
      "presentationScene": "shore_receiver"
    },
    "v6_scarlet_075": {
      "id": "v6_scarlet_075",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“第二班，谁接？换你坐。照刚才那一轮，从头报一遍。”\n“我们走了，这间屋子和这张表归你守。趁人齐，哪一步会卡，现在就卡给我看。”",
      "next": "v6_scarlet_076"
    },
    "v6_scarlet_076": {
      "id": "v6_scarlet_076",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "第二班明显慢半拍。指针还在摆，坐着的年轻人眼睛先抬起来找薇拉。她没接话，抬手指了指机壳上那道旧线。等指针自己沉下去，那人重新报了一遍数，跟第一班分毫不差。",
      "next": "v6_scarlet_077"
    },
    "v6_scarlet_077": {
      "id": "v6_scarlet_077",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“这道旧线给我描清楚，新刻度还没到货。别嫌木板土，老伙计认它，旁边一排亮数字没它好使。”\n“我留几天，教他们拧旋钮。长线船一走，机器闹脾气，总得有人知道先松哪颗螺丝。”",
      "next": "v6_scarlet_078"
    },
    "v6_scarlet_078": {
      "id": "v6_scarlet_078",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“第一班能独立上手了。剩下的接收点还没核完。要么等全部核完再开，要么先带两条轻船试近港短段，其他人跟船记录，回来复核。两条路摆在这儿。”",
      "next": "v6_scarlet_079"
    },
    "v6_scarlet_079": {
      "id": "v6_scarlet_079",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“全核完再开船，多占一个靠泊班次。先试近港，药能早送走一批。”\n“先试的话，本舰得压一周帮着对数。没核过的接收点封在短段外头，重船长线还不能接。”",
      "next": "v6_scarlet_080"
    },
    "v6_scarlet_080": {
      "id": "v6_scarlet_080",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“全核，我跟第二班再过一遍，让他们轮着报。先试，我领两条轻船出去，回来的偏差留给下一班对。”\n“两边我都备好了。试到哪一段，就把哪一段的账带回来。”",
      "next": "v6_scarlet_081"
    },
    "v6_scarlet_081": {
      "id": "v6_scarlet_081",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "门口的人把卷成筒的班表摊平，留出一栏替班。有人说只能顶头三天，有人说夜班能来。铎兰挨个听完，铜色左手指节敲着桌沿，把谁哪天走记在掌心，才把自己的名字填进最短那一段。",
      "next": "v6_scarlet_082"
    },
    "v6_scarlet_082": {
      "id": "v6_scarlet_082",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“只能来三天的，班表就写三天。第四天我来找人接，不拿空名字凑数。”\n“全核还是先试，你定。我照这份人数排今晚，谁换谁，一笔一笔写上。”",
      "next": "v6_scarlet_083"
    },
    "v6_scarlet_083": {
      "id": "v6_scarlet_083",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "近港第一班已经能独立报数，另外几个接收点还卡着。多留一个靠泊班次把全检做完，还是拿一周随船支持，换一次更早的限定试航？",
      "choices": [
        {
          "id": "v6_o2_resident_check",
          "label": "全核完再试。多留一个靠泊班次，让两班当地人把每个接收点都跑一遍。",
          "next": "v6_scarlet_c01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o2_resident_checks",
              "value": true
            }
          ],
          "reaction": "伊芙娜当场划掉当晚离泊。诺瓦把第二班按接收点分堆。薇拉让出操作位，退到当地值班员身后半步，等第一个完整读数。"
        },
        {
          "id": "v6_o2_supported_trial",
          "label": "先做限定试航。两条轻船跑近港短段，渡鸦号留一周帮着复核，重船长线暂缓。",
          "next": "v6_scarlet_c11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o2_supported_trial",
              "value": true
            }
          ],
          "reaction": "两条轻船从队列里摘出来，货只装到试航允许的那一层。夜枭再领一趟近港短段，剩下的人钉在岸端，一轮一轮记读数。"
        }
      ]
    },
    "v6_scarlet_c01": {
      "id": "v6_scarlet_c01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "夜班接了白班的位置，旧指示器前换了一双手。头一回报错，值班员自己把那一行划掉，重新等指针稳住。薇拉全程没替他补答案。等他报完最后一列，她才把自己的对照数翻过来，摊在桌上。",
      "next": "v6_scarlet_c02"
    },
    "v6_scarlet_c02": {
      "id": "v6_scarlet_c02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "warm",
      "text": "“这只对上了。换第二个人，我出去等，照刚才的次序自己走一遍。”\n“两边数对不上就都留着，别擦。等我们回来，正好从那一格找起，看是哪一步偏的。”",
      "next": "v6_scarlet_c03"
    },
    "v6_scarlet_c03": {
      "id": "v6_scarlet_c03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "下一班钟响，几个接收点的读数都核过两遍。渡鸦号多付了一班泊位费，船上的人从屋里退出来，把短段引导灯交给当地人自己点。灯亮起来，没人出声，随后有人吹了声口哨。",
      "next": "v6_scarlet_c04"
    },
    "v6_scarlet_c04": {
      "id": "v6_scarlet_c04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "warm",
      "text": "“听见没，最后一轮人家自己做完，压根没叫我。下回我扛旋钮和刻度盘来。”\n“半块木板留给他们当底数。过冬总得有一套像样的家什。我回去翻翻，看能配哪几种旧件。”",
      "next": "v6_scarlet_084"
    },
    "v6_scarlet_c11": {
      "id": "v6_scarlet_c11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "两条轻船贴着近港短段慢慢爬升。夜枭悬在它们看得见的地方，只在读数跑偏时开口纠一次。岸端把每回修正都报回来，核对完，旧指示器上跳的是同一个数。",
      "next": "v6_scarlet_c12"
    },
    "v6_scarlet_c12": {
      "id": "v6_scarlet_c12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "orbit",
      "tone": "duty",
      "expression": "serious",
      "text": "“短段到这里。原路回。两条船，刚才的偏差都带上，下次换第二班压舵。”\n“我在旁边领一遍，再看他们能不能照这张图自己转回去。两边的人都得轮到。”",
      "next": "v6_scarlet_c13"
    },
    "v6_scarlet_c13": {
      "id": "v6_scarlet_c13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一批药从轻船上转走了，重货还压在卸货台后头。渡鸦号推掉接下来一周的远航，钉在近港反复做短段对照。每天换一批人，旧指示器的记录纸上就多几行不一样的字迹，越写越密。",
      "next": "v6_scarlet_c14"
    },
    "v6_scarlet_c14": {
      "id": "v6_scarlet_c14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "shore_receiver",
      "tone": "duty",
      "expression": "serious",
      "text": "“这一周按轻船、短段、本舰在场办。接收点全核完，才轮得到重船和长线。”\n“每天交班先看哪一项还卡着。把卡死的做完。我们撤的那天，他们才接得住这一班。”",
      "next": "v6_scarlet_084"
    },
    "v6_scarlet_084": {
      "id": "v6_scarlet_084",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "收工时，港区的小店正把半扇门一扇一扇合上。雨后的地面把店灯映得东一块西一块，门缝里飘出煮汤的盐味。有人从店里拖出折叠凳往屋檐底下一摆，招呼刚出接收间的人坐。铎兰一屁股坐下，两条腿直挺挺伸到街沿，过了好一会儿才想起来：工具袋还挂在手上。",
      "next": "v6_scarlet_085"
    },
    "v6_scarlet_085": {
      "id": "v6_scarlet_085",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "city",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“三〇九还给我留着个铺位。床底那套旧家伙，怕是锈得连扳手都咬不动了。”\n“我想回去翻翻。先把今天那帮人叫齐，话说完再掀床板。你们下回靠港喊我一声，我拎修好的家伙到码头找你们。”",
      "next": "v6_scarlet_086"
    },
    "v6_scarlet_086": {
      "id": "v6_scarlet_086",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "city",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“先修门口那块烂板吧。上回运单后面夹着张申请，你顺手塞进报销单里，我正好翻到。”\n“手法真熟。再晚翻一页，这块板就跟着泵件一块报掉了，对吧？”",
      "next": "v6_scarlet_087"
    },
    "v6_scarlet_087": {
      "id": "v6_scarlet_087",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "city",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“让你瞧见了，亏大发了。行，门板我掏钱，那张纸先还我。”\n“你下回来敲门，我要是已经修好了，你得当面夸一句。别净把旧账念给街坊听。”",
      "next": "v6_scarlet_088"
    },
    "v6_scarlet_088": {
      "id": "v6_scarlet_088",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "有人从店里端出一盆热水，热气糊了半条街。铎兰洗完，把盆往另一头挪了挪，省得下一个人跨他的腿。薇拉坐在矮凳上看了会儿，抬脚把挡道的工具袋踢进桌底。",
      "next": "v6_scarlet_089"
    },
    "v6_scarlet_089": {
      "id": "v6_scarlet_089",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "city",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“刚才那人报错，第一反应是抬头找我。我以前也这样，眼巴巴盯着长机，就等一句‘到底怎么做’。”\n“后来他自己憋了两拍，把数报对了。我坐在旁边，差点比他还高兴。”",
      "next": "v6_scarlet_090"
    },
    "v6_scarlet_090": {
      "id": "v6_scarlet_090",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "city",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“第二班进来，第一班自己就让了位置。最后两个人的数也对上了。我在门口看见他们并排指着那条旧线核，吵了两句，末了又拍着桌子笑。”",
      "next": "v6_scarlet_091"
    },
    "v6_scarlet_091": {
      "id": "v6_scarlet_091",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "city",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“我还想来，看他们交班。说不定下回旋钮一响，就有人先伸手去修了。”\n“要是还卡着，我就坐边上陪他们试一次。报完数，再上街走走。”",
      "next": "v6_scarlet_092"
    },
    "v6_scarlet_092": {
      "id": "v6_scarlet_092",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "街边有人收起一只旧风铃，铜片碰了两声，脆的。薇拉顺着声音望过去。旁边有条没走过的小巷，里头的灯比主街暖。她站起身，把外套拉链拉到领口。",
      "next": "v6_scarlet_093"
    },
    "v6_scarlet_093": {
      "id": "v6_scarlet_093",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "city",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“我去那边绕一圈，天黑前回泊位。你一块吗？”\n“工具袋放铎兰脚边，让他看着。那盏灯后头有条小巷，我想进去看看。”",
      "next": "v6_scarlet_094"
    },
    "v6_scarlet_094": {
      "id": "v6_scarlet_094",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "city",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“一块。我陪你到巷口，往哪边走你挑。”\n“回来找那家还亮着灯的店，我想看看它卖什么。”",
      "next": "v6_scarlet_095"
    },
    "v6_scarlet_095": {
      "id": "v6_scarlet_095",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她把杯子还给店家，朝巷口走。两条岔路，她挑了窄的那条，先进去几步，又回过头看你还在后头慢吞吞地走。你跟着拐进那片暖一点的灯里。",
      "next": "v6_scarlet_096"
    },
    "v6_scarlet_096": {
      "id": "v6_scarlet_096",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge_harbor",
      "tone": "duty",
      "expression": "serious",
      "text": "“港务把点交排好了。近港试行记录归这一摞，长期维护名单归另一摞。船籍转出的条目，还是一个人一个人确认。”\n“你们回来叫我一声，去把正式移交办了。”",
      "next": "v6_scarlet_097",
      "variants": [
        {
          "requires": [
            "v6_o2_resident_checks"
          ],
          "text": "“两个班在每个接收点都过了一轮，近港短段能交给他们自己守了。港务把正式移交排好了。”\n“你们回来叫我。完整第七段的首航另排一班，先把手里这些点交干净。”"
        },
        {
          "requires": [
            "v6_o2_supported_trial"
          ],
          "text": "“一周对照做完，最后两个接收点也换过班了。推掉的那趟远航我还记着，以后再排。”\n“港务等着正式移交，你们回来就开始。完整第七段的首航另列班次，按这份准备。”"
        }
      ]
    },
    "v6_scarlet_097": {
      "id": "v6_scarlet_097",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge_harbor",
      "tone": "duty",
      "expression": "neutral",
      "text": "回到舰桥，外环领船已经把自己下一班的人点齐了。没人要渡鸦号替谁签字，只请你把没核完的事项留下：能做的先做，做不到的，照原样交到下一班手里。",
      "next": "v6_scarlet_098"
    },
    "v6_scarlet_098": {
      "id": "v6_scarlet_098",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge_harbor",
      "tone": "duty",
      "expression": "serious",
      "text": "“装药处置和现场记录，三处各存了一份。已经公开的照旧。住哪儿、私下怎么找人，留给本人，没往那几个包里塞。”\n“行了，翻到第七段交接图。船等着发下一班。”",
      "next": "v6_scarlet_099"
    },
    "v6_scarlet_099": {
      "id": "v6_scarlet_099",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge_harbor",
      "tone": "duty",
      "expression": "serious",
      "text": "“名字和岗位这页给我。我答应了他们再来一趟，日子还没定。”\n“等我和第二班把时间对上，再补进安排。转信的人只管送到，日期我去说。”",
      "next": "v6_scarlet_100"
    },
    "v6_scarlet_100": {
      "id": "v6_scarlet_100",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge_harbor",
      "tone": "duty",
      "expression": "neutral",
      "text": "伊芙娜递过那一页，转身去取船籍转出的文件。铎兰把工具袋往脚边一搁，袋里的扳手叮当响了两声。诺瓦关掉循环播放的战斗影像，屏幕只剩共用锚点的交接图。保住的通道已经开始轮班放行。舷窗外，港区吊车一盏接一盏亮起工作灯，一条补给船正慢慢靠岸。",
      "next": "fx_s_01"
    },
    "v6_scarlet_g01": {
      "id": "v6_scarlet_g01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "港区补给小库开了一道门，两只姿态燃料罐被推上车。罐子是同航船队的周转储备，原封条还贴着，没动过。铎兰绕着罐体看了一圈，自己推起车，一路推回渡鸦号泊位。",
      "next": "v6_scarlet_g02"
    },
    "v6_scarlet_g02": {
      "id": "v6_scarlet_g02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“这批按借用走，拿两班吊装工时还。我带两个愿意留下的地勤，把那边旧架卸完，燃料归本舰。往后没了联合配额，这种交换就得照咱们自己拿得出的来排。”",
      "next": "v6_scarlet_g03"
    },
    "v6_scarlet_g03": {
      "id": "v6_scarlet_g03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar_docked",
      "tone": "duty",
      "expression": "neutral",
      "text": "夜枭在地面加满姿态燃料，地勤核对接头，才把机体挪回可用栏。飞行员不在，只做常规检查。下一次试航得等薇拉亲自上机确认；岸端第一班的准备，先靠两条腿走着过去做。",
      "next": "v6_scarlet_069",
      "variants": [
        {
          "requires": [
            "v6_o2_player_recovered_carrier"
          ],
          "text": "姿态燃料补足，夜枭屏上的停飞警告才肯消。铎兰核完接头，把原来那张红条撕下来，夹进借用单，留作这次出动的消耗记录。下一次试航得等薇拉亲自上机确认；岸端第一班的准备，先靠两条腿走过去。"
        }
      ]
    },
    "v6_spire_001": {
      "id": "v6_spire_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "灰塔的接收答复来得不紧不慢，全是格式句。诺瓦看了一眼就把它压进屏幕角落，顺手放大旁边那盏一直闪的小灯。校准艇的检修呼叫，级别低得可怜，撤离队列把它排在了最后一个。这盏灯已经闪了很久。",
      "next": "v6_spire_002"
    },
    "v6_spire_002": {
      "id": "v6_spire_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“还有四个人。两个在舱外检修，两个守着艇里的记录机。”\n“撤离队把主能源拖走了，旧馈线还挂着。放大艇身这一侧看，最后一段根本没断开。”",
      "next": "v6_spire_003"
    },
    "v6_spire_003": {
      "id": "v6_spire_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“没有新指令，接收台都撤了。他们四个怎么还留在那儿？”",
      "next": "v6_spire_004"
    },
    "v6_spire_004": {
      "id": "v6_spire_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“他们要把原机停在最后一条完整记录上。还没封完，主电就被撤了。艇里一直在掉温。”\n“外面两个人去切独立馈源，回来卡在变形通道里，门合不上。先接人。”",
      "next": "v6_spire_005"
    },
    "v6_spire_005": {
      "id": "v6_spire_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o3_calibration_rescue",
      "tone": "duty",
      "expression": "neutral",
      "text": "屏幕里，校准艇被一段歪斜的支架拖着慢慢打转。外部检修舱是挂在艇身旁的一只小盒子，盖子敞着。两个人把安全索系在彼此腰上，一寸一寸挪到同一块没变形的踏板上。",
      "next": "v6_spire_006",
      "presentationScene": "bridge"
    },
    "v6_spire_006": {
      "id": "v6_spire_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“电还在放，顺着支架往艇身上爬。我在外面报哪一段先抖，带他们绕开。”\n“稳住艇身的力夜枭扛不住，灰鸢或本舰得去拉。先把检修舱那两个人给我照出来。”",
      "next": "v6_spire_007"
    },
    "v6_spire_007": {
      "id": "v6_spire_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先接短频，问清楚人能不能离开记录机。伊芙娜，渡鸦号靠外侧。两机准备。”",
      "next": "v6_spire_008"
    },
    "v6_spire_008": {
      "id": "v6_spire_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“艇里的人答应撤。他们要带走原机，还有那只校样箱。复制包送走了，校样只有这一箱。”\n“偏差怎么来的，得看实物才查得清。这箱一丢，往后只剩各说各的。”",
      "next": "v6_spire_009"
    },
    "v6_spire_009": {
      "id": "v6_spire_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“两套吊带拿来。一套上柜子，一套抱小箱。先给我看体积和固定点，带子勒坏了箱角，又得多修一道。”\n“桥舱那套设备照旧封着。这趟搬仪器、拖船，供电别往那边接。”",
      "next": "v6_spire_010"
    },
    "v6_spire_010": {
      "id": "v6_spire_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "地勤把吊带铺到灰鸢脚边，又把两只备用的外用气瓶塞进回收架。铎兰抬头看了眼机体左肩，伸手摸过深色替换甲那道边，换了个不压旧凹痕的挂法。",
      "next": "v6_spire_011"
    },
    "v6_spire_011": {
      "id": "v6_spire_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“夜枭左手递吊带，右臂留在外侧盯放电。检修员每挪一步，回我一声。”\n“声音断了就看镜头灯。艇里的人帮着盯，把意思转给外面两个。”",
      "next": "v6_spire_012"
    },
    "v6_spire_012": {
      "id": "v6_spire_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“收到。两个检修员都看见镜头灯了，等夜枭到位。”\n“艇里的独立记录口还开着，他们说这一段救援也要录进去。频道留给你，先按他们说的走。”",
      "next": "v6_spire_013"
    },
    "v6_spire_013": {
      "id": "v6_spire_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o3_calibration_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "两台机绕到校准艇背后，才看清那截支架挂了多少破烂：断电缆、固定仪器的旧框，还有一块被拉得发亮的金属连接板。馈源一放电，连接板就朝艇身拍一下。",
      "next": "v6_spire_014",
      "presentationScene": "battle"
    },
    "v6_spire_014": {
      "id": "v6_spire_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "shot_o3_calibration_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“艇后的承力框还在，灰鸢扶得住。馈源底座已经松了，只剩一道机械扣吊着。把它整块拖离艇身，外面的人才有路回来。”",
      "next": "v6_spire_015",
      "presentationScene": "battle"
    },
    "v6_spire_015": {
      "id": "v6_spire_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o3_calibration_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“他们的安全索绕在连接板后面，艇再转就压上了！得有人护艇，同时把馈源挪走。”\n“吊带我能递，底座我拖不动。灰鸢，你先接哪边。本舰那根索必须一块上。”",
      "next": "v6_spire_016",
      "presentationScene": "battle"
    },
    "v6_spire_016": {
      "id": "v6_spire_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "shot_o3_calibration_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“船尾牵引点开了。灰鸢接重的那边，另一边归本舰，夜枭送索对接。”\n“隔离扣让检修员自己扳，先卸外面的压。两边都报稳，再动杆。”",
      "next": "v6_spire_017",
      "presentationScene": "battle"
    },
    "v6_spire_017": {
      "id": "v6_spire_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o3_calibration_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“照片收到了。手动杆在检修舱里头，外面压着东西，他们使多大劲也扳不动。”\n“先挪压住的那块，拉力稳了再叫人。哪个扣先松，频道里报清楚，我盯着。”",
      "next": "v6_spire_018",
      "presentationScene": "battle"
    },
    "v6_spire_018": {
      "id": "v6_spire_018",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o3_calibration_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "校准艇每转一段，变形支架就把检修员的活动通道挤窄。灰鸢是自己上去稳住艇体，还是去搬开仍在放电的馈源？",
      "choices": [
        {
          "id": "v6_o3_hold_tender",
          "label": "灰鸢稳住校准艇。夜枭把本舰牵引索接过去，检修员自己隔离馈源。",
          "next": "v6_spire_a01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o3_player_held_tender",
              "value": true
            }
          ],
          "reaction": "灰鸢左肩贴上艇后承力框，把那一转慢慢压死。夜枭沿着支架外侧把吊带递过去，渡鸦号开始接走馈源底座的重量。"
        },
        {
          "id": "v6_o3_move_feeder",
          "label": "灰鸢搬开馈源底座。夜枭给艇体挂本舰牵引索，带检修员退回舱内。",
          "next": "v6_spire_a11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o3_player_moved_feeder",
              "value": true
            }
          ],
          "reaction": "灰鸢绕到馈源外侧，双索扣死底座。夜枭把船尾牵引索送进艇后框，等渡鸦号拉直，才去照检修员脚下的退路。"
        }
      ],
      "presentationScene": "battle"
    },
    "v6_spire_a01": {
      "id": "v6_spire_a01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "校准艇的旋转刹住了，灰鸢肩上的负载没掉半分。连接板还在回弹，一下一下刮着护罩。你把推力压到最细，让艇上的人站稳脚跟去扳手动杆。",
      "next": "v6_spire_a02"
    },
    "v6_spire_a02": {
      "id": "v6_spire_a02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“本舰牵引接上了。检修舱左边的人动，右边等一步。连接板还在回弹，位置我照给你。”",
      "next": "v6_spire_a03"
    },
    "v6_spire_a03": {
      "id": "v6_spire_a03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "检修员站到踏板边缘，抓住手动杆，把整个人压上去。没动。另一个把索扣换到更靠里的位置，两人一块再压。机械扣发出一声闷响，馈源底座从扣上退开。",
      "next": "v6_spire_a04"
    },
    "v6_spire_a04": {
      "id": "v6_spire_a04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“扣开了，渡鸦号继续拉！灰鸢保持住。”\n“肩上的罩子升温太快，艇一稳就撤，别等热透。回来这件得换，拆的位置我给你留着。”",
      "next": "v6_spire_a05"
    },
    "v6_spire_a05": {
      "id": "v6_spire_a05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "馈源被拖离支架，最后一道电光打在空处，散了。灰鸢退开，肩部防护罩表层已经烤成深褐色。铎兰在屏幕上把那块圈出来，安排回舰更换。艇上两个人已经互相收着安全索往回挪。",
      "next": "v6_spire_019"
    },
    "v6_spire_a11": {
      "id": "v6_spire_a11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢顺着底座的受力方向慢慢往外拉。变形支架震得听不见声音，画面里却抖成一片。夜枭把艇体和渡鸦号的索对齐，退到外圈，让母舰独自接住校准艇那一转。",
      "next": "v6_spire_a12"
    },
    "v6_spire_a12": {
      "id": "v6_spire_a12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“艇稳住了。检修舱的人先松右侧的索，再往里走。我把踏板照亮，走完这一小段就摸到舱口。”",
      "next": "v6_spire_a13"
    },
    "v6_spire_a13": {
      "id": "v6_spire_a13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第一个检修员刚摸到舱口，馈源底座忽然往外一偏。灰鸢收紧双索，把它按死。渡鸦号船尾牵引点跟着多吃了一次力，巡航读数抖了一格。",
      "next": "v6_spire_a14"
    },
    "v6_spire_a14": {
      "id": "v6_spire_a14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“本舰接住了。船尾索座封停，这一回拉完，后面换别的点。”\n“灰鸢移底座，原推力我稳着。艇上的人都往舱里走，门合上再叫我。”",
      "next": "v6_spire_a15"
    },
    "v6_spire_a15": {
      "id": "v6_spire_a15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "底座被拖到没有船的地方，灰鸢等到隔离确认，才一段一段卸索。渡鸦号船尾索座多了一道歪斜的压痕，接下来转向得放慢。校准艇的内门在你们面前合上。",
      "next": "v6_spire_019"
    },
    "v6_spire_019": {
      "id": "v6_spire_019",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "外部检修舱空了，盒盖在艇身旁慢慢晃。艇内两个人把记录机从固定座上推出来。另外两个刚换完气瓶，谁都不肯坐，一左一右护着校样箱。",
      "next": "v6_spire_020"
    },
    "v6_spire_020": {
      "id": "v6_spire_020",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“四个人都回舱了。先松半口气，箱子这边还得抢。”\n“温控断了，旧样正在回温，读数跟着跑。拖久了，哪一截是现场原本的偏差，就更难分清。”",
      "next": "v6_spire_021"
    },
    "v6_spire_021": {
      "id": "v6_spire_021",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“先塞进货舱保温柜，整箱进去。让它慢慢回温，总比继续晾着强。”\n“箱子的自控温控还得拆。别指望这柜子给你精密恒温。我平常拿它护的是腌菜和冻肉。”",
      "next": "v6_spire_022"
    },
    "v6_spire_022": {
      "id": "v6_spire_022",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“先稳住箱子，沿途温度接着记。原记录机和校样分两路运，分开挂单。”\n“哪件先到先写哪件的状态。另一件等送到再说。”",
      "next": "v6_spire_023"
    },
    "v6_spire_023": {
      "id": "v6_spire_023",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢把记录机挂上吊带，夜枭左手扶住校样箱提架，两件隔开一段距离。艇内的人最后扫了一遍空座，从缝里抠出手写刻度条，才跟着撤离。",
      "next": "v6_spire_024"
    },
    "v6_spire_024": {
      "id": "v6_spire_024",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“温度还在涨，旧刻度条带出来了。我跟着箱子。”\n“向阳那面一换我就报给诺瓦。你搬慢点，我得看清转过去的是哪一面。”",
      "next": "v6_spire_025"
    },
    "v6_spire_025": {
      "id": "v6_spire_025",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "校准艇的人进机库时，肩头还挂着艇外的白霜。铎兰把保温柜推进作业线，亲手托住箱子的四个角，等对方确认朝向，才让地勤合上柜门。记录机停在另一张独立台车上。",
      "next": "v6_spire_026"
    },
    "v6_spire_026": {
      "id": "v6_spire_026",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“四个人先去医务舱。仪器交舰内值班看着，私人物品放另一边，跟记录机分开。”\n“有人要调仪器，先叫原值班的过来。他们刚从艇里出来，哪儿碰过，比谁都清楚。”",
      "next": "v6_spire_027"
    },
    "v6_spire_027": {
      "id": "v6_spire_027",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“原值班台来要副本了。我从独立口取，先拷已经停稳那一段。”\n“开始不稳的那一秒标上。他们拿到手就能从这儿往后找，不用把整段再翻一遍。”",
      "next": "v6_spire_028"
    },
    "v6_spire_028": {
      "id": "v6_spire_028",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "独立台车推到货舱一角，四周留出站人的空。诺瓦接上读取器，没看曲线，先把两名观测员带来的刻度条铺开比对，找他们当时按下的停止位置。",
      "next": "v6_spire_029"
    },
    "v6_spire_029": {
      "id": "v6_spire_029",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hold",
      "tone": "duty",
      "expression": "pensive",
      "text": "“这里停过一次，后面又多出六行。艇里的人重新开的机，还是馈源断开时它自己写的？我在外面只看见灯变了一次色。”",
      "next": "v6_spire_030"
    },
    "v6_spire_030": {
      "id": "v6_spire_030",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“这六行单独存一份。我去问艇里的人，再对原机的电源变化。”\n“排得再齐，来处没弄清就不能算数。前面缺哪一段先照原样留着，等对上再接。”",
      "next": "v6_spire_031"
    },
    "v6_spire_031": {
      "id": "v6_spire_031",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "换下外用服的观测员回来时，手指还僵着。他从纸袋里摸出半截断掉的铅封，搁到记录机旁边，又指了指机壳下方一块发白的地方。诺瓦把灯压低，凑近看那道新擦痕。",
      "next": "v6_spire_032"
    },
    "v6_spire_032": {
      "id": "v6_spire_032",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“机身撞过固定座，里头触点可能自己虚接又通上。先别动这台，把碰伤的地方全拍下来。”\n“温控坏件我来拆。原记录机等他们的人到了一块开，省得掀开以后，谁也说不清哪道痕是原来就有的。”",
      "next": "v6_spire_033"
    },
    "v6_spire_033": {
      "id": "v6_spire_033",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "两件东西从同一张‘完整资料’清单里拆了出来。一件能接着读，一件得修温控；那六行来历没定的数留在原处。诺瓦给两样各挂一块小牌，把疑问原样带进下一轮。",
      "next": "v6_spire_034"
    },
    "v6_spire_034": {
      "id": "v6_spire_034",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "校样箱抬上独立检修台，四周供电已经隔开。铎兰先看烧黑的低压接头，把还能用的温控线从外壳边一根根理出来。主回路的冷光照不到台面，地勤另外拖来两盏低热灯。",
      "next": "v6_spire_035"
    },
    "v6_spire_035": {
      "id": "v6_spire_035",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“接头烧了，保温外层坏了，内胆没裂。先救慢循环，精度等温度稳下来再量。”\n“生活舱有同规格的低压接头，拆一套过来。那排暖气只能轮着开，得先给住的人腾个热地方。”",
      "next": "v6_spire_036"
    },
    "v6_spire_036": {
      "id": "v6_spire_036",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“灰塔救援台松口了，肯让出维修位。拖艇来的时候带原型号检修架。”\n“条件两条：下一季的任务航路，还有实时船位。他们要看这一季我们往哪儿走。旧数据抵不了这次工位。”",
      "next": "v6_spire_037"
    },
    "v6_spire_037": {
      "id": "v6_spire_037",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“能给的是船和当班任务安排。接口资料、私下联络、休息日去哪儿，全部划掉。”\n“范围先传过去，让救援台照着回。别等拖艇靠了再临时改口。”",
      "next": "v6_spire_038"
    },
    "v6_spire_038": {
      "id": "v6_spire_038",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“回话：任务航路加船位，一季。个人那几项全划掉了。”\n“临时改道得补报一声。原型号工位现在就空着等我们。代价摆在这儿，换来的东西也在这儿。”",
      "next": "v6_spire_039"
    },
    "v6_spire_039": {
      "id": "v6_spire_039",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "reactor",
      "tone": "duty",
      "expression": "pensive",
      "text": "“待提交那版给我看一眼。我那趟也记在船的任务里。”\n“报位精度到哪一级、跟到哪天，这两行我圈出来。日子和范围对得上，再点确认。”",
      "next": "v6_spire_040"
    },
    "v6_spire_040": {
      "id": "v6_spire_040",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "诺瓦把待提交的航路从头翻到尾。薇拉看完当班那一段，在一处空白停住，多问了一句。两人把休整停泊的边界对完，才把屏幕转向你。铎兰的手一直没碰那套生活舱接头，人就站在旁边等结果。",
      "next": "v6_spire_041"
    },
    "v6_spire_041": {
      "id": "v6_spire_041",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“外送，就按谈好的范围报船位。舰上修，要腾出一昼夜，住舱轮流供暖，床位我去调。”\n“在哪儿修都一样，人的接口都得盖着。仪器坏了，不能拿他们的身子去补。”",
      "next": "v6_spire_042"
    },
    "v6_spire_042": {
      "id": "v6_spire_042",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "原值班组的人听到最后一句，互相看了一眼。有人从工具袋里摸出一只接口保护帽，搁上台面。帽子很旧，边沿磨得发亮，盖上去的次数屈指可数。",
      "next": "v6_spire_043"
    },
    "v6_spire_043": {
      "id": "v6_spire_043",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "reactor",
      "tone": "duty",
      "expression": "worried",
      "text": "“以前仪器漂了，他们就把操作员接进去，拿人的基线补数。”\n“刚才有人问我：‘这回只修箱子行吗？有误差就留着。’声音很轻。帽子倒是先拿出来了。”",
      "next": "v6_spire_044"
    },
    "v6_spire_044": {
      "id": "v6_spire_044",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“可以。保护帽先盖上。箱子修到哪一步，就报哪一步。”\n“你们帮着看原图。身体先歇过来。仪器跑稳了，再一块儿读。”",
      "next": "v6_spire_045"
    },
    "v6_spire_045": {
      "id": "v6_spire_045",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "那名观测员自己把接口帽旋到位，把原先留给人的那根线收进工具袋，扣好。剩下的人挪回台边，跟铎兰一起看箱子自带的温控接头。",
      "next": "v6_spire_046"
    },
    "v6_spire_046": {
      "id": "v6_spire_046",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“接头就在这儿。剥开的保温层还能补。外送，那边有原型号架子；留舰，就用这张台子，跟原操作员一起对图。”\n“地点你定，工具我来摆。拆下来的旧件也得收好带走。”",
      "next": "v6_spire_047"
    },
    "v6_spire_047": {
      "id": "v6_spire_047",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "原值班组的人松了口：复查只用仪器本身。路剩两条。交一季限定船位，换灰塔原型号维修位；或者让渡鸦号腾出停航时间与生活用电，把改道自由攥在自己手里。",
      "choices": [
        {
          "id": "v6_o3_accept_rescue_window",
          "label": "接外部维修窗口。只放一季任务航路和实时船位，个人资料、私人行程不交。",
          "next": "v6_spire_b01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o3_position_window_accepted",
              "value": true
            }
          ],
          "reaction": "诺瓦把确认过的航路发给救援台。屏幕上多出一条拖艇接近线。原值班组留两个人随箱过去，另两个守船上的独立记录机。"
        },
        {
          "id": "v6_o3_repair_aboard",
          "label": "留舰自修。腾一昼夜和温控接头，住舱轮流供暖，跟原值班组做完有限恢复。",
          "next": "v6_spire_b11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o3_repaired_aboard",
              "value": true
            }
          ],
          "reaction": "伊芙娜去排轮流供暖。铎兰把那套生活舱接头拆下来，摆到观测员面前。型号、原状都核过，才动手碰箱子自己的线。"
        }
      ]
    },
    "v6_spire_b01": {
      "id": "v6_spire_b01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "救援拖艇从灰塔撤离队列外侧折回来，没带新命令，只带了一副原型号检修架。校样箱移交时，原值班员亲手确认固定方向，然后跟箱子一道登艇，路上接着记温度。",
      "next": "v6_spire_b02"
    },
    "v6_spire_b02": {
      "id": "v6_spire_b02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“救援台现在能看见本舰船位了，范围就是刚才圈的那一块。临时改航线，得再打招呼。”\n“截止日子我挂在舰内值班页上。一季到期，续不续让船上的人自己定。下一季我不替谁签字。”",
      "next": "v6_spire_b03"
    },
    "v6_spire_b03": {
      "id": "v6_spire_b03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "维修那边的回话来得慢，没一句空泛的‘正常’。换过哪个接头、保温层补到哪一处、温度还在怎么走，一条条都写明白了。诺瓦把这些变化逐条贴到本舰记录旁边。",
      "next": "v6_spire_b04"
    },
    "v6_spire_b04": {
      "id": "v6_spire_b04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“他们第一段稳值，跟柜子里最后一段对不上。中间先标缺失。”\n“随箱的人回来，让他照着开盖、搬动的次序讲一遍。光看曲线，我看不出是哪一步变的。”",
      "next": "v6_spire_b05"
    },
    "v6_spire_b05": {
      "id": "v6_spire_b05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "箱子回舰时，外壳上多了一块新保温片，旧片单独装袋退了回来。随箱的观测员把旧片亲手摊在记录机旁，说清中途哪一步开过箱盖，从那里接着往下读。",
      "next": "v6_spire_048"
    },
    "v6_spire_b11": {
      "id": "v6_spire_b11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "生活舱那排暖气切成轮流供电。住外侧的人抱着毯子往内侧公共间挪，走廊里拖鞋声一串接一串。检修台上，铎兰和原值班员守同一只接头，一个报位置，一个照原图核，拆下一件就搁进单独的小盘。",
      "next": "v6_spire_b12"
    },
    "v6_spire_b12": {
      "id": "v6_spire_b12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“慢循环回来了，让它跑。温度再跳，今天这项就停。”\n“生活舱那张温度表，我拿手背估个屋里冷不冷还行，给校样箱验精度指望不上。等箱子自己稳。”",
      "next": "v6_spire_b13"
    },
    "v6_spire_b13": {
      "id": "v6_spire_b13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "夜里换过两次班。箱子的温度不再一路往下掉，仍有一小段来回。观测员把每次反复都画出来，没让铎兰把曲线抹平。盖好的个人接口，没人去碰。",
      "next": "v6_spire_b14"
    },
    "v6_spire_b14": {
      "id": "v6_spire_b14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "quarters",
      "tone": "duty",
      "expression": "serious",
      "text": "“外侧住舱今晚合住，明早换回来。借哪套接头、几时还，贴在门边。”\n“扛不住冷的先调内侧床位。值班空出来我补。告诉大家，毯子带上，慢慢搬。”",
      "next": "v6_spire_b15"
    },
    "v6_spire_b15": {
      "id": "v6_spire_b15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "一昼夜过去，校样箱带着看得见的残余波动回到独立记录机旁。铎兰把借用接头的编号留给下一班，说到港补回同规格备件。渡鸦号错过了原先的离泊窗口。换来的这场修理，旁边从头到尾都站着人。",
      "next": "v6_spire_048"
    },
    "v6_spire_048": {
      "id": "v6_spire_048",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "原值班组、新接任的接收人员，还有渡鸦号的人，围着同一张台子站定。两台读取器各接各的口，谁也没法立刻看见对方的数。校样箱那条旧刻度条压在中间，新打印的纸刻意没把它盖住。",
      "next": "v6_spire_049"
    },
    "v6_spire_049": {
      "id": "v6_spire_049",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“两边各读各的，读完一起翻。重复得上的、只冒过一回的，分开记。”\n“标题先写复测，数等曲线跑完再填。我盯这边，你守另一只读取器。”",
      "next": "v6_spire_050"
    },
    "v6_spire_050": {
      "id": "v6_spire_050",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“角度我来报。转一次，两边各记各的数。”\n“第三个位置救援时被艇身挡过，这回从头走一遍。我在那个角度停住，读稳了再换面。”",
      "next": "v6_spire_051"
    },
    "v6_spire_051": {
      "id": "v6_spire_051",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "地勤把箱子转到第三个位置。两台读取器的曲线同时偏了。原观测员在自己的纸上画了个圈，新接任的那位也搁了笔。两份结果头一回对上，对上的偏偏是那段不合格的偏差。",
      "next": "v6_spire_052"
    },
    "v6_spire_052": {
      "id": "v6_spire_052",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o3_independent_instruments",
      "tone": "duty",
      "expression": "serious",
      "text": "“慢循环救回来了。内胆里的固定件还弯着，得按原尺寸换新，装回去再校准一遍。今天先把三个方向的偏差记全。尺寸量准了，我再去翻件。”",
      "next": "v6_spire_053",
      "variants": [
        {
          "requires": [
            "v6_o3_position_window_accepted"
          ],
          "text": "“原型号架子把温度压稳了，接头和保温层也补好了。里面那块固定件撞弯了，得换同规格的，装回去再校准。三个方向的偏差今天先记全，我按量出来的尺寸找件。”"
        }
      ],
      "presentationScene": "hold"
    },
    "v6_spire_053": {
      "id": "v6_spire_053",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "shot_o3_independent_instruments",
      "tone": "duty",
      "expression": "pensive",
      "text": "“六行找到了！机身撞过固定座。断电那一下，重启后的计数被接在了前头。”\n“数据真读过，只是顺序错位。我在副本里单开一栏，按重启时刻重新对。”",
      "next": "v6_spire_054",
      "presentationScene": "hold"
    },
    "v6_spire_054": {
      "id": "v6_spire_054",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "“完整”两个字被原观测员一笔划掉，笔画拖得发黑。旁边补上断电位置，纸面没揉，责任也没往坏机器上推。改过的原页推到接收人员面前，桌角还压着那只凉透的保温杯。",
      "next": "v6_spire_055"
    },
    "v6_spire_055": {
      "id": "v6_spire_055",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hold",
      "tone": "duty",
      "expression": "pensive",
      "text": "“他为什么按停？我在外头只看见灯变色，没看见他手边那一行。”\n“我想问他，当时怕下一次开机把哪一截盖掉。”",
      "next": "v6_spire_056"
    },
    "v6_spire_056": {
      "id": "v6_spire_056",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“他等到了第一段异常。上面催完整序列，他把手按在停机键上，先保住坏的那一截。”\n“再开一轮就会盖过去。你看见灯变色，就是那一下。我们能查到，靠他留下了这段坏线。”",
      "next": "v6_spire_057"
    },
    "v6_spire_057": {
      "id": "v6_spire_057",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "观测员听完转述，按回笔帽，搓了两下冻僵的手指，抬头问地勤有没有更细的尺。变形的固定件还躺在托盘里，他想再量一遍，差半毫米都不肯签。",
      "next": "v6_spire_058"
    },
    "v6_spire_058": {
      "id": "v6_spire_058",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“细尺给他，原页留在桌上。接收人员可以取副本，原件先让当晚值班的人看完最后一遍。”",
      "next": "v6_spire_059",
      "variants": [
        {
          "requires": [
            "c6_data_certified"
          ],
          "text": "“细尺给他，原页留在桌上。静默壁那份认证副本我们取过，独立签发文件怎么留，我们清楚。接收人员取新副本可以，原件先让当晚值班的人看完最后一遍。”"
        }
      ]
    },
    "v6_spire_059": {
      "id": "v6_spire_059",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“下一轮只查设备和记录。接口帽盖好，人体交舰医。”\n“要追问操作，把原操作员叫到台边，让他指着机器讲。新班次先别排给他们。”",
      "next": "v6_spire_060"
    },
    "v6_spire_060": {
      "id": "v6_spire_060",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "新接收人员自己把备用接口线卷回袋里，搁到最远那张空台。回到仪器旁，照着刚报的角度又测一遍。偏差没变，连小数点后那位都赖在原处。",
      "next": "v6_spire_061"
    },
    "v6_spire_061": {
      "id": "v6_spire_061",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“两份独立数据都齐了。这台单元现在能干多少，报给等开船的人看。”\n“够不着的精度先划掉。服务照这两条线开，驾驶员起航前必须拿到。”",
      "next": "v6_spire_062"
    },
    "v6_spire_062": {
      "id": "v6_spire_062",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“把等这个单元服务的船列出来。能改去别处核的，改线；只能慢速走短段的，发限速单。通知要准，先送到每条船手上。”",
      "next": "v6_spire_063"
    },
    "v6_spire_063": {
      "id": "v6_spire_063",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "主屏切成等服务的船队。排头那条已亮起靠近灯，诺瓦抢在它离开航位前发出暂停说明。说明只写这台校准单元的实际状态，整条航道怎么样，一个字没替它下。",
      "next": "v6_spire_064"
    },
    "v6_spire_064": {
      "id": "v6_spire_064",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“前船收到，正往原位退。它在问今天还能不能走。”\n“两条路的距离我量好了。照刚复测的误差，哪种船能走，这次得报清楚。”",
      "next": "v6_spire_065"
    },
    "v6_spire_065": {
      "id": "v6_spire_065",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“停高精度，等候船送去完好的校准点，多走一段。要在这儿先开，只放小型轻载，本舰陪试。”\n“走哪条都有人多等。你定，我朝队列报方向。”",
      "next": "v6_spire_066"
    },
    "v6_spire_066": {
      "id": "v6_spire_066",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“限定服务，误差范围和载荷上限一起发。超载的先留在原位。”\n“数字我直接送驾驶席。他们照自己的货核完，我再叫第一条。谁的船多重，自己算，别让前船替它扛。”",
      "next": "v6_spire_067"
    },
    "v6_spire_067": {
      "id": "v6_spire_067",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“陪试行，先把两机该换的防护和燃料补齐。灰塔救援艇带回通用姿态罐，按这次救援消耗结，大件维修另算。今天没修好的地方，还是不能拿去硬顶。”",
      "next": "v6_spire_068",
      "variants": [
        {
          "requires": [
            "v6_o3_player_held_tender"
          ],
          "text": "“灰鸢肩部防护罩换下来了，焦掉那件另装袋。两机姿态燃料由救援台按消耗补回，型号、接头都核过。接下来陪航只做测量，那一处不再拿来顶整条船。”"
        },
        {
          "requires": [
            "v6_o3_player_moved_feeder"
          ],
          "text": "“船尾索座还封着，本舰转向慢一点。两机姿态燃料由救援台按消耗补回，型号、接头都核过。再要拖整条船，得换拖艇。今天只陪着测量。”"
        }
      ]
    },
    "v6_spire_068": {
      "id": "v6_spire_068",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "主屏上只剩两份有限方案。一份让等候的船多绕一段，一份让渡鸦号多留一段。原值班组把复测结果压在一条误差线上，笔搁在旁边，等你先挑一件。",
      "next": "v6_spire_069"
    },
    "v6_spire_069": {
      "id": "v6_spire_069",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "损坏的单元能独立复测了，原来的高精度回不来。停掉高精度、送船队转场，还是接一段写明载荷上限的陪航试行？",
      "choices": [
        {
          "id": "v6_o3_suspend_precision",
          "label": "公开本单元失准范围，停掉高精度服务，帮等候船队转去完好的校准点。",
          "next": "v6_spire_c01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o3_precision_suspended",
              "value": true
            }
          ],
          "reaction": "诺瓦把暂停范围发到每条等候船，伊芙娜报出可走的绕行方向。原值班组在单元入口挂上暂停标记。那一段波动没被塞进备注里。"
        },
        {
          "id": "v6_o3_limited_service",
          "label": "只做限定服务。公布误差和载荷上限，渡鸦号陪两条够条件的轻船试行，重船继续等转场。",
          "next": "v6_spire_c11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o3_limited_service",
              "value": true
            }
          ],
          "reaction": "两条轻船退出原队列，各自报货重。诺瓦把限制条件发回驾驶席。两边完整复述过，才准开始试行准备。"
        }
      ]
    },
    "v6_spire_c01": {
      "id": "v6_spire_c01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "暂停标记亮起，等候的船先后改道。有一艘还想靠过来问，值班组把两份独立测量重新摆给它看，又陪它把绕行燃料算完。它盯着那行数看了半晌，掉头走了。",
      "next": "v6_spire_c02"
    },
    "v6_spire_c02": {
      "id": "v6_spire_c02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“完整校准点多一个航段，本舰先陪过去。两条船回去加淡水，补货会晚。”\n“接收港我去通知，卸货位留着。到了再叫岸上开工，别让人空等在雨里。”",
      "next": "v6_spire_c03"
    },
    "v6_spire_c03": {
      "id": "v6_spire_c03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "灰鸢走在队列外侧，夜枭顺着最后一条船航迹逐点核对。旧断架还在远处漂着，像一排没拔掉的坏牙。伊芙娜让队列拉开间距，宁可多绕，别让后船只盯着前船尾灯走。",
      "next": "v6_spire_c04"
    },
    "v6_spire_c04": {
      "id": "v6_spire_c04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "orbit",
      "tone": "duty",
      "expression": "serious",
      "text": "“最后一条到新接收线了。两次自检都过，可以接着走。”\n“外侧标记我开始收。灰鸢还在回来那段，最后这一点给你留着，看见就往这儿靠。”",
      "next": "v6_spire_c05"
    },
    "v6_spire_c05": {
      "id": "v6_spire_c05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "转场完，值班组把暂停标记留在旧单元前。换掉固定件、重新复测之前，它会一直亮着。渡鸦号多跑一趟护送，船队晚一班到港。新安排提前摊在驾驶员眼前，绕多远、等多久，纸上有数。",
      "next": "v6_spire_070"
    },
    "v6_spire_c11": {
      "id": "v6_spire_c11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "灰鸢和夜枭做完补给检查。两条轻船按上限减载，只留核实过的那层货。重船停在原等候线，隔着舷窗看轻船起步，也听每一声修正到底为了什么。",
      "next": "v6_spire_c12",
      "sceneIf": [
        {
          "scene": "shot_o3_limit_service",
          "requires": [
            "v6_o3_limited_service"
          ]
        }
      ],
      "presentationScene": "orbit"
    },
    "v6_spire_c12": {
      "id": "v6_spire_c12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“偏差出来了，方向和先前测的一样。速度压在这一档，先过这个点。”\n“轻船把自己的数报过来，我并排开着看。夜枭报得快，船上那台慢，也得等它把数吐完。”",
      "next": "v6_spire_c13",
      "sceneIf": [
        {
          "scene": "shot_o3_limit_service",
          "requires": [
            "v6_o3_limited_service"
          ]
        }
      ],
      "presentationScene": "bridge"
    },
    "v6_spire_c13": {
      "id": "v6_spire_c13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "第二条轻船在最后一个点读数慢了。薇拉叫停，等接收机重新稳住。船停稳，驾驶员自己报出偏差。渡鸦号接收台收到同一组数，试行才往下走。",
      "next": "v6_spire_c14",
      "sceneIf": [
        {
          "scene": "shot_o3_limit_service",
          "requires": [
            "v6_o3_limited_service"
          ]
        }
      ],
      "presentationScene": "orbit"
    },
    "v6_spire_c14": {
      "id": "v6_spire_c14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "orbit",
      "tone": "duty",
      "expression": "serious",
      "text": "“两条轻船走完了。限制还在，重船继续等转场。”\n“刚才为什么停一回，那段频道我留给后面的人。停在哪儿、等什么，让他们自己听完再决定跟不跟。”",
      "next": "v6_spire_c15"
    },
    "v6_spire_c15": {
      "id": "v6_spire_c15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "试行结果交回值班组。两条轻船的货赶早送出去，重船仍得转去完好校准点。渡鸦号为这小范围服务多守一轮，等另一组人照同样限制接班，才收索离位。",
      "next": "v6_spire_070"
    },
    "v6_spire_070": {
      "id": "v6_spire_070",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "新接收人员登舰，头一样带上船的东西是一只盖好的接口保护帽。他把它放进工具箱，跟退回的备用线搁一处，然后才翻开服务范围。",
      "next": "v6_spire_071",
      "variants": [
        {
          "requires": [
            "v6_o3_position_window_accepted"
          ],
          "text": "新接收人员登舰，先核刚开启、有效期一季的船位共享，确认救援台上没有个人资料。接着把一只盖好的接口保护帽放回工具箱，才打开长期服务范围。"
        },
        {
          "requires": [
            "v6_o3_repaired_aboard"
          ],
          "text": "新接收人员登舰，正碰上生活舱轮流恢复供暖。他先核本舰借给校样箱的接头，确认由救援维修费补回。再放回一只盖好的接口保护帽，才打开长期服务范围。"
        }
      ]
    },
    "v6_spire_071": {
      "id": "v6_spire_071",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“救援、坏件、复测结果放前头。季度检查照这份设备清单来。”\n“操作员那根线收好了。下回仪器再漂，先查坏件。这种修法，得让它接着用。”",
      "next": "v6_spire_072"
    },
    "v6_spire_072": {
      "id": "v6_spire_072",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“陪检我到。原操作员留下还是换岗，听他自己讲。”\n“这四个人刚救回来，舰医没查完，外舱作业先不排。缺的班次挂出来，我去找人补。”",
      "next": "v6_spire_073"
    },
    "v6_spire_073": {
      "id": "v6_spire_073",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“旧保温片都拿回来了，弯掉那件也有尺寸。下回换什么，带上旧件和尺子找我。”\n“一张‘建议全换’拆不出合适的接头。哪件还能顶，哪件真得扔，摆上台看。”",
      "next": "v6_spire_074"
    },
    "v6_spire_074": {
      "id": "v6_spire_074",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“我量的角度都在这儿。问到哪一转，我能指出当时照的是哪一面。”\n“船位按确认范围报。再要别的材料，先告诉我拿去做什么。要问的，我都记在自己那页上。”",
      "next": "v6_spire_075"
    },
    "v6_spire_075": {
      "id": "v6_spire_075",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "新接收人员划掉原印的一项采集范围，留下设备编号和检查位置，请值班组再核。四个人看完各自负责的部分，修订页才交到诺瓦手上。",
      "next": "v6_spire_076"
    },
    "v6_spire_076": {
      "id": "v6_spire_076",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "pensive",
      "text": "“我想继续留在塔里干。催人补曲线的在里面，把异常按停的也在里面。”\n“我要找到发那道命令的地方，再找到能让它停下的人。隔着灰塔骂一个名字，查不到这些。”",
      "next": "v6_spire_077"
    },
    "v6_spire_077": {
      "id": "v6_spire_077",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“你那部分摊开讲。要进哪一处、什么时候必须在场、退出通知交给谁，全写上。”\n“这一页我陪你过完。这回只谈你的工作。船上别的材料，往后放。”",
      "next": "v6_spire_078"
    },
    "v6_spire_078": {
      "id": "v6_spire_078",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "修订页翻到背面，诺瓦先写她希望哪些时候能亲自到场。笔停了一会儿，又补上退出通知交给谁。最后一栏看完，观测卡扣回颈绳，修订页推到桌子中间。",
      "next": "v6_spire_079"
    },
    "v6_spire_079": {
      "id": "v6_spire_079",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "晚饭推迟了一班。餐厅角落摆着一只小小的民邮播放器，地勤把寄来的录音放给同桌听。一群人唱得快慢不一，到结尾还没合到一句上，先有人笑得岔了气，筷子差点掉进汤里。",
      "next": "v6_spire_080"
    },
    "v6_spire_080": {
      "id": "v6_spire_080",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“这段我也唱过。总落后半拍，前面的人教我看嘴型，我越看越晚。”\n“后来他们干脆给我留出那一拍。轮到我再进，倒比拼命追着唱还齐一点。”",
      "next": "v6_spire_081"
    },
    "v6_spire_081": {
      "id": "v6_spire_081",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“就唱你那一拍，听得出来。掉拍掉得像故意留的。”\n“刚才有人把下一段都提前唱了，差的何止你那半拍。来，给我留个喘气的空，我这口面还没下去。”",
      "next": "v6_spire_082"
    },
    "v6_spire_082": {
      "id": "v6_spire_082",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "诺瓦跟着录音哼起来，尾音慢半拍，手里还攥着半块面包。薇拉坐在对面，自己那块一口没咬。等诺瓦收声，她才从另一边把最后一个音接上。",
      "next": "v6_spire_083"
    },
    "v6_spire_083": {
      "id": "v6_spire_083",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“你停的地方我听见了。后面正好空一拍。”\n“再唱一次，这回我跟着你的声音接。面包快凉了，也等这遍唱完再吃。”",
      "next": "v6_spire_084"
    },
    "v6_spire_084": {
      "id": "v6_spire_084",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“行，跟着我这个慢的。铎兰，你先把面咽了再进来。”\n“刚才那一声含含糊糊，我还以为播放器卡了。先别逗我笑，一笑更追不上。”",
      "next": "v6_spire_085"
    },
    "v6_spire_085": {
      "id": "v6_spire_085",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "第二遍还是没唱齐，比头一遍还响，隔壁桌都跟着敲起了饭盒。录音放完，小播放器里剩着底噪，桌边的人各自低头扒饭。薇拉这才咬下手里那块凉透的面包。",
      "next": "v6_spire_086"
    },
    "v6_spire_086": {
      "id": "v6_spire_086",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“下次轮休还听这段。最后一句我差着没接上。”\n“播放器提前借好，挑个大家都吃完的时候放。刚才一边唱一边找面，我筷子都戳偏了。”",
      "next": "v6_spire_087"
    },
    "v6_spire_087": {
      "id": "v6_spire_087",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“那你借播放器，我给诺瓦留座。她那半拍我还想再听。”\n“她要是回得晚，我们先吃，等她坐下再放。唱之前叫我一声，我把手里的东西放下。”",
      "next": "v6_spire_088"
    },
    "v6_spire_088": {
      "id": "v6_spire_088",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "散席后，你和薇拉沿左舷封闭观察廊往回走。窗外是校准艇离开的航灯，玻璃凉得贴手。借来的气瓶还了，四个人各自发过平安短报。她停在能看见最后一盏灯的位置，等它转过弯才继续迈步。",
      "next": "v6_spire_089"
    },
    "v6_spire_089": {
      "id": "v6_spire_089",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“他们回原岗了。刚才看四条平安短报，我想起他按住的那一行。”\n“以后还会有人催着要整齐曲线。他那时敢停手就好了。把不对劲的那段留下，再来找我们。”",
      "next": "v6_spire_090"
    },
    "v6_spire_090": {
      "id": "v6_spire_090",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“联络位置给他们留了。诺瓦也记着那位值班员。”\n“下次亮灯，能找过去就找过去。这回迟了这么久才看见。我记着，往后多看队尾一眼。”",
      "next": "v6_spire_091"
    },
    "v6_spire_091": {
      "id": "v6_spire_091",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "薇拉松开栏杆，掌心在裤缝上蹭了蹭，跟你并肩往住舱走。拐过廊角，她问那只播放器能收在哪一格，明天还想再听一遍。",
      "next": "v6_spire_092"
    },
    "v6_spire_092": {
      "id": "v6_spire_092",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“救援和复测点交完了。下一项长期航权。诺瓦那份设备检查单放最上面，人员条目各人看自己的。”\n“回来叫我。接收人员在舰桥等着，坐下逐项谈，别让他们把话搅成一锅。”",
      "next": "v6_spire_093",
      "variants": [
        {
          "requires": [
            "v6_o3_precision_suspended"
          ],
          "text": "“船队转过去了。旧单元的高精度先停着，换件、复测以后再开。”\n“接收方来谈长期航权。诺瓦把设备检查单摆最上面。多出来那段护送也记上，油和工时算在本舰头上。”"
        },
        {
          "requires": [
            "v6_o3_limited_service"
          ],
          "text": "“下一班接住限定了，本舰多守这一轮到此结束。重船照旧去完好的校准点。”\n“接收方等着谈长期航权。先过诺瓦的检查单，再让各人看自己的条目。回来就在舰桥办。”"
        }
      ]
    },
    "v6_spire_093": {
      "id": "v6_spire_093",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "回到舰桥，原值班员留下的断铅封进透明小袋，跟新修订页摆在一侧。铎兰把工具箱挪到桌角，箱底磕出一声闷响，给要看实物的人腾出地方。",
      "next": "v6_spire_094"
    },
    "v6_spire_094": {
      "id": "v6_spire_094",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“附件三拿过来。我从刚才那两条复测线问起。能签的当场签，含糊的现场改。”\n“以前公开的还搁原处。今天这只单元怎么修、能修到哪一步，另铺开谈。”",
      "next": "v6_spire_095",
      "variants": [
        {
          "requires": [
            "fx_records_public"
          ],
          "text": "“桥上发出去的完整原始记录照旧公开。那一整份已经在外面，这次合作的附件不改页数。”\n“新添的是坏单元的救援、复测和服务精度。附件三翻开，从这些新结果谈。”"
        },
        {
          "requires": [
            "nova_report_public"
          ],
          "text": "“静默壁那份公开报告还在原频道。今天的单元复测另开一份。”\n“现在谈设备检查和长期航权，旧报告保持原样。附件三递过来，我先看他们这回又添了哪几行。”"
        }
      ]
    },
    "v6_spire_095": {
      "id": "v6_spire_095",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“我那页给我。先圈这几行：船位报到哪一段，哪天停，哪些问题可以不答。”\n“等对面坐下，我拿着这页问。记不清的当场翻，省得隔一份副本来回传话。”",
      "next": "v6_spire_096"
    },
    "v6_spire_096": {
      "id": "v6_spire_096",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "诺瓦递过去单独的一页，设备检查附件留在自己手边。舰桥门外，归还的工具一件件装回柜子。冷下来的检修台亮着两盏低热灯，门缝漏进来的风把页角掀得一下一下响。",
      "next": "fx_p_01"
    },
    "v6_together_001": {
      "id": "v6_together_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "三方都收到渡鸦号暂不入列的答复。原本留的通道开始收窄：联合护航舰往里侧移，灰塔接收艇停在另一边，赤垣拖船守着外缘。每一家都在等你先说往哪儿走。",
      "next": "v6_together_002"
    },
    "v6_together_002": {
      "id": "v6_together_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“他们换了问法。现在追着问设备归谁管、维护谁说了算。公开过的资料还在外面，新的接收请求又顶到屏幕上。”\n“三边都等回话。原答复我先挂着，看哪边先松口改条件。”",
      "next": "v6_together_003"
    },
    "v6_together_003": {
      "id": "v6_together_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先退出中间，走外侧低速道。两机守两边，各看一段。”\n“靠近就报，等我认清方向再动。都在抢航位，炮位先稳住。”",
      "next": "v6_together_004"
    },
    "v6_together_004": {
      "id": "v6_together_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“速度压到随时能停。铎兰，报现有能用的牵引点，后面的动作只用它们。封停的地方不加负荷，谁也别逞能。”",
      "next": "v6_together_005"
    },
    "v6_together_005": {
      "id": "v6_together_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“船尾两个点，左右各一。灰鸢的回收架也看过，短索挂得上。”\n“夜枭左手只管递接头，右臂看路。手里就这两台，磕坏了连个顶班的都找不出来。给它们留点余地，也给我留条活路。”",
      "next": "v6_together_006"
    },
    "v6_together_006": {
      "id": "v6_together_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号退到外缘，舰背一寸寸滑出三组测距光。灰鸢顶在前侧，夜枭压在后侧，两台机之间空出一大段。旁观者的雷达上，两条航迹清清楚楚，谁也别想混。",
      "next": "v6_together_007"
    },
    "v6_together_007": {
      "id": "v6_together_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“外侧有船求救。旧货架卡住船首，推进器还亮着，动不了。”\n“民用短频叫到现在，三方主频道没人接。位置发你，补给船，舱里有人。”",
      "next": "v6_together_008"
    },
    "v6_together_008": {
      "id": "v6_together_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“临时改道的补给船，三份接收单上都没有它。刚才大频道围着我们吵，它那边已经试了好几回。”\n“越拽卡得越死，船尾还在动。再让它自己加推，断梁会往装卸口里挤得更深。”",
      "next": "v6_together_009"
    },
    "v6_together_009": {
      "id": "v6_together_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "补给船尾喷口在旧架间忽明忽暗。断梁咬进侧面装卸口，舱里有人拿布堵漏光。另一只手伸出观察窗，朝同一个方向一遍遍指，指得指节发白。",
      "next": "v6_together_010"
    },
    "v6_together_010": {
      "id": "v6_together_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“灰鸢靠过去看卡点，夜枭盯住回收路线，渡鸦号停外侧。”\n“先把它带出这堆东西。那三家怎么喊，等会儿再说。”",
      "next": "v6_together_011"
    },
    "v6_together_011": {
      "id": "v6_together_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“救援位置发三边，带上补给船识别，写清楚舱里有人。”\n“我们从外侧接，回收通道空出来。新来的船先等着，别挤到它船尾。”",
      "next": "v6_together_012"
    },
    "v6_together_012": {
      "id": "v6_together_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "keating",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“联合两条留内线。补给船的识别先给我，我转到管制席。”\n“你们要自己走，这段救援航迹就留着。有人问起改位原因，我照现场报。”",
      "next": "v6_together_013"
    },
    "v6_together_013": {
      "id": "v6_together_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o4_supply_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "内线护航舰减速，灰鸢总算能从断梁底下靠过去。装卸口里堆着三只挤坏的周转箱。梁没刺进舱里，顺着原来卡住的方向慢慢拉开，船体还保得住。",
      "next": "v6_together_014",
      "presentationScene": "battle"
    },
    "v6_together_014": {
      "id": "v6_together_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o4_supply_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“两处窄口。近处我给灰鸢标了，远处看本舰外摄像机。”\n“先叫补给船只保姿态。它再乱加推，船尾会扫进第二处，那里转不开。”",
      "next": "v6_together_015",
      "presentationScene": "battle"
    },
    "v6_together_015": {
      "id": "v6_together_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o4_supply_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“梁一松，船就往外滑。灰鸢拖，腿部制动得一直顶住；本舰拖，船尾索座吃一次斜拉。”\n“谁牵，另一边就守路。看哪套吃得住这一回力。腿上的制动片就那几片，烧穿了没处换，修理账我来记。”",
      "next": "v6_together_016",
      "presentationScene": "battle"
    },
    "v6_together_016": {
      "id": "v6_together_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "shot_o4_supply_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“补给船收住推力了，只保姿态。现在定牵引这一步。”\n“夜枭盯两处窄口。后面舰艇的动向，有人报就行。先把这条船带出来。”",
      "next": "v6_together_017",
      "presentationScene": "battle"
    },
    "v6_together_017": {
      "id": "v6_together_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o4_supply_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "补给船内灯换成长亮。舱里的人找到能固定自己的地方。灰鸢和渡鸦号各有一条索能接过去。夜枭悬在两条路之间，等你点一条。",
      "next": "v6_together_018",
      "presentationScene": "battle"
    },
    "v6_together_018": {
      "id": "v6_together_018",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o4_supply_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "断架能拔出来，两条路各有代价：灰鸢牵引，机体得连续制动；渡鸦号牵引，母舰得吃下斜向负荷。另一边负责守标好的回收路线。",
      "choices": [
        {
          "id": "v6_o4_mecha_tow",
          "label": "灰鸢接短索，本舰守外侧，夜枭逐段报角度。",
          "next": "v6_together_a01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_mecha_towed",
              "value": true
            }
          ],
          "reaction": "灰鸢把短索扣上补给船原有的承力框。夜枭左手扶着索头，等你确认卸力才退开。渡鸦号停在外侧，用整段船身替回收路挡住。"
        },
        {
          "id": "v6_o4_carrier_tow",
          "label": "渡鸦号接主索，灰鸢先清回收路线，夜枭盯船尾。",
          "next": "v6_together_a11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_carrier_towed",
              "value": true
            }
          ],
          "reaction": "夜枭把主索送到承力框，渡鸦号慢慢拉直。灰鸢沿回收路先走一遍，把会擦到补给船尾的碎架挪开。"
        }
      ],
      "presentationScene": "battle"
    },
    "v6_together_a01": {
      "id": "v6_together_a01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢向后收推力，短索一声绷直，卡在装卸口的梁松了一指。你停住，等船上亮长灯确认舱内没变，才照夜枭报的角度继续拉。",
      "next": "v6_together_a02"
    },
    "v6_together_a02": {
      "id": "v6_together_a02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“梁出来一半，船尾在摆，先停。我把下一段窄口标出来。”\n“好，沿左边这条线，距离够，慢慢带过去。”",
      "next": "v6_together_a03"
    },
    "v6_together_a03": {
      "id": "v6_together_a03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "断梁从装卸口滑出来，补给船猛地向前漂了一截。灰鸢两腿制动同时吃力，机体在索后偏了半个角度。你松一点索，把多出来的速度交给更长的回收距离消化。",
      "next": "v6_together_a04"
    },
    "v6_together_a04": {
      "id": "v6_together_a04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“制动到温了，照刚才的松法继续。出了窄口把索交给本舰，别让灰鸢硬刹。”\n“衬片冒焦味了，这套得换。今天第二条船接不了，我先给机库报上，腾台架。”",
      "next": "v6_together_a05"
    },
    "v6_together_a05": {
      "id": "v6_together_a05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "补给船穿过第二段窄口，渡鸦号接住它逐渐稳下来的航向。灰鸢卸下短索，腿部告警还亮着。你让机体沿原路慢慢回收，没再用一次急刹证明自己还能飞。",
      "next": "v6_together_019"
    },
    "v6_together_a11": {
      "id": "v6_together_a11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号主索拉直的时候，近处那段碎架已经被灰鸢推到外侧。补给船沿主索一点点滑出，断梁还在装卸口里摩擦，碎屑每落一块，夜枭的镜头就跟一块。",
      "next": "v6_together_a12"
    },
    "v6_together_a12": {
      "id": "v6_together_a12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“补给船尾往右摆！本舰收左侧姿态，把它带回两索中间。”\n“后面我看着，窄口还没到，先在这里修角度。等我说过，再往前带。”",
      "next": "v6_together_a13"
    },
    "v6_together_a13": {
      "id": "v6_together_a13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "船尾牵引座震了一下，支撑肋向内让了几毫米。补给船角度被扶正，旧梁从装卸口退出，载荷全砸在渡鸦号那一处索座上。舱壁传来一声闷响。",
      "next": "v6_together_a14"
    },
    "v6_together_a14": {
      "id": "v6_together_a14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“本舰保持，过窄口再卸。地勤现在撤出船尾检修格，隔断外看读数。”\n“灰鸢清最后那块碎架。索上还吃着力，等我报卸开，再回原位。”",
      "next": "v6_together_a15"
    },
    "v6_together_a15": {
      "id": "v6_together_a15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "补给船完整滑出旧架，渡鸦号缓缓卸力。船尾检修格里多出一条新裂的涂层线。铎兰没当场拍胸脯说没事，只封停这个牵引点，安排到港拆开内侧支撑看一遍。",
      "next": "v6_together_019"
    },
    "v6_together_019": {
      "id": "v6_together_019",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "补给船恢复低速推进。舱里人撤下堵漏布，检查一遍，又塞回原处。船长在民用频道说愿拿一部分货当报酬，嗓子哑得厉害。每说两句就停一下，像怕渡鸦号下一句就是‘自己保重’。",
      "next": "v6_together_020"
    },
    "v6_together_020": {
      "id": "v6_together_020",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“到安全航位再谈钱。先报还能走多远，带着这些漏点能不能保住姿态。”\n“跟着本舰去港外，我们按你的速度走。”",
      "next": "v6_together_021"
    },
    "v6_together_021": {
      "id": "v6_together_021",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“三边都记全了位置。外侧还开着。他们还在问设备归属，暂时没往这条路挤。”\n“补给船在我们后面。谁再跟进来，我就把它的船尾位置再报一遍。”",
      "next": "v6_together_022"
    },
    "v6_together_022": {
      "id": "v6_together_022",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“补给船低速航路照原样广播。灰鸢回收，夜枭把最后一段带完再回来。”\n“两机这轮到这儿，停稳了下舱。剩下的话回舰再说。”",
      "next": "v6_together_023"
    },
    "v6_together_023": {
      "id": "v6_together_023",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“最后一段到头了。补给船自己报过两回位置。”\n“我留了两枚临时反光标，给后面的船看。借的是民用标记，回收位置也一并报上去了。”",
      "next": "v6_together_024"
    },
    "v6_together_024": {
      "id": "v6_together_024",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "渡鸦号带着补给船进了较远安全航位。三家舰艇各自咬在通道外侧，谁也没发保护承诺，谁也没立刻追上来开火。刚清出来的回收路上，只剩两枚反光标一明一暗。",
      "next": "v6_together_025",
      "variants": [
        {
          "requires": [
            "c2_hd_dark"
          ],
          "text": "渡鸦号带着补给船进了较远安全航位。灰鸢回收架上的反光标，薇拉一个一个点过。她说这回比死航线那只罐头灯亮得久。三家舰艇各停在通道外侧，没人替本舰承诺后头的路。你们照着看得见的参照，继续往前走。"
        }
      ]
    },
    "v6_together_025": {
      "id": "v6_together_025",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“停稳再开舱。坏的地方先绑红条，工具放台上，我一件件点。”\n“自己能修的今晚拆，要借坞里设备的等靠港。指着这些家伙挣钱呢，哪儿还发烫，总得摸清了再接下一单。”",
      "next": "v6_together_026"
    },
    "v6_together_026": {
      "id": "v6_together_026",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "地勤把借出去的索一段段收回来。补给船的船员也过来搭手，有人以为搬两圈就算抵了工钱。铎兰摆摆手，让他先去查自己船上的漏点，自己拎起最后一圈沉甸甸的索上架。",
      "next": "v6_together_027"
    },
    "v6_together_027": {
      "id": "v6_together_027",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“听见补给船呼救的时候，回去的路我已经量完了。转过去只多两段要重算。”\n“我想先救它。绕开的地方能一段一段报。原来的问题，等人出来再接着答。”",
      "next": "v6_together_028"
    },
    "v6_together_028": {
      "id": "v6_together_028",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "duty",
      "expression": "warm",
      "text": "“那两段你报得准，灰鸢一接上就能往外带。”\n“以后碰上卡在旁边的船，你也这么叫我。三边的信我来接，我们腾出手，把眼前这一段做完。”",
      "next": "v6_together_029"
    },
    "v6_together_029": {
      "id": "v6_together_029",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "最后一道保险扣按回去，薇拉的指腹在上面多压了一息。铎兰在另一头喊人送检修灯。灯亮稳了，她才拎起头盔，跟你一道出机库。",
      "next": "v6_together_030"
    },
    "v6_together_030": {
      "id": "v6_together_030",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“救援那段已经发给三边。他们接着问设备到底交给谁。”\n“回检修区吧。座上还接着什么，盒里存着什么，摆开来再回这封信。”",
      "next": "v6_together_031"
    },
    "v6_together_031": {
      "id": "v6_together_031",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“坞位、药品、配给，往后都得自己找。欠缺的我先列出来，你们报能接的岗位和班次。”\n“留下干什么、歇多久，各人自己说。今天这趟救完，往后的日子还得排开。”",
      "next": "v6_together_032"
    },
    "v6_together_032": {
      "id": "v6_together_032",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“机修我接。能修到哪儿，看这双手和柜里那点料。最底层的备件留公用，借走的我追着收。”\n“欠人的工时得大家排。我一个人拧到明年，螺丝没拧完，腰先直不起来。”",
      "next": "v6_together_033"
    },
    "v6_together_033": {
      "id": "v6_together_033",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“记录副本我留着。公开过的照旧，私人那几页按原来的权限走。”\n“后面问工作的，我能转话。问谁住哪儿、休息去哪儿，我直接找本人来答，省得传来传去走了样。”",
      "next": "v6_together_034"
    },
    "v6_together_034": {
      "id": "v6_together_034",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“我想接着飞夜枭。轮休也给我留着，我有想去的地方。”\n“口令按刚才定的办法处理。写入针座是船上另一套设备，我们去看那边。口令这一页先照原样收好。”",
      "next": "v6_together_035"
    },
    "v6_together_035": {
      "id": "v6_together_035",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“轮休和岗位分开排。哪天想换个去处，当面叫我一声。”\n“先去看设备。我想看看针座和托盘，再定拆还是封。以前写过几回，照旧记录留着。”",
      "next": "v6_together_036"
    },
    "v6_together_036": {
      "id": "v6_together_036",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "检修灯在干管旁亮起，灯罩上缠着一圈黄胶带。反应堆主回路隔在栅栏后头。铎兰把停用的操作座和拆下件托盘推到灯下，磨旧的编号转向你们。",
      "next": "v6_together_037"
    },
    "v6_together_037": {
      "id": "v6_together_037",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“先对编号。座上的、托盘里的，一个一个来。旧作业记录搁这儿，断面照原来的看。”\n“还接着的我指给你们。今天摆的是拆和封的工具，下一次写入不在今天准备。”",
      "next": "v6_together_038"
    },
    "v6_together_038": {
      "id": "v6_together_038",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“只读显示和航道记录都留着。相机我对准针座，先拍热痕，再拍还接着的位置。”\n“旧编号我在旁边念。你指到哪一件，我就让它停在画面里。”",
      "next": "v6_together_039"
    },
    "v6_together_039": {
      "id": "v6_together_039",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "reactor",
      "tone": "duty",
      "expression": "pensive",
      "text": "“我站接口这边，灯给我留着。标记和连接在哪儿，我想看清楚。”\n“做完再让我读一遍。记录得还调得出来，写入那边停没停，我也要看见。”",
      "next": "v6_together_040"
    },
    "v6_together_040": {
      "id": "v6_together_040",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "检修台四周被伊芙娜清空，每个人站的位置都能看清零件。铎兰指完操作座，又点旁边的托盘。诺瓦对着旧记录逐项核，笔尖在纸上戳出小坑。",
      "next": "v6_together_041"
    },
    "v6_together_041": {
      "id": "v6_together_041",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“操作座在这儿，拆下的件在旁边。还接着的位置我指给你们看。旧作业记录在手边。今天不接新控制板，只做停机处置。”",
      "next": "v6_together_042",
      "onEnterIf": [
        {
          "requires": [
            "ev6_terminal_dismantled"
          ],
          "forbids": [
            "v6_o4_inspection_done"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_found_dismantled",
              "value": true
            },
            {
              "type": "flag",
              "key": "v6_o4_inspection_done",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "ev6_terminal_sealed"
          ],
          "forbids": [
            "v6_o4_inspection_done",
            "ev6_terminal_dismantled"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_found_sealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "v6_o4_inspection_done",
              "value": true
            }
          ]
        },
        {
          "forbids": [
            "v6_o4_inspection_done"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_found_unsealed",
              "value": true
            },
            {
              "type": "flag",
              "key": "v6_o4_inspection_done",
              "value": true
            }
          ]
        }
      ],
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "“针路和授权连接都拆下来了，空位在这儿。旧号在托盘这两组件上。”\n“再选拆，就核号、分开放。选封，就两组各自盖盒，交保管人。只读口还在这边。”"
        },
        {
          "requires": [
            "v6_o4_found_sealed"
          ],
          "text": "“这是原来的机械封座，只读口在外边。封套底下还留着针路。”\n“要拆就开外封，把残存连接退下来。要封就留住这道封座，解除工具交出去。先看封套，别把它当成烧坏的断面。”"
        }
      ]
    },
    "v6_together_042": {
      "id": "v6_together_042",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“留封座，解除工具交出去，下次要到场的保管人写明白。拆除，就把针和授权连接分放，交两处。”\n“收东西一盒一盒点，点完各自带走。这张台上只留原座和只读口。”",
      "next": "v6_together_043"
    },
    "v6_together_043": {
      "id": "v6_together_043",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“矿站一份，船上一份。处置页我分别给他们，只读口留给值班用。”\n“开箱查原件照这个约定。真要重建写入，另谈。一次开箱签字，办不了那件事。”",
      "next": "v6_together_044"
    },
    "v6_together_044": {
      "id": "v6_together_044",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“以后要改，先摆到我们面前：准备装什么，谁来做。我想跟今天一样看得见。”\n“夜枭的班我接着上，轮休照刚才排。箱子怎么处理，别再混成给谁添的一项任务。”",
      "next": "v6_together_045"
    },
    "v6_together_045": {
      "id": "v6_together_045",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“灯往座里打。我在这儿盯着，拆完再叫外面的保管人进来，站同一个位置看一遍。少一道手续都不算完。”",
      "next": "v6_together_046"
    },
    "v6_together_046": {
      "id": "v6_together_046",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "铎兰把工具一字排开在灯下，伸手就够得着。托盘垫着厚布，另一头摆封存盒和保管确认页，两只盒盖都翻开了，封签空着。",
      "next": "v6_together_047"
    },
    "v6_together_047": {
      "id": "v6_together_047",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "操作座和托盘里的零件摆齐了。拆，核对针路和授权连接，分开放；封，只读口留在外面，解除工具交保管人。今晚手一落，往后谁能再写进这只单元，就看这一步。",
      "choices": [
        {
          "id": "v6_o4_choose_disassembly",
          "label": "拆掉写入针路和授权连接，部件分开放；原先拆下的逐件核过。",
          "next": "v6_together_b01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_chose_disassembly",
              "value": true
            }
          ],
          "reaction": "铎兰把分置托盘拖近，让你和薇拉都看得见操作座。诺瓦照现状逐件点名，记完再动还连着的部分。"
        },
        {
          "id": "v6_o4_choose_seal",
          "label": "保留只读和记录，原座或散件都封好，解除工具交出去共同保管。",
          "next": "v6_together_b11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_chose_seal_custody",
              "value": true
            }
          ],
          "reaction": "伊芙娜把封存盒挪到台面另一侧，封签先空着。铎兰核对机械封座和只读口，诺瓦在盒外写明：开封要同时通知两处保管人。"
        }
      ]
    },
    "v6_together_b01": {
      "id": "v6_together_b01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "铎兰先确认供电隔离，才揭开旧防护。针路还卡在座上，从连接端一段段退出来。每退一处，他停手让你们看清空位。薇拉站在灯旁，抬手将挡住视线的布角翻到外侧。",
      "next": "v6_together_b02",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "铎兰指过原座上的空位，又打开托盘，把旧编号重新对了一遍。针路和授权连接分成两组交到保管人手里，两只盒子各占桌边一侧。"
        },
        {
          "requires": [
            "v6_o4_found_sealed"
          ],
          "text": "铎兰确认断电，剪开旧封签，取下外封套。停用座里的针路露了出来。还在座上的连接从机械端一段段退出，退一处就停，让你们看空出来的位置。没有通电，没加任何替代件。"
        }
      ]
    },
    "v6_together_b02": {
      "id": "v6_together_b02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“两处空位，先别动。退下来的件按原样摆回去，旧号、划痕都留着。”\n“想查这一航次用了哪组针？翻盒子。两组分开放，今天这张台不复装。”",
      "next": "v6_together_b03",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "“空位、旧断面、记录，三样对得上，件也齐。今天添的是去处和调阅办法，哪天拆的还是哪天。”\n“两只盒子的旧封签收好。下回开箱，对上这张旧页，一眼就清楚。”"
        }
      ]
    },
    "v6_together_b03": {
      "id": "v6_together_b03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "最后一段授权连接退出操作座。铎兰接过来，单独搁进第二只托盘。针路、连接件、外壳各归各位。写入那侧的空孔敞在灯下，只读显示留在另一边，数据还亮着。",
      "next": "v6_together_b04",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "针路和授权连接分装进两只独立保管盒。原操作座搬到灯下，空位拍了整张照片，防尘盖扣回去。"
        }
      ]
    },
    "v6_together_b04": {
      "id": "v6_together_b04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“空位看清了，写入连接已经离座。换旁边的只读口，再试一次。”\n“先调航迹，再看校样。读数得留着，这条船以后还得靠它跑。”",
      "next": "v6_together_b05"
    },
    "v6_together_b05": {
      "id": "v6_together_b05",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "只读口调出救补给船时的航迹，写入使能始终没有出现。同一页接到诺瓦的独立记录器上。伊芙娜指着拆下的件，把去向又核了一遍，朝铎兰点了一下头。两只托盘分别扣盖。",
      "next": "v6_together_b06"
    },
    "v6_together_b06": {
      "id": "v6_together_b06",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“空座留在本舰。两组部件分开交接，谁调阅、谁开箱，记名字，记时间。”\n“以后要重建，另开一次公开讨论。今天交出去的，只有拆下来的原件。”",
      "next": "v6_together_048",
      "onEnter": [
        {
          "type": "flag",
          "key": "v6_o4_disassembly_confirmed",
          "value": true
        },
        {
          "type": "flag",
          "key": "v6_o4_disposition_done",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_terminal_sealed",
          "value": false
        }
      ],
      "onEnterIf": [
        {
          "forbids": [
            "ev6_terminal_dismantled"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_dismantled",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": false
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        },
        {
          "requires": [
            "ev6_terminal_dismantled"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_together_b11": {
      "id": "v6_together_b11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "只读口留在外侧。铎兰顺着写入那一边摸查机械封座，缺的外封套补齐、按实，停机状态的机械指示确认锁死。解除工具撤出台面。",
      "next": "v6_together_b12",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "铎兰点过原操作座的空位，防尘盖扣好。托盘里两组散件分装进保管盒，盒外各贴旧编号。只读显示全程没动。"
        },
        {
          "requires": [
            "v6_o4_found_sealed"
          ],
          "text": "原机械封座查了一遍，旧封签、完成日期原样留着，外头补上共同核验用的封套。只读口仍在外侧，机械解除工具收进小盒。"
        }
      ]
    },
    "v6_together_b12": {
      "id": "v6_together_b12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“封好了。只读口在外头。看这两处：封座一道标记，外封套一道标记。”\n“下回开箱，先看它们。哪道被人碰过，印记上跑不掉。”",
      "next": "v6_together_b13",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "“封的是托盘里那两组散件，原座还空着。盒外写了去处，查件按旧号找。”\n“开箱只看原件，想装回去？另谈。别拿一张开箱页当许可。”"
        }
      ]
    },
    "v6_together_b13": {
      "id": "v6_together_b13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "机械解除工具装进单独小盒，交到随后登舰的矿站保管人手里。船方留下同一封座的核验件。两边当面说定：开箱先通知对方，重建写入能力另议，不能拿一次开箱检查当同意。",
      "next": "v6_together_b14",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "两组散件的开箱工具，船方和矿站保管人各拿一半。旧编号核过，约定调阅时互相通知。原座没添新连接，只读口归船上值班人员用。"
        }
      ]
    },
    "v6_together_b14": {
      "id": "v6_together_b14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“航迹调得出来，写入使能没开。保管盒已经交出去，船方核验件在中尉那儿。”\n“下次再查，两边人叫齐，照旧号一起看。”",
      "next": "v6_together_b15",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "“航迹能读，座上还是旧空位。两盒散件封好了。”\n“谁开箱，先通知另一边；人到齐，再核号。这次读出的页我留在旁边，回头对得上。”"
        }
      ]
    },
    "v6_together_b15": {
      "id": "v6_together_b15",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "解除工具去向、现场读数，记进同一条记录。原封座上的旧标记还看得清。铎兰把不用换的部件一件件归位，工具收走。反应堆主回路照常运行，指示灯连闪都没闪。",
      "next": "v6_together_b16",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "散件去向、空座照片，记进同一条记录，原拆除页夹在旁边。铎兰收工具，保管人接过两只封好的盒子。"
        }
      ]
    },
    "v6_together_b16": {
      "id": "v6_together_b16",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“封存点交完毕。只读、原记录留舰；解除工具交外部保管人，共同核验。”\n“旧完成日期照旧。今天谁到场、几点签收，添在下一行。”",
      "next": "v6_together_048",
      "variants": [
        {
          "requires": [
            "v6_o4_found_dismantled"
          ],
          "text": "“两处保管人都点过，散件盒各自收好；只读、历史记录留舰。”\n“原来拆除那页照旧，今天点交另添一页。收工，把灯挪出去。”"
        }
      ],
      "onEnter": [
        {
          "type": "flag",
          "key": "v6_o4_seal_custody_confirmed",
          "value": true
        },
        {
          "type": "flag",
          "key": "v6_o4_disposition_done",
          "value": true
        }
      ],
      "onEnterIf": [
        {
          "requires": [
            "ev6_terminal_dismantled"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
              "value": false
            },
            {
              "type": "flag",
              "key": "bridge_write_disabled",
              "value": true
            }
          ]
        },
        {
          "forbids": [
            "ev6_terminal_dismantled"
          ],
          "effects": [
            {
              "type": "flag",
              "key": "ev6_terminal_sealed",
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
    "v6_together_048": {
      "id": "v6_together_048",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "检修灯收走一盏，台面暗下一角。操作座、保管盒、拆下件各自归位，桌边让出一条过道。薇拉最后看了一眼只读显示，伸手关掉调阅页，跟上你们。",
      "next": "v6_together_049"
    },
    "v6_together_049": {
      "id": "v6_together_049",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“处置页三边各一份，矿站留现场核验副本。旧公开资料归旧档，个人文件权限谁也不动。”\n“新增的只有几张现场照片和点交页。日期接在后面，往后谁翻记录，都翻得到。”",
      "next": "v6_together_050"
    },
    "v6_together_050": {
      "id": "v6_together_050",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "reactor",
      "tone": "duty",
      "expression": "pensive",
      "text": "“地方腾出来了，检修箱归位。这几把家伙还得接着养咱们，坏一件，明天就少接一份活。”\n“欠修的先记账。能用的擦干净收好，我还指望它们争口饭呢。”",
      "next": "v6_together_051"
    },
    "v6_together_051": {
      "id": "v6_together_051",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“要修什么，拉张单子出来，按船况能做的接。”\n“补给船这趟照明码工价谈。它求救时许的那批货先划掉，人慌时答应的价，不算数。”",
      "next": "v6_together_052",
      "variants": [
        {
          "requires": [
            "deal_refused_alone"
          ],
          "text": "“归港那次拒了保护条件，往后自己找活，这账我们认。先把欠修列清。”\n“补给船救援按明码工价走，求救时慌着许的货划掉。该收的工钱，另开一张单。”"
        }
      ]
    },
    "v6_together_052": {
      "id": "v6_together_052",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“货主答应港外见。它先补漏，我们先查受力位置。”\n“三边暂时不催进指定接收位，坞位自己掏钱找。我去问，能接渡鸦号的先记下。”",
      "next": "v6_together_053"
    },
    "v6_together_053": {
      "id": "v6_together_053",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "航路图上能走的线只剩几条，旁边干干净净，没有保护人的标记。铎兰圈出几处有旧式船坞的港，想了想，又把圈改成了问号。尺寸、空位，都得等对面点头，才算有地方落。",
      "next": "v6_together_054"
    },
    "v6_together_054": {
      "id": "v6_together_054",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "pensive",
      "text": "“从前拿到任务，停哪儿都定好了。现在得一个个问，问完了，可能还是空。”\n“这封信我想自己发。诺瓦，你先带我过一遍，下回我知道该找谁。”",
      "next": "v6_together_055"
    },
    "v6_together_055": {
      "id": "v6_together_055",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "warm",
      "text": "“好，收件人填这里。船况这几项先报，别的见面再谈。”\n“你读一遍，哪格不对就问。我坐旁边，回信来了也归你拆。”",
      "next": "v6_together_056"
    },
    "v6_together_056": {
      "id": "v6_together_056",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "薇拉在临时联络席坐下，把港口要的船长、吃水、停泊条件从头读一遍。读到‘吃水’那一栏，手指停住，问诺瓦这表是不是直接从海面泊位沿用来的。得到确认，她提笔补上载舰着陆平台的尺寸。",
      "next": "v6_together_057"
    },
    "v6_together_057": {
      "id": "v6_together_057",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“海面船的表格。光填吃水，人家照样不知道我们往哪儿落。”\n“舰体长四百二十米，支撑位置、船况，我都补上了。等平台回图，能接哪格，照图问。”",
      "next": "v6_together_058"
    },
    "v6_together_058": {
      "id": "v6_together_058",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "回话没批，先甩来一张平台旧照片，角上标出两处正在修的地面。薇拉把铎兰叫过来一起看，圈掉会碰支撑的位置，把问题一条条写细，发回去。",
      "next": "v6_together_059"
    },
    "v6_together_059": {
      "id": "v6_together_059",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“看明白了，停南边那格。外侧留一条给人走，磨坏的支撑面叫他们先垫平。”\n“回话到了再降。四百二十米的船压到头顶，可没法像推板车那样喊人让让。”",
      "next": "v6_together_060"
    },
    "v6_together_060": {
      "id": "v6_together_060",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“泊位接得下，临时自费。两机锁回挂架，各岗准备下降。”\n“落稳先卸救援器材，热处隔离，铎兰接着查。工作衫腾出手再换，先把船放稳。”",
      "next": "v6_together_061"
    },
    "v6_together_061": {
      "id": "v6_together_061",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "planet_approach",
      "tone": "duty",
      "expression": "neutral",
      "text": "云层裂开，沧澜的蓝海从底下露出来，一颗苍白的卫星孤零零挂在远处。渡鸦号沿确认过的路线下降，三枚尾喷依次收低，把镜面一样的海面压出一圈暗纹。",
      "next": "v6_together_landing"
    },
    "v6_together_062": {
      "id": "v6_together_062",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "补给船的货主缩在平台外的雨棚下，裤脚湿到膝盖，手里攥着那份卷了边的漏点清单。先问船修得怎么样，才把救援账单摊开，一项项对：用了多少索，多少人手，哪一段牵引。",
      "next": "v6_together_063"
    },
    "v6_together_063": {
      "id": "v6_together_063",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“先划掉求救时许的那批货。照这趟实际用了多少索、多少人手结账。”\n“我们自己的船也要修。能借的工具、能出的人手，拿来抵工时；要现钱的另列，算到两边都清楚。”",
      "next": "v6_together_064"
    },
    "v6_together_064": {
      "id": "v6_together_064",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "货主提笔，把旁边那一大笔‘额外谢礼’划掉，改成泊位工具和几班装卸人手。铎兰挨个摸过那些工具，掂了掂分量，确认够用，这才把本舰真缺的几项圈出来。",
      "next": "v6_together_065"
    },
    "v6_together_065": {
      "id": "v6_together_065",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“工具和人手能抵一截，大修的钱还差着。港里放了两份短工：近岸拆拖架，送商船过短段。”\n“先挑船况够得上的。修船、吃饭都打这里出。我看看哪套家伙还闲着。”",
      "next": "v6_together_066"
    },
    "v6_together_066": {
      "id": "v6_together_066",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“近岸钱少，今晚就能开工，几个人轮着去。护送给得厚些，要三天，夜班拆开。”\n“工价都问过，照着公开那份。我们挣领航和干活的钱，通道照常给船走。”",
      "next": "v6_together_067"
    },
    "v6_together_067": {
      "id": "v6_together_067",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“先恢复基本防护和可用牵引，大修坞期往后排。”\n“热过、吃过力的位置，全交检修工看。验到哪一步，接单写到哪一步，今天照这个来。”",
      "next": "v6_together_068",
      "variants": [
        {
          "requires": [
            "v6_o4_mecha_towed"
          ],
          "text": "“灰鸢先换制动衬片，台架检查过了再接护送。基本防护和牵引得先恢复，进坞大修往后排。”\n“检查时刻写上，我看完再答复货主。”"
        },
        {
          "requires": [
            "v6_o4_carrier_towed"
          ],
          "text": "“船尾索座拆开看，修不回可用就继续封停。另一处合格的只接轻载，重拖谢绝。”\n“这个范围拿给货主看，他点头再接。哪处不能用，开工前说清。”"
        }
      ]
    },
    "v6_together_068": {
      "id": "v6_together_068",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar_docked",
      "tone": "duty",
      "expression": "neutral",
      "text": "港里的检修工提灯上了渡鸦号，跟着铎兰钻进受力位置里头。看不见的地方拆开查，修到哪一步，工单写到哪一步。傍晚过去，最后一处临时防护固定好，灯罩上全是盐雾。",
      "next": "v6_together_069",
      "variants": [
        {
          "requires": [
            "v6_o4_mecha_towed"
          ],
          "text": "检修工和铎兰一起卸下灰鸢的制动衬片，同规格替换件先从救援费里出。台架检查通过，基本防护重新放回可用栏。傍晚过去，最后一只保险扣落位，更大的整修费还欠着。"
        },
        {
          "requires": [
            "v6_o4_carrier_towed"
          ],
          "text": "检修工拆开船尾支撑，受斜拉的索座一时修不回额定范围。铎兰继续封停，补好外侧临时防护，只留另一处轻载牵引。傍晚，货主亲眼看过红条，同意把活限制在本舰做得到的范围内。"
        }
      ]
    },
    "v6_together_069": {
      "id": "v6_together_069",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“防护补上了，重活还有限制。近岸拆架能接，短段只做领航和轻载护送，整条大船拖不动。”\n“货主认这个范围，钱也照它算。出了范围的单子推回去，别替这副索座逞能，把船搭进去。”",
      "next": "v6_together_070"
    },
    "v6_together_070": {
      "id": "v6_together_070",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "serious",
      "text": "“近岸我跟地勤量旧架，交班时把尺子递下去。护航按夜枭余量飞，到点叫人接。”\n“我想做完自己这班，也想留住轮休。下了班，还有条堤想走走。”",
      "next": "v6_together_071"
    },
    "v6_together_071": {
      "id": "v6_together_071",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "neutral",
      "text": "海风掀起工作说明的纸角，伊芙娜用手套按住。几个人站在防潮堤的干处，靴底沾着港区的碎砂。今晚要定的就两件：谁先领到工钱，谁能先睡一觉。",
      "next": "v6_together_072"
    },
    "v6_together_072": {
      "id": "v6_together_072",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "serious",
      "text": "“先报：这几班谁有空，谁要睡。各报各的，我来排。”\n“两份活都能接，顺序得定。空出来的班另找人补，刚喘口气的，别又塞回去。”",
      "next": "v6_together_073"
    },
    "v6_together_073": {
      "id": "v6_together_073",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "serious",
      "text": "“头一班我去，后面留半天办编制。副手的活照接，自己那几张表也得跑一趟。”\n“时间标在这，到点来人换班。”",
      "next": "v6_together_074"
    },
    "v6_together_074": {
      "id": "v6_together_074",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "serious",
      "text": "“头一班外头我去不了。甲板底下得留人，量具、拆架工具我备好，领航设备也能核。”\n“回来先到机库喊一声。鞋底一带砂，我就知道地又该扫了。”",
      "next": "v6_together_075"
    },
    "v6_together_075": {
      "id": "v6_together_075",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "serious",
      "text": "“对外联系归我，第二班也排我。工价、算到几点，都问清了。”\n“现在把能到的人回给货主。他再加活，电话我来接，看过余量再答。”",
      "next": "v6_together_076"
    },
    "v6_together_076": {
      "id": "v6_together_076",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "warm",
      "text": "“轮休我想沿这条堤走到头。今天先穿靴子，砂还是往鞋边钻。”\n“下回挑个专门来逛的日子。出门前我先问你，要不要一道带点吃的。”",
      "next": "v6_together_077"
    },
    "v6_together_077": {
      "id": "v6_together_077",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "neutral",
      "text": "基本防护恢复，两份活都在能接的范围里。拿钱少、当晚结清的近岸短工，还是接三天轻载护送，给后面的修理多留些余量？",
      "choices": [
        {
          "id": "v6_o4_take_shore_work",
          "label": "先接近岸拆旧拖架：钱少，轮班干，当晚先给缺钱的船员结一笔。",
          "next": "v6_together_c01",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_shore_work",
              "value": true
            }
          ],
          "reaction": "诺瓦回了确认。伊芙娜带第一班去卸工具，铎兰留在船上隔屏指认旧架尺寸。薇拉把量尺交到地勤手里，跟着走向亮灯的作业区。"
        },
        {
          "id": "v6_o4_take_escort_work",
          "label": "接三天限定护送：只做领航和轻载护送，分班值守，留足休整，重拖一概不接。",
          "next": "v6_together_c11",
          "effects": [
            {
              "type": "flag",
              "key": "v6_o4_escort_work",
              "value": true
            }
          ],
          "reaction": "诺瓦把能接的范围回给货主，载荷限制、交班时间一并确认。两机按轻载出动准备。第一班伊芙娜领航，下一班按报出的点替换。"
        }
      ]
    },
    "v6_together_c01": {
      "id": "v6_together_c01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "neutral",
      "text": "旧拖架半埋在潮线以上，几个固定点被盐锈咬得发红。薇拉先把尺寸报给留守船上的铎兰，照他指的位置让港区绞车接力。她和地勤只负责量、挂、松，重物始终交给额定的绞车。",
      "next": "v6_together_c02",
      "sceneIf": [
        {
          "scene": "shot_o4_paid_shore_work",
          "requires": [
            "v6_o4_shore_work"
          ]
        }
      ],
      "presentationScene": "coast_night"
    },
    "v6_together_c02": {
      "id": "v6_together_c02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "coast_night",
      "tone": "duty",
      "expression": "serious",
      "text": "“这个卸好了，下一处交第二班。锈死的位置画在木板上，叫他们先来认一遍。”\n“量尺搁这。对上了我就去洗手，轮到别人接，我也该歇了。”",
      "next": "v6_together_c03",
      "sceneIf": [
        {
          "scene": "shot_o4_paid_shore_work",
          "requires": [
            "v6_o4_shore_work"
          ]
        }
      ],
      "presentationScene": "coast_night"
    },
    "v6_together_c03": {
      "id": "v6_together_c03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "收工后结了一半工钱，数目不大，够几个人先买齐欠着的日用品。另一半等第二班验完再给。渡鸦号的大修费还缺一截，铎兰把暂时用不了的设备留在红条底下，碰都不让碰。",
      "next": "v6_together_c04"
    },
    "v6_together_c04": {
      "id": "v6_together_c04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "city",
      "tone": "duty",
      "expression": "serious",
      "text": "“这半份先发，另一半明天验完再给。大修费继续攒，工资照原样发到人手里。”\n“让这班先回去吃饭，汤凉了没人替他们热。欠的修理记着，下个班接着看。”",
      "next": "v6_together_078"
    },
    "v6_together_c11": {
      "id": "v6_together_c11",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_civilian_escort_two",
      "tone": "duty",
      "expression": "neutral",
      "text": "两条轻载商船跟着渡鸦号滑出港外短段。夜枭在前头核参照，灰鸢压在后面盯船距。到了交班位置，两台机同时收掉一部分工作，把核实过的航迹交到下一班驾驶员手里。",
      "next": "v6_together_c12",
      "presentationScene": "orbit"
    },
    "v6_together_c12": {
      "id": "v6_together_c12",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_civilian_escort_two",
      "tone": "duty",
      "expression": "serious",
      "text": "“这班到点，后船接收稳了。记录交下一班，我先把夜枭停好。”\n“临时加的护送去问轮值。我得按说好的时间睡一会儿，下次叫班再来。”",
      "next": "v6_together_c13",
      "presentationScene": "orbit"
    },
    "v6_together_c13": {
      "id": "v6_together_c13",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "三天里，两人的觉总错开：你回机库，薇拉刚上值班；她下来，你已经睡熟。交班栏边上，各给对方留过一次问候。护送结束，货主照约结清，后来追加的重拖，本舰没接。",
      "next": "v6_together_c14"
    },
    "v6_together_c14": {
      "id": "v6_together_c14",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "warm",
      "text": "“钱够补几件大修料，还能往公共柜里留一点。先把三天的觉补回来，我趁这会儿装能装的。”\n“红条还挂着，没修好的照样停用。醒了来看看新件，别光盯着账上多了几个数。”",
      "next": "v6_together_078"
    },
    "v6_together_078": {
      "id": "v6_together_078",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "收工后的观察廊只留靠窗那排灯。新一班的人还没来，长椅上搁着两只没开封的小纸袋，港区顺路捎回的晚点心，袋口还带着炉灰。薇拉把其中一只挪到你常坐的位置旁边，没拆，也没替你挑。",
      "next": "v6_together_079",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_079": {
      "id": "v6_together_079",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“这个给你。托回港的人带的，两种口味。袋上没写名，拆开才知道。”\n“哪袋先给你，我想看你拆。”",
      "next": "v6_together_080",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_080": {
      "id": "v6_together_080",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“那就现在拆。我还饿着，你吃过没有？”\n“掰一半给你，另一种等会儿也对半。”",
      "next": "v6_together_081",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_081": {
      "id": "v6_together_081",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“现在吃。我留着，就是等你来坐一会儿。”\n“袋口给我，我帮你撑着。先尝边上那块，脆，掰碎了正好一人一口。”",
      "next": "v6_together_082",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_082": {
      "id": "v6_together_082",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "纸袋里是烤过头的面饼，边缘焦脆，一掰就掉渣。她伸手接住那一小块，先放进嘴里，再抬眼看你的表情。你烫得直吸气，腮帮子鼓着，她跟着慢下来，没催你评个好坏。",
      "next": "v6_together_083",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_083": {
      "id": "v6_together_083",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“下次轮休，去走那条防潮堤。你到舱门口喊一声，我收完手里的活就出来。”\n“回程找家铺子，这回我想吃个软和的。”",
      "next": "v6_together_084",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_084": {
      "id": "v6_together_084",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“好，我想跟你一起走。另挑一天，我也想自己去认认那些店。”\n“碰上你值班，我就先去，回来照旧带两袋。到时候换你猜，哪袋是给你的。”",
      "next": "v6_together_085",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_085": {
      "id": "v6_together_085",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她说完继续吃，腮帮子一动一动。直到走廊另一头响起脚步声，剩下的边角才收回纸袋。薇拉起身前先让你站直，等两个人都站稳，再一道把长椅上的碎屑扫进掌心。",
      "next": "v6_together_086",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_086": {
      "id": "v6_together_086",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“杯子我拿走。饼还有没有？给明早换班那几个留一口。”\n“刚路过机库，已经有人到处问哪儿能弄吃的，食堂门口转了两圈，鼻子比探头灵。”",
      "next": "v6_together_087",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_087": {
      "id": "v6_together_087",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“还有半袋，你也拿一块。杯子在第二格，我刚挪开，原先挡着点心。”\n“饼边脆，接着袋子吃。铎兰刚扫完这边。”",
      "next": "v6_together_088",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_088": {
      "id": "v6_together_088",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "诺瓦笑着拎走杯子，捏了一小块饼，两根细辫一晃一晃地拐进暗处。廊道又静下来。你和薇拉沿同一条走道往回走，到各自舱门才分开。她抬手朝你晃了一下。",
      "next": "v6_together_089",
      "sceneIf": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "scene": "ship_rail_harbor"
        }
      ]
    },
    "v6_together_089": {
      "id": "v6_together_089",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“处置、救援和第一笔工钱都点完。三份保护条件照原答复退回，船籍、岗位还有几页要办。”\n“回来各拿各的那份，我把最后一笔点交接上。”",
      "next": "v6_together_090",
      "variants": [
        {
          "requires": [
            "v6_o4_shore_work"
          ],
          "text": "“近岸第一班发了一部分工钱，大修费接着攒。处置、救援点清，三份保护条件照原答复退回。”\n“回来取各自那页。船籍、岗位、生活安排还得办完，我在舰桥等。”"
        },
        {
          "requires": [
            "v6_o4_escort_work"
          ],
          "text": "“三天轻载护送结清，后来那份重拖没接。船上红条还在，修理按完成进度排。”\n“回舰桥。三份保护条件照原答复退回，船籍、岗位、生活安排，各拿一页，把末尾办完。”"
        }
      ]
    },
    "v6_together_090": {
      "id": "v6_together_090",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "几份文件挪到一边，战术台空出一块桌面。补给船的靠妥短报压在角上，检修台现场照片夹在旁边，第一笔工钱按到账数记好。你走到台前，把剩下的事办完。",
      "next": "fx_v6_together_remove"
    },
    "v6_watch_001": {
      "id": "v6_watch_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "三封回信还钉在主屏上没撤，队尾先弹出紧急标。接管清单里没有这一项。一条联合护航艇横插在民船队列边上，尾推进器亮一下、暗一下，拖缆抻出了屏幕。后头的白鹭正在倒车，舷灯被喷出的冷雾吞掉一半。",
      "next": "v6_watch_002"
    },
    "v6_watch_002": {
      "id": "v6_watch_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“港区牵引架咬住它了，架上没人。”诺瓦把清场范围放大，“这里标的是空泊位，白鹭后头却压着六条船。”\n“那艇才放行一次，自己的尾环反倒被夹死。”",
      "next": "v6_watch_003"
    },
    "v6_watch_003": {
      "id": "v6_watch_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“接护航艇公频。白鹭别退，后头挤不下。”伊芙娜转向操舵席，“侧推别松，尾流往货船那边让。”",
      "next": "v6_watch_004"
    },
    "v6_watch_004": {
      "id": "v6_watch_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "护航艇的镜头摇向操舵席。戴旧耳机的人点了点胸口胸牌，把镜头压低，对准窗外。锁臂正压在艇尾护罩上，底下那截软管挤成了扁片。画面尽头，另一条联合艇的清场灯还亮着，炮口照旧冲着这边。",
      "next": "v6_watch_005"
    },
    "v6_watch_005": {
      "id": "v6_watch_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“内侧支点压着冷却管，硬拽就撕开。灰鸢走外圈，我在下头报管子位置。”\n“看清再动。”\n两处标点紧跟着打到屏上。",
      "next": "v6_watch_006"
    },
    "v6_watch_006": {
      "id": "v6_watch_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“主缆接本舰绞盘。灰鸢只管递缆，别拿肩膀去拽整条艇。”\n听筒里敲了一记锤子，“肩板才装回去，让我喘口气。”",
      "next": "v6_watch_007",
      "variants": [
        {
          "requires": [
            "ev6_w9_material_paid"
          ],
          "text": "“二号泵的备用控制板拆去重建写入了，推进还得再降一档。”\n“本舰绞盘来拖，灰鸢只送缆。肩板刚装回去，别又把整条艇往它身上挂。”"
        }
      ]
    },
    "v6_watch_007": {
      "id": "v6_watch_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先稳民船，再解艇。近防炮瞄着，不许开火。”\n你松开座椅扣，“我上灰鸢，机库接主缆。”",
      "next": "v6_watch_008"
    },
    "v6_watch_008": {
      "id": "v6_watch_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "挂钩两道锁复核完，地勤把主缆从绞盘放出，顺着格栅铺到三号位。铎兰蹲在缆头，新销穿进环眼，旧销扔回盒里。旧销那道弯痕还在，新销也就是亮些。你扣紧束带，公共频道里运输船的呼叫音正好响起。",
      "next": "v6_watch_009"
    },
    "v6_watch_009": {
      "id": "v6_watch_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "铎兰拽了两下缆头。“先把力吃住，再退锁臂。顺序一倒，它能拖着冷却管翻过去。”\n“停不停听我的，往哪走听夜枭，两边报齐再动。”",
      "next": "v6_watch_010"
    },
    "v6_watch_010": {
      "id": "v6_watch_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“我去锁臂底下，看得见管子，也躲得开炮口。”薇拉朝座舱走去，“灯被挡住我就挪。等我报新点，别顺着旧点摸。”",
      "next": "v6_watch_011"
    },
    "v6_watch_011": {
      "id": "v6_watch_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "气闸开了。灰鸢外壁的水珠一下结成细霜。你压住推力，顺着主缆飘出半个机位。渡鸦号横在背后，民船队列在脚下慢慢挪。白鹭外舷架上，套着出舱服的船员举起手灯，画了个停住的圆。",
      "next": "v6_watch_012"
    },
    "v6_watch_012": {
      "id": "v6_watch_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“白鹭还开着霜环救援频道，后头的船全切进来了。你们说哪块空，他们就照哪走。”\n诺瓦把收件栏拨到一边，“没量准的别急着报，报错一条，六条船一起遭殃。”",
      "next": "v6_watch_013"
    },
    "v6_watch_013": {
      "id": "v6_watch_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭从下方掠过，右臂三组镜头逐一亮起。探测光贴着艇尾扫到锁臂，在压扁的冷却管上顿了一下。你跟着那点光抬起灰鸢左肩，挂钩咬住缆头。第一下受力撞进座舱，白鹭的影子正从头顶滑过去。",
      "next": "v6_watch_014"
    },
    "v6_watch_014": {
      "id": "v6_watch_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o5_lock_tow",
      "tone": "combat",
      "expression": "serious",
      "text": "“到挂点了。再往上一个指节宽。停。”\n“壳受力了，管子没动。绞盘慢收，内侧我盯着。”",
      "next": "v6_watch_015",
      "presentationScene": "battle"
    },
    "v6_watch_015": {
      "id": "v6_watch_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o5_lock_tow",
      "tone": "combat",
      "expression": "serious",
      "text": "“慢收。缆弧别先拉直。”\n铎兰朝护航艇吼，“尾机怠速！别跟绞盘较劲，再抢一头，断的是你们自己的架子！”",
      "next": "v6_watch_016",
      "presentationScene": "battle"
    },
    "v6_watch_016": {
      "id": "v6_watch_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o5_lock_tow",
      "tone": "combat",
      "expression": "neutral",
      "text": "护航艇尾灯暗了。灰鸢肩板咯的一声，缆绳弧线一点点绷直。锁臂刚抬起一点，牵引架另一侧三只小喷口齐齐亮起。它还把护航艇当挡路的物件，拖着整副架子朝民船那边横过去。",
      "next": "v6_watch_017",
      "presentationScene": "battle"
    },
    "v6_watch_017": {
      "id": "v6_watch_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“白鹭后头的船满载，经不起再急停。”\n伊芙娜切进前艇频道，“把艇艏横过去给他们看，别光在频道里喊！渡鸦让位，队尾收进本舰阴影。”",
      "next": "v6_watch_018"
    },
    "v6_watch_018": {
      "id": "v6_watch_018",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "亮着清场灯的那条没转舵，往前蹭了一点，正好填上渡鸦号让出的缝。倒是另一条护航艇从它身后脱队，艇艏一横，挡在白鹭外侧。两条同样的蓝壳子之间，只剩窄窄一段距离。",
      "next": "v6_watch_019"
    },
    "v6_watch_019": {
      "id": "v6_watch_019",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“蓝编号的也没一条心。”诺瓦给三处位置分别打标，“护民船的在左，清场艇在右。锁臂、喷口另标。有人舱段别碰。”",
      "next": "v6_watch_020"
    },
    "v6_watch_020": {
      "id": "v6_watch_020",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“缆绳快蹭上白鹭货架了。”薇拉抬起夜枭左手，“我能顶开一点，整艇横移顶不住。先做哪边？给我留条退路。”",
      "next": "v6_watch_021"
    },
    "v6_watch_021": {
      "id": "v6_watch_021",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "护航艇侧舱裂开一道缝，里头露出折叠救生筏的橙色包布。艇尾那人回头瞥了一眼，手还扶在裂开的门框上。一段短影像传过来：四个人，三副穿好的救生装具，一把塞在衣领里的艇长钥匙。",
      "next": "v6_watch_022"
    },
    "v6_watch_022": {
      "id": "v6_watch_022",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“保艇，渡鸦就得多给侧推，替它蹭一下外板。保通道，先让四个人上筏，空艇让牵引架拖走。”\n“筏灰鸢接得住。整条艇，得本舰来拉。”",
      "next": "v6_watch_023"
    },
    "v6_watch_023": {
      "id": "v6_watch_023",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“艇上听见了？撤离准备好，出舱灯亮给我看。”\n屏上两条路线都还亮着，“能保艇，我们试。别等最后一刻才开舱。”",
      "next": "v6_watch_024"
    },
    "v6_watch_024": {
      "id": "v6_watch_024",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "四盏出舱灯接连亮起，最后一盏在操舵席旁多停了片刻。那人把艇长钥匙从衣领里掏出来，塞进自己的救生袋。屏上两条细线同时铺开：一条连着吃力的艇尾，一条通向救生筏。",
      "next": "v6_watch_choice_1"
    },
    "v6_watch_tow01": {
      "id": "v6_watch_tow01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "你把灰鸢贴上外侧挂点，主缆从冷却管下缘绕过去。渡鸦号抬高侧推，船身从背后慢慢转过来。护航艇尾环脱离锁臂，那根银色薄管从受力处弹回一点。",
      "next": "v6_watch_tow02"
    },
    "v6_watch_tow02": {
      "id": "v6_watch_tow02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“管子没断，艇尾回正。我松左手，退到你下头。”\n薇拉喘了口气，“钩角别放，下一下让本舰外板去挡。你别再使力。”",
      "next": "v6_watch_tow03"
    },
    "v6_watch_tow03": {
      "id": "v6_watch_tow03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o5_tow_released",
      "tone": "combat",
      "expression": "neutral",
      "text": "锁臂在渡鸦号外板上刮出一道长亮痕，碎片沿舷侧飞散。震动穿过肩板，直顶到牙根。绞盘稳稳收完最后半圈，护航艇的操舵席重新亮起。那人把救生袋搁在脚边，朝镜头举起一只手。",
      "next": "v6_watch_tow04",
      "presentationScene": "battle"
    },
    "v6_watch_tow04": {
      "id": "v6_watch_tow04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o5_tow_released",
      "tone": "combat",
      "expression": "worried",
      "text": "“艇活了。渡鸦外板上多了一道。”\n听筒里一声抽气，“回港再跟你算修架子的账。那艇能动了，去护白鹭另一侧，谢字等大家伙都进来了再说。”",
      "next": "v6_watch_101",
      "presentationScene": "battle"
    },
    "v6_watch_screen01": {
      "id": "v6_watch_screen01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "探照灯打到救生筏上。护航艇侧舱完全敞开，三个人先滑出来，最后一个关掉操舵席的灯，抓住筏尾软环。空艇还被牵引架往外带，像队列旁一块掉队的装甲。",
      "next": "v6_watch_screen02"
    },
    "v6_watch_screen02": {
      "id": "v6_watch_screen02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“四个都上筏了。尾绳还缠在艇上，我去解。”\n薇拉报出方向，“灰鸢停到筏前。它不会自己挪，得我们牵着走。”",
      "next": "v6_watch_screen03"
    },
    "v6_watch_screen03": {
      "id": "v6_watch_screen03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢右手托住筏上的硬环，左肩主缆缓缓收回。夜枭绕开旧挂点，退出时把整片船底让给你。白鹭舷灯从身边掠过，一扇扇舷窗里有人朝外望。护航艇被甩进更远的暗处，出舱灯全灭了。",
      "next": "v6_watch_screen04",
      "sceneIf": [
        {
          "scene": "shot_o5_crew_raft",
          "requires": [
            "ev6_watch_crew_evacuated"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_watch_screen04": {
      "id": "v6_watch_screen04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“筏子进左侧回收口，四个人都接稳。”\n伊芙娜望着那条空艇远去，“弃艇的经过，我要听他们当面说。缺的护航位，我们补。”",
      "next": "v6_watch_101"
    },
    "v6_watch_101": {
      "id": "v6_watch_101",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "民船从缝里穿过去，清场艇把炮口抬高了一格。护着白鹭的护航艇立刻掉转船身，船腹横在炮口和货架中间。频道里有人反复报艇上人数，一个数一个数咬得极重，等对面确认那边还有活人站着。",
      "next": "v6_watch_102"
    },
    "v6_watch_102": {
      "id": "v6_watch_102",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“清场艇在等第二次开火授权，暂时没动。”诺瓦压低嗓音，“又放了两副牵引锁，想把通道再夹回去。”",
      "next": "v6_watch_103"
    },
    "v6_watch_103": {
      "id": "v6_watch_103",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“别追清场艇，它前半截有人。”伊芙娜点出外侧锁架，“解决这两副。民船跟着白鹭的灯走，跟不上的报船名。”",
      "next": "v6_watch_104"
    },
    "v6_watch_104": {
      "id": "v6_watch_104",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "一条小货船报出船名，怕对面没听清，又喊一遍，压过旁边的杂音。它右舷喷口闪得断断续续，货架倒绑得整整齐齐。护航艇靠过去，让出原来的艇位。那一格刚腾空，两副锁架一前一后切了进去。",
      "next": "v6_watch_105"
    },
    "v6_watch_105": {
      "id": "v6_watch_105",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“第一副挡住第二副，中间横梁看不见。”薇拉喊住你，“外侧两点有读数。这会儿进去，我带不回来。”",
      "next": "v6_watch_106"
    },
    "v6_watch_106": {
      "id": "v6_watch_106",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "你把灰鸢退回母舰暗面。“我守外缘。那两点留着，等它们分开再量。渡鸦帮我挡一挡，让它们先看我们，别死盯着白鹭尾巴。”",
      "next": "v6_watch_107"
    },
    "v6_watch_107": {
      "id": "v6_watch_107",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢收住推力，贴进母舰舷侧的阴影。货船队列的灯光只在你面前留出一道窄缝。第一副锁架经过缝口，猛地抬头，追着母舰外板的反光偏过去。夜枭在另一头等着它露横梁，三个传感光点依次咬住同一处。",
      "next": "v6_watch_108"
    },
    "v6_watch_108": {
      "id": "v6_watch_108",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“横梁露出来了。”薇拉把图像拽近，“两副之间有铰杆。前头一被抓住，后头就兜过来。你引第一副，第二副得另找人盯。”",
      "next": "v6_watch_109"
    },
    "v6_watch_109": {
      "id": "v6_watch_109",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“底下有卸载销。压力一退，锁就扣不严。”\n铎兰翻着工具布卷，“合口的套筒有，机务也抽得出人。可总得给他们个落脚的地方，悬着转圈，扳手都抡不开。”",
      "next": "v6_watch_110"
    },
    "v6_watch_110": {
      "id": "v6_watch_110",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "机库传来一段短影像。两名地勤互相检查安全索，第三个人把套筒按尺寸排进布卷。平时给夜班留饼的那只手在卷口顿了顿，把最大那枚往里推了推。铎兰立在旁边，手顺着索头摸到固定环，一个个拉过去。",
      "next": "v6_watch_111"
    },
    "v6_watch_111": {
      "id": "v6_watch_111",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "pensive",
      "text": "“还有个法子。先让民船后撤，把锁架引到外圈。”诺瓦沿航图划出一道弧，“趁它们重新找目标，一艘艘换位。眼下这个潮窗赶不上了，全队得多等一班。”",
      "next": "v6_watch_112"
    },
    "v6_watch_112": {
      "id": "v6_watch_112",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“白鹭上有伤员，多耗一班就得多一双人照看。”伊芙娜接通护航艇，“先问他们还能匀出多少吃的、水和暖气。别让他们自己硬省。”",
      "next": "v6_watch_113"
    },
    "v6_watch_113": {
      "id": "v6_watch_113",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "清场艇发来新指令：所有脱队艇立即收回人员，接受临时管制。替白鹭挡炮口的那条没照办，反倒把外舷灯全打开。灯光里，栏杆上拴着的备用救生具看得一清二楚。",
      "next": "v6_watch_114"
    },
    "v6_watch_114": {
      "id": "v6_watch_114",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“它把回收口亮给民船看了。”薇拉盯着队尾，“你去引锁架，我守后船。放地勤上去，我先稳住两副架子的转角。稳不住，我就喊撤。”",
      "next": "v6_watch_115"
    },
    "v6_watch_115": {
      "id": "v6_watch_115",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“你喊撤，就撤。机务班和我都听你的。”",
      "next": "v6_watch_116"
    },
    "v6_watch_116": {
      "id": "v6_watch_116",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第一副锁架在空处合了一次，厚重锁爪撞出一串细碎亮屑。第二副跟着拧过来，硬杆把一块反光板推到你面前。灰鸢右手扣住板边，顺着旋转让开半个机位。束带猛地勒紧肩膀。",
      "next": "v6_watch_117"
    },
    "v6_watch_117": {
      "id": "v6_watch_117",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“肩板升温了，别来回敲。”铎兰拉验最后一根索，“地勤走单独这根回收线，不挤主牵引。回来认这根。”",
      "next": "v6_watch_118"
    },
    "v6_watch_118": {
      "id": "v6_watch_118",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“杆端助推筒露出来了。附近没人，可它转得快。”她把民船位置一一标清，“我再量一轮角度，先核它扫得到哪些地方。”",
      "next": "v6_watch_119",
      "variants": [
        {
          "requires": [
            "c6_fire_precise"
          ],
          "text": "“杆端助推筒露出来了。附近没人，转得快。”诺瓦调出旧回放，“上回那次精确停打能拿来谈授权。角度得重测，不能照旧图打。”"
        }
      ]
    },
    "v6_watch_119": {
      "id": "v6_watch_119",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“护航指令我签。”伊芙娜拔笔，笔尖在屏上顿住，“定了就做。清场艇再问，报我和你的呼号。手续我来顶。”",
      "next": "v6_watch_120"
    },
    "v6_watch_120": {
      "id": "v6_watch_120",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "白鹭的手灯亮了两下，冲你们画个小圈，没催。小货船左舷贴进护航艇的影子里。两船的人隔着舷窗互不相识，同一记震动传来，两边同时攥紧了窗框。",
      "next": "v6_watch_121"
    },
    "v6_watch_121": {
      "id": "v6_watch_121",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "pensive",
      "text": "“三条路。外圈慢，中道要登临，最短这条得开炮。”薇拉圈出三块空位，“这几格留给撤人。塞进来，我可不倒车。”",
      "next": "v6_watch_122"
    },
    "v6_watch_122": {
      "id": "v6_watch_122",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“退路空着，后面的人还得回来。”你敲亮公共频道，“各艇留在线上，听我换位。谁抢道，谁自己留下解释。”",
      "next": "v6_watch_choice_2"
    },
    "v6_watch_wait01": {
      "id": "v6_watch_wait01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢从母舰暗面探出左肩，空钩口亮给锁架。第一副锁爪扑上来。你没抢转向，沿舷侧一寸寸退，硬生生把它拖离民船，再等第二副咬钩。",
      "next": "v6_watch_wait02"
    },
    "v6_watch_wait02": {
      "id": "v6_watch_wait02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“队尾动了。白鹭先过，后船认它的侧灯，别追灰鸢。”薇拉切回你这边，“再退一点。最后那条还没摆正，差两个身位。”",
      "next": "v6_watch_wait03"
    },
    "v6_watch_wait03": {
      "id": "v6_watch_wait03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "整支船队拉出一道大弧。远处进港航位的绿灯一格接一格熄灭，潮窗在它们面前合上。护航艇把取暖电接给白鹭，渡鸦号的热食箱沿回收索走了两趟。下一班还得一起熬。",
      "next": "v6_watch_wait04"
    },
    "v6_watch_wait04": {
      "id": "v6_watch_wait04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“先接伤员和取暖，延误记我护航这边。”伊芙娜钉住下一班领航位，“这批先走。谁想插队，自己来跟整支船队讲。讲得通，我让。”",
      "next": "v6_watch_201"
    },
    "v6_watch_board01": {
      "id": "v6_watch_board01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢把第一副锁架压向外侧，夜枭沿硬杆追上第二副。两名地勤顺回收索贴上外壳，在铎兰画的支架上扣死脚位。套筒转到第二圈，锁架一抖，工具袋甩出去，被夜枭左手拍在横梁边。",
      "next": "v6_watch_board02",
      "sceneIf": [
        {
          "scene": "shot_o5_lock_board",
          "requires": [
            "ev6_watch_boarding_used"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_watch_board02": {
      "id": "v6_watch_board02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“停手！外侧在回弹。”薇拉左手压住操纵杆，“人挂回收索，我换支点。左边让开，全让开。慢半秒，肩膀就没了。”",
      "next": "v6_watch_board03",
      "sceneIf": [
        {
          "scene": "shot_o5_lock_board",
          "requires": [
            "ev6_watch_boarding_used"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_watch_board03": {
      "id": "v6_watch_board03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "地勤收手。灰鸢多顶了几秒，肩板在座舱外闷响一声。夜枭稳住角度，卸载销一枚枚拔出来。液压回路嘶叫，两副锁爪同时松开，碎片擦着舷侧飞远。",
      "next": "v6_watch_board04"
    },
    "v6_watch_board04": {
      "id": "v6_watch_board04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“人先回来。套筒不要了，尺寸我认得。”铎兰盯着回收索，“别为这点铁再跑一趟。肩板也带回来，我看过再说。谁敢再摸一下，我把谁的手套拧进螺栓里。”",
      "next": "v6_watch_201"
    },
    "v6_watch_shot01": {
      "id": "v6_watch_shot01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“旧回放只用来核授权。这次测角在这儿。”诺瓦把画面推进炮位，“无人筒到有人舱之间，空扇面干净。伊芙娜，确认。快。”",
      "next": "v6_watch_shot02"
    },
    "v6_watch_shot02": {
      "id": "v6_watch_shot02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "battle",
      "tone": "combat",
      "expression": "serious",
      "text": "“确认。授权短点射，只打杆端助推筒。”伊芙娜抬手，“两机退出射界。各艇稳住，谁乱动谁写事故报告。”",
      "next": "v6_watch_shot03"
    },
    "v6_watch_shot03": {
      "id": "v6_watch_shot03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号舷侧炮口亮了一次，远处无人筒上炸开一团白火。火灭了，锁架还在漂。第二串短点射敲掉侧推，硬杆一歪，后面的锁架不再追着民船跑。",
      "next": "v6_watch_shot04",
      "sceneIf": [
        {
          "scene": "shot_o5_lock_precise",
          "requires": [
            "c6_fire_precise",
            "ev6_watch_ammo_spent"
          ]
        }
      ],
      "presentationScene": "battle"
    },
    "v6_watch_shot04": {
      "id": "v6_watch_shot04",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "battle",
      "tone": "combat",
      "expression": "worried",
      "text": "“停火。动力死了，有人舱没中。”诺瓦瞥了眼余弹，“炮弹不够我们独撑下一班。同行艇得补炮位，我去问。问不来，再说。”",
      "next": "v6_watch_201"
    },
    "v6_watch_201": {
      "id": "v6_watch_201",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "两副锁架漂出民船航线。护住白鹭的联合艇把炮口转向外侧，没追。另一条艇从清场艇身后滑出来，打开公共求援频道，补进队尾。灰鸢顺主缆退回，回收灯照亮缆头。",
      "next": "v6_watch_202"
    },
    "v6_watch_202": {
      "id": "v6_watch_202",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“装置撤了，清场艇还没松口。”诺瓦把新补给表推上主屏，“下一班配给，它砍了帮我们的三条艇。先按拿不到那份补给排，省得后面哭。”",
      "next": "v6_watch_203"
    },
    "v6_watch_203": {
      "id": "v6_watch_203",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“逐艇问，能送到哪儿。只送一段也算数。”伊芙娜敲着空位，“第一批先走，再谈下一班。别替他们答应，也别替他们逞强。”",
      "next": "v6_watch_204"
    },
    "v6_watch_204": {
      "id": "v6_watch_204",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "回信一条接一条。一条艇只送到下个锚点，艇长要回港看住院的家人；另一条愿守整班，却拿不出下一班燃料。白鹭掀开补给舱，剩下的水、封好的口粮，摆给所有人看。",
      "next": "v6_watch_205"
    },
    "v6_watch_205": {
      "id": "v6_watch_205",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“借什么，什么时候还，白纸黑字问清。”铎兰拍了拍架上灰鸢的肩板，“它今晚不能再撞，我得把这块量透。渡鸦还能领航，近处的活让那些艇接，顺便看看谁真会接。”",
      "next": "v6_watch_206"
    },
    "v6_watch_206": {
      "id": "v6_watch_206",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先约这一班。各艇自己的指挥和私钥都留着，谁也别交底。”你打开公频，“求援、报位、叫停都从这儿走。哪条船出事，先让它把话说完。说完再吵。”",
      "next": "v6_watch_207"
    },
    "v6_watch_207": {
      "id": "v6_watch_207",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“最慢那条归夜枭。”薇拉放大它的喷口，“跟在快船后头，它得一路追。我带它走外侧，让接班艇看清楚，每次转向到底慢在哪一步。省得下次还怪浪。”",
      "next": "v6_watch_208"
    },
    "v6_watch_208": {
      "id": "v6_watch_208",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "小货船把舷侧货架的固定灯全点亮。装卸工站在窗后，先朝你们摆手，又指艇尾。那里有个补过的喷口，护罩转弯时总蹭支架。他们带着这毛病跑了三年，今天头回指给外人看。",
      "next": "v6_watch_209"
    },
    "v6_watch_209": {
      "id": "v6_watch_209",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“可以。夜枭侧面让出来，两艇守外缘。”慢船向外挪出一格，伊芙娜盯着间距，“看不清就停。队形歪了能补，船挤扁了补不回来。”",
      "next": "v6_watch_210"
    },
    "v6_watch_210": {
      "id": "v6_watch_210",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "回收口指示灯由红转绿。获救船员拎着袋子走过通道，外衣上的冰一路拍落。一个人到门口停住，从袋里摸出压扁的纸鸟，摊在掌心。一边翅膀折平了，另一边还翘着，他用指甲一点点往回撑。",
      "next": "v6_watch_211"
    },
    "v6_watch_211": {
      "id": "v6_watch_211",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "warm",
      "text": "“他想搭白鹭回港。纸鸟是家里塞的，说能保平安。”诺瓦递来换乘请求，“今天不入护航团。送完这趟，他得回去一趟，家里有人等。”",
      "next": "v6_watch_212"
    },
    "v6_watch_212": {
      "id": "v6_watch_212",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "warm",
      "text": "“转运口给他留位，把换船时间说准，别让人干等。”你看了眼公频，“愿意接下一班的，现在报到。先说能出几条船，再说能守多久。”",
      "next": "v6_watch_213"
    },
    "v6_watch_213": {
      "id": "v6_watch_213",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“今天最后一趟，我飞。”薇拉翻过班次表，“明早留点时间，我教慢船的观察手看那三个角度。赶不回来，我会提前叫人换班，不用等。”",
      "next": "v6_watch_214"
    },
    "v6_watch_214": {
      "id": "v6_watch_214",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“时间留给你。我一起去，看他们驾驶台。”伊芙娜卷起旧图，“当着接班人做一遍。图按他们摆得下的尺寸改，别拿我们的屏硬套人家的桌子。”",
      "next": "v6_watch_215"
    },
    "v6_watch_215": {
      "id": "v6_watch_215",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一班共同护航在屏上排开，队列歪歪扭扭。最慢的船偏在外侧，护航艇间距没一条重样，好在每条船都能看见至少一盏别人的灯。公共频道里，一个老装卸工问：你们两条军船争起来，我们听哪边？",
      "next": "v6_watch_216"
    },
    "v6_watch_216": {
      "id": "v6_watch_216",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先问危险和退路。要你们转向的人，得说清往哪儿退。”你按亮通话灯，“说不清，就让慢船停稳。渡鸦也照这条办，包括我。谁喊得凶，不一定谁有理。”",
      "next": "v6_watch_217"
    },
    "v6_watch_217": {
      "id": "v6_watch_217",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "伊芙娜把本舰指挥位切进公共显示，让外面的船都看见你站在哪儿。屏幕挪到值班员伸手够得到的地方。两条护航艇隔了一会儿，先后开了同样的窗口。通道里安静了一拍，随后传来有人笑了一声。",
      "next": "v6_watch_218"
    },
    "v6_watch_218": {
      "id": "v6_watch_218",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“两艇都点头了，民船等着起航。”诺瓦敲了敲伤员转送单，“第一班我们领，还是先送伤员、让他们领？后面那班总得有人接。别挑好看的，挑接得住的。”",
      "next": "v6_watch_choice_3"
    },
    "v6_watch_front01": {
      "id": "v6_watch_front01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "combat",
      "expression": "neutral",
      "text": "主屏上，渡鸦号慢慢移到队列最前，推进环只抬到泵班确认的档位。灰鸢留在维修架，夜枭从另一侧出舱，远远缀着最慢的货船。两条护航艇补住近位，头一回没等渡鸦号把每个角度都报完。",
      "next": "v6_watch_front02"
    },
    "v6_watch_front02": {
      "id": "v6_watch_front02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“慢船转过来了，护罩没蹭支架。”薇拉把位置丢给后艇，“灰鸢留架检修。这边有人接，他们看见我刚才停在哪儿了。下次他们自己会停。”",
      "next": "v6_watch_front03"
    },
    "v6_watch_front03": {
      "id": "v6_watch_front03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "combat",
      "expression": "neutral",
      "text": "你从舰桥侧窗看见第一枚锚点浮标掠过，指示灯按既有校时亮起。队尾护航艇主动报出下一处交班位，白鹭跟着重复了一遍。伤员转送排在到点以后。这一段渡鸦先领，明早交到别人手里。",
      "next": "v6_watch_301"
    },
    "v6_watch_relief01": {
      "id": "v6_watch_relief01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "combat",
      "expression": "neutral",
      "text": "舰桥队形图拉开，第一条护航艇从渡鸦号舰首前横过。它压着速度，沿夜枭标的外缘走了一遍，确认自己看得见那条慢船。白鹭跟在后面，每个接班的人都依次朝它最远的舷灯点了一下。",
      "next": "v6_watch_relief02"
    },
    "v6_watch_relief02": {
      "id": "v6_watch_relief02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“第一班交给他们，渡鸦去送伤员。”伊芙娜核对交班时间，“下一班我们回来。频道留着，有事就叫，别撑到最后一秒。”",
      "next": "v6_watch_relief03"
    },
    "v6_watch_relief03": {
      "id": "v6_watch_relief03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "救护人员推着担架穿过走道，给外侧腾出很窄的一条路。窗外队形渐渐拉远，没散。频道里两条护航艇互相叫停、补报，再往前走。渡鸦号暂时不在队伍中间，这一班照样有人护着。",
      "next": "v6_watch_301"
    },
    "v6_watch_301": {
      "id": "v6_watch_301",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "下一次换班，外面的船比头一班安静。它们知道哪个回收口有人值守，哪条货船转向要多留半个身位。灰鸢左肩板摊在机库台面上，铎兰量完最后一处凹陷，把尺子递给地勤，让他再量一遍。",
      "next": "v6_watch_302"
    },
    "v6_watch_302": {
      "id": "v6_watch_302",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“还能用。承载面先别磨，量得跟我差一指，就停在原位喊我。”铎兰收起尺子，“别把受过力的痕全修漂亮。有些坑得留着，下回它再响，咱们知道从哪儿裂。”",
      "next": "v6_watch_303"
    },
    "v6_watch_303": {
      "id": "v6_watch_303",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“联合恢复了几项补给，剩下的还得等；矿站答应补这一班多用的口粮。”诺瓦合上记录，“这轮交给灰塔的只有公共通行读数，医疗记录还压在医务舱。别的等他们来问，拿真做过的答。”",
      "next": "v6_watch_304"
    },
    "v6_watch_304": {
      "id": "v6_watch_304",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“先守好这段航线。”伊芙娜点着交班表，“各站的煤归各站分，船上的班归接班人领。换班当面交清。今天做不到的，写明白给下一班，别留漂亮话。”",
      "next": "v6_watch_305"
    },
    "v6_watch_305": {
      "id": "v6_watch_305",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "两条愿留下的护航艇发来换班窗口。回港那条只传回一段影像：纸鸟搁在舷窗边，旁边是补过一针的救生袋，袋口合拢前，艇长钥匙也塞了进去。他得回去讲清弃位和救援，港口有人等他。",
      "next": "v6_watch_306",
      "variants": [
        {
          "requires": [
            "ev6_watch_crew_evacuated"
          ],
          "text": "两条愿留下的护航艇发来换班窗口。获救艇员从白鹭乘客舱发来影像：纸鸟立在舷窗边，旁边是缝过一次的救生袋，艇长钥匙压在袋口里。他得回去讲清弃艇和救援，港口有人等他。"
        }
      ]
    },
    "v6_watch_306": {
      "id": "v6_watch_306",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar",
      "tone": "duty",
      "expression": "warm",
      "text": "“今天教了一遍，才发现咱们的图不合用。”薇拉比了个宽度，“他们驾驶窗中间有道缝，正好挡住常用角度。我改两处，他重新量了。下一班我还想去听他报。报错了，我就再教。”",
      "next": "v6_watch_307"
    },
    "v6_watch_307": {
      "id": "v6_watch_307",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar",
      "tone": "duty",
      "expression": "warm",
      "text": "“去吧，那段时间我另排人。”你点头，“回来告诉我，咱们这张图还漏了哪儿。别光顾着夸学生，顺便看看自己错在哪儿。”",
      "next": "v6_watch_308"
    },
    "v6_watch_308": {
      "id": "v6_watch_308",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "工作灯转过挂架最上格，地勤开始收工具。你和薇拉把最后一截回收索盘好，交给下一班。她到水槽边洗掉胶布边的油，顺手把你那边的龙头拧小。水声一低，机库里有人哼起一支走调的歌。",
      "next": "v6_watch_309"
    },
    "v6_watch_309": {
      "id": "v6_watch_309",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "晚饭过了，餐厅还留一盘薄饼。锅盖旁压着几张干净包装纸，是回港船员落下的。诺瓦抽一张折了两下，说照他的法子能叠出鸟。第三折下去，纸上长出一个方方正正的尾巴。",
      "next": "v6_watch_310"
    },
    "v6_watch_310": {
      "id": "v6_watch_310",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "诺瓦托起那只方尾巴鸟：“只学到第三折。他一赶船，后面没教。现在像背了个货箱。你们谁有本事把箱子摘了？摘了请吃饼。”",
      "next": "v6_watch_311"
    },
    "v6_watch_311": {
      "id": "v6_watch_311",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“留着呗，给它装饼。”铎兰抽走一张纸，“我看看肚子怎么收。你这儿压太死，还没翻起来，腰先断了。折纸跟修机甲一个道理，得给铁留口气。”",
      "next": "v6_watch_312"
    },
    "v6_watch_312": {
      "id": "v6_watch_312",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "铎兰用右手捏住纸角，铜色左手只在旁边挡着。三下两下叠出一只矮胖东西，试着往桌上一立，手一松就倒。诺瓦把自己那只推过去作伴，两只纸鸟头碰头，并排躺在饼盘边。",
      "next": "v6_watch_313"
    },
    "v6_watch_313": {
      "id": "v6_watch_313",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“这里留一点当脚。”薇拉翻开纸角，“别压到底……能站。放碗旁边吧。这边桌子歪，总往你那头倒。等它不倒了，再给它换个歪法试试。”",
      "next": "v6_watch_314"
    },
    "v6_watch_314": {
      "id": "v6_watch_314",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她把小鸟放稳，又替诺瓦把方尾巴翻开一点。伊芙娜端着杯子进来，在桌边站了一会儿，挑走最小的那只。杯底剩水喝净，纸鸟换到空出来的手心，她护着那一边还没压平的翅膀。",
      "next": "v6_watch_315"
    },
    "v6_watch_315": {
      "id": "v6_watch_315",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“这只归我。窗边空着，搁它正好。”伊芙娜把杯子搁下，“下回教新的，给我也留张纸。别都拿包装纸糊弄，找张硬一点的。”",
      "next": "v6_watch_316"
    },
    "v6_watch_316": {
      "id": "v6_watch_316",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“那我留背箱子这只。下次夹进家信，让他们猜是什么鸟。”诺瓦压平纸角，“先别起名。我等他们回信，回什么，就叫什么。”",
      "next": "v6_watch_317"
    },
    "v6_watch_317": {
      "id": "v6_watch_317",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "离开餐厅时，走道另一头已经有人接班。舷窗外几艘船的灯慢慢错开，护航艇从渡鸦号侧方滑过，只留一句到位。薇拉把叠好的纸鸟举到灯下，看了看站不稳的脚，轻轻放回口袋。",
      "next": "v6_watch_318"
    },
    "v6_watch_318": {
      "id": "v6_watch_318",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“明天休息班，我去慢船看日出。”鸟还在口袋里，“他们说光先照一边窗，很好看。已经跟那边讲了，只待一班。也试试这只鸟换张桌子能不能站。倒了我就说是桌子的问题。”",
      "next": "v6_watch_319",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“明天那一班，我自己去。”薇拉护着口袋里的纸鸟，“今天我说看不清，你停了。我记下来了。以前那次也还在，先别急着把它说成过去了。回来再给你看鸟。”"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "“明天休息班，我去慢船看日出。听说光先落在窗的一边。”薇拉望向你，“只去一班。你要是有空，一起来吧。”"
        }
      ]
    },
    "v6_watch_319": {
      "id": "v6_watch_319",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“回来讲给我听。我总从渡鸦这边看，想知道另一扇窗是什么样。”你瞥了眼她的口袋，“鸟要是又倒了，也告诉我。倒了不丢人，别瞒着。”",
      "next": "v6_watch_320",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“好，你照自己的安排去。”你把那一班留空，“今天的叫停我会记住。以前那次，我也不会删。回来想说什么，再说。”"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "“我看看能空出哪一班，晚点告诉你。”你笑了笑，“你先去，别等我错过了。那只鸟怎么站稳，我还没学会。你回来教。”"
        }
      ]
    },
    "v6_watch_320": {
      "id": "v6_watch_320",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她先往住舱走。你留在窗边，听完两条护航艇的交班。它们还在用旧呼号，停顿却和早些时候不同：每次报完位置，都会等队尾那条慢船回一句。回话来得慢，频道就一直给它留着。",
      "next": "v6_watch_321"
    },
    "v6_watch_321": {
      "id": "v6_watch_321",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "一周后，这段航线有了固定的共同护航班次。联合管上游登记，矿站报实际要走的船，灰塔交能被复核的校准结果。护航团按表护送民船，锚点辖权和各艇旧账仍照原约定处理。调度台的班表边角，黄胶带缠了三层。",
      "next": "v6_watch_322"
    },
    "v6_watch_322": {
      "id": "v6_watch_322",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“渡鸦报到。今日领航交下一艇，夜枭守队尾，灰鸢检验合格再出库。”伊芙娜打开公频，“看见新情况直接叫。队尾听得见吗？听见就按一下，别省那点电。”",
      "next": "ending_watch_final"
    },
    "v6_watch_choice_1": {
      "id": "v6_watch_choice_1",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "一条线通向受困艇的挂点，一条线通向备好的救生筏。艇上的人同意撤离，也愿意配合保艇，只等你开口：这回损失由谁扛。",
      "choices": [
        {
          "id": "v6_watch_save_escort",
          "label": "保住护航艇：本舰牵引，扛侧推油耗和外板擦伤。",
          "next": "v6_watch_tow01",
          "reaction": "你把主缆交给本舰绞盘，灰鸢只校正挂点。伊芙娜点头，多批这段侧推；机库开始准备受力。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_escort_saved",
              "value": true
            }
          ]
        },
        {
          "id": "v6_watch_save_crew",
          "label": "先保民船通道，接出全部艇员，让空艇随牵引架离开。",
          "next": "v6_watch_screen01",
          "reaction": "你确认四个人都亮起出舱灯，把主缆接向救生筏。艇长关掉操舵席，最后一个离艇，顺手拔走了钥匙。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_crew_evacuated",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_watch_screen_held",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_watch_choice_2": {
      "id": "v6_watch_choice_2",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "battle",
      "tone": "combat",
      "expression": "neutral",
      "text": "锁架又逼上来。民船、护航艇、渡鸦号全在同一个频道，人人都知道下一段路的账要落在谁头上，没人先退。",
      "choices": [
        {
          "id": "v6_watch_wait_outer",
          "label": "引开锁架，逐船换位；晚一班，补给一起扛。",
          "next": "v6_watch_wait01",
          "reaction": "渡鸦号把影子让给民船，灰鸢将无人锁架往外引。护航艇接手临时取暖，伤员在舱里等着。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_delay_accepted",
              "value": true
            }
          ]
        },
        {
          "id": "v6_watch_send_team",
          "label": "机务班登无人锁架卸压，夜枭确认退路，灰鸢稳住姿态。",
          "next": "v6_watch_board01",
          "reaction": "两名地勤领好回收索和工具，铎兰逐个验过固定环。你只说了一句：薇拉喊停，所有人就停，包括呼吸。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_boarding_used",
              "value": true
            }
          ]
        },
        {
          "id": "v6_watch_precise_stop",
          "label": "复测射界，对无人动力筒短点射，花掉一部分护航弹药。",
          "next": "v6_watch_shot01",
          "requires": [
            "c6_fire_precise"
          ],
          "reaction": "诺瓦调出先前的射界记录，只拿它证停打边界，再测这次角度。伊芙娜给近防炮位第一份授权，你给第二份。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_ammo_spent",
              "value": true
            }
          ]
        }
      ]
    },
    "v6_watch_choice_3": {
      "id": "v6_watch_choice_3",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一班可以渡鸦号领，也能先交给已完成共同报位的护航艇。路怎么排都行，指挥得按约定交班。伤员、慢船、下一班的负荷，不会跟着指挥位一起转手就消失。",
      "choices": [
        {
          "id": "v6_watch_lead_first",
          "label": "渡鸦号先领第一班，灰鸢留架检查；近场交给同行艇，到点轮换。",
          "next": "v6_watch_front01",
          "reaction": "你把本舰排到船首，给近场护航艇留出判断位。伊芙娜公开交班时间，伤员到接泊点就转送。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_led_first",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_watch_rotation_agreed",
              "value": true
            }
          ]
        },
        {
          "id": "v6_watch_relieve_first",
          "label": "先送伤员，第一班交给同行艇；渡鸦号按时回来接下一班。",
          "next": "v6_watch_relief01",
          "reaction": "你把第一班队形交出去，渡鸦号转向接泊点。夜枭陪他们完成第一次换位，盯着对方真能接手才撤。",
          "effects": [
            {
              "type": "flag",
              "key": "ev6_watch_relief_first",
              "value": true
            },
            {
              "type": "flag",
              "key": "ev6_watch_rotation_agreed",
              "value": true
            }
          ]
        }
      ]
    },
    "ending_watch_final": {
      "id": "ending_watch_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "orbit",
      "speaker": "narration",
      "tone": "duty",
      "expression": "neutral",
      "text": "霜环护航团。头一班队形歪歪扭扭，没有哪条船能独自把所有人带过去。路是一段一段护出来的，指挥交到下一班手里。渡鸦号的呼号还挂在频道上，每次报完位置，都等最慢那条船回答。",
      "outcomeId": "ending_watch_final",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_watch_complete",
          "value": true
        },
        {
          "type": "flag",
          "key": "ending_watch_final_reached",
          "value": true
        }
      ],
      "closure": {
        "mechanism": "联合负责主干登记，矿站报船期，灰塔交校准结果。护航团靠现有锚点和被动测距领航，按班表接送过境船，通行权由各方共同维持。",
        "ship": "渡鸦号成为共同护航团的轮值旗舰。油料、弹药和修理按现有余量安排；交班时，下一班接过指挥。",
        "companions": [
          "伊芙娜：负责当班护航指令，交班时签清责任；自己的值勤和身份手续也由她签。",
          "铎兰：继续做机修长，把修理册和待办工单交给接班人，排好自己的归港假日。",
          "诺瓦：保存各方都能复核的现场记录，医疗资料和私人通信另行保管。",
          "薇拉：留在二号位，轮班教民船观察手。她自己排课和休息，也约了慢船上的人去看日出。"
        ],
        "protagonist": "你继续当班指挥，为自己签下的护航安排负责。值勤结束，把位置交给下一班，才轮到你安排自己的时间。"
      }
    },
    "v6_exodus_001": {
      "id": "v6_exodus_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "矿站的回信比三方答复短得多。三〇七站有人想走，有人急着先把孩子和病人送出去，也有人打算留到下一季。信末列了几个能接话的名字，附一张井口照片：积水漫过最下面一层台阶。",
      "next": "v6_exodus_002"
    },
    "v6_exodus_002": {
      "id": "v6_exodus_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“航道通了，井水可没跟着变清。”铎兰戳着那张井口照片，“走的人到沧澜住哪儿、干什么，先问清。留下的也得有滤网。别等最后一船开走，才发现泵房没人管，那乐子就大了。”",
      "next": "v6_exodus_003"
    },
    "v6_exodus_003": {
      "id": "v6_exodus_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“澜港旧转运区接得下。有顶棚，有公用净水，床还得再排。”诺瓦翻出港务回复，“按自愿迁居办，病例本人带着。我逐户问。一张总表替不了谁点头，也替不了谁反悔。”",
      "next": "v6_exodus_004"
    },
    "v6_exodus_004": {
      "id": "v6_exodus_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“各组联系人我来接。走、等下一班、留站，分开说。”伊芙娜点着船上的空位，“载人要占远航储备和战备空间。这笔账摊开讲，谁也别替别人大方。”",
      "next": "v6_exodus_005"
    },
    "v6_exodus_005": {
      "id": "v6_exodus_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一段通话接通，镜头对着矿站的公共水槽。一个女人提起水瓶，先晃底下的沉渣给这边看，再递给旁边人。她想带父亲走，哥哥要留下守夜班泵。两人挤在同一个镜头里，谁也没替对方答。",
      "next": "v6_exodus_006",
      "variants": [
        {
          "requires": [
            "cargo_recount"
          ],
          "text": "诺瓦翻出上次提出重数五个站时留下的联系记录，拨通这户人家。女人想带父亲走，哥哥要留站看泵。她没照旧名单上的人数报数，等两边都说完，才问这回还有谁同行。"
        },
        {
          "requires": [
            "cargo_extra"
          ],
          "text": "对面先认出渡鸦号，还记得那次船员肯从本舰储备里挪药出来。一位长者坐在桌边听，女儿要带他走，儿子想留站守泵。谁走谁留，两人还是各说各的，没让上回的情分替他们做主。"
        }
      ]
    },
    "v6_exodus_006": {
      "id": "v6_exodus_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“留站的人，我多问一句。”薇拉凑近屏幕，“先换滤网，还是停一晚泵、把积泥清出来？两样带的工具不一样。你们先说哪项更急。别按顺序答，按要命的答。”",
      "next": "v6_exodus_007"
    },
    "v6_exodus_007": {
      "id": "v6_exodus_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "镜头转到下一个人手里。他挽起裤脚站到水槽边，指着泵的进水口。屏上照不清的地方，他拿细杆慢慢拨开，把积砂翻出来。铎兰把工具卷摊在桌上，一边看一边挑要留站的东西。",
      "next": "v6_exodus_008"
    },
    "v6_exodus_008": {
      "id": "v6_exodus_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "铎兰挑出几件工具，铜色左手压住工具卷：“这套网，两包密封圈，留站上。下段怎么卸，我再讲一遍，然后你们自己装。下回漏了，至少先把漏口按住。按住以后，再喊救命。”",
      "next": "v6_exodus_009"
    },
    "v6_exodus_009": {
      "id": "v6_exodus_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“照各家说的办。接收点先给他们看，愿意走的再排班次。”你留着泵房那条通话窗，“滤网装好，出水看过，再挂断。别听一句‘差不多’就收线。”",
      "next": "v6_exodus_010",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_consent_checked",
          "value": true
        }
      ]
    },
    "v6_exodus_010": {
      "id": "v6_exodus_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o6_migrants_board",
      "tone": "duty",
      "expression": "neutral",
      "text": "转运驳靠上来，舱门边堆满软包。有人抱一只搪瓷盆，盆里裹着半捧土。有人只带换洗衣物，手却一直搭在旧木箱上。箱主留站，箱里几件工具托给去沧澜的妹妹，等她安顿好，寄封信回来。",
      "next": "v6_exodus_011",
      "presentationScene": "hold"
    },
    "v6_exodus_011": {
      "id": "v6_exodus_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "shot_o6_migrants_board",
      "tone": "duty",
      "expression": "pensive",
      "text": "“第一批的取暖和氧气算过了。重件另吊，别堵人住的地方。”诺瓦叫住舱口的人，“两条小驳愿意一起走。驾驶员到了，先领他们认路。认完再装货，免得装完才发现出不去。”",
      "next": "v6_exodus_012",
      "presentationScene": "hold"
    },
    "v6_exodus_012": {
      "id": "v6_exodus_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o6_migrants_board",
      "tone": "duty",
      "expression": "warm",
      "text": "“我带他们看主屏。”薇拉转向驾驶员，“先找最慢那条，再看哪儿能停。短报听不懂，就用你们平时的话说回来，我们对着核。核不上，就再来一遍，别不好意思。”",
      "next": "v6_exodus_013",
      "presentationScene": "hold"
    },
    "v6_exodus_013": {
      "id": "v6_exodus_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "一台小型加工机架吊进货舱，底下还留着矿站水印。它能补制常用阀套和轴衬，运到沧澜，几户人先有活干。吊架刚吃住重量，旁边留给担架转弯的宽度就窄了一半。地勤停住吊车，等这边重新排位。",
      "next": "v6_exodus_014"
    },
    "v6_exodus_014": {
      "id": "v6_exodus_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“大机床带不了，这架小的能干活。”铎兰绕到吊架边，“要装，就得拆咱们的远航检修架，工具另找地方塞。留给原站也用得上。到了岸上，先借别人的机器。脸皮厚点，活就来了。”",
      "next": "v6_exodus_015"
    },
    "v6_exodus_015": {
      "id": "v6_exodus_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“接收点有地方住，没有现成工厂。”照片拍到桌上，伊芙娜敲了敲边角，“第一周找谁借工具，谁能帮着开工，让带家的人先知道。别把人运下船，才知道第二天没活干。”",
      "next": "v6_exodus_016"
    },
    "v6_exodus_016": {
      "id": "v6_exodus_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "几个人围着机架蹲下，轮流转那只停住的手轮。一个准备迁走的青年愿先去码头做装卸；另一个想把机器带过去，给自己也给别人接修理活。商量了挺久，最后都同意让船方选安全的装法。两条路，都有人肯走。",
      "next": "v6_exodus_017"
    },
    "v6_exodus_017": {
      "id": "v6_exodus_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hold",
      "tone": "duty",
      "expression": "serious",
      "text": "“人按刚才定的上船。现在排机架，担架通道不能堵。”你转向铎兰，“设备带走，本舰就腾那排检修位。留站的话，借工具的事也接好。两头都办，别留半截。”",
      "next": "v6_exodus_018"
    },
    "v6_exodus_018": {
      "id": "v6_exodus_018",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "灰鸢和夜枭还停在各自机位。铎兰量过担架转弯半径，地勤挪开两只箱子。过舱门时，抱搪瓷盆的人掀了掀包布，摸了摸里头还潮的土。土没干，人已经进了船。",
      "next": "v6_exodus_choice_1"
    },
    "v6_exodus_leave01": {
      "id": "v6_exodus_leave01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "加工机架重新吊回矿站驳船。愿留下的师傅接住吊钩，站在机架边等铎兰把最后一遍拆装讲完。沧澜那边能借到工具的人被叫到一块，一项一项说清第一周先做什么。迁居者照原安排去放行李。",
      "next": "v6_exodus_leave02"
    },
    "v6_exodus_leave02": {
      "id": "v6_exodus_leave02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hold",
      "tone": "duty",
      "expression": "warm",
      "text": "“我上岸去借。借几天、怎么算，我跟师傅当面谈。”铎兰拍了拍机架，“这套别闲着。做出新活，让下班船捎一件来，我瞧瞧。做砸了也捎来，我照样瞧。”",
      "next": "v6_exodus_leave03"
    },
    "v6_exodus_leave03": {
      "id": "v6_exodus_leave03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "吊车退开，担架能整个转过舱门。居民把包放在床位旁边。矿站小驳上的人还守着自己的船。主屏上，两条随行航迹慢慢贴近渡鸦号，最慢那条先报了准备好。",
      "next": "v6_exodus_101",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_heavy_cargo_left",
          "value": true
        }
      ]
    },
    "v6_exodus_carry01": {
      "id": "v6_exodus_carry01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "远航检修架的固定螺栓一颗颗卸下来。这架子跟渡鸦号去过不少地方，拆散了也就是几根沾油的钢梁。地勤把还用得上的工具另装进小箱，先腾住人的通道。新机架低低落在货舱支座上，绑带从底下穿过去。",
      "next": "v6_exodus_carry02"
    },
    "v6_exodus_carry02": {
      "id": "v6_exodus_carry02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "铎兰看了眼拆空的位置：“往后大检修得找岸上。半夜想开吊车，也得等人开门。”他回身指着货舱，“这架送到就给他们用。先让日子转起来。咱们的架子没了，手还在。”",
      "next": "v6_exodus_carry03"
    },
    "v6_exodus_carry03": {
      "id": "v6_exodus_carry03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一批登舰的人给随行小驳留了两条走得通的过道。愿意接着驾船的居民亲手把货包系回舱里，没人催他们挤进母舰。加工机架占了原先放储备的位置，队列转向慢了一点。图上那条进场线被重新画宽。",
      "next": "v6_exodus_101",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_machine_carried",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_exodus_repair_rack_removed",
          "value": true
        }
      ]
    },
    "v6_exodus_101": {
      "id": "v6_exodus_101",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "矿站在后头缩成一块亮斑。起航前，留下的人把新滤网前后两杯水举到镜头边。积砂少了，杯底还带点颜色。铎兰把最后一包密封圈的位置又交代一遍。通话关掉时，那只拿杯子的手还朝这边挥。",
      "next": "v6_exodus_102"
    },
    "v6_exodus_102": {
      "id": "v6_exodus_102",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“两条小驳过了第一转。现在对得上，就照这个走。”观测值和锚点状态并到一张屏上，诺瓦敲了敲，“下一段我再测。旧坐标先别当准数，锚点不会给面子。”",
      "next": "v6_exodus_103"
    },
    "v6_exodus_103": {
      "id": "v6_exodus_103",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "队列快到货运岔口，三条警戒艇从废弃装卸圈外转出来。先亮停止灯，随后才接通话，要求返航。它们盯着小驳原属矿站的登记号，说设备和合同债务没清结，连驾驶员都得停下等着。",
      "next": "v6_exodus_104"
    },
    "v6_exodus_104": {
      "id": "v6_exodus_104",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "combat",
      "expression": "angry",
      "text": "“把有人舱标出来，让他们看清楚。”伊芙娜让渡鸦退到队尾，“两机准备出库，小驳保持航向。登记可以核，别拿锁定逼人回去。整段记录，我会送到他们上级面前。”",
      "next": "v6_exodus_105"
    },
    "v6_exodus_105": {
      "id": "v6_exodus_105",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "警戒艇没立刻开炮，先甩出一条拖索，想钩末尾小驳的外部货篮。索头擦过货篮，撕下一片薄铝皮。小驳尾灯猛偏，驾驶员松开过载的转向器，船又朝拖索摆回去。再差半秒，货篮就得开口。",
      "next": "v6_exodus_106"
    },
    "v6_exodus_106": {
      "id": "v6_exodus_106",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“我到你外侧了。”薇拉把语速压慢，“手先松一点，看夜枭在哪儿，再慢慢推回来。别追着拖索转。我等你稳住。不用赶成我这么快，赶快了会散。”",
      "next": "v6_exodus_107"
    },
    "v6_exodus_107": {
      "id": "v6_exodus_107",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o6_space_rearguard",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭在驳船侧前方减速，三组没武装的感应单元同时转向那条索。薇拉用负重左手托住索头附近的固定环，把拉力从薄货篮边挪开。灰鸢顺渡鸦号的牵引缆滑过去，在安全角切断索头。断索抽走，松缆被母舰绞盘卷回。",
      "next": "v6_exodus_108",
      "presentationScene": "spacebattle"
    },
    "v6_exodus_108": {
      "id": "v6_exodus_108",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“索断了，别抢推力。”你把灰鸢留在后方，“先把人固定好。三条艇我盯着，你们把队尾完整转过去。少一个人，我回头找你们算。”",
      "next": "v6_exodus_109"
    },
    "v6_exodus_109": {
      "id": "v6_exodus_109",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "第一发警告炮打在灰鸢侧上方，碎屑敲过肩甲。你把机体横过来，借装卸圈的残架挡住后头视线。警戒艇不敢直接轰穿残架，开始往两翼散。它们绕过障碍，比满载船队快。",
      "next": "v6_exodus_110"
    },
    "v6_exodus_110": {
      "id": "v6_exodus_110",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "combat",
      "expression": "worried",
      "text": "“本舰横过来能挡一会儿，挡不了太久。”铎兰指着货篮，“也可以丢那批旧矿料。他们得分艇去接。可那是船上几个人一季的工钱，先问本人。别替人慷慨。”",
      "next": "v6_exodus_111",
      "variants": [
        {
          "requires": [
            "ev6_w9_material_paid"
          ],
          "text": "“二号泵的备用板上次重建时抵出去了，按降档推力，撑不了多久。”铎兰指着矿料篮，“丢这批能分走一条追艇。钱是人家的，先问本人，别替他们松扣。”"
        }
      ]
    },
    "v6_exodus_111": {
      "id": "v6_exodus_111",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "combat",
      "expression": "neutral",
      "text": "小驳驾驶员把镜头转向身后。几个人拿绑带固定在椅子上，说话得凑到耳边。一个人低头看自己的手，冲镜头点头。另一个摊开手掌，问渡鸦号拦追兵要付什么。诺瓦把本舰燃料余量和矿料估价摆上同一张屏。",
      "next": "v6_exodus_112"
    },
    "v6_exodus_112": {
      "id": "v6_exodus_112",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“有人同意放矿料，可上岸的生活费也在里头。”诺瓦摊开两份估算，“走这条路，公用储备先补首周的床铺和炊具。用本舰推进挡，下一站就得补油，最早那班接驳赶不上。”",
      "next": "v6_exodus_113"
    },
    "v6_exodus_113": {
      "id": "v6_exodus_113",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“定一项，马上办。”伊芙娜切到炮组，“盯住两翼，火力让开小驳前方。队尾转完，全撤。谁慢谁负责断后，我不等第二遍。”",
      "next": "v6_exodus_choice_2"
    },
    "v6_exodus_fuel01": {
      "id": "v6_exodus_fuel01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号侧向推进器一齐亮起。大船横过残架边缘，把警戒艇的捷径压到自己舷侧。你顺母舰遮出的方向后撤，灰鸢肩甲擦过一片悬浮护栏。追来的炮火打中外部空箱，碎屑在队尾后面散开。",
      "next": "v6_exodus_fuel02"
    },
    "v6_exodus_fuel02": {
      "id": "v6_exodus_fuel02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“队尾通过。减推，保位，别追。”伊芙娜取消赶路档，“下一站该等多久就等多久。油已经花了，这条船不能再催。谁再喊快，自己去推。”",
      "next": "v6_exodus_fuel03"
    },
    "v6_exodus_fuel03": {
      "id": "v6_exodus_fuel03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "油量线停在新位置。诺瓦退掉最早那班接驳，港区回话，把渡鸦号排进后面的空位。小驳上的人保住了准备换钱的矿料，母舰得多付一夜取暖和泊位。铎兰走到发热的管线边，挂上不能再强推的牌子。",
      "next": "v6_exodus_121",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_fuel_spent",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_exodus_tide_delayed",
          "value": true
        }
      ]
    },
    "v6_exodus_ore01": {
      "id": "v6_exodus_ore01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "矿料篮从小驳底下脱开，轻轻碰了一下原支架。驾驶员亲手按住释放杆，一直按到锁灯全灭。三条警戒艇里，一条转去接货，另两条被它挤开的航迹逼得减速。你把灰鸢留进那道越拉越宽的空隙，等最后一条小驳转过去。",
      "next": "v6_exodus_ore02"
    },
    "v6_exodus_ore02": {
      "id": "v6_exodus_ore02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“灰鸢撤回。诺瓦，床铺炊具按承诺垫上，不扣他们以后的工钱。”你看着远去的货篮，“影像也给本人留一份。安顿下来想追账，再谈。该认的账，渡鸦认。”",
      "next": "v6_exodus_ore03"
    },
    "v6_exodus_ore03": {
      "id": "v6_exodus_ore03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "船队离开岔口，货篮在后头缩成一个暗点。少掉的那笔钱，原本够租一间小店。渡鸦号补的床铺炊具，只让第一周好过些。小驳上几个人把没拆开的价目单折起来，开始商量抵岸后谁先去找活做。",
      "next": "v6_exodus_121",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_ore_released",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_exodus_public_stores_spent",
          "value": true
        }
      ]
    },
    "v6_exodus_121": {
      "id": "v6_exodus_121",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "离开警戒艇视野，舱里没马上热闹。大家先摸身边的绑带，再捡刚才散落的东西。一个孩子的鞋滑到座椅底下，坐最里头的人手够不着，解下自己的鞋带，从座脚后面一点点钩出来。",
      "next": "v6_exodus_122"
    },
    "v6_exodus_122": {
      "id": "v6_exodus_122",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hold",
      "tone": "duty",
      "expression": "worried",
      "text": "“转弯那段我拨回去了。我听见有人怪自己按错。先是外头的索拖住你们，后来你们自己稳住了。”薇拉顿了顿，“安顿好了，我陪你们再练。这回不用躲炮火，练到不慌为止。”",
      "next": "v6_exodus_123"
    },
    "v6_exodus_123": {
      "id": "v6_exodus_123",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "小驳驾驶员坐到舱口边，听薇拉把刚才那段航迹一格一格倒回去。他伸手点了两次，在没有催促的安静里，把慌乱的那个转弯说清楚了。旁边的人给他留了一杯温水。水面晃着，船已经按港口的速度往下落。",
      "next": "v6_exodus_124"
    },
    "v6_exodus_124": {
      "id": "v6_exodus_124",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "planet_approach",
      "tone": "duty",
      "expression": "pensive",
      "text": "“澜港准入。母舰停旧泊位，人由本地船接上岸。”诺瓦把风报翻到下一页，笔尖点了点外侧堤口，“那儿关了。阵风还在涨，接收点已经在内侧铺防滑垫，落脚先看垫子，别踩水线。”",
      "next": "v6_exodus_125"
    },
    "v6_exodus_125": {
      "id": "v6_exodus_125",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "planet_approach",
      "tone": "duty",
      "expression": "neutral",
      "text": "沧澜从屏幕边缘顶上来。云层撕开一道口子，深色海岸露了一截；转运区的灯沿旧泊位次第亮起，像有人拿焊枪在夜里点了一排铆钉。两条矿站小驳在领航信号前收速，愿意自己靠泊的驾驶员把确认键按在掌下。渡鸦号收起远航才展开的警戒队形，掉头朝现成港区压过去。",
      "next": "v6_exodus_201"
    },
    "v6_exodus_201": {
      "id": "v6_exodus_201",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast",
      "tone": "duty",
      "expression": "neutral",
      "text": "靠泊后第一个早晨，海风把喊话吹得七零八落。母舰趴在旧锚位，岸上的大车顺着旧坡道来回碾，铁板响成一片。住内湾的一组人挤上港方接驳艇去转运区。伊芙娜站在舷梯口，一只手压着名单，把纸角转向每个人，让每人看清下一班的位置。",
      "next": "v6_exodus_202"
    },
    "v6_exodus_202": {
      "id": "v6_exodus_202",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "coast",
      "tone": "duty",
      "expression": "serious",
      "text": "“一班一班上，别挤。窗口关了就在这儿多住一晚，铺位留着。”伊芙娜把名单折回掌心，“药自己拿着，别塞进重箱。要留下照顾家人的，现在来跟我说，别等船开了再追。”",
      "next": "v6_exodus_203"
    },
    "v6_exodus_203": {
      "id": "v6_exodus_203",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast",
      "tone": "duty",
      "expression": "neutral",
      "text": "接收点把潮木床抬到墙边，中间腾出来堆行李，潮气从木板缝里往上返。铎兰带几个人去试公用水龙头，水细得可怜，慢慢接也能攒满一壶。你刚出棚门，内湾那边炸开三声短汽笛。下一秒，港务频道里有人抢了话头，音量猛地拔高。",
      "next": "v6_exodus_204",
      "variants": [
        {
          "requires": [
            "c3_dt_coast"
          ],
          "text": "从前走过的那段海堤你还认得。旧摊位换了顶棚，早先干燥的石缝里塞着水草。接收点正把潮木床抬到墙边。你没照记忆去指挥靠泊，先沿着新量尺核对当日水位。走出棚门，内湾连响三声短汽笛；紧接着，港务频道有人抢麦，声音陡然拔高。"
        }
      ]
    },
    "v6_exodus_204": {
      "id": "v6_exodus_204",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "combat",
      "expression": "worried",
      "text": "现场画面切到主屏。“第二班接驳撞上横浪，船头吊带卡死在旧桩上。主机停了，船尾还在摆。顶上四个人有应答，舱里还有一位老人。工作艇正在靠近，外侧太窄，兜不过去。”",
      "next": "v6_exodus_205"
    },
    "v6_exodus_205": {
      "id": "v6_exodus_205",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "岸边工作艇先在外侧警戒。你沿接驳路线折回母舰旧锚位，攀检修梯翻进灰鸢座舱。薇拉从二号位报夜枭就绪。束带扣死，两台机依次出库，短距转场砸上港区硬地。\n海水翻过矮堤，拍得灰鸢脚边发白。你贴着硬地摸向旧桩，避开看不清深浅的水面。夜枭在堤另一头落稳，右侧感应单元跟着浪尖上浮的船顶移动。接驳艇被浪挡下去一次，薇拉就停住，等它再露出来。",
      "next": "v6_exodus_206"
    },
    "v6_exodus_206": {
      "id": "v6_exodus_206",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“顶上四个还在，舱里无线电有回话。”薇拉等那排浪落下去，“水下看不清，船头抬起来再量。灰鸢停住，脚边已经掉渣。我送绳，岸绞盘拉。别抢，抢了绳会咬手。”",
      "next": "v6_exodus_207"
    },
    "v6_exodus_207": {
      "id": "v6_exodus_207",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o6_sea_transfer_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭的负重左手把救生绳递到接驳艇顶缘，机械手扣得很稳。港务工作艇上的人伸长钩接住，绕回岸绞盘缆头。灰鸢抬手挡住绳子会磨到的缺口，金属边缘蹭出一声刺耳的刮响。隔着座舱玻璃，你看见一个乘客挪到舱门边，把自己的围巾死死系在门把上，让里面的人认得出出口。",
      "next": "v6_exodus_208",
      "presentationScene": "seabattle"
    },
    "v6_exodus_208": {
      "id": "v6_exodus_208",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o6_sea_transfer_rescue",
      "tone": "combat",
      "expression": "worried",
      "text": "“工具篮挂住了，进水还在加。”铎兰盯着绳角，“割带，船头能正，工具沉进深槽。想留工具，就先让岸绞盘吃重量，人得多挨几轮浪，机体也得硬顶。你定，别让浪替我们定。”",
      "next": "v6_exodus_209",
      "presentationScene": "seabattle"
    },
    "v6_exodus_209": {
      "id": "v6_exodus_209",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o6_sea_transfer_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "老人从艇里伸出一只手，扶紧系着围巾的门把。离岸最近的人冲你喊，吊篮里有他父亲留下的工具，还有几户人凑出来的量具。他说放得下，嗓子却哑了。说完他又往水里看一眼，等你给个办法，让所有人一起离开。",
      "next": "v6_exodus_210",
      "presentationScene": "seabattle"
    },
    "v6_exodus_210": {
      "id": "v6_exodus_210",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "shot_o6_sea_transfer_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“先给顶上四个人挂救生绳，岸边准备保温毯。”你盯着舱门画面，“驾驶员继续报里面。谁不答话，立刻割带。数到三没声，也算不答。”",
      "next": "v6_exodus_choice_3",
      "presentationScene": "seabattle"
    },
    "v6_exodus_cut01": {
      "id": "v6_exodus_cut01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢的切割器贴上吊带，压下扳机。吊篮一沉，艇首猛地一轻，船头从浪里弹起半尺。薇拉让岸绞盘跟着收半圈，停住，等下一排浪过去。工作艇把老人抢到安全一侧，顶上的人一个接一个滑上岸。最后一个人离开前，伸手碰了碰空吊钩。",
      "next": "v6_exodus_cut02"
    },
    "v6_exodus_cut02": {
      "id": "v6_exodus_cut02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "worried",
      "text": "“五个都齐了。毯子先给舱里那位。”薇拉在公共频道里叫住想回头的人，“工具的事我听见了。今天先把人暖过来。浪没停，谁再往下走，我先把他拽回来。”",
      "next": "v6_exodus_cut03"
    },
    "v6_exodus_cut03": {
      "id": "v6_exodus_cut03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "medbay",
      "tone": "duty",
      "expression": "neutral",
      "text": "旧工具箱没浮上来。主人在医务间坐着，那把小锉刀还挂在腰边，他把它搁到膝上，指头来回拨锉柄，拨过去，又拨回来。铎兰解开自己的工具卷，摊在床边，请他挑两件这周先用着。",
      "next": "v6_exodus_221",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_tools_lost",
          "value": true
        }
      ]
    },
    "v6_exodus_rig01": {
      "id": "v6_exodus_rig01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢横身抵住缺口，夜枭把第二条缆套进吊篮主环。岸绞盘慢慢吃上力，缆绳发出绷紧的呻吟。头一排浪过去，旧桩底下又塌了一块石头。你把膝盖再压低，肩部关节爆出一声短促异响。绳子稳住了，吊篮的重量被从船头提了起来。",
      "next": "v6_exodus_rig02"
    },
    "v6_exodus_rig02": {
      "id": "v6_exodus_rig02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "worried",
      "text": "“船头起来了，开始收人。半圈，停……再半圈。”薇拉盯着顶上最后一个人，“抬头，让我看见你。好，接住了。五个全上岸。收绳，别让钩子回头砸人。”",
      "next": "v6_exodus_rig03"
    },
    "v6_exodus_rig03": {
      "id": "v6_exodus_rig03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "medbay",
      "tone": "duty",
      "expression": "neutral",
      "text": "工具篮吊上岸，一半器具得拆开清盐，油布上摆满了零件。几个人多挨了几轮冷浪，嘴唇发青，裹着毯子喝水。老人留在医务间吸氧。铎兰从机库发来检修图：灰鸢肩盖拆开，里头添了擦伤。下周的出动取消。",
      "next": "v6_exodus_221",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_tools_recovered",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_exodus_mecha_strained",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_exodus_cold_care_needed",
          "value": true
        }
      ]
    },
    "v6_exodus_221": {
      "id": "v6_exodus_221",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "晚饭时分，转运棚地上还是湿脚印，鞋底带进来的泥被踩成一片。港务把剩下的接驳全停到次日，渡鸦号多留一夜住舱，岸上也腾出一角给接人的家属。有人把被雨打歪的晾衣绳重新拉紧，头一件挂上去的衣服滴了很久的水。",
      "next": "v6_exodus_222",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_last_boat_saved",
          "value": true
        }
      ]
    },
    "v6_exodus_222": {
      "id": "v6_exodus_222",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "ground_workshop",
      "tone": "duty",
      "expression": "pensive",
      "text": "“空机具借到三天，按工时算。”他先把干工具一件件摆出来，“湿的另拆，今晚不烘，明早会起锈。明早我只带一班，下午得跟这儿的师傅学线路。我也有不会的，不丢人。”",
      "next": "v6_exodus_223",
      "variants": [
        {
          "requires": [
            "ev6_exodus_machine_carried"
          ],
          "text": "“带来的机架放进棚里了，先验电，再试一只阀套。”他把湿工具拣到一边，“明早我带一班，下午跟岸上师傅认线路。门钥匙也得有人接，不能只等我一个人来开。锁坏了，全棚陪我喝海风。”"
        }
      ]
    },
    "v6_exodus_223": {
      "id": "v6_exodus_223",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ground_workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "工坊的桌子矮，铎兰坐下时膝盖挪了两次，最后干脆侧着腿。他把几件工具推到桌心，让矿站来的青年先挑顺手的活。那人把一只旧阀拆成几小堆，放下螺丝刀，捏起最薄的那片垫片，说了第一句有把握的话，手指在垫片上敲了敲，没再缩回去。",
      "next": "v6_exodus_224"
    },
    "v6_exodus_224": {
      "id": "v6_exodus_224",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "city",
      "tone": "duty",
      "expression": "warm",
      "text": "“家信通了。”她把照片一张张递回各自手里，“问来问去都是到没到、吃什么、汤里有没有肉。还没人催着回去。各家自己挑照片发，病例自己收好，留个能联系上的号码就行。别把船号写上去，省得我又被叫去问话。”",
      "next": "v6_exodus_225"
    },
    "v6_exodus_225": {
      "id": "v6_exodus_225",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "duty",
      "expression": "neutral",
      "text": "你在公用通讯台旁听见那女人跟留站的哥哥说话。她把父亲的床头转过去给他看，又举起棚外那件还没干的衣服。哥哥把水槽里的滤网拍给她看，问那边的水什么味。两个人都笑了。笑声过去，他们开始说下一封信怎么送，谁先写，谁去排队。",
      "next": "v6_exodus_226"
    },
    "v6_exodus_226": {
      "id": "v6_exodus_226",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“接收点缺什么，大家都看见了。”伊芙娜展开管路图，指尖压住几条红线，“远航准备留着，岸上就得另找长期供热。辅助设备接过去，本舰起航按周算，不能一声召集马上走。谁想走，先看这张图。”",
      "next": "v6_exodus_227"
    },
    "v6_exodus_227": {
      "id": "v6_exodus_227",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "主屏上展开几段量过的管路，蓝线是水，红线是热。铎兰指着住舱供暖和净水辅助设备，跟锚链注入口各隔着一道舱壁。哪些能接到岸上，哪些必须留在舰内保安全，他一项项圈清楚，圈完把照片一张张摆在桌面上。",
      "next": "v6_exodus_228"
    },
    "v6_exodus_228": {
      "id": "v6_exodus_228",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“我想留下教小驳靠岸，也跟港方轮近岸救援。”薇拉看着海图，手指压在泊位线上，“夜枭停机，我就去上课。哪天想换个地方，我自己再安排。别替我排满。”",
      "next": "v6_exodus_229"
    },
    "v6_exodus_229": {
      "id": "v6_exodus_229",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "pensive",
      "text": "“接下这批人，住的也得安排妥当。”你在地形图上确认实测管路，“渡鸦转去安置和救护支援，远航先不接。将来要走，先给岸上换好人和设备，再谈起锚。”",
      "next": "v6_exodus_230",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_port_conversion_committed",
          "value": true
        }
      ]
    },
    "v6_exodus_230": {
      "id": "v6_exodus_230",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "几天后，船边多出两道软管，一粗一细，顺着舷梯垂下去。住舱辅助机按新负荷转起来，比从前慢半拍，声音也沉。岸上水桶里冒热气，薄薄一层贴着桶沿散开。拆下来的远航备件按用途分箱，能移交的送进工坊，必须留存的原样锁好。母舰还是那条船，离港检查表却从一晚涨成了几页。",
      "next": "v6_exodus_301"
    },
    "v6_exodus_301": {
      "id": "v6_exodus_301",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "一个月后，堤口的木牌换过一块。牌面顶上写当地潮时，下面一排才是接收点的值班姓名。海风把小字磨花，值夜的人找了块透明旧板压上去。有人头一回把自己的名字写进排班，写歪了，也没擦掉重来。",
      "next": "v6_exodus_302"
    },
    "v6_exodus_302": {
      "id": "v6_exodus_302",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "coast",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“联合还在追问矿料和船号。赤垣商行答应送三趟，按趟结钱。”她顺手把潮报发出去，“以前报给灰塔的资料照旧。这里的潮位归谁量、谁来发，还在磨。住是住下了，剩下的麻烦不少，够我们再磨几个来回。”",
      "next": "v6_exodus_303"
    },
    "v6_exodus_303": {
      "id": "v6_exodus_303",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "coast",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "诺瓦把新画的潮位格摊开给你看，纸角压着一枚螺母。手边那杯水里泡着两片果皮，切得厚，浮在水面打转。街口小店教她这么喝。堤上有人喊她去看量尺，她先应了一声，又低头把果皮捞出来，皱着眉尝了一口，喉头动了动，没吭声。",
      "next": "v6_exodus_304"
    },
    "v6_exodus_304": {
      "id": "v6_exodus_304",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "coast",
      "tone": "off_duty",
      "expression": "happy",
      "text": "诺瓦被酸得眯起眼，半天才缓过劲。“肯定少教了一步，明天我去问。到时候你提醒我买小份，别提一整队的量。这街走两步就到，缺了再补。”她把杯子推远，“谁再让我一口闷，我让他先喝。”",
      "next": "v6_exodus_305"
    },
    "v6_exodus_305": {
      "id": "v6_exodus_305",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "city",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "伊芙娜的第一堂课摆在转运棚侧边，一块旧舱板当黑板。下课以后，孩子们把演练用的空桶拎起来当鼓敲，敲得满棚回音。她走到摊前排队买热食，收钱的问要几份。她回头数了数身后跟着的人，才报数，顺手把最小的那个往前推了推。",
      "next": "v6_exodus_306"
    },
    "v6_exodus_306": {
      "id": "v6_exodus_306",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "city",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“上午有演练，下午空着。”伊芙娜朝等她的人看过去，把袖口往上挽了挽，“答应陪他们走到下一座桥。今天不赶船，见到哪块石头好看，就停一停。谁嫌慢，可以先走。”",
      "next": "v6_exodus_307"
    },
    "v6_exodus_307": {
      "id": "v6_exodus_307",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ground_workshop",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "铎兰把工坊的窗推开一条缝，风里的盐味钻进来，带着烤焦的甜味。最年轻的学徒端来一小碟烤坏的点心，说炉温跟刻度对不上。他掰开一块，先咬没焦的那半边，嚼了两下，再指着里头发软的地方让学徒看。桌上那只修到一半的阀门没人再去碰。",
      "next": "v6_exodus_308"
    },
    "v6_exodus_308": {
      "id": "v6_exodus_308",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "ground_workshop",
      "tone": "off_duty",
      "expression": "happy",
      "text": "铎兰挑了没焦的那块。“能吃。下回先烤两个试，别一炉全赔进去。”盘子推回学徒手边，“焦的别扔，掰碎了喂港口的鸟，也算给它们加餐。明天准时接班。我约了人去看海，这回不想又让人等。”",
      "next": "v6_exodus_309"
    },
    "v6_exodus_309": {
      "id": "v6_exodus_309",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shoreside_room",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "薇拉搬进岸上的房间，窗朝一条窄巷。停摆的秒表搁在窗台，旁边是旧货摊淘来的收音盒，开关拧到某个位置就沙沙响。你到门口时，她正照说明书转天线，桌上两副筷子还没拆纸套，碗沿磕了个小口。",
      "next": "v6_exodus_310"
    },
    "v6_exodus_310": {
      "id": "v6_exodus_310",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shoreside_room",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“我自己挑的。早上有点吵。”薇拉望一眼窄巷，把窗推开半掌，“推车一响，就知道有人开始做饭了。小驳下周自己跑一趟，我留在岸上等。我也想试试，等人回来是什么滋味。”",
      "next": "v6_exodus_311"
    },
    "v6_exodus_311": {
      "id": "v6_exodus_311",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shoreside_room",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她把天线转回靠窗那侧。收音盒里有人唱了一句，尾音被杂声吞掉，她没急着关。窗外脚步经过，锅盖碰锅沿的声音混进歌里。薇拉侧耳听了一会儿，从纸套里抽出一副筷子，掰开，把毛刺在指腹上蹭掉。",
      "next": "v6_exodus_312",
      "nextIf": [
        {
          "requires": [
            "vera_word_used"
          ],
          "next": "v6_exodus_harm01"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "next": "v6_exodus_bond01"
        }
      ]
    },
    "v6_exodus_312": {
      "id": "v6_exodus_312",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shoreside_room",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“今晚想吃那家的面。里头那种叶子，我还没问名字。”薇拉拿起筷子，在桌沿轻轻顿齐，“你要回船上就先忙。等开锅再说，想加一份还来得及。别站门口，坐。”",
      "next": "v6_exodus_313"
    },
    "v6_exodus_313": {
      "id": "v6_exodus_313",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o6_port_support",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "天擦黑，渡鸦号的舷灯落在近处的水面上，碎成一片晃动的光。有人推小车把洗好的被褥送回船，另一辆载着修好的阀套去新开的工坊，车轮压过湿石板。远处一条货船鸣笛出港，母舰没跟着松缆。明天还有一批自愿来的人，还有一封要寄回矿站的家信。",
      "next": "ending_exodus_final",
      "presentationScene": "coast"
    },
    "v6_exodus_bond01": {
      "id": "v6_exodus_bond01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shoreside_room",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“给你留的。”第二只碗挪到跟前，碗底在桌上磨出轻轻一声，“坐窗边吧，收音盒这面清楚。刚找到的台，想先让你听听。面要坨了，先吃。”",
      "next": "v6_exodus_312"
    },
    "v6_exodus_harm01": {
      "id": "v6_exodus_harm01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shoreside_room",
      "tone": "off_duty",
      "expression": "serious",
      "text": "“那句口令，我还记着。”薇拉的手停在门边，没有让开，也没有关门，“今天请你进来，是我自己愿意。哪天想一个人待着，我也会关门。我说到这儿就到此为止，别替我说其实没关系。”",
      "next": "v6_exodus_312"
    },
    "v6_exodus_choice_1": {
      "id": "v6_exodus_choice_1",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "吊车停在半空，人的去留都问过了。接下来要定一套加工机架放哪儿，还有迁走的人和母舰各自舍得放下什么。钢索绷着，下面的通道不能堵死。",
      "choices": [
        {
          "id": "v6_exodus_leave_machine",
          "label": "机架留在矿站，担架通道不让。上岸先借别人的机具开工。",
          "next": "v6_exodus_leave01",
          "reaction": "你让吊车沿原路退回。矿站和接收点各有一组人开始清点能用的工具，扳手按尺寸排开，缺的记在纸上。",
          "effects": []
        },
        {
          "id": "v6_exodus_carry_machine",
          "label": "拆掉渡鸦号的远航检修架，腾出地方运走加工机架。以后大修得靠岸上工坊。",
          "next": "v6_exodus_carry01",
          "reaction": "你点头让船方让出长期检修空间，地勤拧下第一根钢梁的螺栓。居民照原安排离站，母舰和自愿随行的小驳照旧接人。",
          "effects": []
        }
      ]
    },
    "v6_exodus_choice_2": {
      "id": "v6_exodus_choice_2",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "警戒艇从两翼散开，队形还没合拢。载人的船必须一起走。手里能拿出来的只有两样：母舰的赶路燃料，或者居民点头让出的这季矿料。追兵在后面咬着，没时间两头都保。",
      "choices": [
        {
          "id": "v6_exodus_burn_cover",
          "label": "渡鸦用侧推挡住追兵，矿料保住。到下一站补油，接驳晚一班。",
          "next": "v6_exodus_fuel01",
          "reaction": "你把赶路的余量换成队尾那截距离。伊芙娜确认推进只开到小驳转完向，多一秒都不给。",
          "effects": []
        },
        {
          "id": "v6_exodus_release_ore",
          "label": "照居民的同意放开矿料篮，让追兵分艇去接货。接收点头一周的起居先由母舰储备垫上。",
          "next": "v6_exodus_ore01",
          "reaction": "小驳驾驶员收到你的确认，手按上船里的释放杆。诺瓦把本舰垫出的床铺和炊具另记进公用储备，一笔一笔念给库房听。",
          "effects": []
        }
      ]
    },
    "v6_exodus_choice_3": {
      "id": "v6_exodus_choice_3",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "seabattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "屋顶的人已经系上救生绳，舱里还有回应。吊篮压在船首，下一排浪正在堤外拱起来，白沫已经翻过堤沿。谁那边断了回应，就得立刻放弃货物。",
      "choices": [
        {
          "id": "v6_exodus_cut_basket",
          "label": "割开吊带，先救人。旧工具和量具沉进深槽，认了。",
          "next": "v6_exodus_cut01",
          "reaction": "你让岸上绞盘准备收人。灰鸢切向承重吊带。货损大家以后一起补，不拿获救者往后的收入抵账。",
          "effects": []
        },
        {
          "id": "v6_exodus_rig_basket",
          "label": "岸上绞盘先接工具篮。多扛几轮浪，机体关节会磨，医务停留也要多算。",
          "next": "v6_exodus_rig01",
          "reaction": "薇拉先确认驾驶员还能回应。夜枭送第二条缆过去。岸上医护把保温和氧气摆到跟前，毯子烘热了才往前递。",
          "effects": []
        }
      ]
    },
    "ending_exodus_final": {
      "id": "ending_exodus_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "shot_o6_port_support",
      "speaker": "narration",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "迁航。渡鸦号下一张工作表换了内容：送药、接人，还有一条没修好的热水管。海风从新开的窗灌进来，带着盐和面汤味。工坊里有人等接班，屋里有人等面开锅，桌上摊着一封写到一半的信，地址是矿站。",
      "outcomeId": "ending_exodus_final",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_exodus_complete",
          "value": true
        },
        {
          "type": "flag",
          "key": "ending_exodus_final_reached",
          "value": true
        }
      ],
      "presentationScene": "coast",
      "closure": {
        "mechanism": "迁居的人到澜港安顿，留守矿站的人收下滤网和工具，补给联络继续。矿权和航道争执仍在谈，船只照实测航迹出入。",
        "ship": "渡鸦号退出远航战备，停在旧港位，腾出住舱和救护床位，接上岸边的生活设施。将来若要远航，先找好岸上接替，再花几周复接设备。",
        "companions": [
          "伊芙娜：在港区教靠岸演练，下课后有自己的下午，可以陪居民走走海堤。",
          "铎兰：在工坊教修理，也跟当地师傅认电路。工具按借用清单归还，下午的活交给接班人。",
          "诺瓦：发当地潮报，接通家信；各方资料照原来的约定保管，病例留给本人。",
          "薇拉：参加近岸救援和小驳教学，在岸上租下一间房。她安排自己的出门和休息，也有了能请同伴吃饭的地方。"
        ],
        "protagonist": "你接下住处、救援和岸上补给的协调工作。每家去哪里、以后怎样过，都由他们自己来告诉你。"
      }
    },
    "v6_lightship_001": {
      "id": "v6_lightship_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "第七段主标回到航图，外侧维修支路还空着一个小圈，像掉了一颗牙。那里原本停着给巡检艇换电的服务浮标，系缆在战斗里被打断。标芯还在发报，壳体在另一处反光，两半正慢慢分开。三条满载矿船停在空圈外，谁也不肯先探头去看。",
      "next": "v6_lightship_002"
    },
    "v6_lightship_002": {
      "id": "v6_lightship_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“主线能走，这个换电口还没查过。”诺瓦把三条矿船的询问转进来，舱里连响三声提示，“绕大港得多付油钱，还得排队。它们就想知道今天能不能在这儿换，下回坏了找谁修。问得倒都挺实在。”",
      "next": "v6_lightship_003"
    },
    "v6_lightship_003": {
      "id": "v6_lightship_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“大舰队不会为三条慢船一直停着。”伊芙娜扫了眼本舰配置，指尖在本舰舱段上敲了两下，“要接，就留工坊、住舱和巡检艇歇脚的地方。渡鸦会少多少航行能力，先讲清楚，再排班。账摊开算，别拿好听话垫着。”",
      "next": "v6_lightship_004"
    },
    "v6_lightship_004": {
      "id": "v6_lightship_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "铎兰在台上摆了三块拆下来的旧铭牌，分别指着主推进、航行散热和工坊长时供电。桥接座不在里头。原先撑短时高负荷的回路要改成每天稳定给检修台供电，船就没了随时长程追赶的力气。底下有人拿笔敲桌，等着听代价。",
      "next": "v6_lightship_005"
    },
    "v6_lightship_005": {
      "id": "v6_lightship_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“姿态和近处转泊能留。想跑远路，得进坞把那几段接回来，按周算。”铎兰点了点铭牌，指节在铁皮上敲出脆响，“换电、修壳、测距，都得人轮着出去。靠一盏灯自己亮着，不成。灯不会拧扳手，人会累。”",
      "next": "v6_lightship_006",
      "variants": [
        {
          "requires": [
            "c2_hd_dark"
          ],
          "text": "“以前旧电池那盏灯，只够撑约好的那段时间。”铎兰点着三块铭牌，“要天天让巡检艇来换电，住舱、工坊、散热都得留。近处能转泊，远航得进坞复接，按周算。别指望一盏灯自己变出个船坞。”"
        }
      ]
    },
    "v6_lightship_006": {
      "id": "v6_lightship_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“我先去看。”薇拉转向检修图，指尖落在靠外侧的支路，“普通巡检艇靠不靠得上？要是只有夜枭能进去，哪天我想歇班，谁来替我？总不能让夜枭连轴转。”",
      "next": "v6_lightship_007"
    },
    "v6_lightship_007": {
      "id": "v6_lightship_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "你把通知留在临时栏，用磁钉压住一角。“先回收，现场试。至少两班都能独立做，再算稳定服务。别让后船以为这儿已经随到随换。谁都能来，也得谁都能干。”",
      "next": "v6_lightship_008"
    },
    "v6_lightship_008": {
      "id": "v6_lightship_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "neutral",
      "text": "机库多了辆很小的拖车，载着矿船借来的接头和一卷旧保温毯，轮子吱呀响。送东西的人指着自己的巡检艇，把舱门高度报给铎兰。灰鸢旁的地勤把试验支架压低一格，让穿普通舱外服的人也摸得到最里面的卡扣。",
      "next": "v6_lightship_009",
      "variants": [
        {
          "requires": [
            "c6_entry_labor"
          ],
          "text": "一辆小拖车载着矿船的接头和保温毯进库，刹车时往下沉了沉。静默壁那张六小时劳务单还没做完；上次接挂完把标准件还了回去，算不上完整的吊装经历。今天送接头的人先报了自己巡检艇的舱门高度，地勤照尺寸降下试验架，厚手套也伸得到卡扣。"
        }
      ]
    },
    "v6_lightship_009": {
      "id": "v6_lightship_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "warm",
      "text": "“先别焊死。”铎兰把支架往里转了点，让卡扣露出来，“让他戴着手套真拆一遍。留个接头给他们试，试完一起拿回去。拆坏了算我的，装不回去算他的。”",
      "next": "v6_lightship_010"
    },
    "v6_lightship_010": {
      "id": "v6_lightship_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢先出机库，夜枭隔一段距离跟上，推进器喷口在真空里只留下短促蓝影。服务浮标躺在残件堆里，反光外壳转到某个角度才露出边角。旁边一截断掉的起重臂朝它慢慢压近，臂端挂着两只废弃工具箱，每转一圈，就把周围的小碎片拨向不同方向。",
      "next": "v6_lightship_011"
    },
    "v6_lightship_011": {
      "id": "v6_lightship_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“边缘一直被挡着，右侧镜头还没看全。”薇拉盯着画面等壳体转过来，“上面没裂，底下还得看。标芯那根线露铜了，别拽线。谁拽断，谁自己下去接。”",
      "next": "v6_lightship_012"
    },
    "v6_lightship_012": {
      "id": "v6_lightship_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o7_buoy_salvage",
      "tone": "combat",
      "expression": "neutral",
      "text": "你把灰鸢贴到较大的残片后头，让肩甲接住一小团碎屑，装甲叮叮作响。夜枭停在标芯附近，负重左手抓住原有提环，没碰那根露铜的线。标芯不动了。一盏很弱的检修灯从裂开的接口罩里亮起来。",
      "next": "v6_lightship_013",
      "variants": [
        {
          "requires": [
            "c8_chain_cut_clean"
          ],
          "text": "灰鸢躲到较大的残片后面，肩甲上还留着旧缆桥的擦痕。上回切得干净，你没把它当成这次的保险。等夜枭重新报了遮挡角度，你才靠近标芯。薇拉用负重左手抓住原有提环，露铜的尾线晾在一旁，没受拉。"
        }
      ],
      "presentationScene": "spacebattle"
    },
    "v6_lightship_013": {
      "id": "v6_lightship_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "shot_o7_buoy_salvage",
      "tone": "combat",
      "expression": "serious",
      "text": "“芯稳了。渡鸦送主缆，灰鸢校钩位。”你盯着那道慢慢压近的断臂，把推进压到最低，“趁它还没压到，能把壳拉出来吗？给个准话。”",
      "next": "v6_lightship_014",
      "presentationScene": "spacebattle"
    },
    "v6_lightship_014": {
      "id": "v6_lightship_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o7_buoy_salvage",
      "tone": "combat",
      "expression": "worried",
      "text": "“直拉，它会弹过来，连人带壳一块儿甩。”铎兰展开接触角图，“保壳，得让本舰空架替它蹭开，外板也要赔进去。只收芯，现在就能走。可没了壳，以后换电更慢，每班都得多出一个人。省下的板子，拿夜班填。”",
      "next": "v6_lightship_015",
      "presentationScene": "bridge"
    },
    "v6_lightship_015": {
      "id": "v6_lightship_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号的主缆到了灰鸢手边。你让钩环穿过浮标的旧承力眼，试拉，壳里没传出新的断裂声。起重臂还在转，末端的工具箱已经扫到标芯上方。薇拉报出下一次可能接触的位置，保不保壳，留给母舰定。",
      "next": "v6_lightship_016"
    },
    "v6_lightship_016": {
      "id": "v6_lightship_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“只能擦开，整根臂不能接到船上。”伊芙娜在图上留出撤回线，“保壳就沿这个斜面走。撤芯现在收。定了，后面的装法照损失改。别磨蹭，那片外板我赔得起，人赔不起。”",
      "next": "v6_lightship_choice_1"
    },
    "v6_lightship_shell01": {
      "id": "v6_lightship_shell01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号外侧的空架迎上起重臂侧面，主缆在你手边越拉越直，张力表顶到黄区。大船没去撞它，只让斜架把接触点一点点送开。断臂擦过空架，扯走一片薄板，翻着筋斗飞进黑里。灰鸢趁这段短空隙把壳体挂正，母舰绞盘把它拖出残件堆。",
      "next": "v6_lightship_shell02"
    },
    "v6_lightship_shell02": {
      "id": "v6_lightship_shell02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "pensive",
      "text": "“壳回来了，空架少了一角。”铎兰指着翻起来的铁皮，指节在铁皮上敲了两下，“先清毛边，封检修口，别让下趟出机挂住。保温层留着。巡检的人能少挨顿冻。少的那角，记我账上。”",
      "next": "v6_lightship_shell03"
    },
    "v6_lightship_shell03": {
      "id": "v6_lightship_shell03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "两名地勤把扯坏的架角抬回机库，铁皮一路刮着地面。借接头的人站在旁边，看铎兰把完整的壳体转到检修面朝外的位置。他伸手去取卡扣，第一次没够着，第二次才卸下来。渡鸦号赔进去的那块外板，钉在待修架顶层。",
      "next": "v6_lightship_101",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_buoy_recovered",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_lightship_shell_saved",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_lightship_hull_scraped",
          "value": true
        }
      ]
    },
    "v6_lightship_core01": {
      "id": "v6_lightship_core01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "你收回通向外壳的挂钩，让主缆接住夜枭稳着的标芯。两台机体沿来路后撤。起重臂末端随后撞上浮标壳，压出一道深折，保温碎片从标芯背后四散开。夜枭的左手一直守在提环旁，等绞盘真吃住重量，才松开。",
      "next": "v6_lightship_core02"
    },
    "v6_lightship_core02": {
      "id": "v6_lightship_core02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar",
      "tone": "duty",
      "expression": "serious",
      "text": "“芯能用，壳没了。”铎兰挪开检修架，露出底下压皱的图纸，“找个挡得住的地方装上。往后靠艇、出舱都多一趟，工时照实排。别把今天省下的船板钱，转成夜班的加活。夜里的人也要睡觉。”",
      "next": "v6_lightship_core03"
    },
    "v6_lightship_core03": {
      "id": "v6_lightship_core03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar",
      "tone": "duty",
      "expression": "neutral",
      "text": "矿船的人把带来的保温毯铺开，跟地勤一起试着包住标芯不散热的那部分。第一种绑法会挡住卡扣，拆了重来，毯角被来回折得起了毛。新架子比原壳难照料。几个人蹲在旁边，把最容易摸错的一处接头刷成了亮黄色。",
      "next": "v6_lightship_101",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_buoy_recovered",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_lightship_open_frame",
          "value": true
        }
      ]
    },
    "v6_lightship_101": {
      "id": "v6_lightship_101",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "回收件在工坊亮了大半夜，焊锡味混着冷掉的茶。巡检艇带的接头插上去，电池能稳定充电，旁边的计时器走完一整格。护罩敞着，铎兰把椅子让给送接头的人，请他从头再做一遍。那人停在第三步问了一句，铎兰当场改了标记。",
      "next": "v6_lightship_102"
    },
    "v6_lightship_102": {
      "id": "v6_lightship_102",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "workshop",
      "tone": "duty",
      "expression": "pensive",
      "text": "“外面的路也让他们走。”薇拉拿起航图，用笔尖点出第一圈，再点外圈，“第一圈我领，第二圈他们报。我只在有危险时喊停。趁练习，把不懂的问完。问傻问题，比撞上残片便宜。”",
      "next": "v6_lightship_103"
    },
    "v6_lightship_103": {
      "id": "v6_lightship_103",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "愿意来的人从各条矿船过来，会议室没坐满，长桌尽头空出一排椅子。一个人只能排五天。另一个要先带孩子回站，半个月后才能接班。伊芙娜把两段空白留在班表里，没逼谁把休息日让出来。空着，就意味着少开两个服务时段。",
      "next": "v6_lightship_104"
    },
    "v6_lightship_104": {
      "id": "v6_lightship_104",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“五天就五天，半个月后我再问。”伊芙娜留着两处空格，笔帽在格子上轻敲，“没人接就先关窗口，提前通知来船。休息、回家都按各人的安排，不拿人情填班。谁家里有事，别憋到排班表上来才说。”",
      "next": "v6_lightship_105"
    },
    "v6_lightship_105": {
      "id": "v6_lightship_105",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“我带两班装，第三班看你们自己拆。”铎兰拉开负荷表，把住舱、通风、医务三项圈在一起，“这三项先保住。能挪的是空机库的热和充电班次。别拿人挨冻省那一点。省下来的电，不够买一盒冻伤膏。”",
      "next": "v6_lightship_106"
    },
    "v6_lightship_106": {
      "id": "v6_lightship_106",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o7_power_conversion",
      "tone": "duty",
      "expression": "neutral",
      "text": "主推进配电间的隔离灯一盏盏变暗，最后只剩应急红灯。铎兰用仪表确认每段真失了电，才让地勤把远航功率调节柜的馈线移到固定检修负载上。两条航行散热的支路也改了阀位，旁边挂上新流向牌。桥接座保持原样，没人把手伸进它的接缝。",
      "next": "v6_lightship_107",
      "presentationScene": "reactor"
    },
    "v6_lightship_107": {
      "id": "v6_lightship_107",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "reactor",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一批待充电池推上测试台，渡鸦号轻轻一晃，杯里的水在桌沿打了个转。推进席照旧能调姿态，原先那段持续高档却调不动了。操舵员退出旧的远航预备程序，在旁边画了个圈，写上等船坞复接。",
      "next": "v6_lightship_108"
    },
    "v6_lightship_108": {
      "id": "v6_lightship_108",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "reactor",
      "tone": "duty",
      "expression": "serious",
      "text": "“把实测结果通报出去。”你退出远航预备页，把确认键按到底，“渡鸦留作维修灯船，能转泊，能避险。要再走远路，先找船坞和接替设备。别再答应随叫随走。谁要借船，先看这张限制表。”",
      "next": "v6_lightship_109",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_propulsion_committed",
          "value": true
        }
      ]
    },
    "v6_lightship_109": {
      "id": "v6_lightship_109",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "第二组电池接进来，工坊的灯猛地一沉，自动保护切断充电台，风扇声跟着低下去。铎兰顺着发热的接头摸到隔热边缘，找到一处压得不紧的旧端子。刚学完的人取来量表，照自己的记录把那项重测，手没抖。",
      "next": "v6_lightship_110"
    },
    "v6_lightship_110": {
      "id": "v6_lightship_110",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "workshop",
      "tone": "duty",
      "expression": "worried",
      "text": "“这段热坏了，别硬拧。”铎兰抽出备用端子，往桌上一磕，“换完跑满一次。要多开充电台，空机库没人时就降温。检修间要一直暖，就轮流充，外头多等一班。想多充的，先去排号，别堵门口。”",
      "next": "v6_lightship_111"
    },
    "v6_lightship_111": {
      "id": "v6_lightship_111",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "workshop",
      "tone": "duty",
      "expression": "serious",
      "text": "“货能等多久，我逐船问过了。”诺瓦把预约单摊开，指尖顺着船名往下划，“轮流充会少接一批，先报满。连续开也只到实测上限，别多收。人回机库前，暖风先得到位。别让货主等，也别让人冻着等货。”",
      "next": "v6_lightship_112"
    },
    "v6_lightship_112": {
      "id": "v6_lightship_112",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "有人在班表边上画了个热水杯，提醒从舱外回来先去住舱缓一缓，杯口还描了三道热气。带孩子回站的人说，更想等一个暖好的工位。赶着送货的愿意换更早一班。两边都把自己的理由讲清了。灯船第一周怎么运转，等你点头。",
      "next": "v6_lightship_choice_2"
    },
    "v6_lightship_power01": {
      "id": "v6_lightship_power01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "充电台一直开着，空机库没人的时候降了温。回收班进舱前，铎兰先把暖风开足，才放人过隔离线。地勤开始习惯早一点收工具，谁也不想被关在冷机库里等下一班。想临时加做一项检修的，得等下一个暖好的时段。",
      "next": "v6_lightship_power02"
    },
    "v6_lightship_power02": {
      "id": "v6_lightship_power02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“多的一批约满了。”诺瓦退回一条临时申请，在屏幕角上补了个红叉，“再来的排下班。最后那船走之前，先把机库暖起来，别耽误接班的人开工。谁插队，谁去把暖风看住。”",
      "next": "v6_lightship_power03"
    },
    "v6_lightship_power03": {
      "id": "v6_lightship_power03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "灯船的热量跟着新班次走。住舱照常有人喝水、晾衣服，水汽在窗上结了一层。空下来的机库听不到什么动静，只有管道偶尔热胀，咔一声。头一次被推迟的额外检修，落到了次日上午。",
      "next": "v6_lightship_121",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_continuous_charge",
          "value": true
        }
      ]
    },
    "v6_lightship_warm01": {
      "id": "v6_lightship_warm01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "充电台开始轮流工作，检修间保持原来的温度。头一回关掉台子，外面一条矿船还在等，驾驶员问能不能再充一块。伊芙娜让他看已经占满的工位，答应把取暖和口粮送到船边，没让他在冷舱里熬着。临走还补了一句：晚饭多给一勺热的。",
      "next": "v6_lightship_warm02"
    },
    "v6_lightship_warm02": {
      "id": "v6_lightship_warm02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“少开的那班都通知过了。绕大港随他们。留下来的，供给我们接。”诺瓦挪了挪补给单，把口粮和热源两项提到最上面，“下趟先补口粮和热源。这几项耗得快。谁再说省着点，我把他的份先划掉。”",
      "next": "v6_lightship_warm03"
    },
    "v6_lightship_warm03": {
      "id": "v6_lightship_warm03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "巡检班回到暖好的工位，把冻硬的手套搁到架上，水珠顺着指头往下滴。一个学徒在这儿拆开平生第一块航标电池，比计划慢，旁边的人没催他，只把热茶往他手边推。外头的队列长了一格。等候的船多领了一顿晚饭。",
      "next": "v6_lightship_121",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_warm_workshop",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_lightship_waiting_supply_spent",
          "value": true
        }
      ]
    },
    "v6_lightship_121": {
      "id": "v6_lightship_121",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "第三天，渡鸦号把回收的服务标拖到维修支路边。母舰绞盘吃住重量，钢索绷得笔直，灰鸢修挂点，夜枭留在能同时看见浮标和灰鸢的位置。系留稳住了，还得从不同方向测一圈，把普通来船会认到的角度逐一记下。",
      "next": "v6_lightship_122"
    },
    "v6_lightship_122": {
      "id": "v6_lightship_122",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“巡检艇，从另一边来，距离你自己报。”薇拉先关了共享数字，把频道让干净，“差了也先留着。别照我的改。咱们看是哪儿挡住了。报错不丢人，抄错了才丢人。”",
      "next": "v6_lightship_123"
    },
    "v6_lightship_123": {
      "id": "v6_lightship_123",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "巡检艇头一回测距，比夜枭数的偏出去一截。驾驶员本能地想重报，薇拉让他留着原数。诺瓦把两个视角拼到一起，看出系留架的一根长梁正好挡着标面。灰鸢把梁转了几度，巡检艇再绕过时，看见的是完整的反光边缘，误差跟着缩了半格。",
      "next": "v6_lightship_124"
    },
    "v6_lightship_124": {
      "id": "v6_lightship_124",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“按他第二次量到的角度固定。第一次也留着。”你收回工具，把两段数据都标进记录，“接班人得知道梁挡在哪儿。主缆慢放，看标能不能自己稳住。稳不住，就再转半度。”",
      "next": "v6_lightship_125"
    },
    "v6_lightship_125": {
      "id": "v6_lightship_125",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "临时系留稳住了。渡鸦号的灯落在浮标新固定的反光面上，又从那儿折回巡检艇的舷窗。巡检艇的电池托架转向母舰装卸口，准备下一趟往返。第一批矿船收到临时开放的通知，按各自航速在远处排上了队，船灯一盏接一盏。",
      "next": "v6_lightship_201"
    },
    "v6_lightship_201": {
      "id": "v6_lightship_201",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一班临时服务开始，来的船比预计少一条，空出一条船位，空得扎眼。那条绕去了大港。留在队里的驾驶员知道自己可能要等，还是想试试这处离矿站近得多的补给点。诺瓦重报了实际到场的船数，给每条船留出能停下来的间隔。",
      "next": "v6_lightship_202"
    },
    "v6_lightship_202": {
      "id": "v6_lightship_202",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“照最慢那条排，前船过了也别收紧间距。”伊芙娜盯着来向，手指在航迹线上压住一个红点，“后面还没走过。哪处报位对不上，就在前面停。宁可多等一轮，别在队里塞出第二个伤员。”",
      "next": "v6_lightship_203"
    },
    "v6_lightship_203": {
      "id": "v6_lightship_203",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢和夜枭各压住队列一侧。第一条矿船把空电池交给巡检艇，新电池从服务架送过去，两个驾驶员隔着舷窗举起同样的确认灯。船尾离开维修支路时，旁边的第三枚旧标忽然一闪，导航屏上的距离跟着跳了半格。",
      "next": "v6_lightship_204"
    },
    "v6_lightship_204": {
      "id": "v6_lightship_204",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "worried",
      "text": "“第二圈停。间距在变，别照旧数靠近。”薇拉很快分出船位，光标在屏上连点，“过完的保持航向，没转的留在原地。我去查闪灯那枚。谁离旧标近，先退半格。”",
      "next": "v6_lightship_205"
    },
    "v6_lightship_205": {
      "id": "v6_lightship_205",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "你让灰鸢在队尾刹住。矿船的制动比机体慢了半拍，长长的货列还在往前滑，尾灯拖成一条线。最前头的船长把转向器推到尽头，硬把货列带回旧方向。两只外置冷箱撞在一起，报警声在公共频道里短促地连响三声。",
      "next": "v6_lightship_206"
    },
    "v6_lightship_206": {
      "id": "v6_lightship_206",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“别追新距离，稳住角度。灰鸢在你外侧。”你盯着冷箱警告，把公共频道切到短程，“货主先查箱子，损了就报。薇拉，按能确认的位置走。没确认的数，先别用。”",
      "next": "v6_lightship_207"
    },
    "v6_lightship_207": {
      "id": "v6_lightship_207",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭的右侧感应单元对准旧标，只收它外露的形状和信号。薇拉绕到能看见背面的角度，推进压得很轻。供电尾线压在一块翘起的护片底下，一震动就碰一次。每短接一次，标灯就亮，亮得规规矩矩，巡检艇那边一时没分出来。",
      "next": "v6_lightship_208"
    },
    "v6_lightship_208": {
      "id": "v6_lightship_208",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“尾线磨破，间歇接通。”薇拉指着电池端，一字一顿，“巡检艇先断独立电池，灯灭了再拆护片。我在旁边看着。灰鸢守来船，这活得让他们自己做一遍。谁手快，谁就把工具收回去重来。”",
      "next": "v6_lightship_209"
    },
    "v6_lightship_209": {
      "id": "v6_lightship_209",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "巡检艇头一回伸出短臂，被自己拖着的工具袋挡住视线，镜头里只剩一片晃动的带子。驾驶员喊了声慢着，收回短臂，把工具袋挪到另一边。薇拉让夜枭停在旁边，没替他按。主屏上，失准的标灯彻底暗了，整条队列跟着静下来。",
      "next": "v6_lightship_210"
    },
    "v6_lightship_210": {
      "id": "v6_lightship_210",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "combat",
      "expression": "worried",
      "text": "“有批菌种温度等不起了。”诺瓦展开前段记录，语速比平时快半拍，“一起留，冷箱接本舰电；也可以让两条核过前段的轻船先走，灰鸢送到下个确认点。得多花一趟油和护送时间。两条路都烧钱，就看先烧哪头。”",
      "next": "v6_lightship_211"
    },
    "v6_lightship_211": {
      "id": "v6_lightship_211",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“一起等，就接电，担货损。分开走，前头就得真送到点。”伊芙娜分开两机标记，把灰鸢那枚往外拨了拨，“灰鸢不能算两份。夜枭留维修点，近防守本舰警戒圈。谁也别想一个人顶两个坑。”",
      "next": "v6_lightship_212"
    },
    "v6_lightship_212": {
      "id": "v6_lightship_212",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "队列中间的货主打开冷箱外侧的温度窗，读数还在往上走，红色指针已经贴到刻度边上。前头两条小船的驾驶员发来自己核对过的航迹，等着能不能先行的答复。你先看灰鸢剩余燃料，又看夜枭旁边那艘刚停机的小巡检艇。两处都等着人把接下来那段做完。",
      "next": "v6_lightship_choice_3"
    },
    "v6_lightship_wait01": {
      "id": "v6_lightship_wait01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "船队依次靠向灯船的临时接电位，冷箱先接上公用电源，插头咬合时亮起一排绿点。最热的那只已经有一部分菌种失活，货主把受损格取出来，单独贴上标签，手指在标签上抹平又抹平。其余船没急着往前挤。灰鸢沿队列外侧停住，给维修点留出一条完整的退路。",
      "next": "v6_lightship_wait02"
    },
    "v6_lightship_wait02": {
      "id": "v6_lightship_wait02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "combat",
      "expression": "pensive",
      "text": "“坏了一格，其余的还保得住。”停航和供电记录发给了货主，诺瓦把赔付单推过去，“这格我们补，下一班顺延。我先通知收货那边，今天都得晚。要骂就骂我，别骂开船的。”",
      "next": "v6_lightship_wait03"
    },
    "v6_lightship_wait03": {
      "id": "v6_lightship_wait03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "一小时后，来取热食的巡检艇带回一张写歪的谢条，下面附着受损货物的实数。舱里的人把谢条和货损单并排贴上磁板，胶带压得平平整整。渡鸦号的公用电表又走了一格。工坊里的备用电池少充了一批。",
      "next": "v6_lightship_221",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_convoy_held",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_lightship_cargo_loss_shared",
          "value": true
        }
      ]
    },
    "v6_lightship_split01": {
      "id": "v6_lightship_split01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "combat",
      "expression": "neutral",
      "text": "主屏护航视图里，两条核过前段的轻船先离了队列，尾灯在屏上拉出两道细线。灰鸢跟在后方，一路飞到下个确认点，等双方报位对上了，才让它们自己走。远处渡鸦号的灯缩成一个小点。夜枭和巡检艇还守着那枚已经断电的旧标。",
      "next": "v6_lightship_split02"
    },
    "v6_lightship_split02": {
      "id": "v6_lightship_split02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "combat",
      "expression": "serious",
      "text": "“两条轻船到点，灰鸢回航。”你看了眼油量，指针已经压到红区，“只够回来。下班不出机，近处请巡检艇接。等候船别跟我的回程线走，留原位。谁跟，谁自己找油。”",
      "next": "v6_lightship_split03"
    },
    "v6_lightship_split03": {
      "id": "v6_lightship_split03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "先行的轻船保住了最急那批冷箱。留在灯船边的货物仍接着公用电源。灰鸢落回机库时，燃料余量低得不够接下一班，地勤围上来推油车。伊芙娜把那段空位从服务表上划掉。等待的船又多一条，补给船得提前赶来。",
      "next": "v6_lightship_221",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_convoy_split",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_lightship_mecha_fuel_spent",
          "value": true
        }
      ]
    },
    "v6_lightship_221": {
      "id": "v6_lightship_221",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o7_civilian_repair",
      "tone": "combat",
      "expression": "neutral",
      "text": "巡检艇的作业影像回到主屏，画面随着短臂抖动。艇上的人取下护片，看见一段烧黑的绝缘层，碎屑簌簌往下掉。破线整根卸下，拿到艇灯底下，让薇拉看清两端。换好以后，标灯从第一次亮起直到最后一次测试，始终停在同一个位置。",
      "next": "v6_lightship_222",
      "presentationScene": "bridge"
    },
    "v6_lightship_222": {
      "id": "v6_lightship_222",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "combat",
      "expression": "warm",
      "text": "“这次你来报完成。”薇拉把频道切到巡检艇，声音平直，一个字不拖，“电是你停的，线是你换的，旧伤在哪儿你清楚。工具收好，退出作业半径，再告诉后来的船怎么进。我听着。漏一项，我让你回来重说。”",
      "next": "v6_lightship_223"
    },
    "v6_lightship_223": {
      "id": "v6_lightship_223",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "combat",
      "expression": "neutral",
      "text": "巡检艇退到安全线，自己先发来一句：“作业完成。”薇拉沿第二圈重测，读数没漂，才放夜枭离开标边。矿船一盏盏亮灯起航，经过那枚失准浮标时，每条船都抢着报出自己看见的距离。",
      "next": "v6_lightship_224",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_first_convoy_passed",
          "value": true
        }
      ]
    },
    "v6_lightship_224": {
      "id": "v6_lightship_224",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“最后一条通过。临时窗口到此结束，照时交班。”伊芙娜切进下一班频道，停半拍，“先看现场，有疑问慢慢报。第一圈，我们陪你们跑。”",
      "next": "v6_lightship_225"
    },
    "v6_lightship_225": {
      "id": "v6_lightship_225",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "neutral",
      "text": "夜枭落回三号机库，新巡检班已经在舱口等。薇拉解开束带，把前一班遇到的坑一条条交代完，又问对方先查哪里。听完答复，她交还借来的接头，走回自己的更衣柜。",
      "next": "v6_lightship_226"
    },
    "v6_lightship_226": {
      "id": "v6_lightship_226",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "pensive",
      "text": "“后半段他们自己修完的。”薇拉拉开更衣柜，把借来的工具排好，“明晚晚班归我，白天去补给船。他们叫我带空饭盒，教做点心。先去学，回来看看你们睡了没有。”",
      "next": "v6_lightship_227"
    },
    "v6_lightship_227": {
      "id": "v6_lightship_227",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "你回到舰桥，轮值席已经换人。新值班员报出外面实际停着的船数，又点了一项还没把握的读数。你坐在旁边，听他重新量完，没把椅子拉回自己面前。渡鸦号头一回交班。远处服务标还按旧速度转着。",
      "next": "v6_lightship_301",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_relief_drill",
          "value": true
        }
      ]
    },
    "v6_lightship_301": {
      "id": "v6_lightship_301",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o7_fixed_lightship",
      "tone": "duty",
      "expression": "neutral",
      "text": "一个月后，渡鸦号还泊在维修支路旁。外板新补的漆浅了一格，服务标却已经换过几轮电池。船表上没写“全年通航”，每次只放下一段确实有人、有电池的时段。赶快的照旧去主干大港；外环慢船开始认得这里几个交接的嗓音。",
      "next": "v6_lightship_302",
      "presentationScene": "orbit"
    },
    "v6_lightship_302": {
      "id": "v6_lightship_302",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“上游放行还捏在联合手里，赤垣的备件按件结账。”诺瓦把回信一封封摊开，“灰塔只拿公开误差做对照，没替我们签字担保。哪里留了疑点，这边就得重测。”",
      "next": "v6_lightship_303"
    },
    "v6_lightship_303": {
      "id": "v6_lightship_303",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "主屏跳出一条取消：有船撤了明天的预约，改走大港。伊芙娜只回“收到”，让它自己另挑时间，没多问一句。空出的格子很快被一条更小的巡检艇接走。它只要两块电池，报到时紧张得把船名念了两遍。",
      "next": "v6_lightship_304"
    },
    "v6_lightship_304": {
      "id": "v6_lightship_304",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "warm",
      "text": "“船名听清了，就你一条。”伊芙娜等那头安静下来，“明天旧电池、接头一起带。路上晚了先报，我们看工位。今晚有人值班，你去歇着。”",
      "next": "v6_lightship_305"
    },
    "v6_lightship_305": {
      "id": "v6_lightship_305",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "夜里，薇拉带回一只压得死紧的饭盒，盖子撬了半天才开。里面的点心粘成两排，她顺着中缝一掰，第一块当场断成两截。诺瓦捏起断口最齐的那半块：“我先替大家试试味，坏的也算任务。”",
      "next": "v6_lightship_306"
    },
    "v6_lightship_306": {
      "id": "v6_lightship_306",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“吃吧。”薇拉把饭盒往中间推了推，“第一回面皮擀薄了，馅全从边上挤出来。师傅说，谁先抢到破的，谁就负责替他保密。你拿到了，不能换。”",
      "next": "v6_lightship_307"
    },
    "v6_lightship_307": {
      "id": "v6_lightship_307",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“好吃。那我再保一块秘密。”诺瓦咬下半块，嚼得认真，“下次教甜的，我得把整个餐厅都叫去。先说好，谁也别想抢跑。”",
      "next": "v6_lightship_308"
    },
    "v6_lightship_308": {
      "id": "v6_lightship_308",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "伊芙娜挑了盘边最小的一块，掰一半递给铎兰。铎兰右手接住，铜色左臂顺手把桌边的杯子挪远，免得碎屑掉进去。几个人都等着。他嚼了半天，先问起补给船上那位厨师平时几点起床。",
      "next": "v6_lightship_309"
    },
    "v6_lightship_309": {
      "id": "v6_lightship_309",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“小时候吃过，包得比这还糙。”铎兰又嚼了一口，眯起眼，“人家肯教，就给我留个休息班。我空手去，省得看见坏炉门手痒，修到人家饭都凉了。”",
      "next": "v6_lightship_310"
    },
    "v6_lightship_310": {
      "id": "v6_lightship_310",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "happy",
      "text": "“空手，我听见了。”伊芙娜斜他一眼，“那天一块儿去，看你手能忍几分钟。真忍不住，也先把饭吃完。修不修，问人家。”",
      "next": "v6_lightship_311"
    },
    "v6_lightship_311": {
      "id": "v6_lightship_311",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "饭盒底还剩两块，薇拉分开，一块留给夜班，一块搁进自己的小碟。吃到一半，她起身去接热水。门口有人路过，说下一班已经到位。她抬了抬下巴，回来把那半块慢慢吃完。",
      "next": "v6_lightship_312"
    },
    "v6_lightship_312": {
      "id": "v6_lightship_312",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“有人真接班，我才敢把白天豁出去。”薇拉扣上饭盒，指腹抹掉盒沿的油，“补给船另一边窗下种着一格菜，我想去坐会儿。这回什么都不学，换班前回来。”",
      "next": "v6_lightship_313",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“明早我自己去。今天第二圈我喊停，你停了。我记下来了。”薇拉收好饭盒，“以前那次口令也还在。先让我慢慢看，这样的日子能过多久，别急着说都好了。休息这班，我自己安排。”"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "“明早去补给船另一边，看他们窗下那格菜。”薇拉抬眼看你，“问过了，能带朋友。你交完班就来，别带工具。我想跟你坐着耗一会儿，什么都不修。”"
        }
      ]
    },
    "v6_lightship_313": {
      "id": "v6_lightship_313",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "messhall",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“去吧。夜班那块我给你摆到最显眼的地方。”你把小碟往灯下推了推，“回来讲讲那边什么样。坐一上午也行，别老惦记着带件有用的回来。”",
      "next": "v6_lightship_314",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“好，你自己安排。”你把夜班点心收进阴凉的柜格，“过去那份记录也留着。明早不替你约谁，等你想开口再说。”"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "“我交完班就过去，你先上船，别在跳板口吹风。”你朝她手里的盒子抬抬下巴，“带只顺眼的饭盒。我也想看看他们把菜种成什么样。”"
        }
      ]
    },
    "v6_lightship_314": {
      "id": "v6_lightship_314",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "夜里，观察廊只亮着一排地脚引导灯。你站在旧舷窗前，一艘慢船停在服务标旁，等巡检艇把两块电池搬过去。薇拉从餐厅那头走来，隔着玻璃指给你看补给船的位置。它还要多停半天，明早那截空当确实有。",
      "next": "v6_lightship_315"
    },
    "v6_lightship_315": {
      "id": "v6_lightship_315",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "她走后，玻璃里只剩你和身后那把空椅子。巡检艇正把电池送向慢船。你扶着栏杆，看它靠稳、卸货，再沿原路回来。等它报完这一班交接，就轮到你歇。服务标的灯还亮在停泊位旁，把登船口照出一小块暖色。",
      "next": "v6_lightship_316"
    },
    "v6_lightship_316": {
      "id": "v6_lightship_316",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o7_fixed_lightship",
      "tone": "duty",
      "expression": "neutral",
      "text": "翌日交接由矿船来的值班员发出。他先报一项检查通过，再报一项还等零件。句子没你们利落，两件事却交代得干净。渡鸦号留在原位，主推进压着低档，工坊亮起灯。那条把船名说了两遍的小巡检艇，正踩着约好的时间驶来。",
      "next": "ending_lightship_final",
      "presentationScene": "orbit"
    },
    "v6_lightship_choice_1": {
      "id": "v6_lightship_choice_1",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "标芯稳住。断臂还在逼近完整壳体，起重臂只剩两种走法：让断臂沿斜架擦过去，或者立刻只收标芯。选哪条，灯船后面的班表都得重写。",
      "choices": [
        {
          "id": "v6_lightship_save_shell",
          "label": "拿母舰外侧空架挡开断臂，保壳体；外板和空架损伤自己吞。",
          "next": "v6_lightship_shell01",
          "reaction": "渡鸦号按刚测出的斜面切进去，灰鸢把主缆的退路留在手里。机库里，地勤已经拎出拆受损架角的工具。",
          "effects": []
        },
        {
          "id": "v6_lightship_save_core",
          "label": "只收标芯，外壳留给真空；以后用开放架，每班多出一轮舱外活。",
          "next": "v6_lightship_core01",
          "reaction": "主缆换扣到标芯提环，两台机体沿原路撤。铎兰抓起油笔，重新排普通巡检艇的接近位。",
          "effects": []
        }
      ]
    },
    "v6_lightship_choice_2": {
      "id": "v6_lightship_choice_2",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "远航馈线和散热支路已经照承诺改接。取暖、通风、医务安全负荷先锁死，剩下第一周的充电能力，得在暖工位和多充几班之间掰开。",
      "choices": [
        {
          "id": "v6_lightship_power_windows",
          "label": "充电台连轴转，空机库没人才降温；临时检修和下一班预约往后压。",
          "next": "v6_lightship_power01",
          "reaction": "你划了条死线：人进场前工位先暖够，临时加塞的检修排正式时段，预约只收实测吃得住的数量。",
          "effects": []
        },
        {
          "id": "v6_lightship_warm_workshop",
          "label": "检修间保持暖手，充电台轮着开；少接一批服务，等船的取暖口粮照发。",
          "next": "v6_lightship_warm01",
          "reaction": "少开的窗口当场从预约板上划掉。等候船拿到取暖位、热水和口粮，值班员把下一个可充电时段逐条写清。",
          "effects": []
        }
      ]
    },
    "v6_lightship_choice_3": {
      "id": "v6_lightship_choice_3",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "旧标已经断电，维修工正撬护片。还没过检的船挤在安全位，冷箱温度一格一格往上爬。灰鸢只有一具机身，只能压一个方向。",
      "choices": [
        {
          "id": "v6_lightship_hold_convoy",
          "label": "全队压住等修好，灯船先给冷箱续电；当日延误、部分货损、少充一批电池，全认。",
          "next": "v6_lightship_wait01",
          "reaction": "所有船原地排队，灰鸢把来向看死。灯船把能接电的插位逐个报给货主；诺瓦翻开单子，开始核已经坏掉的那一格。",
          "effects": []
        },
        {
          "id": "v6_lightship_split_convoy",
          "label": "灰鸢护航两条轻船先撤，烧掉余油；下一班出动和对应服务当场关掉。",
          "next": "v6_lightship_split01",
          "reaction": "灰鸢跟着两条轻船出发，夜枭和渡鸦号钉在维修点。下一班的空位这就从预约板上扯下来。",
          "effects": []
        }
      ]
    },
    "ending_lightship_final": {
      "id": "ending_lightship_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "shot_o7_fixed_lightship",
      "speaker": "narration",
      "tone": "duty",
      "expression": "neutral",
      "text": "灯船。渡鸦号还停在维修支路旁，给慢船一块块换电，也给新值班员留一把坐得稳的椅子。追远航它够不上，整片星域也轮不到它点。有人从这儿出发，有人歇够了再回来。下一班伸手，工具就递过去。",
      "outcomeId": "ending_lightship_final",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_lightship_complete",
          "value": true
        },
        {
          "type": "flag",
          "key": "ending_lightship_final_reached",
          "value": true
        }
      ],
      "presentationScene": "orbit",
      "closure": {
        "mechanism": "维修支路提供换电、修复和逐次测距，容量按工位和轮值人数公示。第七段主干仍照此前议定的办法运行，慢船在支路等候、交班、再出发。",
        "ship": "渡鸦号把远航功率和散热支路接到检修负荷上，保留姿态控制与短距转泊。恢复远航需要进坞几周，灯船的活也得先交给别处。",
        "companions": [
          "伊芙娜：排轮值、交接和停航表，对外报能接几条船，也在表上给大家留下休息。",
          "铎兰：带普通巡检人员认接头、换损件。第三班开工时，扳手已经交到别人手里。",
          "诺瓦：公布误差、停航和服务容量；后来的人测出新偏差，就带着记录回来改。",
          "薇拉：让巡检艇自己完成维修，按约定叫停失准作业。下班后，她会去补给船学做点心。"
        ],
        "protagonist": "你守着这段固定的维修支路，安排出动、等待与交接。下一班来时，椅子交出去，余下的时间归你自己。"
      }
    },
    "v6_returned_001": {
      "id": "v6_returned_001",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "阿肆的消息绕开了军用频道。一张新转运单拍进屏幕，纸角压着把换门的小铰链。单上五个待转送位置，目的栏还印着旧处置站。主战场刚停火，那条运输船已经照着早先的整批指令滑出泊位。",
      "next": "v6_returned_002"
    },
    "v6_returned_002": {
      "id": "v6_returned_002",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "au09",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "pensive",
      "text": "拐杖尖点了点单子。“今天这张，封样处对过时间。船上有我认识的看护，肯接话。旧账翻篇，你们拿新单，听里头的人现在怎么说。”",
      "next": "v6_returned_003",
      "variants": [
        {
          "requires": [
            "aux_full_testimony"
          ],
          "text": "“上回该讲的讲完了，今天不翻旧账。”阿肆把新单怼近镜头，“封样时间核过，看护肯接话。先听船上的人，我那些旧事留在原处。”"
        },
        {
          "requires": [
            "aux_procedure_recorded"
          ],
          "text": "“上回你们只记程序，那就留那一页，后面的旧事我不补。”阿肆点着新单，“今天有封样时间，有肯接话的看护。先听里头的人说。”"
        }
      ]
    },
    "v6_returned_003": {
      "id": "v6_returned_003",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "薇拉把五个位置从头看到尾。“阿肆，把她愿意用的联络方式给我。”她拧开笔，“先一个个听。想走、想找家人、只想停一停，都得能留下话。”",
      "next": "v6_returned_004",
      "variants": [
        {
          "requires": [
            "c3_vt_step"
          ],
          "text": "“那次问石师傅，我能把话问完。”薇拉盯着五个位置，“这回也等里头的人说完。阿肆，给我她肯用的联络方式就行。我先听。”"
        }
      ]
    },
    "v6_returned_004": {
      "id": "v6_returned_004",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "画面里，阿肆左手压稳拐杖，右手把单据挪开半寸，露出底下单独写的一行回话时间。个人经历那页她没再翻。诺瓦照确认过的范围复制新单，把看护的私人住址从公频版本里整段裁掉。",
      "next": "v6_returned_005"
    },
    "v6_returned_005": {
      "id": "v6_returned_005",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“船号、出发时间、收货站，对上了。”诺瓦另开一个窗口，把数据卡往颈绳上一别，“个人资料按本人点头的范围送。公频先打一行：人还在反对，运输没停。”",
      "next": "v6_returned_006",
      "variants": [
        {
          "requires": [
            "archive_crosschecked"
          ],
          "text": "“上次那条空着的生效日期，我还记着。”诺瓦把三项重新核过，“这回船号、时间、收货站都对上了。公开现在的反对和转运过程；私人住址，只发获准接收的人。”"
        }
      ]
    },
    "v6_returned_006": {
      "id": "v6_returned_006",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "第一段回话只有敲击声。看护举着终端，沿五张床挨个递过去。有人肯露脸，有人只出声。靠门的两个要离开；第三个躺着听完，抬了举手。第四个点名去自己认识的民用诊所。第五个说再等等，家里还没回话。",
      "next": "v6_returned_007"
    },
    "v6_returned_007": {
      "id": "v6_returned_007",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "worried",
      "text": "“三位想走的，座位、躺位都腾出来。要去诊所那位，我们找你认识的人核。”薇拉的手停在第五格上，“等家里回话的，先等。船会停稳，你再决定。”",
      "next": "v6_returned_008",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_contact_consented",
          "value": true
        }
      ]
    },
    "v6_returned_008": {
      "id": "v6_returned_008",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“机库频道，第三小队。两台护送机，一条运输船。让查验，不肯松牵引。再通知一次。机库同时备人，别等它把人拖出救援圈。”",
      "next": "v6_returned_009"
    },
    "v6_returned_009": {
      "id": "v6_returned_009",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "serious",
      "text": "“医务能塞三个。备用工具位先腾，担架推一遍，看哪儿卡。”铎兰朝地勤挥手，“床别往机库深处堆，两机回来还得落脚修，就这么大点地方。”",
      "next": "v6_returned_010"
    },
    "v6_returned_010": {
      "id": "v6_returned_010",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "neutral",
      "text": "地勤抬走备用台钳，把拖在地上的软管一圈圈挂回墙钉。医护推着空担架转完一圈，在最窄的拐角停下，朝铎兰指了指挡路的箱角。你走向灰鸢时，薇拉把看护最后发来的座位图放大，把刚才那五个回应位置一个个刻进脑子。",
      "next": "v6_returned_011"
    },
    "v6_returned_011": {
      "id": "v6_returned_011",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "hangar_duo",
      "tone": "duty",
      "expression": "serious",
      "text": "“三个位先备好。诊所和家里继续联系。”你压上束带扣，“对方停，我们查；不停，拆它船外拖架。有人舱，不进射界。”",
      "next": "v6_returned_012"
    },
    "v6_returned_012": {
      "id": "v6_returned_012",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号截住它时，运输船刚滑出大港掩护圈。两台护送机一左一右卡住货舱。一台抬枪示意停船，另一台转过来对着母舰，要看任务来源。伊芙娜把五段回话依次推上频道，让对面听清楚：这五个人凑不出一个“同意”。",
      "next": "v6_returned_013"
    },
    "v6_returned_013": {
      "id": "v6_returned_013",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "angry",
      "text": "“旧单听见了。现在听船上的人。”伊芙娜让五段回话继续滚，“解除拖曳，让民用接收方上来核。谁还在推进，记录里都留着。”",
      "next": "v6_returned_014"
    },
    "v6_returned_014": {
      "id": "v6_returned_014",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "抬枪的护送机没松手，运输船外拖架反倒又收紧一截。另一台把枪口压向空处，侧舱门让出半个身位。驾驶员只丢下一句：“我看见里面还有人回应。”随后把这段写进本机事故记录。",
      "next": "v6_returned_015"
    },
    "v6_returned_015": {
      "id": "v6_returned_015",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“侧门有路了，我从那个角度切进去。”薇拉收速，字字咬清，“左手稳住扶手，担架走舱内滑轨。过渡台带密封软套，两端锁死、气密核过，才准开内门。重量交给轨道，别压给夜枭。”",
      "next": "v6_returned_016"
    },
    "v6_returned_016": {
      "id": "v6_returned_016",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o8_transport_rescue",
      "tone": "combat",
      "expression": "neutral",
      "text": "夜枭贴在侧门旁。感应单元先扫门边，确认没有外部机械在动。你看见它承重的左手咬住固定扶手，另一侧三组传感器朝外张着。舱里有人把遮窗板拉开一指宽，一只手停在缝后，等门外先报名。",
      "next": "v6_returned_017",
      "presentationScene": "spacebattle"
    },
    "v6_returned_017": {
      "id": "v6_returned_017",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o8_transport_rescue",
      "tone": "combat",
      "expression": "serious",
      "text": "“我是薇拉，刚才一直在通话。我就在门外。”她把语速压下来，“扶手已经稳住，软套还差两扣，内门先别开。气密核完，你们再说准备好没有。”",
      "next": "v6_returned_018",
      "presentationScene": "spacebattle"
    },
    "v6_returned_018": {
      "id": "v6_returned_018",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "combat",
      "expression": "worried",
      "text": "“外部中继在替我们报停靠方向。”诺瓦把馈线拉红，“先接人，手快，航迹也一起送出去。先断中继和外控，追索少一层，实时转运链跟着断，门边得切备用机。”",
      "next": "v6_returned_choice_1"
    },
    "v6_returned_evac01": {
      "id": "v6_returned_evac01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o8_sealed_evac",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢卡在侧舱门前，母舰把带密封软套的转运台送过来。两端锁灯先后亮起。医护核完气密与压力，看护才拉开内门，推出第一副担架。躺着的人经过时抬了抬手。薇拉在通话里应了一声，另一头的医护稳稳接住。",
      "next": "v6_returned_evac02",
      "presentationScene": "spacebattle"
    },
    "v6_returned_evac02": {
      "id": "v6_returned_evac02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "combat",
      "expression": "worried",
      "text": "“通道通了，连舷侧号码也被对方抄走了。”诺瓦按下保存，当前帧闪了一下，“坐标收不回来，原转运记录还能留。对面已经在问我们去哪儿，后头靠泊少不了多挨一遍查。”",
      "next": "v6_returned_evac03"
    },
    "v6_returned_evac03": {
      "id": "v6_returned_evac03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "侧舱门前腾出一块空位，灰鸢上去切断外部中继馈线。新信号灭了，先前送出去的航迹还挂在远处。诺瓦把整段实时转运画面封存，连同三个人自己选择登舰的回话。里面没有第四个人的诊所地址。",
      "next": "v6_returned_101",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_early_rescue",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_route_exposed",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_transfer_record_preserved",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_tracking_cut",
          "value": true
        }
      ]
    },
    "v6_returned_relay01": {
      "id": "v6_returned_relay01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "灰鸢绕到船背，照夜枭重测的位置下刀，先逐项确认中继馈线与生命维持各走各的。门边通话短了一截。夜枭左手还咬在扶手上。薇拉切进原有的短距备用通话，让机体贴近观察窗，等里面重新应声。",
      "next": "v6_returned_relay02"
    },
    "v6_returned_relay02": {
      "id": "v6_returned_relay02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“备用通话接上了，我再问一遍。三位，现在还愿意出来吗？”薇拉等三个回答到齐，“好。软套还在对接，气密核完才开内门。医护在另一头等着接。”",
      "next": "v6_returned_relay03"
    },
    "v6_returned_relay03": {
      "id": "v6_returned_relay03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o8_sealed_evac",
      "tone": "combat",
      "expression": "neutral",
      "text": "几分钟后，软套两端锁定，气密和压力都确认完，第一副担架才穿过内门。医护多塞了一包保温用品，告诉看护接驳比原计划迟了一段。实时转运链已经断了。诺瓦手里有断前单据、各人回话和外拍，独缺一份能连续追到下一站的活记录。",
      "next": "v6_returned_101",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_early_relay_cut",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_transfer_record_incomplete",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_extra_medical_used",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_tracking_cut",
          "value": true
        }
      ],
      "presentationScene": "spacebattle"
    },
    "v6_returned_101": {
      "id": "v6_returned_101",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "三个人挪过过渡台，载人舱里还剩两位和看护。想去诊所的那位说自己叫阿棠，让新的接收者以后就这么叫她。另一位还在等家里回话，请看护把终端摆到抬眼能看见的地方，不肯为了赶你们的钟点仓促定下。",
      "next": "v6_returned_102",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_escape_opened",
          "value": true
        }
      ]
    },
    "v6_returned_102": {
      "id": "v6_returned_102",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“阿棠，你找的值班员今天在，接你的艇快到了。”薇拉转向另一位，“你接着等家里回话。我们先稳船，门从里面开合，这艘船不能再被拖去处置站。”",
      "next": "v6_returned_103"
    },
    "v6_returned_103": {
      "id": "v6_returned_103",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "护送机朝拖架侧面开火。一直抬枪那台瞄的是灰鸢准备落脚的外部踏板，碎片顺船壳乱弹。先前让路的那台机体横到侧舱前，硬吃掉第二枪的射界。它没进渡鸦号的频道，只在公用频段反复报：舱内还有人。",
      "next": "v6_returned_104"
    },
    "v6_returned_104": {
      "id": "v6_returned_104",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "combat",
      "expression": "angry",
      "text": "“挡舱门那台在护人，别碰。”伊芙娜盯住射界屏，“近防只压无人拖架外侧。灰鸢，断它还在收的外索，给侧门腾距离。”",
      "next": "v6_returned_105"
    },
    "v6_returned_105": {
      "id": "v6_returned_105",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "你把灰鸢压进运输船腹面，切割器咬断最外一条回收索。绳头弹向空处，另一条却从背后兜来，擦住机体左肩的挂钩。灰鸢被带得半转，舷窗视野里只剩船底黑压压一片。你松开卡死的工具，先让机身脱开拉扯。",
      "next": "v6_returned_106"
    },
    "v6_returned_106": {
      "id": "v6_returned_106",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "serious",
      "text": "“工具脱开，灰鸢能动。夜枭守门，别过来解我。”你咬住缆角标记，“母舰给反向拉力，我从索头底下退。”",
      "next": "v6_returned_107"
    },
    "v6_returned_107": {
      "id": "v6_returned_107",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号的回收缆在腰侧绷直，灰鸢借着慢慢变向的受力退了半个机身。护门那台护送机抬手磕飞一块弹回来的踏板，随即拔高离开射界，让出回外侧的路。驾驶员报自己准备返港，愿意保留本机看到的一切。",
      "next": "v6_returned_108"
    },
    "v6_returned_108": {
      "id": "v6_returned_108",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "worried",
      "text": "“侧舱和密封转运段压力稳，人都有回应。”薇拉眼睛没离门，“等消息那位问，听见炮声就非得跟我们走吗。我回他：先固定好，安全了再选。这句话，我们得做到。”",
      "next": "v6_returned_109"
    },
    "v6_returned_109": {
      "id": "v6_returned_109",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o8_external_drive",
      "tone": "combat",
      "expression": "neutral",
      "text": "运输船的外拖架开始朝远处处置航线偏转。驾驶员回话：操纵杆早松了，旧牵引指令还在外挂驱动箱里自己跑。铎兰放大外壳上的检修图，指尖戳住驱动箱与载人舱的隔离线。那东西没有驾驶舱，肚里只有牵引电机和记录部件。",
      "next": "v6_returned_110",
      "presentationScene": "spacebattle"
    },
    "v6_returned_110": {
      "id": "v6_returned_110",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "shot_o8_external_drive",
      "tone": "combat",
      "expression": "serious",
      "text": "“整箱接住，动作记录能留。代价是多烧一格姿态油，灰鸢还得上去卸锁。”他又点了点隔离线，“嫌重就切掉，拖曳能停，记录一起完蛋。船里生命维持走另一口，别碰。”",
      "next": "v6_returned_111",
      "variants": [
        {
          "requires": [
            "ev6_w9_material_paid"
          ],
          "text": "“二号泵备用板已经抵给重建，本舰照降档能力来。”铎兰指着外箱，“完整接，得多烧姿态油、让灰鸢卸锁。切掉能停，原记录也毁。只动船外，生命维持线独立留着。”"
        }
      ],
      "presentationScene": "bridge"
    },
    "v6_returned_111": {
      "id": "v6_returned_111",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "shot_o8_external_drive",
      "tone": "combat",
      "expression": "serious",
      "text": "“箱子能补出谁听见反对还继续收紧索具，补不回断掉的全段转运链。”诺瓦把不同来源分栏锁好，“就算毁了，还有回话和船外影像。先等驾驶员核完独立供电。哪条路都得等这一下。”",
      "next": "v6_returned_112",
      "presentationScene": "bridge"
    },
    "v6_returned_112": {
      "id": "v6_returned_112",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o8_external_drive",
      "tone": "combat",
      "expression": "neutral",
      "text": "船内三个独立状态灯依次亮起，看护在舱窗后比了个稳的手势。运输船还在慢慢滑离安全航线。另一台护送机远远盯着，枪口没敢再越过载人舱。灰鸢的回收缆和渡鸦号近防炮，都等着你报出同一个目标。",
      "next": "v6_returned_choice_2",
      "presentationScene": "spacebattle"
    },
    "v6_returned_capture01": {
      "id": "v6_returned_capture01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "渡鸦号先咬住拖架，灰鸢沿固定点一寸寸贴近机械锁。你把还能用的工具插进外部卸压口，硬扳过卡死的那半圈。收索停了。主缆把整只驱动箱从载人舱上撕离。为稳住这一段相对姿态，母舰多烧掉一格预留燃料。箱体锁牢后，灰鸢回库卸下受扭挂钩，夜枭继续守舱门。",
      "next": "v6_returned_capture02"
    },
    "v6_returned_capture02": {
      "id": "v6_returned_capture02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "workshop",
      "tone": "duty",
      "expression": "pensive",
      "text": "“先上隔离架，接头一律不碰本舰。”铎兰抬头看了眼灰鸢，“钩子受过扭，拆下来测。肉眼看直没用。下次出动前，检修和补油都给我算进班表。”",
      "next": "v6_returned_capture03"
    },
    "v6_returned_capture03": {
      "id": "v6_returned_capture03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "workshop",
      "tone": "duty",
      "expression": "neutral",
      "text": "驱动箱绑上独立架。诺瓦接它的只读口，把最后几次收索动作原样抄下，时间正落在那些拒绝转运的回话之后。护门那台护送机的驾驶员回港陈述时，手里多了件能和本机影像对得上的实物。",
      "next": "v6_returned_121",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_drive_captured",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_pose_fuel_spent",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_hook_service_needed",
          "value": true
        }
      ]
    },
    "v6_returned_drive01": {
      "id": "v6_returned_drive01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "近防炮把无人驱动箱外侧的武装警戒压回掩体。你从载人舱背面切断驱动箱固定支座。它一脱离船壳，渡鸦号顺着空出的射界把它打停。灰鸢把残余松索推离侧舱，夜枭报：舱门已无外部牵引。里头的人不用再跟着整条船转向。",
      "next": "v6_returned_drive02"
    },
    "v6_returned_drive02": {
      "id": "v6_returned_drive02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "combat",
      "expression": "pensive",
      "text": "“外拖停了。箱子的原记录也没了。”诺瓦在清单上留出一格空白，“人的回话、外拍、供电确认都在，按来源分开摆。返港那位驾驶员会留自己的影像。”",
      "next": "v6_returned_drive03"
    },
    "v6_returned_drive03": {
      "id": "v6_returned_drive03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "破碎的驱动箱被拖到载人舱外的安全距离。护送机最后看了一眼已经停稳的运输船，收枪退远。渡鸦号这轮弹药花得不算凶，弹箱却已经称不上完整。诺瓦在记录里标出缺失原件的位置。",
      "next": "v6_returned_121",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_drive_destroyed",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_ammo_spent",
          "value": true
        }
      ]
    },
    "v6_returned_121": {
      "id": "v6_returned_121",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "medbay",
      "tone": "duty",
      "expression": "neutral",
      "text": "最先登舰的人躺在医务间，听见门外只是普通脚步声，攥紧的拳头才慢慢松开。另两个靠墙坐着，一个要先给家里写信，一个只要喝水。医护没让他们排队讲经过，挨个问眼下最急需要什么，再把杯子和终端分头递过去。",
      "next": "v6_returned_122"
    },
    "v6_returned_122": {
      "id": "v6_returned_122",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "medbay",
      "tone": "duty",
      "expression": "warm",
      "text": "“船停稳了。水在左手边，写信就用这台终端。”薇拉把声音压低，“这三个位专门留给你们歇。值勤、接口工作都不用接。缓过来，再谈以后。”",
      "next": "v6_returned_123"
    },
    "v6_returned_123": {
      "id": "v6_returned_123",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "主屏上，民用接收艇从另一侧靠上运输船。阿棠认出视频里的诊所值班员，自己拎起包，走向留给她的舱门。还在等消息那位收到了家里的回话，读完请看护陪他上了同一条艇，先在那里等亲属接下一程。",
      "next": "v6_returned_124"
    },
    "v6_returned_124": {
      "id": "v6_returned_124",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“五位都确认了去处：三位在舰，两位上民用艇，看护也把这段送完了。”诺瓦关掉位置图，“阿肆只等一句平安回话。我按各人点头的范围转告，不把新住址拼成一张总名单。”",
      "next": "v6_returned_125",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_choices_honored",
          "value": true
        }
      ]
    },
    "v6_returned_125": {
      "id": "v6_returned_125",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "返港申请退得很快。原补给泊位把条件写得明明白白：先交出三名乘客的处置权，才肯给渡鸦号补给。港外一处民用救护锚位愿意派医护过来，却没权让本舰久停。伊芙娜把航图上那格被划掉的泊位留在屏上，红叉亮着。",
      "next": "v6_returned_126"
    },
    "v6_returned_126": {
      "id": "v6_returned_126",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“不拿人换泊位。”伊芙娜双手撑着桌沿，“港外救护锚位能马上检查，代价是挨船务问询、按日交钱。去外环能接着治，设备少，航程长。”",
      "next": "v6_returned_127"
    },
    "v6_returned_127": {
      "id": "v6_returned_127",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "bridge",
      "tone": "duty",
      "expression": "worried",
      "text": "“医护刚点头，这段路现在能走。有变化就近停。”铎兰把两项花销并排划开，“留下是泊费，出去是油和耗材。机库那块地已经算床位了，别再往里塞新活。”",
      "next": "v6_returned_128"
    },
    "v6_returned_128": {
      "id": "v6_returned_128",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "bridge",
      "tone": "duty",
      "expression": "pensive",
      "text": "“两处我都讲过了。他们同意按我们扛得住的选。”薇拉捏着交接单，“到地方，我陪他们认准接手的人。下次该找谁，听清了再走。”",
      "next": "v6_returned_129"
    },
    "v6_returned_129": {
      "id": "v6_returned_129",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "bridge",
      "tone": "duty",
      "expression": "serious",
      "text": "“先顾好已经接上船的三位，新请求暂停。停哪边，账我们认。”你看向去向栏，“以后他们想换地方，我们再帮接。今天定的去处，不作长期归属。”",
      "next": "v6_returned_choice_3"
    },
    "v6_returned_port01": {
      "id": "v6_returned_port01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "渡鸦号泊进港外轨道锚位。民用医护带着设备过来，在船上给三位把需要的检查做完。港务问询挂在另一条频道，只核船舶停靠和现场处置。伊芙娜坐在那一头。频道静下来后，医务间没人被叫去重讲刚才的炮声。",
      "next": "v6_returned_port02"
    },
    "v6_returned_port02": {
      "id": "v6_returned_port02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "伊芙娜把船务频道的门关严。“问询我来接，医务按自己的钟点走。旧补给待遇不恢复，我听清了。先按日结，别再拿乘客签回去当条件。”",
      "next": "v6_returned_port03"
    },
    "v6_returned_port03": {
      "id": "v6_returned_port03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "medbay",
      "tone": "duty",
      "expression": "neutral",
      "text": "这一等就是四天。检查做完，结果由本人交到接手医护手里。每日泊费压在账上，渡鸦号原定的大修只能往后挪。铎兰把新的停机日期贴到灰鸢挂架旁，让下一次求援先看见没修完的那几项。临时靠泊是准了，离随时能走还差着实打实一截。",
      "next": "v6_returned_201",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_port_fees_spent",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_early_diagnostics",
          "value": true
        }
      ]
    },
    "v6_returned_outer01": {
      "id": "v6_returned_outer01",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "渡鸦号离开原补给港，驶向肯接收的外环站。民用医护先把必要的过渡照护单交上船，药和耗材逐项点清。后面的设备检查得等转诊窗口。三位乘客知道这一程更长，各自把要联系的人报给了接手者。",
      "next": "v6_returned_outer02"
    },
    "v6_returned_outer02": {
      "id": "v6_returned_outer02",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "medbay",
      "tone": "duty",
      "expression": "serious",
      "text": "“过渡照护照医护的单子来，有变化立刻叫我。”铎兰把下一趟任务单折起塞回兜里，“材料先补医务这边，能等的检修继续等。护送单我回了，床满着，赚那一趟也装不下。”",
      "next": "v6_returned_outer03"
    },
    "v6_returned_outer03": {
      "id": "v6_returned_outer03",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "medbay",
      "tone": "duty",
      "expression": "neutral",
      "text": "到站后，一位乘客选择去熟人家暂住，两位继续接受照护。薇拉陪他们认完接手的人，等对方把下次能检查的时间说清才离开。更远处的设备还要预约，船上用掉的医疗耗材也得一一补齐。",
      "next": "v6_returned_201",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_outer_station",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_referral_wait",
          "value": true
        },
        {
          "type": "flag",
          "key": "ev6_returned_transit_care_spent",
          "value": true
        }
      ]
    },
    "v6_returned_201": {
      "id": "v6_returned_201",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "阿肆收到平安回话时，正在第四工棚试新门。画面里那扇门还有点歪。她左手拄着拐杖挡住门下沿，让旁边的人慢慢合。听见第五个人已经等到家属，她放下手里的螺钉，等诺瓦把获准转告的消息一条条念完。",
      "next": "v6_returned_202"
    },
    "v6_returned_202": {
      "id": "v6_returned_202",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "au09",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "warm",
      "text": "“到了就好。阿棠愿意，下回自己跟我说，别的不用你们代讲。”她扭头看了眼门，“还差两下，今晚总算少漏点风。新单原件我留着，查今天这事，就问这一张。”",
      "next": "v6_returned_203"
    },
    "v6_returned_203": {
      "id": "v6_returned_203",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "通话结束前，阿肆让他们看了一遍门的开合。铰链响了一声，门板严丝合缝地扣进框里。她拄稳拐杖，回身去收余下的螺钉。新单旁边那把铰链已经上了门，第四工棚今晚能少灌进些风。",
      "next": "v6_returned_204"
    },
    "v6_returned_204": {
      "id": "v6_returned_204",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "nova",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“现场材料送到了肯接件的审查者手里，住址按本人点头的范围交给接手医护。”诺瓦盯着护送机驾驶员的回信，“他挨了一次停勤，还是把自己的影像交了。我们替他证实看到的事；往后问询，还得他自己去。”",
      "next": "v6_returned_205"
    },
    "v6_returned_205": {
      "id": "v6_returned_205",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "neutral",
      "text": "三方反应各不相同。联合内部有人接下了这起运输争议，也有人坚持照原移交清单办。赤垣矿站愿意借医疗位，物资还得一批批筹。灰塔来函要完整病例；诺瓦只送可公开的程序记录，没拿到同意的那一栏原样封死。",
      "next": "v6_returned_206"
    },
    "v6_returned_206": {
      "id": "v6_returned_206",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "ivna",
      "scene": "commandroom",
      "tone": "duty",
      "expression": "serious",
      "text": "“先接核得实、有人真能接手的那一段。”伊芙娜关掉几项超额请求，“谁有床、谁能陪转诊，一回回确认。旧港和配额没回来，船就这么大。”",
      "next": "v6_returned_207"
    },
    "v6_returned_207": {
      "id": "v6_returned_207",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "hold",
      "tone": "duty",
      "expression": "neutral",
      "text": "备用工具位没急着装回去，那儿架着清洗过的折叠床，留给已经答应的后续复查。一名恢复得不错的乘客想学修理，铎兰让他先把休息日过完，再谈学几天。另一个只想回家，船上照样给他备足路上的水和吃的。",
      "next": "v6_returned_208"
    },
    "v6_returned_208": {
      "id": "v6_returned_208",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "doran",
      "scene": "hold",
      "tone": "duty",
      "expression": "warm",
      "text": "“先歇够，想回家就回。”铎兰把工具卷进布套，“一个月后还想学，带件自己喜欢的小东西来，咱们从它开刀。今天机库有人干活，别添乱。”",
      "next": "v6_returned_209"
    },
    "v6_returned_209": {
      "id": "v6_returned_209",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "出发前一晚，薇拉把旅行包摊在床上。两套换洗衣服、一条旧围巾、几本从港区借来的书，秒表搁在枕头边。她把围巾往脖子上一绕，太长，拆开重折，又嫌褶子不对。你到门口时，她正跟那个结较劲。",
      "next": "v6_returned_210"
    },
    "v6_returned_210": {
      "id": "v6_returned_210",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "pensive",
      "text": "“看护下周跑两个转诊点，我想跟一段。”薇拉点了点桌上的交通艇班次，“陪熟人把检查接完，也听听新求助。夜枭留着修，我坐普通艇。”",
      "next": "v6_returned_211"
    },
    "v6_returned_211": {
      "id": "v6_returned_211",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "player",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“这两段已经从出动班里划出来了。本舰按现有人手排，不等你回来填坑。到下个点报声平安，路上的事有空再写。”",
      "next": "v6_returned_212",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "“这两段给你空出来。”你看了眼床上的行李，“以前那句口令，我不会拿今天的事抵掉。哪天回、还想陪几段，你自己定。本舰照现有人手排班。”"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "“两段空出来了，归期想好再说。”你把班次表往她那边推，“下一站报声平安。信我会慢慢读。回来有空，陪我逛一次旧街吧。”"
        }
      ]
    },
    "v6_returned_212": {
      "id": "v6_returned_212",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "薇拉拉开侧袋，把书抽出来给你看。书里夹着一张海边旧街的手绘图，某一页的页角还画了只胖得没样的猫。她猜不出上一个借书的人为什么画它，觉得有意思，又舍不得折页角，就裁了张干净纸当书签。",
      "next": "v6_returned_213"
    },
    "v6_returned_213": {
      "id": "v6_returned_213",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "happy",
      "text": "薇拉翻回那只胖猫。“我得问问借书的人，真能胖成这样？有空想去看看。”她低头扯了扯围巾，扯歪了，“照着图绕总勒脖子。帮我把这头递过来？”",
      "next": "v6_returned_214"
    },
    "v6_returned_214": {
      "id": "v6_returned_214",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "你把围巾另一头递过去。薇拉接住，重新绕了一圈，这回没勒着。她对着柜门上的模糊倒影看了会儿，把多出的一截塞进衣领，又把颈边压皱的褶子拨松。",
      "next": "v6_returned_215"
    },
    "v6_returned_215": {
      "id": "v6_returned_215",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "quarters",
      "tone": "off_duty",
      "expression": "warm",
      "text": "“这回对了。”薇拉松开领边，呼出口气，“包我再收一遍。晚点去喝最后一杯热的。明早别都来送，我先跟伊芙娜约通话，再去找想见的人。”",
      "next": "v6_returned_216",
      "variants": [
        {
          "requires": [
            "vera_word_used"
          ],
          "text": "薇拉把围巾尾端压好。“你刚才说的，我记下来了。包我自己收，今天先到这儿。明早找伊芙娜约通话，再去道别。以后我说停，也照今天这样听。”"
        },
        {
          "requires": [
            "vera_bond_close"
          ],
          "text": "“归期定了再约。别把整条街都排满，我想走到哪儿算哪儿。”薇拉笑了一下，眼角弯起来，“包我自己收。今晚那杯热饮，你有空就一起。明早走的时候，我会想念门口有你。”"
        }
      ]
    },
    "v6_returned_216": {
      "id": "v6_returned_216",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "shot_o8_independent_departure",
      "tone": "duty",
      "expression": "neutral",
      "text": "第二天，夜枭稳稳停在检修架里。薇拉从它旁边走过，沿标好的普通通道去接驳口。铎兰把那袋要还看护的工具递给她；诺瓦眼疾手快，拉住差点撞上门边的书包。伊芙娜问了下回哪天能通话，记下，侧身让路。",
      "next": "v6_returned_217",
      "presentationScene": "hangar_duo"
    },
    "v6_returned_217": {
      "id": "v6_returned_217",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "vera",
      "scene": "shot_o8_independent_departure",
      "tone": "duty",
      "expression": "serious",
      "text": "“到点我回话。”薇拉把包往肩上提稳，“新求助先听本人讲，再问舰上能接哪一段。人家拒绝，也照原话带回来。走完这两处，再告诉你们下一站去哪儿。”",
      "next": "v6_returned_218",
      "presentationScene": "hangar_duo"
    },
    "v6_returned_218": {
      "id": "v6_returned_218",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "ship_rail",
      "tone": "off_duty",
      "expression": "neutral",
      "text": "你隔着观察廊的窗，看普通交通艇离开渡鸦号。它没有夜枭那样扎眼的轮廓，绕过母舰侧面，就混进港区来往的灯里。几天后第一封回信到了：先报平安，后面写围巾，写页角那只猫。新求助另封，交给值班的人按能力接。",
      "next": "v6_returned_219",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_vera_independent_trip",
          "value": true
        }
      ]
    },
    "v6_returned_219": {
      "id": "v6_returned_219",
      "kind": "dialogue",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "orbit",
      "tone": "duty",
      "expression": "neutral",
      "text": "渡鸦号重新启程。能靠的安全港少了几处，机库空位也少了一个。它带着已经答应的复查和下一段有限的救援继续走。获救的人各有去处：有人回家，有人去治病，有人暂时愿意同行。",
      "next": "ending_returned_final"
    },
    "v6_returned_choice_1": {
      "id": "v6_returned_choice_1",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "侧舱接驳角度已经让开。三位明确请求登舰，另外两位的去向也记在屏上。外部识别中继还在不停往外发。先顾哪一头，后面的追索和证据就得按哪套走。",
      "choices": [
        {
          "id": "v6_returned_evac_first",
          "label": "先开侧门接出三位，再断中继；实时记录保住，本舰航迹认它暴露。",
          "next": "v6_returned_evac01",
          "reaction": "过渡平台先靠门，医护照刚才逐人的回应接。诺瓦死死保住实时记录，也确认远处已经收到本舰方向。",
          "effects": []
        },
        {
          "id": "v6_returned_relay_first",
          "label": "先断外部中继，重建短距通话；少一层追踪，丢连续记录，多耗一包保温物资。",
          "next": "v6_returned_relay01",
          "reaction": "灰鸢绕去外壳背面，夜枭左手继续咬住扶手。薇拉切进原有短距备用通话，让机体贴近观察窗。生命维持线独立留着；回应重核、气密过关，才开内门。",
          "effects": []
        }
      ]
    },
    "v6_returned_choice_2": {
      "id": "v6_returned_choice_2",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "spacebattle",
      "tone": "combat",
      "expression": "neutral",
      "text": "外挂拖架还在把载人运输船往安全区外拽。舱里独立供电已确认，载人舱和无人驱动箱的隔离线也摸清了。先叫拖曳停下，另外两位才有得选。",
      "choices": [
        {
          "id": "v6_returned_capture_drive",
          "label": "整箱接住，卸机械锁；留下动作记录，认姿态油和挂钩检修。",
          "next": "v6_returned_capture01",
          "reaction": "渡鸦号主缆咬住拖架，灰鸢上去卸机械锁。驱动箱只读记录随后单独抄出，不接本舰的控制线。",
          "effects": []
        },
        {
          "id": "v6_returned_disable_drive",
          "label": "切离无人箱，在安全射界打停；耗弹药，原始动作记录随箱一起毁。",
          "next": "v6_returned_drive01",
          "reaction": "你再核一遍，载人舱没进食界。近防炮等无人箱彻底脱开才开火，人的回话和外部影像照旧往记录里存。",
          "effects": []
        }
      ]
    },
    "v6_returned_choice_3": {
      "id": "v6_returned_choice_3",
      "kind": "choice",
      "chapter": "ch09",
      "speaker": "narration",
      "scene": "bridge",
      "tone": "duty",
      "expression": "neutral",
      "text": "原补给港把重新开放泊位和交人捆成一笔账，渡鸦号已经回绝。三位乘客听完两种照护安排，同意由船方挑扛得住的一种。以后想换去处，仍由他们自己开口。",
      "choices": [
        {
          "id": "v6_returned_wait_medical",
          "label": "留港外轨道挨船务问询，换及时设备检查；付四天泊费，本舰大修往后推。",
          "next": "v6_returned_port01",
          "reaction": "伊芙娜一个人接下船务问询，民用医护从另一条通道登舰。三位乘客一个都不交回原处置程序。",
          "effects": []
        },
        {
          "id": "v6_returned_outer_refuge",
          "label": "去外环站接有限照护，离开旧补给港；认下更长航程、医疗耗材和转诊等待。",
          "next": "v6_returned_outer01",
          "reaction": "船上医护做完转运确认，民用接收点照各人意愿备好。你停了新任务，先把已经上船的三段照护接稳。",
          "effects": []
        }
      ]
    },
    "ending_returned_final": {
      "id": "ending_returned_final",
      "kind": "ending",
      "chapter": "ch09",
      "scene": "orbit",
      "speaker": "narration",
      "tone": "duty",
      "expression": "neutral",
      "text": "归来者。有人回了家，有人还躺在病房，有人头一回没上那艘别人替他指定的船。渡鸦号继续走。空位、药和燃料都有数，它只接下一场真做得到的救援。薇拉的信压在柜边：公事的那封给了值班，写她自己的那封，留给你有空慢慢拆。",
      "outcomeId": "ending_returned_final",
      "onEnter": [
        {
          "type": "flag",
          "key": "ev6_returned_complete",
          "value": true
        },
        {
          "type": "flag",
          "key": "ending_returned_final_reached",
          "value": true
        }
      ],
      "closure": {
        "mechanism": "求助的人、接诊的医护与有限的床位接成一条联络线。程序证据按约定公开，住址和病例由本人决定交给谁。第七段和桥接装置仍按此前的处置保管。",
        "ship": "渡鸦号保留机动母舰的用途，划出临时床位与复查空间。部分补给港不再接纳它；下一次出航前，船上得先补齐维修、燃料和医疗耗材。",
        "companions": [
          "伊芙娜：接下船舶问询，带船寻找能接受救治条件的泊位。",
          "铎兰：腾出三张床，留好担架通道，再回机库修受扭的挂件。想学修理的人，等歇够了再来找他。",
          "诺瓦：分别保存转运影像、动作记录与各人的证言。缺失的原件单独注明，医疗资料按本人同意交接。",
          "薇拉：逐个听取去留意见，替阿棠联系了民用接收艇。后来她坐普通交通艇陪同转诊，夜枭留舰检修。"
        ],
        "protagonist": "你继续协调这条船能接下的救援。有人留下，有人离舰。你和薇拉在回信里说起近况，也商量下一次见面。"
      }
    },
    "v6_together_landing": {
      "id": "v6_together_landing",
      "kind": "dialogue",
      "chapter": "ch09",
      "scene": "surface",
      "speaker": "narration",
      "expression": "neutral",
      "tone": "duty",
      "text": "港口平台还有一半泛着水光。南边那格已经铺好临时垫面，地勤的灯沿边缘一字排开，把渡鸦号一点点引进位，落稳。",
      "next": "v6_together_062"
    }
  }
};

export default CHAPTER;
