import Link from "next/link";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <Container className="py-20">
      <h1 className="font-display text-4xl text-forest">Page not found</h1>
      <p className="mt-3 max-w-xl text-muted">
        That trail does not lead anywhere on The GSP Hub. Head back to the directory
        or the guides.
      </p>
      <div className="mt-6 flex gap-3">
        <Link
          href="/directory"
          className="rounded-md bg-forest px-4 py-2 text-sm font-semibold text-parchment"
        >
          Explore Directory
        </Link>
        <Link
          href="/guides"
          className="rounded-md border border-stone-border px-4 py-2 text-sm font-semibold text-forest"
        >
          Read Guides
        </Link>
      </div>
    </Container>
  );
}
