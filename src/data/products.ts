import type { StaticImageData } from "next/image";
import barOnyx from "@/assets/photos/bar-onyx.jpg";
import kitchenGranite from "@/assets/photos/kitchen-granite.jpg";
import kitchenGreenIsland from "@/assets/photos/kitchen-green-island.jpg";
import kitchenLongIsland from "@/assets/photos/kitchen-long-island.jpg";
import kitchenQuartzSink from "@/assets/photos/kitchen-quartz-sink.jpg";
import quartzMitredEdge from "@/assets/photos/quartz-mitred-edge.jpg";
import vanityBreccia from "@/assets/photos/vanity-breccia.jpg";
import blueGreen from "@/assets/stone/blue-green.jpg";
import deepBlue from "@/assets/stone/deep-blue.jpg";
import greyFlowing from "@/assets/stone/grey-flowing.jpg";
import honeyCells from "@/assets/stone/honey-cells.jpg";
import paleGreyFleck from "@/assets/stone/pale-grey-fleck.jpg";
import whiteGreyVein from "@/assets/stone/white-grey-vein.jpg";
import creamVeined from "@/assets/stone/cream-veined.jpg";

export type Product = {
  slug: string;
  name: string;
  /** Short line for the home page. */
  summary: string;
  description: string[];
  applications: string[];
  photo: StaticImageData;
  photoAlt: string;
  /** The raw surface shown before the slab opens. */
  slab: StaticImageData;
};

export const products: Product[] = [
  {
    slug: "granite",
    name: "Natural granite",
    summary: "Granular, crystalline and tough. The working surface for kitchens that get used.",
    description: [
      "Granite is an igneous rock with a visible grain, formed as molten rock cooled slowly underground. That grain gives every slab its own pattern, from fine speckle to broad, moving bands.",
      "It is a hard-wearing choice for kitchens, bars, outdoor counters and memorials.",
    ],
    applications: ["Kitchen countertops", "Bar counters", "Fireplace surrounds", "Tombstones and plaques"],
    photo: kitchenGranite,
    photoAlt: "Kitchen with grey, strongly patterned granite worktops and dark timber cabinets",
    slab: greyFlowing,
  },
  {
    slug: "marble",
    name: "Marble",
    summary: "Soft veining and a depth that light sinks into. Chosen for rooms that should feel calm.",
    description: [
      "Marble is limestone changed by heat and pressure. Other minerals caught in the stone become its veins, which is why no two slabs match.",
      "It is softer than granite and can mark with acids such as lemon juice, so we will talk through where it suits your home and how to look after it.",
    ],
    applications: ["Bathroom vanities", "Fireplace surrounds", "Table tops", "Feature walls"],
    photo: vanityBreccia,
    photoAlt: "Bathroom vanity and basin in boldly veined purple and white marble",
    slab: creamVeined,
  },
  {
    slug: "caesarstone",
    name: "Caesarstone",
    summary: "A well-known engineered quartz surface with a consistent colour from slab to slab.",
    description: [
      "Caesarstone is a brand of engineered quartz surface. Because it is manufactured, the colour and pattern stay consistent, which helps when a kitchen needs several slabs that match.",
      "Bring us the colour you have in mind and we will confirm what is currently available.",
    ],
    applications: ["Kitchen countertops", "Kitchen islands", "Splashbacks", "Bathroom vanities"],
    photo: kitchenLongIsland,
    photoAlt: "Long white kitchen island with grey veins running down the end panel",
    slab: whiteGreyVein,
  },
  {
    slug: "engineered-quartz",
    name: "Engineered quartz",
    summary: "Crushed stone bound into an even, dependable slab for busy kitchens.",
    description: [
      "Engineered stone is a composite of crushed stone held together by a binder. The result is an even surface in plain, flecked or veined designs.",
      "It suits clients who want the look of stone with less variation between samples and the finished top.",
    ],
    applications: ["Kitchen countertops", "Islands with waterfall ends", "Reception counters", "Vanities"],
    photo: kitchenQuartzSink,
    photoAlt: "Pale quartz island worktop with a black tap in a timber kitchen",
    slab: paleGreyFleck,
  },
  {
    slug: "onyx",
    name: "Onyx",
    summary: "Translucent and banded. Lit from behind, it becomes the room’s centrepiece.",
    description: [
      "Onyx is a banded, translucent stone. Light passes through it, so it can be lit from behind to glow in a bar front, vanity or wall panel.",
      "It is a decorative stone, best used where it will be admired more than worked on.",
    ],
    applications: ["Backlit bar counters", "Feature panels", "Vanity tops", "Decorative table tops"],
    photo: barOnyx,
    photoAlt: "Bar counter in backlit onyx glowing amber in a dark room",
    slab: honeyCells,
  },
  {
    slug: "quartz",
    name: "Quartz",
    summary: "One of the hardest common minerals, with looks from quiet white to dramatic colour.",
    description: [
      "Quartz is the mineral behind some of the most durable stone surfaces. You will see it in engineered slabs and in natural stones that are rich in quartz.",
      "If you are comparing the two, tell us about the room and how it is used. We will help you weigh the look, the care and the budget.",
    ],
    applications: ["Kitchen islands", "Mitred edges and drainers", "Splashbacks", "Commercial counters"],
    photo: quartzMitredEdge,
    photoAlt: "Detail of a white quartz worktop with a precisely cut recess",
    slab: blueGreen,
  },
  {
    slug: "other-stone",
    name: "Other stone surfaces",
    summary: "Looking for something less expected? Describe it and we will help you source it.",
    description: [
      "Some projects call for a different material: a richly coloured natural stone, a honed limestone look, or a terrazzo.",
      "Send us a photograph or a sample of the surface you have in mind and we will tell you what can be done.",
    ],
    applications: ["Statement islands", "Wall cladding", "Bespoke furniture", "Custom stonework"],
    photo: kitchenGreenIsland,
    photoAlt: "Deep green stone kitchen island in a dark concrete interior",
    slab: deepBlue,
  },
];

