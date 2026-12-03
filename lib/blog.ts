import type { Locale } from "./i18n";
import type { Img } from "./images";
import type { Block, InnerPage } from "./pages";

/**
 * The blog: JCD's news, interviews and press coverage, newest first.
 *
 * A post about outside coverage summarises it in JCD's own words and links to
 * the original; the original article itself is not copied here. To add a post,
 * add it to both languages with the same slug.
 */

export type Post = {
  slug: string;
  /** ISO date, used for ordering. */
  date: string;
  /** The date as written on the page. */
  dateLabel: string;
  category: string;
  title: string;
  /** One or two sentences: the card's text and the page's meta description. */
  summary: string;
  image: Img;
  blocks: Block[];
  /** Coverage elsewhere: where it appeared and the link to the full piece. */
  source?: { name: string; url: string; note?: string };
};

const ADDIYAR_ZOMBIE_INTERVIEW =
  "https://addiyar.com/article/2419514-%D9%87%D9%84-%D9%88%D8%B5%D9%84-%D8%A7%D9%84%D8%B2%D9%88%D9%85%D8%A8%D9%8A-%D8%A7%D9%84%D9%89-%D9%84%D8%A8%D9%86%D8%A7%D9%86-%D9%85%D8%A7-%D9%85%D8%AF%D9%89-%D8%A2%D8%AB%D8%A7%D8%B1%D9%87-%D9%88%D8%A7%D8%B6%D8%B7%D8%B1%D8%A7%D8%A8%D8%A7%D8%AA%D9%87-%D8%A7%D9%84%D8%B3%D9%84%D9%88%D9%83%D9%8A%D8%A9";

/** The photograph Addiyar published with the interview, in public/blog. */
const ZOMBIE_INTERVIEW_PHOTO = "/blog/zombie-drug-lebanon.jpg";

const AR: Post[] = [
  {
    slug: "zombie-drug-lebanon",
    date: "2026-11-28",
    dateLabel: "28 تشرين الثاني 2026",
    category: "مقابلات",
    title: "هل وصل «مخدّر الزومبي» إلى لبنان؟",
    summary:
      "في مقابلة مع جريدة الديار، يؤكّد رئيس الجمعية إيلي لحود أن لا معطيات مؤكّدة على وصول «مخدّر الزومبي» إلى لبنان، ويحذّر من انتشار الكريستال ميث في أعمار مبكرة، ويدعو إلى خطة وطنية للوقاية والعلاج.",
    image: {
      src: ZOMBIE_INTERVIEW_PHOTO,
      alt: "رئيس الجمعية إيلي لحود، في الصورة المنشورة مع المقابلة في جريدة الديار",
    },
    source: { name: "جريدة الديار", url: ADDIYAR_ZOMBIE_INTERVIEW },
    blocks: [
      {
        kind: "paragraphs",
        heading: "بين التهويل والتحقّق",
        paragraphs: [
          "انتشرت مؤخرًا صور ومقاطع لشاب يتصرّف بشكل غير مألوف على طريق المطار في بيروت، وربطها البعض بما يُعرف بـ«مخدّر الزومبي» (الزيلازين)، من دون أي فحص طبي يثبت ذلك.",
          "رئيس الجمعية إيلي لحود أوضح أن لا معطيات مؤكّدة على وصول هذه المادة إلى لبنان، وأن حالة الشاب قد يكون لها سبب نفسي أو غيره. ودعا إلى الاستناد إلى الأدلة العلمية بدل التسرّع في نشر أخبار تثير قلق الناس.",
        ],
      },
      {
        kind: "paragraphs",
        heading: "الكريستال ميث: القلق الحقيقي اليوم",
        paragraphs: [
          "في المقابل، نبّه إلى أن الكريستال ميث بات مصدر قلق فعلي في لبنان بسبب الاضطرابات السلوكية التي يسبّبها، وأن الجمعية تابعت حالات تعاطٍ في أعمار مبكرة جدًا، بينها طفل في التاسعة وفتيات في الثانية عشرة.",
          "وأشار إلى أن مدة التعافي تختلف من شخص إلى آخر، وأن العلاج لا يتوقف عند إزالة السموم، بل يحتاج إلى متابعة نفسية وبرنامج تأهيل متكامل.",
        ],
      },
      {
        kind: "list",
        heading: "علامات تستدعي انتباه الأهل",
        intro:
          "من العلامات التي ذكرها، مع التشديد على أن اجتماع عدد منها لا يثبت الإدمان، بل يدعو إلى التحقّق واستشارة مختصّين:",
        items: [
          "تقلّبات حادّة في المزاج أو عدوانية",
          "تغيّر في الوزن أو في مستوى الطاقة",
          "تراجع في الدراسة أو العمل",
          "الانعزال وتبدّل الأصدقاء",
          "الكذب المتكرّر، وطلب المال، واختفاء أغراض من المنزل",
          "النوم لساعات طويلة خلال النهار",
        ],
      },
      {
        kind: "paragraphs",
        heading: "مسؤولية مشتركة",
        paragraphs: [
          "ردّ لحود التعاطي إلى أسباب منها ضغط الأصدقاء وضعف الحوار داخل الأسرة، ودعا الدولة إلى خطة وطنية للوقاية والعلاج، وتعزيز مكتب مكافحة المخدرات، وتوسيع قدرة مراكز التأهيل، فالمسؤولية لا تقع على الجمعيات وحدها.",
          "واعتبر أن وصمة المجتمع من أكبر العوائق أمام التعافي، ودعا الأهل إلى الإصغاء لأبنائهم من دون أحكام، مذكّرًا بأن الجمعية ترافق الأشخاص خلال العلاج وبعده وتعمل على إعادة وصلهم بعائلاتهم.",
          "ورسالته إلى الشباب: «طلب المساعدة ليس عيبًا، والتعافي ممكن».",
        ],
      },
    ],
  },
];

const EN: Post[] = [
  {
    slug: "zombie-drug-lebanon",
    date: "2026-11-28",
    dateLabel: "28 November 2026",
    category: "Interviews",
    title: "Has the “zombie drug” reached Lebanon?",
    summary:
      "Speaking to Addiyar, JCD president Elie Lahoud says there is no confirmed evidence the “zombie drug” is in Lebanon, warns that crystal meth is reaching ever younger users, and calls for a national plan for prevention and treatment.",
    image: {
      src: ZOMBIE_INTERVIEW_PHOTO,
      alt: "JCD president Elie Lahoud, in the photo published with the Addiyar interview",
    },
    source: { name: "Addiyar", url: ADDIYAR_ZOMBIE_INTERVIEW, note: "in Arabic" },
    blocks: [
      {
        kind: "paragraphs",
        heading: "Between alarm and evidence",
        paragraphs: [
          "Photos and videos of a young man behaving strangely on the airport road in Beirut recently spread online, and some linked them to the so-called “zombie drug” (xylazine), with no medical test to back that up.",
          "JCD president Elie Lahoud said there is no confirmed evidence the substance has reached Lebanon, and that the young man's state could have a psychological or other cause. He urged the media to rely on scientific evidence rather than rush out stories that frighten people.",
        ],
      },
      {
        kind: "paragraphs",
        heading: "Crystal meth: today's real concern",
        paragraphs: [
          "He warned instead that crystal meth has become a real concern in Lebanon because of the behavioural disorders it causes, and that JCD has followed cases of use at very young ages, including a nine-year-old child and twelve-year-old girls.",
          "Recovery takes a different time for every person, he added, and treatment does not end with detox: it needs psychological follow-up and a complete rehabilitation programme.",
        ],
      },
      {
        kind: "list",
        heading: "Signs parents should watch for",
        intro:
          "Among the signs he listed — stressing that several of them together do not prove addiction, but are a reason to check and to ask specialists:",
        items: [
          "Sharp mood swings or aggression",
          "Changes in weight or energy",
          "Falling behind at school or work",
          "Withdrawing and changing friends",
          "Repeated lying, asking for money, things going missing at home",
          "Sleeping for long hours during the day",
        ],
      },
      {
        kind: "paragraphs",
        heading: "A shared responsibility",
        paragraphs: [
          "Lahoud pointed to peer pressure and a lack of dialogue at home as causes, and called on the state to adopt a national plan for prevention and treatment, strengthen the anti-narcotics bureau and expand rehabilitation capacity — the responsibility cannot rest on associations alone.",
          "He named social stigma as one of the biggest obstacles to recovery, asked parents to listen to their children without judging them, and recalled that JCD stays with people during and after treatment and works to reconnect them with their families.",
          "His message to young people: asking for help is no shame, and recovery is possible.",
        ],
      },
    ],
  },
];

const byDate = (a: Post, b: Post) => b.date.localeCompare(a.date);

export function posts(locale: Locale): Post[] {
  return [...(locale === "en" ? EN : AR)].sort(byDate);
}

export function post(locale: Locale, slug: string): Post | undefined {
  return posts(locale).find((p) => p.slug === slug);
}

/** The blog's own heading and introduction. */
export const blogIntro = {
  ar: {
    title: "المدونة",
    summary: "أخبار الجمعية ومقابلاتها، وما يُكتب عن عملنا في الإعلام.",
    latest: "أحدث المقالات",
    all: "كل المقالات",
    home: "الرئيسية",
  },
  en: {
    title: "Blog",
    summary: "News from JCD, interviews, and what the press writes about our work.",
    latest: "Latest posts",
    all: "All posts",
    home: "Home",
  },
} as const;

/** A post as a card: on the homepage's "Stay informed" band and on /blog. */
export function postCard(p: Post) {
  return {
    meta: p.category,
    title: p.title,
    body: p.summary,
    source: p.source ? `${p.source.name} · ${p.dateLabel}` : p.dateLabel,
    image: p.image,
    href: `/blog/${p.slug}`,
  };
}

/** A post in the shape the inner-page layout renders. */
export function postPage(locale: Locale, p: Post): InnerPage {
  const ar = locale === "ar";
  return {
    slug: p.slug,
    eyebrow: `${p.category} · ${p.dateLabel}`,
    title: p.title,
    summary: p.summary,
    image: p.image,
    blocks: p.blocks,
    cta: {
      heading: p.source
        ? ar
          ? `اقرأ المقابلة كاملة في ${p.source.name}`
          : `Read the full interview in ${p.source.name}`
        : ar
          ? "تابع أخبارنا"
          : "Follow our news",
      body: p.source
        ? ar
          ? `نُشرت في ${p.dateLabel}.`
          : `Published on ${p.dateLabel}${p.source.note ? `, ${p.source.note}` : ""}.`
        : undefined,
      actions: [
        ...(p.source
          ? [
              {
                label: ar ? `اقرأها على موقع ${p.source.name}` : `Read it on ${p.source.name}`,
                href: p.source.url,
              },
            ]
          : []),
        { label: blogIntro[locale].all, href: "/blog" },
      ],
    },
  };
}
