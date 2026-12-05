/* PARSEC data pack v16 — polities, allegiance options with bands, allegiance descriptions and name lists. */
window.PARSEC_DATA = Object.assign(window.PARSEC_DATA || {},
{
  "polities": [
    {
      "name": "CRC — Crowned Republic of Ceres",
      "text": "- Vaacci state; capital Ceres (vaacci.md §4). Founded 2286 by Aveline Korr; recognized at a special Treaty session in 2302 (CF2; CE13).\n- Iron Queen chosen by the Council of Captains, drawn from the Thirty-One Hab Council; clans hold real power (R 09-28 #7; Doc-Origins L95).\n- No navy on IPC/HCL scale; Korr-Vey fleet, Veydris naval yard (R 09-28 #12, #18). Navigators' Guild (Blue Choir) aligned with the CRC (BC4, BC5).\n- **Most active for:** Vaacci (home); Kuiper (independence-minded Kuiper mostly align with Vaacci clans, R 10-10 #4; Widow's Reach, Iron Drift in Neptune orbit).",
      "source": "parsec-chargen/origins/polities.md",
      "status": "draft"
    },
    {
      "name": "HCL — Helios Corporate League",
      "text": "- Founded c. 2130 (R 10-07 #10a); rebuilt around Jupiter after the Severance (Doc-Origins L21). Chairman elected by major-corporation CEOs; Carlton IV since 2283 (S12). Pillars: fusion bricks/resources, Compliance Directorate, Naval Command (Doc-Helios L25). Navy prefix HCN (R 10-07 #8).\n- Controls gas-giant ³He/deuterium and Kuiper ice claims; holds the Kuiper mostly on paper (Doc-Origins L21; KC1).\n- **Most active for:** Helios Core, Helium Skimmers (helium-skimmer.md), Kuiper Exiles (governed origins, FSI L4265). Commercial ties with the Venusian Consortium (venusians.md §6.3). Some Vaacci clans on HCL intelligence payrolls (FSI L713).",
      "source": "parsec-chargen/origins/polities.md",
      "status": "draft"
    },
    {
      "name": "IPC — Inner Planets Concord",
      "text": "- Name is plural \"Planets\" (TY2, TY3). Formed 2252 by Mars and Luna; Venus joined 2264 (VJ2).\n- Three branches, each a Synod with host-origin majority: Zephyr Signoria (Venus, Diplomacy), Lunar Technocratic Synod (Luna, Technology), Crimson Synod (Mars, War) (LU4; IG2; IG3). Capital Selene; Grand Concordat Hall (FSI L3871, L3883).\n- Concordance Fleet Command, Mars-dominated (FB5; R 10-11 #9, #12). Patrols the Kuiper's inner edge, contested (R 10-11 #5; KC3). Lantern Line interstellar courier service (CM1).\n- **Most active for:** Lunarite, Forge-Born, Venusian (member origins). Some Skimmer creches keep secret IPC ties (FSI L2540); some Vaacci clans on IPC payrolls (FSI L713).",
      "source": "parsec-chargen/origins/polities.md",
      "status": "draft"
    },
    {
      "name": "OEA — Ouranos Ecumen Assembly",
      "text": "- Last continuous government on Old Earth; theocratic technocracy; arcologies under diamondoid domes; guards the \"True Human\" genome (Doc-Origins L113-115, L145).\n- Conclaves and Orders: Stewardship Conclave (food), Vigilance Order (purity), Purity Conclave (isolation), Concord Path and Open Horizon Society (limited engagement) (Doc-Origins L115).\n- Supplies calories across Sol; strict quarantine; no seat among the major powers (Doc-Origins L119). Leading nanite developer (N2; OE1).\n- **Most active for:** Lunarite (Lunar Ouranos Congregation runs Selene's farm domes, R 10-12 #3). True Human is the OEA origin (true-human.md).",
      "source": "parsec-chargen/origins/polities.md",
      "status": "draft"
    }
  ],
  "allegianceOptions": {
    "Vaacci": [
      {
        "label": "Korr-Vey",
        "band": "High",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Veydris",
        "band": "High",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Blue Choir",
        "band": "High",
        "note": "not a clan",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Thalor",
        "band": "Medium",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Riven",
        "band": "Medium",
        "note": "ambitious Neptune/Kuiper major",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Widow's Reach triumvirate",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Widow's Reach — Voss",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Widow's Reach — Hale",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Widow's Reach — Marsh",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Raine",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Veyr",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Soren",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Galloway",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Sable Drift",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Caldera",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Lunara",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Ironvein",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Echoes of Charon",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Warpweft",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Helix",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Stormcrow",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Haldane",
        "band": "unplaced",
        "note": "accepted name list (unplaced band TBD)",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Kestrova",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Bramwell",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Varga",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Ostrander",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Sokol",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Calloway",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Delacroix",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Morrow",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Tarasenko",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "canon",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      },
      {
        "label": "Draskov",
        "band": "unplaced",
        "note": "unplaced; band TBD, existence accepted",
        "status": "proposal",
        "source": "parsec-chargen/responses/clan-soc-bands.md"
      }
    ],
    "Lunarite": [
      {
        "label": "Lunar Technocratic Synod (LTS)",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Seated in Oberstadt"
      },
      {
        "label": "Lunar Directorate Assembly",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Seated in Oberstadt"
      },
      {
        "label": "Concord Diplomatic Corps (CDC)",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Seated in Oberstadt"
      },
      {
        "label": "Lunar Academy Directorate (LAD)",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Flagship campuses are their own High row; Mnemosyne University is the Charon campus"
      },
      {
        "label": "Selene Institute for Advanced Research (SIAR)",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Administrative offices in the Kreise; classified work at Limtoc Works and Aitken Station"
      },
      {
        "label": "Copernicus Shipwrights Guild",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Copernicus Orbital Shipyards, Earth-Moon L1"
      },
      {
        "label": "Deep Space Command",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Aitken Station, Earth-Moon L2"
      },
      {
        "label": "CTAB / the Quiet Archive",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Demoted from High. Headquarters in the Kreise; naval-intelligence field station at Aitken Station"
      },
      {
        "label": "Vault Keepers",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Demoted from High. Archives location is also Medium"
      },
      {
        "label": "Pure Logic Directorate",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Clarity Seminary, Leibnitz Station"
      },
      {
        "label": "Lunar Ouranos Congregation",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Hydroponic Gardens of Tycho are Medium; the allegiance stays Low"
      },
      {
        "label": "Blue Harmony Circle",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Harmony Cloister, own Low row"
      },
      {
        "label": "League of the Irreconcilables",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 114",
        "note": "Marginis Deep (formerly the Selene Isolationist League)"
      }
    ],
    "Kuiper Exile": [
      {
        "label": "Helios Deep Logistics (HDL)",
        "band": "High",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Neptune Forge Combine (NFC)",
        "band": "High",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Cryo Frontier Holdings (CFH)",
        "band": "High",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Helios Naval Auxiliary (HNA)",
        "band": "Medium",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Deep Reach Mining Guild (DRMG)",
        "band": "Medium",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Aphelion Ice & Logistics (AIL)",
        "band": "Medium",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Kuiper Survey Ventures (KSV)",
        "band": "Medium",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Scattered Disk Prospecting (SDP)",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Outer Veil Trade Consortium (OVTC)",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": "Always display a subsidiary as Full Name (INITIALS) (Tully 8:55 AM)."
      },
      {
        "label": "Independence-minded outfits (not a single named subsidiary)",
        "band": "Low",
        "status": "canon",
        "source": "parsec-chargen/responses/kuiper-subsidiary-soc-bands.md",
        "note": null
      }
    ],
    "Helios Core": [
      {
        "label": "Helios Compliance Directorate (HCD)",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Helios Fusion Dynamics (HFD)",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Zhao-Camillis",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Outer System Resource Conglomerate (OSRC)",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Apex Materials Syndicate",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Helios Logistics Imperium",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Core Security Solutions (CSS)",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Prometheus Applied Sciences",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Helios Naval Command",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Helios Fleetworks",
        "status": "source",
        "source": "origin internal-structure list",
        "note": "Tully-approved corporation list (hcl.md §6)"
      },
      {
        "label": "Carlton line",
        "status": "source",
        "source": "origin internal-structure list"
      },
      {
        "label": "Ravensworth",
        "status": "source",
        "source": "origin internal-structure list"
      },
      {
        "label": "Carlton Circle",
        "status": "source",
        "source": "origin internal-structure list"
      }
    ],
    "Helium Skimmer": [
      {
        "label": "Zeus Diver Creche",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Callisto Rifles Creche",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Titan Deep Harvesters Creche",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Azure Deep Creche",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Helium Jumpers",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Io Stormriders Creche",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Ringbreaker Creche",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Icebreaker Creche",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 118"
      },
      {
        "label": "Triton Abyss Creche",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 118"
      }
    ],
    "Forge-Born": [
      {
        "label": "Crimson Directorate",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Crimson Guard",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Crimson Synod",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Concordance Fleet Command",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Stavka",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Forge-Masters Guild",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Phobos War Colleges",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Hammer Front",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Iron Concord Diplomats",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Red Rest Movement",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Neprizvannye",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 115"
      },
      {
        "label": "Vneplanovye",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 115"
      }
    ],
    "Venusian": [
      {
        "label": "Zephyr Signoria",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Aerostat Guild",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Cloud Dancers",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Concord Aerowrights",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Cantieri Vonderstrom",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Venusian Consortium",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Descent League",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 116"
      },
      {
        "label": "Free Horizon Compact",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 116"
      }
    ],
    "True Human": [
      {
        "label": "Council of Nine Orders",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 117"
      },
      {
        "label": "Stewardship Conclave",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 117"
      },
      {
        "label": "Vigilance Order",
        "band": "High",
        "soc": "65+",
        "status": "canon",
        "source": "REVISIONS item 117"
      },
      {
        "label": "Purity Conclave",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 117"
      },
      {
        "label": "Concord Path",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 117"
      },
      {
        "label": "Open Horizon Society",
        "band": "Medium",
        "soc": "33-64",
        "status": "canon",
        "source": "REVISIONS item 117"
      },
      {
        "label": "Glacier Synod",
        "band": "Low",
        "soc": "32 or less",
        "status": "canon",
        "source": "REVISIONS item 117",
        "adminAssignsStart": true,
        "startNote": "No player-facing home is named. The Administrator assigns the start, never at Ouranos Prime or a High site."
      }
    ]
  },
  "allegianceDescriptions": {
    "Lunarite": {
      "Lunar Technocratic Synod (LTS)": {
        "short": "Luna's seat in the IPC government and home of the Concord's Technology branch. Its Synod members help set technical policy for the whole Inner Planets Concord from the Grand Concordat Hall in Selene, and most rise through Advocacy and Administration.",
        "long": "The Lunar Technocratic Synod is Luna's seat in the government of the Inner Planets Concord. Each of the Concord's three Origins holds one branch of that government and sends representatives to the other two, and the Synod is the branch Luna holds: Technology. Lunarites hold the majority of its seats, and its members help set technical policy for every world and colony under the Concord.\n\nThe Synod works from the Grand Concordat Hall in Selene, the Concord's capital, where all three branches meet. Much of Selene lies below the lunar crust, and the Hall sits at the center of a city built on records, procedure and consensus. Lunarites designed the Concord's administrative system and wrote its charter, grey areas included, and the Synod is where that inheritance is most at home. Every action the Concord takes is filed to the Vault, and Synod members learn early that what is recorded can be weighed, cited and used.\n\nFrom a young age Lunarites are trained to suppress emotional response and apply logic, and in the Synod that discipline is the price of a seat. Debate is long and careful, decisions come by committee, and outsiders often find the members cold. Few come to the Synod straight from the laboratory. Most members rise through Advocacy and Administration, learning to draft, argue and steer policy through the Concord's long procedures.\n\nAn Operator from the Synod carries High standing and knows how the Concord really makes its decisions. Typical careers are Advocacy and Administration.",
        "preliminary": false,
        "soc": "High"
      },
      "Lunar Directorate Assembly": {
        "short": "Luna's local government, a merit-based body of representatives who are drawn from the major academies, corporations and habitat councils. It meets at the Grand Concordat Hall in Selene, and its many bureaucrats run the day-to-day affairs of all Luna.",
        "long": "The Lunar Directorate Assembly is Luna's local government. Where the Lunar Technocratic Synod speaks for Luna inside the Inner Planets Concord, the Assembly governs Luna itself. It is a merit-based body made up of representatives from the major academies, corporations and habitat councils, and its seats are earned through standing in those institutions rather than inherited.\n\nThe Assembly meets at the Grand Concordat Hall in Selene, the same hall where the Concord's three branches gather, and its bureaucrats run Luna's day-to-day affairs. They keep habitats, regulation and supply running, and they manage the long chain of filings that every Lunarite action produces. Lunarites built the Concord's administrative system, and the Assembly is where that system is practiced most thoroughly. Every action is filed, every decision has a record, and the Vault Judges have the final legal say when a dispute cannot be settled any other way.\n\nLunarite culture values consensus, committees and careful neutrality, and the Assembly embodies all three. Its members are trained from youth to set emotion aside and apply logic, and the result is a government that moves slowly and rarely by accident. Outsiders call it cold. Lunarites call it reliable.\n\nLuna is the oldest home of humanity beyond Earth and the cradle of the old Corporate Alliance of Sol, and much of its life runs below the crust, in deep vaults and tunnel networks that survived the Severance. Keeping that underground civilization supplied and orderly is the Assembly's work.\n\nAn Operator from the Assembly carries High standing, knows the bureaucracy from the inside, and knows which office holds which record.",
        "preliminary": false,
        "soc": "High"
      },
      "Concord Diplomatic Corps (CDC)": {
        "short": "The Inner Planets Concord's chief diplomatic and legal arm. From the Grand Concordat Hall in Selene, its diplomats and lawyers handle treaties, regulation and the Concord's soft power, and represent the Concord before every other power in the system.",
        "long": "The Concord Diplomatic Corps is the primary diplomatic and legal arm of the Inner Planets Concord. It handles treaties, regulation and soft power, and its diplomats and lawyers represent the Concord across the system. It is based at the Grand Concordat Hall in Selene, the hall where the Concord's three branches meet.\n\nThe Corps carries the weight of the Treaty of Charon. Signed in 2284 at the end of the Consolidation Wars, the Treaty is renewed every twenty years, most recently in 2324, with the next renewal due in 2344. The Helios Corporate League and the Concord remain one mishap away from a return to war, and keeping the peace through law, negotiation and patience is the Corps' daily work. It also deals with the Crowned Republic of Ceres, recognized at a special Treaty session in 2302, and with the Ouranos Ecumen Assembly on Earth.\n\nLunarite discipline is the diplomat's greatest asset. Trained from youth to suppress emotional response, a Corps envoy can sit across from a Helios executive or a Vaacci captain and give away nothing. Lunarites wrote the Concord's charter and know its grey areas, and the Corps knows how to use them at the table.\n\nStanding in the Corps is earned through examination and service. Diplomatic simulations and diplomatic theory fill the Academy years, and a strong record leads to postings across the system.\n\nAn Operator from the Corps carries High standing and a talent for words, rules and the people who make them. Typical careers are Advocacy, Administration and Councilor.",
        "preliminary": false,
        "soc": "High"
      },
      "Lunar Academy Directorate (LAD)": {
        "short": "Luna's premier scientific and educational institution. It runs the universities and research programs and sets the IPC's technical standards from the great Selene Academy Complex, with campuses all across Luna as prestigious as the places they stand.",
        "long": "The Lunar Academy Directorate is Luna's preeminent scientific and educational institution, built with dispassionate Lunarite efficiency. It runs the universities and research programs of Luna and sets the technical standards for the whole Inner Planets Concord. When an engineer on Mars or Venus follows a Concord specification, there is a good chance it was written, tested and approved by the Directorate.\n\nIts flagship is the vast Selene Academy Complex, rising from the surface at Selene, the Concord's capital. Other campuses are spread across Luna, and each is as prestigious as the place it stands. A degree from Selene opens doors that a degree from a minor habitat campus may not, and every Lunarite student knows the difference.\n\nLunarite education begins early. Children learn disciplines that suppress emotional response and put logic first, and the Directorate refines that training into scholarship. Standing on Luna follows institution and merit rather than birth, and the Academy is where most merit is first measured. Examinations are rigorous, isolation training tests the mind, and a strong showing can open the elite tracks of the Concord Diplomatic Corps, the Selene Institute for Advanced Research or the Vault.\n\nThe Directorate's influence reaches well beyond Luna. Its graduates staff institutions across the Concord, and its standards shape work on every world the Concord governs.\n\nAn Operator from the Academy carries High standing, a rigorous education and a network of classmates and mentors spread across the Concord's institutions. Typical careers are Academic Student, Academic and Scientist.",
        "preliminary": false,
        "soc": "High"
      },
      "Selene Institute for Advanced Research (SIAR)": {
        "short": "The high-security military and scientific institute coordinating Luna's classified projects in advanced physics, warp research and human enhancement. Its offices are in Selene, but its secret work is done at Limtoc Works on Phobos and Aitken Station.",
        "long": "The Selene Institute for Advanced Research is a high-security military and scientific institute that coordinates Luna's classified, forward-looking projects. Its fields include advanced physics, warp research, human enhancement and the military uses of all three. Where the Lunar Academy Directorate teaches and sets standards, SIAR works on what is not yet ready to be taught.\n\nIts administrative offices are in Selene, the Concord's capital, but Selene is busy and much visited, and that makes it less secure than SIAR's work requires. So its classified operations are done far from the capital, at Limtoc Works on Phobos and aboard Aitken Station at Earth-Moon L2. Phobos hosts Concord facilities where Lunarite military engineers and scientists work, and Aitken Station is a naval battle station shared with Deep Space Command and CTAB's naval intelligence station. A SIAR posting rarely means a quiet laboratory in the capital.\n\nThe Inner Planets Concord and the Helios Corporate League compete for every technical edge. The League holds proprietary control of the most advanced technology in the system, and the Concord means to close that gap. SIAR is where much of that effort is focused, and its people learn to keep their work to themselves.\n\nLunarite discipline fits the institute's culture of secrecy and patience. Its researchers are trained from youth to set emotion aside and apply logic, and in SIAR's laboratories that training is put to its hardest use.\n\nAn Operator from SIAR carries High standing, specialized knowledge and a security clearance that makes some people very interested in them. Typical careers are Scientist, Techie and Marine.",
        "preliminary": false,
        "soc": "High"
      },
      "Copernicus Shipwrights Guild": {
        "short": "The master builders behind Luna's starships. The yards don't turn out the massive Titan-class ships of Mars, but what they build rivals the HCL for the most advanced technology in the system, and all of it comes from the Copernicus Orbital Shipyards.",
        "long": "The Copernicus Shipwrights Guild builds Luna's starships. Its yards do not turn out the massive Titan-class ships of Mars, but what they build rivals the Helios Corporate League for the most advanced technology in the system. Where the Forge-Born count their strength in leviathans, the Lunarites count theirs in precision.\n\nThe Guild works from the Copernicus Orbital Shipyards, a massive complex in lunar orbit. Designers, engineers, technicians and yard crews work there under exacting standards, many of them set by the Lunar Academy Directorate. Every hull is documented, tested and filed, as every Concord action is, and a Copernicus ship carries its records with it.\n\nThe yards are also a crossroads. Ships and crews pass through on their way into jump space, and the Harmony Cloister of the Blue Harmony Circle stands within the same complex. The Guild itself is concerned with building ships rather than guiding them through the Blue, and it leaves that work to the navigators. Still, Copernicus crews see more of the wider system than most Lunarites ever do.\n\nThe Guild's work matters to the whole Concord. The Helios Corporate League holds proprietary control of the most advanced technology in the system, and Copernicus is one of the few places that can answer it. That makes the yards valuable, and it makes them a point of interest for anyone who watches Luna.\n\nAn Operator from the Guild carries High standing and a builder's eye for how ships work and how they fail. Typical careers are Techie, Engineer and Merchant Marine.",
        "preliminary": false,
        "soc": "High"
      },
      "Deep Space Command": {
        "short": "The Lunarite-led command of the IPC Naval Service. Its admirals and flag officers run most long-range patrol, intelligence and expeditionary fleets out beyond the Jovian system, including interstellar operations, from Aitken Station at Earth-Moon L2.",
        "long": "Deep Space Command is the Lunarite-led command of the IPC Naval Service. Its admirals and flag officers run most of the Concord's long-range patrol, intelligence and expeditionary fleets beyond the Jovian system, including interstellar operations. Mars dominates Concordance Fleet Command and holds most of its leadership positions, but far from the inner worlds it is usually Lunarite officers who give the orders.\n\nThe Command is based at Aitken Station, a naval battle station at Earth-Moon L2. The station also hosts CTAB's naval intelligence station and classified work by the Selene Institute for Advanced Research, which makes Aitken one of the most sensitive posts the Concord has.\n\nIts patrols range widely. The Concord patrols the contested inner edge of the Kuiper within the terms of the Treaty of Charon, where Helios Corporate League ships watch every move, and the two powers are always playing cat and mouse, one mishap away from a return to war. Long-range crews spend long stretches far from home, and their reports feed the Concord's picture of a system that is never fully at peace.\n\nLunarite discipline shapes the Command's culture. Officers are trained from youth to suppress emotional response and apply logic, and the Command values patience, careful planning and thorough records. A Deep Space Command officer rarely acts without a plan and rarely fails to file a report.\n\nAn Operator from Deep Space Command carries High standing and experience of the system's far reaches, from the edge of Sol and beyond. Typical careers are Navy, Intelligence Operative and Surveyor.",
        "preliminary": false,
        "soc": "High"
      },
      "CTAB / the Quiet Archive": {
        "short": "Luna's technology-focused intelligence agency, known to insiders as the Quiet Archive. It works alongside Concordance Fleet Command, uses the grey areas Lunarites wrote into the IPC's charter, and keeps a naval intelligence station at Aitken Station.",
        "long": "CTAB, the Concord Technical Assessment Bureau, is Luna's technology-focused intelligence agency, and those who know of it call it the Quiet Archive. It works in parallel with Concordance Fleet Command, the Concord's joint fleet command, but it follows Lunarite priorities and Lunarite methods. Its strength comes from the charter of the Inner Planets Concord itself. Lunarites wrote that charter, and they wrote grey areas into it. CTAB knows exactly where those grey areas lie and how to work inside them.\n\nIts headquarters is in Selene, quiet and unremarkable in a capital full of offices and archives. Its naval intelligence station is aboard Aitken Station at Earth-Moon L2, a naval battle station it shares with Deep Space Command, the Lunarite-led command that runs the Concord's long-range patrol, intelligence and expeditionary fleets. Between the two posts, CTAB sees both the records of the Concord and the reports of its farthest ships.\n\nCTAB's business is technology: what the Helios Corporate League builds, what the Concord's own institutions are developing, and what anyone else might be hiding. The League and the Concord are always playing cat and mouse, one mishap away from a return to war, and CTAB exists to make sure Luna is never surprised.\n\nLunarite discipline suits the work. Its agents are trained from youth to suppress emotional response and apply logic, and they rarely give anything away, in conversation or in the records they keep.\n\nAn Operator from CTAB carries High standing and the habits of a professional watcher. Typical careers are Intelligence Operative, Techie and Scientist.",
        "preliminary": false,
        "soc": "High"
      },
      "Vault Keepers": {
        "short": "The keepers of the Vault, the Inner Planets Concord's greatest archive, where every action the IPC takes is filed. Their archives lie deep in the lunar crust, and they guard the unaltered record of human history and serve as neutral mediators to all.",
        "long": "The Vault Keepers keep the Vault, the Inner Planets Concord's great archive. Every action the Concord takes is filed there. Their archives lie in the deep lunar crust, beneath the reach of anything that could threaten them, among the deep vaults and tunnel networks that carried Luna through the Severance.\n\nLunarites have long been the keepers of human history, and the Vault Keepers are the purest expression of that role. Their charge is the unaltered historical record. In a system where pro-Crimson Guard propaganda is prolific and every power tells its own version of events, the Keepers hold to what the record shows. Their reviews can expose a revisionist attempt, and a Keeper's analysis can make or break a reputation.\n\nThe Keepers also serve as neutral mediators between the powers. Their neutrality is a Lunarite virtue in its most careful form, and it gives them a standing that even rivals of the Concord respect. Disputes under the Concord's Unified Code end with the Vault Judges, and the record the Keepers maintain is what those judges weigh.\n\nLife as a Keeper is disciplined and deliberate. Lunarites are trained from youth to set emotion aside and apply logic, and the Vault demands patience, precision and a long memory. Its work is never finished, because the Concord never stops acting and every act must be filed.\n\nAn Operator from the Vault Keepers carries High standing and knows how to find what has been filed, what has been hidden in plain sight and what was never filed at all. Typical careers are Vault Keeper, Administration and Academic.",
        "preliminary": false,
        "soc": "High"
      },
      "Pure Logic Directorate": {
        "short": "A fanatical movement demanding absolute emotional suppression and pure technocratic rule over all humanity, with an idealized and biased vision of the IPC. It has withdrawn from Selene to the Clarity Seminary at Leibnitz Station, near the south pole.",
        "long": "The Pure Logic Directorate is a fanatical movement that demands absolute emotional suppression and pure technocratic rule over all humanity. Its members hold a highly idealized and biased vision of the Inner Planets Concord, one in which logic alone should govern every world. Most Lunarites learn to suppress emotional response and apply logic from a young age. The Directorate believes that discipline should be total, and that it should not stop at Luna.\n\nThe movement withdrew from Selene to the Clarity Seminary at Leibnitz Station, an isolated habitat on the Leibnitz massif near the lunar south pole. Distance from the capital suits it. The Directorate's philosophy conflicts with gentler currents of Lunarite life, including the Lunar Ouranos Congregation at Tycho, and the two are kept well apart. At the Seminary, far from the halls of the Concord, its members study, train and refine their doctrine.\n\nThe Directorate is not a respectable mainstream posting. Its ideological intensity is high, and many Lunarites regard it with unease even as they share its basic discipline. Its members, in turn, regard most Lunarites as not yet disciplined enough. Its members work as academics, scientists and counselors, and they bring their convictions with them wherever they are posted.\n\nIts standing is Medium. Membership marks a person as committed and intense, and it opens doors among the hardliners while closing others.\n\nAn Operator from the Pure Logic Directorate is formidably disciplined and carries a worldview that colors every conversation. Typical careers are Academic, Counselor and Scientist.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Lunar Ouranos Congregation": {
        "short": "Luna's keepers of the OEA faith, blended with Lunarite caution. They preach restraint in genetic engineering and run the Hydroponic Gardens of Tycho, a great dome complex beside the old, ruined Tycho City crater that grows the food that feeds Selene.",
        "long": "The Lunar Ouranos Congregation is Luna's community of the faith of the Ouranos Ecumen Assembly, blended with Lunarite caution. It is a spiritual community that offers emotional balance against the cold pull of pure logic, and for many Lunarites it is the one place where feeling is welcome rather than suppressed.\n\nThe Congregation preaches restraint in genetic engineering. Evolution built something that works, its members say, and a single bug introduced into human DNA could mean extinction generations later. This is not the full doctrine preached on Earth, where the genome is held to be divine, but a careful Lunarite version of the same caution.\n\nThe Congregation runs the Hydroponic Gardens of Tycho, a great dome complex built after the Severance near the ruined crater of Tycho City, the old capital of the Corporate Alliance of Sol. The Gardens give Luna green space and grow the food that feeds Selene. For a people who live much of their lives below the crust, a walk through the Gardens is a rare thing, and the Congregation's care for them earns quiet respect.\n\nIts official standing is Low. Its spirituality sits at odds with hard logic, and the Pure Logic Directorate in particular wants nothing to do with it. Yet the Congregation is influential in its own register, and through its faith it ties Luna to Earth.\n\nAn Operator from the Congregation brings practical skills, a steady temperament and a way of seeing the world that most Lunarites were trained out of. Typical careers are Habitat Operations, Counselor and Scientist.",
        "preliminary": false,
        "soc": "Low"
      },
      "Blue Harmony Circle": {
        "short": "The spiritual community at the Harmony Cloister in the Copernicus Orbital Shipyards, its heart the Vaacci of the Blue Choir who married into Lunarite families long ago. They believe that divine providence alone guides ships safely through warp space.",
        "long": "The Blue Harmony Circle is a spiritual community at the Harmony Cloister in the Copernicus Orbital Shipyards. Its heart is the Vaacci of the Blue Choir, who have married into Lunarite families over the generations. Most Vaacci descend from Lunarites in the first place, and at Copernicus the two peoples have come back together.\n\nThe Circle believes that both divine and demonic voices whisper in the Blue, and that divine providence alone guides ships safely through warp space. To most Lunarites, trained from youth to set emotion aside and apply logic, that belief sounds strange. To the Circle it is simply the truth of what navigators hear on every jump. The Vaacci carry VRL-7α, the Wanderer's Gift, which lets them hear songs where others hear screams, and the Circle's teachings follow the ways of the Blue Choir.\n\nShips and crews pass through the Cloister on their way into jump space, and the Circle tends to them as they go. The yards are busy and cosmopolitan, and the Cloister is one of the few places around Luna where Vaacci are truly at home. Children of these mixed families who can learn the abilities of the Blue Choir are counted as Vaacci.\n\nThe Circle's official standing is Low. Its spirituality runs against the mainstream of Lunarite thought, and its Vaacci ties make some institutions wary of it.\n\nAn Operator from the Blue Harmony Circle stands between two cultures and knows the songs of the Blue firsthand. Typical careers are Blue Choir, Merchant Marine and Counselor.",
        "preliminary": false,
        "soc": "Low"
      },
      "League of the Irreconcilables": {
        "short": "A movement that wants Luna to be independent of the Inner Planets Concord, holding that Lunarites and the rest of the IPC are irreconcilable. Its heart is Marginis Deep, a hardscrabble mining enclave on Mare Marginis, at the far eastern limb of Luna.",
        "long": "The League of the Irreconcilables is a movement that wants Luna independent of the Inner Planets Concord. Its members hold that the differences between Lunarites and the rest of the Concord are irreconcilable, and they have taken that word as their banner. Lunarites built the Concord's administration and wrote its charter, and the League argues that Luna should now stand on its own.\n\nThe League's heart is Marginis Deep, a hardscrabble mining enclave on Mare Marginis, the Sea of the Edge, at the far eastern limb of Luna and well beyond the Concord's halls. It is a long way from Selene in every sense. Life in the enclave is rough and practical, far from the comforts of the capital, and the people who work its mines have little use for the Concord's ceremonies.\n\nThe League's official standing is Low. It is politically oppositional, and the institutions that hold High standing on Luna, from the Lunar Technocratic Synod to CTAB, are bound to the very Concord the League wants to leave.\n\nThe League is still Lunarite. Its members are trained from youth to suppress emotional response and apply logic like everyone else on Luna, and they make their case with the same discipline. Consensus, committees and careful records are Lunarite habits, and the League keeps them even as it argues for a different future. What sets its members apart is where their logic has led them.\n\nAn Operator from the League carries a miner's toughness, a dissenter's reputation and a firm belief that Luna's future lies outside the Concord. Typical careers are Drifter, Habitat Operations and Miner.",
        "preliminary": false,
        "soc": "Low"
      }
    },
    "Vaacci": {
      "Draskov": {
        "short": "Clan Draskov serves the Iron Crown as the checkpoint and security clan of CGS Iron Drift. Officers like Radek Draskov guard its gates in their iron-grey Draskov-standard suit. Proud, exacting and impossible to bribe, they're slow to forgive, if ever.",
        "long": "Clan Draskov is a Vaacci clan of order in service to the Iron Crown. CGS Iron Drift belongs to Clan Korr-Vey and answers to Captain-Regent Lira Korr. Aboard it, the Draskovs hold the checkpoints, the hatches and the watch rosters that keep a crowded salvaged ark safe.\n\nTheir name lives on in the Draskov standard, the on-duty dress of the Drift: an iron-grey ship suit with blue piping and the Iron Crown shoulder patch, layered with a department stripe and gold rank chevrons. Each wearer's patch carries their own clan sigil beside the Crown. Whether the standard began with the Draskovs is not settled in the records.\n\nDraskov children grow up on drill schedules and duty rosters, and they learn early that a checkpoint is a promise: nothing passes without the right clearance and the right reason. Officers such as Radek Draskov are known along the Drift for being fair, thorough and impossible to bribe. That earns them respect from honest crews and quiet hatred from smugglers and drifters who would rather not be noticed.\n\nThe clan values loyalty, precision and memory. A Draskov keeps a careful account of favors owed and wrongs done, and both are repaid in time. They are slow to trust outsiders and slow to forgive, if ever. Yet an outsider who earns a Draskov's word gains an ally who holds the line when everyone else breaks, and a clan name that opens some hatches and seals others shut.",
        "preliminary": true
      },
      "Korr-Vey (The Iron Crown)": {
        "short": "The ruling clan of the Crowned Republic of Ceres, founded by Dame Aveline \"Iron Mother\" Korr, the Iron Queen herself. Korr-Vey fields the strongest war fleet among the clans, and its great strongholds are Ceres and the Iron Drift in orbit of Neptune.",
        "long": "Korr-Vey, the Iron Crown, is the ruling clan of the Crowned Republic of Ceres. It was founded by Dame Aveline \"Iron Mother\" Korr, the Iron Queen herself, who founded the Republic in 2286 and saw it recognized at a special session of the Treaty of Charon in 2302. Two generations before her, a marriage folded the Thalor into the Korr name, and the Thalor have never entirely accepted it.\n\nKorr-Vey fields the strongest fleet among the clans. The Crowned Republic has no navy on the scale of the Inner Planets Concord or the Helios Corporate League, so the Korr-Vey fleet is the closest thing the Vaacci have to one, and it comes with the support ships that keep supply chains running across the Belt and beyond.\n\nIts strongholds are Ceres and the Iron Drift. On Ceres, the Grand Red Hall is the Iron Queen's palace and the clan's seat, and it is home to the Blue Choir, the Navigators' Guild. In Neptune orbit, CGS Iron Drift, a colony ark Aveline salvaged around 2280, is a Korr-Vey power base under Captain-Regent Lira Korr and a thorn in the HCL's side. Korr-Vey also holds a share of several habitats in the Belt and the Kuiper.\n\nThe Iron Queen is chosen by the Council of Captains, and the clans hold real power, so even the Crown must keep its allies close. Great clans like Veydris and Garrick stand loyal. Others, like Riven and Thalor, watch the throne.\n\nA Korr-Vey Operator carries the name of the Crown, with all the respect and all the enemies that come with it.",
        "preliminary": false,
        "soc": "High"
      },
      "Veydris (The Flarewrights)": {
        "short": "The Flarewrights are the shipwrights of Veydris Reach in the outer Main Belt. They build Ghostcutters, and lately dedicated naval ships for the Crown, and they have the industry to stand on their own. Veydris is a major clan, ever loyal to the Crown.",
        "long": "Veydris, the Flarewrights, are the shipwrights of Veydris Reach in the outer Main Belt, a major clan that builds Ghostcutters and has the industry to stand on its own. Veydris Reach was founded before the Severance as a corporate asset of the Corporate Alliance of Sol and became independent afterward.\n\nThe Reach is an archipelago of asteroids, all maneuvered into synchronized orbits. They were first brought together to be mined. As the miners hollowed them out, the spent rocks became habitats, and fresh ones were towed in for processing. Clan Ironvein, the Deep Miners, still works the newest rocks, and its ore feeds the Veydris slips, so miners and shipwrights share docks and debts. When a haul or a hull goes wrong, they settle it with Vacblades.\n\nThe yards have recently begun building dedicated naval ships, as the Crowned Republic looks for better ways to defend itself against the more powerful Inner Planets Concord and Helios Corporate League. The Republic has no navy on their scale, and the Veydris naval yard is part of how it means to close the gap.\n\nVeydris is loyal to the Crown. That loyalty makes the clan one of the pillars of the Republic, and it also makes the Reach a crowded place. On Veydris Echo, a moonlet in the same archipelago, the throne-seeking Thalor run a yard of their own under the Crown shipwrights' noses, and Veydris keeps a quiet watch on every hull that leaves it.\n\nA Veydris Operator knows ships from the keel up, and carries the name of a clan whose Ghostcutters are known wherever Vaacci fly.",
        "preliminary": false,
        "soc": "High"
      },
      "Garrick (The Deepwatch)": {
        "short": "The Deepwatch, one of the two great Crown-loyal clans of the outer system, founded by Brannoch \"Longburn\" Garrick. Its seat, Mommur Hold on Oberon, is the gateway port for Uranus, and its ammonia keeps the Vaacci habitats pressurized free of the HCL.",
        "long": "Garrick, the Deepwatch, is one of the two great Crown-loyal clans of the outer system. It was founded by Brannoch \"Longburn\" Garrick, famed for the record-long burn that brought a stranded convoy home, and among the Vaacci, where fame is everything, that burn is still told and retold.\n\nIts seat is Mommur Hold, a fortress cut deep into Mommur Chasma on Oberon, an unclaimed moon of Uranus. Establishing trade lanes and rights across the whole of Sol was a daunting task, and the Treaty of Charon was left with gaps. Some anti-treaty holders say Oberon was left out on purpose to benefit the Vaacci. Oberon lies outside the Uranus well line, which makes Mommur Hold the gateway port for the Uranian system.\n\nThe Hold matters for more than its position. Vaacci habitats need atmospheric pressure, and Ceres has closed most of its nitrogen mining because its best sources are depleted. Mommur Hold's ammonia, cracked into nitrogen, keeps Vaacci habitats pressurized free of the HCL, whose control of Triton's nitrogen is exactly why the Vaacci turned to Oberon. It is a tense frontier, with HCL stations at Azure Deep, Icebreaker Bastion and the Uranus Oversight Facility watching every hauler that leaves.\n\nGarrick also keeps a presence on the Iron Drift in Neptune orbit, beside Korr-Vey, and carries real weight in the Council of Captains. Its people are frontier holders and long-haul spacers, used to distance, cold and the constant attention of HCL watchers.\n\nA Garrick Operator comes from a clan loyal to the Crown and proud of a founder whose name is still a byword for endurance.",
        "preliminary": false,
        "soc": "High"
      },
      "Riven (The Silent Blade)": {
        "short": "The Silent Blade, an ambitious Belt clan that bows to the Crown in public while openly hoping to take the throne when the Iron Mother's long reign ends. Its seat, Kleopatra Vault, grows wealthy refining rare metals. Captain Mira Riven leads the clan.",
        "long": "Riven, the Silent Blade, is an ambitious Belt clan that bows to the Crown in Council and in public salute while openly hoping to take the throne when the Iron Mother's reign ends. Its founder, Teodor \"Nightcut\" Riven, took Kleopatra by boarding the claim-holder's station with its running lights cut, and he held it before the next watch change without firing a shot. Riven has prized quiet, decisive action ever since.\n\nIts seat is Kleopatra Vault, a fortified refinery hold on Kleopatra, a metal-rich, bone-shaped asteroid in the Main Belt with two small moons. There Riven grows wealthy refining platinum-group and nickel-iron metals, and the Vault is one of the wealthiest holds in the Belt and one of the most closely watched. Captain Mira Riven leads the clan from it.\n\nRiven also keeps Salacia Outpost, a small, well-defended post on Salacia, a minor Belt mining body, where Riven officers hold the guns and ledgers. The rough settlement around it belongs to Clans Stormcrow and Echoes of Charon, and host-clan duties there are a three-way argument settled as often by favor and Vacblade as by orders. Riven runs a ghostcutter from the Glacierback, and some Riven kin live aboard the Iron Drift.\n\nIn a culture that lives by reputation, Riven's ambition is no secret, and every great clan measures its moves accordingly. The Crown values Riven's wealth and watches its intentions.\n\nA Riven Operator carries Medium standing, a name with money behind it, and the knowledge that the clan's patience is a weapon.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Thalor (The Pale Reavers)": {
        "short": "The Pale Reavers, pure-Vaacci hardliners and the old rivals of Korr-Vey, founded by Ragna \"Chainbreaker\" Thalor. Folded into the Korr name by marriage, they are now reemerging to claim the throne from Thalor Deepyard in the Veydris Reach archipelago.",
        "long": "Thalor, the Pale Reavers, are pure-Vaacci hardliners and the old rivals of Korr-Vey. Their founder, Ragna \"Chainbreaker\" Thalor, led the mutiny that seized the corporate ore-hauler fleet her people were indentured to and broke its command lock by hand. The broken chain on the Thalor sigil remembers it, and her people still build ships for captains who don't ask permission.\n\nTwo generations before the Iron Mother, a marriage folded the Thalor into the Korr name. Now they are reemerging to claim the throne when it falls vacant, and whether they are merged with Korr-Vey or rivals of it depends on who you ask. The Iron Queen is chosen by the Council of Captains, and Thalor means to be ready when that choice comes.\n\nTheir seat is Thalor Deepyard, a yard cut into Veydris Echo, a moonlet in the Veydris Reach archipelago. Its slips specialize in cutter refits and privateer hulls. It is a throne-seeking yard next door to the Crown's loyal shipwrights, and both Korr-Vey and Veydris keep a quiet watch on every hull that leaves it.\n\nThe Pale Reavers once held on Vesta too, among the old pirate dens that became clan holds there, and Vesta families still argue over whether Thalor left or was pushed out.\n\nThalor's pride rests on being pure Vaacci, descended from laborers who broke their own chains rather than wait for anyone to break them. That pride makes the clan admired by some and feared by others.\n\nA Thalor Operator carries Medium standing, a hardliner's reputation, and ties to a yard where privateers find their ships.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Draven": {
        "short": "A small Vaacci clan built on one man's legend. Sir Kael \"White-Death\" Draven sailed with Aveline Korr, served as Captain-Regent of the Iron Drift, and still captains the CGS Pequod at about 112, looking barely 68. Its seat is Draven's Reach on Ceres.",
        "long": "Draven is a small clan built on one man's legend. Sir Kael \"White-Death\" Draven grew up in the era of the Corporate Alliance of Sol on the wrong side of the law, piracy included, and rose from Shadow Runner to captain. A younger Aveline Korr served under him until he stepped back so she could command the fleet. He was with her when she salvaged the Iron Drift, and he served as its Captain-Regent until Lira Korr took over.\n\nThe Council of Captains knighted him for his deeds. He still captains the CGS Pequod at about 112 years of age, looking barely 68, and his reputation does more for the clan than any fleet could.\n\nThe clan's seat is Draven's Reach, a mid-prestige hold on Ceres. It is said he bought the Reach with riches plundered from wrecks of the Severance and the Consolidation War, and from long-shot Kuiper mining claims that struck it rich. His family keeps the Reach within sight of a Palace they don't rule, and its halls are full of old crew and anyone hoping White-Death's luck will rub off.\n\nDraven's standing rests on Sir Kael's deeds, for among the Vaacci honor is earned, not inherited. That is the clan's great strength. Fame is everything to the Vaacci, and a legend this large casts a long shadow over everyone who carries the name, because each of them is measured against him.\n\nA Draven Operator carries Medium standing, a famous name, and the expectation of living up to it.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Brodnik": {
        "short": "A small, stubborn clan squatting at Diemen's Hold, far out in the Kuiper, once the sealed tomb of Clan Orsk. Founder Toma \"Rootbound\" Brodnik chained himself to its reactor rather than leave, and the clan survives by being too much trouble to remove.",
        "long": "Brodnik is a small, stubborn clan squatting in the Kuiper at Diemen's Hold, a hold far out in the cold that was once home to Clan Orsk. A reactor cascade wiped out the Orsk, and the hold was sealed as their tomb. Brodnik broke the seals and moved in, and the other clans still hold that against them. Spacers say the Orsk dead still walk its sealed decks.\n\nWhen the clan was ordered off the hold, founder Toma \"Rootbound\" Brodnik chained himself to the very reactor that killed the Orsk and told them they would have to move the hold to move him. Nobody did. Among the Vaacci, where fame is everything, that defiance is the clan's whole reputation, and Brodnik wears it proudly.\n\nBrodnik survives by being too stubborn, too far out and too small to evict without a major clan spending more credit than the hold is worth. The triumvirate at Widow's Reach calls them squatters. Korr-Vey and Garrick call them a problem for someone else.\n\nLife at Diemen's Hold is hard. The Kuiper is vast and mostly empty, supply runs are long, and help is far away. The clan depends on itself, and Vaacci, who abhor dependence, find something to admire in that, even when they disapprove of how the hold was taken. A Brodnik who ships out on someone else's cutter is expected to come home with stories, and usually does.\n\nA Brodnik Operator carries Low standing, a reputation for not backing down, and a home that most Vaacci would rather not visit.",
        "preliminary": false,
        "soc": "Low"
      },
      "Widow's Reach Triumvirate (Voss, Hale, Marsh)": {
        "short": "The three smaller clans, Voss, Hale and Marsh, who jointly run Widow's Reach, a Vaacci-heavy exile hub out in the Kuiper. In the records it is an ORLS depot. Each clan holds one of the Three Keys, so none can act alone, and their alliance is fragile.",
        "long": "The Widow's Reach Triumvirate is three smaller clans, Voss, Hale and Marsh, who jointly run Widow's Reach, a Vaacci-heavy exile hub in the Kuiper at 42 to 45 AU. Vaacci, Kuiper Exiles and defectors alike live there side by side.\n\nIn the records the Reach is a depot of Outer Reach Logistics & Salvage (ORLS), an HCL Kuiper subsidiary. Like much of the Kuiper, it belongs to the HCL in ones and zeros but not in practice. The triumvirate works under the cover of that front, and the HCL's claim on the Reach goes no further than its records.\n\nIts founders, Edda \"Keyward\" Voss, Ansel \"Countersign\" Hale and Corva \"Driftline\" Marsh, registered the depot together, and each clan still holds one of the Three Keys to the hold, so none can act alone. Together they hope to become a major house, but the alliance is fragile. They talk like a future major house and act like three smaller ones. The four independent clans that share the hub, Raine, Veyr, Soren and Galloway, sell their influence to whichever of the three is on top that term.\n\nThe Reach is not a company town, and loyalty to the HCL is lower there than anywhere else in the Kuiper with a name. The independence-minded Kuiper who settle there have thrown in with Vaacci clans, and the Reach trades toward Driftless Hold and the vacant outer Kuiper. Its cutters are tough, independent and often shot at.\n\nA triumvirate Operator carries Low standing, a foot in both the Vaacci and Kuiper worlds, and a clan that never quite trusts its partners.",
        "preliminary": false,
        "soc": "Low"
      },
      "Widow's Reach independents (Raine, Veyr, Soren, Galloway)": {
        "short": "The four independent clans of Widow's Reach: Raine, the sellswords; Veyr, proud cutter hands often confused with Veydris; Soren, small crews who promise no votes; and Galloway, not to be confused with Calloway. They sell their influence to all three.",
        "long": "The Widow's Reach independents are four small clans, Raine, Veyr, Soren and Galloway, that share the exile hub of Widow's Reach with the triumvirate of Voss, Hale and Marsh. None of them is large enough to rule the Reach, and none of them wants to be ruled. Instead they sell their influence to whichever of the three triumvirate clans is on top that term, and the balance of the Reach shifts with their choices.\n\nRaine are sellswords, and their crews hire out to whoever can pay. Veyr are proud cutter hands, often confused with the far greater Veydris of the Main Belt. Soren are small crews who promise no votes to anyone in advance. Galloway are independent, and they are not to be confused with Calloway, a clan that works the old industrial halls of Borealis Reach on Ceres.\n\nWidow's Reach lies in the Kuiper at 42 to 45 AU. In the records it is a depot of Outer Reach Logistics & Salvage, an HCL subsidiary, but in practice it belongs to its clans. Vaacci, Kuiper Exiles and defectors live side by side there, and loyalty to the HCL is lower than anywhere else in the Kuiper with a name. Its cutters are tough, independent and often shot at.\n\nThe Vaacci live by reputation, favors and handshake deals, and the independents live by them more than most. A promise from Soren or a contract with Raine is worth exactly as much as the clan's name.\n\nAn independent Operator carries Low standing, freedom from any great house, and a talent for being useful to all three.",
        "preliminary": false,
        "soc": "Low"
      }
    },
    "Kuiper Exile": {
      "Helios Deep Logistics (HDL)": {
        "short": "Helios Deep Logistics, the Primary Corporation of the Kuiper and the HCL's most loyal body out there. It gets the best second-hand ships, serves as the eyes of the Helios Navy, and is said to hire privateers for dirty work. CEO Harold Ashby leads it.",
        "long": "Helios Deep Logistics (HDL) is the Primary Corporation of the Kuiper and the Helios Corporate League's most loyal body out there. Rather than clans, the Kuiper's HCL corporations and subsidiaries act as factions, and every faction jockeys for Primacy. HDL holds it. CEO Harold Ashby leads it.\n\nHDL gets the best second- and third-hand ships for its security forces and serves as the eyes of the Helios Navy at the edge of the system. Its high command is aboard Helios Prime Orbital Hub, at one of Triton's Lagrange points, where HCL spy reports from the whole region are processed and where the HCL naval fleet that guards Triton and patrols the Kuiper is based. An HDL Commander works from the liaison post in the core of Triton Forge, coordinating the Kuiper-run Forge on behalf of the HCL Admiral at Triton, and staff families live in the ice-crust city above. HDL also keeps a small office at Veil Station whose real job is watching commerce for the HCL.\n\nOn the Forge floor HDL works alongside Neptune Forge Combine (NFC) and Cryo Frontier Holdings (CFH), and it keeps Helios Naval Auxiliary (HNA) close as a junior partner it doesn't fully trust. It is said that HDL hires privateers to do its dirty work and then sends in its naval ships to clean up the remains.\n\nLoyalty to the HCL is higher in HDL than anywhere else in the Kuiper, and so is standing. An HDL Operator starts at the top of Kuiper society, with access to good ships, useful contacts and the attention of people who expect results.",
        "preliminary": false,
        "soc": "High"
      },
      "Neptune Forge Combine (NFC)": {
        "short": "The High co-operator of Triton Forge that builds and refines deep under Triton's ice. Its shipwrights build hulls at Cockatoo Yards, its engineers watch the Guild's mines for the HCL, and its people are loyal Forge men. CEO Albert Coldwater leads it.",
        "long": "Neptune Forge Combine (NFC) runs Triton Forge together with Cryo Frontier Holdings (CFH). The Forge is the heart of the Kuiper and home to its largest population, the refining works and official halls beneath Triton's ice, and NFC is one of the two outfits that run it. The Forge is Kuiper-run, but the HCL's parent corporations are its true masters, and NFC is among the most trusted of the outfits that refine, build and report there. CEO Albert Coldwater leads it, and Walter Pryce and Ivy Farrow hold senior positions on its Board of Governance.\n\nNFC's people work across the Neptune system. At Triton Deep Excavation, a great shaft bored down through the ice crust, they work beside the Deep Reach Mining Guild (DRMG), mining the richest nitrogen in Sol and the rock and metal beneath it, every tonne under HCL control. Out on the Deep Reach Mining Network, NFC engineers work alongside the Guild, and the HCL watches the Network through them. At Cockatoo Yards in Neptune orbit, NFC shipwrights build hulls and Helios Naval Auxiliary (HNA) crews bring their ships in for refit.\n\nNFC's people are loyal Forge men through and through. Their families live in the ice-crust city, and those whose standing is low can end up in Rimewell, the poor quarter in the lower galleries. NFC's rivals are Scattered Disk Prospecting (SDP), who dispute claims with it at the Far Claims, and that doesn't always stop at words.\n\nAn NFC Operator starts with High standing and a trade that matters: refining, building and keeping the Forge running.",
        "preliminary": false,
        "soc": "High"
      },
      "Cryo Frontier Holdings (CFH)": {
        "short": "The High co-operator of Triton Forge and the Kuiper's trusted research arm, whose staff work in cryonics and genetic adaptation at the Coldhouse beneath Triton's crust and at Cryo Frontier Labs in the scattered disk. CEO Dr. Constance Reade leads it.",
        "long": "Cryo Frontier Holdings (CFH) runs Triton Forge together with Neptune Forge Combine (NFC), and it is the Kuiper's research arm. Its researchers, technicians and security staff work in cryonics and genetic adaptation, learning to keep people alive and sane at the cold edge of the system. Some of their methods borrow from Blue Choir practice. CEO Dr. Constance Reade leads it, and Dr. Edwin Sallow and Dr. Iris Ingram sit on its Board of Governance.\n\nIts prestige posting is the Coldhouse, a laboratory complex cut beneath Triton's crust in the same tunnel web as the Forge's official halls. NFC builds and refines next door, and HDL keeps watch for the HCL. The Coldhouse is a lab inside the company town rather than out on the frontier.\n\nFarther out is Cryo Frontier Labs, CFH's field station in the scattered disk, smaller than the Coldhouse and colder still. Junior researchers and long-running experiments are posted there, where results take years and mistakes stay out of sight of Triton. The Labs answer to the Coldhouse and are loyal through and through, but a posting there means you haven't yet earned a place under Triton's ice.\n\nCFH families live in the ice-crust city above the Forge, alongside households from every Forge outfit, and those whose standing slips can end up in Rimewell, a short walk from the Coldhouse and a long way down. Scattered Disk Prospecting (SDP), the Forge's rival, has no place in CFH's halls.\n\nA CFH Operator starts with High standing and the training of a people who study survival at the edge of Sol.",
        "preliminary": false,
        "soc": "High"
      },
      "Helios Naval Auxiliary (HNA)": {
        "short": "The HCL's junior naval partner in the Kuiper, holding the half opposite Neptune from its base at Nadir Station. Trusted enough to watch half the Kuiper but not to rank with the Forge, its crews fly long, lonely patrol legs. CEO Frank Hollis leads it.",
        "long": "Helios Naval Auxiliary (HNA) has operational control of the half of the Kuiper opposite Neptune's current position, and it extends the eyes of the Helios Navy across that vast and mostly empty region. It is a junior partner to Helios Deep Logistics (HDL), the Primary Corporation, and there is no great trust or loyalty either way. CEO Frank Hollis leads it, and Tom Ketteridge and Elsie Brannagh sit on its Board of Governance.\n\nIts base is Nadir Station, in the half of the Kuiper opposite Neptune, as far from Triton and the yards as an HCL posting gets. Its crews, officers and support staff fly long patrol legs through mostly empty space. They are trusted enough to watch half the Kuiper, but not enough to rank with the Forge. Nadir's patrols are the HCL ships most likely to meet IPC patrols monitoring treaty compliance, and to stumble on the IPC's spy outposts outside the Treaty of Charon. Its crews like to say they see more of the Kuiper than anyone, and less of home.\n\nHNA crews also bring their ships in for refit at Cockatoo Yards in Neptune orbit, where Neptune Forge Combine (NFC) shipwrights build hulls. They rotate through with their own mixed loyalties, within sight of Helios Prime and of CGS Iron Drift, the CRC's power base. A few HNA personnel are posted alongside Kuiper Survey Ventures (KSV) at the hidden Quiet Ear posts.\n\nAn HNA Operator starts with Medium standing and a naval life of long patrols, lonely postings and a clear view of every rival working the Kuiper's edges.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Deep Reach Mining Guild (DRMG)": {
        "short": "The Forge's co-operator that lives close to the halls but never in them. Its meritocratic mining crews work Triton Deep Excavation and the Deep Reach Mining Network, and their Vaacci sympathies are no secret at all. CEO Mick Longhaul leads the Guild.",
        "long": "Deep Reach Mining Guild (DRMG) is a co-operator of Triton Forge in the records, though it isn't seated in the Forge's official halls. Its seat is the family ice-crust city above them, where the Forge's families live, and everyone there knows where the Guild's sympathies lie. CEO Mick Longhaul leads it, and Bridie Doyle and Clem Tuckett sit on its Board of Governance. It is rumored that Longhaul quietly sympathizes with the independence-minded.\n\nThe Guild's crews work Triton Deep Excavation beside Neptune Forge Combine (NFC), mining the richest nitrogen in Sol and the rock and metal beneath it, all of it under HCL control. Its main works beyond Triton are the Deep Reach Mining Network, a chain of deep-core mining sites strung across the Kuiper and linked by ore haulers, with NFC engineers working alongside. The Network is vital to the Forge's supply of raw material, and it sits far enough from Triton that the HCL watches it through its partners, NFC chief among them.\n\nGuild crews are meritocratic and fiercely loyal to their own, and their sympathy for the Vaacci is no secret. Scattered Disk Prospecting (SDP) claim-stakers prowl the Network's edges, and claim disputes are a fact of life. At shift's end the crews come up to the ice-crust city, and the lower-standing hands go home to Rimewell.\n\nThe Guild is industrially important and politically less trusted by the HCL, and that tension runs through everything it does.\n\nA DRMG Operator starts with Medium standing, a respected trade, and loyalties that are not simple.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Aphelion Ice & Logistics (AIL)": {
        "short": "A Medium Kuiper subsidiary whose people work far from Triton. Its crews push their claims hard at the Far Claims beside SDP, and it keeps a trade post at Veil Station under the watchful eye of HDL. CEO Kate Flanagan leads it from out on the frontier.",
        "long": "Aphelion Ice & Logistics (AIL) is a Medium subsidiary of the Kuiper whose people work far from Triton. CEO Kate Flanagan leads it, and Desmond Hurley and Paddy Wetherby sit on its Board of Governance.\n\nIts crews work the Far Claims, a scatter of forward outposts at the edge of settled Kuiper space that AIL holds together with Scattered Disk Prospecting (SDP). Nobody agrees on how many claims there are, and the count changes whenever someone stakes a new one or loses an old one. AIL crews push claims hard to stake ground before anyone else does. They share the Claims with SDP's fringe explorers, the Forge's rivals out here, and disputes with the Deep Reach Mining Network and Neptune Forge Combine (NFC) don't always stop at words.\n\nAIL also keeps a trade post at Veil Station, the trade hub in the scattered disk and main seat of the Outer Veil Trade Consortium (OVTC). Cargo from the Forge, the Mining Network and the Far Claims passes through its docks, and Helios Deep Logistics (HDL) keeps a small office there whose real job is watching commerce for the HCL. Some of that cargo never shows up in the records again.\n\nAIL sits between the loyal company towns and the independents. It is not in open rebellion, and it does not have the loyalty of the Forge core. Its work is frontier work, useful and a little rough.\n\nAn AIL Operator starts with Medium standing and the chance to make a name out where the ground is still being claimed, sent forward to hold what the company has staked.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Kuiper Survey Ventures (KSV)": {
        "short": "A Medium Kuiper subsidiary that runs the Quiet Ear posts, small, hidden stations with a few HNA crew aboard, officially survey stations that in practice listen to IPC patrols and IPC spy outposts at the Kuiper's edges. CEO Lachlan Penhallow leads it.",
        "long": "Kuiper Survey Ventures (KSV) runs the Quiet Ear posts, small, hidden listening stations scattered through the Kuiper. CEO Lachlan Penhallow leads it, and Nell Quaid and Bill Cobb sit on its Board of Governance.\n\nHow many posts there are, and where, is something KSV doesn't share. Officially they are survey stations. In practice they listen, mostly to IPC patrols working the Kuiper's edges and to the IPC spy outposts just outside the Treaty of Charon. A few Helios Naval Auxiliary (HNA) personnel are posted alongside KSV's own people, linking the posts to the naval patrols out of Nadir Station.\n\nLife at a post is cramped and quiet, with long rotations, few faces and fewer visitors. The posts rank low because they are small and hidden, not because anyone doubts their loyalty. KSV itself stands at Medium, a specialist outfit junior to Helios Deep Logistics (HDL), the eyes of the Helios Navy, and a quieter set of eyes working beside them.\n\nThe HCL and the IPC are always playing cat and mouse, one mishap away from a return to war, and the Quiet Ear exists to hear the mishap coming. Most of the Kuiper is HCL jurisdiction in the records and empty in fact, and the posts listen to all of it, from the contested inner edge to the vacant outer reaches where the IPC keeps depots nobody has confirmed.\n\nKSV has no seat at Triton Forge or in the yards. A KSV Operator starts with Medium standing, a skill worth having, and a habit of listening more than talking.",
        "preliminary": false,
        "soc": "Medium"
      },
      "Scattered Disk Prospecting (SDP)": {
        "short": "The fringe explorers and claim-stakers who work in the legal gray and stand as Triton Forge's rival. SDP holds the Far Claims alongside AIL, and its mobile fleets roam the vast, vacant outer Kuiper. CEO Sal Kelly leads it, with no place at the Forge.",
        "long": "Scattered Disk Prospecting (SDP) is the rival of Triton Forge. Its people are fringe explorers and claim-stakers who work in the legal gray, far from the company town that Neptune Forge Combine (NFC) and Cryo Frontier Holdings (CFH) run for their HCL masters. SDP has no place in the Forge's halls. CEO Sal Kelly leads it, and Danny Barrow and Ruby Coates sit on its Board of Governance.\n\nIts forward ground is the Far Claims, a scatter of outposts at the edge of settled Kuiper space that SDP holds alongside Aphelion Ice & Logistics (AIL). Nobody agrees on how many claims there are, and the count changes whenever someone stakes a new one or loses an old one. SDP disputes claims with the Deep Reach Mining Network and with NFC, and it doesn't always stop at words. SDP claim-stakers also prowl the edges of the Network itself.\n\nBeyond the Claims, SDP's mobile fleets and their temporary outposts roam the vacant outer Kuiper, a vast volume that is HCL jurisdiction in the records and empty in fact. Out there SDP crews share the emptiness with independence-minded outfits and isolated families, and they pass through Widow's Reach often.\n\nSDP is not a declared rebel, but it has chosen the wrong side of the Forge, and its loyalty to the HCL is low. Its people live on the legal and physical edge of HCL control.\n\nAn SDP Operator starts with Low standing, a prospector's instincts, and a fleet that can disappear into the outer Kuiper when it needs to.",
        "preliminary": false,
        "soc": "Low"
      },
      "Outer Veil Trade Consortium (OVTC)": {
        "short": "Merchants and gray-market middlemen seated at Veil Station, the trade hub of the scattered disk, who also work Driftless Hold, the Kuiper's illicit market. Runners like Mick \"Lofty\" Grimshaw are a common sight. CEO Polly Lintott leads the Consortium.",
        "long": "Outer Veil Trade Consortium (OVTC) is the Kuiper's outfit of merchants and gray-market middlemen. CEO Polly Lintott leads it, and Wally Mott and Harry Gully sit on its Board of Governance.\n\nIts main seat is Veil Station, a trade hub out in the scattered disk where the Kuiper's respectable and less respectable trade meet. Aphelion Ice & Logistics (AIL) keeps a trade post there, and Helios Deep Logistics (HDL) keeps a small office whose real job is watching commerce for the HCL. Cargo from the Forge, the Deep Reach Mining Network and the Far Claims passes through Veil's docks, and some of it never shows up in the records again because it has moved on to Driftless Hold. Traders, brokers, haulers and dock crews make a living there, and runners like Mick \"Lofty\" Grimshaw, who plays fast and loose with the law, are a common sight.\n\nDriftless Hold is the Kuiper's illicit market, at the far end of a trade chain that starts at Triton Forge, runs through Veil Station and ends where the HCL can't see well. The HCL barely controls the Kuiper beyond what the Treaty of Charon grants, and the Hold makes its living in that gap. OVTC works there alongside independence-minded outfits, and its traders, fences and runners deal in whatever legal channels won't carry. From the Hold, business runs toward Widow's Reach, the Far Claims and the vacant outer Kuiper.\n\nLoyalty to the HCL is weak here, and standing is Low. An OVTC Operator starts as a trader, broker or runner who knows where goods go when they leave the records.",
        "preliminary": false,
        "soc": "Low"
      },
      "Independence-minded outfits": {
        "short": "The Kuiper who have turned away from the HCL and thrown their lot in with Vaacci clans. Not one named subsidiary, these privateers and mercenaries wage proxy wars and corporate espionage from Widow's Reach, Driftless Hold and the vacant outer Kuiper.",
        "long": "The independence-minded outfits are not a single named subsidiary. They are the Kuiper who favor independence from the Helios Corporate League, and most of them have aligned themselves with different Vaacci clans. They have no headquarters and no single leader.\n\nThese outfits are often the privateers and mercenaries who wage proxy wars and corporate espionage, against rivals within the Kuiper and against competitors beyond it. Their customers include the loyal outfits they turned away from: it is said that Helios Deep Logistics (HDL) hires privateers to do its dirty work and then sends in its naval ships to clean up the remains.\n\nThey live beyond the company towns. At Widow's Reach, out at 42 to 45 AU, Vaacci and Kuiper live side by side under the Vaacci triumvirate of Voss, Hale and Marsh, and the Kuiper who settle there are the ones who have already thrown in with the clans. At Driftless Hold, the Kuiper's illicit market, they work alongside Outer Veil Trade Consortium (OVTC) traders in the gap where HCL control thins out. In the vacant outer Kuiper, HCL jurisdiction in the records and empty in fact, they can stay out of the HCL's way.\n\nSome gallery hands from Rimewell drift toward them, and Deep Reach Mining Guild (DRMG) crews make no secret of their Vaacci sympathies. Many Kuiper feel closer to the Vaacci than to their masters, and the Blue Choir is making inroads among them.\n\nAn Operator from these outfits starts with Low standing, a Vaacci connection, and a life lived far from the Forge and close to every rival.",
        "preliminary": false,
        "soc": "Low"
      }
    },
    "Helios Core": {
      "Helios Compliance Directorate (HCD)": {
        "short": "The regulators and auditors of the Helios Corporate League, seated at the Judgment Spire in Mercury orbit's Palatial Habitat. One of the League's three pillars, the HCD enforces corporate compliance, and its audits can liquidate an offending company.",
        "long": "The Helios Compliance Directorate (HCD) is the League's body of regulators and auditors, and it is often called the most quietly powerful institution in the Helios Corporate League. Its seat is the Judgment Spire in the Palatial Habitat, part of the Calyx Array in Mercury orbit, close to the Chairman's office and the meeting place of the Executive Board.\n\nThe League's power rests on three pillars: control of the Gen 3 fusion bricks and outer-system resources, the regulatory authority of the Compliance Directorate, and the military and intelligence reach of Helios Naval Command. The HCD is the second of those pillars. The League's legal system is centered on corporate compliance, and auditors enforce it. Companies that fall out of compliance face audits that can liquidate them and fold what remains into the major corporate interests of the League.\n\nThe Directorate is meant to be independent. In a League whose official ethos is meritocracy and whose practice runs on patronage, that independence is something every executive watches closely. The League's ambition is nothing short of total corporate control of humanity, with the old Corporate Alliance of Sol restored under the administration of the Compliance Directorate, which tells you how much weight the HCD is expected to carry.\n\nWithin the Helios Core, the HCD's compliance arms carry high standing, and a posting there means access to records that others would pay dearly to see. Navigating its procedures takes a talent for bureaucracy and the occasional bartering of favors.\n\nAn HCD Operator is an auditor, investigator or administrator who knows the rules better than the people who break them.",
        "preliminary": true,
        "soc": ""
      },
      "Helios Fusion Dynamics (HFD)": {
        "short": "The Helios Corporate League's great fusion giant, holding the leading market share in Gen 3 fusion bricks and other vital refined goods. HFD rose while the Carltons were in disarray, and from Prometheus Spire it now rivals the restored Zhao-Camillis.",
        "long": "Helios Fusion Dynamics (HFD) is the corporation behind the fusion brick, the leverage on which much of the Helios Corporate League's power rests. HFD holds the leading market share for fusion bricks and other strategically vital refined goods, and the Gen 3 fusion brick is one of the technologies that keeps the rest of the system dependent on the League.\n\nIts headquarters is Prometheus Spire in Saturn orbit. From there HFD manages a fuel economy built on the outer system's helium-3, deuterium and metallic hydrogen, harvested by Helium Skimmers and refined under League control.\n\nHFD's history is tied to the Carlton line. When the Carltons were in disarray from 2250 to 2283, HFD rose to the top of the League and claimed to be its most powerful corporation. With the rise of Carlton IV, Zhao-Camillis has been restored as the dominant corporate power, and the two are now rivals, each maneuvering to be considered the most powerful and most important corporation in the League. Their markets are different, though. HFD leads in fusion bricks and refined goods, while Zhao-Camillis leads in warp drives, reactors and thrusters, and there is a real synergy between the rivals even as they compete.\n\nWithin the Helios Core, the CEOs and senior officers of HFD hold high status, and fusion-brick prestige carries weight in any room in the League. Its CEO sits on the Executive Board that elects the Chairman.\n\nAn HFD Operator comes from the corporation that keeps the system's lights on and knows it, ambitious, proud and watchful of the rival across the table.",
        "preliminary": true,
        "soc": ""
      },
      "Zhao-Camillis": {
        "short": "The most prominent member corporation of the Helios Corporate League, officially credited with inventing the warp drive. Restored as the dominant corporate power under Carlton IV, it leads in advanced Charon-compliant warp drives and fusion reactors.",
        "long": "Zhao-Camillis is the most prominent corporation of the Helios Corporate League and the company officially credited with inventing the warp drive and the advanced fusion reactors that power it. Its legend is bound up with the Carlton line, whose prestige as the inventor and technological leader of warp and fusion technology helped the Carltons take and hold the Chair.\n\nZhao-Camillis has maintained a dominant market share for the most advanced Charon-compliant warp drives, fusion reactors and plasma thrusters. Every ship that moves between the stars under the Treaty of Charon owes something to its engineering, and the League guards that lead as one of its most valuable assets.\n\nIts fortunes have not always been secure. While the Carltons were in disarray from 2250 to 2283, Helios Fusion Dynamics (HFD) rose to the top and claimed to be the most powerful corporation in the League. With the rise of Carlton IV, Zhao-Camillis has been restored as the dominant corporate power. The two remain rivals, each maneuvering to be considered the most important, yet their markets complement each other and there is a synergy between them.\n\nWithin the Helios Core, Zhao-Camillis executives hold high status, and its restoration is closely tied to the Chairman's own standing. Its CEO sits on the Executive Board that elects the Chairman, and its engineers and designers are among the best paid in the League.\n\nA Zhao-Camillis Operator carries the prestige of the League's leading name in drives and reactors, and the expectation of keeping that lead.",
        "preliminary": true,
        "soc": ""
      },
      "Outer System Resource Conglomerate (OSRC)": {
        "short": "The Helios Corporate League corporation that extracts the outer system's helium-3, deuterium and metallic hydrogen and oversees the Helium Skimmer creches. From the Titan Extraction Citadel in the Saturn system it keeps quotas, dives and fuel moving.",
        "long": "The Outer System Resource Conglomerate (OSRC) is the Helios Corporate League corporation responsible for extracting the outer system's helium-3, deuterium and metallic hydrogen, the fuel on which the League's power is built. It also oversees the Helium Skimmer creches, the engineered divers who harvest that fuel from the atmospheres of the gas giants.\n\nIts headquarters is the Titan Extraction Citadel at Saturn. From there OSRC manages a vast industrial operation spread across Jupiter, Saturn, Uranus and Neptune. Every Skimmer facility has an HCL oversight habitat sharing its orbit, a corporate citadel paired with the heavy industry to make sure quotas are met and every part of the operation is subject to regulatory oversight. OSRC is one of the corporations that runs that oversight, and at Uranus it shares the Uranus Oversight Facility with the Compliance Directorate.\n\nThe relationship with the Skimmers is complicated. They were bred subservient to the Helios Core yet fearless and thrill-seeking, and some creches are loyal while others serve mainly to keep diving. Rebellion is a frequent concern, and some creches keep secret ties to the IPC and the Vaacci. OSRC officers live with that tension every day, and they know the Skimmers depend on survival nanites the League can withhold.\n\nWithin the Helios Core, OSRC postings carry solid standing, though many are far from Mercury and closer to the gas giants than most executives would prefer.\n\nAn OSRC Operator is a manager, overseer or engineer who knows the fuel trade and the people who risk their lives for it.",
        "preliminary": true,
        "soc": ""
      },
      "Apex Materials Syndicate": {
        "short": "The Helios Corporate League's specialist in exotic materials and composites, an HCL subsidiary based at Crucible Station, an orbital facility around Saturn. Its products go into the ship hulls, reactors and habitats on which the whole League depends.",
        "long": "The Apex Materials Syndicate (AMS) is the Helios Corporate League's specialist in exotic materials and composites. It is an HCL subsidiary, and its headquarters is Crucible Station, an orbital facility around Saturn.\n\nThe League holds proprietary control of the most advanced technology in the system, and much of that technology depends on materials that only a few producers can make. Ship hulls, reactor housings, habitat structures and the precision components of warp drives all need exotic materials and composites, and the Syndicate is one of the League's sources for them. Its work sits behind the products of better-known corporations such as Helios Fusion Dynamics and Zhao-Camillis.\n\nCrucible Station places the Syndicate in the Saturn system alongside Prometheus Spire, the headquarters of Helios Fusion Dynamics, and the Titan Extraction Citadel of the Outer System Resource Conglomerate. Saturn is one of the League's great corporate centers, far from Mercury but close to the resources and industry that matter.\n\nWithin the Helios Core, standing follows creche and corporation, and a posting at a subsidiary like the Syndicate is respectable without carrying the prestige of the Board corporations. Its people are materials scientists, engineers, managers and compliance officers, and their careers depend on output, quality and the approval of the auditors.\n\nThe League's official ethos is meritocracy, and the Syndicate is one of the places where competence can still be noticed, provided the right patron is watching.\n\nAn Apex Materials Operator brings technical knowledge, an eye for quality, and an understanding of how much the League's machines depend on what goes into them.",
        "preliminary": true,
        "soc": ""
      },
      "Helios Logistics Imperium": {
        "short": "The Helios Corporate League's shipping and supply-chain corporation, run from the Nexus Hub in high Jupiter orbit. It moves the League's fuel, materials and goods across the whole outer system and keeps the corporate economy supplied and on schedule.",
        "long": "The Helios Logistics Imperium (HLI) is the Helios Corporate League's shipping and supply-chain corporation. Its headquarters is Nexus Hub, in high Jupiter orbit, one of the League's corporate seats in the Jovian system alongside the Aegis Citadel of Helios Naval Command and the Callisto Keep of Core Security Solutions.\n\nThe League's power rests on fuel and resources gathered across the outer system, from the gas-giant skimming operations to the ice claims of the Kuiper, and all of it has to be moved. The Imperium is the corporation that moves it. Its fleets and supply chains link Mercury's Calyx Array to the corporate seats at Jupiter and Saturn, and those seats to the oversight habitats, refineries and frontier posts beyond.\n\nThe work is unglamorous and essential. A delay in an Imperium schedule can ripple through refineries, creches and shipyards, and its managers are expected to prevent that. Like every League corporation, it is subject to compliance audits, and an Imperium executive who loses track of a cargo answers to the auditors.\n\nWithin the Helios Core, the Imperium's officers and executives hold respectable standing. Its CEO sits among the major-corporation CEOs who elect the Chairman, and its network of routes, contracts and contacts gives its people influence well beyond their rank.\n\nThe League's official ethos is meritocracy, though in practice it runs on patronage and the bartering of favors. The Imperium, which touches nearly every other corporation's business, is well placed for both.\n\nAn Imperium Operator knows routes, cargoes and schedules, and knows who is owed a favor at every port.",
        "preliminary": true,
        "soc": ""
      },
      "Core Security Solutions (CSS)": {
        "short": "The intelligence arm of the Helios Core, focused on corporate espionage and working sources. From Callisto Keep in the Jovian system, CSS watches its rivals inside and outside the League, while the HCL navy keeps its own arm to track fleet movements.",
        "long": "Core Security Solutions (CSS) is the intelligence arm of the Helios Core. Its focus is corporate espionage and working sources: recruiting, running and protecting the people who tell the League what its rivals are doing. The Helios Corporate League's navy has its own intelligence arm, focused on fleet movements, so CSS concentrates on people, corporations and secrets.\n\nIts seat is Callisto Keep, on Callisto in the Jovian system, near the League's other Jovian corporate seats. From there its officers and analysts watch rival corporations within the League, the Inner Planets Concord, the Vaacci clans and anyone else whose plans might threaten League interests. Some nonaligned Vaacci clans are on the payroll of League or Concord intelligence, willingly or unwittingly, though few have any real allegiance to them.\n\nWithin the Helios Core, the compliance and intelligence arms carry high standing. CSS officers are trusted with information that could end careers, and the League's culture of patronage and favors makes that information valuable. CSS can also be called in when the League needs something investigated quietly, and its officers know that an investigation inside the League can be as dangerous as one outside it.\n\nLike all Helios, CSS officers are raised in creches and trained from youth to maximize the League's advantage, and empathy is treated as a defect. In intelligence work, that training is put to its sharpest use.\n\nA CSS Operator is an intelligence officer, analyst or handler who reads people for a living and rarely lets anyone read them in return.",
        "preliminary": true,
        "soc": ""
      },
      "Prometheus Applied Sciences": {
        "short": "The Helios Corporate League's aggressive research and development corporation, working from the Icarus Laboratory Complex far out in the outer system. Its task is to push the League's technological lead ever further, and to stay ahead of the Concord.",
        "long": "Prometheus Applied Sciences (PAS) is the Helios Corporate League's aggressive research and development corporation. Its headquarters is the Icarus Laboratory Complex in the outer system, well away from the crowded corporate seats of Mercury, Jupiter and Saturn.\n\nThe League holds proprietary control of the most advanced technology in the system, and it means to keep it that way. That lead is the foundation of the League's strategy, which seeks permanent asymmetry over its rivals rather than open war. Prometheus exists to extend it. Where other corporations refine and sell what already works, Prometheus is expected to find what comes next, and to find it before the Inner Planets Concord does.\n\nIts name suits its ambitions. Prometheus researchers work under heavy pressure to produce results, and the corporation's culture rewards boldness. Like every League corporation, it answers to the auditors of the Compliance Directorate, and the line between an aggressive project and a non-compliant one can be thin.\n\nWithin the Helios Core, standing follows creche and corporation. A Prometheus posting is respectable and can be a path to prestige, but the outer-system laboratories are far from Mercury and the patrons who decide careers there. Researchers who succeed are noticed. Those who fail may simply be reassigned.\n\nThe Helios are raised in creches to maximize the League's market share and profit, and at Prometheus that training is aimed at discovery.\n\nA Prometheus Operator is a scientist, engineer or technician who has worked at the leading edge of League research and knows how much the League expects from it.",
        "preliminary": true,
        "soc": ""
      },
      "Helios Naval Command": {
        "short": "The Helios Corporate League body which controls the League's navy and its intelligence services, seated at Aegis Citadel in a high Jupiter orbit. Its military and intelligence reach is the third of the three pillars on which the League's power rests.",
        "long": "Helios Naval Command (HNC) is the Helios Corporate League body that controls the League's navy and intelligence services. Its seat is Aegis Citadel, in high Jupiter orbit, one of the League's great corporate seats in the Jovian system.\n\nThe League's power rests on three pillars: control of the Gen 3 fusion bricks and outer-system resources, the regulatory authority of the Compliance Directorate, and the military and intelligence reach of Helios Naval Command. HNC is the third. Where the Compliance Directorate enforces the League's rules and the fusion corporations hold its economic leverage, Naval Command holds its force.\n\nThe League's warships carry the HCN prefix. They are not as numerous as the ships of the Inner Planets Concord, but they carry the most advanced technologies and robotics in the system, built by Helios Fleetworks in the Mercury orbital band. HCL fleets guard the League's holdings across the outer system, from the gas giants to Triton and the Kuiper, and they patrol a frontier where the League and the Concord are always playing cat and mouse, one mishap away from a return to war.\n\nNaval Command is also the League's force of last resort with the Helium Skimmers, enforcing compliance on resistant creches. The Callisto Rifles, the most martial of the Skimmers, serve as Marines in the HCL navy.\n\nWithin the Helios Core, naval officers hold high standing, and Naval Command is the path to command of the League's most powerful ships.\n\nAn HNC Operator is a naval officer, intelligence specialist or staff officer trained to project the League's power and to keep its secrets.",
        "preliminary": true,
        "soc": ""
      },
      "Helios Fleetworks": {
        "short": "The maker of the Helios Corporate League's warships, based at the Calyx Arsenal in the Mercury orbital band. Its warships are not as numerous as those of the Concord, but they carry the most advanced technologies and robotics in the whole Sol system.",
        "long": "Helios Fleetworks builds the Helios Corporate League's warships. It is based at the Calyx Arsenal in the Calyx Array, the series of stations that share Mercury's orbit and collect the solar wind directly, close to the Palatial Habitat and the center of League power.\n\nFleetworks does not compete with the Inner Planets Concord on numbers. Its warships are not as numerous as those produced by the Concord, but they carry the most advanced technologies and robotics in the system. That is the League's way in everything: control the leading edge, and let rivals make up the difference in bulk if they can. Fleetworks' sigil is a spaceship against the sun, and its hulls carry the HCN prefix of the League's navy.\n\nThe work brings Fleetworks into close partnership with the rest of the League. Its ships depend on the drives and reactors of Zhao-Camillis, the fuel of Helios Fusion Dynamics and the materials of suppliers across the outer system. Its finished warships go to the navy controlled by Helios Naval Command.\n\nWithin the Helios Core, Fleetworks is a prestigious posting in the Mercury band, close to the patrons who decide careers. Its engineers, designers and yard officers are expected to deliver ships that stay ahead of anything the Concord can build, and they answer to auditors who measure every delay.\n\nThe Helios are raised in creches to maximize the League's advantage, and at Fleetworks that advantage is measured in hulls.\n\nA Fleetworks Operator is an engineer, designer or yard officer who knows the League's warships from the inside out.",
        "preliminary": true,
        "soc": ""
      },
      "Carlton line": {
        "short": "The ruling dynasty that holds the Chair of the Helios Corporate League. Linked by legend to the officially credited inventor of the warp drive, the Carltons have held the seat for generations now, and Carlton IV has served as the Chairman since 2283.",
        "long": "The Carlton line holds the Chair of the Helios Corporate League. The Chairman is the presiding CEO of the Executive Board, elected by the CEOs of the major corporations, and in principle any of them could hold the seat. In practice the Carltons have held it for generations. Carlton IV has served as Chairman since 2283.\n\nThe line's claim rests on prestige. The Carltons are tied to Zhao-Camillis, the corporation officially credited with inventing the warp drive and the advanced fusion reactors that power it, and the vast wealth and standing of being the inventor and technological leader in warp and fusion technology have kept the seat in Carlton hands. The League's original structure was meant to be a pure meritocracy. The Carlton line is the clearest sign of how far practice has drifted from that ideal.\n\nThe line's history has not been smooth. The Severance in 2250 coincided with the death of Carlton II. Carlton III took the Chair during the Consolidation Wars and was assassinated in 2262, and the Carltons were in disarray until Carlton IV took the Chair in 2283. With his rise, Zhao-Camillis was restored as the League's dominant corporate power.\n\nThe Carlton line stands at the top of the Helios Core's status ranking, exempt from the usual rules of creche standing. Those who serve it, from household officers to trusted staff, share some of that prestige and all of its risks.\n\nA Carlton-line Operator is close to the Chair itself, with the access, enemies and expectations that come with it.",
        "preliminary": true,
        "soc": ""
      },
      "Ravensworth": {
        "short": "The oldest and most prestigious creche of the Helios Core, in its 47th Cohort, and the executive creche at the Palatial Habitat that trains the League's future executives. Ravensworth has filled power gaps as regents and top advisors to the Chairman.",
        "long": "Ravensworth is the oldest creche of the Helios Core, and the 47th Cohort of Ravensworth was born in 2339. Among the Helios, where a creche name and a Cohort number are part of every name, that count is a statement of prestige that no newer line can match. High Cohort numbers carry the weight of a long, proven line.\n\nRavensworth is also the executive creche. At the Palatial Habitat in Mercury orbit, the governing seat of the League, which houses the Chairman's office and the meeting place of the Executive Board, the elite creche being trained to become the next generations of executives is Ravensworth. Its members grow up close to the center of League power, educated for command from their earliest years.\n\nThe creche has a history of stepping in when the League needed it. Ravensworth has filled power gaps as regents and top advisors to the Chair, and its members are expected to be ready to do so again.\n\nLike all Helios, Ravensworth's members are siblings, born from two ideal donors, a Sire and a Dam, and grown in artificial wombs. Being chosen as a donor is a great honor, and for Ravensworth it is an honor carefully guarded. There is no marriage and no family in the ordinary sense, only the creche and the Cohort.\n\nIn the Helios Core's status ranking, only the Carlton line stands higher. A posting anywhere in the League is easier with the Ravensworth name.\n\nA Ravensworth Operator carries the most prestigious creche name in the League, and every rival knows it.",
        "preliminary": true,
        "soc": ""
      },
      "Carlton Circle": {
        "short": "The Chairman's inner circle at the Palatial Habitat in Mercury orbit, where the Helios Corporate League is governed. Its trusted members advise Chairman Carlton IV, carry his confidence and stand near the very top of the Helios Core's status ranking.",
        "long": "The Carlton Circle is the Chairman's inner circle. Its members advise Carlton IV, the Chairman of the Helios Corporate League, and carry his confidence. In a League where the Chairman is the presiding CEO of the Executive Board, the people closest to him have influence that reaches into every corporation.\n\nThe Circle works at the Palatial Habitat in Mercury orbit, the governing seat of the League. The Habitat houses the Chairman's office, the meeting place of the Executive Board and high-level compliance operations, and it is home to the elite creche being trained as the next generations of executives. It is a palatial center with two spires and a ring rotating around its equator, part of the Calyx Array that shares Mercury's orbit.\n\nMembership in the Circle stands near the top of the Helios Core's status ranking, alongside the Carlton line and the Ravensworth executive creche. It is not a corporation, and its members draw their standing from proximity to the Chair rather than from a market share. That makes the Circle powerful and precarious at the same time.\n\nThe League's official ethos is meritocracy, but in practice it runs on patronage and a bureaucracy that perpetuates itself. The Carlton Circle is where patronage is most concentrated. Its members broker favors, shape appointments and decide whose proposals reach the Chairman.\n\nA Carlton Circle Operator comes from the very center of League politics, knows how decisions are really made, and has rivals who would welcome a fall.",
        "preliminary": true,
        "soc": ""
      }
    },
    "Helium Skimmer": {
      "Zeus Diver Creche": {
        "short": "The largest and most prestigious of the eight Skimmer creches, famed for its record dives deep into Jupiter. Loyal to the HCL for the status it brings, Zeus Diver works from Zeus Spire Citadel above the Great Red Spot, beneath a watching HCL habitat.",
        "long": "The Zeus Diver Creche is the largest and most prestigious of the eight Skimmer creches. Its divers are known for record dives into Jupiter, and a Zeus Diver who sets a new mark is celebrated across the creches. Of the three creches at Jupiter, it is the one the League most relies on.\n\nIts home is Zeus Spire Citadel, above the Great Red Spot. The Citadel is a Skimmer facility, and the League keeps a different habitat in the same orbit for corporate oversight, so the Zeus Divers work every day under the eyes of their masters. Zeus Diver Operators start only here, the only High Skimmer site.\n\nZeus Diver is loyal to the League for the status that loyalty brings. In the Helios Core's view it stands at the top of the Skimmer creches, alongside the martial Callisto Rifles, and its divers receive the recognition, equipment and postings that come with that standing. For some Zeus Divers that loyalty is almost religious. For others it is the price of the best dives in the system.\n\nThe creche is not immune to the tensions that run through all Skimmer life. Some creches keep secret ties to the Inner Planets Concord and the Vaacci, and even a loyal creche has divers who dream of more.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nA Zeus Diver Operator carries the prestige of the greatest creche and a name the League knows."
      },
      "Callisto Rifles Creche": {
        "short": "The most martial of the Helium Skimmers, who serve as Marines in the HCL's navy. Fiercely loyal, the Callisto Rifles train for boarding, zero-g combat and refinery security from Callisto Lines, on Callisto, a Jovian moon the Treaty of Charon permits.",
        "long": "The Callisto Rifles Creche is the most martial of the Helium Skimmers. Its members serve as Marines in the HCL navy, and they are fiercely loyal. Where other creches dive for fuel, the Callisto Rifles train for boarding actions, zero-g combat and refinery security, and they are the Skimmers the League trusts with weapons.\n\nTheir home is Callisto Lines, on Callisto, a major Jovian moon permitted under the Treaty of Charon. Jupiter is home to three of the eight creches: the Callisto Rifles, the prestigious Zeus Divers and the independent-minded Io Stormriders. Callisto Rifles Operators start at Callisto Lines. The creche is a High allegiance, and its home is a Medium site, which is allowed.\n\nIn the Helios Core's view, the Callisto Rifles stand with Zeus Diver at the top of the Skimmer creches. Their martial honor is their prestige, and the League rewards it with good equipment and serious postings. The HCL navy relies on them in fights that call for close quarters and nerve.\n\nTheir loyalty does not erase the tensions every Skimmer lives with. They were bred subservient to the Helios Core yet fearless and thrill-seeking, and in the Rifles that thrill is found in combat.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nA Callisto Rifles Operator is a trained Marine with a Skimmer's nerve and a reputation for loyalty that opens doors throughout the League."
      },
      "Titan Deep Harvesters Creche": {
        "short": "Pragmatic industrial specialists of Saturn, loyal to the HCL for the better equipment that loyalty brings. From Titan Deepwell Station the Titan Deep Harvesters work the Saturn system, and they are solidly respectable for the industrial work they do.",
        "long": "The Titan Deep Harvesters Creche is one of the two creches of Saturn, and its members are pragmatic industrial specialists. They are loyal to the League for the equipment that loyalty brings: better ships, better gear and the deep-diving machines a Skimmer needs to work the atmosphere safely, or at least more safely.\n\nTheir home is Titan Deepwell Station in the Saturn system. Saturn is one of the League's great corporate centers, home to the Titan Extraction Citadel of the Outer System Resource Conglomerate and to Prometheus Spire, the headquarters of Helios Fusion Dynamics. The Harvesters work close to the corporations that depend on their output. Titan Deep Harvesters Operators start at Titan Deepwell Station only.\n\nIn the Helios Core's view, the Titan Deep Harvesters are solidly respectable for their industrial work. They are not the prestige creche that Zeus Diver is, nor the martial elite of the Callisto Rifles, but they are reliable, and the League values reliability. Their neighbors at Saturn, the Ringbreaker Creche, are wilder and less trusted.\n\nThe Harvesters' loyalty is a bargain rather than devotion. They serve because the League gives them what they need to do the work well, and that kind of loyalty lasts as long as the equipment keeps coming.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nA Titan Deep Harvesters Operator brings industrial skill, practical judgment and the steady reputation of a creche that gets the work done."
      },
      "Azure Deep Creche": {
        "short": "Stoic noble-gas specialists of Uranus who stand neutral in the politics of the creches and keep quiet scientific contacts with the IPC. From Azure Deep Station the creche works the Uranian atmosphere, in between the loyal and the independent creches.",
        "long": "The Azure Deep Creche is one of the two creches of Uranus, and its members are stoic noble-gas specialists. Where other creches chase records or rebellion, Azure Deep is known for steadiness. It stands neutral in the politics of the creches, and it keeps scientific contacts with the Inner Planets Concord.\n\nIts home is Azure Deep Station in the Uranian system. Uranus is a tense frontier. An HCL oversight habitat shares the orbit of every Skimmer facility, and HCL stations at Azure Deep and Icebreaker Bastion also keep watch on the traffic leaving Mommur Hold, the Vaacci fortress on Oberon, which lies outside the Uranus well line and serves as the gateway port for the Uranian system. Azure Deep divers work within sight of a Vaacci seat. Azure Deep Operators start at Azure Deep Station only.\n\nIn the Helios Core's view, Azure Deep sits in the middle of the Skimmer creches, between the loyal creches of Jupiter and Saturn and the more independent creches that the overseers trust less. Its Concord science ties make it valuable and a little suspect.\n\nIts partner at Uranus, the Icebreaker Creche, has a higher independence rate, and the two creches make a study in contrasts. Azure Deep's divers tend to keep their opinions to themselves.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nAn Azure Deep Operator brings a specialist's knowledge of noble gases, a calm temperament, and contacts that reach into Concord science."
      },
      "Helium Jumpers": {
        "short": "The independence movement among the Helium Skimmers, not a ninth creche. A Medium allegiance with a Low hold at Breakaway Roost on Proteus, the Jumpers still carry the hope of the uprising crushed in 2270.",
        "long": "The Helium Jumpers are the independence movement among the Helium Skimmers. They are not a ninth creche. The movement runs across the creches, and a Jumper may come from Zeus Diver as easily as from Triton Abyss.\n\nAfter the Severance, rebellious Skimmers attempted a hostile takeover to break their subservience to the Helios. From 2257 the creches went independent and maneuvered to take full control of the newly forming League, seizing the empty Supreme Director seat. In 2270 the uprising was crushed, but within some creches the desire to break the chains remains strong, and the Jumpers carry it.\n\nThe creches' politics fall into three camps: loyalist creches, thrill-seeking independents, and secret rebel factions tied to the Inner Planets Concord and the Vaacci. The Jumpers draw on the last two. Their frustrations are the ones every Skimmer knows: disposability, the withholding of nanites and the memory of crushed rebellions. Some Venusian factions, including the Descent League and the Free Horizon Compact, claim kinship with independent creches.\n\nThe Jumpers are a Medium allegiance. Their own hold is Breakaway Roost, a Low site on Proteus, a moon of Neptune near Triton Abyss. Jumper Operators may start there, or at any other Low or Medium Skimmer site, but never at Zeus Spire Citadel.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nA Jumper Operator carries the movement's hope, the League's suspicion, and the knowledge that being found out could cost far more than a posting."
      },
      "Io Stormriders Creche": {
        "short": "The storm-divers of Jupiter with an independent streak, suspected of rebel sympathies and contacts with the Vaacci and the Blue Choir. The Io Stormriders work from Stormrider Roost, prized by fellow Skimmers and watched very closely by HCL overseers.",
        "long": "The Io Stormriders Creche is one of the three creches of Jupiter, and its members are storm-divers. They ride the planet's storms where other divers would turn back, and they have an independent streak to match. The League suspects them of rebel sympathies, and of contacts with the Vaacci and the Blue Choir.\n\nTheir home is Stormrider Roost, near Io. Jupiter's other creches are the prestigious Zeus Divers and the martial Callisto Rifles, both firmly loyal, and the Stormriders stand out against them. An HCL oversight habitat shares the orbit of every Skimmer facility, and the Roost's overseers watch the Stormriders closely. Io Stormriders Operators start at Stormrider Roost only.\n\nIn the Helios Core's view, the Stormriders have lower official standing and a higher rate of independence. Among Skimmers, though, their dive prestige can be high. Riding a Jovian storm takes skill and nerve, and Skimmers respect both whatever the League thinks. To the Helium Jumpers, and to the Vaacci contacts that reach into the creche, the Stormriders are more reputable than their official standing suggests.\n\nThe creche lives the central tension of Skimmer life more openly than most. Skimmers were bred subservient to the Helios Core yet fearless and thrill-seeking, and the Stormriders lean hard toward the second.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nAn Io Stormriders Operator is a skilled storm-diver with a reputation, an independent mind and an overseer's file that is thicker than most."
      },
      "Ringbreaker Creche": {
        "short": "The wilder of the two Saturn creches, known for risky maneuvers through the rings and for ties to independents and the Vaacci. From Ringbreaker Spire, the creche dives Saturn, admired by free divers and Jumpers and much less trusted by HCL overseers.",
        "long": "The Ringbreaker Creche is one of the two creches of Saturn, and it is the wilder of the pair. Its divers are known for risky maneuvers through the rings, and for ties to independents and the Vaacci. Where the Titan Deep Harvesters earn their standing through steady industrial work, Ringbreaker earns its reputation through daring.\n\nIts home is Ringbreaker Spire in the Saturn system. Saturn is one of the League's great corporate centers, home to the Titan Extraction Citadel of the Outer System Resource Conglomerate and to Prometheus Spire, the headquarters of Helios Fusion Dynamics. Ringbreaker Operators start at Ringbreaker Spire only.\n\nIn the Helios Core's view, Ringbreaker has lower official standing and a higher rate of independence. Its divers are less reputable to Helios overseers and more reputable to the Helium Jumpers, to Vaacci contacts and to free-dive culture, and dive prestige among Skimmers can still be high. A Ringbreaker who has threaded the rings and lived is a figure of respect in any creche.\n\nThe creche embodies the conflict bred into every Skimmer. They were made subservient to the Helios Core and also fearless seekers of adrenaline, and in Ringbreaker the second drive often wins. The League watches it for signs of rebellion.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nA Ringbreaker Operator is a daring pilot and diver with independent friends and a reputation the overseers have noted."
      },
      "Icebreaker Creche": {
        "short": "Wind-shear and ice-navigation specialists of Uranus with a higher independence rate than most other creches. From Icebreaker Bastion the creche dives the Uranian atmosphere, within sight of the Vaacci gateway port on Oberon and under close HCL watch.",
        "long": "The Icebreaker Creche is one of the two creches of Uranus. Its divers specialize in wind shear and ice navigation, working an atmosphere that punishes mistakes, and the creche has a higher independence rate than most.\n\nIts home is Icebreaker Bastion in the Uranian system. Uranus is a tense frontier. An HCL oversight habitat shares the orbit of every Skimmer facility, and HCL stations at Icebreaker Bastion and Azure Deep keep watch on the traffic leaving Mommur Hold, the Vaacci fortress on Oberon. Oberon lies outside the Uranus well line, and Mommur Hold is the gateway port for the Uranian system, so Icebreaker divers work within sight of a Vaacci seat and its haulers. Icebreaker Operators start at Icebreaker Bastion only.\n\nIn the Helios Core's view, Icebreaker has lower official standing and a higher rate of independence. Its divers are less reputable to Helios overseers and more reputable to the Helium Jumpers, to Vaacci contacts and to free-dive culture, and dive prestige among Skimmers can still be high. Its partner at Uranus, the neutral Azure Deep Creche, is quieter.\n\nIcebreaker lives the tension every Skimmer was bred with: subservience to the Helios Core on one side and a fearless hunger for the dive on the other.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nAn Icebreaker Operator is a skilled navigator of ice and wind, with an independent reputation and a view of the frontier few Skimmers share."
      },
      "Triton Abyss Creche": {
        "short": "The sole Skimmer creche of Neptune and home to the deepest divers of all. Triton Abyss works out of Triton Abyss Citadel in Triton orbit with unusual autonomy, and it is rumored to keep contacts with independence-minded Kuiper outfits and the Vaacci.",
        "long": "The Triton Abyss Creche is the sole creche of Neptune, and its members are the deepest divers of all the Skimmers. They work Neptune's atmosphere with an unusual degree of autonomy, far from the corporate centers of Jupiter and Saturn, and they are rumored to keep contacts with independent Kuiper outfits and the Vaacci.\n\nTheir home is Triton Abyss Citadel, in Triton orbit. Triton Forge, the Kuiper's great company town, lies beneath Triton's ice, and Helios and Vaacci stations share the neighborhood, but there is no Skimmer creche at the Forge itself. Triton Abyss Operators start at Triton Abyss Citadel only.\n\nIn the Helios Core's view, Triton Abyss has lower official standing and a higher rate of independence. Its divers are less reputable to Helios overseers and more reputable to the Helium Jumpers, to Vaacci contacts and to free-dive culture, and its dive prestige is unmatched. No other creche goes as deep.\n\nDistance gives the creche its autonomy. The League depends on Neptune's fuel and needs the divers who can reach it, and that need buys Triton Abyss room that other creches do not have. Publicly, Carlton III was assassinated in 2262 by Asha Triton Abyss VII, call sign Fathom, of this creche.\n\nLike all Skimmers, its members are creche siblings bound by music, tattoos of famous dives and creche ritual, and every one of them depends on survival nanites the League can withhold.\n\nA Triton Abyss Operator is a deep diver of rare skill, with contacts beyond the League and a home where every power in the outer system is watching."
      }
    },
    "Forge-Born": {
      "Crimson Directorate": {
        "short": "The local government of Mars, a militarized body overseeing production quotas, legion conscription and planetary defense. From Olympus Prime, the Directorate rules with the Crimson Guard as its enforcers, and its political purges are long remembered.",
        "long": "The Crimson Directorate is the local government of Mars. It is a militarized body that oversees production quotas, legion conscription and planetary defense, and the Crimson Guard are its enforcers. Where the Crimson Synod looks outward to the war strategy of the whole Inner Planets Concord, the Directorate looks at Mars itself: its forges, its quotas and its people.\n\nIts roots lie in the Severance of 2250. Fusion reactors across the planet detonated at once, glassing entire forge districts and irradiating vast stretches of the surface, and hundreds of millions were lost. The Crimson Guard seized the opportunity to consolidate absolute power, suppressed rival corporate elements and reorganized industry under martial command. Mars became a heavily armed, self-sufficient fortress state, and the Directorate governs that state today from Olympus Prime, the capital at the foot of Olympus Mons.\n\nA Directorate posting carries high standing. It also carries weight that ordinary Martians feel every day. Families meet production quotas or answer for missing them, and a family that opposes Directorate policy can be caught in a political purge and gain enemies that last. Association with the wrong faction earns a reprimand and a closer watch.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Directorate Operator speaks with the authority of the Martian state and carries its quotas, its conscription lists and its long memory of who opposed it."
      },
      "Crimson Guard": {
        "short": "The ultimate Marines, formed from the elite of the IPC Marines and feared and respected for discipline and sheer lethality. The Crimson Guard enforce the will of the Crimson Directorate and take the most strategically critical and dangerous missions.",
        "long": "The Crimson Guard are the ultimate Marines. They are formed from the elite of the IPC Marines, the most numerous armed force in the Sol system, and the Forge-Born draw them from their own ranks. They are feared and respected for discipline and lethality, they are trained in the most advanced personal battle gear, and they are deployed on the most strategically critical and dangerous missions.\n\nOn Mars the Guard are the enforcers of the Crimson Directorate. After the Crimson Revolt of 2202 they set the industry of Mars to building warships and producing weapons and battle armor. When the Severance struck in 2250, the Guard seized the opportunity to consolidate absolute power and remade Mars as a fortress state. In the Consolidation Wars they deployed the legendary Crimson Hammer legions against the Helios Corporate League.\n\nTheir base at Olympus Prime is a massive center of operations for Martian Marines, and a mass driver up the side of Olympus Mons can put thousands of marines into orbit in short order during a crisis. Although most Martians are adapted to low gravity, the Guard train in gravity so they can fight on ship decks under thrust.\n\nMany within the Guard view the 2284 Treaty of Charon as a betrayal, and its third renewal is two years away.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Crimson Guard Operator is the hammer the Concord reaches for first."
      },
      "Crimson Synod": {
        "short": "The War branch of the Inner Planets Concord, the IPC body most focused on military force and strategy. From the tower of Crimson Hall in Olympus Prime its Komandarms, elected for life, steer the war strategy of a Concord in which Mars takes the lead.",
        "long": "The Crimson Synod is the War branch of the Inner Planets Concord, the IPC body most focused on military force and strategy. It sits in Crimson Hall, the Synod tower in Olympus Prime, and it is one of the three governing bodies of the Concord. Each of the three Origins holds a branch and has representatives in the others, and the Synod is the branch that belongs to Mars.\n\nThe Synod is a council of Komandarms elected for life, senior officers of the Concord's military command. Mars is the tip of the spear for the IPC, and the Synod is where that spear is aimed. Its standing among the Forge-Born is high, and its decisions reach every legion and shipyard on the planet.\n\nThe Synod is older than the Concord. After the Crimson Revolt of 2202 the Corporate Alliance of Sol recognized the Crimson Synod as part of the alliance, the Tharsis Terraforming Syndicate was bankrupted, and Mars turned its industry to war. How exactly that Synod became a branch of the IPC is a question the records leave open.\n\nWithin the Synod, hardliners and diplomats contend, and the Forge-Masters Guild keeps close to it. Families in Synod service count among the most respected on Mars.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Crimson Synod Operator carries the strategic voice of Mars, and the expectation that every word serves the Concord's military purpose."
      },
      "Concordance Fleet Command": {
        "short": "The joint military command of the whole IPC fleet, dominated by Martian ships and Martian officers, with Lunarite and Venusian ships serving under Martian command. Mars holds a large majority of its leadership, and the Stavka is its own Martian part.",
        "long": "Concordance Fleet Command is the military command of the Inner Planets Concord's fleet. It is dominated by Martian ships, and includes Lunarite and Venusian ships under Martian command. Mars is the tip of the spear for the IPC and holds a large majority of the leadership positions, and the Stavka is the Martian command within it.\n\nThe Fleet Command directs the Concord's naval power across the inner system and beyond. Its battleships are the Anvil Class, built by the Forge-Born to serve in the IPC navy. Under the Treaty of Charon the IPC patrols the inner edge of the Kuiper, and Forge-Born crews make up much of the Concord's naval strength.\n\nThe Command does not stand alone. The Lunarites keep the Deep Space Command, a Lunarite-dominated branch of the IPC Naval Service that they see as complementing Concordance Fleet Command, not competing with it. Many Martians may disagree. The Lunarites also run a separate military intelligence agency that runs parallel to the Fleet Command and interfaces with it, and the grey areas the Lunarites wrote into the IPC charter are a source of factional tension.\n\nA posting here is a posting at the center of Concord military power, and service under Martian command shapes how Lunarite and Venusian crews see the Forge-Born.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Concordance Fleet Command Operator serves the whole Concord, under officers who are almost always Martian."
      },
      "Stavka": {
        "short": "The Martian command within Concordance Fleet Command, led by Komandarms and staffed by the senior officers of the legions and fleet. Mars holds most of the Concord's naval leadership, and the Stavka is where that leadership is gathered and organized.",
        "long": "The Stavka is the Martian command within Concordance Fleet Command, the military command of the IPC fleet. Its commanders hold the rank of Komandarm, and the Komandarms elected for life form the Crimson Synod, the War branch of the Concord. The Stavka is where Mars's military leadership is organized, and Mars holds a large majority of the leadership positions in the whole Fleet Command.\n\nThe Stavka's reach is wide. The Forge-Born command the primary military forces of the Concord through the Crimson Guard and the broader Concord naval service. Lunarite and Venusian ships serve under Martian command. The Phobos War Colleges, largely populated by Forge-Born, train the officers who rise toward it.\n\nIts legions carry the memory of the Consolidation Wars, when the Crimson Hammer legions marched against the Helios Corporate League, and of the 2284 Treaty of Charon, which many in the Crimson Guard see as a betrayal. Hardliners would unleash the Armada and Legions to impose order on the system. Others in the command favor restraint. The Stavka must hold both inside one chain of command.\n\nAdvancement toward the Stavka comes through recognized tactical excellence, mentoring in advanced strategy and elite postings won by distinguished service.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Stavka Operator belongs to the command staff of Martian military power, where each order carries the weight of the Forge."
      },
      "Forge-Masters Guild": {
        "short": "The industrial backbone of Mars, handling the logistics of building starships from the refining of ore to final assembly. From the Valles Marineris Forge-Cities the Guild runs shipyards, armories and quotas, and it builds the Anvil Class battleships.",
        "long": "The Forge-Masters Guild is the industrial backbone of Mars. It handles the complex logistics of building starships, from the refining of ore through the assembling of the great ships, and it runs the shipyards, armories and production quotas that make the Forge-Born the arsenal of the Inner Planets Concord. In the Guild's view, industry should serve military strength first.\n\nThe Guild is based in the Valles Marineris Forge-Cities, the true industrial heart of Mars and the birthplace of the Crimson Revolt of 2202. After the Revolt the industrial might of Mars was turned from terraforming to building warships and producing weapons and battle armor, and the Guild has served that purpose ever since. The Severance of 2250 glassed entire forge districts, and the forges were rebuilt under martial command. Today the Forge-Born build the Anvil Class battleships that serve in the IPC navy, and the massive shipyards of Phobos and in orbit take materials from the mass driver at Olympus Prime.\n\nThe Guild carries high standing and keeps close to the Crimson Synod. Apprentices learn its standards early. A failed weapons assembly test brings a Guild reprimand, while work on a successful Valles Marineris forge project earns recognition from Guild masters, and helping resolve a production crisis wins a useful contact.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Forge-Masters Guild Operator knows how a warship is made and what it costs."
      },
      "Phobos War Colleges": {
        "short": "The elite training and doctrine colleges at Phobos Academy, populated largely by Forge-Born. Their cadets learn discipline, athletic excellence and command strategy alongside Lunarite military engineers and scientists at the IPC facilities on Phobos.",
        "long": "The Phobos War Colleges are the elite training and doctrine colleges of the Inner Planets Concord, centered on Phobos Academy. Like the leadership of Concordance Fleet Command, they are populated largely by Forge-Born. Their teaching is built on discipline, athletic excellence and strategy, and their graduates fill the officer ranks of the legions and the Concord fleet.\n\nPhobos is more than a Forge-Born moon. It hosts IPC facilities staffed by Lunarite military engineers and scientists, and the massive shipyards of Phobos build for the Concord. A cadet at the Colleges learns among Lunarites as well as Martians, and the Colleges are one of the places where the Concord's three peoples meet as colleagues rather than rivals.\n\nMost Forge-Born are adapted to the low gravity of Mars, but the Crimson Guard and the Navy train in gravity so they can fight and operate on ship decks under thrust. The Colleges keep that standard, and physical fitness remains central to the martial caste they train.\n\nEntry is earned. Recognized tactical excellence in simulations eases entry, mentoring in advanced strategy brings strong recommendations for an elite track, and distinguished performance in a mock siege can secure an elite posting. A War Colleges track counts among the most reputable paths a young Forge-Born can take.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Phobos War Colleges Operator carries elite training and the network of classmates that comes with it."
      },
      "Hammer Front": {
        "short": "The hardliners who believe the Forge-Born should be the supreme power, with the Armada and Legions unleashed to impose order on Sol and beyond. They think Mars is far too deferential to weak Lunarites and flighty Venusians, and they have the weapons.",
        "long": "The Hammer Front are the hardliners of Mars. They believe the Forge-Born should be the supreme power, and that the Armada and Legions of the Forge-Born should be unleashed to impose order on the Sol system and beyond. In their view Mars is being too deferential to weak Lunarites and flighty Venusians. This may not be the majority opinion, but they have the weapons.\n\nThe Front draws on the deepest currents of Forge-Born pride. The Crimson Revolt of 2202 struck the Forge into a martial nation instead of subjects of corporate greed. The Crimson Hammer legions fought the Helios Corporate League in the Consolidation Wars. Then came the 2284 Treaty of Charon, which many within the Crimson Guard view as a betrayal of everything the legions bled for. With the Treaty's third renewal two years away, the Front sees an opening.\n\nThe Front carries high military influence, but it is not a respectable moderate posting. Inside the Crimson Synod it is balanced against the Iron Concord Diplomats, and its loudest voices make Lunarite and Venusian partners uneasy. The Forge-Born are already nicknamed the IPC Hammer for the blunt force they bring to establishing command and control, and the Front would like that hammer to fall more often.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Hammer Front Operator is admired by hardliners and watched by everyone else."
      },
      "Iron Concord Diplomats": {
        "short": "Those Forge-Born who favor diplomatic resolution over force, tempering Martian military might with Lunarite Logic and working with Lunarite institutions. Politically peripheral on Mars, they hold fast to the Concord partnership the hardliners resent.",
        "long": "The Iron Concord Diplomats are the Forge-Born who favor diplomatic resolution over force. They temper military might with Lunarite Logic, and they work with Lunarite institutions to keep the Inner Planets Concord a partnership rather than a Martian command with junior members. Where the Hammer Front would unleash the legions, the Diplomats would rather negotiate.\n\nThe Diplomats are not pacifists. They are Forge-Born, raised in the same discipline as every other Martian, and they know exactly what the Armada and Legions can do. Their argument is that the Concord is stronger when Luna and Venus want to be part of it, and that the hardliners' contempt for weak Lunarites and flighty Venusians puts the whole Concord at risk.\n\nOn Mars the Diplomats are politically peripheral. Inside the Crimson Synod they are the counterweight to the Hammer Front. They have their uses, since every Concord negotiation needs Martians the other peoples will talk to, but they draw suspicion from those who see diplomacy as weakness. Association with the Diplomats can bring a light reprimand from the Crimson Directorate and a closer watch afterward.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nAn Iron Concord Diplomats Operator can speak to Lunarites and Venusians in terms they trust, and pays for it with Directorate scrutiny at home."
      },
      "Red Rest Movement": {
        "short": "Counterrevolutionaries who, at great risk, hold onto the dream of a fully terraformed Mars and see the Tharsis Terraforming Syndicate as long-term investors, not tyrants. Officially suspect, they work from the Vozrozhdeniye Enclaves in Hellas Basin.",
        "long": "The Red Rest Movement are counterrevolutionaries who have stubbornly, and at great risk, held onto the dream of a fully terraformed Mars. They realize the Tharsis Terraforming Syndicate used every resource possible to create a sustaining biosphere, and that what the propagandists call greed was investment in long-term plans to make life better for all Martians.\n\nThat is a dangerous thing to say on Mars. The official history holds that the Forge-Born rose against tyrannical overlords in the Crimson Revolt of 2202. But history is written by the victors, and pro-Crimson Guard propaganda is prolific. Red Rest reads the same history and finds a different story.\n\nTheir dream is visible in the sky above them. Terraforming began within a decade of the first colonies and has run for centuries. The atmosphere still cannot support human life without breathing equipment and warm clothing, but lichens and other simple life have flourished on the surface. Red Rest wants Mars to complete its transformation into a new Earth.\n\nCounterrevolutionaries continue to operate, but by diplomatic and economic means. Red Rest is based in the Vozrozhdeniye Enclaves in Hellas Basin and holds lower official standing. It is officially suspect, and a family accused of Red Rest sympathies faces social ostracism and career setbacks.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Red Rest Operator carries a forbidden hope and must decide who can be trusted with it."
      },
      "Neprizvannye": {
        "short": "The Neprizvannye, the Uncalled, are families and circles who, at great risk, shelter Forge-Born who evade or delay conscription. They live at the Hellas Zaimki, remote family homesteads on the rim of Hellas Basin, near the Vozrozhdeniye Enclaves.",
        "long": "The Neprizvannye, the Uncalled, are families and circles who, at great risk, shelter Forge-Born who evade or delay conscription. Conscription is a fact of life for Forge-Born families. The Directorate still issues the call, and the Neprizvannye are those who refuse it, and who hide others who will not answer it either.\n\nThey live at the Hellas Zaimki, remote family homesteads on the rim of Hellas Basin, near but not inside the Vozrozhdeniye Enclaves where the Red Rest still hold to the dream of a fully terraformed Mars. The two currents share the southern basin and a lower official standing, but they are not the same movement. The Neprizvannye are not arguing about terraforming. They are arguing about the call itself.\n\nTo shelter an evader is to put a household at risk. A family known for Uncalled sympathies can expect a closer watch, and life at the Zaimki is lived far from the capital and the great forges.\n\nThey live under the same fact of conscription as every other Forge-Born family, and they decide, one relative and one guest at a time, who will be hidden when the call comes.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Neprizvannye Operator carries other people's secrets, and the knowledge of what those secrets would cost if they were found."
      },
      "Vneplanovye": {
        "short": "The Vneplanovye, the Off-Plan, think industry works best without the heavy hand of strategic planners. Officially suspect, like the Red Rest Movement, they keep shops and foundries outside the strategic plan in the Valles Marineris Forge-Cities.",
        "long": "The Vneplanovye, the Off-Plan, are the Forge-Born who think industry works best without the heavy hand of strategic planners. They keep shops and foundries outside the strategic plan, in the Valles Marineris Forge-Cities, the industrial heart of Mars and the birthplace of the Crimson Revolt, where the Forge-Masters Guild turns ore into ships and armor. They are industrial independents, not a terraforming movement, and they are officially suspect, like the Red Rest Movement.\n\nThe Guild holds that industry should serve military strength first, and the Directorate sets the quotas that keep the forges on that path. The Vneplanovye work in the same cities, under the same red sky, but they work outside that plan. They still know how metal is made to serve a ship. What they will not accept is that every fire in the Valles must burn on a schedule written above them.\n\nOfficial suspicion follows the Off-Plan as it follows the Red Rest: a lower official standing, a closer watch, and the knowledge that a useful contact today can become a liability tomorrow. They make their living in the gaps the plan does not cover, beside the Guild rather than inside it.\n\nLike all Forge-Born, its people come from a population adapted to Mars's low gravity since the first colonies, raised on discipline and athletics, and taught that the Crimson Revolt of 2202 was where the Forge was struck.\n\nA Vneplanovye Operator knows how to get work done off the plan, and how much that independence is worth when the Directorate is watching."
      }
    },
    "Venusian": {
      "Zephyr Signoria": {
        "short": "The official name of the Diplomacy branch of the Inner Planets Concord, informally the Signoria of the Clouds. It is the branch Venus holds and the rotating council of the cities, coordinating defense, quotas and trade while each city is autonomous.",
        "long": "The Zephyr Signoria is the official name of Venus's Diplomacy branch of the Inner Planets Concord. Each of the three Origins holds a branch, seats representatives of the others, and keeps a majority in its own. Informally, Venusians call it the Signoria of the Clouds, the name of the rotating council of their cities, and in popular speech the two are one.\n\nThe council is drawn from the major cloud cities and orbital stations. It coordinates defense, atmospheric resource quotas and inter-city trade while avoiding heavy centralization. Each city is highly autonomous, and disputes are settled by negotiation, cultural exchange or commercial arbitration.\n\nThe Zephyr Signoria are the masters of Atmospheric Operations and of Fleet Aesthetics, and they are the Diplomats of the Concord. Venus was not a founding member. Torcello fell in 2263, and Venus joined in 2264. Many Venusians blame the Helios Corporate League for that loss, and the Signoria speaks for a people who came to the Concord through grief.\n\nAphrodite Spires is the cultural capital of Venus, not the political capital. No political capital is named, and Signoria Operators start there for now. Forge-Born hardliners call Venusians flighty, and Lunarite partners insist on careful wording in every agreement.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Zephyr Signoria Operator is a diplomat of the Concord who works where the cities meet, and has learned how to make autonomous people agree."
      },
      "Aerostat Guild": {
        "short": "The dominant industrial and entrepreneurial faction of Venus, behind cloud-city construction, atmospheric yards and diving-support fleets. From Ishtar Arsenale the Guild builds most Venusian atmospheric craft and admires structured corporate methods.",
        "long": "The Aerostat Guild is the dominant industrial and entrepreneurial faction of Venus. It is behind cloud-city construction, atmospheric yards and diving-support fleets, and it admires structured corporate methods. Venus has the most advanced aerospace industry for craft that can navigate atmospheres, and the Guild sits at its center.\n\nIts home is Ishtar Arsenale, the main industrial and shipyard complex of Venus. Ishtar Arsenale produces the majority of Venusian atmospheric craft and small space vessels, fighters included. Venus mostly builds fast, small craft, especially aerodynamic designs that can fly in atmosphere. Its orbital yards do not build warships. The IPC's warships come from Martian and Lunar yards.\n\nThe Guild's work keeps Venus alive. A city that sinks is a dead city, and the Guild builds and maintains the habitats that hold Earth-normal air above the acidic storms. Its diving-support fleets serve the divers of the Descent League, and its yards turn out the craft that Concord Aerowrights fly.\n\nThe Guild carries high standing. Its taste for corporate structure puts it closer to the Venusian Consortium than some Venusians like, and the Free Horizon Compact distrusts it for the same reason.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nAn Aerostat Guild Operator knows how a cloud city is built and what keeps it in the sky."
      },
      "Cloud Dancers": {
        "short": "The most artistic and culturally influential faction of Venus, centered on Aphrodite Spires. The Cloud Dancers favor the Concord as the best balance of freedom and stability, and they bear Venus's renown as the heart of creativity and culture in Sol.",
        "long": "The Cloud Dancers are the most artistic and culturally influential faction of Venus. Venus is the heart of creativity and culture within the Sol system, and the Cloud Dancers are the faction that carries that reputation. They favor the Inner Planets Concord as the best balance of freedom and stability, and they are among the Venusians who think the IPC provides the best chance to strike that balance between freedom and oligarchy.\n\nTheir home is Aphrodite Spires, the cultural capital of Venus, not the political capital. Nearby Zephyr Gardens, a residential and hydroponic cluster known for its cuisine, belongs to the Cloud Dancers too.\n\nThe Cloud Dancers' influence reaches beyond Venus. After the Severance, Charles-Édouard Jeanneret, a famous Venusian artist, designed the Grand Concordat Hall in Selene, one of the first structures built after the old city was destroyed. The aesthetic and artistic flair of the cloud cities is the Venusians' calling card, and the Cloud Dancers set its fashions.\n\nThe faction carries high standing. Its taste for art does not mean a distaste for profit, since among Venusians creativity and commerce go together.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Cloud Dancers Operator carries the style of Venus and the cultural reach that comes with it, and is welcome in salons across the Concord."
      },
      "Concord Aerowrights": {
        "short": "The Venusian faction most tied to the Inner Planets Concord and the producer of its legendary pilots. From Lido Aerodrome the Concord Aerowrights train pilots for the defense of Venus and for the IPC navy, where Venusian pilots are especially prized.",
        "long": "The Concord Aerowrights are the Venusian faction most tied to the Inner Planets Concord, and they produce the legendary pilots. They train pilots for both Venusian defense and the IPC navy, and Venusian pilots serving in the Concord's fleet carry the Aerowrights' reputation wherever they go.\n\nTheir home is Lido Aerodrome, the pilot training and aerospace hub of Venus. Venus has the most advanced aerospace industry for craft that can navigate atmospheres, and Lido is where its pilots learn to fly them. Venus mostly builds fast, small craft, especially aerodynamic designs, fighters included, and most of them come from Ishtar Arsenale. The Aerowrights fly what the Aerostat Guild builds.\n\nVenus joined the Concord in 2264, after Torcello fell during the Consolidation Wars. Of all Venusian factions, the Aerowrights work most closely with the other peoples of the Concord. Lunarite and Venusian ships in the IPC fleet serve under Martian command, and an Aerowright pilot may spend a career flying beside Forge-Born crews, some of whom still dismiss Venusians as flighty.\n\nThe faction carries high standing at home, and its pilots are among the most visible Venusians in the wider system.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Concord Aerowrights Operator is a pilot first, trained at Lido Aerodrome and proud of a tradition the whole Concord relies on."
      },
      "Cantieri Vonderstrom": {
        "short": "The orbital yacht yards of Venus, led by Alvise Vonderstrom, Master of the Yards. Venus's orbital shipyards build luxury yachts rather than warships, and Cantieri Vonderstrom is the house behind them, a high-status house on a world that prizes style.",
        "long": "Cantieri Vonderstrom is the name behind the orbital yacht yards of Venus. It is led by Alvise Vonderstrom, Master of the Yards. Venus's orbital shipyards do not build warships. They build luxury yachts, and Cantieri Vonderstrom is the house that builds them.\n\nThe yards sit within a wider Venusian aerospace industry. Ishtar Arsenale, the Aerostat Guild's home, produces the majority of Venusian atmospheric craft and small space vessels, fighters included. The IPC's warships come from Martian and Lunar yards. The orbital yards of Cantieri Vonderstrom answer a different demand: craft built to be beautiful, fast and expensive.\n\nA Venusian yacht is a statement. The cloud cities are created with the aesthetic and artistic flair the Venusians are renowned for, and the same flair goes into every hull that leaves the Vonderstrom yards. For a people whose creativity and commerce are one trait, not two, a yacht is both an artwork and a trade good.\n\nCantieri Vonderstrom carries high standing among Venusians. A Vonderstrom yacht is a work of art and luxury, prized by the rich and famous of the Sol system, and a place on the waiting list is a favor the house can trade. The house holds a seat on the Signoria of the Clouds.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Cantieri Vonderstrom Operator knows fine ships, the wealthy clients who buy them and the craftspeople who build them."
      },
      "Venusian Consortium": {
        "short": "The Venusian faction which admires HCL-style organization and keeps strong commercial ties with the Helios Corporate League. From Rialto Ring, the trade and logistics center of Venus, the Consortium is commercially strong and politically HCL-leaning.",
        "long": "The Venusian Consortium is the faction that admires HCL-style organization and keeps strong commercial ties with the Helios Corporate League. Some Venusians look at the corporate efficiency of the HCL and like what they see, and the Consortium is where they gather. Its name was chosen to leave out \"Helios\": it is a Venusian body, not a League one.\n\nIts home is Rialto Ring, the trade and logistics center of Venus. The Consortium is commercially high and politically HCL-leaning, a mid-high standing that reflects both its wealth and the suspicion it draws. Many Venusians blame the League for the fall of Torcello in 2263, the loss that brought Venus into the Inner Planets Concord in 2264. A faction with close League ties carries that memory with it.\n\nThe Consortium's argument is practical. Venus lives by trade, and the League controls fusion bricks and outer-system fuel that every city needs. The Consortium believes strong commercial relations serve Venus better than distance. Its rivals, from the Cloud Dancers to the Free Horizon Compact, see it as a door the League could walk through.\n\nRialto Ring is deliberately corporate in tone, and Consortium Venusians are at home in boardrooms.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Venusian Consortium Operator has contacts in League commerce and faces questions at home about where their loyalties lie."
      },
      "Descent League": {
        "short": "The skilled atmospheric-diving specialists of Venus, with kinship to the Helium Skimmers. Officially IPC-aligned with informal Skimmer-creche contacts, the Descent League keeps its own diving hierarchies from Discesa Reach and from Tempest Anchorage.",
        "long": "The Descent League are the atmospheric-diving specialists of Venus. Venus has a diving tradition similar to that of the Helium Skimmers, and the Descent League feel a kinship with them. Officially the League is aligned with the Inner Planets Concord, and informally it keeps contacts with Skimmer creches.\n\nIts home is Discesa Reach, the diving and harvesting city of Venus. It also works from Tempest Anchorage, a rugged lower-altitude diving platform where the air below is thick and the storms are close. The League keeps its own operational hierarchies for diving, and divers answer to them as much as to any city council.\n\nDiving is dangerous work on Venus. The aerostat cities float above a hellscape of acidic storms, and the divers go down into it. In the cities, outer decks need only breathing masks. At Tempest Anchorage, and on a dive below the cities, the work still demands dive rigs, skill and nerve. The League's divers are supported by the Aerostat Guild's diving-support fleets.\n\nThe League holds a more peripheral place in Venusian politics. Its Skimmer contacts make it useful to some and suspect to others, especially in a system where the Helios Corporate League watches every Skimmer's friends.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Descent League Operator is a diver of the deep clouds with friends among the Skimmers who share the trade."
      },
      "Free Horizon Compact": {
        "short": "The libertarian faction of Venus, rejecting both corporate influence and strong central IPC authority. From the Freewind Archipelago, a loose federation of independent aerostats, the Compact claims kinship with the independent Helium Skimmer creches.",
        "long": "The Free Horizon Compact is the libertarian faction of Venus. It rejects corporate influence and strong central IPC authority alike, and it holds that Venusians are focused on artistic pursuits and freedom for good reason. Where other factions see the Concord as the best balance of freedom and stability, the Compact sees a balance that leans too far toward stability.\n\nIts home is the Freewind Archipelago, a loose federation of independent aerostats. Venusian cities are highly autonomous, and some are near city-states. The Archipelago is the furthest along that road, and its aerostats federate only as loosely as they must.\n\nThe Compact feels a kinship with the independent Skimmer creches. The Helium Skimmers who dive for the Helios Corporate League depend on survival nanites the League can withhold, and the creches that push for independence find sympathy among Venusians who reject corporate rule. That sympathy makes the Compact a concern for the League and for some within the Concord.\n\nThe faction holds a more peripheral, independent place in Venusian politics, and a family linked to Free Horizon radicals can find that link following them.\n\nLike all Venusians, its people live above the acidic storms in aerostat cities that hold Earth-normal air as their lifting gas, where a sinking city is a dead city and creativity and commerce are one trait, not two.\n\nA Free Horizon Compact Operator values freedom over order and has sympathies among the independent Skimmer creches that the League would rather not see."
      }
    },
    "True Human": {
      "Council of Nine Orders": {
        "short": "The council of the Ouranos Ecumen Assembly, made up of the Nine Orders: Purity, Stewardship, Vigilance, Boundary, Biomedicine, Atmosphere, Preservation, Reclamation and Diplomacy. The Council rules from crystal cloisters and must walk a razor's edge.",
        "long": "The Council of Nine Orders rules the Ouranos Ecumen Assembly from crystal cloisters. Its Nine Orders are Purity, Stewardship, Vigilance, Boundary, Biomedicine, Atmosphere, Preservation, Reclamation and Diplomacy, and together they ensure that no single arcology forgets it survives only because the others still breathe. The Council walks a razor's edge.\n\nThe OEA is a theocratic technocracy under the Ecumen Creed, which is its law. Unity is found in the Creed and in the shared memory of the nine fireballs of the Severance. Every year the Snowball Conclave meets under the great dome of Ouranos Prime, where elders in white robes tally caloric tithes, and Gaia Vigils, harvest festivals and the Day of Nine Flames bind the 27 cities tighter than any army could.\n\nThe Council holds the highest standing among True Humans, and it must hold fierce arguments together. Some want Earth totally isolated, some want it fully integrated into the IPC, and others accept the status quo.\n\nThe OEA is not low-tech; that impression is prejudice. It is far ahead of the IPC and HCL in biomedical and life sciences, and its restraint makes its products more reliable.\n\nLike all True Humans, its people treat the human genome as divine and any departure from it as corruption, live under diamondoid domes in Earth's habitable equatorial ribbon, and are taught to survive Earth's climate with as little technology as possible.\n\nCouncil Operators start at the Brazilian capital and at Ouranos Prime. A Council of Nine Orders Operator serves the governing heart of Old Earth and speaks with the weight of the Creed."
      },
      "Stewardship Conclave": {
        "short": "The dominant mainstream faction of the OEA, at home in the Brazilian capital. It upholds the Theocratic Technocracy and the Ecumen Creed, runs the nanite industry, and accepts the status quo while others argue isolation or integration.",
        "long": "The Stewardship Conclave is the dominant mainstream faction of the Ouranos Ecumen Assembly. It makes its home at the Brazilian Stewardship Arcology, the capital of the Theocratic Technocracy. Dozens of domed structures grow the hydroponic crops that feed the Sol system, and a consolidated spaceport launches food to orbit and receives industrial supplies and fuel in return.\n\nThe Conclave upholds the Theocratic Technocracy and the Ecumen Creed, and it runs the Assembly's nanite industry. The OEA is the leading force in biotech and medicine, nanites included. The mainstream allows certified therapy; gene manipulation is not permitted, and the Purity Conclave wants the work given up as sinful. The other conclaves have kept it compliant with the Creed, because the Assembly's survival depends on having value to others.\n\nIn the fierce arguments over Earth's future, Stewardship accepts the status quo. From the capital spaceport, Pilgrim crews carry food, seeds, soil, doctors and medications to the unpure off-world, in the belief that the hungry must be fed and that feeding them may save souls. The Loamwardens, masters of the cultured soils that habitats prize, are bound up with that work.\n\nThe OEA is not low-tech; that impression is prejudice. Its people are still taught to survive Earth's climate with as little technology as possible, even in a city full of it. Administration here is treated as ritual, tracking compliance and reinforcing the Creed at the same time.\n\nA Stewardship Conclave Operator knows agriculture, ritual administration and the food and medicine that link Earth to the rest of Sol, and carries the confidence of the mainstream."
      },
      "Vigilance Order": {
        "short": "The supreme military and legal authority of the OEA, recognized by the Council of Nine Orders to investigate, enforce, judge and punish any violation of the Ecumen Creed. Its Purity Wardens include Commissars, Enforcers and the elite Ecumen Vanguard.",
        "long": "The Vigilance Order is the ultimate military and legal authority of the Ouranos Ecumen Assembly. The Council of Nine Orders recognizes its authority to investigate, enforce, judge and punish those who violate the Ecumen Creed, which is the law of the OEA. Its Purity Wardens include Commissars, Enforcers and the Ecumen Vanguard.\n\nJust as the IPC has the Crimson Guard, the OEA has an elite military force, the Ecumen Vanguard, whose mission is to prevent genetic contamination of Earth and to ensure the sovereignty and purity of the OEA against all threats, alien and terrestrial. Commissars walk the terraces with genome scanners, and quiet dissent ends in voluntary Reclamation labor.\n\nThe Order is both one of the Nine Orders and one of the six factions of True Human politics, and it holds high standing. Its home is the Indonesian Vigilance Arcology, on Sumatra and Java. Off-world, the OEA's food transports carry some protective escorts against piracy, and the Ecumen Vanguard guards the Pilgrim fleets.\n\nThe Order's reach is felt in every family. A family accused of genetic impurity faces public shame, and a failed genome screening brings lasting stigma. Heresy accusations, often raised in Conclave debate, end before the Order.\n\nLike all True Humans, its people treat the human genome as divine and any departure from it as corruption, live under diamondoid domes in Earth's habitable equatorial ribbon, and are taught to survive Earth's climate with as little technology as possible.\n\nA Vigilance Order Operator carries the legal and military authority of the Creed, and is feared by those who stray from it."
      },
      "Purity Conclave": {
        "short": "The hardline isolationist faction of the OEA, at home in the Andean Purity Arcology. Its members reject nanites, trade and the Blue Choir, dissent from certified therapy, and want Earth totally isolated from the unpure worlds beyond.",
        "long": "The Purity Conclave is the most hardline isolationist faction of the Ouranos Ecumen Assembly. Its home is the Andean Purity Arcology, which rises along the Andean Spine in what was Peru and Bolivia, the highest and most austere of the Twenty-Seven, and the spiritual and political heart of the Conclave's cause.\n\nThe Purity Conclave demands absolute genetic purity and total separation from the unpure. Its members reject nanites, trade and the Blue Choir, and they dissent from the mainstream acceptance of certified nanite therapy. They want the Assembly to give up these sinful ways. In the fierce arguments over Earth's future, they are the voice that wants Earth totally isolated. To the Conclave, Blue voices are demonic heralds of the Severance, and the Blue Choir will not be welcomed on Earth.\n\nThe genome is treated as divine, and any departure from it as corruption. The arcology shares the life of all twenty-seven: a translucent diamondoid dome above mist-shrouded valleys, frost-tolerant bamboo and herds of shaggy neo-yak outside, and glaciers visible on the horizon. Commissars in grey walk the terraces with genome scanners, and dissent is quiet and polite. When a polar surge howls in, every citizen drops everything to reinforce the dome seals, and hierarchy dissolves until the danger passes.\n\nA child of Andean Purity grows up in strict observance, learning the Creed as law and the survival disciplines that teach True Humans to live with as little technology as possible.\n\nA Purity Conclave Operator is austere, watchful and unyielding, and measures every dealing by whether it keeps Earth pure."
      },
      "Concord Path": {
        "short": "The faction that would join the Inner Planets Concord on strict terms of genetic purity. It has two homes, the Central American Concord Arcology and the Indonesian Concord Arcology on Borneo, and wants integration on the terms of the Ecumen Creed.",
        "long": "The Concord Path is the faction of the Ouranos Ecumen Assembly that would join the Inner Planets Concord on strict terms of genetic purity. It has more than one presence on Earth: the Central American Concord Arcology and the Indonesian Concord Arcology, on Borneo, both stand as its seats.\n\nIt is one of the two factions sympathetic to joining the Concord, and it insists on strict conditions of genetic purity for doing so. In the fierce arguments over Earth's future, the Concord Path wants integration on the Creed's terms. Its members want the benefits of the wider system without the corruption they believe comes with it, and they believe both are possible.\n\nLife follows the pattern of the equatorial ribbon: a diamondoid dome above mist-shrouded valleys, glaciers on the horizon, Commissars in grey with genome scanners, and the Gaia Vigils and harvest festivals that bind the 27 cities. A child of the Path grows up learning the Creed, the survival disciplines, and the arguments for engagement with the Concord.\n\nLike all True Humans, its people treat the human genome as divine and any departure from it as corruption, and they are taught to survive Earth's climate with as little technology as possible.\n\nA Concord Path Operator is devout and outward-looking, ready to deal with the Concord while holding to the Creed. They know the case for joining the wider system, and they know which conditions their people will never give up."
      },
      "Open Horizon Society": {
        "short": "The most progressive faction of the OEA, at home in the Philippine Horizon Arcology on Mindanao. It favors controlled genetic adaptation and dealings with the Concord, and hopes for an Earth fully part of the wider system beyond the Garden.",
        "long": "The Open Horizon Society is the most progressive faction of the Ouranos Ecumen Assembly. Its home is the Philippine Horizon Arcology, on Mindanao. The Society favors controlled genetic adaptation and engagement with the Inner Planets Concord, positions that set it apart from the rest of the Assembly.\n\nIn the fierce arguments over Earth's future, some want the planet totally isolated, some want it fully integrated into the Concord, and others accept the status quo. The Open Horizon Society stands with integration. Its members still hold to the Ecumen Creed, but they read it more openly than their neighbors, and names here take a more outward-facing register than in the capital or at Andean Purity.\n\nThe survivalists among True Humans have long argued that subtle uplifts, a little hardening against radiation or a touch of low-gravity tolerance, are the only way to ensure the next Severance does not finish the job. The Society is the faction that gives that argument an organized home, while still living under the Creed. Operators start at Philippine Horizon, not at the Borneo Horizon Arcology, whose name echoes the Society but is not confirmed as one of its seats.\n\nA child here grows up in a family, learning the Creed and the survival disciplines, and hearing more of the wider system than most children of Earth.\n\nAn Operator from the Open Horizon Society is curious, open-minded and more at ease with the rest of Sol than most True Humans. They are often the first of their people that outsiders find easy to talk to."
      },
      "Glacier Synod": {
        "short": "The unrecognized sixth faction of the Ouranos Ecumen Assembly, branded heretics for discarding the Ecumen Creed. The Glacier Synod has lived under an uneasy truce with the OEA, often at the edge of a Crusade to purify them, held back by cooler heads.",
        "long": "The Glacier Synod is the sixth faction of True Human politics, and the only one the Ouranos Ecumen Assembly does not recognize. Its members are branded heretics because they discarded the Ecumen Creed, the law of the OEA and the foundation of its faith. They hold the lowest official standing of any True Human allegiance.\n\nFor the OEA this is the gravest kind of offense. Law is religious dogma, administration is treated as ritual, and the Vigilance Order holds the authority to investigate, enforce, judge and punish violations of the Creed. A faction that has set the Creed aside stands outside all of that.\n\nYet the Synod survives. There is an uneasy truce between the Synod and the OEA. The Synod is often on the edge of facing a Crusade to purify them, but cooler heads have stayed hands so far. Every Conclave, every heresy accusation and every new rumor can test that truce.\n\nThe OEA has fierce internal arguments about Earth's future. Some want Earth totally isolated, some want it fully integrated into the IPC, and others accept the status quo. The Synod has left that argument behind by leaving the Creed, and the other factions treat it accordingly.\n\nMuch about the Glacier Synod is not public, and players should expect the Administrator to hold details back. Until a player-facing home is named, the Administrator assigns the start, never at Ouranos Prime or a high seat.\n\nA Glacier Synod Operator is a heretic in the eyes of the OEA, living under a truce that could break at any time."
      }
    }
  },
  "originNames": {
    "Lunarite": {
      "lists": {
        "Men": [
          "Lukas",
          "Matthias",
          "Reto",
          "Urs",
          "Benoît",
          "Thierry",
          "Fabrizio",
          "Silvan",
          "Gion",
          "Dario",
          "Beat",
          "Linard"
        ],
        "Women": [
          "Annelies",
          "Seraina",
          "Mirjam",
          "Ursina",
          "Corinne",
          "Élodie",
          "Chiara",
          "Ladina",
          "Martina",
          "Flurina",
          "Regula",
          "Nadine"
        ],
        "Ambiguous": [
          "Andri",
          "Gian-Luca",
          "Dominique",
          "Mika",
          "Noa",
          "Robin",
          "Andrea",
          "Jan",
          "Kim",
          "Sascha",
          "Laurin",
          "Toni"
        ],
        "Surnames": [
          "Brunner",
          "Favre",
          "Rossetti",
          "Caduff",
          "Keller",
          "Dubois",
          "Bernasconi",
          "Steiner",
          "Margadant",
          "Zürcher",
          "Perrenoud",
          "Gubler"
        ]
      },
      "convention": "Swiss names (German, French, Italian and Romansh). Double given names are allowed, for example Gian-Luca. The family surname is chosen on its own, not by allegiance."
    },
    "Forge-Born": {
      "lists": {
        "Men": [
          "Ivan",
          "Dmitri",
          "Sergei",
          "Mikhail",
          "Yuri",
          "Fyodor",
          "Alexei",
          "Nikolai",
          "Boris",
          "Grigori"
        ],
        "Women": [
          "Anya",
          "Katya",
          "Natalya",
          "Olga",
          "Irina",
          "Tatiana",
          "Vera",
          "Lyudmila",
          "Svetlana",
          "Daria"
        ],
        "Revolutionary": [
          "Krasnov",
          "Vladlen",
          "Oktyabrina",
          "Barrikad",
          "Marlen",
          "Dvadtsat-Dva",
          "Stalevar"
        ],
        "Surnames": [
          "Volkov",
          "Morozov",
          "Petrov",
          "Kuznetsov",
          "Kovalenko",
          "Sokolov",
          "Zharkov",
          "Orlov",
          "Rudnev",
          "Stalnov"
        ]
      },
      "convention": "Russian-base names. Patronymics (-ovich / -ovna) are optional. Revolutionary given names are used sparingly. The family surname is chosen on its own, not by allegiance."
    },
    "Venusian": {
      "lists": {
        "Men": [
          "Marco",
          "Lorenzo",
          "Enrico",
          "Zanetto",
          "Tiziano",
          "Alvise",
          "Vettor",
          "Domenico",
          "Pietro",
          "Henrik",
          "Klaus",
          "Anselmo"
        ],
        "Women": [
          "Bianca",
          "Isabetta",
          "Lucrezia",
          "Serafina",
          "Ottavia",
          "Marietta",
          "Caterina",
          "Giulietta",
          "Elena",
          "Gesa",
          "Wiebke",
          "Fiammetta"
        ],
        "Ambiguous": [
          "Zephyr",
          "Cirro",
          "Lumen",
          "Nimbus",
          "Iri",
          "Celeste",
          "Aurelio-Aura",
          "Vesper",
          "Mistral",
          "Opal",
          "Brio"
        ],
        "Family": [
          "Contarini",
          "Morosini",
          "Falier",
          "Dandolo",
          "Vendramin",
          "Grimani",
          "Loredan",
          "Barbarigo",
          "Tron",
          "Hanse-Lübeck",
          "Vonderstrom",
          "Nubecasa"
        ]
      },
      "convention": "Venetian-style house surnames. The house surname is chosen on its own, not by allegiance."
    },
    "Helium Skimmer": {
      "lists": {
        "Given names": [
          "Bahadur",
          "Kiran",
          "Dil",
          "Ram",
          "Hari",
          "Prem",
          "Tek",
          "Nar",
          "Jit",
          "Lal",
          "Sunita",
          "Maya",
          "Pema",
          "Sita",
          "Laxmi",
          "Dolma",
          "Kamala",
          "Gita",
          "Bina",
          "Asha",
          "Bishnu",
          "Gopal",
          "Suman",
          "Rajan",
          "Durga",
          "Sarita",
          "Kopila",
          "Nirmala"
        ],
        "Call signs": [
          "Sinker",
          "Redline",
          "Blackout",
          "Crush",
          "Spark",
          "Gyro",
          "Hailstone",
          "Fathom",
          "Burnout",
          "Whiplash",
          "Downdraft",
          "Undertow",
          "Stormglass",
          "Plumb",
          "Vortex",
          "Ironlung",
          "Riptide",
          "Ballast"
        ],
        "Short clan surnames": [
          "Diver",
          "Callisto",
          "Harvester",
          "Azure",
          "Stormrider",
          "Ringbreaker",
          "Icebreaker",
          "Abyss"
        ],
        "Formal surnames": [
          "Zeus Diver",
          "Callisto Rifles",
          "Titan Deep Harvesters",
          "Azure Deep",
          "Io Stormriders",
          "Ringbreaker",
          "Icebreaker",
          "Triton Abyss"
        ]
      },
      "convention": "Given name, creche surname, generation numeral, then an earned dive call sign, for example Asha Triton Abyss VII, call sign Fathom (short style: Asha Abyss VII \"Fathom\"). New hands go without a call sign until they earn one on a dive. A Helium Jumper keeps the surname of the creche that raised them."
    },
    "True Human": {
      "byArcology": {
        "Brazilian Stewardship (capital)": {
          "given": [
            "Esperança",
            "Graça",
            "Benedita",
            "Conceição",
            "Inácio",
            "Tobias",
            "Salvador",
            "Clemente",
            "Iara",
            "Caetano"
          ],
          "surnames": [
            "Valadares",
            "Bragança",
            "Albuquerque",
            "Medeiros",
            "Sobral",
            "Teixeira",
            "Carvalhal",
            "Paiva",
            "Rocha",
            "Moraes"
          ]
        },
        "Andean Purity": {
          "given": [
            "Pureza",
            "Rosario",
            "Socorro",
            "Amaru",
            "Illari",
            "Wayra",
            "Domingo",
            "Fidel",
            "Constancio",
            "Yupanqui"
          ],
          "surnames": [
            "Mamani",
            "Quispe",
            "Condori",
            "Huamán",
            "Choque",
            "Apaza",
            "Villca",
            "Tito",
            "Ccama",
            "Larico"
          ]
        },
        "Indonesian Vigilance (Sumatra/Java)": {
          "given": [
            "Harapan",
            "Setia",
            "Waskita",
            "Budi",
            "Ratna",
            "Wulan",
            "Galih",
            "Kirana",
            "Bayu",
            "Laksmi"
          ],
          "surnames": [
            "Siregar",
            "Nasution",
            "Wibowo",
            "Pranoto",
            "Sasongko",
            "Lubis",
            "Harahap",
            "Susanto",
            "Tanjung",
            "Rahardjo"
          ]
        },
        "Philippine Horizon (Mindanao)": {
          "given": [
            "Pag-asa",
            "Ligaya",
            "Dalisay",
            "Tala",
            "Bayani",
            "Datu",
            "Amihan",
            "Isagani",
            "Marisol",
            "Jericho"
          ],
          "surnames": [
            "Macaraeg",
            "Dimaporo",
            "Alonto",
            "Mangudadatu",
            "Sarmiento",
            "Lacson",
            "Tamano",
            "Buenaflor",
            "Magbanua",
            "Salazar"
          ]
        },
        "East African Highlands": {
          "given": [
            "Tumaini",
            "Imani",
            "Baraka",
            "Neema",
            "Amani",
            "Wanjiru",
            "Kamau",
            "Njeri",
            "Otieno",
            "Achieng"
          ],
          "surnames": [
            "Mwangi",
            "Kariuki",
            "Wambugu",
            "Ndungu",
            "Kiprotich",
            "Chebet",
            "Mutua",
            "Odhiambo",
            "Waweru",
            "Kimani"
          ]
        },
        "Ethiopian": {
          "given": [
            "Tesfaye",
            "Selam",
            "Tsehay",
            "Mekdes",
            "Abebe",
            "Haile",
            "Tigist",
            "Berhane",
            "Yonas",
            "Meseret"
          ],
          "surnames": [
            "Gebremariam",
            "Tadesse",
            "Wolde",
            "Asfaw",
            "Bekele",
            "Alemu",
            "Kebede",
            "Desta",
            "Mengistu",
            "Gebreyes"
          ]
        },
        "Madagascar Preservation": {
          "given": [
            "Fanantenana",
            "Fitiavana",
            "Hasina",
            "Tiana",
            "Mamy",
            "Faly",
            "Voahirana",
            "Rivo",
            "Haja",
            "Lalaina"
          ],
          "surnames": [
            "Rakotomalala",
            "Andrianarivo",
            "Razafindrakoto",
            "Ravelomanana",
            "Randriamampionona",
            "Rasoanaivo",
            "Rabearivelo",
            "Ratsimba",
            "Andriamihaja",
            "Rajaonarison"
          ]
        },
        "New Guinea Reclamation": {
          "given": [
            "Kila",
            "Tau",
            "Mekere",
            "Vagi",
            "Dika",
            "Raka",
            "Hane",
            "Boio",
            "Gari",
            "Lahui"
          ],
          "surnames": [
            "Morea",
            "Kaupa",
            "Siaguru",
            "Tolom",
            "Kambu",
            "Waiko",
            "Narokobi",
            "Kekedo",
            "Genia",
            "Yanepa"
          ]
        },
        "Borneo (Indonesian Concord and Borneo Horizon)": {
          "given": [
            "Lenggang",
            "Sinah",
            "Jugah",
            "Dayang",
            "Kenyalang",
            "Liman",
            "Ngumbang",
            "Rentap",
            "Siti",
            "Usun"
          ],
          "surnames": [
            "Anyi",
            "Ngau",
            "Jau",
            "Lawai",
            "Kalang",
            "Bujang",
            "Ugak",
            "Jengai",
            "Lasah",
            "Tingang"
          ]
        },
        "Central American Concord": {
          "given": [
            "Consuelo",
            "Paz",
            "Ixchel",
            "Itzel",
            "Nicté",
            "Lucero",
            "Abelardo",
            "Tadeo",
            "Ramiro",
            "Justo"
          ],
          "surnames": [
            "Ajpop",
            "Tzul",
            "Batz",
            "Cumes",
            "Xicará",
            "Pec",
            "Chavajay",
            "Toj",
            "Quiej",
            "Velásquez"
          ]
        },
        "Ouranos Prime (Conclave dome, North America)": {
          "given": [
            "Constance",
            "Mercy",
            "Prudence",
            "Patience",
            "Steward",
            "Ezra",
            "Josiah",
            "Asa",
            "Thaddeus",
            "Hope"
          ],
          "surnames": [
            "Larkfield",
            "Ashdown",
            "Coldwell",
            "Whitlock",
            "Pennick",
            "Ashgrove",
            "Brightwater",
            "Greaves",
            "Fairbairn",
            "Northcott"
          ]
        }
      },
      "convention": "Given name plus family surname. Devotional or virtue given names, and Order, Conclave or Warden titles, are optional. Registers vary by arcology and faction. The surname is chosen on its own, not by allegiance."
    }
  },
  "heliosCreches": {
    "intro": [
      "No Helios is born to parents. Each creche is a set of siblings bred from two ideal donors, the Sire and the Dam, and raised together, and the creche is the only family a Helios has. Your creche gives your Operator three things: a surname, a home habitat, and the corporations that line is raised to serve. A full Helios name is given name, creche and Cohort, as in Edmund Harrowgate IV, though most people drop the numeral in casual use.",
      "The League runs on more than warships and spies. Its creches raise the people who make the fusion bricks, run the reactors, forge the alloys and keep the air and shielding flowing, as well as those who audit, command and watch. Your Allegiance is still the corporation you choose. Postings can take a Helios to any firm in the League without changing the surname, so a creche shows where you started, not where you have to end up.",
      "The creches are listed from highest to lowest social standing. High is SOC 65 and up, Medium is 33 to 64, and Low is 32 or less. A Low creche is still Core, with the same breeding and the same expectations, but it sits farther from the Chairman's office."
    ],
    "creches": [
      {
        "name": "Ravensworth",
        "band": "High",
        "home": "Palatial Habitat, Mercury orbit",
        "serves": "the Executive Board and every member corporation",
        "long": "The oldest and most prestigious creche in the League, founded in 2120 and named in memory of Thomas Carlton's third wife. Its 47th Cohort was birthed in 2339. Ravensworth is the executive creche, raised in the Palatial Habitat within sight of the Chairman's office and trained to lead corporations and sit on the Board. Through the long regency before Carlton IV took the Chair, Ravensworth regents held the League together. Graduates speak softly, expect to be obeyed, and treat every room as a boardroom they will one day chair.",
        "short": "The oldest and most prestigious creche in the League, founded in 2120 and named in memory of Thomas Carlton's third wife."
      },
      {
        "name": "Wexley",
        "band": "High",
        "home": "Perihelion Exchange, Mercury orbital band",
        "serves": "Zhao-Camillis",
        "long": "The technical line of Zhao-Camillis, the most prominent corporation in the League. Wexley creche-mates grow up at Perihelion Exchange, the headquarters Zhao-Camillis built in Mercury's orbital band after the old Corporate Headquarters of Mercury was lost at the Severance. They are trained as drive, reactor and thruster engineers, and as the technical executives who sell the most advanced Charon-compliant warp drives in Sol. Wexley graduates are exacting and quietly competitive. They talk about Helios Fusion Dynamics as a rival worth watching, never one worth fearing.",
        "short": "The technical line of Zhao-Camillis, the most prominent corporation in the League."
      },
      {
        "name": "Harrowgate",
        "band": "High",
        "home": "Prometheus Spire, Saturn orbit",
        "serves": "Helios Fusion Dynamics (HFD)",
        "long": "Harrowgate raises the brick-makers, the line behind the League's real power. Creche-mates grow up in Prometheus Spire above Saturn and learn to turn helium-3, deuterium and metallic hydrogen into Gen 3 fusion bricks, their atom matrix tuned for Gen 2 and Gen 3 reactors. Without those bricks the Concord and the Ouranos Ecumen Assembly would go dark, and every Harrowgate knows it. Graduates become refinery directors, matrix engineers and the executives who set the brick quotas. They are assured and unhurried, and they talk about other powers as customers.",
        "short": "Harrowgate raises the brick-makers, the line behind the League's real power."
      },
      {
        "name": "Pembridge",
        "band": "High",
        "home": "Judgment Spire, Palatial Habitat, Mercury orbit",
        "serves": "Helios Compliance Directorate (HCD)",
        "long": "Pembridge raises the senior officers of the Helios Compliance Directorate, the League's regulators and auditors and one of its three pillars. Creche-mates grow up in the Judgment Spire and are trained to become directors and associate directors, the people who decide which audits go forward and whose careers end. Pembridge graduates are formal, patient and very hard to bribe. They talk about fiduciary obligation the way other people talk about faith, and they know that surviving a purge is a skill in its own right.",
        "short": "Pembridge raises the senior officers of the Helios Compliance Directorate, the League's regulators and auditors and one of its three pillars."
      },
      {
        "name": "Kingsmere",
        "band": "High",
        "home": "Aegis Citadel, high Jupiter orbit",
        "serves": "Helios Naval Command (HNC)",
        "long": "Kingsmere is the League's old command line, raised in the Aegis Citadel to captain warships and lead the officers who serve on them. Creche-mates learn gunnery, fleet doctrine and the cold arithmetic of the League's way of war, where every hull is an investment and losing one is a failure of management. Kingsmere officers command the frontline cruisers and stand the pickets that guard the League's supply lines. Graduates are composed, confident and used to deference. They give orders as though the outcome has already been booked.",
        "short": "Kingsmere is the League's old command line, raised in the Aegis Citadel to captain warships and lead the officers who serve on them."
      },
      {
        "name": "Vale",
        "band": "Medium",
        "home": "Aegis Citadel, high Jupiter orbit",
        "serves": "Helios Naval Command (HNC)",
        "long": "Vale raises fleet commanders for the far end of the League. Creche-mates train at the Aegis Citadel, but Vale officers spend their careers in the outer system, where the 9th Helios Frontier Fleet under Admiral Rupert Vale holds the Neptune and Kuiper volume. They learn long patrols, thin supply lines and how to command crews who have not seen Jupiter in years. Vale graduates are blunt, self-reliant and a little contemptuous of officers who have never served beyond Saturn. They do not wait for orders that take hours to arrive.",
        "short": "Vale raises fleet commanders for the far end of the League."
      },
      {
        "name": "Stowmarket",
        "band": "Medium",
        "home": "Calyx Array, Mercury orbit",
        "serves": "Helios Reactor Dynamics, with installation contracts across the member corporations",
        "long": "Stowmarket raises the power line: engineers and managers of industrial reactors, power storage banks and the distribution grids that keep habitats lit. Creche-mates grow up among the Calyx Array's solar-wind stations, where power is harvested, stored and routed along the whole orbital band. Stowmarket crews install and run the big plants for habitats, yards and refineries across the League, and they know exactly what a blackout costs by the minute. Graduates are practical, steady under pressure and good with crews. They think of every station as a load to be balanced.",
        "short": "Stowmarket raises the power line: engineers and managers of industrial reactors, power storage banks and the distribution grids that keep habitats lit."
      },
      {
        "name": "Lockeridge",
        "band": "Medium",
        "home": "Crucible Station, Saturn orbit",
        "serves": "Apex Materials Syndicate (AMS), with research postings to Prometheus Applied Sciences (PAS)",
        "long": "Lockeridge raises the materials scientists and alloy-makers behind the most advanced composites and exotic materials on the market. Creche-mates grow up at Crucible Station and learn to read a lattice the way other Helios read a ledger. The best are posted to the Icarus Laboratory Complex at Uranus to push materials further than anyone thinks is safe. Lockeridge alloys end up in warship hulls, reactor housings and habitat frames across Sol. Graduates are exacting, analytical and slow to commit. They don't trust a material until they have tried to break it.",
        "short": "Lockeridge raises the materials scientists and alloy-makers behind the most advanced composites and exotic materials on the market."
      },
      {
        "name": "Arkwright",
        "band": "Medium",
        "home": "Calyx Arsenal, Mercury orbital band",
        "serves": "Helios Fleetworks, with commissioning postings to Helios Naval Command (HNC)",
        "long": "Arkwright is the shipwright line. Creche-mates grow up in the Calyx Arsenal among the yards that build the League's warships, which are fewer than the Concord's but carry the most advanced technology and robotics in Sol. They are trained as naval architects, yard engineers and the commanders who take new hulls out on trials before handing them to the fleet. Arkwright graduates judge every ship by what went into building it. They are technical, stubborn and fiercely protective of designs the League guards as closely as anything it owns.",
        "short": "Arkwright is the shipwright line."
      },
      {
        "name": "Ellesmere",
        "band": "Medium",
        "home": "Callisto Keep, Callisto",
        "serves": "Core Security Solutions (CSS)",
        "long": "Ellesmere raises collectors for Core Security Solutions, the officers who work sources in the field. Creche-mates are trained at Callisto Keep to pass as something other than Helios, and some spend years under borrowed names among the Vaacci and Kuiper in places like the Iron Drift. Their job is to listen, recruit and report. Ellesmere graduates are warm on the surface and cold underneath, and they are very good at seeming ordinary. Other Helios find them faintly unsettling, which most Ellesmeres take as a compliment.",
        "short": "Ellesmere raises collectors for Core Security Solutions, the officers who work sources in the field."
      },
      {
        "name": "Kell",
        "band": "Medium",
        "home": "Callisto Keep, Callisto",
        "serves": "Core Security Solutions (CSS)",
        "long": "Kell raises the field officers and analysts of Core Security Solutions, the intelligence arm of the Helios Core. Creche-mates grow up in the armored halls of Callisto Keep, within sight of the Concord's fortress moon of Ganymede across the Treaty line. They train in tradecraft, close protection and the slow work of turning reports into judgments the Board can act on. A Kell may run a source in person one year and sit at the Keep reading the results the next. Graduates are alert, discreet and capable, and they keep their opinions to themselves.",
        "short": "Kell raises the field officers and analysts of Core Security Solutions, the intelligence arm of the Helios Core."
      },
      {
        "name": "Milton",
        "band": "Medium",
        "home": "Calyx Array, Mercury orbit",
        "serves": "Helios Compliance Directorate (HCD), embedded across the member corporations",
        "long": "Milton raises the auditors and regulators who sit inside every member corporation's books on behalf of the Compliance Directorate. Creche-mates grow up among the Calyx Array's stations and learn that a ledger is a confession waiting to be read. The name still carries the memory of 2335, when a Directorate division under Arthur Milton was caught up in a bribery scandal and the purge that followed. Milton graduates are meticulous and unfailingly polite, and they work twice as hard to prove the line is clean.",
        "short": "Milton raises the auditors and regulators who sit inside every member corporation's books on behalf of the Compliance Directorate."
      },
      {
        "name": "Fairhaven",
        "band": "Medium",
        "home": "Calyx Array, Mercury orbit",
        "serves": "Helios Compliance Directorate (HCD), working alongside Core Security Solutions (CSS)",
        "long": "Fairhaven raises the Directorate's senior investigators, the people who lead a case once an audit turns criminal. Creche-mates train among the Calyx Array's stations in interrogation, evidence and corporate law, and they often work hand in hand with Core Security Solutions. The 2335 purge took some of the line's best investigators, and Fairhavens have not forgotten it. Graduates are persistent, sharp-eyed and hard to intimidate. They follow a case wherever it leads, even when everyone around them would rather they stopped.",
        "short": "Fairhaven raises the Directorate's senior investigators, the people who lead a case once an audit turns criminal."
      },
      {
        "name": "Ennet",
        "band": "Medium",
        "home": "Calyx Array, Mercury orbit",
        "serves": "Helios Compliance Directorate (HCD)",
        "long": "Ennet raises the Directorate's forensic accountants, the investigators who trace money through front companies, shell subsidiaries and quietly altered ledgers. Creche-mates grow up in the Calyx Array learning to see the shape of a fraud in a column of numbers. When a Fairhaven leads a case, an Ennet is usually the one who proves it. Graduates are quiet, tireless and more comfortable with data than with people. Some of the line were sent to the Calyx Penitentiary after 2335, and Ennets remember that loyalty to the truth has a price.",
        "short": "Ennet raises the Directorate's forensic accountants, the investigators who trace money through front companies, shell subsidiaries and quietly altered ledgers."
      },
      {
        "name": "Hartington",
        "band": "Low",
        "home": "Glaucus Terrace, Triton Forge, Neptune",
        "serves": "Outer System Resource Conglomerate (OSRC), with liaison postings to Helios Deep Logistics (HDL)",
        "long": "Hartington runs the nitrogen and slurry lines that keep the League's habitats breathing and shielded. Creche-mates grow up beneath Triton's ice, beside the richest nitrogen and some of the best ammonia-water slurry in Sol, and learn to manage the Kuiper outfits who mine and refine it. Hartingtons also manage supplies from Titan and Callisto, and the League sells shielding slurry to anyone who can pay. Graduates are pragmatic and plain-spoken, and better than most Helios at reading the Kuiper. Mercury treats them as officers gone a little native until the air runs short.",
        "short": "Hartington runs the nitrogen and slurry lines that keep the League's habitats breathing and shielded."
      },
      {
        "name": "Kest",
        "band": "Low",
        "home": "Glaucus Terrace, Triton Forge, Neptune",
        "serves": "the Navy's own intelligence service under Helios Naval Command (HNC)",
        "long": "Kest raises officers for the Navy's own intelligence service, which tracks fleet movements and is kept separate from Core Security Solutions. Creche-mates grow up on Glaucus Terrace, the Helios residences beneath Triton's ice, far from Mercury, and learn to read patrol patterns, traffic and the ships of every power that passes through Neptune's crowded orbit. Kest officers process what the frontier sees. Graduates are watchful, secretive and rarely surprised. They have little standing at court and know a great deal more than the court suspects.",
        "short": "Kest raises officers for the Navy's own intelligence service, which tracks fleet movements and is kept separate from Core Security Solutions."
      },
      {
        "name": "Wycombe",
        "band": "Low",
        "home": "Calyx Array, Mercury orbit",
        "serves": "Helios Compliance Directorate (HCD)",
        "long": "Wycombe raises the Directorate's inspectors and junior investigators, the people who walk the decks, check the manifests and count the inventory against the books. Creche-mates train among the Calyx Array's stations and learn the procedures by heart. It is necessary, unglamorous work, and the line was hit hard in 2335, with Wycombes sent both to the Calyx Penitentiary and into exile in the Kuiper. Wycombe graduates are thorough, by-the-book and wary of anyone senior asking them to look the other way.",
        "short": "Wycombe raises the Directorate's inspectors and junior investigators, the people who walk the decks, check the manifests and count the inventory against the books."
      },
      {
        "name": "Whitcastle",
        "band": "Low",
        "home": "Calyx Array, Mercury orbit",
        "serves": "Helios Compliance Directorate (HCD)",
        "long": "Whitcastle raises the Directorate's clerks, archivists and records officers, the people who file every audit, keep every finding and know where every document is stored. Creche-mates grow up among the Calyx Array's stations as the quiet machinery of compliance. Whitcastle clerks are everywhere and rarely noticed, which suits a line that sees far more than it is credited with. After 2335, some were exiled to the Kuiper for knowing too much. Graduates are careful, unassuming and very good at remembering things other people would rather forget.",
        "short": "Whitcastle raises the Directorate's clerks, archivists and records officers, the people who file every audit, keep every finding and know where every document is stored."
      },
      {
        "name": "Harwick",
        "band": "Low",
        "home": "Amphitrite Hall, Triton Forge, Neptune",
        "serves": "Helios Naval Command (HNC) and the 9th Helios Frontier Fleet",
        "long": "Harwick is the naval-youth line, bred and raised at Amphitrite Hall, the League's creche facility on Triton, and tagged for service from birth. Officers who keep residences on Glaucus Terrace spend their leave mentoring Harwick youth, and many Harwicks go on to serve in the frontier fleet that guards Neptune and the Kuiper. They learn ship drill, damage control and discipline before they learn much else. Harwick graduates are hardy, loyal and unpretentious. They are a service pipeline rather than a Board nursery, and they take pride in being the ones who actually crew the ships.",
        "short": "Harwick is the naval-youth line, bred and raised at Amphitrite Hall, the League's creche facility on Triton, and tagged for service from birth."
      }
    ],
    "noCrecheNote": "Habitats with no creche of their own take the surname of the sending creche.",
    "allegianceNote": "Your Allegiance is still the corporation you choose."
  }
}
);
