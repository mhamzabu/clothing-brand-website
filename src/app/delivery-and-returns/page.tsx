import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { INSTAGRAM_DM_URL, whatsappOrderUrl } from "@/data/jackets";

export const metadata: Metadata = {
  title: "Delivery and returns",
  description: "How Core Courtier confirms delivery, exchanges and returns.",
};

export default function DeliveryPage() {
  return (
    <InfoPage
      title="Delivery and returns"
      intro="Every order is agreed by message, so the delivery and exchange terms for your order are written down before you pay."
      current="/delivery-and-returns"
    >
      <h2>Delivery</h2>
      <p>
        We dispatch from Lahore. When you message us with the jacket and your size, we reply with the delivery charge and
        how long it takes to reach your city.
      </p>
      <h2>Exchanges and returns</h2>
      <p>
        If a jacket does not fit or arrives damaged, message us on WhatsApp or Instagram as soon as you receive it, with your order
        details and a photo. We will tell you the options for your order.
      </p>
      <p>Ask us about exchanges before you order if you are between sizes.</p>
      <h2>Questions</h2>
      <p>
        Message us on{" "}
        <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>{" "}
        or{" "}
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>{" "}
        and we will answer before you commit to anything.
      </p>
    </InfoPage>
  );
}
