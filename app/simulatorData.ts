export type SourceKind = "confirmed" | "estimated" | "manual";

export type RewardKind = "sl" | "vehicle" | "item" | "consumable";

export type RewardCategory = {
  id: string;
  label: string;
  kind: RewardKind;
  probability: number;
  slValue: number;
  gjnValue: number;
  iconUrl?: string;
  source: SourceKind;
  note: string;
};

export type VehicleItem = {
  id: string;
  name: string;
  weight: number;
  gjnValue: number;
  rare: boolean;
  couponPossible: boolean;
  iconUrl?: string;
  source: SourceKind;
  note: string;
};

export type SourceLink = {
  label: string;
  labelEn?: string;
  url: string;
  kind: SourceKind;
  summary: string;
  summaryEn?: string;
};

export type EventPreset = {
  id: string;
  name: string;
  period: string;
  periodEn?: string;
  costBox: number;
  costKey: number;
  boxIconUrl: string;
  heroImageUrl: string;
  officialStatus: string;
  officialStatusEn?: string;
  probabilityStatus: string;
  probabilityStatusEn?: string;
  sources: SourceLink[];
  categories: RewardCategory[];
  vehicles: VehicleItem[];
};

const officialSources = {
  april:
    "https://warthunder.com/en/news/7632-event-children-of-arachis-desert-cinnamon-and-giant-worms-en",
  summerCocktail:
    "https://warthunder.com/en/news/7796-event-summer-quest-en",
  iceChest:
    "https://warthunder.com/en/news/8021-event-winter-quest-en",
  luckyPinata:
    "https://warthunder.com/en/news/8160-special-lucky-pi%C3%B1ata-en",
  demolition:
    "https://warthunder.com/en/news/8227-event-legend-of-victory-bm-31-12-andryusha-en",
  iceCream:
    "https://warthunder.com/en/news/8384-event-summer-extreme-en",
  snowman:
    "https://warthunder.com/en/news/8644-event-winter-extreme-earn-yourself-rewards-this-festive-season-en",
  dragon:
    "https://warthunder.com/en/news/8719-special-the-dragon-box-en",
  toolbox:
    "https://warthunder.com/en/news/8843-the-toolbox-en",
  nuclear:
    "https://warthunder.com/en/news/9989-special-the-nuclear-football-en",
  horseshoe:
    "https://warthunder.com/en/news/9899-special-the-horseshoe-pouch-en",
  cupcake:
    "https://warthunder.com/en/news/9863-special-the-festive-cupcake-for-silver-lions-en",
  infantry:
    "https://warthunder.com/en/news/9463-special-the-infantry-backpack-en",
  watermelon:
    "https://warthunder.com/en/news/9628-special-the-explosive-watermelon-en",
  suitcase:
    "https://warthunder.com/en/news/9015-special-the-travel-suitcase-en",
  snow: "https://warthunder.com/en/news/9289-event-the-snow-globe-for-silver-lions-en",
  snake: "https://warthunder.com/en/news/9347-special-the-snake-box-en",
  realRates:
    "https://forum.warthunder.com/t/the-real-drop-rates-for-vehicles-from-sl-crates/320624",
  travelCommunity:
    "https://forum.warthunder.com/t/travel-suitcase-drop-chances-what-we-found/152701",
  communityMethod:
    "https://forum.warthunder.com/t/community-project-calculating-the-snake-box-drop-changes/207294",
  marketSupport:
    "https://support.gaijin.net/hc/en-us/articles/360000624929-Marketplace-Gaijin-Market",
};

const officialImages = {
  aprilHero:
    "https://staticfiles.warthunder.com/upload/image/!%202022%20NEWS/04_April/1stApril/news_arachis_001b2d44f9447d8f33060728f1e69282.jpg",
  aprilBox:
    "https://staticfiles.warthunder.com/upload/image/!%202022%20NEWS/04_April/1stApril/news_arachis_001b2d44f9447d8f33060728f1e69282.jpg",
  summerCocktailHero:
    "https://staticfiles.warthunder.com/upload/image/0_2022/8_August/Summer/news_summer_marathon_2022.jpg",
  summerCocktailBox:
    "https://staticfiles.warthunder.com/upload/image/0_2022/8_August/Summer/news_summer_marathon_2022.jpg",
  iceChestHero:
    "https://staticfiles.warthunder.com/upload/image/0_2022/12_December/Winter/news_winter_marathon_2023_541acba182a15d0681a23075aec1029f.jpg",
  iceChestBox:
    "https://staticfiles.warthunder.com/upload/image/0_2022/12_December/Winter/news_winter_marathon_2023_541acba182a15d0681a23075aec1029f.jpg",
  pinataHero:
    "https://staticfiles.warthunder.com/upload/image/0_2023/3_March/Silver/silver_trophy_april_2023_940x530_text_eng_72e6add79b38a4a83f9b29b54555a1f8.jpg",
  pinataBox:
    "https://staticfiles.warthunder.com/upload/image/Promo/trophy_march_en_23_878c3772cdca7f327e3a1ecbca09dcee.jpg",
  demolitionHero:
    "https://staticfiles.warthunder.com/upload/image/0_2023/5_May/BM31/news_bm_31_12_b85fdb3b3e09388caf2be2bb771b66b0.jpg",
  demolitionBox:
    "https://staticfiles.warthunder.com/upload/image/0_2023/5_May/Legend%20of%20victory/silver_2023_may_box_bd681509d6cafaf317849d6354b0fae7.png",
  iceCreamHero:
    "https://staticfiles.warthunder.com/upload/image/0_2023/8_August/Summer/news_summer_marathon_2023_866b399742eb3ea5d43653f528346a79.jpg",
  iceCreamBox:
    "https://staticfiles.warthunder.com/upload/image/0_2023/8_August/Summer/news_summer_marathon_2023_866b399742eb3ea5d43653f528346a79.jpg",
  snowmanHero:
    "https://staticfiles.warthunder.com/upload/image/0_2023/12_December/Winter/news_winter_marathon_2024_43933aa42825cd94da3dad1606cc213a.jpg",
  snowmanBox:
    "https://staticfiles.warthunder.com/upload/image/0_2023/12_December/Winter/news_winter_marathon_2024_43933aa42825cd94da3dad1606cc213a.jpg",
  dragonHero:
    "https://staticfiles.warthunder.com/upload/image/0_2024/1_January/DragonBox/940x530_179b40404643cb8cc3a68087619ab933.jpg",
  dragonBox:
    "https://staticfiles.warthunder.com/upload/image/0_2024/1_January/DragonBox/940x530_179b40404643cb8cc3a68087619ab933.jpg",
  toolboxHero:
    "https://staticfiles.warthunder.com/upload/image/0_2024/4_April/Toolbox/VT1_2_eb2d173c6df15a98509ed9242a0b0518.jpg",
  toolboxBox:
    "https://staticfiles.warthunder.com/upload/image/0_2022_Anons/Ground/tool_box_4181066c828c83fdf0dde94843549820.png",
  suitcaseHero:
    "https://staticfiles.warthunder.com/upload/image/0_2024/8_August/Trophy/news_summer_event_952a5909d16bfbecbcb7031b4dc9b863.jpg",
  suitcaseBox:
    "https://staticfiles.warthunder.com/upload/image/0_2024/8_August/Trophy/summer_event_2024_d54738405d1a4b2a7a4db208f344f81e.png",
  cupcakeHero:
    "https://staticfiles.warthunder.com/upload/image/0_2025/12_December/cupcake/news_silver_chest_2026_381fa10c809a35c7daba95d90bae0f09.jpg",
  cupcakeBox:
    "https://staticfiles.warthunder.com/upload/image/0_2025/12_December/cupcake/winter_event_2026_silver_box_512_b024214dbd49b8567f6e6fe9d49ec9bd.png",
  infantryHero:
    "https://staticfiles.warthunder.com/upload/image/!2025/04/news/infantry_backpack_box/940x530_news_infantry_backpack_box_592309fd07150541a101fd048e537fe0.jpg",
  infantryBox:
    "https://staticfiles.warthunder.com/upload/image/!2025/04/news/infantry_backpack_box/940x530_news_infantry_backpack_box_592309fd07150541a101fd048e537fe0.jpg",
  nuclearHero:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940x530_news_nuclear_football_silver_trophy_a50a9aa0beb1577e26438885a021ccbb.jpg",
  nuclearBox:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/nuclear_football_209b420a36dd303ec6afce71f4f9d4e5.png",
  horseshoeHero:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/940x530_news_horseshoe_pouch_silver_trophy_f8a54c8158097e62e165bea90e17ab81.jpg",
  horseshoeBox:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/horseshoe_pouch_icon_fd1951773b117c63fd76d5f3583af904.png",
  watermelonHero:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/940x529_news_watermelon_bomb_9900c49cc1f8969924f2dd4f56d94558.jpg",
  watermelonBox:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/summer_event_2025_5694401366bb4ab41bf080ccfe355d31.png",
  snowHero:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/news_silver_chest_2025_2000d93dedc95c8e71c03e870b56a49d.jpg",
  snowBox:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/winter_event_2025_box_512_1e8ba86990238434933980916b5ee770.png",
  snakeHero:
    "https://staticfiles.warthunder.com/upload/image/0_2025/1_January/SneakBox/news_snake_silver_chest_e90773d781fabaa1ce08e4c091137d57.jpg",
  snakeBox:
    "https://staticfiles.warthunder.com/upload/image/0_2025/1_January/SneakBox/news_snake_silver_chest512_96753b4f404852ac386b5726e2351d3f.jpg",
  decal:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_2OP_decal_216a21ab972a73468c3b8d9c6aafd86a.png",
  decoration:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_lewis_gun_3f2dbe890eb76075c76750ffca70256a.png",
  profileIcon:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_cardicon_gasmask_4bec1e520fbd37fcf4e8d93edb255030.png",
  profileBackground:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/cardicon_winter_marathon_2024_512_18d41671cbb1dfca87b6317d50bde9d3.png",
  wager:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/new_year_marks_512x512_e0a1907cb53f9a058ab29beaa80cd023.png",
  booster:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/bengal_light_decor_512_9393d0a35152c9371fea884a7d1d1cf9.png",
  a7v:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940_germ_a7v_9863f02a958017313356f12650c18adc.jpg",
  bi:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940_bi_ce1d5182fe7b1f9eefc7d321f4c73a8b.jpg",
  object279:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940_ussr_object_279_f1f80746018d62ca572f66326aa8e890.jpg",
  qn506:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/1080_cn_qn506_070ee0e56927b015624b8847b41e6fa5.jpg",
  losat:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940_us_losat_ccv_163d5a32cc6c266576763f702c495ee6.jpg",
  strasbourg:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940_fr_battleship_strasbourg_4dfe225be4b36aeafc2303a70deea005.jpg",
  xf5u:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/xf5u_1_940px_e0be6ef88dbd0f8b6254fe3919c338f8.jpg",
  a26:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/a-26c_940px_12ada1e09e2133e26975fe86d9304a06.jpg",
  amx50:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/fr_amx_50_1950_940px_ae51826453b075ab77263a67a10c401e.jpg",
  pr183:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/ussr_pr_183_egypt_bm_21_v2_940px_888c97e1a84c3c5be6ef134ae6dcb570.jpg",
  t55e1:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/us_t55e1_940px_9a0f7adaf5623c14f1a565c2b6bcb59a.jpg",
  f14:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/F_14_3_940px_fc6634c68334d804f94d89dc729f02da.jpg",
  sdkfz2:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/SdKfz_2_940px_772b61d8439eea3e49e1c4b1e27cf6ec.jpg",
  is7:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/IS_7_1_940px_ab5aec68ea078e922f1bad93dda56a4e.jpg",
  haruna:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/Haruna_3_940px_d542e6291054bee799edeb11635b480b.jpg",
  avre:
    "https://staticfiles.warthunder.com/upload/image/0_2025/8_August/Watermelon/AVRE_3_940px_60f3d613b69e665ff3f31773fa4906cb.jpg",
  tisma:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/tis_ma_940h520_0500a276994c92dd6cbad145085917ae.png",
  mississippi:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/940x259_battleship_mississipi_09906fb905df1b4f3b42dd9f38c7bd47.png",
  ram:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/ram_spaa_940h520_a2577fa55ed1de961f264d318bb505ad.png",
};

export const globalSourceLinks: SourceLink[] = [
  {
    label: "Gaijin Support - Marketplace",
    labelEn: "Gaijin Support - Marketplace",
    url: officialSources.marketSupport,
    kind: "confirmed",
    summary:
      "GJN e precos de mercado variam por oferta e demanda; use valores editaveis.",
    summaryEn:
      "GJN and market prices vary with supply and demand; use the editable configured values.",
  },
  {
    label: "Amostra comunitaria 2026",
    labelEn: "2026 community sample",
    url: officialSources.realRates,
    kind: "estimated",
    summary:
      "8260 caixas abertas; 32 veiculos; custo medio informado de 15.384.615 SL por veiculo.",
    summaryEn:
      "8,260 boxes opened; 32 vehicles; reported average cost of 15,384,615 SL per vehicle.",
  },
  {
    label: "Travel Suitcase - amostra 2024",
    labelEn: "Travel Suitcase - 2024 sample",
    url: officialSources.travelCommunity,
    kind: "estimated",
    summary:
      "4874 caixas; 24 veiculos; chance estimada de veiculo de 0,49%.",
    summaryEn:
      "4,874 boxes; 24 vehicles; estimated vehicle chance of 0.49%.",
  },
  {
    label: "Metodo comunitario de coleta",
    labelEn: "Community sampling method",
    url: officialSources.communityMethod,
    kind: "estimated",
    summary:
      "Projetos comunitarios rejeitam drops isolados porque enviesam a amostra.",
    summaryEn:
      "Community projects reject isolated drop reports because they bias the sample.",
  },
];

const community2026Categories: RewardCategory[] = [
  {
    id: "sl-1000000",
    label: "1.000.000 Silver Lions",
    kind: "sl",
    probability: 0.28,
    slValue: 1_000_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "sl-500000",
    label: "500.000 Silver Lions",
    kind: "sl",
    probability: 0.53,
    slValue: 500_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "sl-100000",
    label: "100.000 Silver Lions",
    kind: "sl",
    probability: 1.74,
    slValue: 100_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "sl-50000",
    label: "50.000 Silver Lions",
    kind: "sl",
    probability: 4.13,
    slValue: 50_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "sl-25000",
    label: "25.000 Silver Lions",
    kind: "sl",
    probability: 8.81,
    slValue: 25_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "sl-15000",
    label: "15.000 Silver Lions",
    kind: "sl",
    probability: 10.77,
    slValue: 15_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "sl-10000",
    label: "10.000 Silver Lions",
    kind: "sl",
    probability: 10.88,
    slValue: 10_000,
    gjnValue: 0,
    source: "estimated",
    note: "Amostra comunitaria 2026.",
  },
  {
    id: "backup",
    label: "Universal backup",
    kind: "consumable",
    probability: 13.63,
    slValue: 0,
    gjnValue: 0,
    iconUrl: officialImages.wager,
    source: "estimated",
    note: "Valor subjetivo; edite se quiser converter.",
  },
  {
    id: "booster",
    label: "Booster",
    kind: "consumable",
    probability: 20.64,
    slValue: 0,
    gjnValue: 0,
    iconUrl: officialImages.booster,
    source: "estimated",
    note: "Valor subjetivo; edite se quiser converter.",
  },
  {
    id: "order",
    label: "Order",
    kind: "consumable",
    probability: 11.73,
    slValue: 0,
    gjnValue: 0,
    iconUrl: officialImages.decoration,
    source: "estimated",
    note: "Valor subjetivo; edite se quiser converter.",
  },
  {
    id: "wager",
    label: "Wager",
    kind: "consumable",
    probability: 14.41,
    slValue: 0,
    gjnValue: 0,
    iconUrl: officialImages.wager,
    source: "estimated",
    note: "Valor subjetivo; edite se quiser converter.",
  },
  {
    id: "decal",
    label: "Decal",
    kind: "item",
    probability: 0.93,
    slValue: 0,
    gjnValue: 0.05,
    iconUrl: officialImages.decal,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "decoration",
    label: "Decoration",
    kind: "item",
    probability: 0.52,
    slValue: 0,
    gjnValue: 0.1,
    iconUrl: officialImages.decoration,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "camouflage",
    label: "Camouflage",
    kind: "item",
    probability: 0.01,
    slValue: 0,
    gjnValue: 0.5,
    iconUrl: officialImages.snowHero,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "vehicle",
    label: "Vehicle",
    kind: "vehicle",
    probability: 0.39,
    slValue: 0,
    gjnValue: 0,
    iconUrl: officialImages.nuclearBox,
    source: "estimated",
    note: "8260 caixas; 32 veiculos observados.",
  },
  {
    id: "loading-screen",
    label: "Loading screen",
    kind: "item",
    probability: 0.15,
    slValue: 0,
    gjnValue: 0.02,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "award",
    label: "Award",
    kind: "item",
    probability: 0.15,
    slValue: 0,
    gjnValue: 0.02,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "profile-icon",
    label: "Profile icon",
    kind: "item",
    probability: 0.13,
    slValue: 0,
    gjnValue: 0.05,
    iconUrl: officialImages.profileIcon,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "profile-background",
    label: "Profile background",
    kind: "item",
    probability: 0.05,
    slValue: 0,
    gjnValue: 0.05,
    iconUrl: officialImages.profileBackground,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "profile-frame",
    label: "Profile icon frame",
    kind: "item",
    probability: 0.02,
    slValue: 0,
    gjnValue: 0.05,
    source: "estimated",
    note: "GJN inicial ilustrativo.",
  },
  {
    id: "rounding-other",
    label: "Outros / arredondamento",
    kind: "consumable",
    probability: 0.1,
    slValue: 0,
    gjnValue: 0,
    source: "estimated",
    note: "Completa 100% por arredondamento da amostra.",
  },
];

function vehicle(
  name: string,
  gjnValue = 0,
  note = "",
  iconUrl?: string,
): VehicleItem {
  return {
    id: name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, ""),
    name,
    weight: 1,
    gjnValue,
    rare: false,
    couponPossible: true,
    iconUrl,
    source: "confirmed",
    note,
  };
}

function directVehicle(name: string, gjnValue = 0, iconUrl?: string): VehicleItem {
  return {
    ...vehicle(name, gjnValue, "Ativacao direta no pool oficial.", iconUrl),
    couponPossible: false,
  };
}

function withRareChance(
  vehicles: VehicleItem[],
  rareName: string,
  targetChancePercent = 0.001,
  vehicleChancePercent = 0.39,
) {
  const otherCount = Math.max(vehicles.length - 1, 1);
  const rareWeight =
    targetChancePercent >= vehicleChancePercent
      ? 1
      : (targetChancePercent / (vehicleChancePercent - targetChancePercent)) *
        otherCount;

  return vehicles.map((item) =>
    item.name === rareName
      ? {
          ...item,
          weight: Number(rareWeight.toFixed(4)),
          rare: true,
          source: "confirmed" as SourceKind,
          note: `Gaijin publicou chance em torno de ${targetChancePercent}% por caixa; peso calibrado para a chance de veiculo do preset.`,
        }
      : item,
  );
}

const nuclearFootballVehicles = withRareChance(
  [
    directVehicle("Toldi IIA"),
    directVehicle("Voroshilov"),
    vehicle("P-39Q-25 (France)", 8),
    vehicle("M6A2E1", 45),
    directVehicle("HMS Cadiz"),
    vehicle("F-6C-10-NA", 18),
    vehicle("Elefant", 70),
    directVehicle("S-701"),
    vehicle("J26 David", 25),
    vehicle("Centurion Mk.2", 180),
    directVehicle("USS Flagstaff"),
    vehicle("P-51C-11-NT", 25),
    vehicle("Kungstiger", 75),
    vehicle("FV4030/3", 95),
    vehicle("F-5A(G) (Sweden)", 75),
    vehicle("Strasbourg", 45, "", officialImages.strasbourg),
    vehicle("FIROS 6", 35),
    vehicle("Meteor FR.9 (Israel)", 35),
    directVehicle("Garford"),
    directVehicle("Mark V"),
    directVehicle("St-Chamond"),
    directVehicle("H.P.12"),
    directVehicle("Garford-Beute"),
    directVehicle("Beutepanzer IV"),
    directVehicle("A7V", 0, officialImages.a7v),
    vehicle("Amiens", 35),
    vehicle("T-44 (FM)", 50),
    vehicle("Object 292", 65),
    vehicle("Jaguar IS", 90),
    vehicle("SMS Baden", 55),
    vehicle("PLZ83-130", 35),
    vehicle("LOSAT", 50, "", officialImages.losat),
    vehicle("F-100F (China)", 55),
    vehicle("IJN Kurama", 45),
    vehicle("Ki-48-II otsu", 20),
    vehicle("QN506", 60, "", officialImages.qn506),
    vehicle("A-7K", 45),
    vehicle("Shcherbakov", 20),
    vehicle("AMD.35 (SA35)", 18),
    vehicle("Alecto I", 20),
    vehicle("USS Davis", 25),
    vehicle("Kfir C.2", 55),
    vehicle("T-72M2 Moderna", 120),
    vehicle("Po-2M", 35),
    vehicle("SMS Ostfriesland", 55),
    vehicle("Jaguar E", 95),
    vehicle("CCVL", 140),
    vehicle("SU-76D", 25),
    vehicle("JDS Yugure (DD-184)", 30),
    vehicle("F-4F Early (Germany)", 85),
    vehicle("XM8", 170),
    vehicle("Pbil m/40", 35),
    vehicle("HMS Mohawk", 25),
    vehicle("F-5A", 95),
    vehicle("PT-16/T14 mod.", 150),
    vehicle("Sd.Kfz.234/1", 45),
    vehicle("SGB Grey Goose", 30),
    vehicle("AU-1", 250),
    vehicle("Object 279", 850, "", officialImages.object279),
    vehicle("Sd.Kfz.251/10", 25),
    vehicle("Lubeck", 40),
    vehicle("BI", 95, "", officialImages.bi),
    vehicle("Merkava Mk.3D (USA)", 115),
    vehicle("I-180S", 70),
    vehicle("MPK Pr.122bis", 25),
    vehicle("VFW", 75),
    vehicle("Ju 388 J", 95),
    vehicle("HMS Tiger", 50),
    vehicle("Merkava Mk.1 (USA)", 80),
    vehicle("MBK-161 early", 25),
    vehicle("H-34", 65),
    vehicle("VT1-2", 420),
    vehicle("Tiger (Germany)", 75),
    vehicle("Kingcobra (USA)", 35),
  ],
  "Object 279",
);

const horseshoeVehicles = [
  vehicle("M46 (France)", 30),
  vehicle("SB2C-5 (Japan)", 15),
  directVehicle("Le Triomphant"),
  vehicle("IL-8 (1944)", 25),
  vehicle("M551(76)", 35),
  directVehicle("Pr.183 BM-21", 0, officialImages.pr183),
  vehicle("Bf 109 F-4 (Italy)", 22),
  vehicle("AMX-50 (TO90/930)", 80, "", officialImages.amx50),
  directVehicle("Turan II"),
  directVehicle("MTB-422"),
  vehicle("M64", 25),
  vehicle("Su-8", 45),
  directVehicle("T55E1", 0, officialImages.t55e1),
  directVehicle("Z25"),
  vehicle("ITP (M-1)", 55),
  vehicle("Centurion Mk.5/1", 95),
  directVehicle("A-26C-45", 0, officialImages.a26),
  directVehicle("XF5U-1", 0, officialImages.xf5u),
  vehicle('T-34-85 "Partisan"', 40),
  vehicle("Eremin's Yak-3(e)", 45),
  directVehicle("KV-7 (U-13)"),
  directVehicle("BM-31-12"),
  directVehicle("TOG II"),
  directVehicle("LVT(A)(4)"),
  directVehicle("Swordfish Mk II"),
  directVehicle("TKA-412"),
  vehicle("He 51 B-2/H", 18),
  directVehicle("TB-3M-17-32"),
  directVehicle("LaGG-3-23"),
  vehicle("DB-7 (Great Britain)", 40),
  vehicle("XF5F", 55),
  vehicle("I-29", 35),
  vehicle("M8 LAC", 35),
  directVehicle("Ya-5M"),
  directVehicle("D.371 H.S.9"),
  vehicle("A13 Mk II 1939", 25),
  directVehicle("38 cm Sturmmorser"),
  directVehicle("IS-2 No.321"),
  vehicle("BA-11", 75),
  vehicle("USS Phelps", 20),
  vehicle("IL-2 M-82", 35),
  vehicle("M60 AMBT", 190),
  vehicle("AMX-50 Surblinde", 180),
  vehicle("Spitfire F Mk IXc", 45),
  vehicle("Hawk H-75A-2 (Germany)", 30),
  vehicle("T18E2", 55),
  directVehicle("Lorraine 155 Mle.50"),
  directVehicle("Tandem MAI"),
  vehicle("Whirlwind P.9", 45),
  vehicle("PV-2D", 85),
  directVehicle("Yak-3T"),
  vehicle('MK-II "Matilda" (USSR)', 45),
  vehicle("Excelsior", 100),
  vehicle("KV-2 (1940)", 65),
  vehicle('Comet I "Iron Duke IV"', 45),
  vehicle("Bong's P-38J-15", 45),
  vehicle("MBR-2-M-34", 120),
];

const summerVehicles = withRareChance(
  [
    vehicle("F-14A IRIAF", 60, "", officialImages.f14),
    vehicle("Alcione", 30),
    vehicle("Churchill AVRE Petard", 55, "", officialImages.avre),
    directVehicle("Pz.Sp.Wg.P204(f) KwK", 0, officialImages.sdkfz2),
    vehicle("CT-CV 105HP", 95),
    vehicle("Su-25BM", 55),
    vehicle("HMS Renown", 45),
    directVehicle("Zrinyi I"),
    vehicle("F4D-1", 75),
    vehicle("Leopard 2AV", 120),
    vehicle("IJN Haruna", 55, "", officialImages.haruna),
    vehicle("Buccaneer S.1", 55),
    directVehicle("VL Myrsky II"),
    vehicle("BMD-4", 160),
    directVehicle("Ka-Chi"),
    directVehicle("RN Aviere"),
    vehicle("Bussard", 30),
    vehicle("F11F-1", 75),
    directVehicle("Ar 196 A-3"),
    vehicle("C2A1", 160),
    directVehicle("Ikv 73"),
    vehicle("Maxim Gorky", 40),
    directVehicle("Freccia P-493"),
    vehicle("BT-7A (F-32)", 70),
    vehicle("HMS Spey", 25),
    vehicle("Bf 110 C-6", 75),
    vehicle("AUBL/74 HVG", 95),
    vehicle("IJN Yuudachi", 80),
    vehicle("P-59A", 115),
    vehicle("FJ-4B VMF-232", 95),
    vehicle("Martlet Mk IV (Britain)", 35),
    vehicle("Sd.Kfz.234/3", 70),
    vehicle("IS-7", 1_800, "", officialImages.is7),
    vehicle("T-34E", 65),
    vehicle("P-43A-1", 45),
    vehicle("Ki-94-II", 110),
    vehicle("Sd.Kfz.234/4", 150),
    directVehicle("Phong khong T-34 (USSR)"),
    vehicle("F7F-3", 85),
    vehicle("Fw 189 A-1", 140),
    vehicle("KV-220", 170),
    vehicle("Grant I", 55),
    directVehicle("P-63A-10 (USSR)"),
    vehicle("KV-IB (Germany)", 85),
  ],
  "IS-7",
);

const winterVehicles = withRareChance(
  [
    vehicle("T-80UD/BE", 60),
    vehicle("Kfir C.10", 70),
    vehicle("IJN Kirishima", 45),
    directVehicle("M.B.151C.1"),
    vehicle("Mirage 2000C-S4", 75),
    vehicle("Vilkas", 55),
    vehicle("USS Mississippi", 55, "", officialImages.mississippi),
    directVehicle("J9 Early"),
    vehicle("Tornado IDS MFG", 70),
    vehicle("T-80UM2", 85),
    vehicle("USS Newport News", 75),
    directVehicle("Late 298D"),
    vehicle("MiG-23MF (Germany)", 80),
    directVehicle("C. 202D"),
    vehicle("AGS", 150),
    directVehicle("A.C.I"),
    directVehicle("IJN Hayanami"),
    vehicle("MPK Pr.201K", 30),
    vehicle("MiG-21PFM", 80),
    directVehicle("Ro.57 Quadriarma"),
    vehicle("Class 3 (P)", 220),
    directVehicle("E.B.R. (1954)"),
    vehicle("USS Baltimore", 45),
    directVehicle("Type K-8 No.13"),
    vehicle("TIS MA", 140, "", officialImages.tisma),
    vehicle("J6K1", 65),
    vehicle("Merkava Mk.2B (USA)", 95),
    vehicle("QF 3.7 Ram", 130, "", officialImages.ram),
    vehicle("Jaguar", 85),
    vehicle("PT-811", 70),
    vehicle("Fw 190 C", 85),
    vehicle("M.B.152C1", 45),
    vehicle("T30", 140),
    vehicle("SU-85A", 70),
    directVehicle("PBM-3 Mariner"),
    directVehicle("Leningrad"),
    vehicle("P-40C", 50),
    directVehicle("NC.900"),
    directVehicle("Ersatz M10"),
    vehicle("AEC Mk II", 95),
    vehicle("Me 262 A-2a", 160),
    vehicle("Ki-21-I hei", 45),
    vehicle("LVT(A)(4) ZIS-2 (USA)", 85),
    vehicle("Type 62 (USSR)", 350),
    directVehicle("P-63C-5 (USSR)"),
    vehicle("VK 45.01 (P)", 110),
    vehicle("M8A1 GMC", 55),
    vehicle("I-301", 100),
  ],
  "Type 62 (USSR)",
);

function cloneCategories() {
  return community2026Categories.map((item) => ({ ...item }));
}

function makePreset({
  id,
  name,
  period,
  periodEn,
  costBox,
  costKey,
  boxIconUrl,
  heroImageUrl,
  sourceUrl,
  sourceSummary,
  sourceSummaryEn,
  officialStatus,
  officialStatusEn,
  probabilityStatus,
  probabilityStatusEn,
  vehicles,
}: {
  id: string;
  name: string;
  period: string;
  periodEn: string;
  costBox: number;
  costKey: number;
  boxIconUrl: string;
  heroImageUrl: string;
  sourceUrl: string;
  sourceSummary: string;
  sourceSummaryEn: string;
  officialStatus: string;
  officialStatusEn: string;
  probabilityStatus: string;
  probabilityStatusEn: string;
  vehicles: VehicleItem[];
}): EventPreset {
  return {
    id,
    name,
    period,
    periodEn,
    costBox,
    costKey,
    boxIconUrl,
    heroImageUrl,
    officialStatus,
    officialStatusEn,
    probabilityStatus,
    probabilityStatusEn,
    sources: [
      {
        label: `Pagina oficial ${name}`,
        labelEn: `Official ${name} page`,
        url: sourceUrl,
        kind: "confirmed",
        summary: sourceSummary,
        summaryEn: sourceSummaryEn,
      },
      ...globalSourceLinks,
    ],
    categories: cloneCategories(),
    vehicles,
  };
}

const estimatedDefault =
  "Estimado: a pagina oficial confirma custo e pool, mas nao publica a tabela completa de chances; o preset usa amostras comunitarias como base editavel.";
const estimatedWithRare =
  "Estimado: chance geral de veiculo e demais premios usam amostras comunitarias; a chance ultra-rara citada oficialmente fica calibrada no peso do item.";
const estimatedDefaultEn =
  "Estimated: the official page confirms the cost and pool but does not publish the complete odds table; this preset uses editable community samples as its baseline.";
const estimatedWithRareEn =
  "Estimated: the overall vehicle and other reward odds use community samples; the officially cited ultra-rare chance is calibrated in the individual item weight.";

export const eventPresets: EventPreset[] = [
  makePreset({
    id: "nuclear-football-2026",
    name: "Nuclear Football 2026",
    period: "9 abr 2026 a 6 mai 2026",
    periodEn: "Apr 9, 2026 to May 6, 2026",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.nuclearBox,
    heroImageUrl: officialImages.nuclearHero,
    sourceUrl: officialSources.nuclear,
    sourceSummary:
      "Custo de 60.000 SL, lista completa de recompensas e Object 279 em torno de 0,001%.",
    sourceSummaryEn:
      "60,000 SL cost, complete reward list, and Object 279 at around 0.001%.",
    officialStatus:
      "Confirmado: custo de 60.000 SL, pool oficial com 74 veiculos e Object 279 em torno de 0,001%.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost, an official pool of 74 vehicles, and Object 279 at around 0.001%.",
    probabilityStatus: estimatedWithRare,
    probabilityStatusEn: estimatedWithRareEn,
    vehicles: nuclearFootballVehicles,
  }),
  makePreset({
    id: "horseshoe-pouch-2026",
    name: "Horseshoe Pouch 2026",
    period: "17 fev 2026 a 16 mar 2026",
    periodEn: "Feb 17, 2026 to Mar 16, 2026",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.horseshoeBox,
    heroImageUrl: officialImages.horseshoeHero,
    sourceUrl: officialSources.horseshoe,
    sourceSummary: "Custo de 60.000 SL e lista oficial de recompensas.",
    sourceSummaryEn: "60,000 SL cost and official reward list.",
    officialStatus:
      "Confirmado: custo de 60.000 SL e pool oficial com veiculos, camuflagens, decals, decoracoes, icones e consumiveis.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost and an official pool with vehicles, camouflages, decals, decorations, profile icons, and consumables.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: horseshoeVehicles,
  }),
  makePreset({
    id: "festive-cupcake-2025",
    name: "Festive Cupcake 2025",
    period: "17 dez 2025 a 13 jan 2026",
    periodEn: "Dec 17, 2025 to Jan 13, 2026",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.cupcakeBox,
    heroImageUrl: officialImages.cupcakeHero,
    sourceUrl: officialSources.cupcake,
    sourceSummary: "Custo de 60.000 SL e pool oficial de recompensas de inverno.",
    sourceSummaryEn: "60,000 SL cost and official winter reward pool.",
    officialStatus:
      "Confirmado: custo de 60.000 SL e lista oficial de itens de eventos de inverno anteriores.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost and an official item list from previous winter events.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: winterVehicles,
  }),
  makePreset({
    id: "explosive-watermelon-2025",
    name: "Explosive Watermelon 2025",
    period: "7 ago 2025 a 3 set 2025",
    periodEn: "Aug 7, 2025 to Sep 3, 2025",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.watermelonBox,
    heroImageUrl: officialImages.watermelonHero,
    sourceUrl: officialSources.watermelon,
    sourceSummary:
      "Custo de 60.000 SL, pool oficial de verao e IS-7 em torno de 0,001%.",
    sourceSummaryEn:
      "60,000 SL cost, official summer pool, and IS-7 at around 0.001%.",
    officialStatus:
      "Confirmado: custo de 60.000 SL, lista oficial do pool de verao e IS-7 em torno de 0,001%.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost, official summer pool list, and IS-7 at around 0.001%.",
    probabilityStatus: estimatedWithRare,
    probabilityStatusEn: estimatedWithRareEn,
    vehicles: summerVehicles,
  }),
  makePreset({
    id: "infantry-backpack-2025",
    name: "Infantry Backpack 2025",
    period: "10 abr 2025 a 7 mai 2025",
    periodEn: "Apr 10, 2025 to May 7, 2025",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.infantryBox,
    heroImageUrl: officialImages.infantryHero,
    sourceUrl: officialSources.infantry,
    sourceSummary:
      "Custo de 60.000 SL, lista oficial de recompensas e Object 279 em torno de 0,001%.",
    sourceSummaryEn:
      "60,000 SL cost, official reward list, and Object 279 at around 0.001%.",
    officialStatus:
      "Confirmado: custo de 60.000 SL, 47 veiculos no pool oficial e Object 279 em torno de 0,001%.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost, 47 vehicles in the official pool, and Object 279 at around 0.001%.",
    probabilityStatus: estimatedWithRare,
    probabilityStatusEn: estimatedWithRareEn,
    vehicles: nuclearFootballVehicles,
  }),
  makePreset({
    id: "snake-box-2025",
    name: "Snake Box 2025",
    period: "29 jan 2025 a 28 fev 2025",
    periodEn: "Jan 29, 2025 to Feb 28, 2025",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.snakeBox,
    heroImageUrl: officialImages.snakeHero,
    sourceUrl: officialSources.snake,
    sourceSummary: "Custo de 60.000 SL e lista oficial de recompensas.",
    sourceSummaryEn: "60,000 SL cost and official reward list.",
    officialStatus:
      "Confirmado: custo de 60.000 SL e lista oficial com veiculos, camuflagens, decals, decoracoes, icones, telas, trofeus e consumiveis.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost and an official list with vehicles, camouflages, decals, decorations, profile icons, loading screens, trophies, and consumables.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: horseshoeVehicles,
  }),
  makePreset({
    id: "snow-globe-2024",
    name: "Snow Globe 2024",
    period: "18 dez 2024 a 14 jan 2025",
    periodEn: "Dec 18, 2024 to Jan 14, 2025",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.snowBox,
    heroImageUrl: officialImages.snowHero,
    sourceUrl: officialSources.snow,
    sourceSummary:
      "Custo de 60.000 SL, lista oficial de recompensas e Type 62 (USSR) em torno de 0,001%.",
    sourceSummaryEn:
      "60,000 SL cost, official reward list, and Type 62 (USSR) at around 0.001%.",
    officialStatus:
      "Confirmado: custo de 60.000 SL e Type 62 (USSR) em torno de 0,001%.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost and Type 62 (USSR) at around 0.001%.",
    probabilityStatus: estimatedWithRare,
    probabilityStatusEn: estimatedWithRareEn,
    vehicles: winterVehicles,
  }),
  makePreset({
    id: "travel-suitcase-2024",
    name: "Travel Suitcase 2024",
    period: "8 ago 2024 a 4 set 2024",
    periodEn: "Aug 8, 2024 to Sep 4, 2024",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.suitcaseBox,
    heroImageUrl: officialImages.suitcaseHero,
    sourceUrl: officialSources.suitcase,
    sourceSummary:
      "Custo de 60.000 SL, pool oficial de verao e IS-7 em torno de 0,001%.",
    sourceSummaryEn:
      "60,000 SL cost, official summer pool, and IS-7 at around 0.001%.",
    officialStatus:
      "Confirmado: custo de 60.000 SL, lista oficial do pool de verao e IS-7 em torno de 0,001%.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost, official summer pool list, and IS-7 at around 0.001%.",
    probabilityStatus:
      "Estimado: chance geral de veiculo usa base comunitaria; a comunidade estimou 0,49% no Travel Suitcase 2024.",
    probabilityStatusEn:
      "Estimated: the overall vehicle chance uses community data; the community estimated 0.49% for Travel Suitcase 2024.",
    vehicles: summerVehicles,
  }),
  makePreset({
    id: "toolbox-2024",
    name: "Toolbox 2024",
    period: "8 abr 2024 a 6 mai 2024",
    periodEn: "Apr 8, 2024 to May 6, 2024",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.toolboxBox,
    heroImageUrl: officialImages.toolboxHero,
    sourceUrl: officialSources.toolbox,
    sourceSummary:
      "Custo de 60.000 SL, lista oficial de recompensas e Object 279 em torno de 0,001%.",
    sourceSummaryEn:
      "60,000 SL cost, official reward list, and Object 279 at around 0.001%.",
    officialStatus:
      "Confirmado: custo de 60.000 SL, 43 veiculos no pool oficial e Object 279 em torno de 0,001%.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost, 43 vehicles in the official pool, and Object 279 at around 0.001%.",
    probabilityStatus: estimatedWithRare,
    probabilityStatusEn: estimatedWithRareEn,
    vehicles: nuclearFootballVehicles,
  }),
  makePreset({
    id: "dragon-box-2024",
    name: "Dragon Box 2024",
    period: "1 fev 2024 a 28 fev 2024",
    periodEn: "Feb 1, 2024 to Feb 28, 2024",
    costBox: 60_000,
    costKey: 0,
    boxIconUrl: officialImages.dragonBox,
    heroImageUrl: officialImages.dragonHero,
    sourceUrl: officialSources.dragon,
    sourceSummary: "Custo de 60.000 SL e lista oficial de recompensas.",
    sourceSummaryEn: "60,000 SL cost and official reward list.",
    officialStatus:
      "Confirmado: custo de 60.000 SL e pool oficial com itens de Chronicles, Pages of History, World War, May events e aniversarios.",
    officialStatusEn:
      "Confirmed: 60,000 SL cost and an official pool containing rewards from Chronicles, Pages of History, World War, May events, and anniversaries.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: horseshoeVehicles,
  }),
  makePreset({
    id: "snowman-2023",
    name: "Snowman 2023",
    period: "20 dez 2023 a 8 jan 2024",
    periodEn: "Dec 20, 2023 to Jan 8, 2024",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.snowmanBox,
    heroImageUrl: officialImages.snowmanHero,
    sourceUrl: officialSources.snowman,
    sourceSummary: "Caixa Snowman de 10.000 SL e chave Carrot de 50.000 SL.",
    sourceSummaryEn: "10,000 SL Snowman box and 50,000 SL Carrot key.",
    officialStatus:
      "Confirmado: Snowman custava 10.000 SL e a chave Carrot custava 50.000 SL.",
    officialStatusEn:
      "Confirmed: the Snowman cost 10,000 SL and the Carrot key cost 50,000 SL.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: winterVehicles,
  }),
  makePreset({
    id: "ice-cream-bucket-2023",
    name: "Ice Cream Bucket 2023",
    period: "8 ago 2023 a 4 set 2023",
    periodEn: "Aug 8, 2023 to Sep 4, 2023",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.iceCreamBox,
    heroImageUrl: officialImages.iceCreamHero,
    sourceUrl: officialSources.iceCream,
    sourceSummary: "Caixa Ice Cream Bucket de 10.000 SL e chave Dessert Spoon de 50.000 SL.",
    sourceSummaryEn: "10,000 SL Ice Cream Bucket and 50,000 SL Dessert Spoon key.",
    officialStatus:
      "Confirmado: Ice Cream Bucket custava 10.000 SL e Dessert Spoon custava 50.000 SL.",
    officialStatusEn:
      "Confirmed: the Ice Cream Bucket cost 10,000 SL and the Dessert Spoon cost 50,000 SL.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: summerVehicles,
  }),
  makePreset({
    id: "demolition-crate-2023",
    name: "Demolition Crate 2023",
    period: "10 mai 2023 a 5 jun 2023",
    periodEn: "May 10, 2023 to Jun 5, 2023",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.demolitionBox,
    heroImageUrl: officialImages.demolitionHero,
    sourceUrl: officialSources.demolition,
    sourceSummary: "Caixa Demolition de 10.000 SL e chave Crowbar de 50.000 SL.",
    sourceSummaryEn: "10,000 SL Demolition Crate and 50,000 SL Crowbar key.",
    officialStatus:
      "Confirmado: Demolition crate custava 10.000 SL e Crowbar custava 50.000 SL.",
    officialStatusEn:
      "Confirmed: the Demolition Crate cost 10,000 SL and the Crowbar cost 50,000 SL.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: horseshoeVehicles,
  }),
  makePreset({
    id: "lucky-pinata-2023",
    name: "Lucky Pinata 2023",
    period: "23 mar 2023 a 17 abr 2023",
    periodEn: "Mar 23, 2023 to Apr 17, 2023",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.pinataBox,
    heroImageUrl: officialImages.pinataHero,
    sourceUrl: officialSources.luckyPinata,
    sourceSummary:
      "Pool oficial do Soccer Ball Pinata; Object 279 em torno de 0,001%.",
    sourceSummaryEn:
      "Official Soccer Ball Pinata pool; Object 279 at around 0.001%.",
    officialStatus:
      "Confirmado: pool oficial com mais de cem recompensas e Object 279 em torno de 0,001%; custo total padrao de caixa + chave era 60.000 SL.",
    officialStatusEn:
      "Confirmed: an official pool with more than one hundred rewards and Object 279 at around 0.001%; the standard box plus key cost was 60,000 SL.",
    probabilityStatus: estimatedWithRare,
    probabilityStatusEn: estimatedWithRareEn,
    vehicles: nuclearFootballVehicles,
  }),
  makePreset({
    id: "ice-chest-2022",
    name: "Ice Chest 2022",
    period: "20 dez 2022 a 9 jan 2023",
    periodEn: "Dec 20, 2022 to Jan 9, 2023",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.iceChestBox,
    heroImageUrl: officialImages.iceChestHero,
    sourceUrl: officialSources.iceChest,
    sourceSummary: "Caixa Ice Chest de 10.000 SL e chave Almighty Key de 50.000 SL.",
    sourceSummaryEn: "10,000 SL Ice Chest and 50,000 SL Almighty Key.",
    officialStatus:
      "Confirmado: Ice Chest custava 10.000 SL e Almighty Key custava 50.000 SL.",
    officialStatusEn:
      "Confirmed: the Ice Chest cost 10,000 SL and the Almighty Key cost 50,000 SL.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: winterVehicles,
  }),
  makePreset({
    id: "summer-cocktail-2022",
    name: "Summer Cocktail 2022",
    period: "9 ago 2022 a 29 ago 2022",
    periodEn: "Aug 9, 2022 to Aug 29, 2022",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.summerCocktailBox,
    heroImageUrl: officialImages.summerCocktailHero,
    sourceUrl: officialSources.summerCocktail,
    sourceSummary: "Caixa Summer Cocktail de 10.000 SL e chave Cocktail Umbrella de 50.000 SL.",
    sourceSummaryEn: "10,000 SL Summer Cocktail and 50,000 SL Cocktail Umbrella key.",
    officialStatus:
      "Confirmado: Summer Cocktail custava 10.000 SL e Cocktail Umbrella custava 50.000 SL.",
    officialStatusEn:
      "Confirmed: the Summer Cocktail cost 10,000 SL and the Cocktail Umbrella cost 50,000 SL.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: summerVehicles,
  }),
  makePreset({
    id: "april-chest-2022",
    name: "April's Chest 2022",
    period: "1 abr 2022 a 25 abr 2022",
    periodEn: "Apr 1, 2022 to Apr 25, 2022",
    costBox: 10_000,
    costKey: 50_000,
    boxIconUrl: officialImages.aprilBox,
    heroImageUrl: officialImages.aprilHero,
    sourceUrl: officialSources.april,
    sourceSummary: "Caixa April's Chest de 10.000 SL e chave de 50.000 SL.",
    sourceSummaryEn: "10,000 SL April's Chest and a 50,000 SL key.",
    officialStatus:
      "Confirmado: April's Chest custava 10.000 SL e a chave custava 50.000 SL.",
    officialStatusEn:
      "Confirmed: April's Chest cost 10,000 SL and the key cost 50,000 SL.",
    probabilityStatus: estimatedDefault,
    probabilityStatusEn: estimatedDefaultEn,
    vehicles: nuclearFootballVehicles,
  }),
];

export const defaultPreset = eventPresets[0];
