const base = "/images/stitch_task_action_tracker/stitch_task_action_tracker";
const asset = (folder: string) => base + "/" + folder + "/screen.jpeg";

export type Store = {
  id: string; name: string; category: string; categorySlug: string;
  description: string; logo: string; cover: string; featured?: boolean; whatsapp?: string;
};
export type Product = {
  slug: string; storeId: string; name: string; category: string; price: number;
  image: string; description: string; isNew?: boolean;
};

export const mallAssets = {
  mark: asset("westgate_mall_logo_mark"),
  hero: asset("westgate_mall_hero"),
  trader: asset("westgate_mall_trader_at_work"),
  shopper: asset("westgate_mall_shopper_discovery"),
  community: asset("westgate_mall_local_retail_community"),
};

export const stores: Store[] = [
  { id:"harare-wardrobe", name:"Harare Wardrobe", category:"Fashion and clothing", categorySlug:"fashion", description:"Everyday clothing and considered wardrobe staples, selected for work, weekends and everything in between.", logo:asset("harare_wardrobe_logo"), cover:asset("harare_wardrobe_cover"), featured:true },
  { id:"sole-culture", name:"Sole Culture", category:"Shoes and footwear", categorySlug:"shoes-accessories", description:"Everyday footwear for work, weekends and movement, from clean sneakers to easy slides.", logo:asset("sole_culture_logo"), cover:asset("sole_culture_cover") },
  { id:"nook-living", name:"Nook Living", category:"Home and living", categorySlug:"home-living", description:"Useful home pieces and thoughtful details that make everyday spaces feel more considered.", logo:asset("nook_living_logo"), cover:asset("nook_living_cover") },
  { id:"glow-market", name:"Glow Market", category:"Beauty and personal care", categorySlug:"beauty-care", description:"Simple daily-care essentials for a fresh, comfortable routine.", logo:asset("glow_market_logo"), cover:asset("glow_market_cover"), featured:true },
  { id:"pocket-tech", name:"Pocket Tech", category:"Electronics and tech accessories", categorySlug:"electronics", description:"Useful everyday tech accessories, from charging essentials to audio and phone protection.", logo:asset("pocket_tech_logo"), cover:asset("pocket_tech_cover") },
  { id:"little-loop-kids", name:"Little Loop Kids", category:"Children's clothing and accessories", categorySlug:"kids", description:"Comfortable everyday clothing and practical accessories for little ones.", logo:asset("little_loop_kids_logo"), cover:asset("little_loop_kids_cover") },
  { id:"fresh-basket", name:"Fresh Basket", category:"Food and fresh produce", categorySlug:"food", description:"Fresh produce and everyday market essentials for the home.", logo:asset("fresh_basket_logo"), cover:asset("fresh_basket_cover") },
  { id:"bead-bloom", name:"Bead & Bloom", category:"Handmade jewellery and gifts", categorySlug:"jewellery", description:"Small-batch handmade accessories and thoughtful gifts, finished with a personal touch.", logo:asset("bead_bloom_logo"), cover:asset("bead_bloom_cover") },
  { id:"carry-house", name:"Carry House", category:"Bags and everyday accessories", categorySlug:"bags", description:"Practical bags for everyday use, work and special occasions.", logo:asset("carry_house_logo"), cover:asset("carry_house_cover") },
  { id:"green-corner", name:"Green Corner", category:"Plants and garden essentials", categorySlug:"plants", description:"Indoor plants, simple planters and small gardening essentials.", logo:asset("green_corner_logo"), cover:asset("green_corner_cover") },
];

export const categories = [
  { id:"fashion", name:"Fashion", image:asset("category_fashion"), description:"Clothing for everyday life." },
  { id:"shoes-accessories", name:"Shoes and accessories", image:asset("category_shoes_accessories"), description:"Footwear and finishing touches." },
  { id:"home-living", name:"Home and living", image:asset("category_home_living"), description:"Useful pieces for your space." },
  { id:"beauty-care", name:"Beauty and care", image:asset("category_beauty_personal_care"), description:"Everyday personal-care essentials." },
  { id:"electronics", name:"Electronics", image:asset("category_electronics_tech"), description:"Small tech and useful accessories." },
  { id:"food", name:"Food and fresh produce", image:asset("category_food_fresh_produce"), description:"Fresh market and pantry essentials." },
  { id:"kids", name:"Kids", image:asset("little_loop_kids_cover"), description:"Clothing and useful finds for children." },
  { id:"jewellery", name:"Handmade gifts", image:asset("bead_bloom_cover"), description:"Handmade details and thoughtful gifts." },
  { id:"bags", name:"Bags", image:asset("carry_house_cover"), description:"Bags for work, weekends and more." },
  { id:"plants", name:"Plants and gardening", image:asset("green_corner_cover"), description:"A little more green for your space." },
];

export const products: Product[] = [
  { slug:"everyday-linen-shirt", storeId:"harare-wardrobe", name:"Everyday linen shirt", category:"Shirts", price:34, image:asset("harare_wardrobe_everyday_linen_shirt"), description:"A relaxed natural-fibre shirt with an easy shape and a clean, everyday finish.", isNew:true },
  { slug:"pleated-wide-leg-trousers", storeId:"harare-wardrobe", name:"Pleated wide-leg trousers", category:"Trousers", price:45, image:asset("harare_wardrobe_pleated_wide_leg_trousers"), description:"Full-length tailored trousers with a high waist and a fluid wide-leg shape." },
  { slug:"printed-cotton-day-dress", storeId:"harare-wardrobe", name:"Printed cotton day dress", category:"Dresses", price:52, image:asset("harare_wardrobe_printed_cotton_day_dress"), description:"An easy cotton day dress with a restrained geometric print and a comfortable fit." },

  { slug:"everyday-low-top-sneakers", storeId:"sole-culture", name:"Everyday low-top sneakers", category:"Sneakers", price:68, image:asset("sole_culture_everyday_low_top_sneakers"), description:"Clean everyday sneakers with simple panels, a comfortable shape and a gum-look sole.", isNew:true },
  { slug:"lightweight-running-shoes", storeId:"sole-culture", name:"Lightweight running shoes", category:"Sports footwear", price:72, image:asset("sole_culture_lightweight_running_shoes"), description:"Lightweight mesh trainers with a supportive sole for everyday movement." },
  { slug:"minimal-leather-look-slides", storeId:"sole-culture", name:"Minimal leather-look slides", category:"Slides", price:38, image:asset("sole_culture_minimal_leather_look_slides"), description:"Simple slip-on slides with a broad strap and an understated finish." },

  { slug:"woven-storage-basket", storeId:"nook-living", name:"Woven storage basket", category:"Storage", price:28, image:asset("nook_living_woven_storage_basket"), description:"A versatile woven basket for keeping everyday spaces neat and organised." },
  { slug:"ceramic-serving-bowl", storeId:"nook-living", name:"Ceramic serving bowl", category:"Tableware", price:24, image:asset("nook_living_ceramic_serving_bowl"), description:"A simple ceramic serving bowl with a tactile, hand-finished feel." },
  { slug:"textured-cotton-throw", storeId:"nook-living", name:"Textured cotton throw", category:"Soft furnishings", price:32, image:asset("nook_living_textured_cotton_throw"), description:"A soft textured throw for adding an extra layer to a sofa, chair or bed.", isNew:true },

  { slug:"daily-gentle-cleanser", storeId:"glow-market", name:"Daily gentle cleanser", category:"Skincare", price:12, image:asset("glow_market_daily_gentle_cleanser"), description:"A simple daily cleanser for a fresh, comfortable skincare routine." },
  { slug:"hydrating-daily-moisturiser", storeId:"glow-market", name:"Hydrating daily moisturiser", category:"Skincare", price:18, image:asset("glow_market_hydrating_daily_moisturiser"), description:"An everyday moisturiser with a lightweight, comfortable finish.", isNew:true },
  { slug:"whipped-body-butter", storeId:"glow-market", name:"Whipped body butter", category:"Body care", price:15, image:asset("glow_market_whipped_body_butter"), description:"A rich-feeling body-care essential for a simple daily moisturising routine." },

  { slug:"braided-usb-c-charging-cable", storeId:"pocket-tech", name:"Braided USB-C charging cable", category:"Charging", price:9, image:asset("pocket_tech_braided_usb_c_charging_cable"), description:"A flexible braided charging cable for compatible USB-C devices." },
  { slug:"compact-wireless-earbuds", storeId:"pocket-tech", name:"Compact wireless earbuds", category:"Audio", price:24, image:asset("pocket_tech_compact_wireless_earbuds"), description:"Compact wireless earbuds in a pocket-sized charging case.", isNew:true },
  { slug:"clear-protective-phone-case", storeId:"pocket-tech", name:"Clear protective phone case", category:"Phone accessories", price:18, image:asset("pocket_tech_clear_protective_phone_case"), description:"A clear protective case with a simple profile. Device compatibility should be confirmed with the store." },

  { slug:"printed-cotton-t-shirt", storeId:"little-loop-kids", name:"Printed cotton T-shirt", category:"Children's clothing", price:15, image:asset("little_loop_kids_printed_cotton_t_shirt"), description:"A comfortable cotton T-shirt with a small playful illustration." },
  { slug:"two-piece-toddler-set", storeId:"little-loop-kids", name:"Two-piece toddler set", category:"Children's clothing", price:28, image:asset("little_loop_kids_two_piece_toddler_set"), description:"A matching everyday outfit made for comfortable movement." },
  { slug:"mini-canvas-backpack", storeId:"little-loop-kids", name:"Mini canvas backpack", category:"Kids' accessories", price:22, image:asset("little_loop_kids_mini_canvas_backpack"), description:"A small canvas backpack with practical pockets and adjustable straps.", isNew:true },

  { slug:"seasonal-fruit-selection", storeId:"fresh-basket", name:"Seasonal fruit selection", category:"Fresh produce", price:18, image:asset("fresh_basket_seasonal_fruit_selection"), description:"A mixed selection of seasonal fruit for sharing at home." },
  { slug:"fresh-leafy-greens-bundle", storeId:"fresh-basket", name:"Fresh leafy greens bundle", category:"Fresh produce", price:9, image:asset("fresh_basket_fresh_leafy_greens_bundle"), description:"A fresh bundle of leafy greens for everyday cooking." },
  { slug:"everyday-pantry-hamper", storeId:"fresh-basket", name:"Everyday pantry hamper", category:"Pantry essentials", price:24, image:asset("fresh_basket_everyday_pantry_hamper"), description:"A small hamper of everyday pantry staples in one convenient selection.", isNew:true },

  { slug:"colourful-beaded-bracelet-set", storeId:"bead-bloom", name:"Colourful beaded bracelet set", category:"Bracelets", price:16, image:asset("bead_bloom_colourful_beaded_bracelet_set"), description:"A coordinated set of handmade bead bracelets in warm, playful colours." },
  { slug:"statement-drop-earrings", storeId:"bead-bloom", name:"Statement drop earrings", category:"Earrings", price:22, image:asset("bead_bloom_statement_drop_earrings"), description:"A matching pair of contemporary drop earrings with carefully arranged beadwork.", isNew:true },
  { slug:"beaded-phone-charm", storeId:"bead-bloom", name:"Beaded phone charm", category:"Accessories", price:12, image:asset("bead_bloom_beaded_phone_charm"), description:"A handmade beaded charm with a short loop and a simple clasp." },

  { slug:"structured-everyday-tote", storeId:"carry-house", name:"Structured everyday tote", category:"Totes", price:44, image:asset("carry_house_structured_everyday_tote"), description:"A structured medium-sized tote with room for everyday essentials." },
  { slug:"everyday-crossbody-bag", storeId:"carry-house", name:"Everyday crossbody bag", category:"Crossbody bags", price:38, image:asset("carry_house_everyday_crossbody_bag"), description:"A compact crossbody bag with an adjustable strap and simple closure.", isNew:true },
  { slug:"mini-evening-bag", storeId:"carry-house", name:"Mini evening bag", category:"Occasion bags", price:34, image:asset("carry_house_mini_evening_bag"), description:"A small evening bag with a clean silhouette and sculptural clasp." },

  { slug:"potted-snake-plant", storeId:"green-corner", name:"Potted snake plant", category:"Indoor plants", price:18, image:asset("green_corner_potted_snake_plant"), description:"A healthy indoor snake plant presented in a simple terracotta pot." },
  { slug:"succulent-trio", storeId:"green-corner", name:"Succulent trio", category:"Indoor plants", price:24, image:asset("green_corner_succulent_trio"), description:"A coordinated trio of small succulents in matching neutral pots.", isNew:true },
  { slug:"hand-finished-terracotta-planter", storeId:"green-corner", name:"Hand-finished terracotta planter", category:"Planters", price:22, image:asset("green_corner_hand_finished_terracotta_planter"), description:"A medium-sized terracotta planter with a subtle ribbed texture and saucer." },
];

export const getStore = (id: string) => stores.find((store) => store.id === id);
export const getProduct = (slug: string) => products.find((product) => product.slug === slug);
export const getStoreProducts = (storeId: string) => products.filter((product) => product.storeId === storeId);
