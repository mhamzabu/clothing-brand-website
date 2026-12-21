import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { INSTAGRAM_DM_URL, INSTAGRAM_URL, WHATSAPP_DISPLAY, WHATSAPP_URL, whatsappOrderUrl } from "@/data/jackets";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Core Courtier on WhatsApp or by Instagram message.",
};

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact"
      intro="Message us on WhatsApp or Instagram. Orders, sizes and questions all go there."
      current="/contact"
    >
      <h2>WhatsApp</h2>
      <p>
        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
          {WHATSAPP_DISPLAY}
        </a>
        . For an order, include the jacket name and your size.
      </p>
      <p>
        <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
          Message us on WhatsApp
        </a>
      </p>
      <h2>Instagram</h2>
      <p>
        Send a message to{" "}
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer">
          @corecourtier
        </a>
        .
      </p>
      <h2>Follow us</h2>
      <p>
        New pieces and the studio shoots go up on{" "}
        <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>{" "}
        first.
      </p>
      <h2>Where we are</h2>
      <p>Lahore, Pakistan.</p>
    </InfoPage>
  );
}
