"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { useLocale } from "@/components/LocaleProvider";

type LocaleLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
};

export function LocaleLink({ href, ...props }: LocaleLinkProps) {
  const { href: localize } = useLocale();
  const localized =
    href.startsWith("http") || href.startsWith("#") || href.startsWith("mailto:")
      ? href
      : localize(href);

  return <Link href={localized} {...props} />;
}
