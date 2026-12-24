import type { StaticImageData } from "next/image";
import profileDark from "@/assets/company/profile-dark-kitchen.jpg";
import profileHob from "@/assets/company/profile-grey-kitchen-hob.jpg";
import profileIsland from "@/assets/company/profile-grey-kitchen-island.jpg";
import barMarbleStools from "@/assets/photos/bar-marble-stools.jpg";
import cafeGreenWall from "@/assets/photos/cafe-green-wall.jpg";
import fireplaceWhite from "@/assets/photos/fireplace-white.jpg";
import kitchenBlackStools from "@/assets/photos/kitchen-black-stools.jpg";
import kitchenGoldVein from "@/assets/photos/kitchen-gold-vein.jpg";
import kitchenGranite from "@/assets/photos/kitchen-granite.jpg";
import kitchenMarbleSink from "@/assets/photos/kitchen-marble-sink.jpg";
import kitchenPlant from "@/assets/photos/kitchen-plant-worktop.jpg";
import kitchenVase from "@/assets/photos/kitchen-vase-island.jpg";
import lobbyCorridor from "@/assets/photos/lobby-corridor.jpg";
import lobbyReception from "@/assets/photos/lobby-reception.jpg";
import memorialCarved from "@/assets/photos/memorial-carved.jpg";
import memorialGranite from "@/assets/photos/memorial-granite.jpg";
import plaqueDateStone from "@/assets/photos/plaque-date-stone.jpg";
import tableBreccia from "@/assets/photos/table-breccia.jpg";
import terrazzo from "@/assets/photos/terrazzo-splashback.jpg";
import vanityGreen from "@/assets/photos/vanity-green.jpg";
import vanityLong from "@/assets/photos/vanity-long-stone.jpg";
import vanityOnyx from "@/assets/photos/vanity-onyx.jpg";
import vanityStoneBasin from "@/assets/photos/vanity-stone-basin.jpg";

export const categories = [
  "Luxury kitchens",
  "Granite countertops",
  "Marble installations",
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
 * Photographs from Martin's own 2022 business profile.
 * To add a completed project, put the photograph in src/assets/company and add an entry here.
 */
export const companyProjects: GalleryItem[] = [
  {
    id: "profile-dark-kitchen",
    title: "Dark kitchen with veined splashback",
    description: "Pale veined stone behind the cooker, with matching worktops against dark, high-gloss cabinets.",
    image: profileDark,
    alt: "Kitchen with a pale veined stone splashback, steel extractor and dark glossy cabinets",
    categories: ["Luxury kitchens"],
  },
  {
    id: "profile-grey-kitchen-hob",
    title: "Grey kitchen, hob and splashback",
    description: "A white splashback rising from the worktop behind a gas hob.",
    image: profileHob,
    alt: "White splashback and worktop with a gas hob, next to a window",
    categories: ["Luxury kitchens"],
  },
  {
    id: "profile-grey-kitchen-island",
    title: "Grey kitchen, island",
    description: "The same kitchen’s island, with the top and end panel in one warm, plain stone.",
    image: profileIsland,
    alt: "Plain warm-toned island worktop in front of grey cabinets",
    categories: ["Luxury kitchens"],
  },
];

/**
 * Royalty-free photographs that show what is possible in stone. They are NOT Martin's work
 * and the gallery labels every one as illustrative. Never move one into companyProjects.
 */
export const inspiration: GalleryItem[] = [
  { id: "kitchen-vase-island", title: "Layered browns", description: "A thick-edged island top set against timber and a cooler stone splashback.", image: kitchenVase, alt: "Brown stone island with a white vase in a timber kitchen", categories: ["Luxury kitchens"] },
  { id: "vanity-onyx", title: "Banded vanity", description: "A solid vanity block that lets the stone’s bands wrap the corner.", image: vanityOnyx, alt: "Bathroom vanity block in cream and rust banded stone", categories: ["Bathroom vanities", "Marble installations"] },
  { id: "bar-marble-stools", title: "Long bar, low light", description: "One long pale counter carries the whole room.", image: barMarbleStools, alt: "Long pale stone bar with a row of round stools in a dark room", categories: ["Commercial projects"] },
  { id: "kitchen-granite", title: "Granite across every surface", description: "Movement in the granite links the island, the run and the breakfast bar.", image: kitchenGranite, alt: "Large kitchen with patterned grey granite worktops", categories: ["Granite countertops", "Luxury kitchens"] },
  { id: "kitchen-gold-vein", title: "Rust veins, matched", description: "Island, end panel and splashback share the same veined look.", image: kitchenGoldVein, alt: "White kitchen island and splashback with rust-coloured veins", categories: ["Luxury kitchens", "Marble installations"] },
  { id: "memorial-carved", title: "Carved ivy border", description: "Polished and textured areas on one stone make the carving stand out.", image: memorialCarved, alt: "Arched dark memorial stone with a carved leaf border", categories: ["Memorial stonework"] },
  { id: "vanity-stone-basin", title: "Basin cut from the slab", description: "A sloped basin formed in the same stone as the top.", image: vanityStoneBasin, alt: "Integrated sloped stone basin with a black wall tap", categories: ["Bathroom vanities", "Custom stonework"] },
  { id: "lobby-reception", title: "Reception desk", description: "A sculpted stone desk under a double-height ceiling.", image: lobbyReception, alt: "Hotel lobby with a stone reception desk and polished floor", categories: ["Commercial projects"] },
  { id: "kitchen-marble-sink", title: "Quiet white kitchen", description: "Fine grey veins on a pale island, kept simple.", image: kitchenMarbleSink, alt: "Pale veined island with an undermounted sink and arched tap", categories: ["Luxury kitchens", "Marble installations"] },
  { id: "table-breccia", title: "Table with a story", description: "A shaped table edge in a richly coloured marble.", image: tableBreccia, alt: "Curved marble table edge in pink, green and white", categories: ["Custom stonework", "Marble installations"] },
  { id: "vanity-long-stone", title: "One long shelf", description: "A single stone top runs wall to wall beneath an arched mirror.", image: vanityLong, alt: "Long pale stone vanity in a warm neutral bathroom", categories: ["Bathroom vanities"] },
  { id: "memorial-granite", title: "Raised lettering", description: "Metal letters set on a speckled granite face.", image: memorialGranite, alt: "Speckled granite with the raised words In Memoriam", categories: ["Memorial stonework"] },
  { id: "fireplace-white", title: "Floor-to-ceiling surround", description: "A full-height stone panel turns a small fire into the focal point.", image: fireplaceWhite, alt: "Tall pale stone fireplace surround in a white living room", categories: ["Custom stonework", "Marble installations"] },
  { id: "cafe-green-wall", title: "Café counter", description: "A pale stone counter set against deep green walls.", image: cafeGreenWall, alt: "Café with a long pale stone counter and dark green walls", categories: ["Commercial projects"] },
  { id: "kitchen-black-stools", title: "Island with a waterfall end", description: "The stone folds over the edge and meets the floor.", image: kitchenBlackStools, alt: "White stone island with a waterfall end and black stools", categories: ["Luxury kitchens"] },
  { id: "vanity-green", title: "Colour below, stone above", description: "A plain pale top steadies a strong cabinet colour.", image: vanityGreen, alt: "Green double vanity with a white top beside a marble shower", categories: ["Bathroom vanities"] },
  { id: "terrazzo-splashback", title: "Terrazzo splashback", description: "Large chips of stone, cast into a playful surface.", image: terrazzo, alt: "Terrazzo splashback with orange and black chips behind wooden boards", categories: ["Custom stonework"] },
  { id: "lobby-corridor", title: "Stone-clad corridor", description: "Large panels keep the joints few and the lines clean.", image: lobbyCorridor, alt: "Corridor clad in warm textured stone", categories: ["Commercial projects"] },
  { id: "plaque-date-stone", title: "Building date stone", description: "Numerals cut deep enough to read from the street.", image: plaqueDateStone, alt: "Grey stone plaque engraved with a building date, set in a red brick wall", categories: ["Custom stonework"] },
  { id: "kitchen-plant-worktop", title: "Worktop in evening light", description: "Low light shows the depth in a polished surface.", image: kitchenPlant, alt: "Veined worktop with a single mug in soft light", categories: ["Marble installations"] },
];
