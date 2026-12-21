import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_DM_URL, jackets } from "@/data/jackets";
import { JacketCard } from "@/components/jacket-card";

import heroPortrait from "@/assets/oxblood-raglan/portrait-collar.jpg";
import detailPocket from "@/assets/grey-cafe-racer/detail-pocket-zip.jpg";
import detailCollar from "@/assets/oxblood-raglan/detail-collar-cuff.jpg";
import detailHands from "@/assets/black-raglan-bomber/detail-hands-zip.jpg";
import lookWalking from "@/assets/black-western/walking-street.jpg";
import lookStreet from "@/assets/grey-cafe-racer/street-zipping.jpg";
import lookFull from "@/assets/black-raglan-bomber/full-length-with-bag.jpg";
import lookSunglasses from "@/assets/navy-wool-bomber/sunglasses-portrait.jpg";
import lookLifestyle from "@/assets/oxblood-raglan/lifestyle-painting.jpg";

const details = [
  { src: detailPocket, alt: "Slanted metal zip pocket on the slate café racer", caption: "Metal zips, set into a washed slate finish." },
  { src: detailCollar, alt: "Raised oxblood collar and gathered cuff", caption: "A collar cut to stand up on its own." },
  { src: detailHands, alt: "Hands holding a black bomber open at the zip", caption: "Raglan shoulders that fall easy." },
];

const looks = [
  { src: lookWalking, alt: "Black western jacket worn crossing a tree-lined street" },
  { src: lookFull, alt: "Full-length look with the black raglan bomber and wide jeans" },
  { src: lookStreet, alt: "Slate café racer zipped up on a city street" },
  { src: lookSunglasses, alt: "Portrait in sunglasses wearing the navy bomber" },
  { src: lookLifestyle, alt: "Oxblood jacket worn seated beneath a painting" },
];

export default function Home() {
  const [first, ...rest] = jackets;
  return (
    <>
      {/* Hero */}
      <section className="container-page grid items-stretch gap-8 pt-6 pb-16 md:grid-cols-12 md:gap-10 md:pt-8 md:pb-24">
        <div className="relative order-1 aspect-[4/5] overflow-hidden bg-paper-deep md:order-2 md:col-span-7 md:aspect-auto md:h-[calc(100svh-8rem)] md:max-h-[820px] md:min-h-[560px]">
          <Image
            src={heroPortrait}
            alt="Model in the oxblood raglan jacket, looking back over the raised collar"
            fill
            priority
            placeholder="blur"
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover object-[50%_25%]"
          />
        </div>
        <div className="order-2 flex flex-col justify-end md:order-1 md:col-span-5 md:pb-4">
          <p className="text-ink-soft">Volume 1, FW26</p>
          <h1 className="display mt-4 text-[clamp(2.6rem,4.4vw,4.1rem)]">
            Quiet luxury, uncompromising form.
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink-soft">
            Jackets designed and constructed in Pakistan, ordered by message.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#collection" className="btn btn-solid">
              See the jackets
            </Link>
            <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="btn link-quiet px-0 sm:px-2">
              Message us on Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="scroll-mt-20 border-t border-line">
        <div className="container-page py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)]">The jackets</h2>
            <p className="max-w-sm text-ink-soft">Five pieces in this volume. Tap one for every angle.</p>
          </div>
          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-12">
            <div className="md:col-span-6 md:row-span-2">
              <JacketCard jacket={first} sizes="(min-width: 768px) 50vw, 100vw" priority />
            </div>
            {rest.map((j) => (
              <div key={j.slug} className="md:col-span-3">
                <JacketCard jacket={j} sizes="(min-width: 768px) 25vw, 100vw" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="bg-ink text-paper">
        <div className="container-page py-16 md:py-24">
          <h2 className="display max-w-2xl text-[clamp(2.25rem,4.5vw,3.75rem)]">Made to be looked at closely.</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {details.map((d) => (
              <figure key={d.caption}>
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image src={d.src} alt={d.alt} fill placeholder="blur" sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <figcaption className="mt-4 text-paper/75">{d.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Lookbook */}
      <section className="py-16 md:py-24">
        <div className="container-page flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)]">Worn, not displayed.</h2>
          <p className="max-w-sm text-ink-soft">From the FW26 shoots, in the studio and on the street.</p>
        </div>
        <div className="strip mt-12 flex gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:gap-6">
          <video
            className="aspect-[720/872] h-[min(70svh,560px)] w-auto shrink-0 bg-paper-deep object-cover"
            src="/video/studio-oxblood.mp4"
            poster="/video/studio-oxblood-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            aria-label="Studio clip: model in the oxblood jacket"
          />
          {looks.map((l) => (
            <div key={l.alt} className="relative aspect-[3/4] h-[min(70svh,560px)] shrink-0 overflow-hidden bg-paper-deep">
              <Image src={l.src} alt={l.alt} fill placeholder="blur" sizes="(min-width: 768px) 420px, 75vw" className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Craft */}
      <section id="craft" className="scroll-mt-20 border-t border-line">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-12 md:py-24">
          <div className="md:col-span-5 md:col-start-2">
            <video
              className="aspect-[9/16] w-full max-w-[420px] bg-paper-deep object-cover"
              src="/video/workshop.mp4"
              poster="/video/workshop-poster.jpg"
              autoPlay
              muted
              loop
              playsInline
              aria-label="From sketch to cutting table to sewing machine in the workshop"
            />
          </div>
          <div className="md:col-span-5">
            <h2 className="display text-[clamp(2.25rem,4.5vw,3.75rem)]">Designed and constructed in Pakistan.</h2>
            <p className="mt-6 max-w-md text-lg text-ink-soft">
              Every jacket starts as a sketch, then goes to the cutting table and the machine.
            </p>
          </div>
        </div>
      </section>

      {/* Order */}
      <section className="bg-oxblood text-oxblood-ink">
        <div className="container-page grid gap-8 py-16 md:grid-cols-12 md:items-end md:py-24">
          <div className="md:col-span-7">
            <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">Order by message.</h2>
            <p className="mt-6 max-w-md text-lg text-oxblood-ink/80">
              Send us the jacket name and your size on Instagram. We reply with price, sizes and delivery.
            </p>
          </div>
          <div className="md:col-span-5 md:text-right">
            <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-on-oxblood">
              Message @corecourtier
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
