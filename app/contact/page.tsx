import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Container } from "@/components/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact The GSP Hub about sponsor slots, directory submissions, merch collaborations, or general questions.",
  openGraph: {
    title: "Contact The GSP Hub",
    description:
      "Contact The GSP Hub about sponsor slots, directory submissions, merch collaborations, or general questions.",
  },
};

export default function ContactPage() {
  return (
    <main>
      <Container className="py-12">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rust">
          Contact
        </p>
        <h1 className="mt-2 font-display text-4xl text-forest">
          Sponsor, submit, or say hello
        </h1>
        <p className="mt-3 max-w-3xl text-muted">
          Use this form for sponsor slots, directory submissions, merch
          collaborations, or general notes. If Resend is not configured yet, the
          form still returns an honest preview confirmation.
        </p>

        <section
          id="sponsor"
          className="mt-8 scroll-mt-24 rounded-xl border border-stone-border bg-stone p-5"
        >
          <h2 className="font-display text-2xl text-forest">Sponsor inquiry</h2>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">
            Featured sponsor cards and weekly issue sponsorships are available.
            Sponsorship does not change directory ranking or guide conclusions.
            Choose “Sponsor Slot” below.
          </p>
        </section>

        <div className="mt-8 max-w-xl rounded-xl border border-stone-border bg-white p-5">
          <ContactForm />
        </div>
      </Container>
    </main>
  );
}
