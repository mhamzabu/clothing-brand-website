import Link from "next/link";
import { INSTAGRAM_URL, jackets } from "@/data/jackets";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper-deep">
      <div className="container-page grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="md:col-span-6">
          <p className="wordmark text-xl sm:text-2xl">Core Courtier</p>
          <p className="mt-4 max-w-sm text-ink-soft">Quiet luxury, uncompromising form.</p>
        </div>
        <nav aria-label="Jackets" className="md:col-span-3">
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
        <div className="md:col-span-3">
          <p className="text-sm text-ink-soft">Find us</p>
          <ul className="mt-3 space-y-2">
            <li>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link-quiet">
                Instagram, @corecourtier
              </a>
            </li>
            <li>Lahore, Pakistan</li>
          </ul>
        </div>
      </div>
      <div className="container-page border-t border-line py-6 text-sm text-ink-soft">
        © 2026 Core Courtier
      </div>
    </footer>
  );
}
