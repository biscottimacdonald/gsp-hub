import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { NewsletterForm } from "@/components/NewsletterForm";
import { SponsorSlot } from "@/components/SponsorSlot";
import { WelcomeEmailPreview } from "@/components/WelcomeEmailPreview";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Join The GSP Hub field notes for training, health, directory updates, and merch drops.",
  openGraph: {
    title: "The GSP Hub Newsletter",
    description:
      "Join The GSP Hub field notes for training, health, directory updates, and merch drops.",
  },
};

export default function NewsletterPage() {
  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Newsletter
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Field notes, not a firehose
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Occasional email on training, health, directory updates, and merch
          drops. The form is Resend-ready and can be swapped to Beehiiv later by
          changing one library file.
        </p>
        <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5">
          <NewsletterForm source="newsletter-page" />
        </div>
        <div className="mt-8">
          <SponsorSlot
            title="Sponsor a Weekly Issue"
            description="A weekly issue sponsor can support the list without buying editorial control. Reach out if you serve GSP owners honestly."
            cta="Sponsor an issue"
          />
        </div>
        <div className="mt-10">
          <WelcomeEmailPreview />
        </div>
      </Container>
    </main>
  );
}
