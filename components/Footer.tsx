import Image from "next/image";
import Link from "next/link";
import { NewsletterForm } from "@/components/NewsletterForm";
import { getNavLinks } from "@/lib/merch";
import { SITE_NAME } from "@/lib/site";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-stone-border bg-forest text-parchment">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-parchment">
              <Image
                src="/gsp-hub-logo.png"
                alt="The GSP Hub emblem"
                width={56}
                height={56}
                className="h-14 w-14 object-contain"
              />
            </span>
            <p className="font-display text-2xl">{SITE_NAME}</p>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-stone">
            Practical notes for German Shorthaired Pointer owners: home life,
            training, health, community, and the field.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-stone">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/owners" className="hover:underline">
                I live with a GSP
              </Link>
            </li>
            <li>
              <Link href="/field" className="hover:underline">
                Hunt, trial, breed, rescue
              </Link>
            </li>
            {getNavLinks().map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:underline">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-stone">
            Field notes
          </p>
          <p className="mt-3 text-sm text-stone">
            Occasional email on training, health, and new directory listings.
          </p>
          <div className="mt-4 rounded-lg bg-white p-3 text-ink">
            <NewsletterForm source="footer" compact />
          </div>
        </div>
      </div>
      <div className="border-t border-forest-mid">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-xs text-stone sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>© {SITE_NAME}. Independent and unofficial.</p>
          <p>
            Affiliate disclosure: some gear links may earn a commission. We label
            those links and never sell a ranking.{" "}
            <Link href="/about" className="underline">
              Editorial standards
            </Link>
            .{" "}
            <Link href="/privacy" className="underline">
              Privacy
            </Link>
            {" · "}
            <Link href="/terms" className="underline">
              Terms
            </Link>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
