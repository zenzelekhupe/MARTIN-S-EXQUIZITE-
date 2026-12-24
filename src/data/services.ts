import type { StaticImageData } from "next/image";
import breakfastBar from "@/assets/company/breakfast-bar.jpg";
import doubleVanity from "@/assets/company/double-vanity.jpg";
import goldVeinHob from "@/assets/company/gold-vein-hob.jpg";
import goldVeinSink from "@/assets/company/gold-vein-sink.jpg";
import servingCounter from "@/assets/company/serving-counter.jpg";
import twoToneIsland from "@/assets/company/two-tone-island.jpg";
import fireplaceBlack from "@/assets/photos/fireplace-black.jpg";
import memorialCarved from "@/assets/photos/memorial-carved.jpg";
import plaqueDateStone from "@/assets/photos/plaque-date-stone.jpg";
import tableBreccia from "@/assets/photos/table-breccia.jpg";
import tableRound from "@/assets/photos/table-round.jpg";

export type Service = {
  slug: string;
  name: string;
  description: string;
  /** Things to have ready when asking for a price. */
  tellUs: string;
  photo: StaticImageData;
  photoAlt: string;
  /** True only for photographs of Martin's own work. Everything else is labelled illustrative. */
  ownWork?: boolean;
  /** CSS object-position, for photographs whose subject is off centre. */
  focus?: string;
};

export const services: Service[] = [
  {
    slug: "kitchen-countertops",
    name: "Kitchen countertops",
    description:
      "Worktops cut, finished and fitted around your cabinets, sink and hob. We fabricate in granite, marble and engineered stone, and help you choose an edge that suits the kitchen.",
    tellUs: "Rough lengths, sink and hob positions, and the stone you like.",
    photo: goldVeinSink,
    ownWork: true,
    photoAlt: "Worktop, sink and splashback in one gold-veined pattern, with a brass tap",
  },
  {
    slug: "kitchen-islands",
    name: "Kitchen islands",
    description:
      "The island is where a slab shows its pattern best. Take the stone down the sides in a waterfall end, add an overhang for seating, or keep it to a clean, simple top.",
    tellUs: "Island size, seating, and whether you want stone down the sides.",
    photo: twoToneIsland,
    ownWork: true,
    photoAlt: "Kitchen island with a black veined band beside a white veined top, both reaching the floor",
  },
  {
    slug: "bathroom-vanities",
    name: "Bathroom vanities",
    description:
      "Vanity tops made to the width of your wall, with cut-outs for your basin and taps and matching upstands where you need them.",
    tellUs: "Vanity width and depth, and the basin you have chosen.",
    photo: doubleVanity,
    ownWork: true,
    photoAlt: "Long veined white vanity top with two round basins on timber drawers",
  },
  {
    slug: "splashbacks",
    name: "Splashbacks",
    description:
      "A single run of stone behind the hob or sink, cut around plugs and extractor, so the pattern carries on from the worktop up the wall.",
    tellUs: "Wall height and width, and where the plug points sit.",
    photo: goldVeinHob,
    ownWork: true,
    photoAlt: "Gold-veined splashback behind four gas burners",
  },
  {
    slug: "bar-counters",
    name: "Bar counters",
    description:
      "Counters for home bars, restaurants and lounges, in stone chosen to handle glasses, spills and late nights.",
    tellUs: "Counter length, height, and whether it is indoors or outdoors.",
    photo: breakfastBar,
    ownWork: true,
    focus: "50% 45%",
    photoAlt: "White breakfast bar with a waterfall end and dark ribbed front",
  },
  {
    slug: "commercial-stone",
    name: "Commercial stone surfaces",
    description:
      "Reception desks, café counters, washrooms and wall finishes for offices, shops and hospitality. We work alongside your architect, designer or builder.",
    tellUs: "Drawings if you have them, and the date the site needs to be ready.",
    photo: servingCounter,
    ownWork: true,
    focus: "35% 50%",
    photoAlt: "Long white serving counter with a ribbed timber front",
  },
  {
    slug: "table-tops",
    name: "Table tops",
    description:
      "Dining, coffee and boardroom table tops cut to your size and shape, ready for the base you already own or one your furniture maker is building.",
    tellUs: "Shape, size, and the base it will sit on.",
    photo: tableRound,
    focus: "50% 88%",
    photoAlt: "Round stone dining table with black chairs in afternoon light",
  },
  {
    slug: "fireplace-surrounds",
    name: "Fireplace surrounds",
    description:
      "Hearths, mantels and full-height surrounds that make the fireplace the centre of the room.",
    tellUs: "The fireplace model and the size of the wall around it.",
    photo: fireplaceBlack,
    photoAlt: "Living room with a large black veined stone panel above the fireplace",
  },
  {
    slug: "plaques",
    name: "Plaques",
    description:
      "Stone plaques for buildings, openings and commemorations, made to your wording and size.",
    tellUs: "The wording, the size, and where it will be mounted.",
    photo: plaqueDateStone,
    photoAlt: "Grey stone plaque engraved with a building date, set in a red brick wall",
  },
  {
    slug: "memorials",
    name: "Tombstones and memorials",
    description:
      "Designer gravestones, tombstones and memorial stonework in a wide range of stones. We take time over the design and wording with the family.",
    tellUs: "The cemetery, the wording, and any design you would like us to follow.",
    photo: memorialCarved,
    photoAlt: "Polished dark memorial stone with carved ivy leaves",
  },
  {
    slug: "custom-fabrication",
    name: "Custom stone fabrication",
    description:
      "If it can be made in stone, ask us. Shelves, cladding, steps, furniture pieces and one-off designs are fabricated to your drawing or sketch.",
    tellUs: "A sketch, a photograph or a drawing with sizes.",
    photo: tableBreccia,
    photoAlt: "Curved table edge in pink, green and white marble",
  },
];
