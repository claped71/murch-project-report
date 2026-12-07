'use strict';
/* Murch Solar Project — Owner Project Report. Physical progress dataset.
   Generated December 7, 2026 by tools/sync.js from the construction dashboard. Do not hand-edit derived blocks. */
window.MURCH_REPORT = {
  "meta": {
    "project": "Murch Solar Project",
    "location": "Lawrence, Van Buren County, Michigan",
    "capacityNote": "Utility-scale photovoltaic generating facility",
    "phase": "Construction — Electrical installation and mechanical close-out",
    "asOf": "December 7, 2026",
    "reportNo": "Construction Progress Report",
    "preparedBy": "GreenSol",
    "client": "Heelstone Renewable Energy"
  },
  "headline": {
    "overall": 99.7,
    "weights": {
      "piles": 0.28,
      "trackers": 0.22,
      "modules": 0.26,
      "electrical": 0.14,
      "civil": 0.1
    },
    "overallNote": "Weighted physical completion. Weighting: piles 28%, trackers 22%, modules 26%, electrical 14%, civil 10%. The electrical component covers all four electrical fronts — LV and DC cable, MV collection, inverter stations and the substation — combined into one total. Civil excludes the substation so it is not counted twice.",
    "statement": "Issued 7 December. Overall progress 99.7 per cent.\n\nMechanical completion has been achieved for the substation and for all four collection circuits. Placed-in-service has been accepted by the Owner, with the acceptance certificate dated 3 December. All inverters were energized by 24 November and are communicating with the plant control system.\n\nAt the commissioning portal cut of 23 November, polarity and continuity stand at 406 of 419 combiner boxes, current-voltage curve sampling at 316 of 479 string samples, grounding resistance at 20 of 23 inverters, and fibre-optic and cable insulation testing at 4 of 4 circuits. These are measures of documentary coverage, not of acceptance.\n\nEight project personnel are on site daily from 8:00 AM to 4:00 PM on close-out activities, supported by the equipment listed under Site resources. Stormwater inspections by an independent environmental consultant continue weekly; the latest was carried out on 1 December and its follow-up actions are in progress.\n\nThe punch-list register, updated 18 November, carries 145 items: EPC responses record 62 as completed and 22 submitted for closure or under review.\n\nRecorded man-hours stand at 250,323 at 31 October, with zero recordable cases; the recordable and DART rates are both 0.00.",
    "note": null
  },
  "gates": [
    {
      "key": "piles",
      "name": "Foundation piles",
      "installed": 31352,
      "total": 31352,
      "unit": "piles",
      "forecast": "Complete — confirmed Sep 28, 2026",
      "status": "Complete"
    },
    {
      "key": "trackers",
      "name": "Tracker rows (incl. purlins)",
      "installed": 2486,
      "total": 2486,
      "unit": "rows",
      "earned": 2486,
      "earnedPct": 100,
      "earnedLabel": "100% earned incl. rows in progress (2,486 row-equivalents)",
      "forecast": "Complete — confirmed Sep 28, 2026",
      "status": "Complete"
    },
    {
      "key": "modules",
      "name": "PV modules installed",
      "installed": 171470,
      "total": 171470,
      "unit": "modules",
      "forecast": "Sep 6, 2026",
      "status": "Complete"
    },
    {
      "key": "electrical",
      "name": "Electrical — total",
      "pctOnly": true,
      "gatePct": 98,
      "earnedPct": 91.69,
      "unit": "%",
      "earnedLabel": "91.69% earned incl. work in progress",
      "mix": "LV / DC installation 45% · MV collection 22% · Inverter stations 18% · Substation (SET) 15%",
      "forecast": "Oct 16, 2026",
      "status": "Date passed"
    }
  ],
  "earnedProgress": {
    "asOf": "December 7, 2026",
    "scopes": [
      {
        "scope": "Tracker rows",
        "unit": "rows",
        "gate": "2,486 / 2,486",
        "gatePct": 100,
        "inProgress": "All rows complete — no rows in progress",
        "earnedPct": 100,
        "detail": "All 2,486 rows are complete with torque tubes and purlins; earned progress equals the completion gate."
      },
      {
        "scope": "Electrical — all fronts",
        "unit": "%",
        "gate": "98% of scope",
        "gatePct": 98,
        "inProgress": "MV 100% · 23 of 23 inverter stations set · 418 of 419 boxes · 257,764 lf of cable",
        "earnedPct": 91.7,
        "detail": "LV and DC cable, MV collection, inverter stations and the substation combined. All 23 stations are set and welded, medium-voltage cable is fully installed and tested and DC boring is complete; inverter-side medium-voltage terminations are complete on the first three circuits and stand at 12 of 30 on the last, all 23 SCADA boxes and junction-box bases are in place, 17 boxes are installed and 13 of 46 units are fully closed."
      }
    ],
    "ladder": "Tracker steps: saddles 15 · tube 30 · purlins 25 · damper 20 · torque 10.",
    "note": "Completed units govern the dates and certification. Earned progress credits verified partial work on fixed weights adopted 30 July 2026, from confirmed physical states, and does not advance any completion date."
  },
  "milestones": [
    {
      "name": "Mechanical Completion",
      "contract": "Sep 25, 2026",
      "forecast": "ACHIEVED — all four circuits granted (12A + 12B confirmed Dec 7) · SET Oct 20",
      "status": "Complete",
      "note": "Mechanical completion has been achieved for the substation, on 20 October, and for all four collection circuits."
    },
    {
      "name": "Provisional Interconnection",
      "contract": "Oct 16, 2026",
      "forecast": "ACHIEVED — Owner accepted PIS, certificate dated Dec 3, 2026",
      "status": "Complete",
      "note": "Placed-in-service accepted by the Owner; the acceptance certificate is dated 3 December 2026. All inverters were energized by 24 November.",
      "circuits": "All four circuits"
    },
    {
      "name": "Commercial Operation Date",
      "contract": "Nov 9, 2026",
      "forecast": "Dec 5, 2026 (last circuit)",
      "status": "At risk",
      "note": "Follows the capacity and availability tests and the as-built documentation. The last schedule update carries the last circuit on 5 December.",
      "circuits": "11A Dec 2 · 11B Dec 3 · 12A Dec 4 · 12B Dec 5"
    },
    {
      "name": "Substantial Completion",
      "contract": "Nov 30, 2026",
      "forecast": "Dec 9, 2026 (last circuit) — 9 d past contract",
      "status": "At risk",
      "note": "The last schedule update carries substantial completion of the last circuit on 9 December.",
      "circuits": "11A Dec 7 · 11B Dec 8 · 12A Dec 8 · 12B Dec 9"
    }
  ],
  "series": {
    "piles": [
      {
        "d": "Jun 18",
        "v": 20,
        "c": 16305
      },
      {
        "d": "Jun 19",
        "v": 79,
        "c": 16384
      },
      {
        "d": "Jun 22",
        "v": 251,
        "c": 16635
      },
      {
        "d": "Jun 23",
        "v": 101,
        "c": 16736
      },
      {
        "d": "Jun 25",
        "v": 370,
        "c": 17106
      },
      {
        "d": "Jun 26",
        "v": 340,
        "c": 17446
      },
      {
        "d": "Jun 29",
        "v": 261,
        "c": 17707
      },
      {
        "d": "Jun 30",
        "v": 234,
        "c": 17941
      },
      {
        "d": "Jul 1",
        "v": 252,
        "c": 18193
      },
      {
        "d": "Jul 2",
        "v": 274,
        "c": 18467
      },
      {
        "d": "Jul 3",
        "v": 134,
        "c": 18601
      },
      {
        "d": "Jul 6",
        "v": 307,
        "c": 18908
      },
      {
        "d": "Jul 7",
        "v": 399,
        "c": 19307
      },
      {
        "d": "Jul 8",
        "v": 646,
        "c": 19953
      },
      {
        "d": "Jul 9",
        "v": 669,
        "c": 20622
      },
      {
        "d": "Jul 10",
        "v": 680,
        "c": 21302
      },
      {
        "d": "Jul 11",
        "v": 680,
        "c": 21982
      },
      {
        "d": "Jul 13",
        "v": 608,
        "c": 22590
      },
      {
        "d": "Jul 14",
        "v": 695,
        "c": 23285
      },
      {
        "d": "Jul 15",
        "v": 481,
        "c": 23766
      },
      {
        "d": "Jul 16",
        "v": 504,
        "c": 24270
      },
      {
        "d": "Jul 17",
        "v": 472,
        "c": 24742
      },
      {
        "d": "Jul 18",
        "v": 608,
        "c": 25350
      },
      {
        "d": "Jul 20",
        "v": 622,
        "c": 25972
      },
      {
        "d": "Jul 21",
        "v": 253,
        "c": 26225
      },
      {
        "d": "Jul 22",
        "v": 202,
        "c": 26427
      },
      {
        "d": "Jul 23",
        "v": 284,
        "c": 26711
      },
      {
        "d": "Jul 24",
        "v": 364,
        "c": 27075
      },
      {
        "d": "Jul 25",
        "v": 236,
        "c": 27311
      },
      {
        "d": "Jul 27",
        "v": 0,
        "c": 27311
      },
      {
        "d": "Jul 28",
        "v": 439,
        "c": 27750
      },
      {
        "d": "Jul 29",
        "v": 539,
        "c": 28289
      },
      {
        "d": "Jul 30",
        "v": 627,
        "c": 28916
      },
      {
        "d": "Jul 31",
        "v": 337,
        "c": 29253
      },
      {
        "d": "Aug 1",
        "v": 0,
        "c": 29253
      },
      {
        "d": "Aug 3",
        "v": 205,
        "c": 29458
      },
      {
        "d": "Aug 4",
        "v": 110,
        "c": 29568
      },
      {
        "d": "Aug 5",
        "v": 100,
        "c": 29668
      },
      {
        "d": "Aug 6",
        "v": 149,
        "c": 29817
      },
      {
        "d": "Aug 7",
        "v": 63,
        "c": 29880
      },
      {
        "d": "Aug 8",
        "v": 215,
        "c": 30095
      },
      {
        "d": "Aug 10",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 11",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 12",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 13",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 14",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 15",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 17",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 18",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 19",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 20",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 21",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 22",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 24",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 25",
        "v": 0,
        "c": 30095
      },
      {
        "d": "Aug 26",
        "v": 211,
        "c": 30306
      },
      {
        "d": "Aug 27",
        "v": 98,
        "c": 30404
      },
      {
        "d": "Aug 28",
        "v": 233,
        "c": 30637
      },
      {
        "d": "Aug 29",
        "v": 0,
        "c": 30637
      },
      {
        "d": "Aug 31",
        "v": 31,
        "c": 30668
      },
      {
        "d": "Sep 1",
        "v": 0,
        "c": 30668
      },
      {
        "d": "Sep 2",
        "v": 70,
        "c": 30738
      },
      {
        "d": "Sep 3",
        "v": 0,
        "c": 30738
      },
      {
        "d": "Sep 4",
        "v": 0,
        "c": 30738
      },
      {
        "d": "Sep 5",
        "v": 0,
        "c": 30738
      },
      {
        "d": "Sep 7",
        "v": 0,
        "c": 30738
      },
      {
        "d": "Sep 8",
        "v": 10,
        "c": 30748
      },
      {
        "d": "Sep 9",
        "v": 0,
        "c": 30748
      },
      {
        "d": "Sep 10",
        "v": 0,
        "c": 30748
      },
      {
        "d": "Sep 11",
        "v": 0,
        "c": 30748
      },
      {
        "d": "Sep 12",
        "v": 0,
        "c": 30748
      },
      {
        "d": "Sep 14",
        "v": 180,
        "c": 30928
      },
      {
        "d": "Sep 15",
        "v": 205,
        "c": 31133
      },
      {
        "d": "Sep 16",
        "v": 205,
        "c": 31338
      },
      {
        "d": "Sep 17",
        "v": 14,
        "c": 31352
      },
      {
        "d": "Sep 18",
        "v": 0,
        "c": 31352
      },
      {
        "d": "Sep 19",
        "v": 0,
        "c": 31352
      },
      {
        "d": "Sep 22",
        "v": 0,
        "c": 31352
      },
      {
        "d": "Sep 23",
        "v": 0,
        "c": 31352
      },
      {
        "d": "Sep 24",
        "v": 0,
        "c": 31352
      },
      {
        "d": "Sep 25",
        "v": 0,
        "c": 31352
      }
    ],
    "trackers": [
      {
        "d": "Jun 17",
        "v": 15,
        "c": 299
      },
      {
        "d": "Jun 18",
        "v": 35,
        "c": 334
      },
      {
        "d": "Jun 19",
        "v": 26,
        "c": 360
      },
      {
        "d": "Jun 20",
        "v": 31,
        "c": 391
      },
      {
        "d": "Jun 21",
        "v": 0,
        "c": 391
      },
      {
        "d": "Jun 22",
        "v": 48,
        "c": 439
      },
      {
        "d": "Jun 23",
        "v": 31,
        "c": 470
      },
      {
        "d": "Jun 24",
        "v": 0,
        "c": 470
      },
      {
        "d": "Jun 25",
        "v": 57,
        "c": 527
      },
      {
        "d": "Jun 26",
        "v": 26,
        "c": 553
      },
      {
        "d": "Jun 29",
        "v": 29,
        "c": 582
      },
      {
        "d": "Jun 30",
        "v": 30,
        "c": 612
      },
      {
        "d": "Jul 1",
        "v": 51,
        "c": 663
      },
      {
        "d": "Jul 7",
        "v": 29,
        "c": 692
      },
      {
        "d": "Jul 8",
        "v": 0,
        "c": 692
      },
      {
        "d": "Jul 9",
        "v": 0,
        "c": 692
      },
      {
        "d": "Jul 10",
        "v": 0,
        "c": 692
      },
      {
        "d": "Jul 13",
        "v": 29,
        "c": 721
      },
      {
        "d": "Jul 14",
        "v": 49,
        "c": 770
      },
      {
        "d": "Jul 15",
        "v": 35,
        "c": 805
      },
      {
        "d": "Jul 16",
        "v": 35,
        "c": 840
      },
      {
        "d": "Jul 17",
        "v": 25,
        "c": 865
      },
      {
        "d": "Jul 18",
        "v": 0,
        "c": 865
      },
      {
        "d": "Jul 20",
        "v": 21,
        "c": 886
      },
      {
        "d": "Jul 21",
        "v": 25,
        "c": 911
      },
      {
        "d": "Jul 22",
        "v": 39,
        "c": 950
      },
      {
        "d": "Jul 23",
        "v": 28,
        "c": 978
      },
      {
        "d": "Jul 24",
        "v": 30,
        "c": 1008
      },
      {
        "d": "Jul 27",
        "v": 0,
        "c": 1008
      },
      {
        "d": "Jul 28",
        "v": 30,
        "c": 1038
      },
      {
        "d": "Jul 29",
        "v": 35,
        "c": 1073
      },
      {
        "d": "Jul 30",
        "v": 30,
        "c": 1103
      },
      {
        "d": "Jul 31",
        "v": 40,
        "c": 1143
      },
      {
        "d": "Aug 1",
        "v": 40,
        "c": 1183
      },
      {
        "d": "Aug 3",
        "v": 86,
        "c": 1269
      },
      {
        "d": "Aug 4",
        "v": 60,
        "c": 1329
      },
      {
        "d": "Aug 5",
        "v": 33,
        "c": 1362
      },
      {
        "d": "Aug 6",
        "v": 29,
        "c": 1391
      },
      {
        "d": "Aug 7",
        "v": 42,
        "c": 1433
      },
      {
        "d": "Aug 8",
        "v": 0,
        "c": 1433
      },
      {
        "d": "Aug 10",
        "v": 78,
        "c": 1511
      },
      {
        "d": "Aug 11",
        "v": 60,
        "c": 1571
      },
      {
        "d": "Aug 12",
        "v": 89,
        "c": 1660
      },
      {
        "d": "Aug 13",
        "v": 97,
        "c": 1757
      },
      {
        "d": "Aug 14",
        "v": 65,
        "c": 1822
      },
      {
        "d": "Aug 15",
        "v": 0,
        "c": 1822
      },
      {
        "d": "Aug 17",
        "v": 54,
        "c": 1876
      },
      {
        "d": "Aug 18",
        "v": 62,
        "c": 1938
      },
      {
        "d": "Aug 19",
        "v": 55,
        "c": 1993
      },
      {
        "d": "Aug 20",
        "v": 60,
        "c": 2053
      },
      {
        "d": "Aug 21",
        "v": 46,
        "c": 2099
      },
      {
        "d": "Aug 22",
        "v": 0,
        "c": 2099
      },
      {
        "d": "Aug 24",
        "v": 60,
        "c": 2159
      },
      {
        "d": "Aug 25",
        "v": 67,
        "c": 2226
      },
      {
        "d": "Aug 26",
        "v": 0,
        "c": 2226
      },
      {
        "d": "Aug 27",
        "v": 0,
        "c": 2226
      },
      {
        "d": "Aug 28",
        "v": 65,
        "c": 2291
      },
      {
        "d": "Aug 29",
        "v": 0,
        "c": 2291
      },
      {
        "d": "Aug 31",
        "v": 65,
        "c": 2356
      },
      {
        "d": "Sep 1",
        "v": 22,
        "c": 2378
      },
      {
        "d": "Sep 2",
        "v": 22,
        "c": 2400
      },
      {
        "d": "Sep 3",
        "v": 30,
        "c": 2430
      },
      {
        "d": "Sep 4",
        "v": 15,
        "c": 2445
      },
      {
        "d": "Sep 5",
        "v": 0,
        "c": 2445
      },
      {
        "d": "Sep 7",
        "v": 0,
        "c": 2445
      },
      {
        "d": "Sep 8",
        "v": 0,
        "c": 2445
      },
      {
        "d": "Sep 9",
        "v": 41,
        "c": 2486
      },
      {
        "d": "Sep 10",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 11",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 12",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 14",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 15",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 16",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 17",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 18",
        "v": 0,
        "c": 2486
      },
      {
        "d": "Sep 19",
        "v": 0,
        "c": 2486
      }
    ],
    "modules": [
      {
        "d": "Jul 3",
        "v": 234,
        "c": 2761
      },
      {
        "d": "Jul 6",
        "v": 780,
        "c": 3541
      },
      {
        "d": "Jul 7",
        "v": 156,
        "c": 3697
      },
      {
        "d": "Jul 8",
        "v": 936,
        "c": 4633
      },
      {
        "d": "Jul 9",
        "v": 1308,
        "c": 5941
      },
      {
        "d": "Jul 10",
        "v": 1802,
        "c": 7743
      },
      {
        "d": "Jul 11",
        "v": 517,
        "c": 8260
      },
      {
        "d": "Jul 13",
        "v": 2922,
        "c": 11182
      },
      {
        "d": "Jul 14",
        "v": 2335,
        "c": 13517
      },
      {
        "d": "Jul 15",
        "v": 780,
        "c": 14297
      },
      {
        "d": "Jul 16",
        "v": 858,
        "c": 15155
      },
      {
        "d": "Jul 17",
        "v": 2226,
        "c": 17381
      },
      {
        "d": "Jul 18",
        "v": 0,
        "c": 17381
      },
      {
        "d": "Jul 20",
        "v": 3601,
        "c": 20982
      },
      {
        "d": "Jul 21",
        "v": 3082,
        "c": 24064
      },
      {
        "d": "Jul 22",
        "v": 2887,
        "c": 26951
      },
      {
        "d": "Jul 23",
        "v": 3456,
        "c": 30407
      },
      {
        "d": "Jul 24",
        "v": 3134,
        "c": 33541
      },
      {
        "d": "Jul 27",
        "v": 0,
        "c": 33541
      },
      {
        "d": "Jul 28",
        "v": 3100,
        "c": 36641
      },
      {
        "d": "Jul 29",
        "v": 3109,
        "c": 39750
      },
      {
        "d": "Jul 30",
        "v": 3158,
        "c": 42908
      },
      {
        "d": "Jul 31",
        "v": 4136,
        "c": 47044
      },
      {
        "d": "Aug 1",
        "v": 1780,
        "c": 48824
      },
      {
        "d": "Aug 3",
        "v": 4279,
        "c": 53103
      },
      {
        "d": "Aug 4",
        "v": 3168,
        "c": 56271
      },
      {
        "d": "Aug 5",
        "v": 4134,
        "c": 60405
      },
      {
        "d": "Aug 6",
        "v": 3848,
        "c": 64253
      },
      {
        "d": "Aug 7",
        "v": 4030,
        "c": 68283
      },
      {
        "d": "Aug 8",
        "v": 1327,
        "c": 69610
      },
      {
        "d": "Aug 10",
        "v": 2254,
        "c": 71864
      },
      {
        "d": "Aug 11",
        "v": 2298,
        "c": 74162
      },
      {
        "d": "Aug 12",
        "v": 3878,
        "c": 78040
      },
      {
        "d": "Aug 13",
        "v": 3508,
        "c": 81548
      },
      {
        "d": "Aug 14",
        "v": 3188,
        "c": 84736
      },
      {
        "d": "Aug 15",
        "v": 632,
        "c": 85368
      },
      {
        "d": "Aug 17",
        "v": 5590,
        "c": 90958
      },
      {
        "d": "Aug 18",
        "v": 4904,
        "c": 95862
      },
      {
        "d": "Aug 19",
        "v": 5577,
        "c": 101439
      },
      {
        "d": "Aug 20",
        "v": 4210,
        "c": 105649
      },
      {
        "d": "Aug 21",
        "v": 5694,
        "c": 111343
      },
      {
        "d": "Aug 22",
        "v": 768,
        "c": 112111
      },
      {
        "d": "Aug 24",
        "v": 4095,
        "c": 116206
      },
      {
        "d": "Aug 25",
        "v": 5593,
        "c": 121799
      },
      {
        "d": "Aug 26",
        "v": 3406,
        "c": 125205
      },
      {
        "d": "Aug 27",
        "v": 4654,
        "c": 129859
      },
      {
        "d": "Aug 28",
        "v": 2847,
        "c": 132706
      },
      {
        "d": "Aug 29",
        "v": 0,
        "c": 132706
      },
      {
        "d": "Aug 31",
        "v": 5566,
        "c": 138272
      },
      {
        "d": "Sep 1",
        "v": 3398,
        "c": 141670
      },
      {
        "d": "Sep 2",
        "v": 4056,
        "c": 145726
      },
      {
        "d": "Sep 3",
        "v": 1560,
        "c": 147286
      },
      {
        "d": "Sep 4",
        "v": 768,
        "c": 148054
      },
      {
        "d": "Sep 5",
        "v": 2578,
        "c": 150632
      },
      {
        "d": "Sep 7",
        "v": 4204,
        "c": 154836
      },
      {
        "d": "Sep 8",
        "v": 3666,
        "c": 158502
      },
      {
        "d": "Sep 9",
        "v": 1,
        "c": 158503
      },
      {
        "d": "Sep 10",
        "v": 1170,
        "c": 159673
      },
      {
        "d": "Sep 11",
        "v": 2426,
        "c": 162099
      },
      {
        "d": "Sep 12",
        "v": 0,
        "c": 162099
      },
      {
        "d": "Sep 14",
        "v": 1539,
        "c": 163638
      },
      {
        "d": "Sep 15",
        "v": 537,
        "c": 164175
      },
      {
        "d": "Sep 16",
        "v": 1872,
        "c": 166047
      },
      {
        "d": "Sep 17",
        "v": 1196,
        "c": 167243
      },
      {
        "d": "Sep 18",
        "v": 580,
        "c": 167823
      },
      {
        "d": "Sep 19",
        "v": 0,
        "c": 167823
      },
      {
        "d": "Sep 23",
        "v": 749,
        "c": 168572
      },
      {
        "d": "Sep 24",
        "v": 640,
        "c": 169212
      },
      {
        "d": "Sep 25",
        "v": 858,
        "c": 170070
      },
      {
        "d": "Sep 28",
        "v": 1222,
        "c": 171292
      },
      {
        "d": "Sep 29",
        "v": 178,
        "c": 171470
      },
      {
        "d": "Sep 30",
        "v": 0,
        "c": 171470
      },
      {
        "d": "Oct 1",
        "v": 0,
        "c": 171470
      }
    ]
  },
  "seriesMeta": {
    "piles": {
      "label": "Foundation piles",
      "total": 31352,
      "color": "#0f7a52",
      "planStart": "Jun 18",
      "planEnd": "Aug 7",
      "planStartVal": 16305,
      "unit": "piles"
    },
    "trackers": {
      "label": "Tracker rows",
      "total": 2486,
      "color": "#2769a8",
      "planStart": "Jun 17",
      "planEnd": "Aug 30",
      "planStartVal": 299,
      "unit": "rows"
    },
    "modules": {
      "label": "PV modules",
      "total": 171470,
      "color": "#b96f18",
      "planStart": "Jul 3",
      "planEnd": "Sep 6",
      "planStartVal": 2761,
      "unit": "modules"
    }
  },
  "civil": [
    {
      "activity": "Bulk earthworks — cut and fill",
      "done": 100,
      "status": "Complete",
      "note": "Complete on 17 July 2026 across the whole project. Confirmed again on the 5 August civil control sheet at 100%, with the full quantity executed."
    },
    {
      "activity": "Perimeter fence",
      "done": 100,
      "status": "Complete",
      "note": "Construction complete across all areas."
    },
    {
      "activity": "Sediment basins / environmental controls",
      "done": 100,
      "status": "Complete",
      "note": "Construction complete. The sediment basins and environmental controls were built and closed out across all areas."
    },
    {
      "activity": "Internal access roads",
      "done": 100,
      "status": "Complete",
      "note": "Complete on 4 August 2026, four days after the end-July target. The road network now supports material distribution to every area, including the pile workfront opened on 5 August."
    },
    {
      "activity": "Inverter station foundations",
      "done": 100,
      "status": "Complete",
      "note": "Complete on 24 July 2026. All 23 station foundations are finished and all 23 stations are set, anchored and welded on them. Welding procedure approved 21 July."
    },
    {
      "activity": "Substation — pad",
      "done": 100,
      "status": "Complete",
      "note": "Complete (5 January to 20 May 2026)."
    },
    {
      "activity": "Substation — main equipment foundations",
      "done": 100,
      "status": "Complete",
      "note": "Complete on 10 July 2026."
    },
    {
      "activity": "Substation — small equipment foundations",
      "done": 100,
      "status": "Complete",
      "note": "Complete on 6 August 2026, the last substation foundation line to close."
    },
    {
      "activity": "Substation — O&M building",
      "done": 100,
      "status": "Complete",
      "note": "Complete (10 to 11 July 2026)."
    },
    {
      "activity": "Substation (overall)",
      "done": 100,
      "status": "Complete",
      "note": "The substation civil scope is complete. The pad, the main and small equipment foundations and the O&M building all closed earlier in the year, and the final rock layers in the yard closed on 13 October, which is what allowed the grounding test to proceed."
    }
  ],
  "safety": {
    "headline": "Recorded man-hours stand at 250,323 to 31 October with zero recordable and zero lost-time cases; the recordable and DART rates are both 0.00 for 2026 to date.",
    "tiles": [
      {
        "label": "Recordable accidents",
        "value": "0",
        "note": "No fatality, lost-time injury, restricted-work or OSHA-recordable case on the project to date. TRIR, DART and LTIFR all stand at 0.00 across 231,471 hours (1 January – 5 October)."
      },
      {
        "label": "Lost-time injuries — 2026",
        "value": "0",
        "note": "Zero lost-time, recordable and days-away cases in every month from January to October on the site safety record."
      },
      {
        "label": "Lost days",
        "value": "0",
        "note": "Frequency, incidence and severity rates remain zero for 2026."
      },
      {
        "label": "First-aid cases — September",
        "value": "4",
        "note": "Four first-aid cases and one near miss in September, none beyond first aid. The 8 September substation event is recorded as first aid."
      },
      {
        "label": "Man-hours to date",
        "value": "231,471",
        "note": "Site safety record, 1 January – 5 October. September: 46,292 hours with an average of 162 employees."
      },
      {
        "label": "Safety events — July",
        "value": "39",
        "note": "24 unsafe conditions and 14 unsafe acts or behaviours identified and corrected, with 1 near miss. Proactive identification is the intent of the leading programme; the monthly trend is published in the report."
      },
      {
        "label": "Toolbox talks — July",
        "value": "32",
        "note": "32 sessions in July, 64 year to date at the July close; all-hands toolbox talk with every crew on site on 6 October."
      },
      {
        "label": "Personnel trained",
        "value": "426",
        "note": "Year-to-date site inductions and training; 148 trained in July."
      }
    ],
    "note": "The injury record remains clean at the date of this report: zero recordable, zero lost-time and zero restricted-work cases across 186,352 hours, with all three incidence rates at 0.00 - subject to the classification of the 8 September event once the medical outcome is known. The 8 September response - immediate first aid by co-workers, emergency services on site, hospital transfer, area stopped, notification within the day and investigation opened - followed the site emergency procedure as written. The programme behind that response is documented in the EHS management pack issued on 8 September: workers and man-hours by company and month, orientations given, the full incident register, unsafe acts and conditions by type with the corrective action for each, weekly safety walks with subcontractor supervisors, bi-weekly subcontractor safety meetings and monthly general safety meetings with recorded minutes. Heat-stress controls on the substation front are reinforced pending the findings. The 7 August investigation is closed with its corrective actions retained in the daily briefings. Environmental events on the wetland drilling crossing during August were contained, cleaned and notified, and the conduit completed on 30 August closes the exposure on that section."
  },
  "quality": {
    "headline": "Owner acceptance stands at 886 of 2,486 completed tracker rows (35.6%) and 15,434 installed modules, and converting EPC releases into Owner acceptance remains the controlling quality action: 2,068 tracker rows and 53,060 modules carry EPC approval. Transmittal Q-0024 of 2 October delivered eleven quality documents to the Owner — material certificates for the substation anchor bolts, the auxiliary-transformer factory test records, road compaction reports, the fence check-list for the substation and Area G, the 100% check-lists for piles and trackers, and the harness, feeder, trunk, disconnect-box and inverter installation check-lists for the completed stations — and the quality master list was updated. Mechanical completion has been achieved for circuits 11A and 11B, and the application for circuit 12A was submitted on 3 November. The mechanical-completion documentation register is shared with the Owner, updated daily and reviewed jointly every two days; field test records will be loaded as testing completes. Owner comments on the electrical safety procedures submitted on 23 September are awaited.",
    "tiles": [
      {
        "label": "Piles executed",
        "value": "31,352",
        "note": "Current executed basis, 100% of project scope."
      },
      {
        "label": "Piles approved",
        "value": "27,291",
        "note": "88.0% of the piles executed at the 15 September approval cut."
      },
      {
        "label": "Awaiting approval",
        "value": "3,721",
        "note": "Executed at the 15 September cut and not yet approved; open inspection fronts follow the active production areas."
      },
      {
        "label": "Owner approved — piles",
        "value": "6,836",
        "note": "The Owner approval record advanced this week for the first time since the early-July snapshot, on both piles and tracker rows."
      },
      {
        "label": "Tracker rows released",
        "value": "886 / 2,486",
        "note": "35.6% of the 2,486 rows in scope and 35.6% of the 2,486 built. Released rows feed the module installation front."
      },
      {
        "label": "Pile refusals recorded",
        "value": "242",
        "note": "0.8% of executed piles. Reinstallation and tap-down corrections are complete or in progress."
      }
    ],
    "note": "Release is reported on the Owner-approved measure: rows are counted as released only once they have passed the Owner's quality process, not on internal approval alone. A proposal to combine the racking and module inspections into a single release is with the Owner for decision. Inspection records are submitted for Owner review as areas close out. Module spacing is verified by measurement during tightening rather than assumed from the purlin."
  },
  "weatherLog": [
    {
      "date": "Sep 19, 2026 (Sat)",
      "type": "Rain",
      "impact": "Full stop — all fronts",
      "detail": "Rain. No pile, tracker, module or electrical production."
    },
    {
      "date": "Jul 27, 2026 (Mon)",
      "type": "Rain",
      "impact": "Full stop — all fronts",
      "detail": "No pile, tracker, module or electrical production. Site closed to production for the day."
    },
    {
      "date": "Jul 17, 2026 (Fri)",
      "type": "Air quality alert",
      "impact": "Partial — one front released mid-afternoon",
      "detail": "Statewide air-quality alert in effect. Alert lifted July 20 and not renewed."
    }
  ],
  "weatherNote": "Days on which weather or air quality reduced or stopped production. Scheduled non-working days are not listed.",
  "lookahead": [
    {
      "period": "Dec 7 - Dec 11",
      "items": [
        "Issue of the capacity and availability test procedure to the Owner.",
        "Tracker control commissioning across the plant.",
        "Follow-up actions from the 1 December stormwater inspection: street sweeping, silt-fence removal in stabilized areas, regrading in Area B and stabilization of the substation driveway.",
        "Owner review of the substation as-built documentation, submitted 3 December.",
        "Issue of punch-list closure evidence for Owner verification."
      ]
    },
    {
      "period": "Dec 14 - Dec 18",
      "items": [
        "Weekly stormwater inspection and BMP maintenance.",
        "PV plant as-built documentation.",
        "Continued close-out: cable-reel collection, spare-parts inventory and site cleanup."
      ]
    }
  ],
  "ownerActions": {
    "asOf": "Nov 18, 2026",
    "responseNote": "Days outstanding are counted to the publication date of this report. This register supports coordination and does not replace or vary any notice provision of the Agreement.",
    "items": [
      {
        "ref": "OA-09",
        "item": "Additional module quantity — order confirmation",
        "since": "Jul 2026",
        "days": null,
        "status": "Open",
        "blocks": "Closure of the final installation blocks without a material wait.",
        "detail": "Confirmation is requested of the status and expected delivery date of the additional module quantity requested in July to cover installation attrition; the request was followed up in writing on 30 August."
      },
      {
        "ref": "OA-01",
        "item": "Area G sequencing confirmation",
        "since": "Jul 3, 2026",
        "days": 34,
        "status": "Open",
        "blocks": "Programming of Area G cut and fill, which in turn releases the last pile workfront.",
        "detail": "Area G is released for pile driving and material distribution. Confirmation of the sediment basin completion sequence is required to programme the cut and fill."
      },
      {
        "ref": "OA-02",
        "item": "Refreshed defect count",
        "since": "Jul 6, 2026",
        "days": 31,
        "status": "Answered",
        "blocks": "Nothing further.",
        "detail": "RESOLVED — the July 30 quality sheet restates the defect position at 242, equal to 0.9% of executed piles, against the current executed basis. No further action is required unless the position changes."
      },
      {
        "ref": "OA-03",
        "item": "Owner approval log for inspected work",
        "since": "Jul 13, 2026",
        "days": 24,
        "status": "In progress",
        "blocks": "Certification of inspected work; the EPC record remains ahead of the approved position.",
        "detail": "MOVED THIS WEEK — the Owner approval log advanced for the first time since the early-July snapshot, from 6,682 to 6,836 piles and from 107 to 296 tracker rows. It still stands well behind the EPC record of 24,751 approved piles, so continued updating is required for the quality record to close out with production."
      },
      {
        "ref": "OA-04",
        "item": "Substation equipment delivery dates",
        "since": "Jul 17, 2026",
        "days": 20,
        "status": "Open",
        "blocks": "Firming the substation erection sequence on the interconnection path.",
        "detail": "Breakers and structural steel are the remaining controlling substation items. Delivery dates are requested so the sequence can be fixed against the pre-commissioning window."
      },
      {
        "ref": "OA-05",
        "item": "Interconnection readiness coordination",
        "since": "Jul 20, 2026",
        "days": 17,
        "status": "Open",
        "blocks": "Alignment of the October pre-commissioning programme.",
        "detail": "Utility witness testing and energization windows to be aligned with the pre-commissioning programme running September 14 to October 15."
      },
      {
        "ref": "OA-06",
        "item": "Area G change order signature",
        "since": "Jul 28, 2026",
        "days": 9,
        "status": "Open",
        "blocks": "Full release of the Area G pile workfront, the largest remaining pile quantity at 1,779.",
        "detail": "Signature is outstanding on the Area G change order. Piling is proceeding in the released portion; full release requires the signed instrument."
      },
      {
        "ref": "OA-07",
        "item": "Pile inspection records for review",
        "since": "Jul 6, 2026",
        "days": 31,
        "status": "In progress",
        "blocks": "Nothing at present; submitted progressively by area.",
        "detail": "EPC pile approval stands at 24,751 records, 87.3% of executed piles. The latest cut is dated July 27 and predates the three most recent production days. Records are submitted area by area for Owner review so the quality record closes with production."
      },
      {
        "ref": "OA-08",
        "item": "Decision on a combined racking and module quality release",
        "since": "Jul 30, 2026",
        "days": 7,
        "status": "Open",
        "blocks": "The module installation front, which is currently limited by release cadence rather than by installation capacity.",
        "detail": "A proposal has been submitted to carry out a single quality release covering both the racking and the module installation on a row, in place of two separate inspections. The EPC would retain full responsibility for the racking and would remove and reinstall modules at its own cost if a racking defect were identified afterwards. A decision is requested so that release cadence can keep pace with the build rate."
      }
    ]
  },
  "clientQueries": {
    "asOf": "Sep 12, 2026 — executed through Friday Sep 11",
    "routing": {
      "byRole": {
        "QA/QC lead": [
          {
            "name": "Daniel Morilla",
            "role": "Quality Manager",
            "email": "d.morilla@green-sol.us"
          }
        ],
        "Health and safety lead": [
          {
            "name": "Bethany Valdez",
            "role": "Health and Safety",
            "email": "valdez@green-sol.us"
          },
          {
            "name": "Helena Suarez",
            "role": "Health and Safety",
            "email": "h.suarez@greening-group.com"
          }
        ],
        "Environmental lead": [
          {
            "name": "Rosario Ruiz",
            "role": "Environmental",
            "email": "r.ruiz@green-sol.us"
          }
        ],
        "Construction Manager": [
          {
            "name": "Audelio Zuniga",
            "role": "Construction Manager",
            "email": "a.zuniga@green-sol.us"
          }
        ]
      },
      "byArea": {
        "Quality and inspection": {
          "to": [
            {
              "name": "Daniel Morilla",
              "role": "Quality Manager",
              "email": "d.morilla@green-sol.us"
            }
          ]
        },
        "Health and safety": {
          "to": [
            {
              "name": "Bethany Valdez",
              "role": "Health and Safety",
              "email": "valdez@green-sol.us"
            },
            {
              "name": "Helena Suarez",
              "role": "Health and Safety",
              "email": "h.suarez@greening-group.com"
            }
          ]
        },
        "Environmental": {
          "to": [
            {
              "name": "Rosario Ruiz",
              "role": "Environmental",
              "email": "r.ruiz@green-sol.us"
            }
          ]
        }
      },
      "to": {
        "name": "Luis Romero Montero",
        "role": "Construction Director",
        "email": "l.montero@greening-group.com"
      },
      "cc": [
        {
          "name": "Audelio Zuniga",
          "role": "Construction Manager",
          "email": "a.zuniga@green-sol.us"
        },
        {
          "name": "Jose Romero",
          "role": "VP of Construction",
          "email": "ja.romero@green-sol.us"
        }
      ],
      "note": "Queries are received by the Project Manager, copied to the Construction Manager, and directed to the responsible discipline lead for response."
    },
    "responseRecipient": {
      "name": "James Burnett",
      "role": "Site Construction Manager",
      "organisation": "Heelstone",
      "email": "jburnett@heelstoneenergy.com"
    },
    "areas": [
      "Piles and foundations",
      "Tracker assembly",
      "Module installation",
      "LV and DC electrical",
      "MV collection",
      "Substation and inverters",
      "Quality and inspection",
      "Health and safety",
      "Environmental",
      "Programme and milestones",
      "Other"
    ],
    "refPrefix": "MQ",
    "responseWorkingDays": 5,
    "workingWeek": "Monday to Friday",
    "responseCutoff": "17:00 site time (Eastern)",
    "subjectConvention": "MURCH QUERY <ref> - <subject>",
    "responseTarget": "Response due within 5 working days (Monday to Friday) of receipt, by 17:00 site time",
    "openingNote": "Twenty-five queries logged to date; none were raised in the last three working days. On the shim-remediation item due today, 21 August, a response was issued on 17 August confirming that laboratory weld inspection is scheduled this week and that the repairs and weld painting follow — the item remains open until the engineer-of-record confirmation itself is issued. The control-building utility fiber and secondary power item of 18 August is in review with the engineering and utility-coordination leads, due 25 August. Two items are past their response date — the racking-sequencing item of 12 August and the disconnect-box orientation item of 13 August — and responses are in preparation. On the cable-records item, the approved insulation-resistance test reports were transmitted on 18 August, with the balance of records following.",
    "responseNote": "There is no sign-in and no account. Sending the query is all that is required — you keep a copy in your own Sent items and the reference is your record. Each query is added to this register at the next daily publication. Responses are issued by email; the register records the date a response was issued and the working days taken, and an item shows as answered once that response has been made. If an item here says open and you have already had an answer, tell us and it will be corrected.",
    "noticeNote": "This register supports day-to-day information flow. It does not replace or vary the formal correspondence provisions of the Agreement.",
    "items": [
      {
        "ref": "MQ-20260902-0706",
        "subject": "Consolidated field conformance item list, extending the Golden Row inspection to other areas of the project — remediation requested",
        "area": "Quality and inspection",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-09-02",
        "dueISO": "2026-09-09",
        "status": "In review",
        "assignedTo": "QA/QC lead"
      },
      {
        "ref": "MQ-20260901-0718",
        "subject": "Operations site inspection findings — tracker slope tolerance and conformance of installed work with the issued drawings",
        "area": "Other",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-09-01",
        "dueISO": "2026-09-08",
        "status": "In review",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260818-0955",
        "subject": "Utility fiber and secondary power services to the control building — design, utility coordination and construction responsibility",
        "area": "Substation and inverters",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-18",
        "dueISO": "2026-08-25",
        "status": "In review",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260815-0700",
        "subject": "Engineer-of-record confirmation for the inverter-pile shim remediation, weld coating preparation, and pile leveling tolerance",
        "area": "Piles and foundations",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-15",
        "dueISO": "2026-08-21",
        "respondedISO": "2026-08-17",
        "status": "Open",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260813-0922",
        "subject": "Orientation of load-break disconnect boxes relative to the inverter stations, for O&M access",
        "area": "LV and DC electrical",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-13",
        "dueISO": "2026-08-20",
        "status": "In review",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260813-0733",
        "subject": "Installation-depth and marker-tape records for the MV and DC cable installations",
        "area": "Quality and inspection",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-13",
        "dueISO": "2026-08-20",
        "respondedISO": "2026-08-18",
        "status": "Open",
        "assignedTo": "QA/QC lead"
      },
      {
        "ref": "MQ-20260812-1226",
        "subject": "Sequencing of racking installation on pile rows flagged by quality control, and readiness of rows presented for Owner inspection",
        "area": "Piles and foundations",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-12",
        "dueISO": "2026-08-19",
        "respondedISO": "2026-08-12",
        "status": "Open",
        "assignedTo": "QA/QC lead"
      },
      {
        "ref": "MQ-20260804-0936",
        "subject": "Containment for the fuel cell carried on a site vehicle",
        "area": "Environmental",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-04",
        "dueISO": "2026-08-11",
        "status": "Open",
        "assignedTo": "Environmental lead"
      },
      {
        "ref": "MQ-20260804-0732",
        "subject": "Inverter station foundations",
        "area": "Substation and inverters",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-04",
        "dueISO": "2026-08-11",
        "status": "Open",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260804-0728",
        "subject": "Medium-voltage trench crossings at site roads",
        "area": "MV collection",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-04",
        "dueISO": "2026-08-11",
        "status": "In review",
        "assignedTo": "Electrical lead (MV)"
      },
      {
        "ref": "MQ-20260804-0726",
        "subject": "Erosion control devices",
        "area": "Environmental",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-04",
        "dueISO": "2026-08-11",
        "status": "Answered",
        "assignedTo": "Environmental lead",
        "respondedISO": "2026-08-05",
        "turnaroundDays": 1
      },
      {
        "ref": "MQ-20260804-0724",
        "subject": "Protective caps on conduit ends",
        "area": "LV and DC electrical",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-04",
        "dueISO": "2026-08-11",
        "status": "In review",
        "assignedTo": "Electrical lead"
      },
      {
        "ref": "MQ-20260803-0752",
        "subject": "Formal RFI process between the subcontractors and the EPC, and Owner participation in engineering and land RFIs",
        "area": "Programme and milestones",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-03",
        "dueISO": "2026-08-10",
        "status": "Open",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260803-0745",
        "subject": "Vehicle speeds on 48th Street on the approach to the substation",
        "area": "Health and safety",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-03",
        "dueISO": "2026-08-10",
        "respondedISO": "2026-08-03",
        "turnaroundDays": 0,
        "status": "Open",
        "assignedTo": "Health and safety lead"
      },
      {
        "ref": "MQ-20260803-0743",
        "subject": "Compaction of the substation grading platform",
        "area": "Substation and inverters",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-03",
        "dueISO": "2026-08-10",
        "respondedISO": "2026-08-03",
        "turnaroundDays": 0,
        "status": "Answered",
        "assignedTo": "Construction Manager"
      },
      {
        "ref": "MQ-20260803-0739",
        "subject": "Standing water in the excavations around the control-building piers, and the stabilisation measures planned ahead of freeze-thaw",
        "area": "Substation and inverters",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-03",
        "dueISO": "2026-08-10",
        "respondedISO": "2026-08-03",
        "turnaroundDays": 0,
        "status": "Open",
        "assignedTo": "Construction Manager"
      },
      {
        "ref": "MQ-20260803-0736",
        "subject": "Subcontractor working hours and rest days, and the fatigue management arrangements applied on site",
        "area": "Health and safety",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-03",
        "dueISO": "2026-08-10",
        "status": "Open",
        "assignedTo": "Health and safety lead"
      },
      {
        "ref": "MQ-20260801-0802",
        "subject": "Protective caps on module connectors to keep dust and debris out of unmated connections",
        "area": "Module installation",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-01",
        "dueISO": "2026-08-07",
        "respondedISO": "2026-08-03",
        "turnaroundDays": 1,
        "status": "Answered",
        "assignedTo": "QA/QC lead"
      },
      {
        "ref": "MQ-20260801-0752",
        "subject": "Supplier recommendation for treating vacated tap-screw holes in torque tubes, and confirmation of saddle-bracket fastener counts by slope",
        "area": "Tracker assembly",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-01",
        "dueISO": "2026-08-07",
        "status": "In review",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260801-0749",
        "subject": "Securing of tracker control unit charging modules and the timing of node controller connection for battery charging",
        "area": "Module installation",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-01",
        "dueISO": "2026-08-07",
        "respondedISO": "2026-08-03",
        "status": "Open",
        "assignedTo": "Construction Manager"
      },
      {
        "ref": "MQ-20260801-0736",
        "subject": "Surface water drainage within the Area A arrays and vegetation management to support ongoing installation and operation",
        "area": "Environmental",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-08-01",
        "dueISO": "2026-08-07",
        "respondedISO": "2026-08-03",
        "status": "Open",
        "assignedTo": "Environmental lead"
      },
      {
        "ref": "MQ-20260731-0843",
        "subject": "Verification that the installed PV and game fence meet the authority’s requirements, with drawings redlined where the installation differs",
        "area": "Quality and inspection",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-07-31",
        "dueISO": "2026-08-07",
        "respondedISO": "2026-07-31",
        "status": "Open",
        "assignedTo": "Engineering lead"
      },
      {
        "ref": "MQ-20260731-0822",
        "subject": "Progressive red-line and as-built updating during construction, starting with the completed MV directional bores",
        "area": "Programme and milestones",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-07-31",
        "dueISO": "2026-08-07",
        "status": "Open",
        "assignedTo": "Engineering lead",
        "respondedISO": "2026-07-31"
      },
      {
        "ref": "MQ-20260731-0759",
        "subject": "Easement staking on the MV route east of the substation, and confirmation that cable is installed within that easement",
        "area": "MV collection",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-07-31",
        "dueISO": "2026-08-07",
        "status": "Open",
        "assignedTo": "Construction Manager",
        "respondedISO": "2026-07-31"
      },
      {
        "ref": "MQ-20260730-1325",
        "subject": "Calibration status of the torque wrenches in use on tracker assembly, with certificates",
        "area": "Tracker assembly",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-07-30",
        "dueISO": "2026-08-06",
        "status": "Open",
        "assignedTo": "QA/QC lead"
      },
      {
        "ref": "MQ-20260730-1251",
        "subject": "Protective watertight caps on cable ends at the inverters",
        "area": "MV collection",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-07-30",
        "dueISO": "2026-08-06",
        "status": "Open",
        "assignedTo": "Electrical lead (MV)"
      },
      {
        "ref": "MQ-20260730-0710",
        "subject": "Site office wireless network availability",
        "area": "Other",
        "raisedBy": "James Burnett",
        "raisedISO": "2026-07-30",
        "dueISO": "2026-08-06",
        "status": "Answered",
        "assignedTo": "Construction Manager"
      }
    ]
  },
  "focus": [
    {
      "title": "Updated project schedule — fulfilment tracking",
      "level": "Priority",
      "note": "Mechanical completion has been achieved for the substation and for circuits 11A and 11B; the application for circuit 12A was submitted on 3 November and circuit 12B follows on completion. Energization is targeted for 19 to 20 November. The weekly schedule update of 12 October carries substantial completion on 12 December; the dates downstream of energization are to be restated.",
      "detail": "The weekly schedule update of 5 October supersedes the revision of 1 October, which had held substantial completion at the contract date. Three circuits are complete in their construction scope; the fourth is the only one open, past its 10 October low-voltage date, and a revised forecast for it is owed."
    },
    {
      "title": "PV field testing — record coverage",
      "level": "Priority",
      "note": "At the commissioning portal cut of 12 November, polarity and continuity records stand at 400 of 419 combiner boxes: 92 of 92 on circuit 11A, 110 of 110 on 11B, 109 of 110 on 12A and 89 of 107 on 12B. Grounding resistance is recorded at 20 of 23 inverters and grounding continuity at 18 of 23. Very low frequency testing and fibre-optic testing are each recorded on 4 of 4 circuits, and the inverter precommissioning inspection on 20 of 23 inverters. Current-voltage curve sampling stands at 316 of 479 string samples, up from 256 on 11 November: 149 of 152 on 11A, 110 of 110 on 11B, 57 of 110 on 12A and none yet on 12B.",
      "detail": "The figures are documentary coverage on a supervised register, not electrical acceptance, and a missing record does not establish that a test was not performed. The sampling scope for circuit 11A was restated by the test contractor on 12 November, from 165 to 152 string samples, giving a project scope of 479."
    },
    {
      "title": "Punch list — closure progress",
      "level": "Priority",
      "note": "The punch-list register, updated 18 November, carries 145 items from the site walks of August and October, the inverter-manual review and the environmental compliance audit. EPC responses record 62 items as completed, 15 submitted for closure and 7 under review; 61 are in progress. Closure evidence, including photographs, is being issued to the Owner for verification, and the register is reviewed in a weekly punch-list meeting.",
      "detail": "Counts are taken from the EPC response column of the shared register. Items are closed in the Owner's status column on the Owner's verification."
    },
    {
      "title": "Module series connection",
      "level": "Priority",
      "note": "Series connection stands at 753 tracker rows after 16 rows on 6 October in the second-circuit blocks, with a further four blocks reported complete and their count to be issued; 939 string lines are jumpered. The activity is reported as a count: the engineering take-off by circuit is still to be issued, after which it will be measured as a percentage. On the first circuit the activity is substantially complete and the circuit is in its mechanical-completion tests.",
      "detail": "Series connection stands at 753 tracker rows after 16 rows on 6 October in the second-circuit blocks, with a further four blocks reported complete and their count to be issued; 939 string lines are jumpered. The activity is reported as a count: the engineering take-off by circuit is still to be issued, after which it will be measured as a percentage. On the first circuit the activity is substantially complete and the circuit is in its mechanical-completion tests."
    },
    {
      "title": "Module installation",
      "level": "Watch",
      "note": "171,470 of 171,470 (100%). Installation is complete in every area, finished on 24 October.",
      "detail": "170,482 of 171,470 (99.4%). Installation is complete in every area except the final one, where 988 modules remain to be installed; module installation in that area resumes as soon as the remaining modules are on site."
    },
    {
      "title": "Tracker assembly and quality release",
      "level": "Watch",
      "note": "Tracker installation is complete: 2,486 of 2,486 rows with torque tubes and purlins. Owner acceptance stands at 886 rows and EPC approval at 2,068; converting completed rows to Owner acceptance is the tracker action.",
      "detail": "Tracker installation is complete: 2,486 of 2,486 rows with torque tubes and purlins. Owner acceptance stands at 886 rows and EPC approval at 2,068; converting completed rows to Owner acceptance is the tracker action."
    },
    {
      "title": "Medium-voltage terminations",
      "level": "Priority",
      "note": "Terminations are complete at 264 of 264, or 100 per cent, re-confirmed on the control of 27 October. All four circuits are closed at 57 of 57, 69 of 69, 75 of 75 and 63 of 63; the inverter side stands at 114 of 114 and the junction-box side at 150 of 150. Cable pull-in is complete at 46 of 46 and supervisory boxes at 23 of 23. What remains is trench compaction, at 142 of 181 project-wide with every open trench on the fourth circuit at 13 of 52, and unit close-out at 41 of 46.",
      "detail": "Medium-voltage cable is fully installed and tested, and the DC boring programme is complete at 14 of 14 bores (3,728 feet). Terminations stand at 231 of 264: the first circuit is complete on both sides (24 inverter-side, 33 junction-box); the second circuit is complete on the inverter side with its junction-box side at 24 of 39; the eastern circuit is complete on the inverter side with its first 6 of 45 junction-box terminations; the last circuit stands at 12 of 30 on the inverter side and 3 of 33 on the junction-box side. SCADA boxes stand at 23 of 23, junction-box bases at 23 of 23 and junction boxes installed at 17 of 23; trenches closed and compacted at 101 of 181, cable pull-in at 35 of 46, and 13 of 46 units are fully closed."
    },
    {
      "title": "LV and DC installation",
      "level": "Priority",
      "note": "Cable stands at 257,764 feet of 269,748, or 95.6 per cent, and harness assemblies at 4,379 of 5,007, or 87.5 per cent, executed through 29 October. No production quantities have been reported since that date and the figures are held. Three of the four circuits are complete on this front; circuit 12B is the only one open.",
      "detail": "Three of the four circuits are complete on this front. The fourth carries about 45,404 feet of inverter-feeder cable, 9,288 feet of trunk cable, 719 harness assemblies and 636 low-voltage terminations, against a date that passed on 10 October. A revised completion forecast for that circuit is owed."
    },
    {
      "title": "Pile completion",
      "level": "Complete",
      "note": "Pile installation is complete: 31,352 of 31,352 (100%) across all areas.",
      "detail": "Pile installation is complete: 31,352 of 31,352 (100%) across all areas."
    },
    {
      "title": "Substation and commissioning",
      "level": "Watch",
      "note": "The construction scope at this station is complete across all six disciplines. The tracker of 9 November stands at 256 of 257 activities; the one open activity is coordination with the utility for first energization. The test programme stands executed at 74 of 74. All 23 inverter stations communicate with the control room. Energization is targeted for 19 to 20 November.",
      "detail": "All six disciplines at 100 per cent on 15 October: civil, mechanical, electrical, bus and connectors, grounding, and control and communications. The connection to the utility and the final rock layers in the yard closed on 13 October, and completing the rock allowed the grounding test to proceed that afternoon. The control system is installed and communicating, with the substation one-line running live on the control screen on 15 October. The grating in the transformer chamber is the one construction item outstanding, carried as punch. The commissioning register stands at zero of 74 tests passed; 90 per cent of the reports were committed for 15 October and completion of the station for Monday 19 October."
    }
  ],
  "material": [
    {
      "item": "Foundation piles",
      "delivered": "31,352",
      "pct": 100,
      "note": "Delivery complete and reconciled; installation is complete at 31,352 of 31,352."
    },
    {
      "item": "PV modules",
      "delivered": "171,470",
      "pct": 100,
      "note": "DELIVERY COMPLETE — the full project quantity is on site; 9,728 modules remain to install."
    },
    {
      "item": "Tracker structures",
      "delivered": "Complete",
      "pct": 100,
      "note": "Delivered; tracker installation is complete on all 2,486 rows."
    },
    {
      "item": "Inverters",
      "delivered": "23 stations set",
      "pct": 100,
      "note": "All 23 inverter stations are delivered, set, anchored and welded on their foundations. Medium-voltage terminations stand at 96 of 264, with the inverter-side terminations complete on the first three circuits; LV terminations follow the cable pull."
    },
    {
      "item": "Main power transformer",
      "delivered": "On site and set",
      "pct": 100,
      "note": "Set on its foundation July 24 inside the completed containment berm."
    },
    {
      "item": "Substation structural steel",
      "delivered": "Delivered and erected",
      "pct": 100,
      "note": "Delivered and erected: the structural steel arrived 15 August and erection completed 25 August, with yard equipment installation following immediately behind it. This item no longer controls the substation programme; the electrical works do."
    }
  ],
  "photos": [
    {
      "src": "assets/photo-83.jpg",
      "poster": true,
      "date": "November 13, 2026",
      "title": "250,000 hours worked without a recordable incident",
      "note": "Site celebration on 13 November marking 250,000 hours worked on the project without a recordable incident. Recorded man-hours stand at 250,323 to 31 October, with recordable and DART rates of 0.00."
    },
    {
      "src": "assets/photo-82.jpg",
      "date": "October 17, 2026",
      "title": "Utility crews working the interconnection",
      "note": "A line crew with an aerial bucket working at the utility substation that receives the plant export. The interconnection on the project side is complete - the three phases and the optical ground wire are installed from the substation H-frame to the utility pole - and this is work proceeding on the utility side of that connection. Photographed on 17 October."
    },
    {
      "src": "assets/photo-81.jpg",
      "date": "October 13, 2026",
      "title": "Substation to utility interconnection complete",
      "note": "The interconnection run is made: the three phases and the optical ground wire are installed from the substation H-frame up to the utility pole, with the optical ground wire downlead and its splice coil on the pole and the substation structure beyond. Photographed on 13 October."
    },
    {
      "src": "assets/photo-80.jpg",
      "date": "October 6, 2026",
      "title": "All-hands toolbox talk at the site office",
      "note": "The whole site in one circle before the shift on 6 October — every subcontractor crew, EPC management and site personnel — for the safety briefing. The site safety record to 5 October shows zero lost-time and zero recordable injuries in 2026 across 231,471 hours."
    },
    {
      "src": "assets/photo-79.webp",
      "date": "September 28, 2026",
      "title": "Substation — utility interconnection structures erected",
      "note": "The utility-interconnection poles at the substation, erected over the weekend of 26 and 27 September, with the crew working on the structure from an aerial lift. The substation stands at 78.6% on its earned-value register."
    },
    {
      "src": "assets/photo-78.jpg",
      "date": "September 21, 2026",
      "title": "Substation — medium-voltage bus cable installation",
      "note": "The 34.5 kV bus structures on 21 September with insulators and disconnects mounted and the medium-voltage bus cable being brought up to them. Aerial work resumed after the rain stop of 19 September. The substation composite stands at 66.3%."
    },
    {
      "src": "assets/photo-75.jpg",
      "date": "September 19, 2026",
      "title": "Substation — medium-voltage bus assembly",
      "note": "The 34.5 kV bus structures with boom lifts staged for the bus assembly on 19 September. Aerial work paused that morning while the ground dried after rain and resumes as conditions allow. The substation composite stands at 66.3%."
    },
    {
      "src": "assets/photo-76.jpg",
      "date": "September 19, 2026",
      "title": "Reference row — harness support ring",
      "note": "A support ring fitted every four modules to carry the string harness clear of the module frame, installed on the reference row on 19 September for review before it is extended across the array."
    },
    {
      "src": "assets/photo-77.jpg",
      "date": "September 19, 2026",
      "title": "Reference row — harness ring detail",
      "note": "The same detail seen from the torque-tube side: the harness is held by the ring clear of the frame edge."
    },
    {
      "src": "assets/photo-73.jpg",
      "date": "September 15, 2026",
      "title": "Substation — insulators, bus and hardware received",
      "note": "Station-post insulators, insulator units and the aluminium bus tube with its mounting fittings, staged on the substation laydown on 15 September. This material supports the substation bus and structural installation, which stands at 67.6% on the latest substation cut."
    },
    {
      "src": "assets/photo-74.jpg",
      "date": "September 15, 2026",
      "title": "Substation laydown — bus tube bundle and cable reels",
      "note": "The same 15 September delivery: a strapped bundle of aluminium tube, cable reels on pallets and reel stands, and connector and hardware boxes on the substation laydown, received for the bus and control-cable work (substation electrical 42.4%)."
    },
    {
      "src": "assets/photo-72.jpg",
      "date": "September 10, 2026",
      "title": "Tracker row verification in Area E with a digital angle gauge",
      "note": "A digital angle gauge on the torque tube of an Area E row. Each row is checked against its specified tilt before it is signed off."
    },
    {
      "src": "assets/photo-71.jpg",
      "date": "September 10, 2026",
      "title": "Tracker row alignment work in Area E",
      "note": "A crew on an Area E row on 10 September: a string line pulled along the row for alignment while the bracket at the pile is set, ahead of the tilt check and sign-off."
    },
    {
      "src": "assets/photo-64.jpg",
      "date": "September 7, 2026",
      "title": "First inverter station closed out and ready for medium-voltage termination",
      "note": "The inverter station in the eastern area photographed on 7 September with its trench closed, backfilled and compacted, the direct-current combiner compartments open on their bus work and the cable risers dressed up into the station. This is the first station on the project to reach a fully closed, termination-ready condition. Terminations are the final electrical operation before a block can be energised, so this is the point at which the station passes from civil and cabling work to connection work; 45 of the 264 terminations in scope are complete."
    },
    {
      "src": "assets/photo-65.jpg",
      "date": "September 7, 2026",
      "title": "Closed and compacted trench run from the station to the array",
      "note": "The backfilled trench line running from beneath the inverter station out to the tracker rows, compacted over its full length, with spare conduit staged alongside. Closing a trench converts an open excavation from a safety and environmental exposure into a completed interface, and it is the step that has lagged through the period: trenches closed and compacted advanced from 26 to 36 of 181, with 84 open."
    },
    {
      "src": "assets/photo-66.jpg",
      "date": "September 7, 2026",
      "title": "Completed inverter block in the eastern area",
      "note": "The wider view of the same station on 7 September, standing on its pile foundations with the installed array running away on both sides. Carried as the reference condition for a completed inverter block ahead of terminations, and as the sequence the remaining stations follow."
    },
    {
      "src": "assets/photo-62.jpg",
      "date": "August 27, 2026",
      "title": "Pile driving resumed in the eastern zone",
      "note": "A newly driven line of tracker foundation piles standing on 27 August in the eastern zone, with the piling machine at the head of the row and the adjacent row already set. Pile installation stands at 29,895 of 31,352, and this area carries clear access, which is why the remaining production has been concentrated here."
    },
    {
      "src": "assets/photo-63.jpg",
      "date": "August 27, 2026",
      "title": "Medium-voltage terminations started at the first inverter station",
      "note": "The first medium-voltage termination being made up at the inverter station in Area A on 27 August, with the incoming cables dressed into the station and the termination compartment open. Terminations are the final electrical operation before an inverter block can be energised, so this marks the transition of the medium-voltage front from trenching and cable installation into connection work."
    },
    {
      "src": "assets/photo-55.jpg",
      "date": "August 21, 2026",
      "title": "34.5 kV equipment stands erected at the substation",
      "note": "The 34.5 kV switch stand and the adjacent equipment support standing on their completed piers on 21 August, with the main power transformer behind. Structural erection is the discipline that has held the substation composite back all summer; it moved from 18.4% to 24.1% on the 21 August cut, the first rise driven by steel rather than by equipment receipt."
    },
    {
      "src": "assets/photo-56.jpg",
      "date": "August 21, 2026",
      "title": "34.5 kV breaker bay — column line erected, first cross-frame assembled",
      "note": "Four galvanized columns standing on their anchor-bolted piers along the 34.5 kV breaker line on 21 August, with the first cross-braced frame assembled alongside. Erection began at the transformer end and is working outward; this is the bay that receives the high-voltage breaker equipment delivered on 18 August."
    },
    {
      "src": "assets/photo-57.jpg",
      "date": "August 20, 2026",
      "title": "69 kV three-phase bus support erected",
      "note": "The 69 kV three-phase bus support standing on its pier inside the substation fence on 20 August, with a second frame set behind it. The 69 kV side carries the bus to the utility interconnection point, so this is the first structure on the critical path to energization."
    },
    {
      "src": "assets/photo-59.jpg",
      "date": "August 20, 2026",
      "title": "Substation main cable trench — precast pull boxes set",
      "note": "The main cable trench open on 20 August with precast pull boxes set along its length and the drainage pipe staged for installation, running past the control building. This is the run the precast trench units received on 15 August were procured for; substation civil advanced from 86.3% to 89.6% on the 21 August cut."
    },
    {
      "src": "assets/photo-53.jpg",
      "date": "August 18, 2026",
      "title": "High-voltage breaker equipment received at the substation",
      "note": "Delivery of high-voltage breaker equipment at the substation on 18 August — three poles with bushings on their support frame and the mechanism cabinet, photographed on arrival. Breaker availability has been a controlling item for the energization path, so this receipt is a material step; the remaining substation electrical equipment is committed for delivery by 30 August."
    },
    {
      "src": "assets/photo-54.jpg",
      "date": "August 15, 2026",
      "title": "Precast cable trench delivered — substation",
      "note": "Precast cable-trench units and cover slabs staged inside the substation fence beside the control building, received 15 August. These form the feeder cable-trench runs and arrive ahead of the structural steel, allowing trench installation to proceed as erection begins."
    },
    {
      "src": "assets/photo-52.jpg",
      "date": "August 10, 2026",
      "title": "SET Structure.",
      "note": "Substation structural steel fabricated and hot-dip galvanized at the fabrication facility: box sections, cross-braced base plates and the 34.5 kV members, staged for loading. The consignment departs Monday 10 August for delivery to site on Saturday 15 August. Structural steel is the binding item on the substation, so this delivery is what allows erection to begin."
    },
    {
      "src": "assets/photo-46.jpg",
      "date": "August 3, 2026",
      "title": "Aerial view of the facility — module blocks and racking fronts",
      "note": "High-altitude drone view from the August 3 site survey: fully moduled blocks to the north, erected tracker rows advancing across the southern areas, with the stormwater basins and perimeter road in frame. Pile, racking and module fronts are each visible at their respective stages."
    },
    {
      "src": "assets/photo-49.jpg",
      "date": "August 3, 2026",
      "title": "Final inverter stations set — 23 of 23 in place",
      "note": "One of the last inverter stations being lowered onto its welded pile foundation on August 3, the day the full complement of 23 stations was completed. All stations now await low-voltage and medium-voltage terminations."
    },
    {
      "src": "assets/photo-47.jpg",
      "date": "August 3, 2026",
      "title": "Module block completed edge to edge",
      "note": "A block fully fitted with modules, photographed during the August 3 drone survey, with material staged along the access road for the adjacent rows. The module front follows quality-released tracker rows toward the September 6 module milestone."
    },
    {
      "src": "assets/photo-50.jpg",
      "date": "August 3, 2026",
      "title": "Substation — transformer on its foundation, pier work continuing",
      "note": "Close aerial of the substation pad on August 3: the main power transformer on its completed foundation (set July 24), drilling in progress on the remaining pier group, anchor-bolt assemblies staged, and the control building in place. Structural steel is scheduled to arrive August 15."
    },
    {
      "src": "assets/photo-51.jpg",
      "date": "August 3, 2026",
      "title": "Pile installation advancing on the newly opened area",
      "note": "Fresh rows of foundation piles behind the installation equipment on the recently opened workfront, served by the completed internal road network (roads finished August 4). Pile installation stood at 29,308 of 31,352 (93.5%) when the photograph was taken on 3 August; the current basis is 29,895 (95.4%)."
    },
    {
      "src": "assets/photo-45.jpg",
      "date": "July 29, 2026",
      "title": "Inverter station lowered onto its welded pile foundation",
      "note": "A prefabricated inverter station being craned onto its steel pile foundation, with completed tracker rows and the delivery vehicle behind it. Protective wrapping stays in place until the low-voltage and medium-voltage terminations are made."
    },
    {
      "src": "assets/photo-43.jpg",
      "date": "July 28, 2026",
      "title": "Inverter stations set on their foundations in Area A",
      "note": "Inverter station 02 landed on its pile foundation between completed module rows. All Area A stations were set on Tuesday morning, with a further station set in Area C the same day. Protective covers remain in place until LV and MV terminations are made."
    },
    {
      "src": "assets/photo-41.jpg",
      "date": "July 24, 2026",
      "title": "Main power transformer set on its foundation",
      "note": "The main power transformer craned onto its completed foundation inside the containment berm at the substation. This is the principal long-lead item on the energization path."
    },
    {
      "src": "assets/photo-42.jpg",
      "date": "July 24, 2026",
      "title": "Substation pier poured — 6 of 17 complete",
      "note": "Pier with concrete poured and anchor-bolt template set. The pier front advanced from 2 of 17 on July 22 to 6 of 17 on July 24."
    },
    {
      "src": "assets/photo-39.jpg",
      "date": "July 21, 2026",
      "title": "Area D released for slab demolition",
      "note": "The temporary office compound has been relocated to the new laydown area. Area D is released, opening the path to the remaining pile workfront."
    },
    {
      "src": "assets/photo-37.jpg",
      "date": "July 14, 2026",
      "title": "Underground electrical trench alongside erected trackers",
      "note": "Cable trench open beside completed tracker rows, with the access road built out for material distribution — the sequence that feeds the LV and DC cable installation."
    }
  ],
  "civilOverrides": {
    "Perimeter fence": {
      "done": 100,
      "status": "Complete",
      "note": "Construction complete across all areas.",
      "why": "source note is fully redacted (carries the fencing subcontractor name)"
    },
    "Internal access roads": {
      "done": 100,
      "status": "Complete",
      "note": "Complete on 4 August 2026, four days after the end-July target. The road network now supports material distribution to every area, including the pile workfront opened on 5 August.",
      "why": "source note quotes an internal week-number baseline"
    },
    "Inverter station foundations": {
      "done": 100,
      "status": "Complete",
      "note": "Complete on 24 July 2026. All 23 station foundations are finished and all 23 stations are set, anchored and welded on them. Welding procedure approved 21 July.",
      "why": "source note names the installing subcontractor"
    },
    "Substation (overall)": {
      "why": "Owner wording for the substation rows (Jose, Sep 28)",
      "note": "The substation civil scope is complete. The pad, the main and small equipment foundations and the O&M building all closed earlier in the year, and the final rock layers in the yard closed on 13 October, which is what allowed the grounding test to proceed.",
      "done": 100,
      "status": "Complete"
    },
    "Bulk earthworks — cut and fill": {
      "done": 100,
      "status": "Complete",
      "note": "Complete on 17 July 2026 across the whole project. Confirmed again on the 5 August civil control sheet at 100%, with the full quantity executed.",
      "why": "source note was fully redacted by the subcontractor-name rule"
    },
    "Substation — pad": {
      "done": 100,
      "status": "Complete",
      "note": "Complete (5 January to 20 May 2026).",
      "why": "row rendered ACTIVE at 100% against its own note"
    },
    "Substation — main equipment foundations": {
      "why": "Owner wording for the substation rows (Jose, Sep 28)",
      "note": "Complete on 10 July 2026."
    },
    "Substation — small equipment foundations": {
      "why": "Owner wording for the substation rows (Jose, Sep 28)",
      "note": "Complete on 6 August 2026, the last substation foundation line to close."
    },
    "Substation — O&M building": {
      "why": "Owner wording for the substation rows (Jose, Sep 28)",
      "note": "Complete (10 to 11 July 2026)."
    },
    "Sediment basins / environmental controls": {
      "done": 100,
      "status": "Complete",
      "note": "Construction complete. The sediment basins and environmental controls were built and closed out across all areas.",
      "why": "construction closed; pond cleaning, maintenance and Area F seeding are non-construction and belong in the statement, not on this row"
    }
  },
  "workforce": {
    "basis": "Manhours are the EHS-reported total to 15 October. Personnel on site is the average per working day derived from the manhours; the site headcount board has not been issued since 17 September.",
    "tiles": [
      {
        "label": "Personnel on site",
        "value": "59",
        "note": "Average per working day across Oct 23, 2026 to Oct 31, 2026, derived from the reported manhours. The site headcount board has not been issued since September."
      },
      {
        "label": "Peak headcount",
        "value": "258",
        "note": "Highest headcount on site to date (August 11)."
      },
      {
        "label": "Average headcount",
        "value": "201",
        "note": "Mean headcount across the construction period to date."
      },
      {
        "label": "Manhours to date",
        "value": "250,323",
        "note": "Total manhours worked without a recordable incident, as reported by EHS on Oct 31, 2026."
      },
      {
        "label": "Recordable incident rate",
        "value": "0.00",
        "note": "Recordable cases per 200,000 manhours. Zero recordable incidents across all hours worked."
      }
    ],
    "headcount": [],
    "manhours": [
      {
        "d": "Aug 24",
        "c": 163438
      },
      {
        "d": "Aug 27",
        "c": 165986.8
      },
      {
        "d": "Sep 8",
        "c": 186351.6
      },
      {
        "d": "Sep 9",
        "c": 189206.1
      },
      {
        "d": "Sep 15",
        "c": 199425.6
      },
      {
        "d": "Sep 17",
        "c": 203862.6
      },
      {
        "d": "Oct 5",
        "c": 231471
      },
      {
        "d": "Oct 15",
        "c": 239337
      },
      {
        "d": "Oct 23",
        "c": 246745
      },
      {
        "d": "Oct 31",
        "c": 250323
      }
    ]
  },
  "electricalByCircuit": {
    "asOf": "December 7, 2026",
    "basis": "Executed through . Harness in assemblies; cable in feet; disconnect boxes and medium-voltage junction boxes in units; terminations in count. Production not yet placed on a circuit is carried on its own line and included in the project totals.",
    "rows": [
      {
        "circuit": "Circuit 11A",
        "harness": {
          "done": 1168,
          "scope": 1117
        },
        "homerun": {
          "done": 60675,
          "scope": 60075
        },
        "trunk": {
          "done": 9249,
          "scope": 8723
        },
        "boxes": {
          "done": 92,
          "scope": 92
        },
        "mvJb": {
          "done": 5,
          "scope": 5
        },
        "mvTerm": {
          "done": 24,
          "scope": 24
        },
        "lvInv": {
          "done": 186,
          "scope": 186
        },
        "lvBox": {
          "done": 372,
          "scope": 372
        }
      },
      {
        "circuit": "Circuit 11B",
        "harness": {
          "done": 1292,
          "scope": 1292
        },
        "homerun": {
          "done": 53565,
          "scope": 53456
        },
        "trunk": {
          "done": 14248,
          "scope": 10409
        },
        "boxes": {
          "done": 110,
          "scope": 110
        },
        "mvJb": {
          "done": 6,
          "scope": 6
        },
        "mvTerm": {
          "done": 30,
          "scope": 30
        },
        "lvInv": {
          "done": 220,
          "scope": 220
        },
        "lvBox": {
          "done": 440,
          "scope": 440
        }
      },
      {
        "circuit": "Circuit 12A",
        "harness": {
          "done": 1258,
          "scope": 1258
        },
        "homerun": {
          "done": 65846,
          "scope": 65846
        },
        "trunk": {
          "done": 10274,
          "scope": 10274
        },
        "boxes": {
          "done": 110,
          "scope": 110
        },
        "mvJb": {
          "done": 7,
          "scope": 7
        },
        "mvTerm": {
          "done": 30,
          "scope": 30
        },
        "lvInv": {
          "done": 220,
          "scope": 220
        },
        "lvBox": {
          "done": 440,
          "scope": 440
        }
      },
      {
        "circuit": "Circuit 12B",
        "harness": {
          "done": 621,
          "scope": 1340
        },
        "homerun": {
          "done": 34132.5,
          "scope": 55488
        },
        "trunk": {
          "done": 9210.9,
          "scope": 10907
        },
        "boxes": {
          "done": 106,
          "scope": 107
        },
        "mvJb": {
          "done": 5,
          "scope": 5
        },
        "mvTerm": {
          "done": 30,
          "scope": 30
        },
        "lvInv": {
          "done": 0,
          "scope": 212
        },
        "lvBox": {
          "done": 0,
          "scope": 424
        }
      }
    ],
    "unallocated": {
      "harness": 40,
      "homerun": 0,
      "trunk": 564,
      "boxes": 0,
      "mvJb": 0,
      "mvTerm": 0
    },
    "project": {
      "harness": {
        "done": 4379,
        "scope": 5007
      },
      "homerun": {
        "done": 214218.5,
        "scope": 229435
      },
      "trunk": {
        "done": 43545.9,
        "scope": 40313
      },
      "boxes": {
        "done": 418,
        "scope": 419
      },
      "mvJb": {
        "done": 23,
        "scope": 23
      },
      "mvTerm": {
        "done": 114,
        "scope": 114
      },
      "mvTermAll": {
        "done": 264,
        "scope": 264
      },
      "lvInv": {
        "done": 626,
        "scope": 838
      },
      "lvBox": {
        "done": 1252,
        "scope": 1676
      }
    }
  },
  "testing": {
    "headline": "PV plant and substation test status",
    "basis": "Figures are recorded test documentation, not electrical acceptance. A test without a record is not established either way.",
    "pv": [
      {
        "test": "Polarity and continuity (Vdc)",
        "scope": "419 combiner boxes",
        "done": "400",
        "status": "In progress - 95 per cent"
      },
      {
        "test": "Grounding resistance",
        "scope": "23 inverters",
        "done": "20",
        "status": "In progress"
      },
      {
        "test": "Grounding continuity",
        "scope": "23 inverters",
        "done": "18",
        "status": "In progress"
      },
      {
        "test": "Very low frequency",
        "scope": "4 circuits",
        "done": "4",
        "status": "Recorded on all four circuits"
      },
      {
        "test": "Fibre-optic testing",
        "scope": "4 circuits",
        "done": "4",
        "status": "Recorded on all four circuits"
      },
      {
        "test": "Inverter precommissioning inspection",
        "scope": "23 inverters",
        "done": "20",
        "status": "In progress"
      },
      {
        "test": "Inverter communication loop",
        "scope": "23 inverters",
        "done": "23",
        "status": "Recorded on all stations"
      },
      {
        "test": "Current-voltage curve sampling",
        "scope": "479 string samples",
        "done": "316",
        "status": "In progress"
      }
    ],
    "set": [
      {
        "test": "Substation test programme",
        "scope": "74 tests",
        "done": "74",
        "status": "Executed in full; evidence packages being compiled"
      }
    ],
    "note": "By circuit, polarity and continuity records stand at 92 of 92 on circuit 11A, 110 of 110 on 11B, 109 of 110 on 12A and 89 of 107 on 12B; current-voltage sampling at 149 of 152, 110 of 110, 57 of 110 and 0 of 107. Figures are taken from the commissioning portal at its cut of 12 November and are documentary coverage, not electrical acceptance."
  },
  "siteResources": {
    "asOf": "December 7, 2026",
    "headline": "Site resources as of December 7, 2026",
    "tiles": [
      {
        "label": "Project personnel on site",
        "value": "8",
        "note": "Assigned to the project full time, on site daily from 8:00 AM to 4:00 PM."
      },
      {
        "label": "Stormwater inspections",
        "value": "Weekly",
        "note": "Independent environmental consultant; latest inspection December 1, 2026."
      }
    ],
    "activities": [
      "Collection of low-voltage cable reels and removal of surplus cable",
      "Spare-parts inventory for handover",
      "Palletizing of non-installed modules for removal and recycling",
      "Erosion and sediment control (BMP) maintenance",
      "Street sweeping at the site access points",
      "General site cleanup"
    ],
    "equipment": [
      "2 generators",
      "2 utility vehicles",
      "1 telehandler with sweeper attachment",
      "Site office, safety trailer and Owner site office",
      "2 material trailers",
      "3 restroom units"
    ],
    "swppp": {
      "basis": "Soil erosion and sedimentation inspections of the PV plant and substation are carried out weekly by an independent environmental consultant. Each report is filed in the project document system and is available to the Owner on request.",
      "dates": "Inspections since October: Oct 1, 6, 13, 22 and 29; Nov 5, 12, 19 and 24; Dec 1.",
      "latest": [
        "Sediment track-out at the 50th Ave access points: street sweeping continues.",
        "Silt fence down in Areas A and C: both areas are stabilized; the fence is to be removed.",
        "Minor gully erosion in Area B near the access road: to be regraded with erosion controls.",
        "Substation driveway: stabilization to be completed.",
        "Area F silt fence reported well maintained."
      ],
      "closeout": "Final stabilization, and with it the Notice of Termination, follows vegetation establishment in spring; weekly inspections and BMP maintenance continue until then."
    }
  }
};
