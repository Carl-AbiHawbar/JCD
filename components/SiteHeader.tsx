import Image from "next/image";

import { contentFor, shopEnabled } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import lockupAr from "@/public/logos/jcd-ar.png";
import lockupEn from "@/public/logos/jcd-fr.png";
import AccountLink from "./AccountLink";
import CartLink from "./CartLink";
import LanguageToggle from "./LanguageToggle";
import MobileNav from "./MobileNav";
import styles from "./SiteHeader.module.css";

export default function SiteHeader({ locale }: { locale: Locale }) {
  const { nav, brand, languageToggle } = contentFor(locale);

  return (
    <header className={styles.header}>
      {/* Nav comes first in the DOM so that, in an RTL document, it lands on
          the right and the brand group on the left — as in the mockup. */}
      <nav className={styles.nav} aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
        <ul className={styles.navList}>
          {nav.map((item) => (
            <li key={item.href}>
              <a className={styles.navLink} href={item.href}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <MobileNav items={nav} locale={locale} />
      </nav>

      <div className={styles.brandGroup}>
        {shopEnabled && <CartLink locale={locale} />}
        <AccountLink locale={locale} />
        <LanguageToggle
          label={languageToggle}
          next={locale === "ar" ? "en" : "ar"}
        />
        {/* Each language gets JCD's own logo artwork, black with the red
            kept, straight on the grey bar, as JCD asked.

            English: JCD's "jeunesse contre la drogue" artwork.
            Arabic: JCD's Arabic artwork — the one the site first had, drawn
            on this same grey — with its inks lifted off the grey and given
            back their true black and jCD red, and the jCD mark taken from
            JCD's full-size file so it is crisp. The lettering is JCD's own,
            untouched. */}
        <a className={styles.brand} href={brand.href} aria-label={brand.alt}>
          <Image
            className={styles.lockup}
            src={locale === "en" ? lockupEn : lockupAr}
            alt=""
            sizes="200px"
            priority
          />
        </a>
      </div>
    </header>
  );
}
