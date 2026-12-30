const pilotData={
  "protocol": "web-1.0.0",
  "curve": {
    "reference": 100,
    "points_per_doubling": 25,
    "curve": "log2"
  },
  "weights": {
    "responsiveness": 20,
    "loading": 15,
    "memory": 15,
    "cpu": 15,
    "rendering": 10,
    "delivery": 10,
    "sustained": 10,
    "deployment": 5
  },
  "workloads": {
    "content": {
      "weight": 15,
      "title": "Documentation",
      "size": "10 articles",
      "pin": "52db77855ff56d0a55b9d6827b8497029844708832f45b181a2700eccddb421b",
      "receipts": [
        "40520cb21cc0dc9e3a75d250fa4efdd264179fccef9de1e63fc0ceaa790bb331"
      ],
      "definitions": {
        "responsiveness": {
          "interaction_p95_ms": [
            100,
            0
          ]
        },
        "loading": {
          "cold_ready_ms": [
            1000,
            0
          ],
          "repeat_ready_ms": [
            400,
            0
          ]
        },
        "memory": {
          "median_rss_mib": [
            256,
            0
          ],
          "peak_rss_mib": [
            384,
            0
          ],
          "retained_mib": [
            16,
            1
          ]
        },
        "cpu": {
          "cpu_ms_per_journey": [
            750,
            0
          ]
        },
        "rendering": {
          "frame_p95_ms": [
            16.666666666666668,
            0
          ],
          "missed_pct": [
            2,
            1
          ]
        },
        "delivery": {
          "transfer_kib": [
            250,
            0
          ]
        },
        "sustained": {
          "slowdown_pct": [
            5,
            1
          ]
        },
        "deployment": {
          "release_kib": [
            1500,
            0
          ]
        }
      },
      "results": {
        "astro": {
          "index": 141.18017591795933,
          "sd": 2.6534254382602094,
          "axes": {
            "responsiveness": 136.05687705347555,
            "loading": 208.33573752007274,
            "memory": 105.76067561619766,
            "cpu": 149.38603721487334,
            "rendering": 119.74523872269073,
            "delivery": 103.52063860333911,
            "sustained": 137.28254176251545,
            "deployment": 167.8318209147629
          },
          "metrics": {
            "interaction_p95_ms": 36.857142857142854,
            "cold_ready_ms": 39.592857122421265,
            "repeat_ready_ms": 25.292857153075083,
            "median_rss_mib": 304.4302455357143,
            "peak_rss_mib": 316.59151785714283,
            "retained_mib": 9.738839285714286,
            "cpu_ms_per_journey": 190.75982492857142,
            "frame_p95_ms": 16.728571428571456,
            "missed_pct": 0.0,
            "transfer_kib": 226.75,
            "slowdown_pct": 2.1571023443221327,
            "release_kib": 228.7255859375
          }
        },
        "krate": {
          "index": 153.80169673392533,
          "sd": 1.7274280406619293,
          "axes": {
            "responsiveness": 135.98575553599468,
            "loading": 229.47594496892572,
            "memory": 106.89447583110564,
            "cpu": 153.2472419683177,
            "rendering": 119.69909695320125,
            "delivery": 154.55941856221423,
            "sustained": 148.79324693178026,
            "deployment": 217.13439933508872
          },
          "metrics": {
            "interaction_p95_ms": 36.928571437086376,
            "cold_ready_ms": 28.72142857313156,
            "repeat_ready_ms": 10.64999998467309,
            "median_rss_mib": 300.80970982142856,
            "peak_rss_mib": 307.59151785714283,
            "retained_mib": 9.179129464285714,
            "cpu_ms_per_journey": 171.37929978571427,
            "frame_p95_ms": 16.771428571428572,
            "missed_pct": 0.0,
            "transfer_kib": 55.078125,
            "slowdown_pct": 0.8453757491230467,
            "release_kib": 58.2978515625
          }
        },
        "next-js": {
          "index": 136.01831461577032,
          "sd": 2.08878704020547,
          "axes": {
            "responsiveness": 136.4063067187495,
            "loading": 205.8766064638365,
            "memory": 104.92325909006952,
            "cpu": 144.67888741637586,
            "rendering": 119.70678724811616,
            "delivery": 77.93682761227316,
            "sustained": 140.22389508778573,
            "deployment": 132.5697866332126
          },
          "metrics": {
            "interaction_p95_ms": 36.485714273793356,
            "cold_ready_ms": 45.30714285373688,
            "repeat_ready_ms": 24.91428573642458,
            "median_rss_mib": 311.5825892857143,
            "peak_rss_mib": 324.4720982142857,
            "retained_mib": 9.976004464285714,
            "cpu_ms_per_journey": 217.31075721428573,
            "frame_p95_ms": 16.764285714285716,
            "missed_pct": 0.0,
            "transfer_kib": 460.900390625,
            "slowdown_pct": 1.2857456927970752,
            "release_kib": 608.01171875
          }
        },
        "nuxt": {
          "index": 143.06302232265617,
          "sd": 2.5023281589393034,
          "axes": {
            "responsiveness": 136.55425093733115,
            "loading": 205.4341766320262,
            "memory": 108.49098801316636,
            "cpu": 148.60649254621447,
            "rendering": 119.7375484277758,
            "delivery": 113.32208954979579,
            "sustained": 144.87416750316916,
            "deployment": 171.5808601680957
          },
          "metrics": {
            "interaction_p95_ms": 36.34285713945116,
            "cold_ready_ms": 45.47142854758671,
            "repeat_ready_ms": 25.428571428571427,
            "median_rss_mib": 309.57254464285717,
            "peak_rss_mib": 322.61049107142856,
            "retained_mib": 7.2578125,
            "cpu_ms_per_journey": 194.9027722142857,
            "frame_p95_ms": 16.735714285714305,
            "missed_pct": 0.0,
            "transfer_kib": 172.79296875,
            "slowdown_pct": 1.2200870006108302,
            "release_kib": 206.14453125
          }
        },
        "react-router": {
          "index": 137.68558856124494,
          "sd": 3.178835181787839,
          "axes": {
            "responsiveness": 136.1918189160094,
            "loading": 205.7982937595759,
            "memory": 104.4566270603581,
            "cpu": 146.61763858658688,
            "rendering": 119.70678724811616,
            "delivery": 88.83222158676696,
            "sustained": 134.03286148704248,
            "deployment": 153.18307669744766
          },
          "metrics": {
            "interaction_p95_ms": 36.721428581646514,
            "cold_ready_ms": 45.357142865657806,
            "repeat_ready_ms": 24.985714265278407,
            "median_rss_mib": 309.35825892857144,
            "peak_rss_mib": 320.34486607142856,
            "retained_mib": 10.640625,
            "cpu_ms_per_journey": 205.9590492142857,
            "frame_p95_ms": 16.764285714285723,
            "missed_pct": 0.0,
            "transfer_kib": 340.732421875,
            "slowdown_pct": 2.6500754815391345,
            "release_kib": 343.3232421875
          }
        },
        "sveltekit": {
          "index": 147.58344823734936,
          "sd": 2.179605365633804,
          "axes": {
            "responsiveness": 136.54011635499725,
            "loading": 213.2925992271446,
            "memory": 109.0901906381439,
            "cpu": 149.06828424974506,
            "rendering": 119.73754842777582,
            "delivery": 133.93787554857153,
            "sustained": 142.8490462403628,
            "deployment": 198.10633654847737
          },
          "metrics": {
            "interaction_p95_ms": 36.35714284862791,
            "cold_ready_ms": 31.007142850330897,
            "repeat_ready_ms": 24.12142859186445,
            "median_rss_mib": 303.6796875,
            "peak_rss_mib": 316.0513392857143,
            "retained_mib": 7.175223214285714,
            "cpu_ms_per_journey": 192.43086142857143,
            "frame_p95_ms": 16.735714285714305,
            "missed_pct": 0.0,
            "transfer_kib": 97.5634765625,
            "slowdown_pct": 1.1919672657819522,
            "release_kib": 98.8037109375
          }
        },
        "vite-react": {
          "index": 141.801005744247,
          "sd": 2.4187494615556298,
          "axes": {
            "responsiveness": 136.14335179449975,
            "loading": 211.53370846211322,
            "memory": 106.21136949539091,
            "cpu": 150.53159476506292,
            "rendering": 119.7375484277758,
            "delivery": 104.72623164545031,
            "sustained": 134.37884246321462,
            "deployment": 168.9314444663583
          },
          "metrics": {
            "interaction_p95_ms": 36.742857141154154,
            "cold_ready_ms": 33.935714278902324,
            "repeat_ready_ms": 24.77142857653754,
            "median_rss_mib": 304.33314732142856,
            "peak_rss_mib": 315.74441964285717,
            "retained_mib": 9.375,
            "cpu_ms_per_journey": 184.77173121428572,
            "frame_p95_ms": 16.735714285714305,
            "missed_pct": 0.0,
            "transfer_kib": 219.2958984375,
            "slowdown_pct": 1.7655765602367066,
            "release_kib": 221.857421875
          }
        }
      }
    },
    "commerce": {
      "weight": 20,
      "title": "Field Supply",
      "size": "100 products",
      "pin": "842faba4e52c7f9ac97d9f6f13fd621680edbaa8b59969c893668ee16af447a4",
      "receipts": [
        "bdc9cd630bf09321cf39bf9852e6819d7effa19eff8dd6de922eeb41243bcf9c"
      ],
      "definitions": {
        "responsiveness": {
          "interaction_p95_ms": [
            100,
            0
          ]
        },
        "loading": {
          "cold_ready_ms": [
            1000,
            0
          ],
          "repeat_ready_ms": [
            400,
            0
          ]
        },
        "memory": {
          "median_rss_mib": [
            256,
            0
          ],
          "peak_rss_mib": [
            384,
            0
          ],
          "retained_mib": [
            16,
            1
          ]
        },
        "cpu": {
          "cpu_ms_per_journey": [
            750,
            0
          ]
        },
        "rendering": {
          "frame_p95_ms": [
            16.666666666666668,
            0
          ],
          "missed_pct": [
            2,
            1
          ]
        },
        "delivery": {
          "transfer_kib": [
            250,
            0
          ]
        },
        "sustained": {
          "slowdown_pct": [
            5,
            1
          ]
        },
        "deployment": {
          "release_kib": [
            1500,
            0
          ]
        }
      },
      "results": {
        "astro": {
          "index": 138.55447514920917,
          "sd": 2.3914910901360007,
          "axes": {
            "responsiveness": 135.5670951652081,
            "loading": 204.56987056239504,
            "memory": 101.93232299975817,
            "cpu": 144.63887877935744,
            "rendering": 119.7375484277758,
            "delivery": 102.36351967045441,
            "sustained": 134.31032053088393,
            "deployment": 162.5751280405907
          },
          "metrics": {
            "interaction_p95_ms": 37.364285707473755,
            "cold_ready_ms": 44.507142884390696,
            "repeat_ready_ms": 27.32142857994352,
            "median_rss_mib": 317.65011160714283,
            "peak_rss_mib": 330.7857142857143,
            "retained_mib": 12.544084821428571,
            "cpu_ms_per_journey": 217.55805985714287,
            "frame_p95_ms": 16.735714285714305,
            "missed_pct": 0.0,
            "transfer_kib": 234.142578125,
            "slowdown_pct": 1.773937544006865,
            "release_kib": 264.61328125
          }
        },
        "krate": {
          "index": 149.84504417557022,
          "sd": 2.2474934719842126,
          "axes": {
            "responsiveness": 135.90312249965646,
            "loading": 225.79968504801204,
            "memory": 102.20942562486496,
            "cpu": 148.64851793327855,
            "rendering": 119.71447754303107,
            "delivery": 148.6586395599214,
            "sustained": 144.37473956346696,
            "deployment": 197.81979436147307
          },
          "metrics": {
            "interaction_p95_ms": 37.00714287587574,
            "cold_ready_ms": 30.542857153075083,
            "repeat_ready_ms": 12.292857161590032,
            "median_rss_mib": 313.49441964285717,
            "peak_rss_mib": 319.48549107142856,
            "retained_mib": 12.885602678571429,
            "cpu_ms_per_journey": 194.66654792857142,
            "frame_p95_ms": 16.75714285714287,
            "missed_pct": 0.0,
            "transfer_kib": 64.8681640625,
            "slowdown_pct": 1.0613209319782269,
            "release_kib": 99.591796875
          }
        },
        "next-js": {
          "index": 132.19280518901627,
          "sd": 2.2939862050321858,
          "axes": {
            "responsiveness": 136.32498434338422,
            "loading": 204.75664666948222,
            "memory": 100.59005266126462,
            "cpu": 141.02691491435255,
            "rendering": 119.7375484277758,
            "delivery": 77.36036078068618,
            "sustained": 117.36999179233432,
            "deployment": 130.49952166989743
          },
          "metrics": {
            "interaction_p95_ms": 36.57142857142857,
            "cold_ready_ms": 45.642857134342194,
            "repeat_ready_ms": 26.314285729612624,
            "median_rss_mib": 322.7271205357143,
            "peak_rss_mib": 336.8091517857143,
            "retained_mib": 13.639508928571429,
            "cpu_ms_per_journey": 240.47530392857144,
            "frame_p95_ms": 16.735714285714305,
            "missed_pct": 0.0,
            "transfer_kib": 468.326171875,
            "slowdown_pct": 3.4153941450590444,
            "release_kib": 643.9326171875
          }
        },
        "nuxt": {
          "index": 139.57777223879955,
          "sd": 2.4363799226669207,
          "axes": {
            "responsiveness": 136.074076731583,
            "loading": 204.14904162878992,
            "memory": 104.43440182927245,
            "cpu": 144.4869830314719,
            "rendering": 119.72985813286088,
            "delivery": 111.80740616713013,
            "sustained": 129.5919043290544,
            "deployment": 165.78952112296506
          },
          "metrics": {
            "interaction_p95_ms": 36.81428571258272,
            "cold_ready_ms": 45.76428571769169,
            "repeat_ready_ms": 27.128571442195348,
            "median_rss_mib": 321.18638392857144,
            "peak_rss_mib": 334.6439732142857,
            "retained_mib": 9.753348214285714,
            "cpu_ms_per_journey": 218.4830234285714,
            "frame_p95_ms": 16.742857142857165,
            "missed_pct": 0.0,
            "transfer_kib": 180.2041015625,
            "slowdown_pct": 2.2859932084649457,
            "release_kib": 242.05078125
          }
        },
        "react-router": {
          "index": 137.00243942275546,
          "sd": 2.4099455867115473,
          "axes": {
            "responsiveness": 136.4673619222295,
            "loading": 204.37007406750539,
            "memory": 101.36552609529507,
            "cpu": 142.12370572307393,
            "rendering": 119.72985813286088,
            "delivery": 88.05604333890278,
            "sustained": 142.7171136404135,
            "deployment": 149.5953928842135
          },
          "metrics": {
            "interaction_p95_ms": 36.421428544180735,
            "cold_ready_ms": 45.7571428673608,
            "repeat_ready_ms": 26.807142870766775,
            "median_rss_mib": 322.22767857142856,
            "peak_rss_mib": 334.21875,
            "retained_mib": 12.852678571428571,
            "cpu_ms_per_journey": 233.2675964285714,
            "frame_p95_ms": 16.742857142857165,
            "missed_pct": 0.0,
            "transfer_kib": 348.14453125,
            "slowdown_pct": 1.29345467029036,
            "release_kib": 379.23046875
          }
        },
        "sveltekit": {
          "index": 143.45992528614252,
          "sd": 2.1404197567990138,
          "axes": {
            "responsiveness": 136.36837085717272,
            "loading": 210.1633909312436,
            "memory": 103.41683049435895,
            "cpu": 145.54600045357012,
            "rendering": 119.71447754303108,
            "delivery": 131.30524547922607,
            "sustained": 128.6873916583062,
            "deployment": 186.93212729551456
          },
          "metrics": {
            "interaction_p95_ms": 36.52142859356744,
            "cold_ready_ms": 33.5071428673608,
            "repeat_ready_ms": 26.557142853736877,
            "median_rss_mib": 316.2963169642857,
            "peak_rss_mib": 327.4642857142857,
            "retained_mib": 11.143973214285714,
            "cpu_ms_per_journey": 212.21790257142857,
            "frame_p95_ms": 16.757142857142867,
            "missed_pct": 0.0,
            "transfer_kib": 104.951171875,
            "slowdown_pct": 2.2517738886890126,
            "release_kib": 134.6865234375
          }
        },
        "vite-react": {
          "index": 140.10675601612908,
          "sd": 1.7726933812658006,
          "axes": {
            "responsiveness": 136.2574153931419,
            "loading": 205.34190488797972,
            "memory": 105.124172231337,
            "cpu": 144.8948575809973,
            "rendering": 119.71447754303108,
            "delivery": 103.52716323301752,
            "sustained": 140.5093026309743,
            "deployment": 163.5207678350261
          },
          "metrics": {
            "interaction_p95_ms": 36.635714292526245,
            "cold_ready_ms": 43.31428571258272,
            "repeat_ready_ms": 27.05714283670698,
            "median_rss_mib": 317.66015625,
            "peak_rss_mib": 330.9810267857143,
            "retained_mib": 9.379464285714286,
            "cpu_ms_per_journey": 216.0318107142857,
            "frame_p95_ms": 16.757142857142863,
            "missed_pct": 0.0,
            "transfer_kib": 226.708984375,
            "slowdown_pct": 1.1494558248755258,
            "release_kib": 257.765625
          }
        }
      }
    },
    "dashboard": {
      "weight": 20,
      "title": "Operations",
      "size": "10 widgets",
      "pin": "55df5a0c3b684f1a076495bcac33a32c180aed02886672e8aa186335ff26180d",
      "receipts": [
        "efa6f3fb01f3b5a525491c3238a33b437d745d61deeb7e669a8719824ddf1463"
      ],
      "definitions": {
        "responsiveness": {
          "interaction_p95_ms": [
            100,
            0
          ]
        },
        "loading": {
          "cold_ready_ms": [
            1000,
            0
          ],
          "repeat_ready_ms": [
            400,
            0
          ]
        },
        "memory": {
          "median_rss_mib": [
            256,
            0
          ],
          "peak_rss_mib": [
            384,
            0
          ],
          "retained_mib": [
            16,
            1
          ]
        },
        "cpu": {
          "cpu_ms_per_journey": [
            750,
            0
          ]
        },
        "rendering": {
          "frame_p95_ms": [
            16.666666666666668,
            0
          ],
          "missed_pct": [
            2,
            1
          ]
        },
        "delivery": {
          "transfer_kib": [
            250,
            0
          ]
        },
        "sustained": {
          "slowdown_pct": [
            5,
            1
          ]
        },
        "deployment": {
          "release_kib": [
            1500,
            0
          ]
        }
      },
      "results": {
        "astro": {
          "index": 141.9979080655677,
          "sd": 2.120112049605531,
          "axes": {
            "responsiveness": 136.21193974454593,
            "loading": 208.98313749839969,
            "memory": 103.68190681035696,
            "cpu": 148.57721147431295,
            "rendering": 119.72985813286091,
            "delivery": 103.5099221305686,
            "sustained": 148.268201097054,
            "deployment": 168.36767226299463
          },
          "metrics": {
            "interaction_p95_ms": 36.70714285543987,
            "cold_ready_ms": 37.70000001362392,
            "repeat_ready_ms": 25.664285710879735,
            "median_rss_mib": 302.75613839285717,
            "peak_rss_mib": 313.90513392857144,
            "retained_mib": 11.946428571428571,
            "cpu_ms_per_journey": 195.08488864285715,
            "frame_p95_ms": 16.74285714285716,
            "missed_pct": 0.0,
            "transfer_kib": 226.8173828125,
            "slowdown_pct": 0.776246424436882,
            "release_kib": 225.3525390625
          }
        },
        "krate": {
          "index": 151.51766107709315,
          "sd": 2.2957266605179965,
          "axes": {
            "responsiveness": 136.08890070267378,
            "loading": 228.59558099650303,
            "memory": 102.9506268314177,
            "cpu": 152.3453287190499,
            "rendering": 119.69909695320123,
            "delivery": 154.56709328849539,
            "sustained": 133.1271731315161,
            "deployment": 219.53628234383055
          },
          "metrics": {
            "interaction_p95_ms": 36.81428571258272,
            "cold_ready_ms": 29.242857132639205,
            "repeat_ready_ms": 10.985714282308306,
            "median_rss_mib": 300.22544642857144,
            "peak_rss_mib": 307.04575892857144,
            "retained_mib": 13.18359375,
            "cpu_ms_per_journey": 175.70346764285713,
            "frame_p95_ms": 16.771428571428576,
            "missed_pct": 0.0,
            "transfer_kib": 55.06640625,
            "slowdown_pct": 1.9004434701588653,
            "release_kib": 54.5419921875
          }
        },
        "next-js": {
          "index": 135.1816679229876,
          "sd": 2.6444106406514862,
          "axes": {
            "responsiveness": 136.68229637314457,
            "loading": 205.55267821203765,
            "memory": 102.05045454283264,
            "cpu": 143.98351478751405,
            "rendering": 119.72985813286088,
            "delivery": 77.93224269862158,
            "sustained": 137.02453543714114,
            "deployment": 132.77095780277355
          },
          "metrics": {
            "interaction_p95_ms": 36.207142863954815,
            "cold_ready_ms": 45.114285707473755,
            "repeat_ready_ms": 25.471428556101664,
            "median_rss_mib": 309.49330357142856,
            "peak_rss_mib": 321.8984375,
            "retained_mib": 13.145089285714286,
            "cpu_ms_per_journey": 221.5492900714286,
            "frame_p95_ms": 16.742857142857165,
            "missed_pct": 0.0,
            "transfer_kib": 460.958984375,
            "slowdown_pct": 1.6196918335982784,
            "release_kib": 604.6298828125
          }
        },
        "nuxt": {
          "index": 142.43271430601064,
          "sd": 1.4697686156896774,
          "axes": {
            "responsiveness": 135.94036630932143,
            "loading": 205.46811521290604,
            "memory": 105.10903309924524,
            "cpu": 147.71384270751315,
            "rendering": 119.7375484277758,
            "delivery": 113.30171134934281,
            "sustained": 145.88540865418892,
            "deployment": 172.17051096131846
          },
          "metrics": {
            "interaction_p95_ms": 36.94999998807907,
            "cold_ready_ms": 45.55000001192093,
            "repeat_ready_ms": 25.335714272090367,
            "median_rss_mib": 307.53683035714283,
            "peak_rss_mib": 320.1283482142857,
            "retained_mib": 10.107142857142858,
            "cpu_ms_per_journey": 199.7798985,
            "frame_p95_ms": 16.735714285714305,
            "missed_pct": 0.0,
            "transfer_kib": 172.890625,
            "slowdown_pct": 0.8141207878037324,
            "release_kib": 202.8017578125
          }
        },
        "react-router": {
          "index": 138.42988749748164,
          "sd": 2.782777997767141,
          "axes": {
            "responsiveness": 135.9915585807827,
            "loading": 205.27522510856588,
            "memory": 104.68526684252444,
            "cpu": 145.3773456304705,
            "rendering": 119.7375484277758,
            "delivery": 88.82364276643246,
            "sustained": 143.97894553556114,
            "deployment": 153.53772942228088
          },
          "metrics": {
            "interaction_p95_ms": 36.90000001873289,
            "cold_ready_ms": 45.42857142857143,
            "repeat_ready_ms": 25.685714261872427,
            "median_rss_mib": 307.3314732142857,
            "peak_rss_mib": 318.2544642857143,
            "retained_mib": 10.571986607142858,
            "cpu_ms_per_journey": 213.15623950000003,
            "frame_p95_ms": 16.735714285714312,
            "missed_pct": 0.0,
            "transfer_kib": 340.8134765625,
            "slowdown_pct": 1.6834547479717783,
            "release_kib": 339.9638671875
          }
        },
        "sveltekit": {
          "index": 146.06814357062657,
          "sd": 1.7357728147925147,
          "axes": {
            "responsiveness": 136.29209510645595,
            "loading": 212.75804993846083,
            "memory": 105.22856354647293,
            "cpu": 148.01381428705878,
            "rendering": 119.72216783794599,
            "delivery": 133.8502550011781,
            "sustained": 135.87669062171508,
            "deployment": 199.2949807490521
          },
          "metrics": {
            "interaction_p95_ms": 36.60000000681196,
            "cold_ready_ms": 31.385714292526245,
            "repeat_ready_ms": 24.55000000340598,
            "median_rss_mib": 303.0736607142857,
            "peak_rss_mib": 314.26785714285717,
            "retained_mib": 10.358258928571429,
            "cpu_ms_per_journey": 198.1250782142857,
            "frame_p95_ms": 16.75000000000002,
            "missed_pct": 0.0,
            "transfer_kib": 97.80078125,
            "slowdown_pct": 1.450603242197666,
            "release_kib": 95.6005859375
          }
        },
        "vite-react": {
          "index": 142.25649530640396,
          "sd": 2.129645743258208,
          "axes": {
            "responsiveness": 136.97142567721355,
            "loading": 208.6666611842958,
            "memory": 104.10628250780304,
            "cpu": 149.87435213927228,
            "rendering": 119.74523872269073,
            "delivery": 104.71226091158418,
            "sustained": 145.45310307832673,
            "deployment": 169.48111049990843
          },
          "metrics": {
            "interaction_p95_ms": 35.91428573642458,
            "cold_ready_ms": 38.357142865657806,
            "repeat_ready_ms": 25.792857119015284,
            "median_rss_mib": 302.38113839285717,
            "peak_rss_mib": 313.05245535714283,
            "retained_mib": 11.546875,
            "cpu_ms_per_journey": 188.15742914285715,
            "frame_p95_ms": 16.728571428571456,
            "missed_pct": 0.0,
            "transfer_kib": 219.380859375,
            "slowdown_pct": 0.9415246149309965,
            "release_kib": 218.501953125
          }
        }
      }
    },
    "data": {
      "weight": 15,
      "title": "Inventory",
      "size": "1000 rows",
      "pin": "a086c17da438151e5db6eb596b7bbb89aa304407d0600281f2c880995459a4e3",
      "receipts": [
        "8dbe1a249629453b48451c4863e38a47e4726852af290bdff4d54fb67a004ff5"
      ],
      "definitions": {
        "responsiveness": {
          "interaction_p95_ms": [
            100,
            0
          ]
        },
        "loading": {
          "cold_ready_ms": [
            1000,
            0
          ],
          "repeat_ready_ms": [
            400,
            0
          ]
        },
        "memory": {
          "median_rss_mib": [
            256,
            0
          ],
          "peak_rss_mib": [
            384,
            0
          ],
          "retained_mib": [
            16,
            1
          ]
        },
        "cpu": {
          "cpu_ms_per_journey": [
            750,
            0
          ]
        },
        "rendering": {
          "frame_p95_ms": [
            16.666666666666668,
            0
          ],
          "missed_pct": [
            2,
            1
          ]
        },
        "delivery": {
          "transfer_kib": [
            250,
            0
          ]
        },
        "sustained": {
          "slowdown_pct": [
            5,
            1
          ]
        },
        "deployment": {
          "release_kib": [
            1500,
            0
          ]
        }
      },
      "results": {
        "astro": {
          "index": 137.32654056352038,
          "sd": 2.45758807327351,
          "axes": {
            "responsiveness": 135.79032532619934,
            "loading": 204.21157435283365,
            "memory": 90.76594924103155,
            "cpu": 143.00047407669825,
            "rendering": 119.72216783794599,
            "delivery": 102.8580481837005,
            "sustained": 138.28174280959834,
            "deployment": 167.71159929143036
          },
          "metrics": {
            "interaction_p95_ms": 37.114285707473755,
            "cold_ready_ms": 45.27142855950764,
            "repeat_ready_ms": 27.32857140472957,
            "median_rss_mib": 316.88448660714283,
            "peak_rss_mib": 336.7700892857143,
            "retained_mib": 32.75669642857143,
            "cpu_ms_per_journey": 227.68081371428573,
            "frame_p95_ms": 16.75000000000001,
            "missed_pct": 0.0,
            "transfer_kib": 230.9541015625,
            "slowdown_pct": 1.5739398797006794,
            "release_kib": 229.4892578125
          }
        },
        "krate": {
          "index": 147.9889496088339,
          "sd": 2.532747039934294,
          "axes": {
            "responsiveness": 135.73031170947502,
            "loading": 225.02305227273908,
            "memory": 89.41856060201346,
            "cpu": 146.37539156791965,
            "rendering": 119.72216783794599,
            "delivery": 150.48394273273308,
            "sustained": 139.28923912701546,
            "deployment": 215.41603261537222
          },
          "metrics": {
            "interaction_p95_ms": 37.15714286054884,
            "cold_ready_ms": 30.307142870766775,
            "repeat_ready_ms": 12.89285716840199,
            "median_rss_mib": 314.31473214285717,
            "peak_rss_mib": 328.4330357142857,
            "retained_mib": 38.034598214285715,
            "cpu_ms_per_journey": 207.33384900000001,
            "frame_p95_ms": 16.750000000000018,
            "missed_pct": 0.0,
            "transfer_kib": 61.6669921875,
            "slowdown_pct": 1.528397581749449,
            "release_kib": 61.142578125
          }
        },
        "next-js": {
          "index": 132.47251777883397,
          "sd": 2.3209849905808424,
          "axes": {
            "responsiveness": 135.96410762666187,
            "loading": 204.26836520868213,
            "memory": 90.40579639616604,
            "cpu": 139.64925861042227,
            "rendering": 119.70678724811616,
            "delivery": 77.60728588538389,
            "sustained": 137.73628318833298,
            "deployment": 132.5229517805548
          },
          "metrics": {
            "interaction_p95_ms": 36.971428581646514,
            "cold_ready_ms": 46.17142857824053,
            "repeat_ready_ms": 26.72142857313156,
            "median_rss_mib": 320.59542410714283,
            "peak_rss_mib": 343.20200892857144,
            "retained_mib": 32.736607142857146,
            "cpu_ms_per_journey": 249.83134907142858,
            "frame_p95_ms": 16.764285714285716,
            "missed_pct": 0.0,
            "transfer_kib": 465.130859375,
            "slowdown_pct": 1.4675872530977225,
            "release_kib": 608.8017578125
          }
        },
        "nuxt": {
          "index": 139.6342750666327,
          "sd": 1.7883132284413377,
          "axes": {
            "responsiveness": 135.98346606024447,
            "loading": 204.13306219651108,
            "memory": 91.79777228715082,
            "cpu": 143.27401098790247,
            "rendering": 119.71447754303108,
            "delivery": 112.46422041890646,
            "sustained": 147.66218975574012,
            "deployment": 171.45532524162783
          },
          "metrics": {
            "interaction_p95_ms": 36.92857142005648,
            "cold_ready_ms": 45.68571428741728,
            "repeat_ready_ms": 27.19999999659402,
            "median_rss_mib": 318.9107142857143,
            "peak_rss_mib": 340.3359375,
            "retained_mib": 29.4609375,
            "cpu_ms_per_journey": 225.9505042857143,
            "frame_p95_ms": 16.757142857142863,
            "missed_pct": 0.0,
            "transfer_kib": 176.9521484375,
            "slowdown_pct": 0.7777986549593228,
            "release_kib": 206.86328125
          }
        },
        "react-router": {
          "index": 135.21181316410852,
          "sd": 2.401860792738635,
          "axes": {
            "responsiveness": 136.64565609313772,
            "loading": 204.33784806467995,
            "memory": 90.62013765476426,
            "cpu": 141.10825101951963,
            "rendering": 119.72216783794599,
            "delivery": 88.38747937629701,
            "sustained": 140.06757583734267,
            "deployment": 153.1004825895571
          },
          "metrics": {
            "interaction_p95_ms": 36.2499999829701,
            "cold_ready_ms": 45.56428572961262,
            "repeat_ready_ms": 26.964285731315613,
            "median_rss_mib": 320.30691964285717,
            "peak_rss_mib": 339.88950892857144,
            "retained_mib": 32.49330357142857,
            "cpu_ms_per_journey": 239.92931957142855,
            "frame_p95_ms": 16.750000000000007,
            "missed_pct": 0.0,
            "transfer_kib": 344.9599609375,
            "slowdown_pct": 1.4132174798537933,
            "release_kib": 344.1103515625
          }
        },
        "sveltekit": {
          "index": 143.10029416859297,
          "sd": 2.3800495373630817,
          "axes": {
            "responsiveness": 136.2037008652348,
            "loading": 210.59462670845406,
            "memory": 91.75294280457469,
            "cpu": 143.09441778245562,
            "rendering": 119.70678724811616,
            "delivery": 132.4384095066415,
            "sustained": 139.36172015132,
            "deployment": 197.85128421231192
          },
          "metrics": {
            "interaction_p95_ms": 36.69285713774817,
            "cold_ready_ms": 32.64285715137209,
            "repeat_ready_ms": 26.607142857142858,
            "median_rss_mib": 314.3169642857143,
            "peak_rss_mib": 336.09375,
            "retained_mib": 30.412946428571427,
            "cpu_ms_per_journey": 227.07662835714285,
            "frame_p95_ms": 16.764285714285712,
            "missed_pct": 0.0,
            "transfer_kib": 101.705078125,
            "slowdown_pct": 1.4010345758466047,
            "release_kib": 99.5048828125
          }
        },
        "vite-react": {
          "index": 137.52228581098404,
          "sd": 2.4697813996377596,
          "axes": {
            "responsiveness": 135.80968099316718,
            "loading": 204.5019226006415,
            "memory": 90.96311386939838,
            "cpu": 143.96913864865536,
            "rendering": 119.72216783794599,
            "delivery": 104.03817986365902,
            "sustained": 136.28971409553108,
            "deployment": 168.80434329665445
          },
          "metrics": {
            "interaction_p95_ms": 37.09285716499601,
            "cold_ready_ms": 44.31428570406778,
            "repeat_ready_ms": 27.60714284862791,
            "median_rss_mib": 315.0859375,
            "peak_rss_mib": 335.2767857142857,
            "retained_mib": 32.546875,
            "cpu_ms_per_journey": 221.64566549999998,
            "frame_p95_ms": 16.750000000000018,
            "missed_pct": 0.0,
            "transfer_kib": 223.51953125,
            "slowdown_pct": 1.652313768695132,
            "release_kib": 222.640625
          }
        }
      }
    },
    "dynamic": {
      "weight": 15,
      "title": "Dispatch",
      "size": "10 concurrent users",
      "pin": "44c98e369e871b7dfddd6e255c1207b6b92f6a861b7499dffddb96db61f6b435",
      "receipts": [
        "348fc9142a4b3decd1678fb78e8bbef11d943ab60a5f4440098864e54441071b"
      ],
      "definitions": {
        "responsiveness": {
          "interaction_p95_ms": [
            100,
            0
          ]
        },
        "loading": {
          "cold_ready_ms": [
            1000,
            0
          ],
          "repeat_ready_ms": [
            400,
            0
          ],
          "server_p95_ms": [
            500,
            0
          ]
        },
        "memory": {
          "median_rss_mib": [
            256,
            0
          ],
          "peak_rss_mib": [
            384,
            0
          ],
          "retained_mib": [
            16,
            1
          ],
          "server_peak_mib": [
            512,
            0
          ]
        },
        "cpu": {
          "cpu_ms_per_journey": [
            750,
            0
          ],
          "server_cpu_ms": [
            20,
            0
          ]
        },
        "rendering": {
          "frame_p95_ms": [
            16.666666666666668,
            0
          ],
          "missed_pct": [
            2,
            1
          ]
        },
        "delivery": {
          "transfer_kib": [
            250,
            0
          ]
        },
        "sustained": {
          "slowdown_pct": [
            5,
            1
          ]
        },
        "deployment": {
          "release_kib": [
            1500,
            0
          ]
        }
      },
      "results": {
        "astro": {
          "index": 140.02435525339226,
          "sd": 2.1834713667948864,
          "axes": {
            "responsiveness": 136.1420226492699,
            "loading": 220.40166975319906,
            "memory": 123.63220119015328,
            "cpu": 168.1271826772634,
            "rendering": 119.69909695320123,
            "delivery": 103.4430549697239,
            "sustained": 134.79501592568178,
            "deployment": 3.5615179117043425
          },
          "metrics": {
            "interaction_p95_ms": 36.7571428673608,
            "cold_ready_ms": 45.1214285663196,
            "repeat_ready_ms": 25.885714292526245,
            "median_rss_mib": 307.72265625,
            "peak_rss_mib": 322.25223214285717,
            "retained_mib": 6.794642857142857,
            "cpu_ms_per_journey": 206.76366635714288,
            "frame_p95_ms": 16.771428571428576,
            "missed_pct": 0.0,
            "transfer_kib": 227.23828125,
            "slowdown_pct": 1.6953805211710526,
            "release_kib": 21743.341796875,
            "server_p95_ms": 7.666068326216191,
            "server_cpu_ms": 1.6597419857142852,
            "server_peak_mib": 80.5234375
          }
        },
        "krate": {
          "index": 156.02205459668514,
          "sd": 2.0160830808480164,
          "axes": {
            "responsiveness": 135.5103059253582,
            "loading": 218.1345700362856,
            "memory": 126.04547175827211,
            "cpu": 178.02546556008505,
            "rendering": 119.70678724811616,
            "delivery": 180.0211517182052,
            "sustained": 136.24232436831866,
            "deployment": 139.84281949906142
          },
          "metrics": {
            "interaction_p95_ms": 37.40714286054884,
            "cold_ready_ms": 61.87857142516545,
            "repeat_ready_ms": 38.32857141324452,
            "median_rss_mib": 307.54073660714283,
            "peak_rss_mib": 320.61830357142856,
            "retained_mib": 7.111607142857143,
            "cpu_ms_per_journey": 202.89708392857142,
            "frame_p95_ms": 16.764285714285723,
            "missed_pct": 0.0,
            "transfer_kib": 27.188755580357142,
            "slowdown_pct": 1.5517958599615103,
            "release_kib": 496.9765625,
            "server_p95_ms": 4.635416628194174,
            "server_cpu_ms": 0.9768987500000001,
            "server_peak_mib": 59.54575892857143
          }
        },
        "next-js": {
          "index": 137.2703859295702,
          "sd": 2.0841839042914976,
          "axes": {
            "responsiveness": 137.18891016520826,
            "loading": 210.32590726591255,
            "memory": 116.97397173017809,
            "cpu": 153.35423239826767,
            "rendering": 119.71447754303107,
            "delivery": 121.04813960089507,
            "sustained": 141.881146975768,
            "deployment": -10.597784491892043
          },
          "metrics": {
            "interaction_p95_ms": 35.73571428230831,
            "cold_ready_ms": 46.85714284011296,
            "repeat_ready_ms": 25.907142860548838,
            "median_rss_mib": 313.34151785714283,
            "peak_rss_mib": 327.92857142857144,
            "retained_mib": 10.720982142857142,
            "cpu_ms_per_journey": 226.46655485714285,
            "frame_p95_ms": 16.757142857142874,
            "missed_pct": 0.0,
            "transfer_kib": 139.474609375,
            "slowdown_pct": 1.2318831031624977,
            "release_kib": 32197.435546875,
            "server_p95_ms": 17.05416657828859,
            "server_cpu_ms": 3.439197657142858,
            "server_peak_mib": 108.16964285714286
          }
        },
        "nuxt": {
          "index": 146.5778979830716,
          "sd": 2.5548631520272713,
          "axes": {
            "responsiveness": 136.77584151852582,
            "loading": 221.52043203577063,
            "memory": 124.54360741170653,
            "cpu": 173.49340498523082,
            "rendering": 119.72216783794599,
            "delivery": 113.95316212714037,
            "sustained": 128.17766648462376,
            "deployment": 102.07626738978472
          },
          "metrics": {
            "interaction_p95_ms": 36.09999999829701,
            "cold_ready_ms": 45.58571428912027,
            "repeat_ready_ms": 26.014285717691696,
            "median_rss_mib": 311.65625,
            "peak_rss_mib": 326.3783482142857,
            "retained_mib": 6.649553571428571,
            "cpu_ms_per_journey": 202.69309671428573,
            "frame_p95_ms": 16.75000000000001,
            "missed_pct": 0.0,
            "transfer_kib": 169.7958984375,
            "slowdown_pct": 2.500435764728213,
            "release_kib": 1416.0888671875,
            "server_p95_ms": 6.882773762169693,
            "server_cpu_ms": 1.257460871428572,
            "server_peak_mib": 72.29910714285714
          }
        },
        "react-router": {
          "index": 144.66581795774493,
          "sd": 2.144521837556476,
          "axes": {
            "responsiveness": 136.22966867323774,
            "loading": 218.298185658755,
            "memory": 120.22632068953206,
            "cpu": 165.65434884631603,
            "rendering": 119.7375484277758,
            "delivery": 129.36553490267673,
            "sustained": 136.16472748528102,
            "deployment": 65.3254972466716
          },
          "metrics": {
            "interaction_p95_ms": 36.685714278902324,
            "cold_ready_ms": 45.00000000851495,
            "repeat_ready_ms": 26.135714292526245,
            "median_rss_mib": 311.47098214285717,
            "peak_rss_mib": 324.41183035714283,
            "retained_mib": 10.551339285714286,
            "cpu_ms_per_journey": 217.5763824285714,
            "frame_p95_ms": 16.735714285714312,
            "missed_pct": 0.0,
            "transfer_kib": 110.75,
            "slowdown_pct": 1.517421988127724,
            "release_kib": 3922.9599609375,
            "server_p95_ms": 9.068666641334337,
            "server_cpu_ms": 1.809410214285714,
            "server_peak_mib": 77.80580357142857
          }
        },
        "sveltekit": {
          "index": 152.34277188383163,
          "sd": 1.9291118628531732,
          "axes": {
            "responsiveness": 135.50974147942827,
            "loading": 231.10991142242875,
            "memory": 124.83139363645951,
            "cpu": 179.37877704297617,
            "rendering": 119.74523872269073,
            "delivery": 132.87041770715052,
            "sustained": 130.55294735928624,
            "deployment": 132.51901787507134
          },
          "metrics": {
            "interaction_p95_ms": 37.42142859527043,
            "cold_ready_ms": 31.064285712582723,
            "repeat_ready_ms": 25.235714282308304,
            "median_rss_mib": 307.03292410714283,
            "peak_rss_mib": 320.4966517857143,
            "retained_mib": 7.703125,
            "cpu_ms_per_journey": 203.18090135714286,
            "frame_p95_ms": 16.728571428571453,
            "missed_pct": 0.0,
            "transfer_kib": 100.494140625,
            "slowdown_pct": 1.8922689933753283,
            "release_kib": 608.8681640625,
            "server_p95_ms": 4.688937483089311,
            "server_cpu_ms": 0.9052243571428569,
            "server_peak_mib": 64.57700892857143
          }
        },
        "vite-react": {
          "index": 147.86063529496366,
          "sd": 2.5984259852360307,
          "axes": {
            "responsiveness": 136.26326393407217,
            "loading": 232.66982842815406,
            "memory": 126.36987245024417,
            "cpu": 180.59995925737954,
            "rendering": 119.7375484277758,
            "delivery": 104.64601379187238,
            "sustained": 124.98381098141968,
            "deployment": 94.5059233535158
          },
          "metrics": {
            "interaction_p95_ms": 36.6285714336804,
            "cold_ready_ms": 38.15000000170299,
            "repeat_ready_ms": 25.857142831598008,
            "median_rss_mib": 307.3521205357143,
            "peak_rss_mib": 321.0122767857143,
            "retained_mib": 6.840401785714286,
            "cpu_ms_per_journey": 204.77141335714285,
            "frame_p95_ms": 16.735714285714312,
            "missed_pct": 0.0,
            "transfer_kib": 219.7841796875,
            "slowdown_pct": 2.5522290159164993,
            "release_kib": 1746.8134765625,
            "server_p95_ms": 3.3415861294737885,
            "server_cpu_ms": 0.8397042571428568,
            "server_peak_mib": 59.39174107142857
          }
        }
      }
    },
    "workspace": {
      "weight": 15,
      "title": "Notebook",
      "size": "5 minutes",
      "pin": "041749d92a2785aad781e18dc5fd09195cd85be1276e0e912a921e6049d631ec",
      "receipts": [
        "5dcb3a2d8de1a037c69850ca8d116a80b36fa30bff6928162308d3f257de1f93"
      ],
      "definitions": {
        "responsiveness": {
          "interaction_p95_ms": [
            100,
            0
          ]
        },
        "loading": {
          "cold_ready_ms": [
            1000,
            0
          ],
          "repeat_ready_ms": [
            400,
            0
          ]
        },
        "memory": {
          "median_rss_mib": [
            256,
            0
          ],
          "peak_rss_mib": [
            384,
            0
          ],
          "retained_mib": [
            16,
            1
          ]
        },
        "cpu": {
          "cpu_ms_per_journey": [
            750,
            0
          ]
        },
        "rendering": {
          "frame_p95_ms": [
            16.666666666666668,
            0
          ],
          "missed_pct": [
            2,
            1
          ]
        },
        "delivery": {
          "transfer_kib": [
            250,
            0
          ]
        },
        "sustained": {
          "slowdown_pct": [
            5,
            1
          ]
        },
        "deployment": {
          "release_kib": [
            1500,
            0
          ]
        }
      },
      "results": {
        "astro": {
          "index": 141.64837626873546,
          "sd": 2.7786129770846464,
          "axes": {
            "responsiveness": 136.672347569517,
            "loading": 213.0954995742618,
            "memory": 94.49938752493395,
            "cpu": 152.70715742981452,
            "rendering": 119.72985813286091,
            "delivery": 103.66086703342872,
            "sustained": 145.03547538244516,
            "deployment": 168.51960041214056
          },
          "metrics": {
            "interaction_p95_ms": 36.22142857313156,
            "cold_ready_ms": 34.35714284862791,
            "repeat_ready_ms": 23.10714284862791,
            "median_rss_mib": 304.24051339285717,
            "peak_rss_mib": 307.83705357142856,
            "retained_mib": 27.208705357142858,
            "cpu_ms_per_journey": 175.532622,
            "frame_p95_ms": 16.74285714285716,
            "missed_pct": 0.0,
            "transfer_kib": 225.8701171875,
            "slowdown_pct": 1.0913901094566136,
            "release_kib": 224.4052734375
          }
        },
        "krate": {
          "index": 152.85153229552677,
          "sd": 4.304185697024464,
          "axes": {
            "responsiveness": 135.8042838348853,
            "loading": 233.25225076286347,
            "memory": 97.24755756926736,
            "cpu": 154.7547491418412,
            "rendering": 119.72216783794599,
            "delivery": 155.4011442441722,
            "sustained": 143.71238352085322,
            "deployment": 220.3784469431351
          },
          "metrics": {
            "interaction_p95_ms": 37.07142857142857,
            "cold_ready_ms": 27.657142835003988,
            "repeat_ready_ms": 9.264285717691694,
            "median_rss_mib": 301.2974330357143,
            "peak_rss_mib": 304.6752232142857,
            "retained_mib": 26.1171875,
            "cpu_ms_per_journey": 165.14087035714286,
            "frame_p95_ms": 16.750000000000014,
            "missed_pct": 0.0,
            "transfer_kib": 53.8076171875,
            "slowdown_pct": 1.1339327718451016,
            "release_kib": 53.283203125
          }
        },
        "next-js": {
          "index": 136.5864950514817,
          "sd": 2.710867962777351,
          "axes": {
            "responsiveness": 136.84212135879287,
            "loading": 209.90949364249045,
            "memory": 94.68417928181755,
            "cpu": 148.51395250565346,
            "rendering": 119.7375484277758,
            "delivery": 78.0055182177449,
            "sustained": 148.36279887873647,
            "deployment": 132.82680825606414
          },
          "metrics": {
            "interaction_p95_ms": 36.028571418353486,
            "cold_ready_ms": 42.457142863954815,
            "repeat_ready_ms": 22.22142859016146,
            "median_rss_mib": 310.57924107142856,
            "peak_rss_mib": 314.25669642857144,
            "retained_mib": 25.655133928571427,
            "cpu_ms_per_journey": 197.05710492857142,
            "frame_p95_ms": 16.735714285714316,
            "missed_pct": 0.0,
            "transfer_kib": 460.0234375,
            "slowdown_pct": 0.8021835894132539,
            "release_kib": 603.6943359375
          }
        },
        "nuxt": {
          "index": 142.31794822745755,
          "sd": 2.166924167551716,
          "axes": {
            "responsiveness": 136.24410820139215,
            "loading": 205.81025739309376,
            "memory": 94.93595183775165,
            "cpu": 150.98888443587185,
            "rendering": 119.7375484277758,
            "delivery": 113.50888179249007,
            "sustained": 153.6686696398379,
            "deployment": 172.34705102322314
          },
          "metrics": {
            "interaction_p95_ms": 36.642857142857146,
            "cold_ready_ms": 45.65000001021794,
            "repeat_ready_ms": 25.1285714336804,
            "median_rss_mib": 308.7416294642857,
            "peak_rss_mib": 312.7388392857143,
            "retained_mib": 25.379464285714285,
            "cpu_ms_per_journey": 183.11801785714286,
            "frame_p95_ms": 16.73571428571431,
            "missed_pct": 0.0,
            "transfer_kib": 171.900390625,
            "slowdown_pct": 0.5403323073445899,
            "release_kib": 201.8115234375
          }
        },
        "react-router": {
          "index": 138.27900066270115,
          "sd": 3.070886104649325,
          "axes": {
            "responsiveness": 135.7243020892941,
            "loading": 208.82577814637378,
            "memory": 97.42640246066718,
            "cpu": 149.38445396245075,
            "rendering": 119.71447754303108,
            "delivery": 88.92599803862383,
            "sustained": 142.42580458430194,
            "deployment": 153.6403408564578
          },
          "metrics": {
            "interaction_p95_ms": 37.17142859527043,
            "cold_ready_ms": 42.04999998637608,
            "repeat_ready_ms": 23.557142862251826,
            "median_rss_mib": 308.19419642857144,
            "peak_rss_mib": 311.48214285714283,
            "retained_mib": 24.441964285714285,
            "cpu_ms_per_journey": 192.16331549999998,
            "frame_p95_ms": 16.75714285714286,
            "missed_pct": 0.0,
            "transfer_kib": 339.84765625,
            "slowdown_pct": 1.1131779290072648,
            "release_kib": 338.998046875
          }
        },
        "sveltekit": {
          "index": 147.7426907287059,
          "sd": 2.047340660911572,
          "axes": {
            "responsiveness": 136.24095260777497,
            "loading": 215.29033346256122,
            "memory": 97.30352869739683,
            "cpu": 150.38098318255382,
            "rendering": 119.73754842777582,
            "delivery": 134.27810896087232,
            "sustained": 156.60070590367044,
            "deployment": 199.73274153084532
          },
          "metrics": {
            "interaction_p95_ms": 36.70000000510897,
            "cold_ready_ms": 30.164285719394684,
            "repeat_ready_ms": 22.792857127530233,
            "median_rss_mib": 304.42410714285717,
            "peak_rss_mib": 307.7924107142857,
            "retained_mib": 25.392857142857142,
            "cpu_ms_per_journey": 185.97102842857143,
            "frame_p95_ms": 16.7357142857143,
            "missed_pct": 0.0,
            "transfer_kib": 96.6474609375,
            "slowdown_pct": 0.3488876587736286,
            "release_kib": 94.447265625
          }
        },
        "vite-react": {
          "index": 143.7659884883717,
          "sd": 2.9664065827024326,
          "axes": {
            "responsiveness": 136.3965291788268,
            "loading": 219.0876592344434,
            "memory": 94.26983972932887,
            "cpu": 153.84472723443386,
            "rendering": 119.72985813286088,
            "delivery": 104.87075240312808,
            "sustained": 154.64275623328106,
            "deployment": 169.64024091896854
          },
          "metrics": {
            "interaction_p95_ms": 36.47857142346246,
            "cold_ready_ms": 31.271428568022593,
            "repeat_ready_ms": 18.92857142005648,
            "median_rss_mib": 303.5786830357143,
            "peak_rss_mib": 307.37611607142856,
            "retained_mib": 27.848214285714285,
            "cpu_ms_per_journey": 169.80891085714285,
            "frame_p95_ms": 16.742857142857165,
            "missed_pct": 0.0,
            "transfer_kib": 218.4189453125,
            "slowdown_pct": 0.47480507811277217,
            "release_kib": 217.5400390625
          }
        }
      }
    }
  },
  "overview": {
    "astro": {
      "index": 140.13739384349648,
      "axes": {
        "responsiveness": 136.05504287172008,
        "loading": 209.61727379221404,
        "memory": 103.32157799787049,
        "cpu": 150.6263457605315,
        "rendering": 119.72793555913216,
        "delivery": 103.19707967873343,
        "sustained": 139.8249207076237,
        "deployment": 142.33224084022277
      }
    },
    "krate": {
      "index": 151.87217603577835,
      "axes": {
        "responsiveness": 135.85300319132304,
        "loading": 226.7619259150251,
        "memory": 103.97292035535531,
        "cpu": 155.05919656619022,
        "rendering": 119.71024788082786,
        "delivery": 156.71499515828205,
        "sustained": 140.70596163119174,
        "deployment": 202.3869700999593
      }
    },
    "next-js": {
      "index": 134.82705162874922,
      "axes": {
        "responsiveness": 136.56167302371765,
        "loading": 206.6189208634422,
        "memory": 101.57618241555413,
        "cpu": 144.93153557998122,
        "rendering": 119.72332138218322,
        "delivery": 84.24818639330611,
        "sustained": 136.10952406548859,
        "deployment": 110.75236022122512
      }
    },
    "nuxt": {
      "index": 142.14106884893474,
      "axes": {
        "responsiveness": 136.23653861580493,
        "loading": 207.45812060694945,
        "memory": 104.87393491816984,
        "cpu": 150.89458409107993,
        "rendering": 119.73024264760664,
        "delivery": 113.0090765865445,
        "sustained": 141.2528666041543,
        "deployment": 160.2109319902664
      }
    },
    "react-router": {
      "index": 138.46279843591736,
      "axes": {
        "responsiveness": 136.2105009663543,
        "loading": 207.51807567962194,
        "memory": 103.11958176736215,
        "cpu": 147.91491413293988,
        "rendering": 119.7256284706577,
        "delivery": 94.70262230672172,
        "sustained": 140.24285724429015,
        "deployment": 139.41403406981902
      }
    },
    "sveltekit": {
      "index": 146.5209945241258,
      "axes": {
        "responsiveness": 136.20626988884104,
        "loading": 215.12740879702918,
        "memory": 105.17578717465261,
        "cpu": 152.00033228678538,
        "rendering": 119.72639750014919,
        "delivery": 133.05982185456622,
        "sustained": 138.31747940420018,
        "deployment": 186.4768286339192
      }
    },
    "vite-react": {
      "index": 142.11513756529158,
      "axes": {
        "responsiveness": 136.337692099156,
        "loading": 212.97068102325792,
        "memory": 104.51822027948236,
        "cpu": 153.29565492988368,
        "rendering": 119.73101167709814,
        "delivery": 104.39006148453682,
        "sustained": 139.73674970787718,
        "deployment": 156.88266847231148
      }
    }
  },
  "tools": [
    "astro",
    "krate",
    "next-js",
    "nuxt",
    "react-router",
    "sveltekit",
    "vite-react"
  ]
};
