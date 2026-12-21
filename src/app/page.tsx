import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_DM_URL, jackets, whatsappOrderUrl } from "@/data/jackets";
import { JacketCard } from "@/components/jacket-card";
import { LoopVideo } from "@/components/loop-video";
import { OrderSteps } from "@/components/order-steps";
import { SITE_URL } from "@/data/site";

import heroImage from "@/assets/campaign/hero-oxblood-woman.jpg";
import detailCollar from "@/assets/oxblood-raglan/detail-collar-cuff.jpg";
import detailHands from "@/assets/black-raglan-bomber/detail-hands-zip.jpg";
import detailNavy from "@/assets/navy-wool-bomber/collar-close-up.jpg";
import lookPortrait from "@/assets/oxblood-raglan/portrait-collar.jpg";
import lookFull from "@/assets/black-raglan-bomber/full-length-with-bag.jpg";
import lookSunglasses from "@/assets/navy-wool-bomber/sunglasses-portrait.jpg";
import lookBag from "@/assets/black-raglan-bomber/front-with-bag.jpg";

const looks = [
  { src: lookPortrait, alt: "Model looking back over the raised collar of The Regent", name: "The Regent", slug: "the-regent" },
  { src: lookFull, alt: "Full-length look with The Baron and wide light-wash jeans", name: "The Baron", slug: "the-baron" },
  { src: lookSunglasses, alt: "Portrait in sunglasses wearing The Admiral", name: "The Admiral", slug: "the-admiral" },
  { src: lookBag, alt: "The Baron worn with a holdall", name: "The Baron", slug: "the-baron" },
];

const stagger = ["md:mt-0", "md:mt-24", "md:mt-48"];

const brandData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Core Courtier",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  sameAs: ["https://www.instagram.com/corecourtier/"],
  contactPoint: { "@type": "ContactPoint", contactType: "sales", telephone: "+92-345-4187487" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brandData) }} />
      {/* Hero */}
      <section className="container-page grid items-stretch gap-8 pt-6 pb-16 md:grid-cols-12 md:gap-10 md:pt-8 md:pb-24">
        <div className="order-1 md:order-2 md:col-span-6 md:flex md:justify-end">
          <div className="hero-unveil relative aspect-[1072/1424] w-full overflow-hidden bg-paper-deep md:h-[calc(100svh-8rem)] md:max-h-[820px] md:min-h-[560px] md:w-auto">
            <Image
              src={heroImage}
              alt="Core Courtier campaign: model holding the collar of an oxblood jacket"
              fill
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 768px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <div className="order-2 flex flex-col justify-between gap-12 md:order-1 md:col-span-6 md:pb-2">
          <p className="hero-line text-ink-soft" style={{ "--i": 0 } as React.CSSProperties}>
            Volume 1, FW26
          </p>
          <div>
            <h1 className="display text-[clamp(2.9rem,4.8vw,4.6rem)]">
              <span className="hero-line" style={{ "--i": 1 } as React.CSSProperties}>
                Quiet luxury,
              </span>{" "}
              <span className="hero-line" style={{ "--i": 2 } as React.CSSProperties}>
                uncompromising form.
              </span>
            </h1>
            <p className="hero-line mt-6 max-w-md text-lg text-ink-soft" style={{ "--i": 3 } as React.CSSProperties}>
              Jackets designed and constructed in Pakistan, ordered by message.
            </p>
            <nav
              aria-label="The jackets"
              className="hero-line mt-10"
              style={{ "--i": 4 } as React.CSSProperties}
            >
              <ul className="divide-y divide-line border-y border-line">
                {jackets.map((j) => (
                  <li key={j.slug}>
                    <Link
                      href={`/jackets/${j.slug}`}
                      className={`card tone-${j.tone} flex items-baseline justify-between gap-4 py-3`}
                    >
                      <span className="card-name display name-italic text-2xl">{j.name}</span>
                      <span className="flex items-center gap-3 text-sm text-ink-soft">
                        {j.type}
                        <span aria-hidden className="inline-block size-2.5 bg-tone" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="hero-line mt-8 flex flex-wrap gap-3" style={{ "--i": 5 } as React.CSSProperties}>
              <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Order on WhatsApp
              </a>
              <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="btn link-quiet px-0 sm:px-2">
                or on Instagram
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="border-t border-line">
        <div className="container-page grid gap-8 py-20 md:grid-cols-12 md:py-32">
          <p data-reveal className="display text-[clamp(2.25rem,4.8vw,4.5rem)] md:col-span-10">
            Three jackets for autumn and winter, designed and constructed in Pakistan. You order each one by sending
            us a message.
          </p>
        </div>
      </section>

      {/* Collection */}
      <section id="collection" className="collection scroll-mt-20 border-t border-line">
        <div className="container-page pt-16 pb-24 md:pt-24 md:pb-40">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 data-reveal className="display text-[clamp(2.75rem,6.2vw,5.5rem)]">
              The jackets
            </h2>
            <p className="max-w-sm text-ink-soft">Tap a jacket for every angle.</p>
          </div>
          <div className="mt-12 grid gap-x-10 gap-y-16 md:mt-16 md:grid-cols-3">
            {jackets.map((j, i) => (
              <JacketCard
                key={j.slug}
                jacket={j}
                className={stagger[i % stagger.length]}
                sizes="(min-width: 768px) 33vw, 100vw"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Details */}
      <section className="bg-ink text-paper">
        <div className="container-page grid gap-10 py-16 md:grid-cols-12 md:gap-12 md:py-28">
          <figure className="md:col-span-7">
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={detailCollar}
                alt="Raised oxblood collar and gathered cuff on The Regent"
                fill
                placeholder="blur"
                sizes="(min-width: 768px) 55vw, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-4 text-paper/75">
              <Link href="/jackets/the-regent" className="link-quiet display name-italic text-lg text-paper">
                The Regent
              </Link>, a collar cut to stand up on
              its own.
            </figcaption>
          </figure>
          <div className="flex flex-col justify-between gap-12 md:col-span-5">
            <h2 data-reveal className="display text-[clamp(2.75rem,5.8vw,5.25rem)]">
              Made to be looked at closely.
            </h2>
            <div className="grid grid-cols-2 gap-4 md:gap-6">
              {[
                { src: detailHands, alt: "Hands holding The Baron open at the zip", name: "The Baron", text: "raglan shoulders that fall easy." },
                { src: detailNavy, alt: "The Admiral's navy collar raised against the face", name: "The Admiral", text: "buttoned high, worn close." },
              ].map((d) => (
                <figure key={d.name}>
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image src={d.src} alt={d.alt} fill placeholder="blur" sizes="(min-width: 768px) 20vw, 50vw" className="object-cover" />
                  </div>
                  <figcaption className="mt-3 text-sm text-paper/75">
                    <Link
                      href={`/jackets/${d.name.toLowerCase().replace(" ", "-")}`}
                      className="link-quiet display name-italic text-base text-paper"
                    >
                      {d.name}
                    </Link>, {d.text}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lookbook: pinned on wide screens, swipe on phones */}
      <section id="lookbook" className="lookbook scroll-mt-16" aria-labelledby="lookbook-head">
        <div className="lookbook-pin py-16 md:py-20">
          <div className="container-page flex flex-wrap items-end justify-between gap-4">
            <h2 id="lookbook-head" data-reveal className="display text-[clamp(2.75rem,6.2vw,5.5rem)]">
              Worn, not displayed.
            </h2>
            <p className="max-w-sm text-ink-soft">From the FW26 studio shoot.</p>
          </div>
          <div className="strip mt-10 flex gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:mt-12 md:gap-6">
            <LoopVideo
              src="/video/studio-oxblood.mp4"
              poster="/video/studio-oxblood-poster.jpg"
              label="Studio clip: model in the oxblood jacket"
              className="aspect-[720/872] h-[min(60svh,540px)]"
            />
            {looks.map((l) => (
              <figure key={l.alt} className="shrink-0">
                <div className="relative aspect-[3/4] h-[min(60svh,540px)] overflow-hidden bg-paper-deep">
                  <Image src={l.src} alt={l.alt} fill placeholder="blur" sizes="(min-width: 768px) 420px, 75vw" className="object-cover" />
                </div>
                <figcaption className="mt-3">
                  <Link href={`/jackets/${l.slug}`} className="link-quiet display name-italic text-lg">
                    {l.name}
                  </Link>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Craft */}
      <section id="craft" className="scroll-mt-20 bg-stone">
        <div className="container-page grid items-center gap-10 py-16 md:grid-cols-12 md:py-28">
          <div className="md:col-span-5 md:col-start-2">
            <LoopVideo
              src="/video/workshop.mp4"
              poster="/video/workshop-poster.jpg"
              label="From sketch to cutting table to sewing machine in the workshop"
              className="aspect-[9/16] w-full max-w-[420px]"
            />
          </div>
          <div className="md:col-span-5">
            <h2 data-reveal className="display text-[clamp(2.75rem,5.8vw,5.25rem)]">
              Designed and constructed in Pakistan.
            </h2>
            <p className="mt-6 max-w-md text-lg text-ink-soft">
              Every jacket starts as a sketch, then goes to the cutting table and the machine.
            </p>
          </div>
        </div>
      </section>

      {/* Order */}
      <section id="order" className="bg-oxblood text-oxblood-ink">
        <div className="container-page py-20 md:py-32">
          <h2 data-reveal className="display text-[clamp(3rem,10vw,9.5rem)] leading-[0.95]">
            Order by message.
          </h2>
          <OrderSteps className="mt-12 md:mt-16" />
          <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-on-oxblood">
                Message on WhatsApp
              </a>
              <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">
                or @corecourtier on Instagram
              </a>
          </div>
        </div>
      </section>
    </>
  );
}
