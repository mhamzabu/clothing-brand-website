import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/info-page";
import { INSTAGRAM_DM_URL, whatsappOrderUrl } from "@/data/jackets";

export const metadata: Metadata = {
  title: "Questions",
  description: "How ordering a Core Courtier jacket works.",
};

const faqs: { q: string; a: React.ReactNode }[] = [
  {
    q: "How do I order?",
    a: (
      <>
        Message us on{" "}
        <a href={whatsappOrderUrl()} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>{" "}
        or{" "}
        <a href={INSTAGRAM_DM_URL} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>{" "}
        with the jacket name and your size. On a jacket’s page, the WhatsApp button writes the message for you. We reply with the price, the sizes we have and delivery.
      </>
    ),
  },
  {
    q: "Why are prices not on the site?",
    a: "Each order is confirmed by message, so we give you the current price and delivery for your city in one reply.",
  },
  {
    q: "Which size should I take?",
    a: "Tell us your usual size and how you like a jacket to fit, and we will advise before you order.",
  },
  {
    q: "Where are the jackets made?",
    a: (
      <>
        They are designed and constructed in Pakistan. You can see the workshop on the{" "}
        <Link href="/#craft">home page</Link>.
      </>
    ),
  },
  {
    q: "Do you deliver to my city?",
    a: (
      <>
        Ask us in your message. Delivery details are on the <Link href="/delivery-and-returns">delivery and returns</Link>{" "}
        page.
      </>
    ),
  },
  {
    q: "Is the colour on screen exact?",
    a: "Screens show colour differently. If you want to see a jacket in more light, ask us for another photo.",
  },
];

export default function FaqPage() {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => typeof f.a === "string")
      .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <InfoPage title="Questions" intro="How ordering works, in short." current="/faq">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
      <dl className="divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <div key={f.q} className="py-6">
            <dt className="display text-2xl">{f.q}</dt>
            <dd className="mt-3 max-w-2xl text-ink-soft">{f.a}</dd>
          </div>
        ))}
      </dl>
    </InfoPage>
  );
}
