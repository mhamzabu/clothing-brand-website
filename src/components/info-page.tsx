import Link from "next/link";

const helpLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "Questions" },
  { href: "/delivery-and-returns", label: "Delivery and returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

/** Shared layout for the help and policy pages. */
export function InfoPage({
  title,
  intro,
  updated,
  current,
  children,
}: {
  title: string;
  intro: string;
  updated?: string;
  current: string;
  children: React.ReactNode;
}) {
  return (
    <div className="container-page grid gap-12 py-14 md:grid-cols-12 md:py-20">
      <nav aria-label="Help and policies" className="md:col-span-3">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 md:sticky md:top-24 md:flex-col">
          {helpLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={l.href === current ? "page" : undefined}
                className={l.href === current ? "text-ink underline underline-offset-[0.3em]" : "link-quiet text-ink-soft"}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <article className="md:col-span-8">
        <h1 className="display text-[clamp(2.5rem,5vw,4.25rem)]">{title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-ink-soft">{intro}</p>
        {updated && <p className="mt-4 text-sm text-ink-soft">Last updated {updated}</p>}
        <div className="info-body mt-12">{children}</div>
      </article>
    </div>
  );
}
