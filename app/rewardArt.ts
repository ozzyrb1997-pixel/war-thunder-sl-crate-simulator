export const officialRewardArt: Record<string, string> = {
  sl: "https://static.encyclopedia.warthunder.com/gui_skin/item_type_warpoints.svg",
  camouflage:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940_ussr_object_279_f1f80746018d62ca572f66326aa8e890.jpg",
  decoration:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_lewis_gun_3f2dbe890eb76075c76750ffca70256a.png",
  decal:
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_2OP_decal_216a21ab972a73468c3b8d9c6aafd86a.png",
  "profile-icon":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/512_cardicon_gasmask_4bec1e520fbd37fcf4e8d93edb255030.png",
  "profile-frame":
    "https://staticfiles.warthunder.com/upload/image/0_2025/12_December/cupcake/winter_event_2026_silver_box_512_b024214dbd49b8567f6e6fe9d49ec9bd.png",
  "profile-background":
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/cardicon_winter_marathon_2024_512_18d41671cbb1dfca87b6317d50bde9d3.png",
  "loading-screen":
    "https://staticfiles.warthunder.com/upload/image/0_2026/4_April/NuclearFootball/940x530_news_nuclear_football_silver_trophy_a50a9aa0beb1577e26438885a021ccbb.jpg",
  booster:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/bengal_light_decor_512_9393d0a35152c9371fea884a7d1d1cf9.png",
  backup:
    "https://staticfiles.warthunder.com/upload/image/0_2024/8_August/Trophy/summer_event_2024_d54738405d1a4b2a7a4db208f344f81e.png",
  order:
    "https://staticfiles.warthunder.com/upload/image/0_2024/12_December/Silver/new_year_marks_512x512_e0a1907cb53f9a058ab29beaa80cd023.png",
  wager:
    "https://staticfiles.warthunder.com/upload/image/0_2023/3_March/Silver/silver_trophy_april_2023_940x530_text_eng_72e6add79b38a4a83f9b29b54555a1f8.jpg",
  award:
    "https://staticfiles.warthunder.com/upload/image/0_2026/2_February/Trophy/gladius_512_e0347386edb302a8bdc0f823eb5882e1.png",
};

export function rewardArtFor(categoryId: string, fallback?: string) {
  return fallback || officialRewardArt[categoryId] || officialRewardArt.award;
}
