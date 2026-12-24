import type { StaticImageData } from "next/image";
import breakfastBar from "@/assets/company/breakfast-bar.jpg";
import curvedCounter from "@/assets/company/curved-counter.jpg";
import doubleVanity from "@/assets/company/double-vanity.jpg";
import glowingIsland from "@/assets/company/glowing-island.jpg";
import goldVeinHob from "@/assets/company/gold-vein-hob.jpg";
import goldVeinIsland from "@/assets/company/gold-vein-island.jpg";
import goldVeinSink from "@/assets/company/gold-vein-sink.jpg";
import servingCounter from "@/assets/company/serving-counter.jpg";
import singleVanity from "@/assets/company/single-vanity.jpg";
import twoToneIsland from "@/assets/company/two-tone-island.jpg";
import veinedCorner from "@/assets/company/veined-corner.jpg";
import cafeGreenWall from "@/assets/photos/cafe-green-wall.jpg";
import fireplaceWhite from "@/assets/photos/fireplace-white.jpg";
import lobbyReception from "@/assets/photos/lobby-reception.jpg";
import memorialCarved from "@/assets/photos/memorial-carved.jpg";
import memorialGranite from "@/assets/photos/memorial-granite.jpg";
import plaqueDateStone from "@/assets/photos/plaque-date-stone.jpg";
import tableBreccia from "@/assets/photos/table-breccia.jpg";
import terrazzo from "@/assets/photos/terrazzo-splashback.jpg";

export const categories = [
  "Luxury kitchens",
  "Bathroom vanities",
  "Commercial projects",
  "Custom stonework",
  "Memorial stonework",
] as const;
export type Category = (typeof categories)[number];

export type GalleryItem = {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  categories: Category[];
};

/**
 * Photographs of Martin's own work. The materials are not named, because only the company knows them.
 * To add a project, put the photograph in src/assets/company and add an entry here.
 */
export const companyProjects: GalleryItem[] = [
  {
    id: "gold-vein-island",
    title: "Island with a lit shelf",
    description: "White surfaces with gold and grey veins run from the worktops down the front of the island, where a lit shelf sits under the seating.",
    image: goldVeinIsland,
    alt: "Kitchen island in white with gold veins, four black bar stools and a lit shelf",
    categories: ["Luxury kitchens"],
  },
  {
    id: "glowing-island",
    title: "Glowing centre strip",
    description: "A pale, translucent strip lit from within runs along a black island and down its end.",
    image: glowingIsland,
    alt: "Black island with a pale glowing strip across the top and down the end",
    categories: ["Luxury kitchens", "Custom stonework"],
  },
  {
    id: "two-tone-island",
    title: "Two-tone waterfall island",
    description: "Black with white veins meets white with bronze veins, and both fold down to the floor.",
    image: twoToneIsland,
    alt: "Kitchen island with a black veined band beside a white veined top, both reaching the floor",
    categories: ["Luxury kitchens"],
  },
  {
    id: "double-vanity",
    title: "Double vanity",
    description: "A thick veined top with an upstand carries two basins above floating timber drawers.",
    image: doubleVanity,
    alt: "Long veined white vanity top with two round basins on timber drawers",
    categories: ["Bathroom vanities"],
  },
  {
    id: "gold-vein-sink",
    title: "Sink to match the worktop",
    description: "The basin, worktop and splashback share one veined pattern, finished with a brass tap.",
    image: goldVeinSink,
    alt: "Sink with a brass tap, in the same gold-veined surface as the worktop and splashback",
    categories: ["Luxury kitchens", "Custom stonework"],
  },
  {
    id: "serving-counter",
    title: "Serving counter",
    description: "A long white counter over ribbed timber, with cut-outs for three serving stations.",
    image: servingCounter,
    alt: "Long white serving counter with ribbed timber front and glass-topped serving stations",
    categories: ["Commercial projects"],
  },
  {
    id: "single-vanity",
    title: "Vanity with a bold vein",
    description: "One dark and gold vein crosses the top and carries on over the front edge.",
    image: singleVanity,
    alt: "White vanity top with a dark and gold vein beside a white basin",
    categories: ["Bathroom vanities"],
  },
  {
    id: "breakfast-bar",
    title: "Breakfast bar",
    description: "A white top turns down to the floor beside dark ribbed panels.",
    image: breakfastBar,
    alt: "White breakfast bar with a waterfall end and dark ribbed front",
    categories: ["Luxury kitchens"],
  },
  {
    id: "gold-vein-hob",
    title: "Cooking area",
    description: "Burners set directly into the veined worktop, with the same pattern up the walls.",
    image: goldVeinHob,
    alt: "Four gas burners set into a gold-veined worktop with matching splashback",
    categories: ["Luxury kitchens"],
  },
  {
    id: "curved-counter",
    title: "Counter with rounded corners",
    description: "A plain white top with softened corners, wrapped around a ribbed blue-grey unit.",
    image: curvedCounter,
    alt: "White counter with rounded corners on a ribbed blue-grey base",
    categories: ["Custom stonework"],
  },
  {
    id: "veined-corner",
    title: "Worktop and splashback",
    description: "Strong veins cross the worktop and climb the wall behind it.",
    image: veinedCorner,
    alt: "Corner of a white worktop and splashback with dark and gold veins",
    categories: ["Luxury kitchens"],
  },
];

/**
 * Royalty-free photographs that show what is possible in stone. They are NOT Martin's work
 * and the gallery labels every one as illustrative. Never move one into companyProjects.
 */
export const inspiration: GalleryItem[] = [
  { id: "table-breccia", title: "Table with a story", description: "A shaped table edge in a richly coloured marble.", image: tableBreccia, alt: "Curved marble table edge in pink, green and white", categories: ["Custom stonework"] },
  { id: "fireplace-white", title: "Floor-to-ceiling surround", description: "A full-height stone panel turns a small fire into the focal point.", image: fireplaceWhite, alt: "Tall pale stone fireplace surround in a white living room", categories: ["Custom stonework"] },
  { id: "memorial-carved", title: "Carved ivy border", description: "Polished and textured areas on one stone make the carving stand out.", image: memorialCarved, alt: "Arched dark memorial stone with a carved leaf border", categories: ["Memorial stonework"] },
  { id: "memorial-granite", title: "Raised lettering", description: "Metal letters set on a speckled granite face.", image: memorialGranite, alt: "Speckled granite with the raised words In Memoriam", categories: ["Memorial stonework"] },
  { id: "plaque-date-stone", title: "Building date stone", description: "Numerals cut deep enough to read from the street.", image: plaqueDateStone, alt: "Grey stone plaque engraved with a building date, set in a red brick wall", categories: ["Custom stonework"] },
  { id: "lobby-reception", title: "Reception desk", description: "A sculpted stone desk under a double-height ceiling.", image: lobbyReception, alt: "Hotel lobby with a stone reception desk and polished floor", categories: ["Commercial projects"] },
  { id: "cafe-green-wall", title: "Café counter", description: "A pale stone counter set against deep green walls.", image: cafeGreenWall, alt: "Café with a long pale stone counter and dark green walls", categories: ["Commercial projects"] },
  { id: "terrazzo-splashback", title: "Terrazzo splashback", description: "Large chips of stone, cast into a playful surface.", image: terrazzo, alt: "Terrazzo splashback with orange and black chips behind wooden boards", categories: ["Custom stonework"] },
];
