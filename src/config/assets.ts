/**
 * Centralized asset inventory for Grand Turan.
 *
 * Uses verified original brand/hero assets in /public/assets/aistudio/
 * and freshly generated high-resolution travel photography in /src/assets/images/.
 * Relative paths (`./...`) are used for GitHub Pages subpath & custom-domain compatibility.
 */
export const ASSET_INVENTORY = {
  // Original verified brand, hero & historic Cairo photography
  brandBlueLogo: './assets/aistudio/image_67ebdf4d.png',
  logo: './assets/aistudio/logo_842943b1.png',
  favicon: './assets/aistudio/image_67ebdf4d.png',
  heroBanner: './assets/aistudio/banner-image_df41e7a7.jpg',
  egyptCairoCitadel: './assets/aistudio/Egypt2_950b3f9c.webp',

  // Core destination, offer, and experience photography
  turkeyTour: './src/assets/images/turkey_istanbul_tour_1795949260723.jpg',
  egyptTour: './src/assets/images/egypt_cairo_pyramids_1795949260506.jpg',
  dubaiTour: './src/assets/images/dubai_marina_skyline_1795949260336.jpg',
  experienceBg: './src/assets/images/experience_airline_horizon_1795949261381.jpg',
  offerInternational: './src/assets/images/offer_international_travel_1795949261425.jpg',
  offerUzbekistan: './src/assets/images/offer_uzbekistan_samarkand_1795949261849.jpg',

  // Tour Packages, Egypt Nile Invitation, Europe Alps & Visa visuals
  tourPackagesGlobal: './src/assets/images/tour_packages_global_1795952210174.jpg',
  egyptCairoNile: './src/assets/images/egypt_cairo_nile_1795952210737.jpg',
  visaSriLanka: './src/assets/images/visa_srilanka_vista_1795952211740.jpg',
  visaGeorgia: './src/assets/images/visa_georgia_tbilisi_1795952211514.jpg',
  visaThailand: './src/assets/images/visa_thailand_krabi_1795952212130.jpg',
  tourEuropeAlps: './src/assets/images/tour_europe_alps_1795952212338.jpg',

  // Dedicated photography for Bali, Vietnam, Azerbaijan, France, China, and Qatar
  tourBaliIndonesia: './src/assets/images/tour_bali_indonesia_1795953217392.jpg',
  tourVietnamHalong: './src/assets/images/tour_vietnam_halong_1795953218360.jpg',
  tourAzerbaijanBaku: './src/assets/images/tour_azerbaijan_baku_1795953218933.jpg',
  tourFranceParis: './src/assets/images/tour_france_paris_1795953219130.jpg',
  tourChinaBeijing: './src/assets/images/tour_china_beijing_1795953219299.jpg',
  tourQatarDoha: './src/assets/images/tour_qatar_doha_1795953219403.jpg',

  // Newly generated Visa country photography
  visaTajikistanPamir: './src/assets/images/visa_tajikistan_pamir_1795954500110.jpg',
  visaRussiaMoscow: './src/assets/images/visa_russia_moscow_1795954500856.jpg',
  visaCambodiaAngkor: './src/assets/images/visa_cambodia_angkor_1795954501489.jpg',
  visaSaudiaRiyadh: './src/assets/images/visa_saudia_riyadh_1795954501522.jpg',
  visaMoroccoChefchaouen: './src/assets/images/visa_morocco_chefchaouen_1795954501804.jpg',
  visaBahrainManama: './src/assets/images/visa_bahrain_manama_1795954502344.jpg',
  visaLaosLuangprabang: './src/assets/images/visa_laos_luangprabang_1795955299576.jpg',
  visaEthiopiaLalibela: './src/assets/images/visa_ethiopia_lalibela_1795955300036.jpg',
  visaMontserratCaribbean: './src/assets/images/visa_montserrat_caribbean_1795955299944.jpg',
  visaMyanmarBagan: './src/assets/images/visa_myanmar_bagan_1795955300014.jpg',
  visaIndiaTajmahal: './src/assets/images/visa_india_tajmahal_1795955300387.jpg',
  visaPakistanHunza: './src/assets/images/visa_pakistan_hunza_1795955299598.jpg',

  // Optional slots
  reviewerAvatar: null as string | null,
  subscribeIcon: null as string | null,
} as const;
