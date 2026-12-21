import type { StaticImageData } from "next/image";

import oxPortrait from "@/assets/oxblood-raglan/portrait-collar.jpg";
import oxFront from "@/assets/oxblood-raglan/front.jpg";
import oxDetail from "@/assets/oxblood-raglan/detail-collar-cuff.jpg";

import bomberFront from "@/assets/black-raglan-bomber/front-hands-in-pockets.jpg";
import bomberBag from "@/assets/black-raglan-bomber/front-with-bag.jpg";
import bomberFull from "@/assets/black-raglan-bomber/full-length-with-bag.jpg";
import bomberDetail from "@/assets/black-raglan-bomber/detail-hands-zip.jpg";

import navyFront from "@/assets/navy-wool-bomber/front.jpg";
import navyCollar from "@/assets/navy-wool-bomber/collar-close-up.jpg";
import navySunglasses from "@/assets/navy-wool-bomber/sunglasses-portrait.jpg";

export type Shot = { src: StaticImageData; alt: string };

export type Jacket = {
  slug: string;
  /** Product name. */
  name: string;
  /** Plain description shown under the name. */
  type: string;
  /** The jacket's colour, used to tint its page. Matches a .tone-* class in globals.css. */
  tone: "oxblood" | "black" | "navy" | "cognac";
  /** The colour's name, as shown on the page. */
  colour: string;
  /** Only details that can be seen in the photos or were stated by the brand. */
  details: string[];
  note?: string;
  shots: Shot[];
};

export const INSTAGRAM_URL = "https://www.instagram.com/corecourtier/";
export const INSTAGRAM_DM_URL = "https://ig.me/m/corecourtier";

/** WhatsApp for orders. The link can carry a message already written. */
export const WHATSAPP_NUMBER = "923454187487";
export const WHATSAPP_DISPLAY = "+92 345 418 7487";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export function whatsappOrderUrl(jacket?: { name: string; type: string }) {
  const text = jacket
    ? `Hi Core Courtier, I'd like to order ${jacket.name} (${jacket.type}). My size is `
    : "Hi Core Courtier, I'd like to order a jacket. ";
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export const jackets: Jacket[] = [
  {
    slug: "the-regent",
    name: "The Regent",
    type: "Oxblood raglan jacket",
    tone: "oxblood",
    colour: "Oxblood",
    details: [
      "Deep oxblood finish",
      "Raglan sleeves",
      "Point collar, full zip front",
      "Gathered cuffs and hem",
    ],
    shots: [
      { src: oxFront, alt: "Oxblood raglan jacket worn half zipped, front view" },
      { src: oxPortrait, alt: "Model looking back over the raised oxblood collar" },
      { src: oxDetail, alt: "Close-up of the oxblood collar, shoulder seam and gathered cuff" },
    ],
  },
  {
    slug: "the-baron",
    name: "The Baron",
    type: "Black raglan bomber",
    tone: "black",
    colour: "Black",
    details: [
      "Black, high-shine finish",
      "Raglan sleeves, relaxed fit",
      "Point collar, full zip front",
      "Gathered cuffs and hem",
    ],
    shots: [
      { src: bomberFront, alt: "Black raglan bomber worn open over a white vest" },
      { src: bomberFull, alt: "Full-length look: black bomber, wide light-wash jeans and a holdall" },
      { src: bomberDetail, alt: "Hands holding the bomber open at the zip" },
      { src: bomberBag, alt: "Black raglan bomber worn with a holdall" },
    ],
  },
  {
    slug: "the-admiral",
    name: "The Admiral",
    type: "Navy button bomber",
    tone: "navy",
    colour: "Navy",
    details: [
      "Deep navy",
      "Stand collar with button fastening",
      "Flap pocket",
      "Gathered contrast cuffs",
    ],
    shots: [
      { src: navyFront, alt: "Navy button bomber worn open over a black knit" },
      { src: navyCollar, alt: "Close-up of the raised navy collar against the face" },
      { src: navySunglasses, alt: "Portrait in sunglasses wearing the navy bomber" },
    ],
  },
];

export function getJacket(slug: string) {
  return jackets.find((j) => j.slug === slug);
}
