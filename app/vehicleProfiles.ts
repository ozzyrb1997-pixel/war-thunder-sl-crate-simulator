// Generated from the official War Thunder Wiki vehicle lists on 2026-08-01.
// Run: node --experimental-strip-types work/generate-vehicle-profiles.mjs

export type VehicleProfile = {
  gameId: string;
  name: string;
  country: string;
  rank: string;
  role: string;
  premium: boolean;
  status: "standard" | "premium" | "squadron";
  battleRating: { arcade: number | null; realistic: number | null; simulator: number | null };
  imageUrl: string;
  wikiUrl: string;
};

export const vehicleProfiles: Record<string, VehicleProfile> = {
  "38 cm sturmmorser": {
    "gameId": "germ_sturmmorser_sturmtiger",
    "name": "38 cm Sturmmörser",
    "normalized": "38 cm sturmmorser",
    "country": "Germany",
    "rank": "IV",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5,
      "realistic": 4.7,
      "simulator": 5.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_sturmmorser_sturmtiger.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_sturmmorser_sturmtiger"
  },
  "a 26c 45": {
    "gameId": "a-26c",
    "name": "A-26C-45",
    "normalized": "a 26c 45",
    "country": "USA",
    "rank": "IV",
    "role": "Bomber",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/a-26c.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/a-26c"
  },
  "a 7k": {
    "gameId": "a_7k",
    "name": "A-7K",
    "normalized": "a 7k",
    "country": "USA",
    "rank": "VII",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10.7,
      "realistic": 10,
      "simulator": 9.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/a_7k.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/a_7k"
  },
  "a c i": {
    "gameId": "uk_ac1_sentinel",
    "name": "A.C.I",
    "normalized": "a c i",
    "country": "Great Britain",
    "rank": "II",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2,
      "simulator": 2
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_ac1_sentinel.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_ac1_sentinel"
  },
  "a13 mk ii 1939": {
    "gameId": "uk_a_13_mk2_1939",
    "name": "A13 Mk II 1939",
    "normalized": "a13 mk ii 1939",
    "country": "Great Britain",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_a_13_mk2_1939.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_a_13_mk2_1939"
  },
  "a7v": {
    "gameId": "germ_a7v",
    "name": "A7V",
    "normalized": "a7v",
    "country": "Germany",
    "rank": "I",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_a7v.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_a7v"
  },
  "aec mk ii": {
    "gameId": "uk_armored_car_aec_mk_2",
    "name": "AEC Mk II",
    "normalized": "aec mk ii",
    "country": "Great Britain",
    "rank": "II",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2.3,
      "simulator": 2.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_armored_car_aec_mk_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_armored_car_aec_mk_2"
  },
  "ags": {
    "gameId": "us_ags_teledyne",
    "name": "AGS",
    "normalized": "ags",
    "country": "USA",
    "rank": "VII",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 11,
      "realistic": 11,
      "simulator": 11
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_ags_teledyne.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_ags_teledyne"
  },
  "alcione": {
    "gameId": "it_albatros_class_f544",
    "name": "Alcione",
    "normalized": "alcione",
    "country": "Italy",
    "rank": "V",
    "role": "Frigate",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_albatros_class_f544.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_albatros_class_f544"
  },
  "alecto i": {
    "gameId": "uk_alecto_mk_1",
    "name": "Alecto I",
    "normalized": "alecto i",
    "country": "Great Britain",
    "rank": "I",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.7,
      "simulator": 0.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_alecto_mk_1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_alecto_mk_1"
  },
  "amd 35 sa35": {
    "gameId": "fr_amd_35_sa35",
    "name": "AMD.35 (SA35)",
    "normalized": "amd 35 sa35",
    "country": "France",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.7,
      "simulator": 0.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_amd_35_sa35.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_amd_35_sa35"
  },
  "amiens": {
    "gameId": "fr_arras_class_amiens",
    "name": "Amiens",
    "normalized": "amiens",
    "country": "France",
    "rank": "III",
    "role": "Heavy boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_arras_class_amiens.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_arras_class_amiens"
  },
  "amx 50 to90 930": {
    "gameId": "fr_amx_50_1950",
    "name": "AMX-50 (TO90/930)",
    "normalized": "amx 50 to90 930",
    "country": "France",
    "rank": "V",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 7,
      "realistic": 7,
      "simulator": 7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_amx_50_1950.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_amx_50_1950"
  },
  "amx 50 surblinde": {
    "gameId": "fr_amx_50_surblinde",
    "name": "AMX-50 Surblindé",
    "normalized": "amx 50 surblinde",
    "country": "France",
    "rank": "V",
    "role": "Heavy tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.7,
      "realistic": 6.7,
      "simulator": 6.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_amx_50_surblinde.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_amx_50_surblinde"
  },
  "ar 196 a 3": {
    "gameId": "arado-196a-3",
    "name": "Ar 196 A-3",
    "normalized": "ar 196 a 3",
    "country": "Germany",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.3,
      "simulator": 0.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/arado-196a-3.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/arado-196a-3"
  },
  "au 1": {
    "gameId": "f4u-6_au-1",
    "name": "AU-1",
    "normalized": "au 1",
    "country": "USA",
    "rank": "IV",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f4u-6_au-1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f4u-6_au-1"
  },
  "aubl 74 hvg": {
    "gameId": "it_aubl_74_60_70m",
    "name": "AUBL/74 HVG",
    "normalized": "aubl 74 hvg",
    "country": "Italy",
    "rank": "V",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 7,
      "realistic": 7,
      "simulator": 7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_aubl_74_60_70m.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_aubl_74_60_70m"
  },
  "ba 11": {
    "gameId": "ussr_ba_11",
    "name": "BA-11",
    "normalized": "ba 11",
    "country": "USSR",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_ba_11.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_ba_11"
  },
  "beutepanzer iv": {
    "gameId": "germ_beutepanzer_mk_iv",
    "name": "Beutepanzer IV",
    "normalized": "beutepanzer iv",
    "country": "Germany",
    "rank": "I",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_beutepanzer_mk_iv.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_beutepanzer_mk_iv"
  },
  "bf 109 f 4": {
    "gameId": "bf-109f-4_hungary",
    "name": "◔Bf 109 F-4",
    "normalized": "bf 109 f 4",
    "country": "Italy",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/bf-109f-4_hungary.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/bf-109f-4_hungary"
  },
  "bf 110 c 6": {
    "gameId": "bf-110c-6",
    "name": "Bf 110 C-6",
    "normalized": "bf 110 c 6",
    "country": "Germany",
    "rank": "II",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": 2
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/bf-110c-6.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/bf-110c-6"
  },
  "bi": {
    "gameId": "bi",
    "name": "BI",
    "normalized": "bi",
    "country": "USSR",
    "rank": "V",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 6,
      "simulator": 5.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/bi.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/bi"
  },
  "bm 31 12": {
    "gameId": "ussr_bm_31_12",
    "name": "BM-31-12",
    "normalized": "bm 31 12",
    "country": "USSR",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_bm_31_12.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_bm_31_12"
  },
  "bmd 4": {
    "gameId": "ussr_bmd_4",
    "name": "BMD-4",
    "normalized": "bmd 4",
    "country": "USSR",
    "rank": "VI",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.3,
      "realistic": 8.7,
      "simulator": 8.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_bmd_4.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_bmd_4"
  },
  "bong s p 38j 15": {
    "gameId": "p-38j_marge",
    "name": "Bong&#039;s P-38J-15",
    "normalized": "bong 039 s p 38j 15",
    "country": "USA",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3.3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-38j_marge.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-38j_marge"
  },
  "bt 7a f 32": {
    "gameId": "ussr_bt_7a_f32",
    "name": "BT-7A (F-32)",
    "normalized": "bt 7a f 32",
    "country": "USSR",
    "rank": "II",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_bt_7a_f32.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_bt_7a_f32"
  },
  "buccaneer s 1": {
    "gameId": "buccaneer_s1",
    "name": "Buccaneer S.1",
    "normalized": "buccaneer s 1",
    "country": "Great Britain",
    "rank": "VI",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.7,
      "realistic": 7.7,
      "simulator": 8
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/buccaneer_s1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/buccaneer_s1"
  },
  "bussard": {
    "gameId": "germ_type143_bussard",
    "name": "Bussard",
    "normalized": "bussard",
    "country": "Germany",
    "rank": "V",
    "role": "Heavy boat",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_type143_bussard.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_type143_bussard"
  },
  "c 202d": {
    "gameId": "mc-202_d",
    "name": "C. 202D",
    "normalized": "c 202d",
    "country": "Italy",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mc-202_d.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mc-202_d"
  },
  "c2a1": {
    "gameId": "germ_leopard_c2_mexas",
    "name": "C2A1",
    "normalized": "c2a1",
    "country": "Germany",
    "rank": "VI",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.3,
      "realistic": 8.3,
      "simulator": 8.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_leopard_c2_mexas.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_leopard_c2_mexas"
  },
  "ccvl": {
    "gameId": "us_ccvl",
    "name": "CCVL",
    "normalized": "ccvl",
    "country": "USA",
    "rank": "VII",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.7,
      "realistic": 9,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_ccvl.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_ccvl"
  },
  "centurion mk 2": {
    "gameId": "uk_centurion_mk_2",
    "name": "Centurion Mk.2",
    "normalized": "centurion mk 2",
    "country": "Great Britain",
    "rank": "IV",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_centurion_mk_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_centurion_mk_2"
  },
  "centurion mk 5 1": {
    "gameId": "uk_centurion_mk_5_raac",
    "name": "Centurion Mk.5/1",
    "normalized": "centurion mk 5 1",
    "country": "Great Britain",
    "rank": "V",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 6.7,
      "realistic": 6.7,
      "simulator": 6.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_centurion_mk_5_raac.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_centurion_mk_5_raac"
  },
  "churchill avre petard": {
    "gameId": "uk_churchill_avre",
    "name": "Churchill AVRE Petard",
    "normalized": "churchill avre petard",
    "country": "Great Britain",
    "rank": "II",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_churchill_avre.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_churchill_avre"
  },
  "class 3 p": {
    "gameId": "germ_th_800_bismark",
    "name": "Class 3 (P)",
    "normalized": "class 3 p",
    "country": "Germany",
    "rank": "VI",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8,
      "realistic": 8,
      "simulator": 8
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_th_800_bismark.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_th_800_bismark"
  },
  "comet i iron duke iv": {
    "gameId": "uk_a_34_comet_iron_duke",
    "name": "Comet I &quot;Iron Duke IV&quot;",
    "normalized": "comet i quot iron duke iv quot",
    "country": "Great Britain",
    "rank": "III",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4,
      "realistic": 4.3,
      "simulator": 4.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_a_34_comet_iron_duke.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_a_34_comet_iron_duke"
  },
  "ct cv 105hp": {
    "gameId": "sw_patria_amv_ctcv_105",
    "name": "CT-CV 105HP",
    "normalized": "ct cv 105hp",
    "country": "Sweden",
    "rank": "VII",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.7,
      "realistic": 9,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/sw_patria_amv_ctcv_105.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/sw_patria_amv_ctcv_105"
  },
  "d 371 h s 9": {
    "gameId": "d_371_hs9",
    "name": "D.371 H.S.9",
    "normalized": "d 371 h s 9",
    "country": "France",
    "rank": "I",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/d_371_hs9.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/d_371_hs9"
  },
  "db 7": {
    "gameId": "db_7",
    "name": "▄DB-7",
    "normalized": "db 7",
    "country": "Great Britain",
    "rank": "II",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/db_7.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/db_7"
  },
  "e b r 1954": {
    "gameId": "fr_panhard_ebr_1954",
    "name": "E.B.R. (1954)",
    "normalized": "e b r 1954",
    "country": "France",
    "rank": "IV",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 6,
      "realistic": 6,
      "simulator": 6
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_panhard_ebr_1954.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_panhard_ebr_1954"
  },
  "elefant": {
    "gameId": "germ_panzerjager_tiger_p_elefant",
    "name": "Elefant",
    "normalized": "elefant",
    "country": "Germany",
    "rank": "IV",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 6,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_panzerjager_tiger_p_elefant.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_panzerjager_tiger_p_elefant"
  },
  "eremin s yak 3 e": {
    "gameId": "yak-3_eremin",
    "name": "Eremin&#039;s Yak-3(e)",
    "normalized": "eremin 039 s yak 3 e",
    "country": "USSR",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/yak-3_eremin.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/yak-3_eremin"
  },
  "ersatz m10": {
    "gameId": "germ_pzkpfw_v_ersatz_m10",
    "name": "Ersatz M10",
    "normalized": "ersatz m10",
    "country": "Germany",
    "rank": "IV",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5,
      "realistic": 5,
      "simulator": 5
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_pzkpfw_v_ersatz_m10.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_pzkpfw_v_ersatz_m10"
  },
  "excelsior": {
    "gameId": "uk_a_33_excelsior",
    "name": "Excelsior",
    "normalized": "excelsior",
    "country": "Great Britain",
    "rank": "III",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_a_33_excelsior.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_a_33_excelsior"
  },
  "f 100f": {
    "gameId": "f_100f_china",
    "name": "␗F-100F",
    "normalized": "f 100f",
    "country": "China",
    "rank": "VI",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.3,
      "realistic": 8.3,
      "simulator": 8.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f_100f_china.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f_100f_china"
  },
  "f 14a iriaf": {
    "gameId": "f_14a_iriaf",
    "name": "▄F-14A IRIAF",
    "normalized": "f 14a iriaf",
    "country": "USA",
    "rank": "VIII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 11.7,
      "realistic": 12.3,
      "simulator": 12
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f_14a_iriaf.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f_14a_iriaf"
  },
  "f 4f early": {
    "gameId": "f-4f",
    "name": "◄F-4F Early",
    "normalized": "f 4f early",
    "country": "Germany",
    "rank": "VII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.7,
      "realistic": 9.7,
      "simulator": 9.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f-4f.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f-4f"
  },
  "f 5a": {
    "gameId": "f-5a",
    "name": "F-5A",
    "normalized": "f 5a",
    "country": "USA",
    "rank": "VII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.3,
      "realistic": 9.7,
      "simulator": 9.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f-5a.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f-5a"
  },
  "f 5a g": {
    "gameId": "saab_j35a",
    "name": "J35A",
    "normalized": "j35a",
    "country": "Sweden",
    "rank": "VI",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 8,
      "realistic": 8.3,
      "simulator": 8.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/saab_j35a.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/saab_j35a"
  },
  "f 6c 10 na": {
    "gameId": "p-51c-10_france",
    "name": "F-6C-10-NA",
    "normalized": "f 6c 10 na",
    "country": "France",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-51c-10_france.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-51c-10_france"
  },
  "f11f 1": {
    "gameId": "f11f_1_late",
    "name": "F11F-1",
    "normalized": "f11f 1",
    "country": "USA",
    "rank": "VI",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8,
      "realistic": 8,
      "simulator": 8
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f11f_1_late.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f11f_1_late"
  },
  "f4d 1": {
    "gameId": "f4d_1",
    "name": "F4D-1",
    "normalized": "f4d 1",
    "country": "USA",
    "rank": "VI",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.3,
      "realistic": 8,
      "simulator": 8.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f4d_1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f4d_1"
  },
  "f7f 3": {
    "gameId": "f7f3",
    "name": "F7F-3",
    "normalized": "f7f 3",
    "country": "USA",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.3,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f7f3.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f7f3"
  },
  "firos 6": {
    "gameId": "it_fiat_6614_firos",
    "name": "FIROS 6",
    "normalized": "firos 6",
    "country": "Italy",
    "rank": "V",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.7,
      "realistic": 6.7,
      "simulator": 6.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_fiat_6614_firos.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_fiat_6614_firos"
  },
  "fj 4b vmf 232": {
    "gameId": "fj_4b_agm_12b",
    "name": "FJ-4B VMF-232",
    "normalized": "fj 4b vmf 232",
    "country": "USA",
    "rank": "VI",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8,
      "realistic": 7.7,
      "simulator": 8
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fj_4b_agm_12b.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fj_4b_agm_12b"
  },
  "freccia p 493": {
    "gameId": "it_p493_freccia",
    "name": "Freccia P-493",
    "normalized": "freccia p 493",
    "country": "Italy",
    "rank": "IV",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_p493_freccia.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_p493_freccia"
  },
  "fv4030 3": {
    "gameId": "uk_shir_2",
    "name": "FV4030/3",
    "normalized": "fv4030 3",
    "country": "Great Britain",
    "rank": "VI",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9,
      "realistic": 9,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_shir_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_shir_2"
  },
  "fw 189 a 1": {
    "gameId": "fw-189a-1",
    "name": "Fw 189 A-1",
    "normalized": "fw 189 a 1",
    "country": "Germany",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1.3,
      "simulator": 0.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fw-189a-1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fw-189a-1"
  },
  "fw 190 c": {
    "gameId": "fw-190c",
    "name": "Fw 190 C",
    "normalized": "fw 190 c",
    "country": "Germany",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4,
      "simulator": 4
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fw-190c.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fw-190c"
  },
  "garford": {
    "gameId": "ussr_garford_putilov",
    "name": "Garford",
    "normalized": "garford",
    "country": "USSR",
    "rank": "I",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_garford_putilov.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_garford_putilov"
  },
  "garford beute": {
    "gameId": "germ_garford_putilov",
    "name": "Garford-Beute",
    "normalized": "garford beute",
    "country": "Germany",
    "rank": "I",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_garford_putilov.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_garford_putilov"
  },
  "grant i": {
    "gameId": "uk_mk1_grant",
    "name": "Grant I",
    "normalized": "grant i",
    "country": "Great Britain",
    "rank": "II",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_mk1_grant.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_mk1_grant"
  },
  "h 34": {
    "gameId": "h_34",
    "name": "H-34",
    "normalized": "h 34",
    "country": "USA",
    "rank": "V",
    "role": "Attack helicopter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 7,
      "realistic": 7,
      "simulator": 7.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/h_34.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/h_34"
  },
  "h p 12": {
    "gameId": "hp_12",
    "name": "H.P.12",
    "normalized": "h p 12",
    "country": "Great Britain",
    "rank": "I",
    "role": "Bomber",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/hp_12.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/hp_12"
  },
  "hawk h 75a 2": {
    "gameId": "h-75a-2_finland",
    "name": "▀Hawk H-75A-2",
    "normalized": "hawk h 75a 2",
    "country": "Germany",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/h-75a-2_finland.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/h-75a-2_finland"
  },
  "he 51 b 2 h": {
    "gameId": "he51b_2w",
    "name": "He 51 B-2/H",
    "normalized": "he 51 b 2 h",
    "country": "Germany",
    "rank": "I",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/he51b_2w.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/he51b_2w"
  },
  "hms cadiz": {
    "gameId": "uk_destroyer_battle_cadiz",
    "name": "HMS Cadiz",
    "normalized": "hms cadiz",
    "country": "Great Britain",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_destroyer_battle_cadiz.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_destroyer_battle_cadiz"
  },
  "hms mohawk": {
    "gameId": "uk_destroyer_tribal_mohawk",
    "name": "HMS Mohawk",
    "normalized": "hms mohawk",
    "country": "Great Britain",
    "rank": "II",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_destroyer_tribal_mohawk.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_destroyer_tribal_mohawk"
  },
  "hms renown": {
    "gameId": "uk_battlecruiser_renown",
    "name": "HMS Renown",
    "normalized": "hms renown",
    "country": "Great Britain",
    "rank": "V",
    "role": "Battlecruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6,
      "realistic": 6,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_battlecruiser_renown.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_battlecruiser_renown"
  },
  "hms spey": {
    "gameId": "uk_frigate_river",
    "name": "HMS Spey",
    "normalized": "hms spey",
    "country": "Great Britain",
    "rank": "IV",
    "role": "Frigate",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_frigate_river.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_frigate_river"
  },
  "hms tiger": {
    "gameId": "uk_cruiser_tiger",
    "name": "HMS Tiger",
    "normalized": "hms tiger",
    "country": "Great Britain",
    "rank": "V",
    "role": "Light cruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5,
      "realistic": 5,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_cruiser_tiger.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_cruiser_tiger"
  },
  "i 180s": {
    "gameId": "i_180",
    "name": "I-180S",
    "normalized": "i 180s",
    "country": "USSR",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": 2
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/i_180.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/i_180"
  },
  "i 29": {
    "gameId": "i_29",
    "name": "I-29",
    "normalized": "i 29",
    "country": "USSR",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 2,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/i_29.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/i_29"
  },
  "i 301": {
    "gameId": "lagg-i-301",
    "name": "I-301",
    "normalized": "i 301",
    "country": "USSR",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 2,
      "simulator": 2
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/lagg-i-301.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/lagg-i-301"
  },
  "ijn haruna": {
    "gameId": "jp_battlecruiser_haruna",
    "name": "IJN Haruna",
    "normalized": "ijn haruna",
    "country": "Japan",
    "rank": "V",
    "role": "Battleship",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.3,
      "realistic": 6.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_battlecruiser_haruna.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_battlecruiser_haruna"
  },
  "ijn hayanami": {
    "gameId": "jp_destroyer_hayanami",
    "name": "IJN Hayanami",
    "normalized": "ijn hayanami",
    "country": "Japan",
    "rank": "II",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_destroyer_hayanami.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_destroyer_hayanami"
  },
  "ijn kirishima": {
    "gameId": "jp_battlecruiser_kirishima",
    "name": "IJN Kirishima",
    "normalized": "ijn kirishima",
    "country": "Japan",
    "rank": "V",
    "role": "Battleship",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.3,
      "realistic": 6.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_battlecruiser_kirishima.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_battlecruiser_kirishima"
  },
  "ijn kurama": {
    "gameId": "jp_armoredcruiser_kurama",
    "name": "IJN Kurama",
    "normalized": "ijn kurama",
    "country": "Japan",
    "rank": "V",
    "role": "Battlecruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_armoredcruiser_kurama.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_armoredcruiser_kurama"
  },
  "ijn yuudachi": {
    "gameId": "jp_destroyer_yuudachi",
    "name": "IJN Yuudachi",
    "normalized": "ijn yuudachi",
    "country": "Japan",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_destroyer_yuudachi.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_destroyer_yuudachi"
  },
  "ikv 73": {
    "gameId": "sw_ikv_73",
    "name": "Ikv 73",
    "normalized": "ikv 73",
    "country": "Sweden",
    "rank": "II",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/sw_ikv_73.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/sw_ikv_73"
  },
  "il 2 m 82": {
    "gameId": "il_2_m82",
    "name": "IL-2 M-82",
    "normalized": "il 2 m 82",
    "country": "USSR",
    "rank": "II",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/il_2_m82.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/il_2_m82"
  },
  "il 8 1944": {
    "gameId": "il_8_1944",
    "name": "IL-8 (1944)",
    "normalized": "il 8 1944",
    "country": "USSR",
    "rank": "III",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": 2.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/il_8_1944.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/il_8_1944"
  },
  "is 2 no 321": {
    "gameId": "ussr_is_2_1944_321",
    "name": "IS-2 No.321",
    "normalized": "is 2 no 321",
    "country": "USSR",
    "rank": "IV",
    "role": "Heavy tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_is_2_1944_321.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_is_2_1944_321"
  },
  "is 7": {
    "gameId": "ussr_is_7",
    "name": "IS-7",
    "normalized": "is 7",
    "country": "USSR",
    "rank": "VI",
    "role": "Heavy tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 7.3,
      "realistic": 7.3,
      "simulator": 7.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_is_7.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_is_7"
  },
  "itp m 1": {
    "gameId": "itp_m1",
    "name": "ITP (M-1)",
    "normalized": "itp m 1",
    "country": "USSR",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3,
      "simulator": 2.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/itp_m1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/itp_m1"
  },
  "j26 david": {
    "gameId": "p-51b_7_sweden",
    "name": "J26 David",
    "normalized": "j26 david",
    "country": "Sweden",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-51b_7_sweden.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-51b_7_sweden"
  },
  "j6k1": {
    "gameId": "j6k1",
    "name": "J6K1",
    "normalized": "j6k1",
    "country": "Japan",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.3,
      "realistic": 5.7,
      "simulator": 5.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/j6k1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/j6k1"
  },
  "j9 early": {
    "gameId": "j9_early",
    "name": "J9 Early",
    "normalized": "j9 early",
    "country": "Sweden",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/j9_early.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/j9_early"
  },
  "jaguar": {
    "gameId": "germ_destroyer_class1924_jaguar1941",
    "name": "Jaguar",
    "normalized": "jaguar",
    "country": "Germany",
    "rank": "II",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_destroyer_class1924_jaguar1941.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_destroyer_class1924_jaguar1941"
  },
  "jaguar e": {
    "gameId": "jaguar_e",
    "name": "Jaguar E",
    "normalized": "jaguar e",
    "country": "France",
    "rank": "VII",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.3,
      "realistic": 9.7,
      "simulator": 9.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jaguar_e.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jaguar_e"
  },
  "jaguar is": {
    "gameId": "jaguar_is",
    "name": "Jaguar IS",
    "normalized": "jaguar is",
    "country": "Great Britain",
    "rank": "VII",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10,
      "realistic": 10.3,
      "simulator": 10.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jaguar_is.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jaguar_is"
  },
  "jds yugure dd 184": {
    "gameId": "jp_destroyer_yugure",
    "name": "JDS Yūgure (DD-184)",
    "normalized": "jds yugure dd 184",
    "country": "Japan",
    "rank": "II",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_destroyer_yugure.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_destroyer_yugure"
  },
  "ju 388 j": {
    "gameId": "ju-388j",
    "name": "Ju 388 J",
    "normalized": "ju 388 j",
    "country": "Germany",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ju-388j.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ju-388j"
  },
  "ka chi": {
    "gameId": "jp_type_3_ka_chi",
    "name": "Ka-Chi",
    "normalized": "ka chi",
    "country": "Japan",
    "rank": "I",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_type_3_ka_chi.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_type_3_ka_chi"
  },
  "kfir c 10": {
    "gameId": "kfir_c10_colombia",
    "name": "◡Kfir C.10",
    "normalized": "kfir c 10",
    "country": "Israel",
    "rank": "VIII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 12,
      "realistic": 12.3,
      "simulator": 12
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/kfir_c10_colombia.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/kfir_c10_colombia"
  },
  "kfir c 2": {
    "gameId": "kfir_c2",
    "name": "Kfir C.2",
    "normalized": "kfir c 2",
    "country": "Israel",
    "rank": "VII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10.3,
      "realistic": 10.7,
      "simulator": 10.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/kfir_c2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/kfir_c2"
  },
  "ki 21 i hei": {
    "gameId": "ki_21_1hei",
    "name": "Ki-21-I Hei",
    "normalized": "ki 21 i hei",
    "country": "Japan",
    "rank": "II",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1,
      "simulator": 0.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ki_21_1hei.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ki_21_1hei"
  },
  "ki 48 ii otsu": {
    "gameId": "ki_48_2_otsu",
    "name": "Ki-48-II Otsu",
    "normalized": "ki 48 ii otsu",
    "country": "Japan",
    "rank": "II",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ki_48_2_otsu.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ki_48_2_otsu"
  },
  "ki 94 ii": {
    "gameId": "ki_94_2",
    "name": "Ki-94-II",
    "normalized": "ki 94 ii",
    "country": "Japan",
    "rank": "IV",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 5,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ki_94_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ki_94_2"
  },
  "kingcobra": {
    "gameId": "p-63c-5_kingcobra_animal_version",
    "name": "␠Kingcobra",
    "normalized": "kingcobra",
    "country": "USA",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-63c-5_kingcobra_animal_version.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-63c-5_kingcobra_animal_version"
  },
  "kungstiger": {
    "gameId": "sw_kungstiger",
    "name": "Kungstiger",
    "normalized": "kungstiger",
    "country": "Sweden",
    "rank": "IV",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/sw_kungstiger.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/sw_kungstiger"
  },
  "kv 2 1940": {
    "gameId": "ussr_kv_2_1940",
    "name": "KV-2 (1940)",
    "normalized": "kv 2 1940",
    "country": "USSR",
    "rank": "III",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": 2.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_kv_2_1940.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_kv_2_1940"
  },
  "kv 220": {
    "gameId": "ussr_kv_220",
    "name": "KV-220",
    "normalized": "kv 220",
    "country": "USSR",
    "rank": "IV",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.3,
      "realistic": 5,
      "simulator": 5
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_kv_220.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_kv_220"
  },
  "kv 7 u 13": {
    "gameId": "ussr_kv_7_u13",
    "name": "KV-7 (U-13)",
    "normalized": "kv 7 u 13",
    "country": "USSR",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_kv_7_u13.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_kv_7_u13"
  },
  "kv ib": {
    "gameId": "germ_kv_1b_finland",
    "name": "▀KV-IB",
    "normalized": "kv ib",
    "country": "Germany",
    "rank": "III",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_kv_1b_finland.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_kv_1b_finland"
  },
  "lagg 3 23": {
    "gameId": "lagg-3-23",
    "name": "LaGG-3-23",
    "normalized": "lagg 3 23",
    "country": "USSR",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/lagg-3-23.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/lagg-3-23"
  },
  "late 298d": {
    "gameId": "late_298d",
    "name": "Late 298D",
    "normalized": "late 298d",
    "country": "France",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/late_298d.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/late_298d"
  },
  "le triomphant": {
    "gameId": "fr_destroyer_le_fantasque_class_le_triomphant",
    "name": "Le Triomphant",
    "normalized": "le triomphant",
    "country": "France",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_destroyer_le_fantasque_class_le_triomphant.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_destroyer_le_fantasque_class_le_triomphant"
  },
  "leningrad": {
    "gameId": "ussr_destroyer_leningrad",
    "name": "Leningrad",
    "normalized": "leningrad",
    "country": "USSR",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_destroyer_leningrad.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_destroyer_leningrad"
  },
  "leopard 2av": {
    "gameId": "germ_leopard_2av",
    "name": "Leopard 2AV",
    "normalized": "leopard 2av",
    "country": "Germany",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.3,
      "realistic": 9.3,
      "simulator": 9.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_leopard_2av.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_leopard_2av"
  },
  "lorraine 155 mle 50": {
    "gameId": "fr_lorraine_155",
    "name": "Lorraine 155 Mle.50",
    "normalized": "lorraine 155 mle 50",
    "country": "France",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_lorraine_155.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_lorraine_155"
  },
  "losat": {
    "gameId": "us_losat_ccv",
    "name": "LOSAT",
    "normalized": "losat",
    "country": "USA",
    "rank": "VII",
    "role": "Tank destroyer",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9,
      "realistic": 9,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_losat_ccv.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_losat_ccv"
  },
  "lubeck": {
    "gameId": "germ_frigate_koln_lubeck",
    "name": "Lübeck",
    "normalized": "lubeck",
    "country": "Germany",
    "rank": "IV",
    "role": "Frigate",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_frigate_koln_lubeck.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_frigate_koln_lubeck"
  },
  "lvt a 4": {
    "gameId": "us_lvt_a_4",
    "name": "LVT(A)(4)",
    "normalized": "lvt a 4",
    "country": "USA",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_lvt_a_4.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_lvt_a_4"
  },
  "lvt a 4 zis 2": {
    "gameId": "us_lvt_4_zis_2",
    "name": "▃LVT(A)(4) (ZIS-2)",
    "normalized": "lvt a 4 zis 2",
    "country": "USA",
    "rank": "II",
    "role": "Tank destroyer",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_lvt_4_zis_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_lvt_4_zis_2"
  },
  "m b 151c 1": {
    "gameId": "mb_151c1",
    "name": "M.B.151C.1",
    "normalized": "m b 151c 1",
    "country": "France",
    "rank": "I",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.7,
      "simulator": 0.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mb_151c1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mb_151c1"
  },
  "m b 152c1": {
    "gameId": "mb_152c1",
    "name": "M.B.152C1",
    "normalized": "m b 152c1",
    "country": "France",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mb_152c1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mb_152c1"
  },
  "m46": {
    "gameId": "fr_m46_patton",
    "name": "▄M46",
    "normalized": "m46",
    "country": "France",
    "rank": "IV",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 6,
      "realistic": 6,
      "simulator": 6
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_m46_patton.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_m46_patton"
  },
  "m551 76": {
    "gameId": "us_m551_76",
    "name": "M551(76)",
    "normalized": "m551 76",
    "country": "USA",
    "rank": "IV",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 6,
      "simulator": 6
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_m551_76.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_m551_76"
  },
  "m60 ambt": {
    "gameId": "us_m60a3_slep",
    "name": "M60 AMBT",
    "normalized": "m60 ambt",
    "country": "USA",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9,
      "realistic": 9,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_m60a3_slep.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_m60a3_slep"
  },
  "m64": {
    "gameId": "cn_type_64",
    "name": "M64",
    "normalized": "m64",
    "country": "China",
    "rank": "IV",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 5,
      "simulator": 5
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/cn_type_64.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/cn_type_64"
  },
  "m6a2e1": {
    "gameId": "us_m6a2e1",
    "name": "M6A2E1",
    "normalized": "m6a2e1",
    "country": "USA",
    "rank": "IV",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_m6a2e1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_m6a2e1"
  },
  "m8 lac": {
    "gameId": "us_m8_greyhound",
    "name": "M8 LAC",
    "normalized": "m8 lac",
    "country": "USA",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_m8_greyhound.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_m8_greyhound"
  },
  "m8a1 gmc": {
    "gameId": "us_m8a1",
    "name": "M8A1 GMC",
    "normalized": "m8a1 gmc",
    "country": "USA",
    "rank": "II",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_m8a1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_m8a1"
  },
  "mark v": {
    "gameId": "uk_mark_v",
    "name": "Mark V",
    "normalized": "mark v",
    "country": "Great Britain",
    "rank": "I",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_mark_v.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_mark_v"
  },
  "martlet mk iv": {
    "gameId": "f4f-4_martlet_mk4",
    "name": "▄Martlet Mk IV",
    "normalized": "martlet mk iv",
    "country": "Great Britain",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 1.7,
      "simulator": 2
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/f4f-4_martlet_mk4.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/f4f-4_martlet_mk4"
  },
  "maxim gorky": {
    "gameId": "ussr_cruiser_maxim_gorky",
    "name": "Maxim Gorky",
    "normalized": "maxim gorky",
    "country": "USSR",
    "rank": "V",
    "role": "Light cruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_cruiser_maxim_gorky.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_cruiser_maxim_gorky"
  },
  "mbk 161 early": {
    "gameId": "ussr_mbk_161_1943",
    "name": "MBK-161 early",
    "normalized": "mbk 161 early",
    "country": "USSR",
    "rank": "III",
    "role": "Heavy boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_mbk_161_1943.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_mbk_161_1943"
  },
  "mbr 2 m 34": {
    "gameId": "mbr-2",
    "name": "MBR-2-M-34",
    "normalized": "mbr 2 m 34",
    "country": "USSR",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mbr-2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mbr-2"
  },
  "me 262 a 2a": {
    "gameId": "me-262a-2a",
    "name": "Me 262 A-2a",
    "normalized": "me 262 a 2a",
    "country": "Germany",
    "rank": "V",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/me-262a-2a.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/me-262a-2a"
  },
  "merkava mk 1": {
    "gameId": "us_merkava_mk_1",
    "name": "▃Merkava Mk.1",
    "normalized": "merkava mk 1",
    "country": "USA",
    "rank": "VI",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.3,
      "realistic": 8.3,
      "simulator": 8.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_merkava_mk_1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_merkava_mk_1"
  },
  "merkava mk 2b": {
    "gameId": "us_merkava_mk_2b_late",
    "name": "▃Merkava Mk.2B",
    "normalized": "merkava mk 2b",
    "country": "USA",
    "rank": "VI",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.7,
      "realistic": 8.7,
      "simulator": 8.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_merkava_mk_2b_late.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_merkava_mk_2b_late"
  },
  "merkava mk 3d": {
    "gameId": "us_merkava_mk_3d",
    "name": "▃Merkava Mk.3D",
    "normalized": "merkava mk 3d",
    "country": "USA",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10.3,
      "realistic": 10.3,
      "simulator": 10.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_merkava_mk_3d.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_merkava_mk_3d"
  },
  "meteor fr 9": {
    "gameId": "meteor_frmk9_iaf",
    "name": "Meteor FR.9",
    "normalized": "meteor fr 9",
    "country": "Israel",
    "rank": "V",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.7,
      "realistic": 7,
      "simulator": 7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/meteor_frmk9_iaf.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/meteor_frmk9_iaf"
  },
  "mig 21pfm": {
    "gameId": "mig-21_pfm",
    "name": "MiG-21PFM",
    "normalized": "mig 21pfm",
    "country": "USSR",
    "rank": "VI",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 7.7,
      "realistic": 8.3,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mig-21_pfm.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mig-21_pfm"
  },
  "mig 23mf": {
    "gameId": "mig_23mf_germany",
    "name": "◊MiG-23MF",
    "normalized": "mig 23mf",
    "country": "Germany",
    "rank": "VII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10.3,
      "realistic": 10,
      "simulator": 10
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mig_23mf_germany.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mig_23mf_germany"
  },
  "mirage 2000c s4": {
    "gameId": "mirage_2000c_s4",
    "name": "Mirage 2000C-S4",
    "normalized": "mirage 2000c s4",
    "country": "France",
    "rank": "VIII",
    "role": "Fighter",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 11.3,
      "realistic": 11.3,
      "simulator": 11.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/mirage_2000c_s4.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/mirage_2000c_s4"
  },
  "mk ii matilda": {
    "gameId": "ussr_a_12_mk_2_matilda_2a_f96",
    "name": "▂MK-II &quot;Matilda&quot;",
    "normalized": "mk ii quot matilda quot",
    "country": "USSR",
    "rank": "II",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.3,
      "simulator": 2.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_a_12_mk_2_matilda_2a_f96.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_a_12_mk_2_matilda_2a_f96"
  },
  "mpk pr 122bis": {
    "gameId": "ussr_mpk_122bis",
    "name": "MPK Pr.122bis",
    "normalized": "mpk pr 122bis",
    "country": "USSR",
    "rank": "II",
    "role": "Heavy boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_mpk_122bis.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_mpk_122bis"
  },
  "mpk pr 201k": {
    "gameId": "ussr_mpk_201k",
    "name": "MPK Pr.201K",
    "normalized": "mpk pr 201k",
    "country": "USSR",
    "rank": "IV",
    "role": "Heavy boat",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_mpk_201k.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_mpk_201k"
  },
  "mtb 422": {
    "gameId": "uk_higgins_78ft_mtb422",
    "name": "MTB-422",
    "normalized": "mtb 422",
    "country": "Great Britain",
    "rank": "III",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_higgins_78ft_mtb422.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_higgins_78ft_mtb422"
  },
  "nc 900": {
    "gameId": "fw-190a-8_france",
    "name": "NC.900",
    "normalized": "nc 900",
    "country": "France",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": 4.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fw-190a-8_france.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fw-190a-8_france"
  },
  "object 279": {
    "gameId": "ussr_object_279",
    "name": "Object 279",
    "normalized": "object 279",
    "country": "USSR",
    "rank": "VI",
    "role": "Heavy tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8,
      "realistic": 8,
      "simulator": 8
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_object_279.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_object_279"
  },
  "object 292": {
    "gameId": "ussr_object_292",
    "name": "Object 292",
    "normalized": "object 292",
    "country": "USSR",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.7,
      "realistic": 9.7,
      "simulator": 9.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_object_292.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_object_292"
  },
  "p 39q 25": {
    "gameId": "p-39q_25_france",
    "name": "▄P-39Q-25",
    "normalized": "p 39q 25",
    "country": "France",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2.7,
      "simulator": 2.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-39q_25_france.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-39q_25_france"
  },
  "p 40c": {
    "gameId": "p-40c",
    "name": "P-40C",
    "normalized": "p 40c",
    "country": "USA",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-40c.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-40c"
  },
  "p 43a 1": {
    "gameId": "p-43a-1",
    "name": "P-43A-1",
    "normalized": "p 43a 1",
    "country": "USA",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-43a-1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-43a-1"
  },
  "p 51c 11 nt": {
    "gameId": "p-51c-11-nt_japan",
    "name": "▅P-51C-11-NT",
    "normalized": "p 51c 11 nt",
    "country": "Japan",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-51c-11-nt_japan.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-51c-11-nt_japan"
  },
  "p 59a": {
    "gameId": "p-59a",
    "name": "P-59A",
    "normalized": "p 59a",
    "country": "USA",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-59a.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-59a"
  },
  "p 63a 10": {
    "gameId": "p-63a-10_ussr",
    "name": "▂P-63A-10",
    "normalized": "p 63a 10",
    "country": "USSR",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-63a-10_ussr.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-63a-10_ussr"
  },
  "p 63c 5": {
    "gameId": "p-63c-5_ussr",
    "name": "▂P-63C-5",
    "normalized": "p 63c 5",
    "country": "USSR",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/p-63c-5_ussr.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/p-63c-5_ussr"
  },
  "pbil m 40": {
    "gameId": "sw_pbil_m40",
    "name": "Pbil m/40",
    "normalized": "pbil m 40",
    "country": "Sweden",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/sw_pbil_m40.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/sw_pbil_m40"
  },
  "pbm 3 mariner": {
    "gameId": "pbm_3",
    "name": "PBM-3 &quot;Mariner&quot;",
    "normalized": "pbm 3 quot mariner quot",
    "country": "USA",
    "rank": "II",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": 2
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/pbm_3.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/pbm_3"
  },
  "phong khong t 34": {
    "gameId": "ussr_type_65_aa",
    "name": "▂Phòng không T-34",
    "normalized": "phong khong t 34",
    "country": "USSR",
    "rank": "III",
    "role": "SPAA",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4,
      "simulator": 4
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_type_65_aa.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_type_65_aa"
  },
  "plz83 130": {
    "gameId": "cn_plz_83_130",
    "name": "PLZ83-130",
    "normalized": "plz83 130",
    "country": "China",
    "rank": "V",
    "role": "Tank destroyer",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.3,
      "realistic": 6.3,
      "simulator": 6.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/cn_plz_83_130.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/cn_plz_83_130"
  },
  "pr 183 bm 21": {
    "gameId": "ussr_pr_183_egypt_bm_21",
    "name": "Pr.183 BM-21",
    "normalized": "pr 183 bm 21",
    "country": "USSR",
    "rank": "III",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_pr_183_egypt_bm_21.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_pr_183_egypt_bm_21"
  },
  "pt 16 t14 mod": {
    "gameId": "germ_leopard_2_pt14",
    "name": "PT-16/T14 mod.",
    "normalized": "pt 16 t14 mod",
    "country": "Germany",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.7,
      "realistic": 10,
      "simulator": 10
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_leopard_2_pt14.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_leopard_2_pt14"
  },
  "pt 811": {
    "gameId": "us_pt811",
    "name": "PT-811",
    "normalized": "pt 811",
    "country": "USA",
    "rank": "IV",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_pt811.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_pt811"
  },
  "pv 2d": {
    "gameId": "pv_2d",
    "name": "PV-2D",
    "normalized": "pv 2d",
    "country": "USA",
    "rank": "III",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 2.7,
      "simulator": 2.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/pv_2d.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/pv_2d"
  },
  "pz sp wg p204 f kwk": {
    "gameId": "germ_amd_35_kwk",
    "name": "P204(f) KwK 38",
    "normalized": "p204 f kwk 38",
    "country": "Germany",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_amd_35_kwk.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_amd_35_kwk"
  },
  "p 2": {
    "gameId": "po-2m",
    "name": "Po-2M",
    "normalized": "po 2m",
    "country": "USSR",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/po-2m.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/po-2m"
  },
  "qf 3 7 ram": {
    "gameId": "uk_ram_90mm_aa",
    "name": "QF 3.7 Ram",
    "normalized": "qf 3 7 ram",
    "country": "Great Britain",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": 4.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_ram_90mm_aa.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_ram_90mm_aa"
  },
  "qn506": {
    "gameId": "cn_qn506",
    "name": "QN506",
    "normalized": "qn506",
    "country": "China",
    "rank": "VII",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9,
      "realistic": 9,
      "simulator": 9
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/cn_qn506.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/cn_qn506"
  },
  "rn aviere": {
    "gameId": "it_destroyer_soldati_serie1",
    "name": "RN Aviere",
    "normalized": "rn aviere",
    "country": "Italy",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_destroyer_soldati_serie1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_destroyer_soldati_serie1"
  },
  "ro 57 quadriarma": {
    "gameId": "ro_57_quadriarma",
    "name": "Ro.57 Quadriarma",
    "normalized": "ro 57 quadriarma",
    "country": "Italy",
    "rank": "II",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": 1.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ro_57_quadriarma.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ro_57_quadriarma"
  },
  "s 701": {
    "gameId": "germ_s_700_s_701",
    "name": "S-701",
    "normalized": "s 701",
    "country": "Germany",
    "rank": "III",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_s_700_s_701.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_s_700_s_701"
  },
  "sb2c 5": {
    "gameId": "sb2c_5_thailand",
    "name": "▄SB2C-5",
    "normalized": "sb2c 5",
    "country": "Japan",
    "rank": "III",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 2.7,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/sb2c_5_thailand.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/sb2c_5_thailand"
  },
  "sd kfz 234 1": {
    "gameId": "germ_sdkfz_234_1",
    "name": "Sd.Kfz.234/1",
    "normalized": "sd kfz 234 1",
    "country": "Germany",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_sdkfz_234_1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_sdkfz_234_1"
  },
  "sd kfz 234 3": {
    "gameId": "germ_sdkfz_234_3",
    "name": "Sd.Kfz.234/3",
    "normalized": "sd kfz 234 3",
    "country": "Germany",
    "rank": "I",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_sdkfz_234_3.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_sdkfz_234_3"
  },
  "sd kfz 234 4": {
    "gameId": "germ_sdkfz_234_4",
    "name": "Sd.Kfz.234/4",
    "normalized": "sd kfz 234 4",
    "country": "Germany",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": 3.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_sdkfz_234_4.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_sdkfz_234_4"
  },
  "sd kfz 251 10": {
    "gameId": "germ_sdkfz_251_10",
    "name": "Sd.Kfz.251/10",
    "normalized": "sd kfz 251 10",
    "country": "Germany",
    "rank": "I",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_sdkfz_251_10.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_sdkfz_251_10"
  },
  "sgb grey goose": {
    "gameId": "uk_sgb_309",
    "name": "SGB Grey Goose",
    "normalized": "sgb grey goose",
    "country": "Great Britain",
    "rank": "III",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_sgb_309.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_sgb_309"
  },
  "shcherbakov": {
    "gameId": "ussr_cruiser_shcherbakov",
    "name": "Shcherbakov",
    "normalized": "shcherbakov",
    "country": "USSR",
    "rank": "V",
    "role": "Light cruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5,
      "realistic": 5,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_cruiser_shcherbakov.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_cruiser_shcherbakov"
  },
  "sms baden": {
    "gameId": "germ_battleship_baden",
    "name": "SMS Baden",
    "normalized": "sms baden",
    "country": "Germany",
    "rank": "VI",
    "role": "Battleship",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6,
      "realistic": 6,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_battleship_baden.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_battleship_baden"
  },
  "sms ostfriesland": {
    "gameId": "germ_battleship_ostfriesland",
    "name": "SMS Ostfriesland",
    "normalized": "sms ostfriesland",
    "country": "Germany",
    "rank": "V",
    "role": "Battleship",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_battleship_ostfriesland.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_battleship_ostfriesland"
  },
  "spitfire f mk ixc": {
    "gameId": "spitfire_mk9c_4cannons",
    "name": "Spitfire F Mk IXc",
    "normalized": "spitfire f mk ixc",
    "country": "Great Britain",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4,
      "realistic": 3.7,
      "simulator": 3.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/spitfire_mk9c_4cannons.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/spitfire_mk9c_4cannons"
  },
  "spitfire mk ixc": {
    "gameId": "spitfire_ix_ussr",
    "name": "▂Spitfire Mk IXc",
    "normalized": "spitfire mk ixc",
    "country": "USSR",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 5,
      "simulator": 4
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/spitfire_ix_ussr.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/spitfire_ix_ussr"
  },
  "st chamond": {
    "gameId": "fr_saint_chamond",
    "name": "St-Chamond",
    "normalized": "st chamond",
    "country": "France",
    "rank": "I",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_saint_chamond.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_saint_chamond"
  },
  "strasbourg": {
    "gameId": "fr_battleship_strasbourg",
    "name": "Strasbourg",
    "normalized": "strasbourg",
    "country": "France",
    "rank": "VI",
    "role": "Battleship",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.3,
      "realistic": 6.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/fr_battleship_strasbourg.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/fr_battleship_strasbourg"
  },
  "su 25bm": {
    "gameId": "su_25_558arz",
    "name": "Su-25BM",
    "normalized": "su 25bm",
    "country": "USSR",
    "rank": "VII",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10.3,
      "realistic": 10,
      "simulator": 10.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/su_25_558arz.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/su_25_558arz"
  },
  "su 76d": {
    "gameId": "ussr_su_76d",
    "name": "SU-76D",
    "normalized": "su 76d",
    "country": "USSR",
    "rank": "II",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_su_76d.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_su_76d"
  },
  "su 76m 5th gv kav corps": {
    "gameId": "ussr_su_76m_5st_kav_corps",
    "name": "SU-76M (5th Gv.Kav.Corps)",
    "normalized": "su 76m 5th gv kav corps",
    "country": "USSR",
    "rank": "II",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_su_76m_5st_kav_corps.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_su_76m_5st_kav_corps"
  },
  "su 8": {
    "gameId": "su-8",
    "name": "Su-8",
    "normalized": "su 8",
    "country": "USSR",
    "rank": "IV",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.7,
      "realistic": 3.7,
      "simulator": 3.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/su-8.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/su-8"
  },
  "su 85a": {
    "gameId": "ussr_su_85a",
    "name": "SU-85A",
    "normalized": "su 85a",
    "country": "USSR",
    "rank": "II",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_su_85a.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_su_85a"
  },
  "swordfish mk ii": {
    "gameId": "swordfish_mk2",
    "name": "Swordfish Mk II",
    "normalized": "swordfish mk ii",
    "country": "Great Britain",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 1,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/swordfish_mk2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/swordfish_mk2"
  },
  "t 34 85 partisan": {
    "gameId": "ussr_t_34_85_zis_53_v80",
    "name": "T-34-85 &quot;Partisan&quot;",
    "normalized": "t 34 85 quot partisan quot",
    "country": "USSR",
    "rank": "III",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_t_34_85_zis_53_v80.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_t_34_85_zis_53_v80"
  },
  "t 44 fm": {
    "gameId": "ussr_t_44_po",
    "name": "T-44 (FM)",
    "normalized": "t 44 fm",
    "country": "USSR",
    "rank": "IV",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.3,
      "realistic": 5.3,
      "simulator": 5.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_t_44_po.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_t_44_po"
  },
  "t 72m2 moderna": {
    "gameId": "ussr_t_72m2_moderna",
    "name": "T-72M2 Moderna",
    "normalized": "t 72m2 moderna",
    "country": "USSR",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.7,
      "realistic": 9.7,
      "simulator": 9.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_t_72m2_moderna.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_t_72m2_moderna"
  },
  "t 80ud be": {
    "gameId": "cn_t_80ud_478be",
    "name": "T-80UD/BE",
    "normalized": "t 80ud be",
    "country": "China",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10,
      "realistic": 10,
      "simulator": 10
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/cn_t_80ud_478be.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/cn_t_80ud_478be"
  },
  "t 80um2": {
    "gameId": "ussr_t_80um2",
    "name": "T-80UM2",
    "normalized": "t 80um2",
    "country": "USSR",
    "rank": "VII",
    "role": "Medium tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10.7,
      "realistic": 10.7,
      "simulator": 10.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_t_80um2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_t_80um2"
  },
  "t18e2": {
    "gameId": "us_t18_e2",
    "name": "T18E2",
    "normalized": "t18e2",
    "country": "USA",
    "rank": "II",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.3,
      "realistic": 2.3,
      "simulator": 2.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_t18_e2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_t18_e2"
  },
  "t30": {
    "gameId": "us_t30",
    "name": "T30",
    "normalized": "t30",
    "country": "USA",
    "rank": "IV",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_t30.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_t30"
  },
  "t55e1": {
    "gameId": "us_t55e1",
    "name": "T55E1",
    "normalized": "t55e1",
    "country": "USA",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_t55e1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_t55e1"
  },
  "tandem mai": {
    "gameId": "tandem_mai",
    "name": "Tandem MAI",
    "normalized": "tandem mai",
    "country": "USSR",
    "rank": "I",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1,
      "realistic": 0.7,
      "simulator": 1
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/tandem_mai.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/tandem_mai"
  },
  "tb 3m 17 32": {
    "gameId": "tb_3_m17_32",
    "name": "TB-3M-17-32",
    "normalized": "tb 3m 17 32",
    "country": "USSR",
    "rank": "I",
    "role": "Bomber",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/tb_3_m17_32.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/tb_3_m17_32"
  },
  "tiger": {
    "gameId": "germ_pzkpfw_vi_ausf_h1_tiger_animal_version",
    "name": "␠Tiger",
    "normalized": "tiger",
    "country": "Germany",
    "rank": "III",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_pzkpfw_vi_ausf_h1_tiger_animal_version.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_pzkpfw_vi_ausf_h1_tiger_animal_version"
  },
  "tis ma": {
    "gameId": "tis_ma",
    "name": "TIS MA",
    "normalized": "tis ma",
    "country": "USSR",
    "rank": "III",
    "role": "Strike aircraft",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2.7,
      "realistic": 3.3,
      "simulator": 2.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/tis_ma.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/tis_ma"
  },
  "tka 106": {
    "gameId": "ussr_g5_rct",
    "name": "TKA-412",
    "normalized": "tka 412",
    "country": "USSR",
    "rank": "I",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_g5_rct.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_g5_rct"
  },
  "tka 412": {
    "gameId": "ussr_g5_rct",
    "name": "TKA-412",
    "normalized": "tka 412",
    "country": "USSR",
    "rank": "I",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.7,
      "realistic": 0.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_g5_rct.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_g5_rct"
  },
  "tog ii": {
    "gameId": "uk_tog_2",
    "name": "TOG II",
    "normalized": "tog ii",
    "country": "Great Britain",
    "rank": "III",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": 4.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/uk_tog_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/uk_tog_2"
  },
  "toldi iia": {
    "gameId": "it_toldi_ii_a",
    "name": "Toldi IIA",
    "normalized": "toldi iia",
    "country": "Italy",
    "rank": "I",
    "role": "Light tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": 0.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_toldi_ii_a.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_toldi_ii_a"
  },
  "tornado ids mfg": {
    "gameId": "tornado_ids_de_mfg",
    "name": "◄Tornado IDS MFG",
    "normalized": "tornado ids mfg",
    "country": "Germany",
    "rank": "VIII",
    "role": "Strike aircraft",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 10,
      "realistic": 10.3,
      "simulator": 10.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/tornado_ids_de_mfg.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/tornado_ids_de_mfg"
  },
  "turan ii": {
    "gameId": "it_41m_turan_2",
    "name": "Turan II",
    "normalized": "turan ii",
    "country": "Italy",
    "rank": "II",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_41m_turan_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_41m_turan_2"
  },
  "type 62": {
    "gameId": "ussr_type_62",
    "name": "▂Type 62",
    "normalized": "type 62",
    "country": "USSR",
    "rank": "IV",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": 5.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_type_62.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_type_62"
  },
  "type k 8 no 13": {
    "gameId": "jp_kusen_tei_13_1942",
    "name": "Type K-8 No.13",
    "normalized": "type k 8 no 13",
    "country": "Japan",
    "rank": "II",
    "role": "Heavy boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.3,
      "realistic": 1.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/jp_kusen_tei_13_1942.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/jp_kusen_tei_13_1942"
  },
  "uss baltimore": {
    "gameId": "us_cruiser_baltimore_class",
    "name": "USS Baltimore",
    "normalized": "uss baltimore",
    "country": "USA",
    "rank": "V",
    "role": "Heavy cruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.3,
      "realistic": 5.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_cruiser_baltimore_class.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_cruiser_baltimore_class"
  },
  "uss davis": {
    "gameId": "us_destroyer_somers_davis",
    "name": "USS Davis",
    "normalized": "uss davis",
    "country": "USA",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_destroyer_somers_davis.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_destroyer_somers_davis"
  },
  "uss flagstaff": {
    "gameId": "us_flagstaff_pgh1",
    "name": "USS Flagstaff",
    "normalized": "uss flagstaff",
    "country": "USA",
    "rank": "III",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 2,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_flagstaff_pgh1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_flagstaff_pgh1"
  },
  "uss mississippi": {
    "gameId": "us_battleship_mississippi",
    "name": "USS Mississippi",
    "normalized": "uss mississippi",
    "country": "USA",
    "rank": "VI",
    "role": "Battleship",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 6.7,
      "realistic": 6.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_battleship_mississippi.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_battleship_mississippi"
  },
  "uss newport news": {
    "gameId": "us_cruiser_des_moines_class_newport_news",
    "name": "USS Newport News",
    "normalized": "uss newport news",
    "country": "USA",
    "rank": "V",
    "role": "Heavy cruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 5.7,
      "realistic": 5.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_cruiser_des_moines_class_newport_news.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_cruiser_des_moines_class_newport_news"
  },
  "uss phelps": {
    "gameId": "us_destroyer_porter_1944",
    "name": "USS Phelps",
    "normalized": "uss phelps",
    "country": "USA",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4,
      "realistic": 4,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_destroyer_porter_1944.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_destroyer_porter_1944"
  },
  "vfw": {
    "gameId": "germ_vsw_flak_41",
    "name": "VFW",
    "normalized": "vfw",
    "country": "Germany",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_vsw_flak_41.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_vsw_flak_41"
  },
  "vilkas": {
    "gameId": "germ_vilkas",
    "name": "Vilkas",
    "normalized": "vilkas",
    "country": "Germany",
    "rank": "VII",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 9.7,
      "realistic": 9.7,
      "simulator": 9.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_vilkas.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_vilkas"
  },
  "vk 45 01 p": {
    "gameId": "germ_pzkpfw_vi_tiger_p",
    "name": "VK 45.01 (P)",
    "normalized": "vk 45 01 p",
    "country": "Germany",
    "rank": "III",
    "role": "Heavy tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": 4.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_pzkpfw_vi_tiger_p.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_pzkpfw_vi_tiger_p"
  },
  "vl myrsky ii": {
    "gameId": "vl_myrsky_2_late",
    "name": "VL Myrsky II",
    "normalized": "vl myrsky ii",
    "country": "Sweden",
    "rank": "II",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 1.7,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/vl_myrsky_2_late.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/vl_myrsky_2_late"
  },
  "voroshilov": {
    "gameId": "ussr_cruiser_voroshilov",
    "name": "Voroshilov",
    "normalized": "voroshilov",
    "country": "USSR",
    "rank": "IV",
    "role": "Light cruiser",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 4.7,
      "realistic": 4.7,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_cruiser_voroshilov.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_cruiser_voroshilov"
  },
  "vt1 2": {
    "gameId": "germ_vt_1_2",
    "name": "VT1-2",
    "normalized": "vt1 2",
    "country": "Germany",
    "rank": "VI",
    "role": "Tank destroyer",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 7.3,
      "realistic": 7.7,
      "simulator": 7.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_vt_1_2.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_vt_1_2"
  },
  "whirlwind p 9": {
    "gameId": "whirlwind_p9",
    "name": "Whirlwind P.9",
    "normalized": "whirlwind p 9",
    "country": "Great Britain",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 2.7,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/whirlwind_p9.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/whirlwind_p9"
  },
  "xf5f": {
    "gameId": "xf5f",
    "name": "XF5F",
    "normalized": "xf5f",
    "country": "USA",
    "rank": "III",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 2,
      "realistic": 1.3,
      "simulator": 1.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/xf5f.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/xf5f"
  },
  "xf5u 1": {
    "gameId": "xf5u_1",
    "name": "XF5U-1",
    "normalized": "xf5u 1",
    "country": "USA",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4.3,
      "simulator": 4.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/xf5u_1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/xf5u_1"
  },
  "xm8": {
    "gameId": "us_xm_8",
    "name": "XM8",
    "normalized": "xm8",
    "country": "USA",
    "rank": "VI",
    "role": "Light tank",
    "premium": false,
    "status": "standard",
    "battleRating": {
      "arcade": 8.3,
      "realistic": 8.7,
      "simulator": 8.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/us_xm_8.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/us_xm_8"
  },
  "ya 5m": {
    "gameId": "ussr_ya_5m",
    "name": "Ya-5M",
    "normalized": "ya 5m",
    "country": "USSR",
    "rank": "I",
    "role": "Boat",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 0.3,
      "realistic": 0.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_ya_5m.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_ya_5m"
  },
  "yak 3t": {
    "gameId": "yak-3t",
    "name": "Yak-3T",
    "normalized": "yak 3t",
    "country": "USSR",
    "rank": "IV",
    "role": "Fighter",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 4.3,
      "realistic": 4,
      "simulator": 4.7
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/yak-3t.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/yak-3t"
  },
  "z25": {
    "gameId": "germ_destroyer_class1936a_z25",
    "name": "Z25",
    "normalized": "z25",
    "country": "Germany",
    "rank": "III",
    "role": "Destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": null
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/germ_destroyer_class1936a_z25.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/germ_destroyer_class1936a_z25"
  },
  "zrinyi i": {
    "gameId": "it_44m_zrinyi_1",
    "name": "Zrinyi I",
    "normalized": "zrinyi i",
    "country": "Italy",
    "rank": "III",
    "role": "Tank destroyer",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3,
      "realistic": 3,
      "simulator": 3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/it_44m_zrinyi_1.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/it_44m_zrinyi_1"
  },
  "34e": {
    "gameId": "ussr_t_34e",
    "name": "T-34E",
    "normalized": "t 34e",
    "country": "USSR",
    "rank": "II",
    "role": "Medium tank",
    "premium": true,
    "status": "premium",
    "battleRating": {
      "arcade": 3.3,
      "realistic": 3.3,
      "simulator": 3.3
    },
    "imageUrl": "https://static.encyclopedia.warthunder.com/images/ussr_t_34e.png",
    "wikiUrl": "https://wiki.warthunder.com/unit/ussr_t_34e"
  }
};

export function vehicleProfileKey(value: string) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[▄◌]/g, "")
    .replace(/\((?:usa|ussr|germany|great britain|britain|france|japan|china|italy|sweden|israel)\)/gi, "")
    .replace(/[^a-z0-9]+/gi, " ")
    .trim()
    .toLowerCase();
}

const vehicleProfileNameIndex = new Map(
  Object.values(vehicleProfiles).map((profile) => [vehicleProfileKey(profile.name), profile]),
);

export function getVehicleProfile(name: string) {
  const key = vehicleProfileKey(name);
  return vehicleProfiles[key] ?? vehicleProfileNameIndex.get(key);
}
