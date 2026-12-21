import Link from "next/link";
import { jackets } from "@/data/jackets";
import { JacketCard } from "@/components/jacket-card";

export default function NotFound() {
  return (
    <section className="container-page py-16 md:py-24">
      <h1 className="display max-w-3xl text-[clamp(2.5rem,5.5vw,4.75rem)]">This page isn’t here.</h1>
      <p className="mt-6 max-w-md text-lg text-ink-soft">
        Every jacket is below, or go to the{" "}
        <Link href="/" className="link-quiet">
          home page
        </Link>
        .
      </p>
      <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-3">
        {jackets.map((j) => (
          <JacketCard key={j.slug} jacket={j} sizes="(min-width: 768px) 33vw, 100vw" />
        ))}
      </div>
    </section>
  );
}
