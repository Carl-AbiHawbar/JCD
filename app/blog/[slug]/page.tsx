import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import InnerPageView from "@/components/page/InnerPageView";
import styles from "@/components/page/page.module.css";
import { blogIntro, post, postPage, posts } from "@/lib/blog";
import { currentLocale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = post(await currentLocale(), slug);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function BlogPostPage({
  params,
}: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const locale = await currentLocale();
  const p = post(locale, slug);
  if (!p) notFound();

  const intro = blogIntro[locale];
  const others = posts(locale).filter((o) => o.slug !== slug);

  return (
    <InnerPageView
      page={postPage(locale, p)}
      locale={locale}
      trail={[
        { label: intro.home, href: "/" },
        { label: intro.title, href: "/blog" },
        { label: p.title, href: `/blog/${p.slug}` },
      ]}
      aside={
        others.length > 0 && (
          <nav className={styles.siblings} aria-labelledby="other-posts">
            <h2 className={styles.blockHeading} id="other-posts">
              {intro.latest}
            </h2>
            <ul className={styles.siblingList}>
              {others.map((o) => (
                <li key={o.slug}>
                  <Link className={styles.sibling} href={`/blog/${o.slug}`}>
                    {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        )
      }
    />
  );
}
