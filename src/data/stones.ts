import type { StaticImageData } from "next/image";
import backlitAmber from "@/assets/stone/backlit-amber.jpg";
import backlitWhite from "@/assets/stone/backlit-white.jpg";
import blackFlecked from "@/assets/stone/black-flecked.jpg";
import blackVeined from "@/assets/stone/black-veined.jpg";
import blackWhiteBold from "@/assets/stone/black-white-bold.jpg";
import blueGreen from "@/assets/stone/blue-green.jpg";
import blush from "@/assets/stone/blush.jpg";
import creamVeined from "@/assets/stone/cream-veined.jpg";
import deepBlue from "@/assets/stone/deep-blue.jpg";
import goldBanded from "@/assets/stone/gold-banded.jpg";
import goldGreen from "@/assets/stone/gold-green.jpg";
import greyFlowing from "@/assets/stone/grey-flowing.jpg";
import greySpeckled from "@/assets/stone/grey-speckled.jpg";
import honeyCells from "@/assets/stone/honey-cells.jpg";
import paleGreyFleck from "@/assets/stone/pale-grey-fleck.jpg";
import plainWhite from "@/assets/stone/plain-white.jpg";
import rose from "@/assets/stone/rose.jpg";
import terrazzo from "@/assets/stone/terrazzo.jpg";
import whiteBoldVein from "@/assets/stone/white-bold-vein.jpg";
import whiteCoarse from "@/assets/stone/white-coarse.jpg";
import whiteGreyVein from "@/assets/stone/white-grey-vein.jpg";
import whiteRustVein from "@/assets/stone/white-rust-vein.jpg";
import whiteSoftVein from "@/assets/stone/white-soft-vein.jpg";

export const colourGroups = ["White", "Grey", "Black", "Cream and gold", "Green and blue", "Pink"] as const;
export type ColourGroup = (typeof colourGroups)[number];

/**
 * Reference looks for the stone gallery. Names describe what you see. They are not
 * trade names or stock, so keep them descriptive unless the company confirms a range.
 */
export type Stone = {
  id: string;
  name: string;
  colour: ColourGroup;
  /** Material to put on the enquiry. Matches a product name. */
  material: string;
  /** Product sections that show this look as a variation. */
  products: string[];
  image: StaticImageData;
};

export const stones: Stone[] = [
  { id: "white-soft-vein", name: "White with soft veins", colour: "White", material: "Caesarstone", products: ["caesarstone"], image: whiteSoftVein },
  { id: "blue-green", name: "Blue-green with violet", colour: "Green and blue", material: "Quartz", products: ["quartz"], image: blueGreen },
  { id: "grey-flowing", name: "Grey, flowing bands", colour: "Grey", material: "Natural granite", products: ["granite"], image: greyFlowing },
  { id: "honey-cells", name: "Honey, translucent", colour: "Cream and gold", material: "Onyx", products: ["onyx"], image: honeyCells },
  { id: "black-veined", name: "Black with white lightning", colour: "Black", material: "Marble", products: ["marble"], image: blackVeined },
  { id: "rose", name: "Rose and coral", colour: "Pink", material: "Marble", products: ["marble"], image: rose },
  { id: "grey-speckled", name: "Grey, fine speckle", colour: "Grey", material: "Natural granite", products: ["granite"], image: greySpeckled },
  { id: "gold-banded", name: "Gold, tightly banded", colour: "Cream and gold", material: "Onyx", products: ["onyx"], image: goldBanded },
  { id: "white-grey-vein", name: "White with broad grey veins", colour: "White", material: "Engineered quartz", products: ["engineered-quartz"], image: whiteGreyVein },
  { id: "deep-blue", name: "Deep blue", colour: "Green and blue", material: "Other stone surfaces", products: ["other-stone"], image: deepBlue },
  { id: "cream-veined", name: "Cream with fine veins", colour: "Cream and gold", material: "Marble", products: ["marble"], image: creamVeined },
  { id: "black-flecked", name: "Black with silver fleck", colour: "Black", material: "Other stone surfaces", products: ["other-stone"], image: blackFlecked },
  { id: "backlit-white", name: "White and amber, backlit", colour: "White", material: "Onyx", products: ["onyx"], image: backlitWhite },
  { id: "gold-green", name: "Gold, green and violet", colour: "Green and blue", material: "Quartz", products: ["quartz"], image: goldGreen },
  { id: "pale-grey-fleck", name: "Cool lilac-grey, flecked", colour: "Grey", material: "Caesarstone", products: ["caesarstone"], image: paleGreyFleck },
  { id: "black-white-bold", name: "Black and white, bold", colour: "Black", material: "Other stone surfaces", products: [], image: blackWhiteBold },
  { id: "white-coarse", name: "White, coarse grain", colour: "White", material: "Natural granite", products: ["granite"], image: whiteCoarse },
  { id: "backlit-amber", name: "Amber, backlit", colour: "Cream and gold", material: "Quartz", products: ["quartz"], image: backlitAmber },
  { id: "white-bold-vein", name: "Warm white, bold grey veins", colour: "White", material: "Caesarstone", products: ["caesarstone"], image: whiteBoldVein },
  { id: "white-rust-vein", name: "White with rust veins", colour: "White", material: "Engineered quartz", products: ["engineered-quartz"], image: whiteRustVein },
  { id: "plain-white", name: "Plain white", colour: "White", material: "Engineered quartz", products: ["engineered-quartz"], image: plainWhite },
  { id: "terrazzo", name: "Terrazzo, large chips", colour: "White", material: "Other stone surfaces", products: ["other-stone"], image: terrazzo },
  { id: "blush", name: "Blush, translucent", colour: "Pink", material: "Onyx", products: [], image: blush },
];
