import type { Metadata } from "next";
import { InfoPage } from "@/components/info-page";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using the Core Courtier website and ordering by message.",
};

export default function TermsPage() {
  return (
    <InfoPage
      title="Terms"
      intro="The short version: this site shows our jackets, and every order is agreed with us by message."
      updated="21 December 2026"
      current="/terms"
    >
      <h2>Orders</h2>
      <p>
        Nothing on this site is a sale by itself. An order is made when we confirm the jacket, size, price and delivery
        with you in a WhatsApp or Instagram message.
      </p>
      <h2>Products</h2>
      <p>
        We photograph the jackets as accurately as we can, but colour can look different from screen to screen. Ask us
        if you want another photo before ordering.
      </p>
      <h2>Photos and content</h2>
      <p>
        The photographs, videos, names and text on this site belong to Core Courtier. Please ask before using them.
      </p>
      <h2>Changes</h2>
      <p>We may update these terms. The date at the top shows when they last changed.</p>
    </InfoPage>
  );
}
