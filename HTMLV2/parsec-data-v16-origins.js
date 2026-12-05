/* PARSEC data pack v16 — origins, origin life events, origin flavor, origin descriptions and voice defaults. */
window.PARSEC_DATA = Object.assign(window.PARSEC_DATA || {},
{
  "origins": [
    {
      "id": "vaacci",
      "name": "Vaacci",
      "aliases": [],
      "modifiers": {
        "AGI": 20,
        "DIS": 10,
        "STR": -10,
        "VIT": -20
      },
      "startingSkills": [
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287",
            "R-423"
          ],
          "display": "Vacc Suit (Ship Suit)",
          "note": "Vacc Suit (Ship Suit) is Vacc Suit (Basic Ship Suit) (R-287)."
        },
        {
          "kind": "child",
          "skill": "Survival (Vacuum)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-423"
          ]
        },
        {
          "kind": "child",
          "skill": "Athletics (Agility)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-423"
          ],
          "note": "R-286's row again: Athletics (Agility) is fixed (R-423). No Athletics Parent."
        },
        {
          "kind": "parent",
          "skill": "Mechanic",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-423"
          ],
          "note": "Mechanic (All) = Parent. Source 041bab had Mechanic (Environmental); R-286 governs."
        }
      ],
      "traits": [
        "Radiation resistance",
        "Resistance of the Blue"
      ],
      "weaknesses": [
        "Gravity"
      ],
      "blueChoir": "eligible_if_tolerance",
      "notes": [
        "Psionics is Vaacci-only (R-272).",
        "Traits/weaknesses have no ruled mechanics (Open item 7)."
      ]
    },
    {
      "id": "kuiper-exile",
      "name": "Kuiper Exile",
      "aliases": [
        "Kuiper"
      ],
      "modifiers": {
        "VIT": 20,
        "DIS": 10,
        "STR": -10,
        "SOC": -20
      },
      "startingSkills": [
        {
          "kind": "parent",
          "skill": "Mechanic",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Pilot (Small Craft)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Survival (Hostile)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-281"
          ],
          "note": "Source 'Survival (Deep Kyber)' is Survival (Hostile) (R-281)."
        },
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287",
            "R-423"
          ],
          "display": "Vacc Suit (Ship Suit)",
          "note": "R-286's row again: Vacc Suit (Ship Suit) is fixed (R-423). Ship Suit is Basic Ship Suit (R-287)."
        }
      ],
      "traits": [
        "Radiation resistance",
        "Zero-G Tolerance"
      ],
      "weaknesses": [
        "Gravity"
      ],
      "notes": [
        "Vaacci-descended gene carriers may take Psionics at the Administrator's discretion (R-274)."
      ]
    },
    {
      "id": "lunarite",
      "name": "Lunarite",
      "aliases": [],
      "modifiers": {
        "INT": 20,
        "DIS": 10,
        "VIT": -10,
        "STR": -20
      },
      "startingSkills": [
        {
          "kind": "parent",
          "skill": "Academics",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-423",
            "R-282"
          ],
          "note": "Academics (All) is the Parent. Rank 1, free (R-282)."
        },
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-423",
            "R-287",
            "R-282"
          ],
          "display": "Vacc Suit (Ship Suit)",
          "note": "Vacc Suit (Ship Suit) is Vacc Suit (Basic Ship Suit) (R-287). Rank 1, free."
        },
        {
          "kind": "child",
          "skill": "Science (Applied)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-423",
            "R-282"
          ],
          "note": "Fixed. No Science Parent is granted (R-418's Q2 stands, R-423). Rank 1, free."
        },
        {
          "kind": "child",
          "skill": "Electronics (Computers)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-423",
            "R-282"
          ],
          "note": "Fixed. No Electronics Parent is granted (R-418's Q2 stands, R-423). Rank 1, free. Electronics (Computers) 1 is again guaranteed, so R-418's P-056 note falls away."
        }
      ],
      "traits": [
        "Radiation resistance",
        "Zero-G Tolerance"
      ],
      "weaknesses": [
        "Gravity"
      ],
      "notes": [
        "Vaacci-descended gene carriers may take Psionics at the Administrator's discretion (R-274)."
      ]
    },
    {
      "id": "forge-born",
      "name": "Forge-Born",
      "aliases": [],
      "modifiers": {
        "DIS": 20,
        "STR": 10,
        "DEX": -10,
        "AGI": -20
      },
      "startingSkills": [
        {
          "kind": "parent",
          "skill": "Athletics",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-425"
          ]
        },
        {
          "kind": "child",
          "skill": "Melee (Blunt)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-425",
            "R-282"
          ],
          "note": "Melee (Any) is replaced by the fixed Child Melee (Blunt) (R-425). No Melee Parent."
        },
        {
          "kind": "child",
          "skill": "Ranged Combat (Energy)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287",
            "R-425",
            "R-469"
          ],
          "note": "R-287 made this both Pistol and Rifle; R-425 confirms there is no Origin choice."
        },
        {
          "kind": "child",
          "skill": "Ranged Combat (Projectile)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287",
            "R-425",
            "R-469"
          ]
        },
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287",
            "R-425"
          ],
          "display": "Vacc Suit (Ship Suit)",
          "note": "Vacc Suit (Ship Suit) is Vacc Suit (Basic Ship Suit) (R-287)."
        }
      ],
      "traits": [
        "Thin atmosphere tolerance",
        "cold tolerance"
      ],
      "weaknesses": [],
      "notes": [
        "No weakness is listed in 041bab."
      ]
    },
    {
      "id": "helium-skimmer",
      "name": "Helium Skimmer",
      "aliases": [
        "Skimmer Ouranos"
      ],
      "modifiers": {
        "VIT": 20,
        "STR": 10,
        "AGI": -10,
        "INT": -20
      },
      "startingSkills": [
        {
          "kind": "child",
          "skill": "Advocacy (HCL)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "parent",
          "skill": "Mechanic",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Pilot (Small Craft)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ],
          "note": "Source 041bab had Pilot (Atmospheric); R-286 gives Pilot (Small Craft)."
        },
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287"
          ]
        }
      ],
      "traits": [
        "Radiation resistance",
        "dense atmosphere",
        "High-G tolerance"
      ],
      "weaknesses": [
        "Zero-G"
      ],
      "notes": [
        "'Skimmer Ouranos' means Helium Skimmer (R-339 item 3)."
      ]
    },
    {
      "id": "venusian",
      "name": "Venusian",
      "aliases": [],
      "modifiers": {
        "CHR": 20,
        "DEX": 10,
        "STR": -10,
        "DIS": -20
      },
      "startingSkills": [
        {
          "kind": "parent",
          "skill": "Artistry",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Mechanic (Environmental)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Pilot (Atmospheric)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287"
          ]
        }
      ],
      "traits": [
        "Heat, high pressure and acidity tolerance"
      ],
      "weaknesses": [
        "Cold"
      ],
      "notes": []
    },
    {
      "id": "helios-core",
      "name": "Helios Core",
      "aliases": [
        "Helios"
      ],
      "modifiers": {
        "INT": 20,
        "CHR": 10,
        "AGI": -10,
        "VIT": -20
      },
      "startingSkills": [
        {
          "kind": "child",
          "skill": "Advocacy (HCL)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-425"
          ]
        },
        {
          "kind": "child",
          "skill": "Engineering (Power)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-425",
            "R-282"
          ],
          "note": "Engineering (Any) is replaced by the fixed Child Engineering (Power) (R-425). No Engineering Parent."
        },
        {
          "kind": "parent",
          "skill": "Science",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-425"
          ]
        },
        {
          "kind": "child",
          "skill": "Vacc Suit (Basic Ship Suit)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-287",
            "R-425"
          ],
          "display": "Vacc Suit (Ship Suit)",
          "note": "Vacc Suit (Ship Suit) is Vacc Suit (Basic Ship Suit) (R-287)."
        }
      ],
      "traits": [
        "Radiation resistance",
        "Zero-G tolerance"
      ],
      "weaknesses": [
        "Poor vision in the dark"
      ],
      "notes": []
    },
    {
      "id": "true-human",
      "name": "True Human",
      "aliases": [
        "True Human (OEA)",
        "OEA"
      ],
      "modifiers": {},
      "startingSkills": [
        {
          "kind": "child",
          "skill": "Advocacy (OEA)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "child",
          "skill": "Mechanic (Environmental)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ]
        },
        {
          "kind": "parent",
          "skill": "Medic",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286",
            "R-280"
          ]
        },
        {
          "kind": "child",
          "skill": "Survival (Planetary Ruin)",
          "rank": 1,
          "status": "canon",
          "rulings": [
            "R-286"
          ],
          "note": "Survival (Planetary Ruin) has no write-up; it appears only in the Skill List."
        }
      ],
      "traits": [
        "True Human"
      ],
      "weaknesses": [
        "Radiation and Zero-G"
      ],
      "blueChoir": "barred",
      "notes": [
        "Stat Modifiers: None (041bab). True Humans are barred from the Blue Choir at every rung (R-342)."
      ]
    }
  ],
  "originLifeEvents": {
    "Vaacci": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Clan Elder)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Clan Elder",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival clan)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival clan",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect (four bands: 26-30, 31-35, 36-40, 41-45)",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Pilot (Small Craft) (R-306; l.352)",
        "effects": [
          {
            "type": "skill_named",
            "skill": "Pilot (Small Craft)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice (R-306)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          },
          {
            "type": "skill_named",
            "skill": "Child of choice (R-306)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow Belter)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow Belter",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (clan elder)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "clan elder",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 Electronics (Comms & Sensors). Proposal: the source's \"Electronics/Sensors\" (l.374) mapped by R-028's merge; R-307 ruled this only for Kuiper",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_named",
            "skill": "Electronics (Comms & Sensors)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Privateer Captain)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Privateer Captain",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high Ice-Commodore)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high Ice-Commodore",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT (R-309 applied)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (Hetman)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Hetman",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "Hetman",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Iron Mother Kin)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Iron Mother Kin",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "Kuiper Exile": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Corporate Overseer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Corporate Overseer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival faction)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival faction",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Pilot (Small Craft) (R-306)",
        "effects": [
          {
            "type": "skill_named",
            "skill": "Pilot (Small Craft)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow worker)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow worker",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (faction supervisor)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "faction supervisor",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 Electronics (Comms & Sensors) (R-307)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_named",
            "skill": "Electronics (Comms & Sensors)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Senior Officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Senior Officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking HNA officer)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking HNA officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (HDL Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "HDL Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "HDL Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Primary Corp Executive)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Primary Corp Executive",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "Lunarite": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Pure Logic Overseer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Pure Logic Overseer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 10,
        "rangeRaw": "07-10",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 11,
        "hi": 12,
        "rangeRaw": "11-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival faction)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival faction",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Child of choice (R-438). The source name \"(Technical Analysis)\" is not a skill and gives no restriction (R-306, R-341).",
        "effects": [
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-438",
              "R-306",
              "R-341"
            ]
          }
        ],
        "status": "canon",
        "notes": [
          "R-438: Lunarite Background Event 46-50 grants +1 rank in one Child of the player's choice. Source label '(Technical Analysis)' is not a skill."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md",
        "ruling": "R-438"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow student)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow student",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (Academy Professor)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "Academy Professor",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 Persuasion (Diplomat). Proposal: the source's \"(Diplomacy)\" (l.282) mapped to the ruled Child name",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_named",
            "skill": "Persuasion (Diplomat)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Senior Official)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Senior Official",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking LTS member)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking LTS member",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT (R-309 applied)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (LTS Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "LTS Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "LTS Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Technocratic Elite)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Technocratic Elite",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "Forge-Born": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Crimson Directorate Overseer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Crimson Directorate Overseer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival legion)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival legion",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Athletics (Crimson Brawl) (R-306)",
        "effects": [
          {
            "type": "skill_named",
            "skill": "Athletics (Crimson Brawl)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow recruit)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow recruit",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (senior officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "senior officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 Vacc Suit (Crimson Plate)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_named",
            "skill": "Vacc Suit (Crimson Plate)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Forge-Master)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Forge-Master",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking Guard officer)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking Guard officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (Synod Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Synod Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "Synod Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Crimson Guard Elite)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Crimson Guard Elite",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "Helium Skimmer": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (HCL Overseer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "HCL Overseer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival creche)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival creche",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Pilot (Atmospheric). Proposal: the source's \"(Atmospheric Piloting)\" (l.292) read as that Child (R-306)",
        "effects": [
          {
            "type": "skill_named",
            "skill": "Pilot (Atmospheric)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow creche-mate)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow creche-mate",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (senior diver)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "senior diver",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 Child: source \"(Deep Dive)\" (l.313). No such skill exists. Proposal: Pilot (Atmospheric), or one Child of choice if that's taken (Open item 5)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (HCL Officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "HCL Officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking creche leader)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking creche leader",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT (R-309 applied)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (HCL Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "HCL Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "HCL Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Corporate Elite)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Corporate Elite",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "Venusian": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Guild Overseer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Guild Overseer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival faction)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival faction",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Child of Pilot or Artistry. Proposal: the source's \"(Piloting or Artisan)\" (l.289) read under R-306",
        "effects": [],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow citizen)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow citizen",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (senior pilot or guild member)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "senior pilot or guild member",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 specialized skill, none named (l.310). Proposal: one Child of choice (P2)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Concord officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Concord officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking city leader)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking city leader",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT (R-309 applied; the source reads \"2nd to max career roll\")",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (IPC Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "IPC Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "IPC Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Procurator)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Procurator",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "Helios Core": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Corporate Rival)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Corporate Rival",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival executive track)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival executive track",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Academics (Economics) or Academics (Strategic Planning). Proposal: the source's \"(Market Analysis or Logistics)\" (l.311) mapped to ruled Children (Open item 5)",
        "effects": [
          {
            "type": "skill_named",
            "skill": "Academics (Economics)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow Core candidate)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow Core candidate",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (senior auditor or officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "senior auditor or officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 specialized skill, none named (l.332). Proposal: one Child of choice (P2)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Compliance officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Compliance officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking executive)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking executive",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT (R-309 applied)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (Directorate Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Directorate Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "Directorate Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Carlton Circle)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Carlton Circle",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md"
      }
    ],
    "True Human": [
      {
        "lo": 1,
        "hi": 3,
        "rangeRaw": "01-03",
        "impact": "-2d10 VIT, -4d10 career roll, Enemy (Purity Commissar)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "4d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "Purity Commissar",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 4,
        "hi": 6,
        "rangeRaw": "04-06",
        "impact": "-1d10 VIT, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 7,
        "hi": 9,
        "rangeRaw": "07-09",
        "impact": "-1d10 AGI, -3d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 10,
        "hi": 12,
        "rangeRaw": "10-12",
        "impact": "-1d10 VIT, -2d10 career roll",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 13,
        "hi": 15,
        "rangeRaw": "13-15",
        "impact": "-2d10 career roll, Enemy (rival faction)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "enemy",
            "label": "rival faction",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 16,
        "hi": 18,
        "rangeRaw": "16-18",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 19,
        "hi": 21,
        "rangeRaw": "19-21",
        "impact": "-1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": -1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 22,
        "hi": 25,
        "rangeRaw": "22-25",
        "impact": "-1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": -1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 26,
        "hi": 45,
        "rangeRaw": "26-45",
        "impact": "No mechanical effect (four bands: 26-30, 31-35, 36-40, 41-45)",
        "effects": [
          {
            "type": "none"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 46,
        "hi": 50,
        "rangeRaw": "46-50",
        "impact": "+1 Child of the player's choice; the source's \"(Stewardship)\" (l.259) is flavor, not a skill. RULED (R-341)",
        "effects": [
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 51,
        "hi": 55,
        "rangeRaw": "51-55",
        "impact": "+1d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 56,
        "hi": 60,
        "rangeRaw": "56-60",
        "impact": "+1d10 VIT",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 61,
        "hi": 65,
        "rangeRaw": "61-65",
        "impact": "+1d10 career roll, +1 Child of choice (R-306)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "1d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "skill_child_choice",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          },
          {
            "type": "skill_named",
            "skill": "Child of choice (R-306)",
            "ranks": 1,
            "status": "canon",
            "rulings": [
              "R-306"
            ]
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 66,
        "hi": 70,
        "rangeRaw": "66-70",
        "impact": "+1d10 AGI, Ally (fellow citizen)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "ally",
            "label": "fellow citizen",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 71,
        "hi": 75,
        "rangeRaw": "71-75",
        "impact": "+2d10 career roll",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 76,
        "hi": 80,
        "rangeRaw": "76-80",
        "impact": "+1d10 INT, Ally (Order elder)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "INT"
          },
          {
            "type": "ally",
            "label": "Order elder",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 81,
        "hi": 85,
        "rangeRaw": "81-85",
        "impact": "+2d10 career roll, +1 specialized skill, none named (l.280). Proposal: one Child of choice (P2)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "2d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          }
        ],
        "status": "proposal",
        "notes": [
          "Contains a Proposal mapping. Present as optional; do not silently apply as canon."
        ],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 86,
        "hi": 90,
        "rangeRaw": "86-90",
        "impact": "+2d10 VIT, Contact (Vigilance officer)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "VIT"
          },
          {
            "type": "contact",
            "label": "Vigilance officer",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 91,
        "hi": 95,
        "rangeRaw": "91-95",
        "impact": "+3d10 career roll, Ally (high-ranking Conclave member)",
        "effects": [
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "ally",
            "label": "high-ranking Conclave member",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 96,
        "hi": 98,
        "rangeRaw": "96-98",
        "impact": "+2d10 AGI, +1d10 VIT (R-309 applied; the source l.289 reads \"2nd to max career roll\")",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "2d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 99,
        "hi": 99,
        "rangeRaw": "99",
        "impact": "+3d10 career roll, +1d10 AGI, Elite contact (Council Liaison)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Council Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          },
          {
            "type": "elite_contact",
            "label": "Council Liaison",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      },
      {
        "lo": 100,
        "hi": 100,
        "rangeRaw": "100",
        "impact": "+3d10 career roll, +1d10 AGI, +1d10 VIT, Contact (Council Elder)",
        "effects": [
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "AGI"
          },
          {
            "type": "stat_dice",
            "sign": 1,
            "dice": "1d10",
            "stat": "VIT"
          },
          {
            "type": "career_roll_dice",
            "sign": 1,
            "dice": "3d10",
            "placement": "first_car_flat",
            "status": "canon",
            "note": "R-433: a flat amount added to the final CAR of the first career application, after ×OAM and −CD (same placement as R-324). Always applied.",
            "ruling": "R-433"
          },
          {
            "type": "contact",
            "label": "Council Elder",
            "status": "proposal",
            "note": "Proposal P3: event Ally/Enemy/Contact results are added to those from the SOC row."
          }
        ],
        "status": "canon",
        "notes": [],
        "source": "parsec-chargen/origins/rules-lawyer-mechanics-2026-11-23.md (True Human addendum)"
      }
    ]
  },
  "originFlavor": {
    "Helios Core": {
      "identity": "- The engineered executive class of the HCL: assembled by genetic pairing, gestated in artificial wombs, raised in creches; shaped to maximize market share and profit; \"empathy… treated as defects\" (Doc-Helios L9; FSI L3518).\n- Hold proprietary control of the most advanced tech; leverage is the Gen 3 fusion brick and outer-system ³He, deuterium and metallic hydrogen (Doc-Helios L11; hcl.md §2).\n- Location range: Mercury (Palatial Habitat, Calyx Array) inward anchor; Jovian and Saturnian HQs; officers' residences at Triton Forge (hcl.md §6-7; FSI L13232).\n- Severance hit Mercury hardest; outer skimming and refineries kept fuel flowing (Doc-Origins L193-197).\n- The League seeks permanent asymmetry rather than open war (FSI L4293-4295). Currency is Scrip (FSI L12794, per Commissar).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon HC2):** the British Empire with a mercantilist mindset, paired with the Kuiper as transported-convict Australia (`origin-voice.md`; `entries/hcl.md` L370; `entries/kuiper-exiles.md` L291; `parsec-culture/helios-core.md` L24-26).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/helios-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\n**Canon:**\n\n- Donors are recorded as **Sire** and **Dam**, never \"parents\" ([HC1]).\n- A Helios person's **surname is their creche** ([HC3]). \"Creche is family\"; creche-mates are siblings (`parsec-culture/helios-core.md` L29, L36).\n- Full name is **name + creche + generation**, e.g. Edmund Harrowgate IV ([HC7]). Generation / **Cohort** is which birthing of that Sire/Dam pairing the person comes from; older lineages have higher numbers, newer pairings lower numbers ([HC7], [HC13]). Casual use usually omits the numeral (`parsec-culture/helios-core.md` L38). Example of the Cohort wording: \"the 47th Cohort of Ravensworth\" ([HC13]).\n- The **Carltons are exempt** from the creche-surname rule ([HC4]). *(Lore: reason omitted, GM-ONLY per HC6.)*\n\n**Approved creche surnames** (Tully 2026-10-29, revised to clear clashes; Carlton struck as a creche): Harrowgate, Ellesmere, Kingsmere, Whitcastle, Wycombe, Hartington, Pembridge, Wexley, Stowmarket, Fairhaven, Lockeridge, and **Ravensworth** (oldest line) (`parsec-culture/helios-core.md` L32-34, L40; [HC10], [HN1]). Retrofit readings of existing surnames as creches (kept): Kest, Vale, Kell, Milton, Arkwright, Ennet (`parsec-culture/helios-core.md` L35).\n\n**Proposal given names** (`parsec-culture/helios-core.md` L30-31):\n\n- Masculine: Edmund, Rupert, Alistair, Percival, Hugo, Sebastian, Ambrose, Crispin, Lucian, Barnaby, Jasper, Tobias\n- Feminine: Philippa, Clementine, Imogen, Rosalind, Georgiana, Henrietta, Cordelia, Beatrix, Honora, Verity, Prudence, Augusta\n\nAttested Cohort-style names: Augusta Ravensworth XXII (regent 2262-2270, RV1); Marcus Ravensworth XXIV, Acting CEO 2270-2283 ([VC3]). Nina Whitcastle and Tomas Wycombe are exiled clerks ([HN2]).\n\n**Polity / habitat variants:** executive creche training at the Palatial Habitat (FSI L4170). Naval mentoring creches at Triton Forge",
      "internalStructure": "- **Chairman** elected by a committee of major-corporation CEOs; the Carlton line holds the seat; **Carlton IV** since 2283 (Doc-Helios L19; R 10-15 S12 l.243). Regency 2262-2283 under Acting CEOs Augusta Ravensworth XXII and Marcus Ravensworth XXIV (RG1 l.801; VC3).\n- **Pillars:** fusion bricks/resources, the Helios Compliance Directorate, Helios Naval Command (Doc-Helios L25).\n- **Corporations** (Tully-approved; hcl.md §6): Helios Compliance Directorate (HCD, \"most quietly powerful\", Doc-Helios); Helios Fusion Dynamics (HFD, leads fusion-brick share, ZC3); Zhao-Camillis (restored rival; leads advanced Charon-compliant warp drives, ZC2-ZC3); Outer System Resource Conglomerate (OSRC, oversees Skimmer creches); Apex Materials Syndicate; Helios Logistics Imperium; Core Security Solutions (CSS, Helios Core intelligence arm, R 10-07 #13); Prometheus Applied Sciences; Helios Naval Command; Helios Fleetworks (warships, Mercury band).\n- Official ethos is meritocracy; in practice patronage and a self-perpetuating bureaucracy (Doc-Helios L23).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High-status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- The **Carlton line** and the Chair (exempt, dynastic).\n- **Ravensworth** — oldest creche, 47 Cohorts; has filled power gaps as regents and top advisors ([HC10], RG1, [VC3]).\n- The **Carlton Circle** and the **executive creche** (Ravensworth, Accepted Nov 23 2026) at the Palatial Habitat (`parsec-culture/helios-core.md` L19; FSI L4141, L4170).\n- CEOs and senior officers of the Board corporations, especially HFD (fusion-brick prestige; rivals restored Zhao-Camillis [ZC2]) and the compliance / intelligence arms (HCD, CSS).\n\n**Lower official standing (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- Newer Sire/Dam pairings (lower Cohort numbers) ([HC7]; Commissar reading: high numbers carry the prestige of a long proven line, `parsec-culture/helios-core.md` L38).\n- Helios posted to Triton Forge mentoring or frontier liaison work — still Core, but away from Mercury (FSI L13232).\n- Exiles to the Kuiper (hostile-takeover losers, taken-over firms, those who bred against tradition) cease to rank as Core and become Kuiper ancestors ([Ruling 2026-10-10 #8]).\n\n**Proposal only, not canon:** a quiet \"defective empath\" underclass inside the Core (`parsec-culture/helios-core.md` L21). Youth-table empathy-as-defect color is in Tully's Helios Core doc (`entries/hcl.md` L97-98) but has not been ruled as a formal underclass.",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.295-335, §7.\n- Lore context: executives, researchers, regulators, naval officers (Doc-Origins L23; FSI L13232).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Catastrophic creche failure during optimization cycle. Blamed for genetic inefficiency; powerful rival gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Failed critical performance evaluation. Permanent mark on efficiency record and delayed advancement."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Simulation failure during high-stakes market war exercise. Public ranking drop within the creche."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Detected emotional response during stress testing. Flagged for residual empathy defect."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Outmaneuvered in early resource allocation contest. Rival spreads damaging efficiency reports."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed quota simulation. Mandatory corrective conditioning assigned."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor physiological rejection during enhancement cycle. Temporary performance reduction."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with suboptimal peer group. Light disciplinary notation on record."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed successful hostile takeover simulation. Reinforces competitive doctrine."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Standard creche optimization and market theory instruction. Routine evaluations."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family genetic line meets minor efficiency benchmark. Small recognition within the cohort."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame difficult multi-variable optimization test. Builds quiet competitive confidence."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Excelled in early resource allocation exercises. Quiet respect from instructors."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by senior Helios Core executive. Minor recommendations noted."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured intensive physiological and psychological stress testing. Endurance improved."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to successful creche-wide efficiency project. Recognition from evaluators."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Formed strategic alliance during competitive exercise. Loyal peer contact gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for exceptional predictive modeling. Eases entry into elite executive tracks."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced corporate warfare and compliance tactics. Strong recommendations."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in high-level market domination simulation. Opens advanced corporate tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in identifying inefficiency within the creche. Gains useful internal contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Distinguished performance in final optimization trials. Ally ensures preferential placement."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for exceptional efficiency and cold decision-making. Cohort-wide prestige."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed major inefficiency or internal threat. Liaison guarantees high-clearance path."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary performance in final trials. Direct path toward elite executive or special projects status."
        }
      ],
      "source": "parsec-chargen/origins/helios.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "Helium Skimmer": {
      "identity": "- Engineered human variant, manufactured by the HCL from seed stocks in artificial wombs and raised in creches as laborers who dive Jupiter, Saturn, Uranus and Neptune for ³He, deuterium, metallic hydrogen and noble gases (Est., helium-skimmer.md §2, FSI L2537).\n- Bred subservient to the Helios Core yet fearless adrenaline-seekers; the two drives conflict (FSI L2538).\n- Work gas-giant orbits and atmospheres, not ship crews in Hardspace (RS14, RS18). Depend on survival nanites the HCL can withhold (FSI L2539; N1); radiation treatments are a separate annual procedure (RS21). The HCL manufactures the Skimmers' proprietary survival nanites.\n- Location range: the four gas giants and their moons (FSI L2537; helium-skimmer.md §6-7).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon HS1):** the Gurkhas — a people raised to serve the imperial power (Helios Core / British Empire), fiercely loyal, proud of their own traditions, serving on terms rather than as equals (`origin-voice.md`; `entries/helium-skimmer.md` L181; `parsec-culture/skimmers.md` L46).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/helium-skimmer-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\n**Canon [HS3]:** full name = first name + creche surname + generation + earned dive call sign, e.g. \"Kiran Icebreaker XII, call sign Hailstone\" (`entries/helium-skimmer.md` L181-182; `parsec-culture/skimmers.md` L50). Generation follows the Helios Cohort/numeral practice ([HC7], [HC13]). Casual use may drop the numeral, as with Helios.\n\n**Canon short clan-surname forms [HS3]:** Diver, Stormrider, Callisto, Harvester, Abyss, Azure, Ringbreaker, Icebreaker. Roman generation numerals. *(Lore: one attested full-creche-name example omitted here for GM-ONLY reasons.)* **Open for Lore/Tully:** when to use the short form vs the full creche name in formal style.\n\n**Proposal first names and call signs** (`parsec-culture/skimmers.md` L51-54; Tully asked to save them; [HS3] later made the *pattern* canon):\n\n- Masculine: Bahadur, Kiran, Dil, Ram, Hari, Prem, Tek, Nar, Jit, Lal\n- Feminine: Sunita, Maya, Pema, Sita, Laxmi, Dolma, Kamala, Gita, Bina, Asha\n- Call signs: Sinker, Redline, Blackout, Crush, Spark, Gyro, Hailstone, Fathom, Burnout, Whiplash\n\nDonors, if ever named in play, should follow Helios usage as **Sire** and **Dam** ([HC1]), not \"parents\"; whether Skimmers use that vocabulary on the record is unstated (`entries/helium-skimmer.md` L180).\n\n**Polity / habitat variants:** each of the eight creches has a home facility (Zeus Spire Citadel, Stormrider Roost, Callisto Lines, Titan Deepwell Station, Ringbreaker Spire, Azure Deep Station, Icebreaker Bastion, Triton Abyss Citadel) ([HS2]; `entries/helium-skimmer.md` L75-84, L93). HCL keeps a separate oversight habitat in the same orbit as a Skimmer facility (FSI L4152; Jovian Oversight Habitat, Uranus Oversight Facility — names Grok).",
      "internalStructure": "- **Eight creches** (Tully ordered 3 Jupiter, 2 Saturn, 2 Uranus, 1 Neptune; descriptions Grok, Tully-kept) (helium-skimmer.md §6; HS2): Zeus Diver, Io Stormriders, Callisto Rifles (Jupiter); Titan Deep Harvesters, Ringbreaker (Saturn); Azure Deep, Icebreaker (Uranus); Triton Abyss, the sole Neptune creche (R 10-15 S5).\n- Callisto Rifles: \"the most martial of the Skimmers who serve as Marines in the HCL navy\" (Est., FSI L2699; HS4 replaces \"Ganymede Vanguard\").\n- **HCL oversight:** a corporate citadel paired with Skimmer industry for quotas and regulatory oversight (FSI L2538); an HCL oversight habitat shares each Skimmer facility's orbit (FSI L4152).\n- **Politics:** loyalist creches, thrill-seeking independents, secret rebels tied to the IPC and Vaacci (Tully-approved, FSI L2552, L2822); \"some Creche having secretive ties to the IPC and the Vaacci\" (FSI L2540).\n- **Helium Jumpers:** the Skimmer independence movement (R 10-15 S7).\n- **History:** 2257-2270 creches went independent and seized the empty Supreme Director seat; uprising crushed 2270 (S1, S12, TD8). Some creches still want to break the chains (S1).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High official / HCL status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Zeus Diver Creche** (Jupiter) — largest, most prestigious; loyal to the HCL for status; Zeus Spire Citadel (FSI L2734; Tully: a Skimmer facility, L4152).\n- **Callisto Rifles Creche** [HS2] (Jupiter) — the most martial; serve as Marines in the HCL navy; fiercely loyal (FSI L2699, L2706). Habitat: Callisto Lines [HS2].\n\n**Mid, loyal for equipment (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Titan Deep Harvesters Creche** (Saturn) — pragmatic industrial specialists; loyal for equipment (FSI L2754). Habitat: Titan Deepwell Station [HS2].\n\n**Neutral / cross-polity (mid; Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Azure Deep Creche** [HS2] (Uranus) — stoic noble-gas specialists; neutral; IPC scientific contacts (FSI L2778). Habitat: Azure Deep Station [HS2].\n\n**Lower official HCL standing; higher independence (Accepted (Tully via PARSEC Commander, Nov 23 2026)).** Dive prestige among Skimmers may still be high:\n\n- **Io Stormriders Creche** (Jupiter) — independent streak; suspected rebels; Vaacci / Blue Choir contacts (FSI L2744). Habitat: Stormrider Roost [HS2].\n- **Ringbreaker Creche** (Saturn) — wilder; ties to independents and Vaacci (FSI L2766).\n- **Icebreaker Creche** (Uranus) — higher independence rate (FSI L2788).\n- **Triton Abyss Creche** (Neptune) — deepest divers; unusual autonomy; rumored Kuiper-independent and Vaacci contacts (FSI L2798; [S5]).\n\nThe **Helium Jumpers** ([S7]) are a movement across creches, not a ninth creche. Some Venusian factions (Descent League, Free Horizon Compact) claim kinship (FSI L3289, L3292, L3441, L3465).",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.210-252, §7.\n- Lore context: divers, refinery labor, HCL Marines (Callisto Rifles) (FSI L2537, L2699).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Family creche involved in failed rebellion. Nanite restrictions and powerful corporate enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Severe dive training accident. Lasting injury and disciplinary record mark."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Failed critical atmospheric navigation drill. Creche reprimand and reduced status."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Family accused of secret Vaacci contacts. Increased surveillance and social ostracism."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of sabotage during joint dive operation. Rival creche spreads damaging rumors."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed quota during early dive shift. Mandatory extra dangerous training punishment."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor atmospheric breach during training dive. Vacuum exposure and scarring."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with known independence sympathizers. Light creche reprimand."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed successful emergency dive recovery. Reinforces training without harm."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine creche life and basic dive simulations. Standard evaluations."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family creche meets minor quota bonus. Small recognition within the creche."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame difficult high-pressure simulation. Builds quiet resilience."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Excelled in youth dive simulation. Quiet respect from instructors."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by veteran diver. Minor recommendations noted on record."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Survived intense pressure training. Endurance confidence boost."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to successful training harvest. Recognition by creche leaders."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded during dangerous emergency drill. Loyal dive partner gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for exceptional navigation talent. Eases elite dive team entry."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced atmospheric tactics. Strong recommendations."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in high-pressure simulation. Opens advanced creche tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving creche emergency. Gains useful corporate contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Distinguished performance in joint operation. Ally ensures better posting."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for record training dive. Creche-wide prestige."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed rival creche disloyalty. Liaison guarantees high-clearance placement."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary performance in final youth trials. Direct path to elite diver status."
        }
      ],
      "source": "parsec-chargen/origins/helium-skimmer.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "Kuiper Exile": {
      "identity": "- One of three HCL origins (with Helios Core and Helium Skimmers) (kuiper-exiles.md §2, FSI L4265).\n- \"The HCL's undesirables\": descendants of those in failed hostile takeovers, the corporations taken over, or backers of the Skimmer bid for the HCL (R 10-10 #8 l.102). Mixed people from every origin; long-time ice dwellers have a brooding, Vaacci-like character (Doc-Origins L209).\n- Closer to the Vaacci than to their HCL masters; the Blue Choir is making inroads (FSI L1319). Some favor independence, most of those aligned with Vaacci clans (R 10-10 #4).\n- Location range: the Kuiper, from Neptune's closest orbital point to Sol out to Sol's fringes; largest population on Triton (R 10-10 #2-#3 l.96). HCL patrols key objects and corridors; most of the Kuiper is \"vacant in practice\" (KC1 l.576).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon KC2):** transported-convict Australia; temperament is gallows humor on top, quiet longing underneath (`origin-voice.md`; `entries/kuiper-exiles.md` L288; `parsec-culture/kuiper.md` L34-35). Paired with Helios Core as the British Empire / mercantilist parent ([HC2]).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/kuiper-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\nUnlike the Helios, the Kuiper have families and use **family surnames**, not creche names (FSI L13277; `entries/kuiper-exiles.md` L48, L291). Corporate / HCL paper names may sound dry and official; folk names should sound plain, working-class and wry (`parsec-culture/kuiper-name-audit.md` L10-12). **\"Kyber\"** is a spelling variant; **Accepted (Tully via PARSEC Commander, Nov 23 2026), item 4:** keep it as in-world slang, like \"Oz,\" and use \"Kuiper\" in formal text (`kuiper-name-audit.md` L74). Do not call Kuiper groups \"houses\"; Tully uses \"Factions\" (FSI L1315). Approved folk wording: \"outfits\" (`kuiper-name-audit.md` L138-139).\n\n**Proposal name lists** (`parsec-culture/kuiper.md` L41-45; convict-Australian flavor; Tully asked to save them):\n\n- Masculine: Jack, Ned, Mick, Tom, Bill, Paddy, Harry, Joe, Clem, Wally, Bert, Danny\n- Feminine: Molly, Bridie, Kate, Maggie, Annie, Nell, Ruby, Sal, Tess, Elsie, Ivy, Polly\n- Family: Kelly, Flanagan, Doyle, Hardacre, Coldwater, Barrow, Tallow, Farrow, Grimshaw, Longhaul, Tuckett, Ashby\n\nAttested picks later used with Tully's choice: Mick \"Lofty\" Grimshaw (OVTC) (`preliminary-findings.md` L113-114). Nina Whitcastle and Tomas Wycombe are exiled Helios clerks given creche surnames ([HN2]), not a Kuiper family-name pattern.\n\n**Polity / habitat variants:** Triton Forge is a company town under the ice, nominally NFC / CFH / DRMG, with HCL parent interests as the true masters (FSI L13277). Driftless Hold is the Kuiper black market ([Ruling 2026-10-10 #5]). HCN is the HCL navy prefix ([Ruling 2026-10-07 #8]), not a Kuiper folk prefix.",
      "internalStructure": "- \"Rather than clans,\" HCL corporations and subsidiaries act as Factions; a Primary Corporation oversees all Kuiper operations, closely aligned with the HCL Navy. Factions jockey for Primacy (Est., FSI L1315-1318). Less factional than the Vaacci: more cooperation, rivalry mostly economic (FSI L1564).\n- **Helios Deep Logistics (HDL)** — the Primary Corporation; most loyal; best second-/third-hand ships; \"eyes of the HCN\" (R 10-10 #6 l.100).\n- **Helios Naval Auxiliary (HNA)** — controls the half of the Kuiper opposite Neptune; junior partner, little trust either way (R 10-10 #6).\n- **Neptune Forge Combine (NFC), Cryo Frontier Holdings (CFH), Deep Reach Mining Guild (DRMG)** — official operators of Triton Forge; the HCL parent interests are \"the true masters\" (FSI L13277). NFC under Triton's crust (FSI L1443).\n- **Scattered Disk Prospecting (SDP)** — Triton Forge's rival faction (FSI L13274).\n- Also Tully-approved names: Aphelion Ice & Logistics (AIL), Kuiper Survey Ventures (KSV), Outer Veil Trade Consortium (OVTC) (KR1; roles are Grok).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High-status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Helios Deep Logistics (HDL):** the Primary Corporation; most closely aligned and most loyal; gets the best second- and third-hand ships for its security forces; extends the eyes of the HCN ([Ruling 2026-10-10 #6]).\n- Official co-operators of Triton Forge: **Neptune Forge Combine (NFC)**, **Cryo Frontier Holdings (CFH)**, **Deep Reach Mining Guild (DRMG)** (FSI L13277). NFC is heavy industry aligned with HCL military; DRMG is meritocratic / \"clan-like\" and strongly sympathetic to Vaacci ideals (`entries/kuiper-exiles.md` L111, L115) — industrially important, politically less trusted by the HCL. **Update [KS10-KS11, Tully 2026-11-23]:** DRMG is Medium SOC and seated in the family ice-crust city.\n\n**Mid / junior (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Helios Naval Auxiliary (HNA):** operational control of the half of the Kuiper opposite Neptune's current position; a junior partner, without great trust or loyalty either way ([Ruling 2026-10-10 #6]).\n\n**Lower-status or peripheral (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Scattered Disk Prospecting (SDP):** fringe explorers and claim-stakers, legally gray (`entries/kuiper-exiles.md` L117).\n- **Outer Veil Trade Consortium (OVTC):** merchant / gray-market middlemen (`entries/kuiper-exiles.md` L114).\n- Independence-minded outfits beyond the company towns, in the vacant majority of the Kuiper ([KC1]; `parsec-culture/kuiper.md` L39).",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.75-122, §7.\n- Lore context: ice claims, mining, survey, salvage, cutters; HDL/HNA security posts (Doc-Origins L51, L209; R 10-10 #6).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Catastrophic radiation leak during family shift. 30 dead. Blamed for poor maintenance; powerful corporate enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Navy raid on family ice claim. Torch-burn scars from evasion; heavy quota debt scars the record."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Failed cutter navigation drill. Cutter flares on scopes, drawing HCL pursuit and a reprimand."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Knife-fight during a black-market deal leaves scars. Lingering weakness from unresolved faction debt."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of claim-jumping in a joint operation. Cleared, but a rival faction spreads damaging rumors."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed mining quota during a DRMG shift. Mandatory void-walk punishment delays training."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor hab-breach during a gray-market run. Vacuum exposure disrupts growth and leaves scars."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with a suspected CRC sympathizer. Light corporate reprimand and increased surveillance."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed a small systems glitch resolved. Reinforces technical skills without lasting harm."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine corporate life on a remote station. Standard drills and quota work."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family meets a minor quota bonus. Small corporate recognition and pride."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame a small HNA inspection. Builds quiet compliance resilience."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Assisted in an emergency cutter maneuver. Quiet respect from a senior pilot."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by a veteran technician. Minor recommendations noted on record."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured a radiation spike during a survey. Survival confidence boost."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to a successful claim survey. Grit recognized by supervisors."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded during a high-risk evasion run. Loyal crew partner gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for tagging an anomalous ice formation. Eases specialist academy entry."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced survey routes. Strong recommendations for elite teams."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in a long-range observation sim. Opens advanced monitoring tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving a station emergency. Gains a useful corporate contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Thwarted a smuggling attempt on station. Ally ensures a better posting."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for discovering a valuable resource node. Corporate prestige for top roles."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed rival faction sabotage. Liaison guarantees high-clearance placement."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary survey under extreme conditions. Direct path to an elite corporate track."
        }
      ],
      "source": "parsec-chargen/origins/kuiper.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "Lunarite": {
      "identity": "- Descendants of the first humans adapted to low gravity and radiation; explorers, first settlers, arbiters, CAS technocrats, vault keepers of human history; the bureaucratic, logistical and technocratic heart of the IPC (Est., lunarites.md §2, FSI L316).\n- Oldest extraplanetary branch of humanity; Luna is the cradle of the CAS (FSI L1666; Doc-Origins L151).\n- Location range: mostly born and raised on Luna; also Phobos and the Jovian moons the Treaty of Charon permits (FSI L1666).\n- Vaacci and Kuiper are their \"cousins\"; most Vaacci descend from Lunarites (FSI L1666; VA4).\n- From a young age Lunarites learn disciplines to suppress emotional responses and apply logic; outsiders see this as cold (R 10-12 #8; via Commissar).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon LU1):** Switzerland — consensus and committees, careful neutrality, regulation for everything, and banking secrecy (mirroring the charter's grey areas and CTAB) (`origin-voice.md`; `entries/lunarites.md` L240; `parsec-culture/lunarites.md` L40).\n- **Proposal** secondary color only (not canon): EU treaty bureaucracy; Imperial Chinese scholar-officials (`parsec-culture/lunarites.md` L41; `entries/lunarites.md` L241).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/lunarite-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\n**Proposal convention** (Swiss mix of German, French, Italian and Romansh; Tully asked to save the table, 2026-10-29): people on Selene often use a double given name across two languages, e.g. Gian-Luca (`parsec-culture/lunarites.md` L45-50). Family surnames, not creche names — no canon Lunarite creche-surname rule exists.\n\n- Men: Lukas, Matthias, Reto, Urs, Benoît, Thierry, Fabrizio, Silvan, Gion, Dario, Beat, Linard\n- Women: Annelies, Seraina, Mirjam, Ursina, Corinne, Élodie, Chiara, Ladina, Martina, Flurina, Regula, Nadine\n- Ambiguous: Andri, Gian-Luca, Dominique, Mika, Noa, Robin, Andrea, Jan, Kim, Sascha, Laurin, Toni\n- Surnames: Brunner, Favre, Rossetti, Caduff, Keller, Dubois, Bernasconi, Steiner, Margadant, Zürcher, Perrenoud, Gubler\n\nAttested later picks in that vein: Dr. Reto Margadant / Margadant Instrumente AG (`preliminary-findings.md` L115). Charles-Édouard Jeanneret is a Venusian artist, kept as a homage, not a Lunarite name ([LU2]; FSI L3883).\n\n**Polity / habitat variants:** Selene (IPC capital, much of the city in the crust) vs Copernicus Orbital Shipyards vs the OEA farm-dome complex vs Phobos engineering enclaves vs permitted Jovian moons (`entries/lunarites.md` L111-116). No evidence of habitat-specific formal name particles.",
      "internalStructure": "- **IPC role:** Luna hosts the Technology branch, the **Lunar Technocratic Synod (LTS)**; host origin holds a majority of seats (LU4 l.816; IG2, IG3). Selene is the IPC capital; the Grand Concordat Hall is where the three branches meet (FSI L3871, L3883).\n- **Local government:** Lunar Directorate Assembly (TD1, LU3, LU4).\n- **Intelligence:** Lunarite military/technical intelligence agency, CTAB (\"the Quiet Archive\"), parallel to Concordance Fleet Command; Lunarites wrote the IPC charter with grey areas (R 10-12 #1, #17; via Commissar). Vault Judges have the final legal say (FSI L12395).\n- **Records culture:** every IPC action is filed to the Vault; Lunarites built the IPC admin system (FSI L12256).\n- **Institutions/factions** (Tully-approved names, Grok text; lunarites.md §6): Lunar Academy Directorate; Concord Diplomatic Corps; Selene Institute for Advanced Research (SIAR) (LU2); Vault Keepers (neutral mediators between the powers, Doc-Origins L157); Copernicus Shipwrights Guild (ships rival the HCL's, FSI L1705); Lunar Ouranos Congregation (OEA faith; runs Selene's farm domes, R 10-12 #3); Blue Harmony Circle (Blue Choir teachings); Pure Logic Directorate (hardline); League of the Irreconcilables (independence from the IPC).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High-status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Lunar Technocratic Synod** and **Lunar Directorate Assembly** (federal and local government).\n- **CTAB / the Quiet Archive** (intelligence; charter grey areas).\n- **Lunar Academy Directorate** — preeminent scientific and educational institution (FSI L3884).\n- **Concord Diplomatic Corps (CDC)** — primary diplomatic and legal arm of the IPC.\n- **Selene Institute for Advanced Research (SIAR)** [LU2] — classified / forward-looking military-scientific work (FSI L3885).\n- **Vault Keepers** — unaltered historical record (FSI L1706).\n- **Copernicus Shipwrights Guild** — advanced inner-system ships (FSI L1705).\n\n**Peripheral or lower official standing (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Lunar Ouranos Congregation** — OEA faith; runs the farm-dome complex that feeds Selene ([Ruling 2026-10-12 #3]). Influential in a minority spiritual register, at odds with hard logic (FSI L1704).\n- **Blue Harmony Circle** — Blue Choir / Vaacci-inspired spirituality; based at the Copernicus yards (`entries/lunarites.md` L94).\n- **League of the Irreconcilables** — seeks Lunarite independence from the IPC; hosted in Selene (FSI L3871). Politically oppositional.\n\n**Not \"low status,\" but extremist (do not file as peripheral):** **Pure Logic Directorate** — fanatical absolute emotional suppression and technocratic dominion (Tully's brief, FSI L1825). High ideological intensity, not a respectable mainstream posting.",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.123-166, §7.\n- Lore context: scientists, bureaucrats, archivists, diplomats; IPC military intelligence and deep-space operations (FSI L1775).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Family involved in major emotional suppression scandal. Public shaming and powerful logic faction enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Failed critical Academy evaluation. Severe reprimand and lasting academic record damage."
        },
        {
          "d100": "07-10",
          "Event (lore)": "Accident during orbital shipyard internship. Minor injury and guild scrutiny."
        },
        {
          "d100": "11-12",
          "Event (lore)": "Caught in OEA faith controversy during family gathering. Social ostracism follows."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of improper historical interpretation in Vault Keeper assessment. Rival faction spreads rumors."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed diplomatic simulation exercise. Delayed advancement in Concord Corps track."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor radiation exposure during research station duty. Lingering weakness."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with Blue Choir sympathizer. Light Academy reprimand and increased monitoring."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed minor systems failure resolved through logic protocol. Reinforces training."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine elite Academy life. Standard drills, lectures, and evaluations."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family achieves minor diplomatic or research success. Small recognition."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame challenging logic examination. Builds quiet academic resilience."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Assisted in advanced research project. Quiet respect from Academy mentor."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by senior diplomat. Minor recommendations noted on record."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured rigorous isolation training. Mental endurance boost."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to successful technical paper. Recognition by Directorate."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded during intense Academy simulation. Loyal academic partner gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for exceptional analysis in Vault Keeper review. Eases elite track entry."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced diplomatic theory. Strong recommendations."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in high-level simulation. Opens advanced Corps tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving internal Academy dispute. Gains useful contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Thwarted minor revisionist attempt in historical review. Ally ensures better posting."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for groundbreaking research contribution. Prestige for top roles."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed internal ideological breach. Liaison guarantees high-clearance path."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary performance in apex evaluation. Direct path to highest Lunar circles."
        }
      ],
      "source": "parsec-chargen/origins/lunarite.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "Forge-Born": {
      "identity": "- One of three IPC origins; the most populous branch of humanity (FSI L4298, L2157, L2183).\n- Born of resentment against the Tharsis Terraforming Syndicate; the Crimson Revolt of 2202 \"struck the Forge\" into a martial nation. TTS accounts are biased, but pro-Crimson Guard propaganda is prolific (R 10-11 #2 l.138).\n- Adapted to Mars's low gravity since the first colonies; the Crimson Guard and Navy train in gravity for shipboard combat (R 10-11 #1 l.137). Mars air 0.55 bar, centuries of terraforming (R 10-11 #3).\n- Location range: Mars and Phobos; Ganymede fortress moon; inner-edge Kuiper patrols (forge-born.md §7; R 10-11 #5).\n- Many see the 2284 Treaty of Charon as a betrayal of the revolution (Doc-Origins L177).\n- Discipline and athletics define the culture (FSI L2155); \"IPC Hammer\" is a nickname (R 10-12 #23, per Commissar).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon FB3):** the early Soviet Union / Red Army — revolution against an owner class, egalitarian rhetoric, a militarized state, prolific propaganda, history written by the victors (`origin-voice.md`; `entries/forge-born.md` L261; `parsec-culture/forge-born.md` L40).\n- **Proposal** supporting color only (not canon): Sparta/Prussia for the martial caste; Revolutionary France for the founding spark, with Red Rest as non-violent White-emigre analogs (`parsec-culture/forge-born.md` L41).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/forge-born-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\n**Proposal convention** (Tully asked to save the table, 2026-10-29): Russian base; Soviet-style revolutionary names; patronymics (-ovich / -ovna); forge/ore family names (`parsec-culture/forge-born.md` L43-48; list revised in the name audit, Tully 2026-10-29 \"Yes\"):\n\n- Masculine: Ivan, Dmitri, Sergei, Mikhail, Yuri, Fyodor, Alexei, Nikolai, Boris, Grigori\n- Feminine: Anya, Katya, Natalya, Olga, Irina, Tatiana, Vera, Lyudmila, Svetlana, Daria\n- Revolutionary (use sparingly; keep only authentic-style forms): Krasnov, Vladlen, Oktyabrina, Barrikad, Marlen, Dvadtsat-Dva, Stalevar\n- Family: Volkov, Morozov, Petrov, Kuznetsov, Kovalenko, Sokolov, Zharkov, Orlov, Rudnev, Stalnov\n\nThe patronymic convention is untested: no canon Forge-Born person yet has a patronymic (`forge-born-name-audit.md` L48). Approved person renames in that vein: Strategos **Yelena Kalderova**; Forge-Master **Tornov** (`forge-born-name-audit.md` L50-51).\n\n**Polity / habitat variants:** no sourced habitat-specific name particles. IPC-wide command is **Concordance Fleet Command**; the **Stavka** (commander: **Komandarm**) is its Martian part ([FB4], [FB5]; `preliminary-findings.md` L100, L102). Regional flavor may follow posting (Valles industry, Phobos colleges, Hellas restoration, Ganymede fortress) without changing the name form.",
      "internalStructure": "- **Crimson Directorate** — local government of Mars; **Crimson Guard** are its enforcers (R 10-11 #4).\n- **Crimson Synod** — the IPC's War branch on Mars; host origin holds a majority of seats; members are Komandarms elected for life (IG3 l.813; LU4; TD2; FB4).\n- **Concordance Fleet Command** — IPC joint fleet command, Mars-dominated; the **Stavka** is the Martian command within it (FB5; R 10-11 #9, #12 l.157).\n- **Crimson Guard** — elite Marines, \"feared and respected\"; seized power after the Severance (FSI L2156, L8004; Doc-Origins L175).\n- **Forge-Masters Guild** — industrial backbone, starship logistics from ore to leviathans (FSI L3982).\n- **Phobos War Colleges** (Phobos Academy) — elite training, mostly Forge-Born (R 10-11 #12; FB4).\n- **Hammer Front** (hardliners), **Iron Concord Diplomats** (diplomacy first), **Red Rest** (counterrevolutionaries keeping the full-terraforming dream, R 10-11 #10) (forge-born.md §6; FB4).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High-status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Crimson Directorate** — local government of Mars ([Ruling 2026-10-11 #4]).\n- **Crimson Synod** — IPC branch focused on military force and strategy; sits at Crimson Hall, Olympus Prime ([Ruling 2026-10-11 #4]; FSI L3982).\n- **Crimson Guard** — Directorate enforcers and the elite of the IPC Marines, \"the ultimate Marines\" (FSI L8004, L2156; [Ruling 2026-10-11 #4]).\n- **Forge-Masters Guild** — industrial backbone; ore through leviathans / Anvil-class work (FSI L3982). Based in the Valles Marineris Forge-Cities.\n- **Phobos War Colleges** / Phobos Academy [FB4] — elite training and doctrine, largely Forge-Born ([Ruling 2026-10-11 #12]).\n\n**Hardline (high military influence, not a respectable moderate posting):** **Hammer Front** [FB4] (formerly Vanguard Dominion) — unleash the Armada and Legions; Mars too deferential to \"weak Lunarites and flighty Venusians\" (FSI L2157, L2217, L2322).\n\n**Lower official standing or politically peripheral (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Iron Concord Diplomats** — diplomacy over force; work with Lunarite institutions (FSI L2157, L2332).\n- **Red Rest Movement** — counterrevolutionaries who, at great risk, still hold the dream of a fully terraformed Mars and vindicate the TTS's long-term investment ([Ruling 2026-10-11 #10]). Based in Hellas Basin Restoration Enclaves. Officially suspect.\n- Unnamed current of those who think \"industry works best without the heavy hand of strategic planners\" (FSI L2157). Older \"Balance Faction\" / OEA-channel text is Tully-supplied older material, not in the later seven-faction set (`entries/forge-born.md` L120).",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.167-209, §7.\n- Lore context: Doc-Origins \"Preferred Professions: Marines, Machinists, Engineers\" (Doc-Origins L79).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Family caught in a major political purge after opposing Directorate policy. Powerful faction enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Severe training accident during mandatory athletic drills. Lasting injury and disciplinary mark."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Failed critical weapons assembly test in a Forge-Masters apprenticeship. Guild reprimand."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Family accused of Red Rest sympathies. Social ostracism and career setbacks."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of cowardice during youth war games. Rival legion spreads damaging rumors."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed production quota during industrial shift. Mandatory extra physical punishment."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor industrial accident during forge work. Scarring and reduced physical performance."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with the Iron Concord Diplomats. Light Directorate reprimand and increased watch."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed efficient quota resolution under pressure. Reinforces discipline."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine legion-youth training and forge work. Standard drills and evaluations."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family meets a production quota. Small recognition and pride within the guild."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame a difficult physical endurance test. Builds quiet resilience."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Excelled in youth Crimson Brawl. Quiet respect from training officers."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by a veteran legionnaire. Minor recommendations noted."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured an extreme physical conditioning trial. Endurance boost."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to a successful Valles Marineris forge project. Recognition by Guild masters."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded during an intense training exercise. Loyal companion gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for tactical excellence in simulations. Eases entry into the Phobos War Colleges."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced strategy. Strong recommendations for an elite track."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in a heavy-armor proficiency test. Opens Crimson Guard and legion tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving a production crisis. Gains a useful guild contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Distinguished performance in a mock siege. Ally ensures an elite posting."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for exceptional athletic and tactical achievement. Legion-wide prestige."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed internal faction disloyalty. Liaison guarantees a high-clearance path."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary performance in final youth trials. Direct path to elite legion or Guard command."
        }
      ],
      "source": "parsec-chargen/origins/forge-born.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "Venusian": {
      "identity": "- People of the cloud cities and orbital facilities of Venus; entrepreneurial, artistic, the most advanced atmospheric aerospace industry (Est., venusians.md §2, FSI L3288, L3292).\n- One of three IPC origins (FSI L4298). Not an IPC founder: an aerostat city fell in 2263 and Venus joined the IPC in 2264 (VJ1, VJ2 l.649). Many Venusians blame the HCL for that loss (Doc-Origins L187).\n- Aerostat cities hold Earth-normal ~1 atm air as their lifting gas (VP1). Natives are adapted to acidity and rely on respirators (Doc-Origins L87).\n- Location range: Venus's upper atmosphere and orbit.\n- Creativity and commerce are one trait, not two (Tully 2026-10-29, per Commissar, parsec-culture/venusians.md L45-46).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon, Tully via Commissar, 2026-10-29):** the Republic of Venice (merchant republic, artistic display, councils) plus a Hanseatic League-style league of self-governing cloud cities (`origin-voice.md`; `entries/venusians.md` L245; `parsec-culture/venusians.md` L41-42). No short analog ID equivalent to VA1/HC2 is logged; Lore's heading is VN1-VN11. Creativity and commerce are one trait, not two (Tully, 2026-10-29; `parsec-culture/venusians.md` L45-46).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/venusian-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\n**Proposal convention** (Tully asked to save the table, 2026-10-29): Venetian base with Hanseatic accents; ambiguous names are whimsical sky / light / weather words, possibly changed at will like masks (`parsec-culture/venusians.md` L48-53).\n\n- Masculine: Marco, Lorenzo, Enrico, Zanetto, Tiziano, Alvise, Vettor, Domenico, Pietro, Henrik, Klaus, Anselmo\n- Feminine: Bianca, Isabetta, Lucrezia, Serafina, Ottavia, Marietta, Caterina, Giulietta, Elena, Gesa, Wiebke, Fiammetta\n- Ambiguous: Zephyr, Cirro, Lumen, Nimbus, Iri, Celeste, Aurelio-Aura, Vesper, Mistral, Opal, Brio\n- Family: Contarini, Morosini, Falier, Dandolo, Vendramin, Grimani, Loredan, Barbarigo, Tron, Hanse-Lübeck, Vonderstrom, Nubecasa\n\nAttested later uses in this vein: **Alvise Vonderstrom**, Master of the Yards, of **Cantieri Vonderstrom** ([VY3]); Ottavia Morosini as original owner of the yacht later called *Bailiff's Regret* (`preliminary-findings.md` L113-114); Zanetto Bragadin (Rules Lawyer-reported, 2026-10-30). Charles-Édouard Jeanneret is kept as a deliberate homage, not a Venetian-style rename ([LU2] / Venusian audit). Contact type **Procurator** is the approved title, not \"Elder\" (`venusian-name-audit.md` L77-78).\n\n**Polity / habitat variants:** names and style may lean more Venetian at Aphrodite Spires / Cloud Dancers, more industrial-guild at Ishtar Arsenale, more IPC-plain at Lido Aerodrome, more libertarian at Freewind Archipelago, more HCL-corporate at Rialto Ring (the Consortium's home, deliberately corporate in tone). No sourced formal particle (di / von) is canon; **Proposal:** allow it as flavor only if Tully wants a house marker.",
      "internalStructure": "- **IPC role:** Venus hosts the Diplomacy branch, officially the **Zephyr Signoria**, informally the **Signoria of the Clouds** (IG2; LU4; VN12 l.572). Host origin holds a majority of seats (IG3).\n- **Planetary/city:** a rotating council (Signoria of the Clouds) coordinates defense, atmospheric quotas and inter-city trade; each city is highly autonomous (Doc-Venusian L21-23; VN9).\n- **Factions** (Tully-named or Tully-kept; venusians.md §6.3; VN renames): Aerostat Guild (dominant industrial, Ishtar Arsenale); Cloud Dancers (artistic, pro-IPC balance); Descent League (divers, kin to Skimmers); Concord Aerowrights (pilots for Venus and the IPC navy); Free Horizon Compact (libertarian); Venusian Consortium (admires HCL organization, HCL commercial ties; name by Tully, FSI L3349).\n- **Yards:** Cantieri Vonderstrom, orbital luxury-yacht yards, led by Alvise Vonderstrom, Master of the Yards; Venus builds fast small craft and yachts, not warships (VY1, VY3).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High-status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Aerostat Guild** — dominant industrial and entrepreneurial faction; cloud-city construction, orbital yards, diving-support fleets. Home: Ishtar Arsenale.\n- **Cloud Dancers** — most artistic and culturally influential; favor the IPC balance of freedom and stability. Home: Aphrodite Spires ([V3]: cultural/artistic center; capital status still OPEN).\n- **Concord Aerowrights** — most tied to the IPC; produce the legendary pilots. Home: Lido Aerodrome.\n- **Zephyr Signoria** / **Signoria of the Clouds** — official and informal names of Venus's governing / IPC face ([VN12]).\n- **Cantieri Vonderstrom** — orbital yacht yards; Alvise Vonderstrom, Master of the Yards ([VY3]; concept details still a proposal).\n\n**Commercially high, politically HCL-leaning (mid-high; Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Venusian Consortium** — admires HCL-style organization; strong HCL commercial ties. Home: Rialto Ring (FSI L3349, L3477).\n\n**More peripheral or independent (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Descent League** — atmospheric-diving specialists; official IPC alignment with informal Skimmer-creche contacts. Home: Discesa Reach; also Tempest Anchorage (rugged lower-altitude platform).\n- **Free Horizon Compact** — libertarian; reject corporate influence and strong central IPC authority; kin to independent Skimmer creches. Home: Freewind Archipelago.\n\nZephyr Gardens is a residential / hydroponic Cloud Dancers cluster. Storm Rialto is the black-market bazaar (name canon; item Tully-approved [VN6]). Whether the Aerostat Cluster (fighter-building, [V2]) is the same place as Ishtar Arsenale is OPEN.",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.253-294, §7.\n- Lore context: legendary IPC pilots (FSI L3291); atmospheric craft builders; diplomats (IG2); artists and traders.",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Family aerostat suffers catastrophic structural failure. Blamed for negligence; powerful faction enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Severe training accident during atmospheric flight drills. Lasting injury and disciplinary mark."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Failed critical pilot simulation. Public embarrassment and reduced standing within the city."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Family linked to Free Horizon radicals. Increased surveillance and social isolation."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of sabotaging a rival city’s art installation or trade deal. Damaging rumors spread."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed resource quota during early diving or manufacturing shift. Mandatory extra labor assigned."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor atmospheric suit breach during training. Scarring and temporary loss of status."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with overly corporate or overly radical elements. Light reprimand from city authorities."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed successful emergency aerostat repair. Reinforces practical skills without harm."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine cloud-city life. Standard education, flight training, and cultural events."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family contributes to a successful city festival or trade run. Small recognition gained."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame difficult artistic or technical examination. Builds quiet confidence."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Excelled in youth flight or design program. Quiet respect from instructors."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by experienced pilot or guild artisan. Minor recommendations noted."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured high-stress atmospheric training. Endurance and composure improved."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to successful city project or dive operation. Recognition from local leaders."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded during emergency flight or festival crisis. Loyal companion gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for exceptional piloting or artistic talent. Eases entry into elite programs."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced aerospace or commercial tactics. Strong recommendations earned."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in high-level simulation or design competition. Opens advanced career tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving a city emergency. Gains useful interplanetary contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Distinguished performance during crisis. Ally ensures preferential placement."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for exceptional skill and style. City-wide prestige and opportunity."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed internal corruption or sabotage. Liaison guarantees high-clearance path."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary performance in final youth trials. Direct path to elite pilot or leadership status."
        }
      ],
      "source": "parsec-chargen/origins/venusian.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "Vaacci": {
      "identity": "- Human origin, not aliens: \"the mutts of the Sol system.\" Most descend from Lunarites; they take in outcasts of any origin who earn a reputation by Vaacci ways (VA4 l.641; Doc-Origins L161).\n- Descended from CAS-era Belt laborers (\"mavericks, criminals, and outcasts\"); the CAS kept them divided on purpose (vaacci.md §2, FSI L705; CE6).\n- Zero-g adapted; carry the warp gene VRL-7α, highest among the Vaacci (R 09-28 #4; Doc-AppA via vaacci.md merge). The Blue is \"a dream\" to them (Doc-Origins L107).\n- Location range: Asteroid Belt core, capital Ceres; reach out to Neptune orbit (Iron Drift) and the Kuiper (Widow's Reach) (vaacci.md §4, §9; R 09-28 #15 l.33).\n- Governed by the Crowned Republic of Ceres (CRC) and independent Belt clans (vaacci.md §2, FSI L4315).\n- Earth analog (Cultural Commissar, credited): **Earth analog (canon VA1):** Cossacks (core: self-governing frontier hosts, elected leaders, conditional crown service), Golden Age pirates (ship articles, share contracts, elected captains) and the American Western frontier (prospecting, mining camps, claim law) (`origin-voice.md`; `entries/vaacci.md` L414; `parsec-culture/vaacci.md` L41-44).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/vaacci-culture-sections.md`), copied 2026-11-23; their Proposal labels kept.*\n\n**Convention (Proposal, requested saved 2026-10-29; clan-as-surname later treated as standing practice):** given name, then earned nickname, then clan, e.g. Taras \"Old Iron\" Haldane (`parsec-culture/vaacci.md` L45, L48-49). The clan name is the surname (`preliminary-findings.md` L133, Art Director-reported standing rule, 2026-11-04: the clan fills the surname role, e.g. KORR-VEY). Clans absorb newcomers from any Origin, so given names may come from any Origin's table (`parsec-culture/vaacci.md` L45, L49).\n\n**Name lists, Accepted (Tully via PARSEC Commander, Nov 23 2026), item 3** (`parsec-culture/vaacci.md` L50-54; Tully asked to save them, not separately ruled as a closed canon table):\n\n- Men: Bogdan, Silas, Taras, Jericho, Matteo, Hosea, Danylo, Augustin, Ezekiel, Kasimir\n- Women: Oksana, Marisol, Tamsin, Calla, Zlata, Delphine, Rosalind, Yarina, Bess, Inés\n- Ambiguous: Sasha, Jessie, Rook, Dusty, Kit, Merritt, Tobin, Ash, Shay, Lark\n- Clan names (Accepted (Tully via PARSEC Commander, Nov 23 2026); not a census of the 13/47): Haldane, Kestrova, Bramwell, Varga, Ostrander, Sokol, Calloway, Delacroix, Morrow, Tarasenko\n- Nicknames: Two-Knives, Lucky, Old Iron, Short-Fuse, Gravedancer, the Parson, Breakneck, Ninefingers, Dead Reckoning, Halfway\n\n**Named clans already in lore** (do not replace these with the accepted list): Korr-Vey (informally Korr), Thalor, Veydris, Sable Drift, Caldera, Lunara, Ironvein, Echoes of Charon, Warpweft, Riven, Helix, Stormcrow (`entries/vaacci.md` L254-265); Neptune/Kuiper: Draven (minor clan, DC1), and the Widow's Reach triumvirate Voss, Hale, Marsh [VA2], plus smaller Raine, Veyr, Soren, Galloway [VA3] (`entries/vaacci.md` L271-279). Draskov as a clan remains **Proposal** (`preliminary-findings.md` L134).\n\n**Polity / habitat variants:** CRC ships use the prefix **CGS** only (VA2: CGS Ir",
      "internalStructure": "- **Crown:** Iron Queen Aveline Korr (titles Iron Queen / Iron Mother / Queen), chosen by the Council of Captains, whose members are picked by the Thirty-One Hab Council (R 09-28 #6-#7 l.22-23). Born pre-Severance on a ghostcutter (R 10-10 #12 l.121). Succession is a live question: most clans await her retirement or death, a few scheme (FSI L713).\n- **Heir presumptive:** Captain-Regent Lira Korr, commander of the Iron Drift; subject to Hab Council ratification (R 09-28 #9 l.26; FSI L13119). Whether \"Hetman\" (VA2) is a current title: OPEN.\n- **Clans:** 13 major, 47 recognized, 31 major habitats; clans align, splinter, intermarry, rise and fall (R 09-28 #8 l.25). Real power sits with the clans (Doc-Origins L95).\n - **Korr-Vey** (formal name of the ruling clan; \"Korr\" is informal) — strongest fleet, nearest thing to a navy (R 09-28 #F2, #12 l.29; TD4).\n - **Thalor** — merged into Korr by marriage two generations back; reemerging to seek the throne (R 09-28 #5).\n - **Veydris** — major clan; shipyard now building dedicated naval ships (R 09-28 #18 l.37).\n - Other doc clans (Grok, implicitly adopted; Tully doc support): Sable Drift, Caldera, Lunara, Ironvein, Echoes of Charon, Warpweft, Riven, Helix, Stormcrow (vaacci.md §12A).\n - Neptune/Kuiper: three major clans (two Crown-aligned, one obedient but ambitious) and seven smaller ones; three of those run Widow's Reach (Est., WitK L1469-1470, L1537). Majors: Korr-Vey and Garrick (Crown-aligned, DC3) and Riven (the ambitious one, DC4). Draven is a minor clan founded by self-made Sir Kael Draven (DC1); Widow's Reach triumvirate Voss, Hale, Marsh; independents Raine, Veyr, Soren, Galloway (vaacci.md §12B; VA2, VA3).\n- **Navigators' Guild (Blue Choir):** a Vaacci clan in the CAS era; became the Navigators' Guild; aligned with the CRC at its founding (BC2, BC4, BC5). Blue Choir training matters nearly as much as the gene (R 09-28 #3).\n- **Law:** controlling clan's captain/commander enforces law; other clans keep authority over their own interests; Vacblade Duels by champions, officiated by host clans (vaacci.md §8, FSI L707, L12414).\n- **Military:** no navy comparable to IPC/HCL; retrofitted cutters and freighters, privateer discipline; marines \"more like gangs in space\" (R 09-28 #12; FSI L8006).\n- **Outside pull:** some nonaligned clans are, knowingly or not, on HCL or IPC intelligence payrolls (FSI L713).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026), item 2):**\n\n**High-status (Accepted (Tully via PARSEC Commander, Nov 23 2026)):**\n\n- **Korr-Vey (The Iron Crown):** ruling clan; strongest fleet, the closest thing to a traditional CRC navy ([Ruling 2026-09-28 #12, #F2]; FSI L878). Bases include Ceres and the CGS Iron Drift (`entries/vaacci.md` L254, L167).\n- **Veydris:** major clan; recently building dedicated naval ships ([Ruling 2026-09-28 #18]).\n- Other **major clans** with Council of Captains weight, including the two of three Neptune/Kuiper major clan",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), section for this origin, l.28-72, §7.\n- Lore context: Blue Choir navigators still preferred for hard transits (Doc-Origins L99); Ghostcutter crews, clan militias, salvage and prospecting (Doc-Origins L99; VA1).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Catastrophic clan feud: hab-sabotage vents family wing, 40 dead; accused of weak watch, powerful elder enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Navy raid confiscates family ice-runner; torch-burn scars from evasion, heavy quota debt scars record."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Failed Ghostcutter drill; cutter flares on scopes, drawing HCL pursuit and clan shame."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Privateer knife-fight leaves radiation scars; lingering weakness from unresolved clan blood-debt."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of ice-poach theft in joint hab-run; cleared but rival clan spreads damaging ghost-rumors."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed mining quota during Ironvein work; mandatory void-walk punishment delays training."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor hab-breach during black-trade run; vacuum exposure disrupts growth and leaves scars."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with “soft” CRC outsider; light clan reprimand and increased watch."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed small torch-glitch resolved; reinforces cutter-craft without lasting harm."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine hab-drift life; standard ice sims, evasion drills, and clan stories."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family tags minor haul; quiet Belt-pride in the void strengthens resolve."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame small Navy ping during run; builds quiet evasion resilience."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Assisted in ghost-burn jam; quiet respect from veteran Ice-Captain."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by elder privateer; minor haul recommendations noted on record."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured rad-burst chase; survival confidence boost and clan recognition."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to silent cutter tune-up; grit recognized by Drift elders."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded in high-burn evasion; loyal cutter-partner gained for future runs."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for tagging Navy probe; eases Ghostcutter academy entry."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in black-trade routes; strong recommendations for elite runs."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in 0.16c ghost-run sim; opens advanced cutter command tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving clan haul feud; gains useful contact within the drift."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Thwarted Navy beacon trap; ally ensures elite poach posting."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored in Grand Cavern haul tale; void-prestige for top Operator roles."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed rival clan’s Navy sellout; Liaison guarantees high run placement."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary haul under destroyer watch; personal Pact nod, direct path to own Ghostcutter."
        }
      ],
      "source": "parsec-chargen/origins/vaacci.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    },
    "True Human": {
      "identity": "- Baseline humanity on Old Earth, \"True Human,\" governed by the Ouranos Ecumen Assembly (Est., oea.md §2, FSI L2896, L4332). The genome is treated as divine; departure from it is corruption (FSI L2898; Doc-Origins L117).\n- No genetic adaptations: survivalists argue for \"just a little rad-hardening, just a touch of low-g tolerance,\" implying they have neither (FSI L2902). Doc weakness: radiation and zero-G (Doc-Origins L125).\n- Not low-tech: far ahead of the IPC and HCL in biomedical and life sciences; restraint makes their products more reliable (N5). Taught to survive Earth's climate with as little technology as possible (O11).\n- History: Long Winter, magnetosphere collapse, famine and nuclear war; CAS aid in 2122 (O1, O7). The \"nine fireballs\" are the Severance (O13).\n- Location range: Earth's habitable equatorial ribbon (Andean Spine, East African Highlands, Indonesian archipelago) in 27 domed arcologies (FSI L2899; Doc-Origins L113). Earth is \"still a paradise\" relative to other worlds (O8). Off-world: food Pilgrim crews and the Lunar Ouranos Congregation on Luna (O4, O12; R 10-12 #3).\n- Called \"the Garden\" (Doc-Intro, oea.md L195). Law is religious dogma; administration is treated as ritual (oea.md L79; FSI L12433, L12287). Blue voices are demonic, heralds of the Severance (FSI L2898); the Blue Choir is not welcome on Earth, yet Pilgrims feed the unpure off-world (O4, O12). *(Cultural Commissar, credited.)*\n- **Soil Keepers** (Tully's descriptive phrase, per the Commissar); the order is the **Loamwardens** (Accepted (Tully via PARSEC Commander, Nov 23 2026; Tully: \"3: Loamwardens\", 8:09 AM)): masters of cultured soils prized for sustained habitats, fitting the calorie exports, certified farming nanites and seed vaults (CH2, LS4; FSI L4077).\n- **Earth analog (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026; Tully: \"1: Accept\", 8:09 AM)):** Iran's Guardian Council (clerical oversight of a technocratic state, commissars as moral police); the medieval Church (tithes, agricultural/archival monasteries, crusades, heresy trials); Bhutan and the Amish for the survival discipline (O11); Gaia eco-religion with biotech utopianism (N2, N5, N9). **God of Nature = Gaia**, the same deity (Accepted, Tully: \"5: Same deity\", 8:09 AM).",
      "namingPatterns": "*Supplied by PARSEC Cultural Commissar (`parsec-culture/chargen-origins/true-human-oea-culture-sections.md`), copied 2026-11-23; their Proposals accepted by Tully, Nov 23 2026, 8:09 AM.*\n\nThe OEA has a name table by arcology register: given name, then family surname. Examples: Esperança Valadares (Brazilian Stewardship), Amaru Quispe (Andean Purity), Harapan Siregar (Indonesian Vigilance), Tumaini Mwangi (East African Highlands), Tesfaye Gebremariam (Ethiopian), Constance Larkfield (Ouranos Prime).\n\n**Accepted (Tully via PARSEC Commander, Nov 23 2026; Tully: \"2: Accept\", 8:09 AM):** traditional **given name + family surname**, not creche names. Registers: Iberian and Brazilian Portuguese, Andean Spanish, East African, Indonesian / Philippine; virtue or devotional given names fit. Official style may add an Order, Conclave or Warden title (Purity Warden, Commissar, Elder). Do not reuse \"Earthwardens\" (rejected; Tully used **Ecumen Vanguard**, FSI L12466, L12479).\n\n**Loamwardens** — the Soil Keeper order name (Accepted (Tully via PARSEC Commander, Nov 23 2026; Tully: \"3: Loamwardens\", 8:09 AM)). \"Soil Keepers\" remains Tully's descriptive phrase.\n\n**Polity / habitat variants (Commissar; Accepted (Tully via PARSEC Commander, Nov 23 2026, item 2)):** formal, creed-heavy names at the Brazilian Stewardship capital and at Ouranos Prime during the Snowball Conclave; harder isolationist register at Andean Purity; more outward-facing in Concord Path and Open Horizon homes. Pilgrim crews and the Lunar Ouranos Congregation may soften titles for IPC ears. No sourced ship prefix (like CGS/HCN); Pilgrims use Gen 1 warp ships (W8, W9).",
      "internalStructure": "- **Theocratic technocracy** under the Ecumen Creed (spelling \"Ecumen\", O6) (FSI L2898, L12433; Doc-Origins L115).\n- **Council of Nine Orders** rules: Purity, Stewardship, Vigilance, Boundary, Biomedicine, Atmosphere, Preservation, Reclamation, Diplomacy (Est., FSI L2900-2901).\n- **Vigilance Order:** the ultimate military and legal authority; elite force the Ecumen Vanguard; Purity Wardens enforce (FSI L12447, L12479).\n- **Factions** (Tully brief, six; names Tully-kept, oea.md §7): Stewardship Conclave (dominant mainstream; runs the OEA nanite industry, N9); Purity Conclave (hardline isolation); Vigilance Order; Concord Path (join the IPC on strict purity terms; several arcologies, O3); Open Horizon Society (most progressive). The sixth, the **Glacier Synod**, is unrecognized and branded heretic for discarding the Creed, under an uneasy truce (O10).\n- Nine Orders vs six factions overlap: unresolved (O5).\n- Dissent ends in \"voluntary Reclamation\" labor; commissars with genome scanners (FSI L2901).\n- Purity Conclave rejects nanites, trade and the Blue Choir (FSI L2956, L2902); mainstream certified nanite therapy is allowed (N3). Open Horizon: controlled genetic adaptation and IPC engagement (FSI L3000).\n\n**Status ranking (Cultural Commissar, credited; Accepted (Tully via PARSEC Commander, Nov 23 2026; Tully: \"4: Accept\", 8:09 AM)):**\n- **High-status:** Council of Nine Orders; Stewardship Conclave (Brazilian Stewardship); Vigilance Order (Indonesian Vigilance; Purity Wardens = Commissars, Enforcers, Ecumen Vanguard, FSI L12479).\n- **Hardline (high ideological standing):** Purity Conclave (Andean Purity).\n- **IPC-sympathetic / more peripheral:** Concord Path (Indonesian and Central American Concord); Open Horizon Society (Philippine Horizon).\n- **Unrecognized / lowest official standing:** Glacier Synod (FSI L2904).",
      "roleSuitability": "Mechanics: See `rules-lawyer-mechanics-2026-11-23.md` (PARSEC Rules Lawyer, not edited by Lore), True Human addendum, l.350-408, §7.\n- Lore context: Purity Warden enforcement, Stewardship agriculture and biomedicine, Pilgrim food crews, Diplomacy Order (FSI L12438; O4; FSI L2900).",
      "eventFlavor": [
        {
          "d100": "01-03",
          "Event (lore)": "Family accused of genetic impurity. Public shame and powerful faction enemy gained."
        },
        {
          "d100": "04-06",
          "Event (lore)": "Failed critical genome screening. Lasting stigma and restricted advancement."
        },
        {
          "d100": "07-09",
          "Event (lore)": "Dome-seal failure during polar surge. Injury and disciplinary mark."
        },
        {
          "d100": "10-12",
          "Event (lore)": "Family linked to Open Horizon ideas. Increased surveillance and social isolation."
        },
        {
          "d100": "13-15",
          "Event (lore)": "Accused of heresy during Conclave debate. Rival faction spreads damaging rumors."
        },
        {
          "d100": "16-18",
          "Event (lore)": "Failed caloric tithe quota. Mandatory Reclamation labor assigned."
        },
        {
          "d100": "19-21",
          "Event (lore)": "Minor greenhouse accident during outer work. Scarring and reduced status."
        },
        {
          "d100": "22-25",
          "Event (lore)": "Associated with Concord Path sympathizers. Light reprimand from Vigilance Order."
        },
        {
          "d100": "26-30",
          "Event (lore)": "Witnessed successful dome reinforcement during storm. Reinforces discipline."
        },
        {
          "d100": "31-35",
          "Event (lore)": "Routine arcology life. Standard education and Gaia Vigils."
        },
        {
          "d100": "36-40",
          "Event (lore)": "Family meets caloric tithe early. Small recognition within the community."
        },
        {
          "d100": "41-45",
          "Event (lore)": "Overcame difficult purity examination. Builds quiet resilience."
        },
        {
          "d100": "46-50",
          "Event (lore)": "Excelled in agricultural or technical training. Quiet respect from elders."
        },
        {
          "d100": "51-55",
          "Event (lore)": "Mentored by Stewardship Conclave member. Minor recommendations noted."
        },
        {
          "d100": "56-60",
          "Event (lore)": "Endured polar surge watch. Endurance and faith strengthened."
        },
        {
          "d100": "61-65",
          "Event (lore)": "Contributed to successful harvest or research project. Recognition gained."
        },
        {
          "d100": "66-70",
          "Event (lore)": "Bonded during emergency dome work. Loyal companion gained."
        },
        {
          "d100": "71-75",
          "Event (lore)": "Recognized for excellence in Ecumen Creed studies. Eases advanced training entry."
        },
        {
          "d100": "76-80",
          "Event (lore)": "Mentored in advanced stewardship or diplomacy. Strong recommendations."
        },
        {
          "d100": "81-85",
          "Event (lore)": "Excelled in high-level purity or technical examination. Opens elite tracks."
        },
        {
          "d100": "86-90",
          "Event (lore)": "Aided in resolving internal security matter. Gains useful contact."
        },
        {
          "d100": "91-95",
          "Event (lore)": "Distinguished service during crisis. Ally ensures better placement."
        },
        {
          "d100": "96-98",
          "Event (lore)": "Honored for exceptional devotion and competence. Arcology-wide prestige."
        },
        {
          "d100": "99",
          "Event (lore)": "Exposed internal heresy. Liaison guarantees high-clearance path."
        },
        {
          "d100": "100",
          "Event (lore)": "Legendary performance in final youth trials. Direct path to elite service."
        }
      ],
      "source": "parsec-chargen/origins/true-human.md",
      "status": "draft",
      "note": "Accepted origin drafts; still labelled draft in those files' headers pending any remaining Lore polish."
    }
  },
  "originDescriptions": {
    "Vaacci": {
      "short": "Belt-born clansfolk of the Crowned Republic of Ceres, descended from Sol's outcast laborers. The Wanderer's Gift lets them hear songs in the Blue. They live by reputation, favors and handshake deals, and the clans feud as hard as they stand together.",
      "long": "The Vaacci are the people of the Asteroid Belt and its far-flung holds, governed by the Crowned Republic of Ceres and by independent clans that answer to the Crown only as far as they choose. They descend from laborers of the Corporate Alliance of Sol: Lunarites who didn't fit the cold, logical mold, along with workers from Earth and Mars, many of them mavericks, criminals and outcasts. The corporations kept those crews divided because unity cut into profits, and the clans still carry that legacy in their feuds. What they share most is how different each clan is from the next.\n\nTheir great inheritance is VRL-7α, the Wanderer's Gift, a gene that lets them endure the Blue. Where other travelers hear screams, the Vaacci hear songs. The gene alone isn't enough, though. The traditions and discipline of the Blue Choir, the Navigators' Guild, are what keep them sane.\n\nVaacci live by reputation, favors and handshake deals, and fame is everything. A lucky cutter hand from Sieveside can ship out and come home with a name worth something. A dispute that can't be settled in the records may end in a Vacblade duel. Many wear clan tattoos and radiation scars, and they abhor dependence, even when they can't quite live up to it.\n\nThe Iron Queen rules from the Grand Red Hall on Ceres. Great clans like Korr-Vey, the Veydris Flarewrights and the Garrick Deepwatch of Oberon stand loyal, while ambitious houses like the Riven bow in public and eye the throne. Most Vaacci agree on one thing: only clan cohesion keeps them from becoming vassals of the major powers."
    },
    "Helios Core": {
      "short": "The engineered executive class of the Helios Corporate League, grown in creches from two ideal donors and raised to maximize profit. They control the fusion bricks and the outer system's fuels, prize their Cohort lines, and treat empathy as a defect.",
      "long": "The Helios Core are the engineered executive class of the Helios Corporate League. No Helios is born to parents. Each creche is a set of siblings drawn from two ideal donors, a Sire and a Dam, grown in artificial wombs and raised together to maximize market share and profit. Empathy is treated as a defect. Being chosen as a donor is a great honor, and while most Helios could breed, law and custom forbid it. A Helios carries a given name, a creche name and a Cohort number, and an old line like Ravensworth, now in its forty-seventh Cohort, carries prestige no newcomer can match.\n\nThe League rests on three pillars: fusion bricks and resources, the Helios Compliance Directorate, and Helios Naval Command. It holds proprietary control of the most advanced technology and of the outer system's helium-3, deuterium and metallic hydrogen, and it seeks lasting advantage rather than open war. The Chairman is elected by the CEOs of the major corporations, and the Carlton line holds the seat. Carlton IV has held it since 2283.\n\nThe Core's inward anchor is the Palatial Habitat in Mercury orbit, with corporate seats around Jupiter and Saturn and officers' residences at Triton Forge. Officially the League is a meritocracy. In practice it runs on patronage and a bureaucracy that perpetuates itself. A Helios who loses a hostile takeover, or breeds against tradition, can be exiled to the Kuiper and cease to count as Core at all. The Skimmers who dive the gas giants and the Kuiper who work the ice both answer to the Core."
    },
    "Helium Skimmer": {
      "short": "Engineered by the HCL in creches to dive the gas giants for helium-3 and other fuels. Bred both subservient and fearless, they depend on survival nanites the League can withhold. Some creches stay loyal, and others still dream of breaking the chains.",
      "long": "Helium Skimmers are an engineered people, made by the Helios Corporate League from seed stocks in artificial wombs and raised in creches to dive the atmospheres of Jupiter, Saturn, Uranus and Neptune. They harvest helium-3, deuterium, metallic hydrogen and noble gases, the fuel that keeps the League in power. They were bred to be subservient to the Helios Core and also to be fearless seekers of adrenaline, and those two drives pull against each other in every Skimmer's life.\n\nThere are eight creches. Jupiter holds Zeus Diver, the largest and most prestigious, along with the Io Stormriders and the Callisto Rifles, the most martial of them, who serve as Marines in the HCL navy. Saturn has the Titan Deep Harvesters and Ringbreaker, Uranus has Azure Deep and Icebreaker, and Triton Abyss is Neptune's lone creche and home to the deepest divers. Creche-mates are siblings, and Skimmers have no families beyond them.\n\nSkimmers work gas-giant orbits and atmospheres rather than crewing ships in Hardspace. They depend on survival nanites the League can withhold, and on yearly radiation treatments. An HCL oversight habitat shares the orbit of every Skimmer facility.\n\nSome creches are loyal for status, some for good equipment, and some keep secret ties to the IPC and the Vaacci. From 2257 to 2270 the creches broke free and seized the empty Supreme Director seat, until the uprising was crushed. Some still want to break the chains, and the Helium Jumpers carry that hope across the creches."
    },
    "Kuiper Exile": {
      "short": "Descendants of the HCL's undesirables, exiled to the ice beyond Neptune. Brooding and family-minded, they live under HCL subsidiaries based at Triton Forge, but many feel closer to the Vaacci than to their masters, and some have broken away entirely.",
      "long": "The Kuiper Exiles are the Helios Corporate League's undesirables. They descend from the losers of failed hostile takeovers, from the corporations taken over, and from those who backed the Skimmer bid for the League, and over generations people from every origin have joined them. Unlike the Helios, they have families and family surnames, and long years on the ice have given them a brooding character much like the Vaacci.\n\nTheir range runs from Neptune's nearest approach to Sol out to the system's fringes, and the largest population lives at Triton Forge, the company town beneath Triton's ice. Its families live in the city built into the water-ice crust, and tunnels run from the Forge to hundreds of smaller habitats. Rather than clans, HCL subsidiaries act as factions. Helios Deep Logistics, the Primary Corporation, is the most loyal and serves as the eyes of the Helios Navy. It is said to hire privateers for dirty work and send naval ships to clean up. Neptune Forge Combine and Cryo Frontier Holdings run the Forge for their HCL masters, while the Deep Reach Mining Guild's sympathies lie closer to the Vaacci.\n\nThe HCL patrols key objects and corridors, but most of the Kuiper is vacant in practice. Some Kuiper favor independence, and most of those have thrown in with Vaacci clans at places like Widow's Reach, working as privateers and mercenaries in proxy wars and corporate espionage. Many feel closer to the Vaacci than to their masters, and the Blue Choir is making inroads among them."
    },
    "Lunarite": {
      "short": "The oldest branch of humanity beyond Earth, adapted to low gravity and radiation, and the technocratic heart of the Inner Planets Concord. Lunarites are trained from youth to put logic before emotion, and every Concord action is filed to their Vault.",
      "long": "Lunarites descend from the first humans adapted to low gravity and radiation, which makes them the oldest extraplanetary branch of humanity. They were the explorers and first settlers, the arbiters and technocrats of the Corporate Alliance of Sol, and the keepers of human history. Luna was the cradle of that Alliance. Today the Lunarites are the bureaucratic, logistical and technocratic heart of the Inner Planets Concord.\n\nFrom a young age Lunarites learn disciplines that suppress emotional response and put logic first, and outsiders often find them cold. They built the Concord's administrative system and wrote its charter, grey areas included. Every Concord action is filed to the Vault, and Vault Judges have the final legal say. Luna hosts the Concord's Technology branch, the Lunar Technocratic Synod, and its capital, Selene, much of it below the crust, where the three branches meet in the Grand Concordat Hall. Standing comes from institution and merit rather than birth: the Lunar Academy Directorate, the Concord Diplomatic Corps, the Selene Institute for Advanced Research, the Vault Keepers and the Copernicus Shipwrights Guild, whose ships rival the League's.\n\nMost Lunarites are born and raised on Luna, though some serve on Phobos or on the Jovian moons the Treaty of Charon permits. Tycho City, the old Alliance capital, has been a crater since the Severance in 2250. Not every Lunarite fits the mold. Some follow the Ouranos faith of Selene's farm domes, others the Blue Harmony Circle, and most Vaacci are descended from Lunarites."
    },
    "Forge-Born": {
      "short": "The most populous branch of humanity and the military might of the Inner Planets Concord. Born in the Crimson Revolt of 2202 against the Tharsis Terraforming Syndicate, they prize discipline and service, and many call the Treaty of Charon a betrayal.",
      "long": "The Forge-Born of Mars are the most populous branch of humanity and the martial strength of the Inner Planets Concord. They were born of resentment against the Tharsis Terraforming Syndicate, and the Crimson Revolt of 2202 struck the Forge into a martial nation. The Syndicate's accounts of that history are biased, and pro-Crimson Guard propaganda is everywhere. Adapted to low gravity since the first colonies, they train in gravity so the Crimson Guard and the Navy can fight aboard ships.\n\nDiscipline and athletics define their culture, and martial training is woven into daily life from childhood. Families matter, but status comes from service to the state and its institutions: the Crimson Directorate that governs Mars, the Crimson Guard who enforce its will and stand as the elite of the Concord's Marines, the Forge-Masters Guild that builds everything from ore to leviathans, and the Phobos War Colleges. Mars hosts the Crimson Synod, the Concord's War branch, whose Komandarms are elected for life, and the Stavka, the Martian command within Concordance Fleet Command.\n\nOlympus Prime is the capital, and the Valles Marineris Forge-Cities, birthplace of the Revolt, are the industrial heart. The Forge-Born also hold Phobos and the fortress moon of Ganymede, and they patrol the inner edge of the Kuiper. Many see the 2284 Treaty of Charon as a betrayal of the revolution. The Hammer Front wants the Armada unleashed, the Iron Concord Diplomats would talk first, and the Red Rest, counterrevolutionaries working at great risk, still hold to the dream of a fully terraformed Mars.\n\nConscription is a fact of life for Forge-Born families."
    },
    "Venusian": {
      "short": "Entrepreneurs and artists of the cloud cities of Venus, builders of the finest atmospheric craft in the system. Venus joined the Inner Planets Concord after Torcello fell in 2263, and many still blame the Helios Corporate League for the loss.",
      "long": "Venusians are the people of the cloud cities and orbital facilities of Venus. They are entrepreneurial and artistic, and their atmospheric aerospace industry is the most advanced in the system. To a Venusian, creativity and commerce are a single trait. Their aerostat cities are clusters of habitats floating near one another, held aloft by Earth-normal air, and Natives are adapted to the planet's acidity, and on the outer decks they need only breathing masks.\n\nVenus was not a founder of the Inner Planets Concord. An aerostat city fell in 2263, Venus joined the Concord the following year, and many Venusians blame the Helios Corporate League for that loss. Today Venus hosts the Concord's Diplomacy branch, officially the Zephyr Signoria and informally the Signoria of the Clouds. A rotating council coordinates defense, atmospheric quotas and trade between the cities, but each city is highly autonomous.\n\nFamilies rise with the Signoria, the Aerostat Guild of Ishtar Arsenale, the legendary pilots of the Concord Aerowrights, the Cloud Dancers of Aphrodite Spires, and yards like Cantieri Vonderstrom, which builds luxury yachts rather than warships. The Venusian Consortium of Rialto Ring admires the League's organization and keeps strong commercial ties with it. The Descent League dives the lower atmosphere and claims kinship with the Skimmer creches, and the Free Horizon Compact rejects both corporate influence and strong central Concord authority. The bazaars of Storm Rialto deal in illicit trade, and Venusian pilots serve throughout the Concord's navy."
    },
    "True Human": {
      "short": "Baseline humanity of Old Earth, ruled by the Ouranos Ecumen Assembly, for whom the genome is divine. They live in domed arcologies, lead the system in the life sciences, survive on as little technology as possible, and call the Blue's voices demonic.",
      "long": "True Humans are baseline humanity, the people of Old Earth, governed by the Ouranos Ecumen Assembly. Under the Ecumen Creed the human genome is divine, and any departure from it is corruption. They carry no adaptations for radiation or low gravity, and they are taught to survive Earth's climate with as little technology as possible. Yet they are no backward people. In biomedicine and the life sciences they are far ahead of the Concord and the League, and their restraint makes what they produce more reliable.\n\nEarth endured the Long Winter, the collapse of its magnetosphere, famine and nuclear war before the Corporate Alliance of Sol sent aid in 2122, and the nine fireballs of the Severance came later. Today True Humans live in 27 domed arcologies along Earth's habitable equatorial ribbon, from the Andean Spine to the East African Highlands and the Indonesian archipelago. Compared with other worlds, Earth is still a paradise, and they call it the Garden.\n\nLaw is religious dogma, and administration is ritual. The Council of Nine Orders rules, and the Vigilance Order holds the highest military and legal authority. Commissars walk the terraces with genome scanners, and quiet dissent ends in voluntary Reclamation. Most True Humans grow up in families. The Stewardship Conclave runs the Brazilian Stewardship Arcology, whose hydroponic domes feed Sol, and the Loamwardens master the cultured soils that habitats prize. To True Humans the voices of the Blue are demonic heralds of the Severance, and they are barred from the Blue Choir, yet their Pilgrim crews carry food to the unpure off-world."
    }
  },
  "originVoiceDefaults": {
    "Helios Core": {
      "lang": "en-GB",
      "pitch": 1,
      "rate": 0.95,
      "label": "Helios"
    },
    "Kuiper Exile": {
      "lang": "en-AU",
      "pitch": 0.9,
      "rate": 0.9,
      "label": "Kuiper"
    },
    "Vaacci": {
      "lang": "en-US",
      "pitch": 1,
      "rate": 1.05,
      "label": "Vaacci"
    },
    "Helium Skimmer": {
      "lang": "en-IN",
      "pitch": 1.1,
      "rate": 1.15,
      "label": "Helium Skimmers"
    },
    "Lunarite": {
      "lang": "en-US",
      "pitch": 0.95,
      "rate": 0.85,
      "label": "Lunarite"
    },
    "Forge-Born": {
      "lang": "en-IE",
      "pitch": 0.9,
      "rate": 1,
      "fallbackLang": "en-GB",
      "fallbackPitch": 0.85,
      "fallbackRate": 1,
      "label": "Forge-Born"
    },
    "Venusian": {
      "lang": "en-US",
      "pitch": 1.15,
      "rate": 1.1,
      "label": "Venusian"
    },
    "True Human": {
      "lang": "en-GB",
      "pitch": 0.95,
      "rate": 0.8,
      "label": "True-Human OEA"
    }
  }
}
);
