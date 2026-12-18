import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-women-south-africa-1st-odi-harmanpreet-110-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "WOMEN’S CRICKET Harmanpreet Kaur’s 110 Leads India to 80-Run Win in Women’s ODI Series Opener";
const ARTICLE_SEO_TITLE = "India Women Beat South Africa by 80 Runs as Harmanpreet Scores 110";
const ARTICLE_DESCRIPTION = "Harmanpreet Kaur scored 110 as India beat South Africa by 80 runs in the first women's ODI at Paarl, taking a 1-0 series lead.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-17-dec-2026-a.webp";
const ARTICLE_IMAGE_ALT = "Illustrative sports editorial photograph for WOMEN’S CRICKET SOURCE & EDITORIAL NOTE PTI via The Week – India defeat South Africa by 80 runs Figures are from the completed first ODI on 16 December 2026. The second ODI is scheduled for 19 December; verify the official fixture before updating.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India Women vs South Africa Women",
    "Harmanpreet Kaur 110",
    "Paarl ODI",
    "Shree Charani",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-17T00:00:00.000Z", modifiedTime: "2026-12-17T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 887, height: 887, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function IndiaWomenSouthAfrica1stOdiHarmanpreetBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-17", dateModified: "2026-12-17",
    author: { "@type": "Organization", name: "Tiger365 Editorial Team" },
    publisher: { "@type": "Organization", name: "Tiger365", url: "https://tiger365playid.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };
  return (
    <div className="main-wrapper">
      <Navbar />
      <div className="layout-body-wrapper">
        <div className="layout-content-area">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
          <article className={styles.articleContainer}>
            <div className="container">
              <div className={styles.articleWrapper}>
                <Link href="/blogs" className={styles.backBtn}>← Back to Blogs</Link>
                <header className={styles.articleHeader}>
                  <span className={styles.categoryTag}>{"Women’s Cricket"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-17">17 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative AI-generated sports image; not an official event photograph."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"India’s women began their ODI series in South Africa with a convincing win. Harmanpreet Kaur’s 110 helped India post 286, and the bowlers dismissed the hosts for 206 to seal an 80-run victory at Boland Park, Paarl, on December 16."}</p>
                  <h2 className={styles.heading2}>{"Harmanpreet Anchored the Innings"}</h2>
                  <p className={styles.paragraph}>{"India lost an early wicket, but Harmanpreet steadied the innings and scored 110 from 103 balls, including nine fours and two sixes. Jemimah Rodrigues made 48, Smriti Mandhana 40 and Deepti Sharma 32."}</p>
                  <h2 className={styles.heading2}>{"India’s Bowlers Kept the Pressure on"}</h2>
                  <p className={styles.paragraph}>{"South Africa were bowled out for 206 in 44.5 overs. Sune Luus top-scored with 55 and Caitlin Wyngaard made 44. Sayali Satghare claimed 3/52 and Shree Charani took 3/27."}</p>
                  <h2 className={styles.heading2}>{"Why the Win Matters"}</h2>
                  <p className={styles.paragraph}>{"An away win gives India an early advantage, but South Africa will have a chance to respond. The hosts need a stronger chase and better partnerships from the top order."}</p>
                  <h2 className={styles.heading2}>{"What’s Next?"}</h2>
                  <p className={styles.paragraph}>{"The second ODI is scheduled for December 19 at Newlands in Cape Town. India will aim to build on the opening result, while South Africa need a stronger batting response."}</p>
                  <h2 className={styles.heading2}>{"The Quick Takeaway"}</h2>
                  <p className={styles.paragraph}>{"Harmanpreet’s century gave India a competitive total; disciplined bowling turned it into a clear win. India lead the series 1–0."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"India Women: 286 all out (48.2 overs)"}</li>
                    <li>{"South Africa Women: 206 all out (44.5 overs)"}</li>
                    <li>{"Harmanpreet Kaur: 110 off 103 balls"}</li>
                    <li>{"Sayali Satghare: 3/52; Shree Charani: 3/27"}</li>
                    <li>{"India lead the series 1–0"}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"theweek.in:"}</span>{" "}
                      <a href="https://www.theweek.in/wire-updates/sports/2026/12/16/india-defeat-south-africa-by-80-runs-in-first-women-s-odi.amp.html" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.theweek.in/wire-updates/sports/2026/12/16/india-defeat-south-africa-by-80-runs-in-first-women-s-odi.amp.html"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"Editorial note: Concise factual explainer prepared on 17 December 2026. Featured image is illustrative."}</em></p>
                    <p>Published: <time dateTime="2026-12-17">17 December 2026</time> · Last updated: <time dateTime="2026-12-17">17 December 2026</time></p>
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
