window.MAP_SPRINT_DATA = {
  "version": "2.1.0",
  "title": "Listening Map Sprint · Interactive",
  "coordinateSystem": "point: {x, y, radius} in 0..100 percentage space (aspect-corrected radius against width); box: [x,y,width,height] in 0..1",
  "statusRules": {
    "north": [
      "shown",
      "absent"
    ],
    "start": [
      "explicit",
      "inferred",
      "ambiguous",
      "absent"
    ]
  },
  "questions": [
    {
      "id": "O01",
      "title": "Riverside Museum",
      "source": "original",
      "difficulty": "easy",
      "trap": false,
      "image": "assets/original/O01.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.851,
          0.115714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 21.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "Reception · You are here",
        "reason": "当前位置圆点位于 Reception 内；Main entrance 是入口，不是当前说话者位置。",
        "box": [
          0.168,
          0.671429,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 18.6,
          "y": 69.71,
          "radius": 6.0
        }
      },
      "teacherTip": "先找 You are here，再比较入口；不要被门口位置吸引。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "easy"
      ]
    },
    {
      "id": "O02",
      "title": "Maple Library",
      "source": "original",
      "difficulty": "easy",
      "trap": false,
      "image": "assets/original/O02.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.851,
          0.115714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 21.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Entrance",
        "reason": "只有一个标名 Entrance 的开口，接入 Main hall，适合作为本课堂的优先出发候选。仍需录音确认实际位置。",
        "box": [
          0.382,
          0.745714,
          0.144,
          0.207143
        ],
        "candidates": [],
        "point": {
          "x": 45.4,
          "y": 84.93,
          "radius": 11.75
        }
      },
      "teacherTip": "入口箭头表示入馆方向；不表示北方。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "easy"
      ]
    },
    {
      "id": "O03",
      "title": "Westmere Campus",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O03.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 30° 即为北向。",
        "box": [
          0.853,
          0.121429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.2,
          "y": 22.14,
          "radius": 11.3
        }
      },
      "start": {
        "status": "absent",
        "label": "Not identifiable · 未指定出发点",
        "reason": "没有入口、接待点或当前位置标记，建筑与路口仅是参照物。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "路的端点和 Student union 都不是自动起点。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "medium"
      ]
    },
    {
      "id": "O04",
      "title": "Willow Bend Park",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O04.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.852,
          0.658571,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 75.86,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Main Gate",
        "reason": "Main Gate 明确区别于 Exit，是访客进入公园的优先候选；图上未标当前位置。",
        "box": [
          0.044,
          0.691429,
          0.169,
          0.147143
        ],
        "candidates": [],
        "point": {
          "x": 12.85,
          "y": 76.5,
          "radius": 11.38
        }
      },
      "teacherTip": "右下有北标；不要把出口选成起点。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O05",
      "title": "Orchard Shopping Centre",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O05.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.851,
          0.115714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 21.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "ambiguous",
        "label": "Not identifiable · 两个同级入口",
        "reason": "Entrance A 与 Entrance B 同级，且没有 You are here 或 Main；A 不表示从此出发。",
        "box": null,
        "candidates": [
          {
            "label": "Entrance A",
            "box": [
              0.014,
              0.417143,
              0.261,
              0.164286
            ]
          },
          {
            "label": "Entrance B",
            "box": [
              0.633,
              0.417143,
              0.262,
              0.164286
            ]
          }
        ],
        "point": null
      },
      "teacherTip": "北针指向图上方。两个入口同级，图上无法确定从哪一处出发。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O06",
      "title": "Fernbank Zoo",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O06.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 25° 即为北向。",
        "box": [
          0.85,
          0.122857,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.9,
          "y": 22.29,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "Near the aviary · You are here",
        "reason": "You are here 圆点在 Aviary 旁的步道上，优先于底部 Main entrance。",
        "box": [
          0.272,
          0.46,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 29.0,
          "y": 48.57,
          "radius": 6.0
        }
      },
      "teacherTip": "起点要落在步道圆点，不在 Aviary 的建筑框内。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O07",
      "title": "Harbour Hotel",
      "source": "original",
      "difficulty": "easy",
      "trap": false,
      "image": "assets/original/O07.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.851,
          0.115714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 21.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Reception in the lobby",
        "reason": "Reception 是访客办理入住和问询的强候选；Lobby 范围较大，接待台比笼统大厅更适合定位。无当前位置标记。",
        "box": [
          0.596,
          0.571429,
          0.247,
          0.25
        ],
        "candidates": [],
        "point": {
          "x": 71.95,
          "y": 69.64,
          "radius": 14.0
        }
      },
      "teacherTip": "Reception 是候选，不是所有酒店录音的固定起点。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "easy"
      ]
    },
    {
      "id": "O08",
      "title": "Design Week exhibition hall",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O08.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 90° 即为北向。",
        "box": [
          0.849,
          0.134286,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.8,
          "y": 23.43,
          "radius": 11.3
        }
      },
      "start": {
        "status": "absent",
        "label": "Not identifiable · 未指定出发点",
        "reason": "场馆分区完整，但图上没有入口、接待处或当前位置；不能把空白通道当作确定起点。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "练习把“图的上面”与“北方”分开。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O09",
      "title": "Pine Ridge Visitor Centre",
      "source": "original",
      "difficulty": "easy",
      "trap": false,
      "image": "assets/original/O09.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.851,
          0.115714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 21.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "Hall, west side · You are here",
        "reason": "当前位置X 标记在 Hall 左侧；图上右侧 Entrance 不是当前所在位置。",
        "box": [
          0.272,
          0.477143,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 29.0,
          "y": 50.29,
          "radius": 6.0
        }
      },
      "teacherTip": "沿引线找到大厅左侧的 X，右侧入口只表示进出位置。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "easy"
      ]
    },
    {
      "id": "O10",
      "title": "Moorland Trail",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O10.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.045,
          0.665714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 11.4,
          "y": 76.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Ticket Office",
        "reason": "售票处与步道入口相连，符合先购票后进入的流程，是合理候选；没有明确当前位置。",
        "box": [
          0.636,
          0.724286,
          0.198,
          0.105714
        ],
        "candidates": [],
        "point": {
          "x": 73.5,
          "y": 77.71,
          "radius": 12.15
        }
      },
      "teacherTip": "左下罗盘容易漏看。Ticket Office 不是图的最低点也仍可作候选。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O11",
      "title": "North Gallery sculpture level",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O11.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 35° 即为北向。",
        "box": [
          0.852,
          0.641429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 74.14,
          "radius": 11.3
        }
      },
      "start": {
        "status": "absent",
        "label": "Not identifiable · 无出发点",
        "reason": "图中没有入口或当前位置，单向参观箭头只表示移动方向，不能确定参观从哪一处开始。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "单向参观箭头表示行进方向，北向由右下方罗盘给出。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O12",
      "title": "Meadow Botanic Garden",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O12.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 20° 即为北向。",
        "box": [
          0.852,
          0.57,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 67.0,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Main Gate",
        "reason": "Main Gate 是公众入口；Service Gate 是服务通道，应优先选主入口作为课堂候选。实际仍需录音确认。",
        "box": [
          0.397,
          0.802857,
          0.166,
          0.134286
        ],
        "candidates": [],
        "point": {
          "x": 48.0,
          "y": 87.0,
          "radius": 10.97
        }
      },
      "teacherTip": "区分入口功能；不能只看哪个 Gate 离罗盘近。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O13",
      "title": "Beacon Science Museum",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O13.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 45° 即为北向。",
        "box": [
          0.85,
          0.348571,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.9,
          "y": 44.86,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Information Desk",
        "reason": "大厅中央 Information Desk 是访客咨询和集合的合理候选；相比大范围大厅，桌台位置更具体。没有 You are here。",
        "box": [
          0.356,
          0.42,
          0.198,
          0.155714
        ],
        "candidates": [],
        "point": {
          "x": 45.5,
          "y": 49.79,
          "radius": 13.0
        }
      },
      "teacherTip": "不要套用“下方就是起点”；咨询台在图中央。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O14",
      "title": "Silver Coast Reserve",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O14.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.441,
          0.16,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 51.0,
          "y": 26.0,
          "radius": 11.3
        }
      },
      "start": {
        "status": "absent",
        "label": "Not identifiable · 无明确起点",
        "reason": "海岸、公路和研究小屋都是参照物，没有指定集合点或当前位置。道路从图外延伸不代表起点。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "方位标在上方中部；不要默认左上才会有罗盘。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "medium"
      ]
    },
    {
      "id": "O15",
      "title": "Elmstone Castle grounds",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O15.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 135° 即为北向。",
        "box": [
          0.85,
          0.678571,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.9,
          "y": 77.86,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "Beside North Lodge · You are here",
        "reason": "圆点标在 North Lodge 旁步道上，虽然远离 Main entrance，但当前位置线索优先。",
        "box": [
          0.582,
          0.357143,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 60.0,
          "y": 38.29,
          "radius": 6.0
        }
      },
      "teacherTip": "North Lodge 是地点名称；真正的北标在右下。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O16",
      "title": "Oakfield Sports Campus",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O16.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 30° 即为北向。",
        "box": [
          0.851,
          0.12,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 22.0,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Reception",
        "reason": "Gate A、Gate B 没有优先级；访客 Reception 是比任意入口更有依据的集合候选，但图上未确认当前位置。",
        "box": [
          0.591,
          0.624286,
          0.218,
          0.165714
        ],
        "candidates": [],
        "point": {
          "x": 70.0,
          "y": 70.71,
          "radius": 14.0
        }
      },
      "teacherTip": "允许回答不确定并说明两个入口同级；标准框仅表示课堂优先候选。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O17",
      "title": "Cedar Library upper floor",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O17.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 90° 即为北向。",
        "box": [
          0.858,
          0.421429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.7,
          "y": 52.14,
          "radius": 11.3
        }
      },
      "start": {
        "status": "absent",
        "label": "Not identifiable · 未标明当前位置",
        "reason": "楼梯口和 Landing 都可能是起点，但图上没有 You are here 或指定集合处；不能因在楼层图就默认楼梯起步。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "寻找图边缘的小北标；位置和朝向都与常见右上北标不同。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O18",
      "title": "Market Quarter",
      "source": "original",
      "difficulty": "easy",
      "trap": false,
      "image": "assets/original/O18.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.056,
          0.161429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 12.5,
          "y": 26.14,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "Market Street junction · You are here",
        "reason": "You are here 明确标在十字路口，优先于右下 Bus station 等常见到达地点。",
        "box": [
          0.482,
          0.474286,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 50.0,
          "y": 50.0,
          "radius": 6.0
        }
      },
      "teacherTip": "先指出十字路口的 X，再用 Market Street 描述位置。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "easy"
      ]
    },
    {
      "id": "O19",
      "title": "Riverside University Campus",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O19.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.843,
          0.115714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.2,
          "y": 21.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "West gate · You are here",
        "reason": "You are here 圆点在 West gate 内侧步道；East gate、Library 和中央草地都是干扰候选。",
        "box": [
          0.127,
          0.71,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 14.5,
          "y": 73.57,
          "radius": 6.0
        }
      },
      "teacherTip": "先锁定当前位置圆点，再用主路和建筑群确认它靠近 West gate。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O20",
      "title": "Old Harbour Dockyard",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O20.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 18° 即为北向。",
        "box": [
          0.849,
          0.125714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.8,
          "y": 22.57,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Visitor centre",
        "reason": "Visitor centre 是公众参观的合理集合点，位于主路与仓库群之间；图上没有 You are here。",
        "box": [
          0.349,
          0.607143,
          0.251,
          0.124286
        ],
        "candidates": [],
        "point": {
          "x": 47.45,
          "y": 66.93,
          "radius": 14.0
        }
      },
      "teacherTip": "铁路、码头和仓库形成多个相似线索；先找面向公众的 Visitor centre。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O21",
      "title": "Museum Quarter traffic plan",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O21.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.852,
          0.121429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 22.14,
          "radius": 11.3
        }
      },
      "start": {
        "status": "absent",
        "label": "Not identifiable · 无明确出发点",
        "reason": "环岛、道路及周边建筑均为地标，图中未指定当前位置或集合点。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "本题训练“有方向标不等于有起始点”；先找罗盘，再承认起点信息缺失。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O22",
      "title": "Lakeside Nature Reserve",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O22.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 96° 即为北向。",
        "box": [
          0.849,
          0.62,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.8,
          "y": 72.0,
          "radius": 11.3
        }
      },
      "start": {
        "status": "ambiguous",
        "label": "Not identifiable · 三个 gate 同级",
        "reason": "North gate、South gate 与 East gate 都接入连续步道；没有当前位置或主入口说明。课堂标准是承认无法仅凭地图确定。",
        "box": null,
        "candidates": [
          {
            "box": [
              0.054,
              0.671429,
              0.16,
              0.161429
            ],
            "label": "North gate"
          },
          {
            "box": [
              0.626,
              0.801429,
              0.175,
              0.137143
            ],
            "label": "South gate"
          },
          {
            "box": [
              0.495,
              0.134286,
              0.205,
              0.078571
            ],
            "label": "East gate"
          }
        ],
        "point": null
      },
      "teacherTip": "以罗盘判断北向。三个入口没有主次之分。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O23",
      "title": "Harbour Conference Centre",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O23.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 65° 即为北向。",
        "box": [
          0.851,
          0.577143,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 67.71,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Reception",
        "reason": "Reception 是访客报到、分流和集合的强候选；两个 Entrance 只是到达点，地图没有 You are here。",
        "box": [
          0.337,
          0.548571,
          0.23,
          0.165714
        ],
        "candidates": [],
        "point": {
          "x": 45.2,
          "y": 63.14,
          "radius": 14.0
        }
      },
      "teacherTip": "这张图的难点是“入口”和“真正的集合位置”分开。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O24",
      "title": "Hilltop Castle Estate",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O24.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 42° 即为北向。",
        "box": [
          0.85,
          0.114286,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.9,
          "y": 21.43,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "At the lower gatehouse · You are here",
        "reason": "圆点在 Lower gatehouse 外侧路径上；Main gate 文字位置容易被误选，但当前位置引线更明确。",
        "box": [
          0.192,
          0.367143,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 21.0,
          "y": 39.29,
          "radius": 6.0
        }
      },
      "teacherTip": "先找当前位置，再用 moat、keep 和 gatehouse 的关系核对。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O25",
      "title": "Botanical Garden Expansion",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O25.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。图上方为北。",
        "box": [
          0.845,
          0.15,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.4,
          "y": 25.0,
          "radius": 11.3
        }
      },
      "start": {
        "status": "inferred",
        "label": "Main entrance",
        "reason": "Main entrance is the public arrival point; Service gate is a functional distractor. No current-position marker is shown.",
        "box": [
          0.054,
          0.737143,
          0.22,
          0.097143
        ],
        "candidates": [],
        "point": {
          "x": 16.4,
          "y": 78.57,
          "radius": 13.24
        }
      },
      "teacherTip": "公共入口、服务门和湖边步道形成三类线索；先按功能判断，再保留“需录音确认”。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O26",
      "title": "Green Valley Safari Park",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O26.svg",
      "width": 1000,
      "height": 700,
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 25° 即为北向。",
        "box": [
          0.854,
          0.231429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.3,
          "y": 33.14,
          "radius": 11.3
        }
      },
      "start": {
        "status": "explicit",
        "label": "Tram line beside Safari lake · You are here",
        "reason": "当前位置圆点在 Safari lake 旁的电车线上，图上没有单独标注车站。",
        "box": [
          0.452,
          0.574286,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 47.0,
          "y": 60.0,
          "radius": 6.0
        }
      },
      "teacherTip": "地图同时有环形道路、步行道和电车线；先辨认当前位置，再判断线路类型。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O27",
      "title": "Brookfield Canal Walk",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O27.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Lock bridge · You are here",
        "reason": "十字定位点在运河桥面，左下方的游客入口是干扰项。",
        "box": [
          0.404,
          0.452857,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 42.2,
          "y": 47.86,
          "radius": 6.0
        }
      },
      "teacherTip": "十字定位点在运河桥面，左下方的游客入口是干扰项。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 72° 即为北向。",
        "box": [
          0.85,
          0.648571,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.9,
          "y": 74.86,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O28",
      "title": "Eastfield Railway Museum",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O28.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "inferred",
        "label": "Ticket hall",
        "reason": "售票大厅连接公共入口与站台，需听录音确认实际集合地点。",
        "box": [
          0.095,
          0.572857,
          0.207,
          0.141429
        ],
        "candidates": [],
        "point": {
          "x": 19.85,
          "y": 64.36,
          "radius": 13.19
        }
      },
      "teacherTip": "售票大厅连接公共入口与站台，需听录音确认实际集合地点。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 65° 即为北向。",
        "box": [
          0.845,
          0.311429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.4,
          "y": 41.14,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O29",
      "title": "Ashcombe Arts Centre · ground floor",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O29.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Foyer near the box office · You are here",
        "reason": "X 在售票处外侧，沿引线回到大厅内定位。",
        "box": [
          0.555,
          0.472857,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 57.3,
          "y": 49.86,
          "radius": 6.0
        }
      },
      "teacherTip": "X 在售票处外侧，沿引线回到大厅内定位。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 160° 即为北向。",
        "box": [
          0.854,
          0.471429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.3,
          "y": 57.14,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O30",
      "title": "Windrush Wetland Centre",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O30.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "ambiguous",
        "label": "Gate A / Gate B",
        "reason": "两处入口均可到达环形栈道，图上没有指出说话者位置。",
        "box": null,
        "candidates": [
          {
            "box": [
              0.054,
              0.644286,
              0.147,
              0.144286
            ],
            "label": "Gate A"
          },
          {
            "box": [
              0.727,
              0.541429,
              0.121,
              0.137143
            ],
            "label": "Gate B"
          }
        ],
        "point": null
      },
      "teacherTip": "两处入口均可到达环形栈道，图上没有指出说话者位置。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 95° 即为北向。",
        "box": [
          0.848,
          0.127143,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 91.7,
          "y": 22.71,
          "radius": 11.3
        }
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O31",
      "title": "Westbridge Hospital Grounds",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O31.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Bus stop · You are here",
        "reason": "定位点位于公交站旁，不能把医院主入口直接当成当前地点。",
        "box": [
          0.292,
          0.611429,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 31.0,
          "y": 63.71,
          "radius": 6.0
        }
      },
      "teacherTip": "定位点位于公交站旁，不能把医院主入口直接当成当前地点。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 32° 即为北向。",
        "box": [
          0.851,
          0.631429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 73.14,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O32",
      "title": "Pinewood Adventure Camp",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O32.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "inferred",
        "label": "Check-in cabin",
        "reason": "访客先到登记小屋办理手续，林间的箭头只表示环路行进方向。",
        "box": [
          0.123,
          0.548571,
          0.217,
          0.128571
        ],
        "candidates": [],
        "point": {
          "x": 23.15,
          "y": 61.29,
          "radius": 13.51
        }
      },
      "teacherTip": "访客先到登记小屋办理手续，林间的箭头只表示环路行进方向。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 112° 即为北向。",
        "box": [
          0.852,
          0.361429,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 46.14,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O33",
      "title": "Bramley Farmers’ Market",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O33.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "absent",
        "label": "Not identifiable",
        "reason": "摊位与单向箭头只说明布局和通行方向，没有标明起点。",
        "box": null,
        "candidates": [],
        "point": null
      },
      "teacherTip": "摊位与单向箭头只说明布局和通行方向，没有标明起点。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 90° 即为北向。",
        "box": [
          0.851,
          0.162857,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 26.29,
          "radius": 11.3
        }
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O34",
      "title": "Stanton Open-air Theatre",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O34.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Path beside the seating area · You are here",
        "reason": "沿引线找到看台右侧步道交叉处的圆点，两个入口均不是当前位置。",
        "box": [
          0.665,
          0.454286,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 68.3,
          "y": 48.0,
          "radius": 6.0
        }
      },
      "teacherTip": "沿引线找到看台右侧步道交叉处的圆点，两个入口均不是当前位置。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 165° 即为北向。",
        "box": [
          0.852,
          0.4,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 50.0,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O35",
      "title": "Northport Ferry Terminal · arrivals",
      "source": "original",
      "difficulty": "medium",
      "trap": false,
      "image": "assets/original/O35.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "inferred",
        "label": "Information desk",
        "reason": "大厅内的咨询台是合理集合候选，出口和上船通道并非起点证据。",
        "box": [
          0.344,
          0.418571,
          0.223,
          0.145714
        ],
        "candidates": [],
        "point": {
          "x": 45.55,
          "y": 49.14,
          "radius": 14.0
        }
      },
      "teacherTip": "大厅内的咨询台是合理集合候选，出口和上船通道并非起点证据。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 12° 即为北向。",
        "box": [
          0.853,
          0.132857,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.2,
          "y": 23.29,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "medium"
      ]
    },
    {
      "id": "O36",
      "title": "Redhill Farm Trail",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O36.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Orchard path · You are here",
        "reason": "起点在果园与谷仓之间的小径，入口位于另一条路上。",
        "box": [
          0.338,
          0.341429,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 35.6,
          "y": 36.71,
          "radius": 6.0
        }
      },
      "teacherTip": "起点在果园与谷仓之间的小径，入口位于另一条路上。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 75° 即为北向。",
        "box": [
          0.853,
          0.697143,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.2,
          "y": 79.71,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O37",
      "title": "Seabourne Promenade",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O37.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "ambiguous",
        "label": "Pier steps / Beach steps",
        "reason": "两条台阶均连接海滨步道，没有当前位置或唯一的集合地标。",
        "box": null,
        "candidates": [
          {
            "box": [
              0.117,
              0.34,
              0.163,
              0.218571
            ],
            "label": "Pier steps"
          },
          {
            "box": [
              0.608,
              0.34,
              0.163,
              0.218571
            ],
            "label": "Beach steps"
          }
        ],
        "point": null
      },
      "teacherTip": "两条台阶均连接海滨步道，没有当前位置或唯一的集合地标。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 180° 即为北向。",
        "box": [
          0.852,
          0.268571,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 36.86,
          "radius": 11.3
        }
      },
      "category": "north-only",
      "tags": [
        "original",
        "north-only",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O38",
      "title": "Langford Technology Park",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O38.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Tram crossing · You are here",
        "reason": "X 位于电车线与步行路的交叉点，注意两处环岛与北向的关系。",
        "box": [
          0.463,
          0.471429,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 48.1,
          "y": 49.71,
          "radius": 6.0
        }
      },
      "teacherTip": "X 位于电车线与步行路的交叉点，注意两处环岛与北向的关系。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方顺时针旋转 44° 即为北向。",
        "box": [
          0.852,
          0.667143,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 76.71,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O39",
      "title": "Kingfisher Island",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O39.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "inferred",
        "label": "Landing stage",
        "reason": "码头是岛上唯一连接水路的登陆点，仍需录音确认。",
        "box": [
          0.076,
          0.577143,
          0.177,
          0.152857
        ],
        "candidates": [],
        "point": {
          "x": 16.45,
          "y": 65.36,
          "radius": 11.89
        }
      },
      "teacherTip": "码头是岛上唯一连接水路的登陆点，仍需录音确认。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 123° 即为北向。",
        "box": [
          0.851,
          0.445714,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.0,
          "y": 54.57,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    },
    {
      "id": "O40",
      "title": "Millford Heritage Quarter",
      "source": "original",
      "difficulty": "hard",
      "trap": true,
      "image": "assets/original/O40.svg",
      "width": 1000,
      "height": 700,
      "start": {
        "status": "explicit",
        "label": "Footbridge · You are here",
        "reason": "定位点在斜穿街区的河道上方。先找人行桥，再比较两边的道路与罗盘。",
        "box": [
          0.442,
          0.488571,
          0.036,
          0.051429
        ],
        "candidates": [],
        "point": {
          "x": 46.0,
          "y": 51.43,
          "radius": 6.0
        }
      },
      "teacherTip": "定位点在斜穿街区的河道上方。先找人行桥，再比较两边的道路与罗盘。",
      "provenance": {
        "author": "Listening Map Sprint",
        "note": "本项目原创矢量地图；无外部素材。"
      },
      "north": {
        "status": "shown",
        "label": "方向标 · N",
        "reason": "以 N 旁的箭尖为准。从图上方逆时针旋转 40° 即为北向。",
        "box": [
          0.852,
          0.137143,
          0.138,
          0.2
        ],
        "candidates": [],
        "point": {
          "x": 92.1,
          "y": 23.71,
          "radius": 11.3
        }
      },
      "category": "both",
      "tags": [
        "original",
        "both",
        "hard",
        "trap"
      ]
    }
  ]
};
