import Image from "next/image";

import type { Locale } from "@/lib/i18n";
import { committeeLogo, type Committee } from "@/lib/images";

/** A committee's logo, in the page's language, standing in for its name in a heading. */
export default function CommitteeLogo({
  committee,
  locale,
}: {
  committee: Committee;
  locale: Locale;
}) {
  const logo = committeeLogo(committee, locale);
  return (
    <Image
      src={logo.src}
      alt={logo.alt}
      width={logo.width}
      height={logo.height}
      sizes="320px"
    />
  );
}
