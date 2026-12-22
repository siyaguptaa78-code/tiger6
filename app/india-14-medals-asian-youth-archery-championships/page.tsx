import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-14-medals-asian-youth-archery-championships";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "India’s Young Archers Make a Big Statement with 14 Medals in Sharjah";
const ARTICLE_SEO_TITLE = "India Win 14 Medals at Asian Youth Archery Championships";
const ARTICLE_DESCRIPTION = "Nishtha Gupta and Devansh Singh lead India's medal rush in Sharjah as the young archers collect 14 medals, including eight gold, at the Asian Youth Championships.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-21-2.webp";
const ARTICLE_IMAGE_ALT = "India’s Young Archers Make a Big Statement with 14 Medals in Sharjah";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India youth archery",
    "Asian Youth Archery Championships 2026",
    "Nishtha Gupta",
    "Devansh Singh",
    "Indian archery",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-21T00:00:00.000Z", modifiedTime: "2026-12-21T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 396, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function India14MedalsAsianYouthArcheryChampionshipsBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-21", dateModified: "2026-12-21",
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
                  <span className={styles.categoryTag}>{"Sports News Feature"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-21">21 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative image of a youth archery competition. It is not a photograph of the athletes or event in Sharjah."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A strong week for India’s next generation"}</h2>
                  <p className={styles.paragraph}>{"India’s young archers have delivered a performance worth noticing at the Asian Youth Archery Championships in Sharjah. With five more titles added on Sunday, the Indian contingent moved to 14 medals on the penultimate day of competition."}</p>
                  <p className={styles.paragraph}>{"The medal tally stood at eight gold, four silver and two bronze. The result placed India firmly at the top of the standings as the championships headed towards their conclusion."}</p>
                  <h2 className={styles.heading2}>{"Nishtha Gupta and Devansh Singh lead the charge"}</h2>
                  <p className={styles.paragraph}>{"Nishtha Gupta and Devansh Singh were among the biggest performers of the tournament, collecting three gold medals each. The pair had already combined to win the Under-18 compound mixed-team title before adding individual and team-event success."}</p>
                  <p className={styles.paragraph}>{"Their performance is a reminder that India’s strength in archery is not limited to established senior names."}</p>
                  <p className={styles.paragraph}>{"Young athletes are building experience and confidence through international competition."}</p>
                  <h2 className={styles.heading2}>{"More than one pair of names"}</h2>
                  <p className={styles.paragraph}>{"India’s success also included Ganesh Mani Ratnam Thirumuru, who won the Under-21 men’s individual compound gold. The country’s other titles on Sunday came in the Under-18 men’s and women’s compound team events."}</p>
                  <p className={styles.paragraph}>{"That spread of results matters. It shows contributions across age groups and team formats rather than one athlete carrying the entire campaign."}</p>
                  <h2 className={styles.heading2}>{"Why this result matters"}</h2>
                  <p className={styles.paragraph}>{"For young athletes, international events are about more than medals. They provide a chance to handle pressure, adjust to unfamiliar conditions and compete against peers from different countries."}</p>
                  <p className={styles.paragraph}>{"Archery rewards patience and repeatable technique. A strong youth campaign can help athletes gain belief, but the next step is maintaining consistency as they move into tougher senior competitions."}</p>
                  <h2 className={styles.heading2}>{"A promising sign for the future"}</h2>
                  <p className={styles.paragraph}>{"India’s 14-medal haul gives the team a strong platform to build on. Nishtha and Devansh’s hat-trick performances will naturally attract attention, while the wider team result suggests that the next generation has depth."}</p>
                  <p className={styles.paragraph}>{"The challenge now is to turn promising junior performances into long-term progress. For Indian archery fans, Sharjah has offered plenty of reasons to follow these young names more closely."}</p>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"ThePrint / PTI:"}</span>{" "}
                      <a href="https://theprint.in/sport/nishtha-devansh-win-hat-tricks-of-gold-as-india-add-five-titles-at-asian-youth-meet/3131820/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://theprint.in/sport/nishtha-devansh-win-hat-tricks-of-gold-as-india-add-five-titles-at-asian-youth-meet/3131820/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"World Archery – event preview:"}</span>{" "}
                      <a href="https://www.worldarchery.sport/news/202748/preview-sharjah-hosts-second-asian-youth-archery-championships" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.worldarchery.sport/news/202748/preview-sharjah-hosts-second-asian-youth-archery-championships"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-21">21 December 2026</time> · Last updated: <time dateTime="2026-12-21">21 December 2026</time></p>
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
