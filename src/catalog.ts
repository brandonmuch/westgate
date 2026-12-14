import blackBlazer from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/women_s_black_tailored_blazer/screen.jpeg";
import whiteShirt from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/women_s_white_oversized_button_down_shirt/screen.jpeg";
import wideLegTrousers from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/women_s_black_tailored_wide_leg_trousers/screen.jpeg";
import redKnit from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/women_s_red_fitted_knit_top/screen.jpeg";
import midiDress from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/women_s_black_minimal_midi_dress/screen.jpeg";
import denimJacket from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/women_s_dark_wash_denim_jacket/screen.jpeg";
import whitePolo from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/men_s_crisp_white_polo_shirt/screen.jpeg";
import blackShirt from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/men_s_black_tailored_shirt/screen.jpeg";
import charcoalTrousers from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/men_s_charcoal_relaxed_fit_trousers/screen.jpeg";
import redKnitwear from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/men_s_red_casual_knitwear/screen.jpeg";
import coOrd from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/contemporary_black_matching_co_ord_set/screen.jpeg";
import casualLook from "../Images/stitch_premium_fashion_catalog_photography/stitch_premium_fashion_catalog_photography/modern_white_casual_shirt_black_trouser_outfit/screen.jpeg";
import beadedBag from "../Images/765339516_18103278863598919_1614912223337127724_n..webp";
import sculptedBag from "../Images/764389095_18103278815598919_6748656927365048489_n..webp";

export type Product = {
  slug: string;
  name: string;
  category: "Women" | "Men" | "Accessories";
  kind: string;
  price: number;
  image: string;
  description: string;
  sizes?: string[];
  isNew?: boolean;
};

export const products: Product[] = [
  { slug: "tailored-black-blazer", name: "Tailored black blazer", category: "Women", kind: "Tailoring", price: 89, image: blackBlazer, description: "A clean, structured silhouette with a defined shoulder and an easy, considered fit.", sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
  { slug: "oversized-white-shirt", name: "Oversized white shirt", category: "Women", kind: "Shirts", price: 54, image: whiteShirt, description: "An everyday essential with a relaxed shape and crisp, versatile finish.", sizes: ["XS", "S", "M", "L", "XL"] },
  { slug: "wide-leg-tailored-trousers", name: "Wide-leg tailored trousers", category: "Women", kind: "Trousers", price: 68, image: wideLegTrousers, description: "A fluid wide-leg shape designed to work from day to evening.", sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
  { slug: "red-rib-knit-top", name: "Red rib-knit top", category: "Women", kind: "Knitwear", price: 42, image: redKnit, description: "A fitted rib-knit layer in a confident deep red.", sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
  { slug: "black-midi-dress", name: "Minimal black midi dress", category: "Women", kind: "Dresses", price: 76, image: midiDress, description: "A streamlined wardrobe piece with a simple, modern silhouette.", sizes: ["XS", "S", "M", "L", "XL"] },
  { slug: "dark-denim-jacket", name: "Dark denim jacket", category: "Women", kind: "Denim", price: 72, image: denimJacket, description: "A versatile denim layer with a relaxed, contemporary shape.", sizes: ["XS", "S", "M", "L", "XL"] },
  { slug: "white-polo-shirt", name: "Clean white polo", category: "Men", kind: "Shirts", price: 48, image: whitePolo, description: "An easy smart-casual staple with a clean collar and simple finish.", sizes: ["S", "M", "L", "XL", "XXL"], isNew: true },
  { slug: "black-tailored-shirt", name: "Black tailored shirt", category: "Men", kind: "Shirts", price: 58, image: blackShirt, description: "A sharp, understated shirt that moves between casual and occasion dressing.", sizes: ["S", "M", "L", "XL", "XXL"] },
  { slug: "charcoal-relaxed-trousers", name: "Charcoal relaxed trousers", category: "Men", kind: "Trousers", price: 64, image: charcoalTrousers, description: "A relaxed trouser with a clean line and easy styling potential.", sizes: ["S", "M", "L", "XL", "XXL"] },
  { slug: "red-casual-knitwear", name: "Red casual knitwear", category: "Men", kind: "Knitwear", price: 52, image: redKnitwear, description: "A red knit layer that brings a considered accent to everyday looks.", sizes: ["S", "M", "L", "XL", "XXL"], isNew: true },
  { slug: "black-co-ord-set", name: "Black co-ord set", category: "Women", kind: "Sets", price: 98, image: coOrd, description: "A coordinated look built around clean lines and a modern fit.", sizes: ["XS", "S", "M", "L", "XL"], isNew: true },
  { slug: "white-shirt-black-trouser-look", name: "White shirt and black trouser look", category: "Men", kind: "Looks", price: 96, image: casualLook, description: "A simple two-piece outfit pairing a crisp shirt with dark tailored trousers.", sizes: ["S", "M", "L", "XL", "XXL"] },
  { slug: "beaded-evening-bag", name: "Beaded evening bag", category: "Accessories", kind: "Bags", price: 65, image: beadedBag, description: "A statement accessory with tactile beaded detailing.", isNew: true },
  { slug: "sculpted-handle-bag", name: "Sculpted handle bag", category: "Accessories", kind: "Bags", price: 79, image: sculptedBag, description: "A sculptural bag with a distinctive curved handle and polished finish." },
];

export const newArrivals = products.filter((product) => product.isNew);
