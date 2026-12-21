/**
 * The live address of the site. When the brand's own domain is connected,
 * set NEXT_PUBLIC_SITE_URL in Vercel (for example https://corecourtier.com)
 * or change the fallback here.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://clothing-brand-website-alpha.vercel.app").replace(/\/$/, "");
