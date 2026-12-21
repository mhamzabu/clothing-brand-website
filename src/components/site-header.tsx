import Link from "next/link";
import { whatsappOrderUrl } from "@/data/jackets";
import { SiteMenu } from "@/components/site-menu";
import { HeaderAutohide } from "@/components/header-autohide";

export function SiteHeader() {
  return (
    <header id="site-header" data-hidden="false" className="site-header sticky top-0 z-40 border-b border-line bg-paper">
      <HeaderAutohide />
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" translate="no" className="wordmark text-[0.95rem] sm:text-base" aria-label="Core Courtier, home">
          Core Courtier
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 text-[0.95rem] sm:gap-8">
          <Link href="/#collection" className="hidden md:inline link-quiet">
            Collection
          </Link>
          <Link href="/#lookbook" className="hidden md:inline link-quiet">
            Lookbook
          </Link>
          <Link href="/#craft" className="hidden md:inline link-quiet">
            Craft
          </Link>
          <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="link-quiet">
            Order
          </a>
          <SiteMenu />
        </nav>
      </div>
    </header>
  );
}
