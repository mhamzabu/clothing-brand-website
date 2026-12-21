import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import type { Jacket } from "@/data/jackets";

export function JacketCard({
  jacket,
  sizes,
  priority = false,
  className = "",
}: {
  jacket: Jacket;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const [main, alt] = jacket.shots;
  return (
    <Link href={`/jackets/${jacket.slug}`} className={`card group block tone-${jacket.tone} ${className}`}>
      <ViewTransition name={`jacket-${jacket.slug}`} share="morph" default="none">
        <div className="card-media relative aspect-[3/4] overflow-hidden bg-tone-tint">
          <Image
            src={main.src}
            alt={main.alt}
            fill
            sizes={sizes}
            placeholder="blur"
            loading={priority ? "eager" : undefined}
            className="main-shot object-cover"
          />
          {alt && <Image src={alt.src} alt="" aria-hidden fill sizes={sizes} className="alt-shot object-cover" />}
        </div>
      </ViewTransition>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="card-name display name-italic text-[clamp(1.75rem,2.4vw,2.25rem)]">{jacket.name}</h3>
        <span aria-hidden className="inline-block size-3 shrink-0 bg-tone" />
      </div>
      <p className="mt-1 text-ink-soft">{jacket.type}</p>
      <p className="mt-1 text-sm text-ink-soft">Price on request</p>
    </Link>
  );
}
