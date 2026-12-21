"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { INSTAGRAM_DM_URL, INSTAGRAM_URL, WHATSAPP_DISPLAY, jackets, whatsappOrderUrl } from "@/data/jackets";

const sections = [
  { href: "/#collection", label: "Collection" },
  { href: "/#lookbook", label: "Lookbook" },
  { href: "/#craft", label: "Craft" },
  { href: "/#order", label: "How to order" },
  { href: "/faq", label: "Questions" },
  { href: "/delivery-and-returns", label: "Delivery and returns" },
  { href: "/contact", label: "Contact" },
];

/** The header's Menu button and the full-screen menu it opens. */
export function SiteMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(0);

  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  function show() {
    dialog.current?.showModal();
    setOpen(true);
  }
  function close() {
    dialog.current?.close();
  }

  const shot = jackets[preview].shots[0];

  return (
    <>
      <button
        type="button"
        onClick={show}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="menu-button link-quiet min-h-11"
      >
        Menu
      </button>

      <dialog ref={dialog} className="site-menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <div className="flex min-h-full flex-col">
          <div className="shrink-0 border-b border-line">
          <div className="container-page flex h-16 items-center justify-between gap-6">
            <Link href="/" onClick={close} translate="no" className="wordmark text-[0.95rem] sm:text-base" aria-label="Core Courtier, home">
              Core Courtier
            </Link>
            <button type="button" onClick={close} className="link-quiet min-h-11 text-[0.95rem]" autoFocus>
              Close
            </button>
          </div>
          </div>

          <div className="container-page grid flex-1 gap-12 py-10 md:grid-cols-12 md:py-14">
            <div className="md:col-span-7">
              <p className="text-sm text-ink-soft">The jackets</p>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {jackets.map((j, i) => (
                  <li key={j.slug} className="menu-item" style={{ "--i": i } as React.CSSProperties}>
                    <Link
                      href={`/jackets/${j.slug}`}
                      onClick={close}
                      onMouseEnter={() => setPreview(i)}
                      onFocus={() => setPreview(i)}
                      className={`card tone-${j.tone} flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6`}
                    >
                      <span className="card-name display name-italic text-[clamp(2.25rem,5vw,4rem)]">{j.name}</span>
                      <span className="flex items-center gap-3 text-ink-soft">
                        {j.type}
                        <span aria-hidden className="inline-block size-3 bg-tone" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-12 grid gap-10 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-ink-soft">On this site</p>
                  <ul className="mt-3 space-y-1 text-lg">
                    {sections.map((s) => (
                      <li key={s.href}>
                        <Link href={s.href} onClick={close} className="link-quiet inline-block py-1">
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-sm text-ink-soft">Order and follow</p>
                  <ul className="mt-3 space-y-1 text-lg">
                    <li>
                      <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="link-quiet inline-block py-1">
                        WhatsApp {WHATSAPP_DISPLAY}
                      </a>
                    </li>
                    <li>
                      <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="link-quiet inline-block py-1">
                        Message us on Instagram
                      </a>
                    </li>
                    <li>
                      <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="link-quiet inline-block py-1">
                        Follow @corecourtier
                      </a>
                    </li>
                  </ul>
                  <p className="mt-6 text-ink-soft">Lahore, Pakistan</p>
                </div>
              </div>
            </div>

            <div className="hidden md:col-span-4 md:col-start-9 md:block">
              <div className={`tone-${jackets[preview].tone} relative aspect-[3/4] overflow-hidden bg-tone-tint`}>
                <Image
                  key={jackets[preview].slug}
                  src={shot.src}
                  alt={shot.alt}
                  fill
                  sizes="30vw"
                  placeholder="blur"
                  className="menu-preview object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
