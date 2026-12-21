import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSTAGRAM_DM_URL, getJacket, jackets, whatsappOrderUrl } from "@/data/jackets";
import { JacketCard } from "@/components/jacket-card";
import { JacketGallery } from "@/components/jacket-gallery";
import { OrderSteps } from "@/components/order-steps";
import { SITE_URL } from "@/data/site";

export function generateStaticParams() {
  return jackets.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata(props: PageProps<"/jackets/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const jacket = getJacket(slug);
  if (!jacket) return {};
  return {
    title: `${jacket.name}, ${jacket.type}`,
    description: `${jacket.name}, ${jacket.type.toLowerCase()} by Core Courtier. ${jacket.details.join(". ")}.`,
    openGraph: { images: [{ url: jacket.shots[0].src.src }] },
  };
}

export default async function JacketPage(props: PageProps<"/jackets/[slug]">) {
  const { slug } = await props.params;
  const jacket = getJacket(slug);
  if (!jacket) notFound();
  const others = jackets.filter((j) => j.slug !== jacket.slug).slice(0, 4);

  const productData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${jacket.name}, ${jacket.type}`,
    description: jacket.details.join(". ") + ".",
    color: jacket.colour,
    image: jacket.shots.map((s) => `${SITE_URL}${s.src.src}`),
    url: `${SITE_URL}/jackets/${jacket.slug}`,
    brand: { "@type": "Brand", name: "Core Courtier" },
  };

  return (
    <div className={`tone-${jacket.tone} pb-20 md:pb-0`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productData).replace(/</g, "\\u003c") }}
      />
      <div className="bg-tone-tint">
      <div className="container-page grid gap-10 pt-6 pb-16 md:grid-cols-12 md:pt-8 md:pb-24">
        <div className="md:col-span-7">
          <JacketGallery jacket={jacket} />
        </div>

        <aside className="md:col-span-5">
          <div className="md:sticky md:top-24">
            <Link href="/#collection" className="link-quiet text-sm text-ink-soft">
              All jackets
            </Link>
            <h1 className="display name-italic mt-6 text-[clamp(2.75rem,5vw,4.5rem)]">{jacket.name}</h1>
            <p className="mt-3 text-lg">{jacket.type}</p>
            <p className="mt-4 flex items-center gap-3">
              <span aria-hidden className="inline-block size-5 bg-tone ring-1 ring-ink/15" />
              <span>Colour: {jacket.colour}</span>
            </p>
            <p className="mt-1 text-ink-soft">Price and sizes on request</p>
            <ul className="mt-8 divide-y divide-line border-y border-line">
              {jacket.details.map((d) => (
                <li key={d} className="py-3">
                  {d}
                </li>
              ))}
            </ul>
            <a
              href={whatsappOrderUrl(jacket)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tone mt-8 w-full"
            >
              Order on WhatsApp
            </a>
            <p className="mt-4 text-sm text-ink-soft">
              Opens WhatsApp with “{jacket.name}” already written. Add your size and send. Prefer Instagram?{" "}
              <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="link-quiet text-ink">
                Message @corecourtier
              </a>
              .
            </p>
          </div>
        </aside>
      </div>
      </div>

      <section className="bg-tone text-tone-ink">
        <div className="container-page grid gap-8 py-14 md:grid-cols-12 md:items-end md:py-20">
          <h2 data-reveal className="display name-italic text-[clamp(2.5rem,5.5vw,4.75rem)] md:col-span-8">
            {jacket.name}, in {jacket.colour.toLowerCase()}.
          </h2>
          <div className="md:col-span-4 md:text-right">
            <a href={whatsappOrderUrl(jacket)} target="_blank" rel="noopener noreferrer" className="btn btn-on-tone">
              Order on WhatsApp
            </a>
          </div>
          <OrderSteps jacketName={jacket.name} className="md:col-span-12" />
        </div>
      </section>

      <section className="bg-paper">
        <div className="container-page py-16 md:py-24">
          <h2 data-reveal className="display text-[clamp(2rem,3.5vw,3rem)]">More jackets</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {others.map((j) => (
              <JacketCard key={j.slug} jacket={j} sizes="(min-width: 640px) 50vw, 100vw" />
            ))}
          </div>
        </div>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper/95 px-[var(--gutter)] pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
        <a href={whatsappOrderUrl(jacket)} target="_blank" rel="noopener noreferrer" className="btn btn-tone w-full">
          Order <span className="display name-italic text-lg">{jacket.name}</span>
        </a>
      </div>
    </div>
  );
}
