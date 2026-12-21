import Image from "next/image";
import Link from "next/link";
import type { Jacket } from "@/data/jackets";

export function JacketCard({ jacket, sizes, priority = false }: { jacket: Jacket; sizes: string; priority?: boolean }) {
  const [main, alt] = jacket.shots;
  return (
    <Link href={`/jackets/${jacket.slug}`} className={`card group block tone-${jacket.tone}`}>
      <div className="card-media relative aspect-[3/4] overflow-hidden bg-tone-tint">
        <Image
          src={main.src}
          alt={main.alt}
          fill
          sizes={sizes}
          placeholder="blur"
          priority={priority}
          className="main-shot object-cover"
        />
        {alt && (
          <Image src={alt.src} alt="" aria-hidden fill sizes={sizes} className="alt-shot object-cover" />
        )}
      </div>
      <h3 className="card-name display mt-4 text-2xl">{jacket.name}</h3>
      <p className="mt-1 text-ink-soft">{jacket.type}</p>
      <p className="mt-1 text-sm text-ink-soft">Price on request</p>
    </Link>
  );
}
