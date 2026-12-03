import type { Metadata } from "next";

import { Crumbs, PageShell } from "@/components/page/InnerPageView";
import styles from "@/components/page/page.module.css";
import Sections from "@/components/sections/Sections";
import { blogIntro, postCard, posts } from "@/lib/blog";
import { currentLocale } from "@/lib/i18n";

export async function generateMetadata(): Promise<Metadata> {
  const intro = blogIntro[await currentLocale()];
  return { title: intro.title, description: intro.summary };
}

export default async function BlogPage() {
  const locale = await currentLocale();
  const intro = blogIntro[locale];

  return (
    <PageShell locale={locale}>
      <header className={styles.hero}>
        <div className={`${styles.heroInner} ${styles.heroSolo}`}>
          <div className={styles.heroCopy}>
            <Crumbs
              trail={[
                { label: intro.home, href: "/" },
                { label: intro.title, href: "/blog" },
              ]}
            />
            <h1 className={styles.title}>{intro.title}</h1>
            <p className={styles.summary}>{intro.summary}</p>
          </div>
        </div>
      </header>

      <Sections
        locale={locale}
        shopProducts={[]}
        sections={[
          {
            kind: "cardGrid",
            id: "posts",
            band: "mint",
            variant: "stacked",
            align: "start",
            titleTone: "dark",
            metaStyle: "badge",
            heading: intro.latest,
            cards: posts(locale).map(postCard),
          },
        ]}
      />
    </PageShell>
  );
}
