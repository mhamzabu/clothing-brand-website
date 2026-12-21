import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { INSTAGRAM_DM_URL } from "@/data/jackets";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What information the Core Courtier website collects and how it is used.",
};

export default function PrivacyPage() {
  return (
    <InfoPage
      title="Privacy"
      intro="This site has no accounts, no forms and no checkout. Here is what it does collect, and what happens to what you send us."
      updated="21 December 2026"
      current="/privacy"
    >
      <h2>Visiting the site</h2>
      <p>
        We use Vercel Web Analytics to count visits and see which pages are read. It does not use cookies and does not
        identify you personally. The site is hosted by Vercel, whose servers keep standard technical logs.
      </p>
      <h2>Messaging us</h2>
      <p>
        Orders happen in WhatsApp and Instagram messages, which are handled by Meta under its own privacy policies. When you order, you
        may send us your name, phone number and delivery address. We use them only to complete and deliver your order and
        to reply to you.
      </p>
      <h2>Sharing</h2>
      <p>
        We do not sell your information. We share your delivery details only with the courier who brings your order.
      </p>
      <h2>Your requests</h2>
      <p>
        To ask what we hold about you, or to have it deleted,{" "}
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer">
          message us
        </a>
        .
      </p>
    </InfoPage>
  );
}
