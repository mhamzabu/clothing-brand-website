import type { StaticImageData } from "next/image";

import oxPortrait from "@/assets/oxblood-raglan/portrait-collar.jpg";
import oxFront from "@/assets/oxblood-raglan/front.jpg";
import oxDetail from "@/assets/oxblood-raglan/detail-collar-cuff.jpg";
import oxLifestyle from "@/assets/oxblood-raglan/lifestyle-painting.jpg";

import greyWalking from "@/assets/grey-cafe-racer/walking.jpg";
import greyDoorway from "@/assets/grey-cafe-racer/doorway-zipping.jpg";
import greyStreet from "@/assets/grey-cafe-racer/street-zipping.jpg";
import greyStanding from "@/assets/grey-cafe-racer/street-standing.jpg";
import greyChest from "@/assets/grey-cafe-racer/detail-chest-pocket.jpg";
import greyCollar from "@/assets/grey-cafe-racer/detail-collar-zip.jpg";
import greyPocket from "@/assets/grey-cafe-racer/detail-pocket-zip.jpg";

import westernDoor from "@/assets/black-western/wooden-door.jpg";
import westernWalking from "@/assets/black-western/walking-street.jpg";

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
  /** Only details that can be seen in the photos or were stated by the brand. */
  details: string[];
  note?: string;
  shots: Shot[];
};

export const INSTAGRAM_URL = "https://www.instagram.com/corecourtier/";
export const INSTAGRAM_DM_URL = "https://ig.me/m/corecourtier";

export const jackets: Jacket[] = [
  {
    slug: "the-regent",
    name: "The Regent",
    type: "Oxblood raglan jacket",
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
      { src: oxLifestyle, alt: "Oxblood jacket worn over a striped shirt, seated under a painting" },
    ],
  },
  {
    slug: "the-envoy",
    name: "The Envoy",
    type: "Slate café racer",
    details: [
      "Washed slate grey finish",
      "Band collar with two-snap tab",
      "Metal zips: front, chest and hand pockets",
      "Quilted lining",
    ],
    shots: [
      { src: greyWalking, alt: "Slate café racer jacket worn open over a white tee, walking past stone" },
      { src: greyDoorway, alt: "Zipping up the slate café racer in a doorway, quilted lining showing" },
      { src: greyChest, alt: "Close-up of the chest zip pocket and collar snaps" },
      { src: greyStreet, alt: "Slate café racer worn on a city street, looking down at the zip" },
      { src: greyPocket, alt: "Close-up of the slanted zip hand pocket" },
      { src: greyCollar, alt: "Close-up of a hand pulling the metal zip" },
      { src: greyStanding, alt: "Slate café racer worn with pale trousers on a pedestrian street" },
    ],
  },
  {
    slug: "the-marshal",
    name: "The Marshal",
    type: "Black western jacket",
    details: [
      "Korean faux leather",
      "Point collar, full zip front",
      "Twin flap chest pockets with snaps",
      "Snap cuffs",
    ],
    shots: [
      { src: westernDoor, alt: "Black western jacket with flap chest pockets, worn against an old wooden door" },
      { src: westernWalking, alt: "Black western jacket worn crossing a tree-lined street" },
    ],
  },
  {
    slug: "the-baron",
    name: "The Baron",
    type: "Black raglan bomber",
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
