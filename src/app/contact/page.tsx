import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";
import { INSTAGRAM_DM_URL, INSTAGRAM_URL } from "@/data/jackets";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Core Courtier by Instagram message.",
};

export default function ContactPage() {
  return (
    <InfoPage
      title="Contact"
      intro="The quickest way to reach us is a message on Instagram. Orders, sizes and questions all go there."
      current="/contact"
    >
      <h2>Message us</h2>
      <p>Send a message to @corecourtier. For an order, include the jacket name and your size.</p>
      <p>
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
          Message @corecourtier
        </a>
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
