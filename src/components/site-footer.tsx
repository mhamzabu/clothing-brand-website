import Link from "next/link";
import { INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL, jackets, whatsappOrderUrl } from "@/data/jackets";

const help = [
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "Questions" },
  { href: "/delivery-and-returns", label: "Delivery and returns" },
];
const legal = [
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="container-page grid grid-cols-2 gap-x-8 gap-y-12 py-16 md:grid-cols-12 md:py-20">
        <div className="col-span-2 md:col-span-4">
          <p className="wordmark text-xl sm:text-2xl">Core Courtier</p>
          <p className="mt-4 max-w-xs text-ink-soft">Quiet luxury, uncompromising form.</p>
          <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-solid mt-8">
            Message us to order
          </a>
        </div>
        <nav aria-label="Jackets" className="md:col-span-2 md:col-start-6">
          <p className="text-sm text-ink-soft">Jackets</p>
          <ul className="mt-3 space-y-2">
            {jackets.map((j) => (
              <li key={j.slug}>
                <Link href={`/jackets/${j.slug}`} className="link-quiet">
                  {j.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Help" className="md:col-span-2">
          <p className="text-sm text-ink-soft">Help</p>
          <ul className="mt-3 space-y-2">
            {help.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-quiet">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-2">
          <p className="text-sm text-ink-soft">Find us</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">
                WhatsApp <span className="whitespace-nowrap">{WHATSAPP_DISPLAY}</span>
              </a>
            </li>
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">
                Instagram
              </a>
            </li>
            <li>Lahore, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="container-page flex flex-wrap items-center justify-between gap-4 border-t border-line py-6 text-sm text-ink-soft">
        <p>© 2026 Core Courtier</p>
        <ul className="flex gap-6">
          {legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="link-quiet">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
