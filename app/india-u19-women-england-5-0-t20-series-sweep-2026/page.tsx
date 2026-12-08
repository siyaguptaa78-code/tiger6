import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-u19-women-england-5-0-t20-series-sweep-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "India U-19 Women Complete 5–0 T20 Sweep Against England";
const ARTICLE_SEO_TITLE = "India U-19 Women Sweep England 5–0 in T20 Series";
const ARTICLE_DESCRIPTION = "India U-19 women beat England by seven wickets in Surat to complete a 5–0 T20 series sweep. Uma Kashvi starred with 3/9.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-06-dec-2026-b.webp";
const ARTICLE_IMAGE_ALT = "Young women cricketers in blue uniforms celebrating together on a cricket field; illustrative image.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India U-19 women",
    "India vs England U-19 women",
    "5-0 T20 series",
    "Uma Kashvi",
    "U-19 Women’s T20 World Cup 2027",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: {
    canonical: ARTICLE_SLUG,
  },
  openGraph: {
    title: ARTICLE_SEO_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    siteName: "Tiger365",
    type: "article",
    publishedTime: "2026-12-06T00:00:00.000Z",
    modifiedTime: "2026-12-06T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 1672,
        height: 941,
        alt: ARTICLE_IMAGE_ALT,
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE_SEO_TITLE,
    description: ARTICLE_DESCRIPTION,
    images: [ARTICLE_IMAGE],
  },
};

export default function IndiaU19WomenEngland50T20SeriesSweepBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    author: { "@type": "Organization", name: "Tiger365 Editorial Team" },
    publisher: { "@type": "Organization", name: "Tiger365", url: "https://tiger365playid.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  return (
    <div className="main-wrapper">
      <Navbar />
      <div className="layout-body-wrapper">
        <div className="layout-content-area">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
          />
          <article className={styles.articleContainer}>
            <div className="container">
              <div className={styles.articleWrapper}>
                <Link href="/blogs" className={styles.backBtn}>
                  ← Back to Blogs
                </Link>
                <header className={styles.articleHeader}>
                  <span className={styles.categoryTag}>{"Women’s Cricket / U-19 Cricket"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-12-06">6 December 2026</time>
                    </div>
                    <div className={styles.metaItem}>
                      <span>🕒</span> 3 minutes
                    </div>
                    <div className={styles.metaItem}>
                      <span>👤</span> By Tiger365 Editorial Team
                    </div>
                  </div>
                </header>

                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={ARTICLE_IMAGE}
                      alt={ARTICLE_IMAGE_ALT}
                      fill
                      className={styles.featuredImage}
                      sizes="(max-width: 1200px) 100vw, 850px"
                      priority
                    />
                  </div>
                  <figcaption className={styles.imageCaption}>
                    {"Illustrative AI-generated image. It is not an official photograph of the India–England series."}
                  </figcaption>
                </figure>

                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"India’s Under-19 women wrapped up their five-match T20 series against England with a 5–0 clean sweep. The hosts won the fifth and final match by seven wickets in Surat on December 6, completing a strong series performance ahead of the 2027 ICC Under-19 Women’s T20 World Cup."}</p>
                  <h2 className={styles.heading2}>{"The Final Match: India in Control"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"England U-19: 119 all out in 18.3 overs."}</li>
                    <li>{"India U-19: 123/3 in 16.3 overs."}</li>
                    <li>{"Result: India won by seven wickets and sealed the series 5–0."}</li>
                  </ul>
                  <h2 className={styles.heading2}>{"Uma Kashvi Sets the Tone"}</h2>
                  <p className={styles.paragraph}>{"The standout performance came from 15-year-old spinner Uma Kashvi, who took 3 wickets for just 9 runs and earned Player of the Match. Maitri Maniar added 2/14, while Palak Kumari returned 2/25. India’s bowlers kept England from building a strong total."}</p>
                  <h2 className={styles.heading2}>{"The Chase: Calm Finishing"}</h2>
                  <p className={styles.paragraph}>{"Ira Jadhav made 34, while Shreya Chawan top-scored with 39. Samaira Raghav stayed unbeaten on 22 as India reached the target in 16.3 overs. The chase showed how the batting group could recover from wickets without allowing the required rate to become a problem."}</p>
                  <h2 className={styles.heading2}>{"Why This Series Matters"}</h2>
                  <p className={styles.paragraph}>{"The 5–0 result is a confidence boost before the ACC U-19 Asia Cup, where India are scheduled to begin their campaign against Indonesia on December 11. It also gives the team useful match experience against an overseas opponent before the global age-group event in January 2027."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Series result: India won 5–0"}</li>
                    <li>{"Final match: India won by 7 wickets"}</li>
                    <li>{"Player of the Match: Uma Kashvi (3/9)"}</li>
                    <li>{"Top India scorers in the chase: Shreya Chawan 39, Ira Jadhav 34"}</li>
                    <li>{"Next focus: ACC U-19 Asia Cup, starting December 11"}</li>
                  </ul>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"India Today – India U-19 Women make bold World Cup statement, thrash England 5–0 (6 Dec 2026):"}</span>{" "}
                      <a href="https://www.indiatoday.in/amp/sports/cricket/story/india-under-19-women-complete-5-0-t20i-series-sweep-against-england-3055345-2026-12-06" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://www.indiatoday.in/amp/sports/cricket/story/india-under-19-women-complete-5-0-t20i-series-sweep-against-england-3055345-2026-12-06"}
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The Economic Times – India U-19 women thrash England 5–0 to sweep T20 series (6 Dec 2026) image is an AI-generated editorial illustration, not a documentary image from the match.:"}</span>{" "}
                      <a href="https://economictimes.indiatimes.com/news/sports/cricket/india-u-19-women-thrash-england-5-0-to-sweep-t20-series/articleshow/136500166.cms" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://economictimes.indiatimes.com/news/sports/cricket/india-u-19-women-thrash-england-5-0-to-sweep-t20-series/articleshow/136500166.cms"}
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>{"Editorial note: Match details and player figures are based on reports published on December 6, 2026. The"}</em>
                    </p>
                    <p>
                      Published: <time dateTime="2026-12-06">6 December 2026</time> · Last updated: <time dateTime="2026-12-06">6 December 2026</time>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
          <Footer />
        </div>
      </div>
    </div>
  );
}
