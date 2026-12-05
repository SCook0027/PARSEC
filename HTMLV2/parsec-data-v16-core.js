/* PARSEC data pack v16 — procedure, skills, background skills, healing and shared tables. */
window.PARSEC_DATA = Object.assign(window.PARSEC_DATA || {},
{
  "meta": {
    "title": "PARSEC HTML Character Builder tables",
    "extracted": "2026-11-24",
    "spec": "parsec-chargen/html-tool-spec/SPEC.md",
    "note": "v15 data pack",
    "currentYear": 2342,
    "v9": "v9 (2026-11-25): R-434 Academic Student (SU...) entries dropped; R-435/R-436 career prerequisite names corrected (C-435 Parts A and B, 79 cells); 15 OPEN cells unchanged; R-433 on Background Event career-roll effects.",
    "v10": "v10 (2026-11-25): R-438 Lunarite 46-50 Child of choice; R-439/R-440 Academics Parent + best Child; R-441 Academic Student 3 general + 2 Academics per term; term event before skill spend (REVISIONS 60).",
    "v11": "v11 (2026-11-25): R-442 Academic Student promo-score skill; item 62 Back + clickable term consults; C-443/R-028 Electronics (Comms) and (Sensors) superseded, Comms & Sensors canon (Vaacci 81-85 stays OPEN); R-443 Starship Technician TOS 0; omitted disciplines listed with reason; R-445 Engineer/Industrial/Surveyor use Technical Career Event; event-table typo/gap/name fixes; R-444 Power Systems Engineer TOS 0; R-447 Navy specialty first rungs TOS 0; R-448 Bridge Rating and Station-Keeping Rating TOS 0; R-450 Marine Recruit TOS 0 (SOC blank). Undesigned rungs from R-446 and R-449 were not added.",
    "builderVersion": "v13.1",
    "pack": "parsec-data-v13",
    "v12": "v12 (2026-11-26): items 70-84 and 85. External data pack (parsec-data-v12.js) so careers, rungs, event tables, and origins can be edited without an app rebuild. R-451 Navy Enlisted Events; R-452 event-table mappings; R-453 Power path; R-454 Junior Medic and Medic TOS 2; R-455 Cutter Captain TOS 5; R-456 Clinician; R-457 Governance.",
    "v13": "v13 (2026-11-27): items 86-90; R-458 Drifter Pay; R-459–R-465 Navy (Enlisted) path; Navy (Officer) career-string split only; R-464 titles register; item 88 one Student term per rung; item 89 military service benefit (proposal, C-458 not separately recorded as a ruling); item 90 background-revision confirmation.",
    "v14": "v14 (2026-11-27): data split into per-domain JSON-in-JS files (item 94); R-466 Parent+sum of Children; R-467 event promotion.",
    "version": "v16",
    "built": "2026-12-04",
    "builtAt": "2026-12-05"
  },
  "homePolityByOrigin": {
    "Helios Core": "HCL",
    "Helium Skimmer": "HCL",
    "Lunarite": "IPC",
    "True Human": "OEA",
    "Kuiper Exile": "HCL",
    "Vaacci": "CRC",
    "Forge-Born": "IPC",
    "Venusian": "IPC"
  },
  "homePolityRuling": "R-426",
  "interplanetaryCareers": {
    "rulings": [
      "R-427",
      "R-428",
      "R-426"
    ],
    "tocNote": "TOC is the Treaty of Charon, not a polity (R-427). It exists as a Child of Administration and of Advocacy.",
    "careers": [
      {
        "career": "Cutter",
        "note": "R-427 names Cutter (Captain). No other Cutter rung currently lists Administration or Advocacy."
      },
      {
        "career": "Surveyor"
      },
      {
        "career": "Blue Choir",
        "note": "R-427 names Blue Choir (Cantor). No other Blue Choir rung currently lists Administration or Advocacy."
      },
      {
        "career": "Merchant Marine"
      },
      {
        "career": "Miner"
      },
      {
        "career": "Corporate",
        "disciplines": [
          "Executive",
          "Seat Aspirant",
          "CEO"
        ],
        "note": "R-427 is Corporate (Executive to CEO). FNG and Broker keep R-019."
      },
      {
        "career": "Counselor",
        "sourceName": "Councilor",
        "note": "The 655566 extract stores this career as Counselor; R-427 says Councilor. The rule is applied to the extracted career."
      },
      {
        "career": "Vault Keeper",
        "exceptDisciplines": [
          "Vault Mediator"
        ],
        "note": "Vault Mediator's three-polity Advocacy list is parked (R-427 reading 3, R-428)."
      }
    ],
    "retiredScoring": "R-492: the R-428 pairing and home-or-TOC limit are retired on every R-427 career. Administration and Advocacy (Any) or bare cells are Parent plus every polity Child, summed (R-466)."
  },
  "procedure": {
    "currentYear": 2342,
    "currentYearStatus": "canon",
    "currentYearSource": "Lore chronology / step-outline.md; p00",
    "termLengthYears": 2,
    "termLengthRuling": "R-003",
    "startAge": 18,
    "startAgeStatus": "proposal",
    "startAgeRuling": "R-303",
    "startAgeNote": "Treat 18 as the working start age, still labelled [P] in the UI, until Tully drops the flag. Aging checks are removed for now (R-318).",
    "redosBudget": 3,
    "redosSource": "c96ed6 as cited in methodology/step-outline.md; R-291, R-292, R-293, R-294",
    "skillPointCost": 1,
    "skillPointCostRuling": "R-277, R-317",
    "originSkillsFree": true,
    "originSkillsRuling": "R-282",
    "backgroundChildCap": 2,
    "backgroundChildCapRuling": "R-302, R-310",
    "backgroundPicksFormula": "3 + DIS MN",
    "backgroundPicksSource": "untitled_7d2c03.txt; mechanics file common rules",
    "careerPointsPerTerm": {
      "value": 2,
      "status": "proposal",
      "ruling": "R-298",
      "note": "2 [P] points per term, plus 1 [P] per promotion that term, Children only."
    },
    "careerPointsPerPromotion": {
      "value": 1,
      "status": "proposal",
      "ruling": "R-298"
    },
    "trainedChildModPerRank": 10,
    "trainedChildModRuling": "R-012 addendum 3",
    "parentModPerParentRank": 5,
    "parentModPerChildRankSpillover": 2,
    "parentModRuling": "R-012, R-284",
    "unlearnedChildParentRankBonus": 10,
    "unlearnedChildSiblingRankBonus": 5,
    "unlearnedChildCap": 0,
    "unlearnedChildRuling": "R-284",
    "doNotImplementISS064": true,
    "carFormula": "(1d100 × OAM) − CD + event modifier",
    "carRulings": [
      "R-297",
      "R-324",
      "R-404"
    ],
    "oamMax": 2,
    "carFailBelow": 6,
    "carHired": 6,
    "carPromotionScore": "(1d100 × OAM) + event modifier",
    "carPromotionThreshold": 86,
    "carPromotionRuling": "R-404",
    "carHiredAndPromoted": 86,
    "firstTermBlocksCarPromotion": true,
    "firstTermBarRuling": "R-373; 655566 Procedure 4; confirmed R-404",
    "eventModifierPlacement": "flat amount on the final CAR; OAM does not scale it (R-324). Carries to the next application even in a new Career or Discipline (R-375). The same flat modifier counts toward the R-404 promotion score.",
    "fimi": {
      "perRankShort": -5,
      "max": -20,
      "status": "canon",
      "sumAcrossAllPrereqs": true,
      "rulings": [
        "R-405",
        "R-371",
        "R-372"
      ],
      "cancelsOVQ": true,
      "supersedes": "R-295"
    },
    "ovq": {
      "perPointOver": 5,
      "max": 20,
      "status": "proposal",
      "rulings": [
        "R-367",
        "R-368",
        "R-372"
      ]
    },
    "payTierPercent": 10,
    "payTierRuling": "R-406, R-407",
    "academicStudentPoints": {
      "general": 2,
      "academicsChildren": 2,
      "ruling": "R-403"
    },
    "savingsRoll": {
      "formula": "R = 1d100 + DIS MP",
      "positivePayPercent": "(50 + R)% of Pay",
      "negativePayPercent": "(150 - R)% of the negative Pay",
      "payZeroStaysZero": true,
      "floorPercent": 0,
      "eventMultipliesAfter": true,
      "rulings": [
        "R-408",
        "R-409"
      ]
    },
    "historic": {
      "threshold": "modified result below 5 or above 95 (R-308 wording, confirmed R-343)",
      "backgroundUnmodified": "natural 01-04 and 96-100 (R-343, R-344)",
      "careerModified": true,
      "notOnCAR": true,
      "ruling": "R-344"
    },
    "payCurrency": "scrip",
    "rpbPercentPerRank": 10,
    "rpbRuling": "R-406, R-407 (was R-299; additive +10% per tier above 1, none at Pay ≤ 0)",
    "healing": {
      "healableFraction": 0.9,
      "permanentFraction": 0.1,
      "costPerPoint": 1000,
      "skilledMedbayCostPerPoint": 330,
      "rounding": "against the Operator",
      "covers": "physical and mental attributes but not SOC",
      "noSelfTreatment": true,
      "notForBlueDisciplineDamage": true,
      "rulings": [
        "R-376",
        "R-377",
        "R-378",
        "R-379",
        "R-380",
        "R-381",
        "R-382",
        "R-383",
        "R-384",
        "R-385",
        "R-386",
        "R-387",
        "R-388",
        "R-273"
      ],
      "edgeReadingsTbd": "whether 1 point lost heals 0; whether 90/10 is computed per loss or pooled. Do not hard-code as canon."
    },
    "visionCap": 360,
    "visionCapStatus": "design input, not a ruling",
    "visionSource": "p01",
    "archetypes": [
      "Bridge Officer",
      "Command",
      "Engineer",
      "Explorer",
      "Mechanic",
      "Medic",
      "Prospector",
      "Scientist",
      "Scoundrel",
      "Security Expert",
      "Trader",
      "Warp specialist (The Blue)",
      "Weapons Expert"
    ],
    "clusters": [
      "Command & Bridge",
      "Technical / Systems",
      "Exploration & Field",
      "Combat & Security",
      "Medical & Support",
      "Economic / Gray-area",
      "Warp / Blue specialist"
    ],
    "doNotUseUniversityBootstrap": true,
    "universityDroppedRulings": [
      "R-004",
      "R-296",
      "R-339 item 2"
    ],
    "academicStudentIsCareer": true,
    "legionnaireGuard": {
      "noSkills": true,
      "socMin": 30,
      "ruling": "R-315"
    },
    "kasimirOnlyDoNotGeneralize": [
      "R-389",
      "R-390",
      "R-391",
      "R-393",
      "R-395"
    ]
  },
  "statModifierTable": {
    "bands": [
      {
        "rangeRaw": "16-25",
        "lo": 16,
        "hi": 25,
        "mp": -20,
        "mn": -4,
        "allies": 1,
        "enemies": 2,
        "status": "canon",
        "source": "untitled_32be98.txt l.51",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "26-35",
        "lo": 26,
        "hi": 35,
        "mp": -15,
        "mn": -3,
        "allies": 0,
        "enemies": 1,
        "status": "canon",
        "source": "untitled_32be98.txt l.52",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "36-45",
        "lo": 36,
        "hi": 45,
        "mp": -10,
        "mn": -2,
        "allies": 0,
        "enemies": 1,
        "status": "canon",
        "source": "untitled_32be98.txt l.53",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "46-55",
        "lo": 46,
        "hi": 55,
        "mp": -5,
        "mn": -1,
        "allies": 0,
        "enemies": 0,
        "status": "canon",
        "source": "untitled_32be98.txt l.54",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "56-65",
        "lo": 56,
        "hi": 65,
        "mp": 0,
        "mn": 0,
        "allies": 0,
        "enemies": 0,
        "status": "canon",
        "source": "untitled_32be98.txt l.55",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "66-75",
        "lo": 66,
        "hi": 75,
        "mp": 5,
        "mn": 1,
        "allies": 0,
        "enemies": 0,
        "status": "canon",
        "source": "untitled_32be98.txt l.56",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "76-85",
        "lo": 76,
        "hi": 85,
        "mp": 10,
        "mn": 2,
        "allies": 1,
        "enemies": 0,
        "status": "canon",
        "source": "untitled_32be98.txt l.57",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "86-95",
        "lo": 86,
        "hi": 95,
        "mp": 15,
        "mn": 3,
        "allies": 1,
        "enemies": 0,
        "status": "canon",
        "source": "untitled_32be98.txt l.58",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "96-105",
        "lo": 96,
        "hi": 105,
        "mp": 20,
        "mn": 4,
        "allies": 2,
        "enemies": 1,
        "status": "canon",
        "source": "untitled_32be98.txt l.59",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "106-115",
        "lo": 106,
        "hi": 115,
        "mp": 25,
        "mn": 5,
        "allies": 2,
        "enemies": 1,
        "status": "canon",
        "source": "untitled_32be98.txt l.60",
        "rulings": [
          "R-304",
          "R-299"
        ]
      },
      {
        "rangeRaw": "116-125",
        "lo": 116,
        "hi": 125,
        "mp": 30,
        "mn": 6,
        "allies": 3,
        "enemies": 1,
        "status": "canon",
        "source": "untitled_32be98.txt l.61",
        "rulings": [
          "R-304",
          "R-299"
        ]
      }
    ],
    "bottomRowsSource": [
      {
        "rangeRaw": "-14-5",
        "lo": -14,
        "hi": 5,
        "mp": -50,
        "mn": -5,
        "allies": 2,
        "enemies": 3,
        "status": "tbd",
        "source": "untitled_32be98.txt l.48",
        "note": "Garbled or unconfirmed bottom rows (R-304). Do not use as canon. Administrator may enter MP/MN."
      },
      {
        "rangeRaw": "-4-5",
        "lo": -4,
        "hi": 5,
        "mp": -40,
        "mn": -6,
        "allies": 1,
        "enemies": 3,
        "status": "tbd",
        "source": "untitled_32be98.txt l.49",
        "note": "Garbled or unconfirmed bottom rows (R-304). Do not use as canon. Administrator may enter MP/MN."
      },
      {
        "rangeRaw": "6-15",
        "lo": 6,
        "hi": 15,
        "mp": -30,
        "mn": -5,
        "allies": 1,
        "enemies": 2,
        "status": "tbd",
        "source": "untitled_32be98.txt l.50",
        "note": "Garbled or unconfirmed bottom rows (R-304). Do not use as canon. Administrator may enter MP/MN."
      }
    ],
    "above125": {
      "status": "tbd",
      "note": "What a stat above 125 reads is TBD (R-392). Administrator enters MP/MN.",
      "rulings": [
        "R-392"
      ]
    },
    "below16": {
      "status": "tbd",
      "note": "Stats of 15 or less (or negative): R-304 approved fixing garbled rows, but the Rules Lawyer three-row reading is not confirmed. Administrator enters MP/MN.",
      "rulings": [
        "R-304"
      ]
    },
    "source": "parsec-rules/text/untitled_32be98.txt"
  },
  "skills": [
    {
      "name": "Academics",
      "type": "General (header has no type label; it has Disciplines, so General per l.14-15)",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "EDU",
      "costU": "4",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-013 (scope: the written word; Economics and Strategic Planning added; Strategic Planning replaces Strategy and Tactics); R-014 (compound action example); R-017 and R-029 (teaching and papers downtime). The full write-up in P-004 is still Proposal — Not Approved.",
      "rulings": [
        "R-013",
        "R-014",
        "R-017",
        "R-029"
      ],
      "children": [
        {
          "name": "Art & Culture",
          "fullName": "Academics (Art & Culture)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "History",
          "fullName": "Academics (History)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Science",
          "fullName": "Academics (Science)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Strategic Planning",
          "fullName": "Academics (Strategic Planning)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Renamed — R-013",
          "status": "canon"
        },
        {
          "name": "Economics",
          "fullName": "Academics (Economics)",
          "grade": "TBD (P-004 proposes Average — Proposal, Not Approved)",
          "nonProf": "TBD (P-004 proposes -20)",
          "nonProfValue": -4,
          "stat": "TBD",
          "costU": "TBD",
          "tag": "Added — R-013",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Administration",
      "type": "General (header has no type label; it has Disciplines, so General per l.14-15)",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "Source: EDU\nRuled: INT / EDU (R-019; R-043: EDU for take-50 or prepared work, INT for rolled checks)",
      "costU": "4",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-019 (stat, polity disciplines, uses, clerk pay, cargo documentation), R-030 (overview write-up and forged papers), R-043 (EDU for planned work, INT for rolled checks).",
      "rulings": [
        "R-019",
        "R-030",
        "R-043"
      ],
      "children": [
        {
          "name": "CRC",
          "fullName": "Administration (CRC)",
          "grade": "Simple",
          "nonProf": "-10 (header)\nSkill List: see note — Disputed",
          "nonProfValue": -10,
          "stat": "TBD in Skill List (blank); skill-wide INT / EDU per R-019, R-043",
          "costU": "4 (Skill List row mislabelled IPC, l.1253) — Disputed",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "HCL",
          "fullName": "Administration (HCL)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "TBD in Skill List (blank); skill-wide INT / EDU per R-019, R-043",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "IPC",
          "fullName": "Administration (IPC)",
          "grade": "Complex",
          "nonProf": "-30 (header)\nSkill List: see note — Disputed",
          "nonProfValue": -30,
          "stat": "TBD in Skill List (blank); skill-wide INT / EDU per R-019, R-043",
          "costU": "4 (from the unlabelled row \"7\", l.1250) — Disputed",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "OEA",
          "fullName": "Administration (OEA)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "TBD in Skill List (blank); skill-wide INT / EDU per R-019, R-043",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "TOC",
          "fullName": "Administration (TOC)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "TBD in Skill List (blank); skill-wide INT / EDU per R-019, R-043",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Advocacy",
      "type": "General (header has no type label; it has Disciplines, so General per l.14-15)",
      "grade": "Average",
      "nonProf": "-20 (header); Skill List blank",
      "nonProfValue": -20,
      "stat": "Source: TBD (Skill List blank)\nRuled: EDU for case preparation (take 50) / CHR for live argument (R-020)",
      "costU": "4",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-020 (stats, case resolution, contracts, downtime) and addendum, R-031 (cross-polity half ranks; CRC host-clan rule), R-037 (Charon Appeals Court uses Advocacy (TOC)).",
      "rulings": [
        "R-020",
        "R-031",
        "R-037"
      ],
      "children": [
        {
          "name": "HCL",
          "fullName": "Advocacy (HCL)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "IPC",
          "fullName": "Advocacy (IPC)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "CRC",
          "fullName": "Advocacy (CRC)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "CHR",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "OEA",
          "fullName": "Advocacy (OEA)",
          "grade": "Average",
          "nonProf": "-20 (header) / -30 (Skill List) — Disputed",
          "nonProfValue": -20,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "TOC",
          "fullName": "Advocacy (TOC)",
          "grade": "Average",
          "nonProf": "-20 (header) / -25 (Skill List) — Disputed",
          "nonProfValue": -20,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Artistry",
      "type": "General (header has no type label; it has Disciplines, so General per l.14-15)",
      "grade": "Average",
      "nonProf": "-20 (header); Skill List blank",
      "nonProfValue": -20,
      "stat": "**TBD** (Skill List blank)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-021 (stats; Performance renamed Entertaining), R-022 (seven disciplines replace the source list; P-008 approved), R-023 (audience tastes), R-032 (finished works are rolled).",
      "rulings": [
        "R-021",
        "R-022",
        "R-023",
        "R-032"
      ],
      "children": [
        {
          "name": "Dance",
          "fullName": "Artistry (Dance)",
          "grade": "Average",
          "nonProf": "-20 (header) / -25 (Skill List) — Disputed\nRuled: -20 (R-022 / P-008: all Average -20)",
          "nonProfValue": -20,
          "stat": "Source: AGI\nRuled: AGI (R-021)",
          "costU": "2",
          "tag": "",
          "status": "canon"
        },
        {
          "name": "Digital",
          "fullName": "Artistry (Digital)",
          "grade": "Average",
          "nonProf": "-20 (header) / -25 (Skill List) — Disputed",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "2",
          "tag": "Superseded — R-022 (shown for reference)",
          "status": "superseded"
        },
        {
          "name": "Instrument",
          "fullName": "Artistry (Instrument)",
          "grade": "Average",
          "nonProf": "-20 (header) / -35 (Skill List) — Disputed",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "2",
          "tag": "Superseded — R-022 (shown for reference)",
          "status": "superseded"
        },
        {
          "name": "Entertaining",
          "fullName": "Artistry (Entertaining)",
          "grade": "Average",
          "nonProf": "-20 (header) / -25 (Skill List) — Disputed\nRuled: -20 (R-022 / P-008)",
          "nonProfValue": -20,
          "stat": "Source: CHR\nRuled: CHR (R-021)",
          "costU": "2",
          "tag": "Renamed from Performance — R-021, R-022",
          "status": "canon"
        },
        {
          "name": "Sculpture",
          "fullName": "Artistry (Sculpture)",
          "grade": "Average",
          "nonProf": "-20 (header) / -25 (Skill List) — Disputed",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "2",
          "tag": "Superseded — R-022 (shown for reference)",
          "status": "superseded"
        },
        {
          "name": "Craft",
          "fullName": "Artistry (Craft)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "TBD",
          "tag": "Added — R-022 (P-008)",
          "status": "tbd"
        },
        {
          "name": "Immersive",
          "fullName": "Artistry (Immersive)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "TBD",
          "tag": "Added — R-022 (P-008)",
          "status": "tbd"
        },
        {
          "name": "Music",
          "fullName": "Artistry (Music)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX (CHR for singing)",
          "costU": "TBD",
          "tag": "Added — R-022 (P-008)",
          "status": "tbd"
        },
        {
          "name": "Visual",
          "fullName": "Artistry (Visual)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "TBD",
          "tag": "Added — R-022 (P-008)",
          "status": "tbd"
        },
        {
          "name": "Writing",
          "fullName": "Artistry (Writing)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "TBD",
          "tag": "Added — R-022 (P-008)",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Athletics",
      "type": "General Skill",
      "grade": "Complex",
      "nonProf": "-30",
      "nonProfValue": -30,
      "stat": "**TBD** (Skill List blank)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-009 (Athletics expanded to physical prowess; Agility, Strength, Vitality and Zero-G added; P-003 approved), R-225 (Vacblade and Crimson Brawl resolved as opposed bouts with the sport skill as an Assist).",
      "rulings": [
        "R-009",
        "R-225"
      ],
      "children": [
        {
          "name": "Crimson Brawl",
          "fullName": "Athletics (Crimson Brawl)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "TBD (Skill List blank)",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Plasma Torch",
          "fullName": "Athletics (Plasma Torch)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "TBD (Skill List blank)",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Vacblade Duel",
          "fullName": "Athletics (Vacblade Duel)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "TBD (Skill List blank)",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Agility",
          "fullName": "Athletics (Agility)",
          "grade": "TBD",
          "nonProf": "TBD",
          "nonProfValue": null,
          "stat": "AGI (usual, P-003)",
          "costU": "TBD",
          "tag": "Added — R-009 (P-003)",
          "status": "tbd"
        },
        {
          "name": "Strength",
          "fullName": "Athletics (Strength)",
          "grade": "TBD",
          "nonProf": "TBD",
          "nonProfValue": null,
          "stat": "STR (usual, P-003)",
          "costU": "TBD",
          "tag": "Added — R-009 (P-003)",
          "status": "tbd"
        },
        {
          "name": "Vitality",
          "fullName": "Athletics (Vitality)",
          "grade": "TBD",
          "nonProf": "TBD",
          "nonProfValue": null,
          "stat": "VIT (usual, P-003)",
          "costU": "TBD",
          "tag": "Added — R-009 (P-003)",
          "status": "tbd"
        },
        {
          "name": "Zero-G",
          "fullName": "Athletics (Zero-G)",
          "grade": "TBD",
          "nonProf": "-30 untrained (R-009, for Drift Wings use)",
          "nonProfValue": -30,
          "stat": "TBD",
          "costU": "TBD",
          "tag": "Added — R-009 (P-003)",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Beastcraft",
      "type": "Standalone",
      "grade": "Complex",
      "nonProf": "-30",
      "nonProfValue": -30,
      "stat": "CHR",
      "costU": "**TBD** (Skill List blank)",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-024 (left as written; not available in the starting setting). Excluded from background picks (R-024, not in the starting setting).",
      "rulings": [
        "R-024"
      ],
      "children": [],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": true,
      "removed": false
    },
    {
      "name": "Carouse",
      "type": "Standalone",
      "grade": "Simple",
      "nonProf": "-10 (header) / -15 (Skill List) — **Disputed**",
      "nonProfValue": -10,
      "stat": "CHR",
      "costU": "**TBD** (Skill List blank)",
      "status": "removed",
      "statusLabel": "Tully-Approved Canon — skill REMOVED",
      "statusNote": "R-025 (Carouse skill removed, 2026-10-30). Excluded (R-025, removed).",
      "rulings": [
        "R-025"
      ],
      "children": [],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": true
    },
    {
      "name": "Demolition",
      "type": "Standalone (source) → General Skill (R-026)",
      "grade": "Complex",
      "nonProf": "-30",
      "nonProfValue": -30,
      "stat": "Source: INT\nRuled: INT / EDU (R-026; R-043)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-026 (becomes a General skill, Complex -30, INT, with Breaching, Excavation, Ordnance; full text P-009), R-033 and R-034 (overview and Explosives Action), R-043 (header INT / EDU).",
      "rulings": [
        "R-026",
        "R-033",
        "R-034",
        "R-043"
      ],
      "children": [
        {
          "name": "Breaching",
          "fullName": "Demolition (Breaching)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "TBD (skill header INT / EDU, R-043)",
          "costU": "TBD",
          "tag": "Added — R-026 (P-009)",
          "status": "tbd"
        },
        {
          "name": "Excavation",
          "fullName": "Demolition (Excavation)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "TBD (skill header INT / EDU, R-043)",
          "costU": "TBD",
          "tag": "Added — R-026 (P-009)",
          "status": "tbd"
        },
        {
          "name": "Ordnance",
          "fullName": "Demolition (Ordnance)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "TBD (skill header INT / EDU, R-043)",
          "costU": "TBD",
          "tag": "Added — R-026 (P-009)",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Drive",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "Source: TBD (Skill List blank)\nRuled: DEX (R-027)",
      "costU": "TBD (Skill List blank)",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-027 (stats, low-g rovers, automation note, chases) and amendment, R-035 (overview and Vehicle Operations).",
      "rulings": [
        "R-027",
        "R-035"
      ],
      "children": [
        {
          "name": "2-Wheel",
          "fullName": "Drive (2-Wheel)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: AGI\nRuled: AGI (R-027)",
          "costU": "TBD (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "4-Wheel",
          "fullName": "Drive (4-Wheel)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "Source: DEX\nRuled: DEX (R-027)",
          "costU": "TBD (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Tracked",
          "fullName": "Drive (Tracked)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "Source: DEX\nRuled: DEX (R-027)",
          "costU": "TBD (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Hover",
          "fullName": "Drive (Hover)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "Source: DEX\nRuled: DEX (R-027)",
          "costU": "TBD (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Electronics",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "INT",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-028 (Comms and Sensors merged), R-036 (Comms & Sensors overview, Computers P-013, Security P-010 slim approved), R-038 (Hardware overview), R-039 (Power removed), R-041 (Robotics P-015 approved), R-043 (Computers INT / EDU). C-443 (Comms and Sensors superseded; Comms & Sensors canon).",
      "rulings": [
        "R-028",
        "R-036",
        "R-038",
        "R-039",
        "R-041",
        "R-043",
        "C-443"
      ],
      "children": [
        {
          "name": "Comms",
          "fullName": "Electronics (Comms)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "INT",
          "costU": "4",
          "tag": "Superseded — merged into Electronics (Comms & Sensors) (R-028, C-443 F1; shown for reference)",
          "status": "superseded"
        },
        {
          "name": "Computers",
          "fullName": "Electronics (Computers)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "Source: INT\nRuled: INT / EDU (R-043)",
          "costU": "4",
          "tag": "Source; overview approved — R-036 (P-013)",
          "status": "canon"
        },
        {
          "name": "Hardware",
          "fullName": "Electronics (Hardware)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "4",
          "tag": "Source; overview approved — R-038",
          "status": "canon"
        },
        {
          "name": "Power",
          "fullName": "Electronics (Power)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "4",
          "tag": "Removed — R-039 (shown for reference)",
          "status": "superseded"
        },
        {
          "name": "Robotics",
          "fullName": "Electronics (Robotics)",
          "grade": "Complex",
          "nonProf": "-30 (header) / -20 (Skill List) — Disputed\nRuled: -30 (R-041 approves P-015, which states Complex -30)",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "4",
          "tag": "Source; approved — R-041 (P-015)",
          "status": "canon"
        },
        {
          "name": "Sensors",
          "fullName": "Electronics (Sensors)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "4",
          "tag": "Superseded — merged into Electronics (Comms & Sensors) (R-028, C-443 F2; shown for reference)",
          "status": "superseded"
        },
        {
          "name": "Comms & Sensors",
          "fullName": "Electronics (Comms & Sensors)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "4 [P]",
          "tag": "Canon merger — R-028, C-443 F3. Grade Average, −20, INT already match. Cost 4 is a [P] reading.",
          "status": "canon",
          "ruling": "C-443"
        },
        {
          "name": "Security",
          "fullName": "Electronics (Security)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "TBD",
          "tag": "Added — R-036 (P-010 slim)",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Engineering",
      "type": "General Skill",
      "grade": "Complex",
      "nonProf": "-30 (header); Skill List blank\nRuled: -30 (P-017, approved R-044)",
      "nonProfValue": -30,
      "stat": "Source: INT\nRuled: INT / EDU (R-042; P-017 approved R-044)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-044 (skill description and disciplines table, P-017; Engineering (Power) added), R-045 to R-048 (Power, Propulsion, Warp operations and write-ups), R-049 to R-059 (Habitat, Structural, Weapons, Chemical, Biomedical write-ups and operations).",
      "rulings": [
        "R-044",
        "R-045",
        "R-048",
        "R-049",
        "R-059"
      ],
      "children": [
        {
          "name": "Biomedical",
          "fullName": "Engineering (Biomedical)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "Source: INT\nRuled: INT / EDU (R-042)",
          "costU": "4",
          "tag": "Source; write-up approved — R-058",
          "status": "canon"
        },
        {
          "name": "Chemical",
          "fullName": "Engineering (Chemical)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "Source: INT\nRuled: INT / EDU (R-042)",
          "costU": "4",
          "tag": "Source; write-up approved — R-056",
          "status": "canon"
        },
        {
          "name": "Habitat",
          "fullName": "Engineering (Habitat)",
          "grade": "Advanced (source)\nRuled: Complex (R-049)",
          "nonProf": "-40\nRuled: -30 (R-049)",
          "nonProfValue": -40,
          "stat": "Source: INT\nRuled: INT / EDU (R-042)",
          "costU": "4",
          "tag": "Source; changed — R-049",
          "status": "canon"
        },
        {
          "name": "Propulsion",
          "fullName": "Engineering (Propulsion)",
          "grade": "Complex (source)\nRuled: Complex (R-046)",
          "nonProf": "-30 (header) / -40 (Skill List) — Disputed\nRuled: -30 (R-046)",
          "nonProfValue": -30,
          "stat": "Source: INT\nRuled: INT / EDU (R-042)",
          "costU": "4",
          "tag": "Source; write-up approved — R-046",
          "status": "canon"
        },
        {
          "name": "Structural",
          "fullName": "Engineering (Structural)",
          "grade": "Advanced (source)\nRuled: Complex (R-051)",
          "nonProf": "-40 (header) / -30 (Skill List) — Disputed\nRuled: -30 (R-051)",
          "nonProfValue": -40,
          "stat": "Source: INT\nRuled: INT / EDU (R-042)",
          "costU": "4",
          "tag": "Source; changed — R-051",
          "status": "canon"
        },
        {
          "name": "Warp",
          "fullName": "Engineering (Warp)",
          "grade": "Arduous",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "Source: INT\nRuled: INT / EDU (R-047)",
          "costU": "4",
          "tag": "Source; write-up approved — R-047",
          "status": "canon"
        },
        {
          "name": "Weapons",
          "fullName": "Engineering (Weapons)",
          "grade": "Advanced (source)\nRuled: Complex (R-054)",
          "nonProf": "-40\nRuled: -30 (R-054)",
          "nonProfValue": -40,
          "stat": "Source: INT\nRuled: INT / EDU (R-042)",
          "costU": "4",
          "tag": "Source; changed — R-054",
          "status": "canon"
        },
        {
          "name": "Power",
          "fullName": "Engineering (Power)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT / EDU (R-042)",
          "costU": "TBD",
          "tag": "Added — R-044",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Gambling",
      "type": "Standalone",
      "grade": "Simple",
      "nonProf": "-10",
      "nonProfValue": -10,
      "stat": "INT/CHR",
      "costU": "**TBD** (Skill List blank)",
      "status": "source",
      "statusLabel": "Source (Tully’s original text, not yet ruled)",
      "statusNote": "No ruling. Listed as still to do in REGISTRY.md (2026-11-15).",
      "rulings": [],
      "children": [],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Gunnery",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "Source: DEX/INT\nRuled: Follows the discipline it stands in for: DEX for Beam and Point Defense; INT for Capital, Kinetic and Dart Guidance (R-138)",
      "costU": "Source: TBD (Skill List blank)\nRuled: 2 (R-147)",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-123 to R-158 (attack resolution, stacking cap, Kinetic Weapons, darts, PD, costs, stat, range bands); P-037 approved as R-149.",
      "rulings": [
        "R-123",
        "R-158",
        "R-149"
      ],
      "children": [
        {
          "name": "Beam Weapons",
          "fullName": "Gunnery (Beam Weapons)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "Source: TBD (Skill List blank)\nRuled: 2 (R-136)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Capital Weapons",
          "fullName": "Gunnery (Capital Weapons)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "Source: TBD (Skill List blank)\nRuled: 2 (R-136)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Dart Guidance",
          "fullName": "Gunnery (Dart Guidance)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "Source: TBD (Skill List blank)\nRuled: 4 (R-136)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Point Defense",
          "fullName": "Gunnery (Point Defense)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "Source: TBD (Skill List blank)\nRuled: 2 (R-136)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Kinetic Weapons",
          "fullName": "Gunnery (Kinetic Weapons)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT (R-126)",
          "costU": "2 (R-136)",
          "tag": "Added — R-126",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Investigation",
      "type": "General Skill",
      "grade": "Complex",
      "nonProf": "-30",
      "nonProfValue": -30,
      "stat": "Source: INT\nRuled: INT when rolled; EDU for take 50, passives and case review (R-160)",
      "costU": "4",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-159 to R-178 (disciplines, stat, grade and cost, procedures); P-038 and P-012 Investigation approved as R-179.",
      "rulings": [
        "R-159",
        "R-178",
        "R-179"
      ],
      "children": [
        {
          "name": "Forensics",
          "fullName": "Investigation (Forensics)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT rolled / EDU planned (R-160)",
          "costU": "4 (R-161)",
          "tag": "Added — R-159",
          "status": "canon"
        },
        {
          "name": "Records",
          "fullName": "Investigation (Records)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT rolled / EDU planned (R-160)",
          "costU": "4 (R-161)",
          "tag": "Added — R-159",
          "status": "canon"
        },
        {
          "name": "Interview",
          "fullName": "Investigation (Interview)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT rolled / EDU planned (R-160)",
          "costU": "4 (R-161)",
          "tag": "Added — R-159",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Linguistics",
      "type": "Standalone",
      "grade": "Complex",
      "nonProf": "-30",
      "nonProfValue": -30,
      "stat": "Source: EDU/INT\nRuled: INT for live work / EDU for planned work (R-182)",
      "costU": "4",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-180 to R-192 (one common language, structure, stat, drift tiers, results, interpreting, codes); P-039 and P-012 Linguistics approved as R-193.",
      "rulings": [
        "R-180",
        "R-192",
        "R-193"
      ],
      "children": [],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Mechanic",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20 (header); Skill List blank\nRuled: -20 (R-064)",
      "nonProfValue": -20,
      "stat": "Source: INT\nRuled: INT for rolled checks / EDU for planned work; STR only for brute Hull & Frame work (R-062)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-061 (disciplines, Mechanic (Warp) added), R-062 (stat, general rank, Warp -30), R-063 to R-122 (repair rules); P-028 approved as R-064.",
      "rulings": [
        "R-061",
        "R-062",
        "R-063",
        "R-122",
        "R-064"
      ],
      "children": [
        {
          "name": "Environmental",
          "fullName": "Mechanic (Environmental)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: INT\nRuled: INT / EDU (R-062)",
          "costU": "2",
          "tag": "Source; approved — R-065 (P-029)",
          "status": "canon"
        },
        {
          "name": "Hull & Frame",
          "fullName": "Mechanic (Hull & Frame)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: STR\nRuled: INT / EDU; STR for brute work (R-062)",
          "costU": "2",
          "tag": "Source; approved — R-072 (P-031)",
          "status": "canon"
        },
        {
          "name": "Machinery",
          "fullName": "Mechanic (Machinery)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: INT\nRuled: INT / EDU (R-062)",
          "costU": "2",
          "tag": "Source; approved — R-074 (P-032)",
          "status": "canon"
        },
        {
          "name": "Power Systems",
          "fullName": "Mechanic (Power Systems)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: INT\nRuled: INT / EDU (R-062)",
          "costU": "2",
          "tag": "Source; approved — R-087 (P-033)",
          "status": "canon"
        },
        {
          "name": "Propulsion",
          "fullName": "Mechanic (Propulsion)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: INT\nRuled: INT / EDU (R-062)",
          "costU": "2",
          "tag": "Source; approved — R-094 (P-034)",
          "status": "canon"
        },
        {
          "name": "Weapons",
          "fullName": "Mechanic (Weapons)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: INT\nRuled: INT / EDU (R-062)",
          "costU": "2",
          "tag": "Source; approved — R-111 (P-036)",
          "status": "canon"
        },
        {
          "name": "Warp",
          "fullName": "Mechanic (Warp)",
          "grade": "Complex (R-064)",
          "nonProf": "-30 (R-062)",
          "nonProfValue": -30,
          "stat": "INT / EDU (R-062)",
          "costU": "TBD",
          "tag": "Added — R-061, R-062, R-064",
          "status": "tbd"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Medic",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "Source: EDU\nRuled: INT for live rolls / EDU for take 50 and planned work (R-195)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-194 (structure, grades, costs), R-195 (stat), R-196 to R-208 (procedures), R-209 (P-040 and P-012 Medic approved), R-210, R-211.",
      "rulings": [
        "R-194",
        "R-195",
        "R-196",
        "R-208",
        "R-209",
        "R-210",
        "R-211"
      ],
      "children": [
        {
          "name": "Doctor",
          "fullName": "Medic (Doctor)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "Source: EDU\nRuled: INT / EDU (R-195)",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "First Aid",
          "fullName": "Medic (First Aid)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "Source: EDU\nRuled: INT / EDU (R-195)",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Nurse",
          "fullName": "Medic (Nurse)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: EDU\nRuled: INT / EDU (R-195)",
          "costU": "3",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Surgeon",
          "fullName": "Medic (Surgeon)",
          "grade": "Advanced",
          "nonProf": "-40",
          "nonProfValue": -40,
          "stat": "Source: EDU\nRuled: INT / EDU (R-195)",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Triage",
          "fullName": "Medic (Triage)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: EDU\nRuled: INT / EDU (R-195)",
          "costU": "3",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Xenomedicine",
          "fullName": "Medic (Xenomedicine)",
          "grade": "Arduous",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "Source: EDU\nRuled: INT / EDU (R-195)",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Melee",
      "type": "General Skill",
      "grade": "Simple",
      "nonProf": "-10",
      "nonProfValue": -10,
      "stat": "Source: STR/DEX/AGI\nRuled: Follows the discipline it stands in for: Blade DEX, Blunt STR, Chain AGI, Zero-G AGI (R-216)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-212 to R-236 (maneuvers, costs, Zero-G name, stats, resolution, defense, holds, suits, Assists, sports); P-041 and P-012 Melee approved as R-237.",
      "rulings": [
        "R-212",
        "R-236",
        "R-237"
      ],
      "children": [
        {
          "name": "Blade",
          "fullName": "Melee (Blade)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "DEX",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Blunt",
          "fullName": "Melee (Blunt)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "STR",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Chain",
          "fullName": "Melee (Chain)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "AGI",
          "costU": "Source: TBD (Skill List blank)\nRuled: 2 (R-214)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Unarmed",
          "fullName": "Melee (Unarmed)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "Source: STR/AGI/DEX\nRuled: By maneuver: strikes DEX, grapples and throws STR, escapes AGI, parry AGI (R-216, R-232, R-236)",
          "costU": "Source: TBD (Skill List blank)\nRuled: 2 (R-214)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Zero-G",
          "fullName": "Melee (Zero-G)",
          "grade": "Advanced",
          "nonProf": "-40",
          "nonProfValue": -40,
          "stat": "AGI",
          "costU": "2",
          "tag": "",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Navigation",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "Source: INT\nRuled: INT live / EDU planned (R-239)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon",
      "statusNote": "R-238 (grades; Labyrinth cost 3), R-239 (stat), R-240 to R-262, R-264, R-265 (procedures); P-042 and P-012 Navigation approved as R-263.",
      "rulings": [
        "R-238",
        "R-239",
        "R-240",
        "R-262",
        "R-264",
        "R-265",
        "R-263"
      ],
      "children": [
        {
          "name": "Labyrinth",
          "fullName": "Navigation (Labyrinth)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "Source: INT\nRuled: INT live / EDU planned (R-239)",
          "costU": "Source: TBD (Skill List blank)\nRuled: 3 (R-238)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Orbital",
          "fullName": "Navigation (Orbital)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "Source: INT\nRuled: INT live / EDU planned (R-239)",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "System",
          "fullName": "Navigation (System)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "Source: INT\nRuled: INT live / EDU planned (R-239)",
          "costU": "3",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Warpweave",
          "fullName": "Navigation (Warpweave)",
          "grade": "Arduous",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "Source: INT\nRuled: INT live / EDU planned (R-239)",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Persuasion",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "CHR/SOC",
      "costU": "2",
      "status": "source",
      "statusLabel": "Source (Tully’s original text, not yet ruled)",
      "statusNote": "No ruling approves the skill. Listed as still to do in REGISTRY.md (2026-11-15). Related rulings touch it only in passing: R-165 (Deception vs Interview), R-166 addendum 2 (evidence bluff held for the Persuasion pass, ISS-053), R-021 (mentions a Persuasion (Performance)).",
      "rulings": [
        "R-165",
        "R-166",
        "R-021"
      ],
      "children": [
        {
          "name": "Broker",
          "fullName": "Persuasion (Broker)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "CHR/SOC",
          "costU": "3",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Command",
          "fullName": "Persuasion (Command)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "CHR/SOC",
          "costU": "3",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Deception",
          "fullName": "Persuasion (Deception)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "CHR",
          "costU": "TBD (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Diplomat",
          "fullName": "Persuasion (Diplomat)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "SOC",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Seduce",
          "fullName": "Persuasion (Seduce)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "CHR",
          "costU": "TBD (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Pilot",
      "type": "General Skill",
      "grade": "Complex (R-268)",
      "nonProf": "-30 (R-268)",
      "nonProfValue": -30,
      "stat": "Source DEX; **not ruled** (R-268: \"Stats and costs are not part of this ruling\")",
      "costU": "Source 2; **not ruled** (R-268)",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon (R-268, R-269) for grade, disciplines, maneuvers and Evasive Break.",
      "statusNote": "",
      "rulings": [],
      "children": [
        {
          "name": "Atmospheric",
          "fullName": "Pilot (Atmospheric)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "DEX",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Capital",
          "fullName": "Pilot (Capital)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Small Craft",
          "fullName": "Pilot (Small Craft)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Profession",
      "type": "General Skill (R-271)",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "**TBD** (source table EDU/SOC; R-271: \"Not stated\")",
      "costU": "Source 2; not ruled",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon (R-271)",
      "statusNote": "",
      "rulings": [],
      "children": [],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Psionics",
      "type": "Discipline Skill (R-272)",
      "grade": "Special",
      "nonProf": "-50 (untrained only at the Administrator's discretion, R-272)",
      "nonProfValue": -50,
      "stat": "**TBD** (source INT; export \"Live rolled (Discipline)\"; R-272 \"doesn't say\")",
      "costU": "**TBD** (Skill List blank)",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon (R-272, R-273, R-274)",
      "statusNote": "",
      "rulings": [],
      "children": [
        {
          "name": "Blue Empathy",
          "fullName": "Psionics (Blue Empathy)",
          "grade": "Special",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "INT",
          "costU": "**TBD** (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Dream Glimpse",
          "fullName": "Psionics (Dream Glimpse)",
          "grade": "Special",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "INT",
          "costU": "**TBD** (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Echo Read",
          "fullName": "Psionics (Echo Read)",
          "grade": "Special",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "INT",
          "costU": "**TBD** (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Storm Veil",
          "fullName": "Psionics (Storm Veil)",
          "grade": "Special",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "INT",
          "costU": "**TBD** (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Surge",
          "fullName": "Psionics (Surge)",
          "grade": "Special",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "INT",
          "costU": "**TBD** (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Void Whisper",
          "fullName": "Psionics (Void Whisper)",
          "grade": "Special",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "INT",
          "costU": "**TBD** (Skill List blank)",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Ranged Combat",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "DEX",
      "costU": "**TBD** (Skill List blank)",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon (R-266, R-469, R-471, R-472, R-473)",
      "statusNote": "",
      "rulings": [
        "R-266",
        "R-469",
        "R-471",
        "R-472",
        "R-473"
      ],
      "children": [
        {
          "name": "Archaic",
          "fullName": "Ranged Combat (Archaic)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "STR",
          "costU": "TBD (not set by R-472)",
          "status": "canon",
          "note": "Bows, crossbows, slings and black powder (R-469)."
        },
        {
          "name": "Energy",
          "fullName": "Ranged Combat (Energy)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "DEX",
          "costU": "TBD (not set by R-472)",
          "status": "canon"
        },
        {
          "name": "Projectile",
          "fullName": "Ranged Combat (Projectile)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "DEX",
          "costU": "TBD (not set by R-472)",
          "status": "canon",
          "note": "Modern powder firearms and gauss weapons (R-469)."
        },
        {
          "name": "Launcher",
          "fullName": "Ranged Combat (Launcher)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "TBD (not set by R-472)",
          "status": "canon"
        },
        {
          "name": "Heavy",
          "fullName": "Ranged Combat (Heavy)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "STR",
          "costU": "TBD (not set by R-472)",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Recon",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "INT (R-270: \"all INT\"; live checks roll INT, planned work takes 50 on EDU)",
      "costU": "2",
      "status": "canon",
      "statusLabel": "Tully-Approved Canon (R-270)",
      "statusNote": "",
      "rulings": [],
      "children": [
        {
          "name": "Passive Scan",
          "fullName": "Recon (Passive Scan)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "INT",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Pattern Reading",
          "fullName": "Recon (Pattern Reading)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Prospector",
          "fullName": "Recon (Prospector)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Streetwise",
          "fullName": "Recon (Streetwise)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "INT",
          "costU": "2 [P] (R-270; Skill List blank)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Surveillance",
          "fullName": "Recon (Surveillance)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "INT",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Tactical Sight",
          "fullName": "Recon (Tactical Sight)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "INT",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Science",
      "type": "General Skill",
      "grade": "Complex",
      "nonProf": "-30 (header); Skill List blank",
      "nonProfValue": -30,
      "stat": "EDU",
      "costU": "2",
      "status": "source",
      "statusLabel": "Source (Tully’s original text, not yet ruled)",
      "statusNote": "No ruling approves the skill. Listed as still to do in REGISTRY.md (2026-11-15). Related: R-188 (Cryptology boundary), R-203 (Science Assists Medic), R-256 (Science (Warp Theory) briefing Assists the transit).",
      "rulings": [
        "R-188",
        "R-203",
        "R-256"
      ],
      "children": [
        {
          "name": "Applied",
          "fullName": "Science (Applied)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Behavioral",
          "fullName": "Science (Behavioral)",
          "grade": "Average",
          "nonProf": "-20 (header) / -30 (Skill List) — Disputed",
          "nonProfValue": -20,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Biology",
          "fullName": "Science (Biology)",
          "grade": "Complex",
          "nonProf": "-30 (header)\nSkill List: no row — TBD",
          "nonProfValue": -30,
          "stat": "TBD",
          "costU": "TBD",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Chemistry",
          "fullName": "Science (Chemistry)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Cryptology",
          "fullName": "Science (Cryptology)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Material",
          "fullName": "Science (Material)",
          "grade": "Complex",
          "nonProf": "-30 (header)\nSkill List: no row — TBD",
          "nonProfValue": -30,
          "stat": "TBD",
          "costU": "TBD",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Medical",
          "fullName": "Science (Medical)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Physics",
          "fullName": "Science (Physics)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Planetology",
          "fullName": "Science (Planetology)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Space",
          "fullName": "Science (Space)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Warp Theory",
          "fullName": "Science (Warp Theory)",
          "grade": "Arduous",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "EDU",
          "costU": "4",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Survival",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20",
      "nonProfValue": -20,
      "stat": "DIS",
      "costU": "**TBD** (Skill List blank)",
      "status": "source",
      "statusLabel": "Source (Tully’s original text, not yet ruled)",
      "statusNote": "No ruling approves the skill. Listed as still to do in REGISTRY.md (2026-11-15). R-096 (Survival (The Blue) +10 per rank to the blue psychosis resist check) and R-252 rule one use of The Blue.",
      "rulings": [
        "R-096",
        "R-252"
      ],
      "children": [
        {
          "name": "Frontier",
          "fullName": "Survival (Frontier)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "DIS\nGrok export: DEX — Disputed (proposal)",
          "costU": "TBD (Skill List blank)\nGrok export: 2 (proposal)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Hostile",
          "fullName": "Survival (Hostile)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "DIS\nGrok export: INT — Disputed (proposal)",
          "costU": "TBD (Skill List blank)\nGrok export: 2 (proposal)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "The Blue",
          "fullName": "Survival (The Blue)",
          "grade": "Arduous",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "DIS\nGrok export: INT — Disputed (proposal)",
          "costU": "TBD (Skill List blank)\nGrok export: 2 (proposal)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Vacuum",
          "fullName": "Survival (Vacuum)",
          "grade": "Advanced",
          "nonProf": "-40",
          "nonProfValue": -40,
          "stat": "DIS\nGrok export: DEX — Disputed (proposal)",
          "costU": "TBD (Skill List blank)\nGrok export: 2 (proposal)",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Planetary Ruin",
          "fullName": "Survival (Planetary Ruin)",
          "grade": "TBD (no write-up header)",
          "nonProf": "-10 (Skill List)",
          "nonProfValue": -10,
          "stat": "DIS",
          "costU": "TBD (Skill List blank)",
          "tag": "",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    },
    {
      "name": "Vacc Suit",
      "type": "General Skill",
      "grade": "Average",
      "nonProf": "-20 (header); Skill List blank",
      "nonProfValue": -20,
      "stat": "AGI",
      "costU": "2",
      "status": "source",
      "statusLabel": "Source (Tully’s original text, not yet ruled)",
      "statusNote": "No ruling approves the skill. Listed as still to do in REGISTRY.md (2026-11-15). R-027 amendment: exoframes are operated with Vacc Suit (\"decide at Vacc Suit\").",
      "rulings": [
        "R-027"
      ],
      "children": [
        {
          "name": "Basic Ship Suit",
          "fullName": "Vacc Suit (Basic Ship Suit)",
          "grade": "Simple",
          "nonProf": "-10",
          "nonProfValue": -10,
          "stat": "AGI",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Crimson Plate",
          "fullName": "Vacc Suit (Crimson Plate)",
          "grade": "Arduous",
          "nonProf": "-50",
          "nonProfValue": -50,
          "stat": "AGI",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Heavy Duty Exosuit",
          "fullName": "Vacc Suit (Heavy Duty Exosuit)",
          "grade": "Complex",
          "nonProf": "-30",
          "nonProfValue": -30,
          "stat": "AGI",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Standard Work Suit",
          "fullName": "Vacc Suit (Standard Work Suit)",
          "grade": "Average",
          "nonProf": "-20",
          "nonProfValue": -20,
          "stat": "AGI",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        },
        {
          "name": "Tactical Boarding Suit",
          "fullName": "Vacc Suit (Tactical Boarding Suit)",
          "grade": "Advanced",
          "nonProf": "-40",
          "nonProfValue": -40,
          "stat": "AGI",
          "costU": "2",
          "tag": "Source",
          "status": "canon"
        }
      ],
      "source": "parsec-rules/compiled/skills-disciplines-compiled-2026-11-17.md",
      "notInStartingSetting": false,
      "removed": false
    }
  ],
  "backgroundSkills": [
    {
      "label": "Academics",
      "parent": "Academics",
      "mode": "named_children",
      "options": [
        "History",
        "Art & Culture",
        "Science",
        "Economics",
        "Strategic Planning"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Administration",
      "parent": "Administration",
      "mode": "home_polity",
      "options": [],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424",
        "R-426"
      ],
      "note": "Background picks for Administration and Advocacy are the Operator's home polity only (R-424, R-426): HCL for Helios Core, Helium Skimmer and Kuiper Exile; IPC for Lunarite, Forge-Born and Venusian; OEA for True Human; CRC for Vaacci.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Advocacy",
      "parent": "Advocacy",
      "mode": "home_polity",
      "options": [],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424",
        "R-426"
      ],
      "note": "Background picks for Administration and Advocacy are the Operator's home polity only (R-424, R-426): HCL for Helios Core, Helium Skimmer and Kuiper Exile; IPC for Lunarite, Forge-Born and Venusian; OEA for True Human; CRC for Vaacci.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Artistry (All)",
      "parent": "Artistry",
      "mode": "one_child_of_parent",
      "options": [],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Artistry: any discipline (R-424).",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Athletics (All)",
      "parent": "Athletics",
      "mode": "named_children",
      "options": [
        "Agility",
        "Strength",
        "Vitality",
        "Zero-G"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children. No sport disciplines (R-424, as in R-420).",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Beastcraft",
      "parent": "Beastcraft",
      "mode": "one_child_of_parent",
      "options": [],
      "excluded": true,
      "excludeReason": "R-024, not in the starting setting",
      "status": "excluded",
      "rulings": [
        "R-310",
        "R-302",
        "R-424",
        "R-024"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Carouse",
      "parent": "Carouse",
      "mode": "one_child_of_parent",
      "options": [],
      "excluded": true,
      "excludeReason": "R-025, removed. R-424 still lists the source row; Carouse is not offered.",
      "status": "excluded",
      "rulings": [
        "R-310",
        "R-302",
        "R-424",
        "R-025"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Drive (2-Wheel, 4-Wheel)",
      "parent": "Drive",
      "mode": "named_children",
      "options": [
        "2-Wheel",
        "4-Wheel"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Electronics (Computers, Comms & Sensors)",
      "parent": "Electronics",
      "mode": "named_children",
      "options": [
        "Computers",
        "Comms & Sensors"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424",
        "R-028",
        "C-443"
      ],
      "note": "C-443 F4 / R-424 reading 1: the Background Skills label is Electronics (Computers, Comms & Sensors). The tool offers Computers and Comms & Sensors (R-028).",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Engineering",
      "parent": "Engineering",
      "mode": "named_children",
      "options": [
        "Habitat"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Gambling",
      "parent": "Gambling",
      "mode": "one_child_of_parent",
      "options": [],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Linguistics",
      "parent": "Linguistics",
      "mode": "one_child_of_parent",
      "options": [],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Linguistics: unchanged (R-424). The compiled catalog lists no Linguistics Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Mechanic",
      "parent": "Mechanic",
      "mode": "named_children",
      "options": [
        "Machinery",
        "Environmental"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Medic (First Aid)",
      "parent": "Medic",
      "mode": "named_children",
      "options": [
        "First Aid"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Melee (All)",
      "parent": "Melee",
      "mode": "named_children",
      "options": [
        "Unarmed",
        "Blunt",
        "Blade",
        "Zero-G"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children. No Chain (R-424).",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Navigation",
      "parent": "Navigation",
      "mode": "named_children",
      "options": [
        "System",
        "Orbital",
        "Labyrinth"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Persuasion (Deception, Seduction)",
      "parent": "Persuasion",
      "mode": "named_children",
      "options": [
        "Deception",
        "Seduction"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Pilot",
      "parent": "Pilot",
      "mode": "named_children",
      "options": [
        "Small Craft",
        "Atmospheric"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Ranged Combat (Energy, Projectile)",
      "parent": "Ranged Combat",
      "mode": "named_children",
      "options": [
        "Energy",
        "Projectile"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424",
        "R-469"
      ],
      "note": "One of Energy or Projectile per pick (R-469). Archaic, Launcher and Heavy are trained later (R-471).",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Recon (Streetwise)",
      "parent": "Recon",
      "mode": "named_children",
      "options": [
        "Streetwise"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": null,
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Science",
      "parent": "Science",
      "mode": "named_children",
      "options": [
        "Applied",
        "Biology",
        "Chemistry",
        "Planetology",
        "Physics"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    },
    {
      "label": "Survival",
      "parent": "Survival",
      "mode": "named_children",
      "options": [
        "Vacuum",
        "The Blue",
        "Hostile",
        "Frontier",
        "Planetary Ruin"
      ],
      "excluded": false,
      "excludeReason": null,
      "status": "canon",
      "rulings": [
        "R-310",
        "R-302",
        "R-424"
      ],
      "note": "Disciplines limited by R-424. Careers and later training can still teach other Children.",
      "source": "parsec-rules/text/untitled_7d2c03.txt §Background Skill Table; R-424"
    }
  ],
  "socBands": {
    "shared": {
      "high": {
        "lo": 65,
        "hi": null,
        "label": "High"
      },
      "medium": {
        "lo": 33,
        "hi": 64,
        "label": "Medium"
      },
      "low": {
        "lo": null,
        "hi": 32,
        "label": "Low"
      }
    },
    "vaacci": {
      "bands": {
        "high": {
          "lo": 65,
          "hi": null,
          "label": "High"
        },
        "medium": {
          "lo": 33,
          "hi": 64,
          "label": "Medium"
        },
        "low": {
          "lo": null,
          "hi": 32,
          "label": "Low"
        }
      },
      "bandSource": "Tully 2026-11-23 8:17-8:18 AM (answered 'a' on the 65 / 32 boundary). Recorded in responses/clan-soc-bands.md.",
      "rows": [
        {
          "band": "High",
          "soc": "65+",
          "clans": "Korr-Vey; Veydris; other major clans with Council weight; Blue Choir (not a clan)",
          "status": "canon",
          "source": "parsec-chargen/responses/clan-soc-bands.md",
          "rulings": [
            "Tully 2026-11-23 8:17-8:18 AM"
          ]
        },
        {
          "band": "Medium",
          "soc": "33-64",
          "clans": "Thalor; Riven (ambitious Neptune/Kuiper major)",
          "status": "canon",
          "source": "parsec-chargen/responses/clan-soc-bands.md",
          "rulings": [
            "Tully 2026-11-23 8:17-8:18 AM"
          ]
        },
        {
          "band": "Low",
          "soc": "32 or less",
          "clans": "Widow's Reach triumvirate (Voss, Hale, Marsh); Raine, Veyr, Soren, Galloway; other recognized non-major clans; clans on HCL or IPC payrolls",
          "status": "canon",
          "source": "parsec-chargen/responses/clan-soc-bands.md",
          "rulings": [
            "Tully 2026-11-23 8:17-8:18 AM"
          ]
        }
      ],
      "unrankedRule": {
        "appliesTo": "Vaacci clans only",
        "rule": "Unranked clans are SOC < 50 (Tully 2026-11-23 8:19 AM).",
        "fits": "SOC 49 or less (Low, plus Medium 33-49).",
        "notAppliedToKuiper": true,
        "list": [
          "Sable Drift",
          "Caldera",
          "Lunara",
          "Ironvein",
          "Echoes of Charon",
          "Warpweft",
          "Helix",
          "Stormcrow",
          "Haldane",
          "Kestrova",
          "Bramwell",
          "Varga",
          "Ostrander",
          "Sokol",
          "Calloway",
          "Delacroix",
          "Morrow",
          "Tarasenko",
          "Draskov (if accepted as a clan)."
        ],
        "status": "canon"
      },
      "unplaced": [
        "Sable Drift",
        "Caldera",
        "Lunara",
        "Ironvein",
        "Echoes of Charon",
        "Warpweft",
        "Helix",
        "Stormcrow",
        "accepted name list Haldane",
        "Kestrova",
        "Bramwell",
        "Varga",
        "Ostrander",
        "Sokol",
        "Calloway",
        "Delacroix",
        "Morrow",
        "Tarasenko",
        "Draskov (Proposal)."
      ],
      "notes": [
        "Draven is a minor (unranked) clan; Sir Kael 'White-Death' Draven personally holds high status (Tully 8:21 AM).",
        "Garrick is the third major Neptune/Kuiper clan, High tier (Tully 8:24 AM).",
        "R-314 'low social' recommendation cutoff = SOC 32 or less is a Proposal until Tully says it is the R-314 meaning."
      ]
    },
    "kuiper": {
      "stepStatus": "proposal",
      "stepNote": "The Kuiper allegiance step itself is Proposal (the analog of R-314). The band table is accepted (Tully 8:54 AM, plus 8:55-8:59).",
      "bands": {
        "high": {
          "lo": 65,
          "hi": null
        },
        "medium": {
          "lo": 33,
          "hi": 64
        },
        "low": {
          "lo": null,
          "hi": 32
        }
      },
      "displayRule": "Always display a Kuiper subsidiary as Full Name (INITIALS) (Tully 2026-11-23 8:55 AM).",
      "unrankedDoesNotApply": true,
      "notes": [
        "Deep Reach Mining Guild (DRMG) is Medium, not High (Tully 8:54 and 8:59 AM).",
        "Sworn sub-subsidiaries: TBD. Do not invent them."
      ],
      "rows": [
        {
          "band": "High",
          "soc": "65+",
          "subsidiaries": "**Helios Deep Logistics (HDL)**",
          "loyalty": "The Primary Corporation. **Canon:** most closely aligned to the HCL and the most loyal; gets the best second- and third-hand ships for its security forces; extends the eyes of the HCN (Ruling 2026-10-10 #6). Accepted Commissar High (origins/kuiper.md §3, Accepted Tully via Commander, Nov 23, item 2).",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "High",
          "soc": "65+",
          "subsidiaries": "**Neptune Forge Combine (NFC)**",
          "loyalty": "Official co-operator of Triton Forge (FSI L13277, Tully). Grok role (implicitly adopted as to role when Tully ordered a description/sigil): heavy industry, He-3 refining, shipbuilding; aligned with HCL military; operates from a city under Triton's crust (FSI L1443, Tully). Accepted Commissar High.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "High",
          "soc": "65+",
          "subsidiaries": "**Cryo Frontier Holdings (CFH)**",
          "loyalty": "Official co-operator of Triton Forge (FSI L13277, Tully). Grok role: research, cryonics, genetic adaptation; Blue Choir-influenced (FSI L1474, Brainstorm — influence is not the same as disloyalty). Accepted Commissar High.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Medium",
          "soc": "33-64",
          "subsidiaries": "**Helios Naval Auxiliary (HNA)**",
          "loyalty": "**Canon:** operational control of the half of the Kuiper opposite Neptune's current position; extends the eyes of the HCN; regarded as a junior partner, without great trust or loyalty either way (Ruling 2026-10-10 #6). This supersedes Grok's \"Deeply loyal to HDL\" and \"primary military and security arm\" (FSI L1513). Accepted Commissar mid/junior.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Medium",
          "soc": "33-64",
          "subsidiaries": "**Deep Reach Mining Guild (DRMG)**",
          "loyalty": "**Decided (Tully, 8:59 AM, verbatim: \"DRMG band: Medium\").** Confirms the 8:54 AM card \"DRMG: Medium\" and the 8:51 loyalty rule (loyal higher, rebellious or less loyal lower). Grok role (in the Tully-approved name list): traditional meritocratic miners, \"clan-like loyalty,\" \"Strongly sympathetic to Vaacci ideals of independence\" (`entries/kuiper-exiles.md` L115). Origins/kuiper.md §3 records this as \"politically less trusted by the HCL.\" **Superseded (kept as a short note, not deleted):** the earlier accepted Commissar table listed Deep Reach Mining Guild (DRMG) as **High** because it is a Triton co-operator (origins/kuiper.md l.39; official operator, FSI L13277). That High band is superseded by Tully's 8:54 and 8:59 Medium rulings. Official co-operator status is unchanged; only the SOC band moved.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Medium",
          "soc": "33-64",
          "subsidiaries": "**Aphelion Ice & Logistics (AIL)**",
          "loyalty": "**Decided (Tully, 8:54 AM, verbatim: \"AIL and KSV: Medium\").** Name is Tully-approved (KR1). Not in the earlier accepted Commissar status ranking (unranked by that table; see below). Public role (Grok): aggressive expansionists, bold ice claims, forward platforms in the scattered disk (`entries/kuiper-exiles.md` L110). Public role is a pushing-claims outfit, not a declared rebel, so Medium fits.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Medium",
          "soc": "33-64",
          "subsidiaries": "**Kuiper Survey Ventures (KSV)**",
          "loyalty": "**Decided (Tully, 8:54 AM, verbatim: \"AIL and KSV: Medium\").** Name is Tully-approved (KR1). Not in the earlier accepted Commissar status ranking (unranked by that table; see below). Public role (Grok): intelligence and deniable operations; hidden listening posts (`entries/kuiper-exiles.md` L112). Public role is a specialist intel subsidiary, junior to Helios Deep Logistics (HDL) and Helios Naval Auxiliary (HNA), so Medium fits.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Low",
          "soc": "32 or less",
          "subsidiaries": "**Scattered Disk Prospecting (SDP)**",
          "loyalty": "Fringe explorers and claim-stakers, legally gray (`entries/kuiper-exiles.md` L117). **Decided (Tully, 8:59 AM, verbatim: \"SDP: Rival\"):** Scattered Disk Prospecting (SDP) is Triton Forge's rival, as in Tully's pasted row (FSI L13274). Accepted Commissar lower-status. **Superseded (kept as a short note, not deleted):** Grok later called it a \"supporting concern\" (FSI L13282). That supporting-concern reading is superseded by Tully's 8:59 Rival ruling.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Low",
          "soc": "32 or less",
          "subsidiaries": "**Outer Veil Trade Consortium (OVTC)**",
          "loyalty": "Merchant / gray-market middlemen (`entries/kuiper-exiles.md` L114). Mick \"Lofty\" Grimshaw runs supplies for Outer Veil Trade Consortium (OVTC) and is a supply runner in a faction that plays fast and loose with the law, with ties to illicit trade (VY5, VY7). Accepted Commissar lower-status.",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        },
        {
          "band": "Low",
          "soc": "32 or less",
          "subsidiaries": "Independence-minded outfits (not a single named subsidiary)",
          "loyalty": "Some Kuiper favor independence from the HCL, and most of those are aligned with different Vaacci clans (Ruling 2026-10-10 #4). Accepted Commissar lower-status: outfits beyond the company towns, in the vacant majority of the Kuiper (KC1; origins/kuiper.md §3).",
          "status": "canon",
          "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
        }
      ],
      "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md"
    },
    "lunarite": {
      "bands": [
        {
          "band": "High",
          "soc": "65+"
        },
        {
          "band": "Medium",
          "soc": "33-64"
        },
        {
          "band": "Low",
          "soc": "32 or less"
        }
      ],
      "bandSource": "Shared cuts accepted with the table: High 65+, Medium 33-64, Low 32 or less (Tully 4:10 / 4:23 PM Nov 24).",
      "rows": [
        {
          "faction": "Lunar Technocratic Synod (LTS)",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "No dedicated campus is named. The three IPC branches, including the LTS, gather at the Grand Concordat Hall in Selene.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Lunar Directorate Assembly",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "No dedicated seat is named. Tully's original describes it as a merit-based body of representatives from major academies, corporations, and habitat councils.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "CTAB / the Quiet Archive (Concord Technical Assessment Bureau)",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "No seat is named in the sources.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Lunar Academy Directorate (LAD)",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "Seat wording not settled (mild). Tully's faction card: \"the vast Selene Academy Complex… in the capital city of Selene.\" Locations table: \"Lunar Academy Directorate Complex (Selene region).\" Tully later: the Academy rises from the surface at Selene.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Concord Diplomatic Corps (CDC)",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "Grand Concordat Hall, Selene. Faction card and locations table agree.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Selene Institute for Advanced Research (SIAR) [LU2]",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "Seat wording not settled. Faction card (original LARD): \"the Apex Spire Complex in Selene.\" Locations table: \"high-security zone near Selene.\"",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Vault Keepers",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "Seat wording not settled. Faction card: \"the Grand Archive Vault beneath the Selene Arcology.\" Locations table: \"Vault Keepers Archives (deep lunar crust).\"",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Copernicus Shipwrights Guild",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+)",
          "pickable": true,
          "seat": "Copernicus Orbital Shipyards, lunar orbit. Faction card and locations table agree.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Pure Logic Directorate",
          "band": "Medium",
          "soc": "33-64",
          "bandRaw": "Medium (33-64)",
          "pickable": true,
          "seat": "Clarity Seminary [LU2] (original: Logic Citadel), in the core of the Selene Arcology. Whether that seat is its own habitat-map row is still TBD.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Lunar Ouranos Congregation",
          "band": "Low",
          "soc": "32 or less",
          "bandRaw": "Low (≤32)",
          "pickable": true,
          "seat": "Seat wording not settled. Canon seat: one farm-dome complex that feeds Selene, run by the Congregation. Faction card: \"the Sanctuary of Selene… within the Hydroponic Gardens of Tycho.\" Locations table: \"Lunar Ouranos Congregation Domes (Selene periphery).\"",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Blue Harmony Circle",
          "band": "Low",
          "soc": "32 or less",
          "bandRaw": "Low (≤32)",
          "pickable": true,
          "seat": "Harmony Cloister / Blue Harmony Circle Habitats, in the Copernicus Orbital Shipyards region. Card and table agree on the region; two wordings.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "League of the Irreconcilables",
          "band": "Low",
          "soc": "32 or less",
          "bandRaw": "Low (≤32)",
          "pickable": true,
          "seat": "Seat wording not settled. Faction card: \"the Pinnacle Enclave in the upper levels of Selene Arcology.\" Locations table: \"Selene Isolationist Enclaves (peripheral lunar settlements).\" Tully also: Selene \"hosts the League of the Irreconcilables (formerly Selene Isolationist League).\"",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        },
        {
          "faction": "Deep Space Command",
          "band": "High",
          "soc": "65+",
          "bandRaw": "High (65+) (Tully 4:23 PM: \"Deep Space Command: High\")",
          "pickable": true,
          "seat": "**Aitken Station (Earth-Moon L2)**, a naval battle station (Tully 5:05 PM: \"Deep Space Command: Aitken Station at L2\"; Lore LH3). Earlier note: no seat was named in the older sources. Tully's original gives a mission, not a base: admirals and flag officers control the majority of long-range patrol, intelligence, and expeditionary fleets operating beyond the Jovian system, including interstellar operations.",
          "status": "canon",
          "source": "parsec-culture/lunarite-allegiance-soc-table.md"
        }
      ],
      "unrankedRule": "The Vaacci unranked rule (SOC < 50) is Vaacci-only and is not applied here.",
      "notes": [
        "Synod, Assembly and CTAB are pickable (Tully, 4:10 PM ET Nov 24).",
        "Deep Space Command is High (Tully, 4:23 PM ET Nov 24) and is seated at Aitken Station, a naval battle station at Earth-Moon L2 (Tully, 5:05 PM ET Nov 24; LH3).",
        "Numeric values inside a band are not assigned. Population figures are void and are not used.",
        "These are chargen table values from the Cultural Commissar's table as ruled; seat wording that the sources leave unsettled is left unsettled."
      ],
      "source": "parsec-culture/lunarite-allegiance-soc-table.md",
      "rulings": [
        "Tully 2026-11-24 4:10 PM ET",
        "Tully 2026-11-24 4:23 PM ET (Deep Space Command: High)",
        "LH3 Tully 2026-11-24 5:05 PM ET (Aitken Station at L2)"
      ]
    }
  },
  "adminOnly": {
    "note": "Rendered only when Admin Mode is On. Never included in a player-facing sheet, print, or player export. Default Admin Mode is Off (Proposal in admin-mode.md).",
    "kuiper": {
      "source": "parsec-chargen/responses/kuiper-ADMINISTRATOR-ONLY.md",
      "text": "# Kuiper Administrator-only notes\n\n**ADMINISTRATOR-ONLY, never player-facing.**\n\nMoved here 2026-11-23 after Tully, 8:59 AM ET, verbatim card answer: \"Admin-only: Move to a separate file\". These notes were taken out of `kuiper-subsidiary-soc-bands.md` and `kuiper-habitat-map.md`. Do not copy them back into player-facing files. No canon is invented here; sources are cited. Subsidiaries are written as Full Name (INITIALS).\n\n## Secret faction ties (CRC and Helium Jumpers)\n\nTully established that one faction secretly works with the CRC and another on behalf of the Helium Jumpers (FSI L1317–1318). Which ones is **OPEN** (Ruling 2026-10-10 #4).\n\nGrok picked **Aphelion Ice & Logistics (AIL)** as the faction that \"secretly cooperates with CRC elements,\" and **Kuiper Survey Ventures (KSV)** as the faction with secret ties to the Helium Jumpers. Those picks stay unconfirmed and do **not** set SOC (Ruling 2026-10-10 #4).\n\nThe public roles of Aphelion Ice & Logistics (AIL) and Kuiper Survey Ventures (KSV), and their accepted Medium bands (Tully, 8:54 AM), stay in the player-facing SOC-bands file. This review note lives only here: if a secret tie is later accepted, the band should be reviewed (likely downward).\n\n## Erebus Observation Directorate (EOD) and Erebus activity\n\n**Erebus Observation Directorate (EOD)** is one of the ten Tully-approved faction names. It was not listed, ranked, or described in the player-facing SOC-bands table.\n\n- Brainstorm (Grok), FSI L1574–1580 (and the adjacent Grok seats cited in `entries/kuiper-exiles.md`): science and long-range observation at Erebus Binary; \"Strongly influenced by Vaacci Blue Choir practices\"; \"CRC contacts.\" Grok seated Erebus Observation Directorate (EOD) with Cryo Frontier Holdings (CFH) at Cryo Frontier Labs, and named it as a rival at the Quiet Ear posts. Those co-resident and rival assignments are not in the player-facing map.\n- Grok's \"Erebus Binary Complex\" operator list (Erebus Observation Directorate (EOD), Helios Deep Logistics (HDL), Cryo Frontier Holdings (CFH), rival Kuiper Survey Ventures (KSV); population void) is the cover story in Lore (`entries/kuiper-exiles.md` L134, citing FSI L1572). It is not used on the player-facing map, because it mixes public names with this body.\n\n**Canon (Ruling 2026-10-10 #1):** the Erebus Vaacci are former mates (crewmates) of Kael Draven who settled Erebus after rescuing a lost CAS research station whose survivors had barely survived 10 long years after the Severance (rescue c. 2260). This is a blood debt for the Kuiper there. This group of Kuiper pretend to be a loyal franchise of the HCL but have been spying on the HCL on behalf of the Iron Crown (Korr-Vey/CRC). This reconciles Tully's CRC-loyal Erebus (FSI L498, L631) with Grok's HCL-faction Erebus (Erebus Observation Directorate (EOD); FSI L1375, L1572): the HCL-faction face is a cover. What the Kuiper do at Erebus, beyond the public paper facts left on the habitat map (territory, paper control, minor slurry; EB3, RS6, RS22), is Administrator-only (EB1/EB3).\n\n**EG6** (Tully-approved in a Grok session, pending import): \"A subsidiary run by Kuiper Exiles... arrived with much needed supplies... which included a new fusion reactor with its fission twin,\" in the same relief as a Vaacci pirate fleet arriving \"six years\" after the Severance, so c. 2256 (L285). The subsidiary is unnamed. **DISPUTED (X2):** relief at 6 years (~2256) vs 10 long years after the Severance and Draven first visiting at ~30 (~2260) (K1 / `entries/vaacci.md`; DR3). Both dates are kept; neither is deleted.\n\nPlayer-facing Erebus Binary facts only (left on the habitat map, with no hint of the material in this file): Erebus Binary is Kuiper territory and that is public knowledge (EB3); the HCL/Kuiper control the slurry supply there on paper (RS6); it is a very minor slurry producer, largely a Kuiper self-sufficiency supplier (RS22). No operating subsidiary is assigned on that map.\n\n## Mick \"Lofty\" Grimshaw and Foundry X\n\nPlayer-facing (left in the SOC-bands file): Mick \"Lofty\" Grimshaw runs supplies for **Outer Veil Trade Consortium (OVTC)** and is a supply runner in a faction that plays fast and loose with the law, with ties to illicit trade (VY5, VY7).\n\n**Administrator-only (VY5, Canon, Tully direct, 2026-10-29):** those ties lead indirectly to Foundry X. Foundry X is kept out of player-facing text (W31).\n\n## Cygni Drift (off-Sol)\n\nRemoved from the player-facing habitat map. Lore: Cygni Drift's population includes Kuiper Exiles, with \"1 rotating Exile contractor seat\" on its 7-seat board; this is the seat of the off-Sol Exile crews, alongside other off-Sol contractor color (Nyx Chain, Nyx Drift Prime, and Barnard Relay remain in the player map's off-Sol bullet, without this name) (`entries/kuiper-exiles.md` L145; Brainstorm (Grok) [Terraform · L536, L921, L964, L1044–1197]; Established (Tully-approved) [FSI · L4295]). Cygni Drift is on Lore's exclusion list and is kept out of player-facing text (canon-rulings.md, VA2: Tully confirmed Cygni Drift / Ross Veil / Fomalhaut as Administrator-only).\n\n## Items previously hinted or marked omitted in the player-facing drafts\n\nAll of the following were removed from `kuiper-subsidiary-soc-bands.md` and `kuiper-habitat-map.md`, including \"omitted\" and \"item exists\" wording:\n\n- The tenth Tully-approved faction name (Erebus Observation Directorate (EOD)) and the activity attached to it.\n- Grok seating a second body at Cryo Frontier Labs (that body is Erebus Observation Directorate (EOD)).\n- Grok naming a rival at the Quiet Ear posts (that rival is Erebus Observation Directorate (EOD)).\n- The note that Grok's Erebus operator list was unused because it mixed public names with an Administrator-only body.\n- Any \"do not touch Administrator-only material\" or \"public canon only\" framing around Erebus Binary.\n- The secret CRC and Helium Jumper alignments, the Aphelion Ice & Logistics (AIL) / Kuiper Survey Ventures (KSV) picks, and the \"review the band if a secret tie is accepted\" lines.\n- Cygni Drift, and the line that \"some associated names are Administrator-only.\"\n"
    },
    "trueHumanFlagged": {
      "source": "parsec-chargen/origins/true-human.md",
      "text": "",
      "note": "Spec cites flagged Administrator-only rumor/location passages. No passage in the current true-human.md is explicitly marked Administrator-only. Nothing was invented. The file's player-facing sections were extracted as flavor only."
    },
    "characterExamplesNote": "Per-character Administrator files (lia-vesk, new-duelist) are examples of shape only and are NOT bundled."
  },
  "silasExample": {
    "name": "Silas \"Lucky\" Varga",
    "nickname": "Lucky",
    "origin": "Vaacci",
    "allegiance": "Clan Veyr",
    "home": "Widow's Reach (Kuiper)",
    "age": 28,
    "year": 2342,
    "vision": "Strike it rich in the Kuiper, buy his own ship, and someday sit in the captain's chair.",
    "currentPosting": "Pilot, ghostcutter Saint Marrow (story detail, not canon)",
    "attributes": {
      "STR": 12,
      "DEX": 46,
      "AGI": 87,
      "INT": 73,
      "DIS": 77,
      "CHR": 82,
      "SOC": 45,
      "VIT": 15,
      "EDU": 84
    },
    "mpAsPrinted": {
      "STR": -30,
      "DEX": -5,
      "AGI": 15,
      "INT": 5,
      "DIS": 10,
      "CHR": 10,
      "SOC": -10,
      "VIT": -30,
      "EDU": 10
    },
    "mpNote": "STR 12 and VIT 15 are below the canon 16-125 Stat Modifier Table. The PDF prints MP -30 (the unconfirmed 6-15 source row). The tool must treat those as TBD and use Administrator-entered MP unless a ruling is made. This fixture stores the printed values only for layout comparison.",
    "redosRemaining": 0,
    "skills": [
      {
        "parent": "Pilot",
        "parentRank": null,
        "parentMod": 10,
        "baseUntrained": -30,
        "untrainedSibling": -20,
        "children": [
          {
            "name": "Pilot (Small Craft)",
            "rank": 5,
            "mod": 50
          }
        ]
      },
      {
        "parent": "Electronics",
        "parentRank": null,
        "parentMod": 8,
        "baseUntrained": -20,
        "untrainedSibling": -12,
        "children": [
          {
            "name": "Electronics (Sensors)",
            "rank": 3,
            "mod": 30
          },
          {
            "name": "Electronics (Comms)",
            "rank": 1,
            "mod": 10
          }
        ]
      },
      {
        "parent": "Navigation",
        "parentRank": null,
        "parentMod": 8,
        "baseUntrained": -20,
        "untrainedSibling": -12,
        "children": [
          {
            "name": "Navigation (System)",
            "rank": 2,
            "mod": 20
          },
          {
            "name": "Navigation (Orbital)",
            "rank": 2,
            "mod": 20
          }
        ]
      },
      {
        "parent": "Recon",
        "parentRank": null,
        "parentMod": 4,
        "baseUntrained": -20,
        "untrainedSibling": -16,
        "children": [
          {
            "name": "Recon (Streetwise)",
            "rank": 2,
            "mod": 20
          }
        ]
      },
      {
        "parent": "Persuasion",
        "parentRank": null,
        "parentMod": 6,
        "baseUntrained": -20,
        "untrainedSibling": -14,
        "children": [
          {
            "name": "Persuasion (Command)",
            "rank": 2,
            "mod": 20
          },
          {
            "name": "Persuasion (Deception)",
            "rank": 1,
            "mod": 10
          }
        ]
      },
      {
        "parent": "Vacc Suit",
        "parentRank": null,
        "parentMod": 2,
        "baseUntrained": -20,
        "untrainedSibling": -18,
        "children": [
          {
            "name": "Vacc Suit (Basic Ship Suit)",
            "rank": 1,
            "mod": 10
          }
        ]
      },
      {
        "parent": "Survival",
        "parentRank": null,
        "parentMod": 2,
        "baseUntrained": -20,
        "untrainedSibling": -18,
        "children": [
          {
            "name": "Survival (Vacuum)",
            "rank": 1,
            "mod": 10
          }
        ]
      },
      {
        "parent": "Athletics",
        "parentRank": null,
        "parentMod": 2,
        "baseUntrained": -30,
        "untrainedSibling": -28,
        "children": [
          {
            "name": "Athletics (Agility)",
            "rank": 1,
            "mod": 10
          }
        ]
      },
      {
        "parent": "Mechanic",
        "parentRank": 1,
        "parentMod": 5,
        "baseUntrained": -20,
        "untrainedSibling": -15,
        "children": []
      },
      {
        "parent": "Melee",
        "parentRank": null,
        "parentMod": 2,
        "baseUntrained": -10,
        "untrainedSibling": -8,
        "children": [
          {
            "name": "Melee (Blunt)",
            "rank": 1,
            "mod": 10
          }
        ]
      },
      {
        "parent": "Medic",
        "parentRank": null,
        "parentMod": 2,
        "baseUntrained": -20,
        "untrainedSibling": -18,
        "children": [
          {
            "name": "Medic (First Aid)",
            "rank": 1,
            "mod": 10
          }
        ]
      }
    ],
    "service": [
      {
        "term": 1,
        "years": "2332-34",
        "career": "Cutter: Deck Swab",
        "notes": "Wounded when the Gallow's Bell attacked the Hard Bargain (2333, canon)"
      },
      {
        "term": 2,
        "years": "2334-36",
        "career": "Cutter: Deck Laborer",
        "notes": "Promoted"
      },
      {
        "term": 3,
        "years": "2336-38",
        "career": "Cutter: Copilot",
        "notes": "Promoted"
      },
      {
        "term": 4,
        "years": "2338-40",
        "career": "Cutter: Pilot",
        "notes": "Near miss; studied hard"
      },
      {
        "term": 5,
        "years": "2340-42",
        "career": "Drifter",
        "notes": "Lost his seat; worked the docks"
      }
    ],
    "descriptionPlaceholder": true,
    "description": "Lean and wiry, a shade under average height, with the quick, light way of moving of someone raised in low spin. He has dark hair kept short for a helmet seal, a sun-starved complexion, and a crooked grin that does a lot of his talking. A web of pale burn and cut scars runs over his left side and forearm from the 2333 boarding, and he tires faster than he lets on. He wears a Clan Veyr knot on his flight jacket and rolls an old dock token across his knuckles when he's thinking. He's easy to like, quick to joke, and always sure the next run is the big one.",
    "pending": "Muster-out benefits and earnings: on hold. Allies and enemies from starting social standing: not yet rolled.",
    "source": "parsec-chargen/characters/silas-lucky-varga/sheet.html and silas-varga-character-sheet.pdf (player-facing only)"
  },
  "tbdItems": [
    {
      "id": 1,
      "item": "Admin Mode default Off, and whether On unlocks decision-table editing",
      "status": "proposal",
      "where": "responses/admin-mode.md"
    },
    {
      "id": 2,
      "item": "Stat Modifier Table bottom rows (stats ≤15 or negative)",
      "status": "tbd",
      "where": "R-304"
    },
    {
      "id": 3,
      "item": "Stats above 125 on the Stat Modifier Table",
      "status": "tbd",
      "where": "R-392"
    },
    {
      "id": 4,
      "item": "ISS-002 promotion rework — CLOSED by R-404: promotion is (1d100 × OAM) + event modifier ≥ 86; CD affects hire only. First-term bar (R-373) stays.",
      "status": "closed",
      "where": "R-404"
    },
    {
      "id": 5,
      "item": "ISS-018: does source Procedure 6 still add MP to career event rolls? Does '01-05 is always 01-05' still clamp after FIMI/OVQ?",
      "status": "tbd",
      "where": "ISS-018"
    },
    {
      "id": 6,
      "item": "Drifter event-roll modifier — straight d100 is a recorded reading, not a ruling",
      "status": "tbd",
      "where": "R-323"
    },
    {
      "id": 7,
      "item": "Trait and weakness mechanics",
      "status": "tbd",
      "where": "mechanics file Open item 7"
    },
    {
      "id": 8,
      "item": "Drop the [P] on starting age 18 (R-303), or keep it flagged",
      "status": "proposal",
      "where": "R-303"
    },
    {
      "id": 9,
      "item": "Muster-out benefits and gear, and when Allies/Enemies from the SOC row are rolled",
      "status": "tbd",
      "where": "R-303; Proposal P3 (after final SOC)"
    },
    {
      "id": 10,
      "item": "Forge-Born starting Ranged Combat is both Pistol and Rifle (R-287, confirmed by R-425). Closed as an Origin-choice question. ISS-063's deferral of those children as catalog names is a separate item.",
      "status": "closed",
      "where": "R-287, R-425"
    },
    {
      "id": 11,
      "item": "Open event-table name mappings: Lunarite 46-50 (Technical Analysis); Vaacci 81-85 Electronics mapping; Helium Skimmer 46-50 Pilot (Atmospheric) (origin-event career-roll placement is ruled: R-433)",
      "status": "proposal",
      "where": "§3.5"
    },
    {
      "id": 12,
      "item": "R-314 leftovers: confirm 'low social' = SOC 32 or less; define 'in proximity' for notable locations",
      "status": "tbd",
      "where": "R-314"
    },
    {
      "id": 13,
      "item": "Kuiper allegiance step as the official R-314 analog",
      "status": "proposal",
      "where": "kuiper-subsidiary-soc-bands.md"
    },
    {
      "id": 14,
      "item": "SOC-band and habitat-map tables for Helios Core, Forge-Born, Helium Skimmer, Venusian, and True Human (Lunarite is now sourced: parsec-culture/lunarite-allegiance-soc-table.md and parsec-lore/maps/lunarite-habitat-map.md, LH1-LH3).",
      "status": "tbd",
      "where": "§7.4"
    },
    {
      "id": 15,
      "item": "Career-change limits (Procedure 8 / R-375 still open)",
      "status": "tbd",
      "where": "R-375"
    },
    {
      "id": 16,
      "item": "R-370 when an event-promotion spend fails to meet the new rung's prerequisites",
      "status": "tbd",
      "where": "R-370"
    },
    {
      "id": 17,
      "item": "Healing edge readings: 1-point losses; per-loss vs pooled 90/10",
      "status": "tbd",
      "where": "R-376–R-388"
    },
    {
      "id": 18,
      "item": "Sheet layout for cover identity, traits, qualified ranks, Allies/Enemies, and the Administrator appendix",
      "status": "tbd",
      "where": "§1.3"
    },
    {
      "id": 19,
      "item": "Campaign gravity: Iron Drift / tenth term goes badly — narrative guidance only, or a specific term-10 hook? Iron Drift remains disputed in lore.",
      "status": "tbd",
      "where": "p00; division log"
    },
    {
      "id": 20,
      "item": "ISS-064 Mechanic Parent formula, if it should affect the sheet's Parent line",
      "status": "tbd",
      "where": "ISS-064"
    },
    {
      "id": 21,
      "item": "Key skill (SU) for careers not already named in R-329, R-334, R-348, R-360, R-397, or R-431 (Academic Student: Academics)",
      "status": "tbd",
      "where": "R-299"
    },
    {
      "id": 22,
      "item": "Miner event tables: Lore is to draft Miner Prospecting and Miner Operations tables to replace the interim use of Cutter Events (R-399).",
      "status": "tbd",
      "where": "R-399"
    },
    {
      "id": 23,
      "item": "Who keeps claim registries beyond the Kuiper (R-398 / R-040). For a Kuiper Belt Registry claim the polity is TOC; other registries are not named.",
      "status": "tbd",
      "where": "R-398"
    },
    {
      "id": 24,
      "item": "R-403 open edge: what happens to an Academic Student extra Academics point when no Academics Child has room under the Cap (lost, carried, or spent on any Child). The tool blocks the spend and does not invent a resolution.",
      "status": "tbd",
      "where": "R-403"
    },
    {
      "id": 25,
      "item": "How an event earnings result (double, +20%, no earnings, etc.) applies to a negative Pay / debt figure. R-409 says apply as-is pending Tully.",
      "status": "tbd",
      "where": "R-409"
    },
    {
      "id": 26,
      "item": "Fugitive Pay is prose only in 655566, so its amount and any tier effect are unknown.",
      "status": "tbd",
      "where": "R-407"
    },
    {
      "id": 27,
      "item": "Lore is to draft Vault Keeper Events to replace the interim use of Professor Events on every Vault Keeper rung (R-412). A draft exists (parsec-lore/proposals/vault-keeper-events-proposal.md) and is not wired in.",
      "status": "tbd",
      "where": "R-412"
    },
    {
      "id": 28,
      "item": "Vault Keeper rung names are placeholders; ranks and titles are TBD. The Vault Mediator rung rests on Origins L157, still DISPUTED by Lore against the Lunarite write-up (R-413, R-414).",
      "status": "tbd",
      "where": "R-412 reading 5; R-414"
    },
    {
      "id": 29,
      "item": "How non-Lunarites might serve in Vault Keeper, if at all, waits on Lore (R-412).",
      "status": "tbd",
      "where": "R-412"
    },
    {
      "id": 30,
      "item": "Lunarite habitat map open items: Selene's crater or lunar region; which Treaty-permitted Jovian moons (row 10 stays a grouped row). Proximity remains TBD (R-314). Swiss-mix naming is still a Proposal.",
      "status": "tbd",
      "where": "LH1-LH3; LU1"
    },
    {
      "id": 31,
      "item": "R-423 restores Electronics (Computers) 1 as a fixed Lunarite Origin skill, so R-418's P-056 note falls away and the P-056 l.133 worked example holds.",
      "status": "closed",
      "where": "R-423"
    },
    {
      "id": 32,
      "item": "DIS (MN) for Background picks (3 + DIS (MN), 7d2c03 / R-424). The tool reads MN from the Stat Modifier Table row for the Operator's final DIS (R-304). Stats off the 16-125 table are TBD and need an Administrator MN. Whether 'DIS (MN)' could be read some other way is flagged, not invented.",
      "status": "tbd",
      "where": "7d2c03; R-304; R-424"
    },
    {
      "id": 33,
      "item": "Corporate rungs below Executive (FNG, Broker) are outside R-427's 'Executive to CEO' range and keep R-019 (employer's polity). A bare 'Administration N' on those rungs is still a Parent prerequisite (R-411), and the tool has no ruled employer-polity mapping for it.",
      "status": "tbd",
      "where": "R-427; R-019"
    },
    {
      "id": 34,
      "item": "R-427 names Councilor; the 655566 extract stores that career as Counselor. The tool applies R-427/R-428 to the extracted Counselor career and does not rename the source.",
      "status": "ambiguity",
      "where": "R-427; 655566 extract"
    },
    {
      "id": 35,
      "item": "R-427's 'Cutter (Captain)' and 'Blue Choir (Cantor)' name those rungs. No other rung in those careers currently lists Administration or Advocacy, so applying the rule to the whole career is equivalent. If a later rung adds such a prerequisite, the parenthetical may need a tighter reading.",
      "status": "tbd",
      "where": "R-427"
    },
    {
      "id": 36,
      "item": "Cutter Captain lists Advocacy (TC) 3. P-057 and the rung text point at the Treaty of Charon; the tool reads TC as TOC. If TC were a different abbreviation, that is unruled.",
      "status": "tbd",
      "where": "R-427; P-057"
    },
    {
      "id": 37,
      "item": "A bare Parent name such as 'Administration 1' on an interplanetary rung (Cutter Captain, Corporate Executive to CEO) is read as one home-polity-or-TOC requirement at that rank, not as unrestricted R-411 any-Child. This is a tool reading of R-427's 'a rung that requires Administration or Advocacy'.",
      "status": "tbd",
      "where": "R-427"
    },
    {
      "id": 38,
      "item": "Vault Mediator's Advocacy (IPC), (HCL) and (OEA) at 2 each is parked and not rewritten (R-427 reading 3, R-428). The three named Children stay as written.",
      "status": "tbd",
      "where": "R-427 reading 3; R-428"
    },
    {
      "id": 39,
      "item": "Careers outside the R-427 eight still use R-019 employer's polity. The tool does not invent an employer-polity picker; a literal 'employer's polity' Child still will not match a named polity until that mapping is ruled.",
      "status": "tbd",
      "where": "R-019; R-427"
    }
  ],
  "ambiguitiesForCommander": [
    {
      "id": "sheet-vs-R-284-untrained-sibling",
      "item": "Silas sheet 'Untrained sibling' column equals Base untrained + Parent general Mod (as the sheet footnote says). R-284 says an unlearned Child is offset by +10 per Parent rank and +5 per other Child rank, never above 0 — different math. The tool follows R-284 for the column and the check, and flags this for PARSEC Commander.",
      "status": "ambiguity",
      "notResolvedByTool": true
    },
    {
      "id": "electronics-comms-sensors-names",
      "item": "Background table lists Electronics (Computers, Comms). Silas sheet has Electronics (Sensors) and Electronics (Comms) as separate children. R-028/R-307 use Electronics (Comms & Sensors) as a merged name. The tool keeps the compiled catalog names and shows the ruled merged name where a table uses it, without silently renaming Silas's printed skills.",
      "status": "ambiguity",
      "notResolvedByTool": true
    },
    {
      "id": "missing-655566-careers",
      "item": "untitled_655566.txt Contents lists Journalist, Merchant, Colonist (IPC), Diver Pilot, and Pilgrim (OEA), but those careers have no body in the file. Intelligence Operative is filled by P-048. Vault Keeper (Lunarite) is filled by P-056 as approved in R-412 to R-414. A 'Corporate' career body exists and was extracted as source, not merged with Merchant.",
      "status": "tbd",
      "notResolvedByTool": true
    },
    {
      "id": "habitat-command-event-binding",
      "item": "P-049/P-049a/P-050 say Crew/Command or Patrol/Command event tables by rung groups. The tool binds command-like titles (Director, Chief, Harbormaster, etc.) to the Command table and others to Crew/Patrol. If a title is mis-grouped, that is a classification call for the Commander, not a new rule.",
      "status": "ambiguity",
      "notResolvedByTool": true
    },
    {
      "id": "miner-registry-polity-beyond-kuiper",
      "item": "Miner Administration/Advocacy prerequisites are now home polity or TOC (R-427, R-428, superseding R-398 in part). R-398 still applies to claim law in play (which court and which registry). For a Kuiper Belt Registry claim that polity is TOC; other registries are not named.",
      "status": "tbd",
      "notResolvedByTool": true
    },
    {
      "id": "proposal-p4-event-vit",
      "item": "Event ±VIT as a permanent adjustment through VIT recalculation is Proposal P4. The tool stores event VIT separately and applies it only when the Proposal is accepted for that character, labelled Proposal.",
      "status": "proposal",
      "notResolvedByTool": true
    }
  ],
  "militaryServiceBenefit": {
    "status": "proposal",
    "item": 89,
    "source": "REVISIONS item 89; C-458 proposal (not a recorded ruling)",
    "branches": [
      "Navy (Enlisted)",
      "Navy (Officer)",
      "Navy",
      "Marine",
      "Legionnaire"
    ],
    "termsRequired": 2,
    "cancelUniversityDebt": true,
    "freeNaniteHealing": true,
    "permanentFraction": 0.1,
    "permanentMinimum": 1,
    "note": "Applies after 2 or more successful terms in any listed military branch. Healing is not yet a full R-376–R-388 treatment UI; v13 offers a free 90% (leave at least 1) reduction of lasting attribute damage with no scrip cost.",
    "ruling": "R-491",
    "countedCareers": [
      "Navy (Enlisted)",
      "Navy (Officer)",
      "Marine",
      "Legionnaire",
      "Merchant Marine",
      "Intelligence Operative"
    ],
    "notCounted": [
      "Cutter",
      "Security"
    ],
    "permanentRemainder": "ceil(pool / 10) on the unhealed total in one attribute (R-510, R-511, R-512)"
  },
  "generatedTitles": {
    "ruling": "R-464",
    "note": "Shared titles register. Prefer parsec-titles-v13.js and the localStorage merge. Entries are reused by polity and slot. Generated titles are flagged and go to Administrator / Commissar review.",
    "entries": []
  },
  "rangedCombatCollapse": {
    "ruling": "R-469",
    "map": {
      "Archery": "Archaic",
      "Energy Rifle": "Energy",
      "Energy Pistol": "Energy",
      "Plasma": "Energy",
      "Gauss": "Projectile",
      "Pistol": "Energy",
      "Rifle": "Projectile",
      "Projectile Pistol": "Projectile"
    },
    "rule": "Old Children that collapse into one new Child are summed, capped at the Operator's current Cap, and the excess is refunded as unspent skill points (C-461-2 (a))."
  }
}
);
