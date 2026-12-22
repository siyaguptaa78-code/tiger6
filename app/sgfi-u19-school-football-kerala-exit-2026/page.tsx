import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/sgfi-u19-school-football-kerala-exit-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Kerala’s Shock Exit Makes the SGFI School Football Knockouts Wide Open";
const ARTICLE_SEO_TITLE = "Kerala Knocked Out as SGFI U-19 School Football Championship Heats Up";
const ARTICLE_DESCRIPTION = "Jharkhand stunned defending champions Keralam at the 70th SGFI U-19 National School Football Championship as eight teams advanced to the quarter-finals.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-18-6.webp";
const ARTICLE_IMAGE_ALT = "Young footballers compete during a school-level football match at the SGFI championship.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "SGFI National School Football Championship 2026",
    "Keralam vs Jharkhand",
    "U-19 school football",
    "Indian school football",
    "SGFI 2026",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-18T00:00:00.000Z", modifiedTime: "2026-12-18T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 675, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function SgfiU19SchoolFootballKeralaExit2026BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-18", dateModified: "2026-12-18",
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
                  <span className={styles.categoryTag}>{"Youth Football"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-18">18 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative editorial sports visual created for this article."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"Overview"}</h2>
                  <p className={styles.paragraph}>{"A school-level football tournament has delivered the kind of twist fans love: the defending champions are out, and fresh contenders now have a genuine shot at the title."}</p>
                  <p className={styles.paragraph}>{"The 70th SGFI National School Football Championship has taken an unexpected turn. Defending champions Keralam were knocked out after a 0–1 defeat to Jharkhand, ending their title defence and changing the mood around the Under-19 boys’ competition."}</p>
                  <p className={styles.paragraph}>{"That result is a reminder of why school sports matter. Young players do not always arrive with big reputations, but one disciplined performance can put an entire team in the spotlight."}</p>
                  <p className={styles.paragraph}>{"The knockout round also produced tight penalty shootouts. Uttarakhand edged Manipur 6–5, while Tamil Nadu got past Lakshadweep 5–4. At the other end of the scoreline, Maharashtra recorded a strong 6–0 win over Chhattisgarh."}</p>
                  <p className={styles.paragraph}>{"Eight teams moved into the quarter-final stage: Uttarakhand, Odisha, Meghalaya, Maharashtra, Tamil Nadu, Jharkhand, West Bengal and Chandigarh. The tournament is being held in Sri Vijaya Puram, with the quarter-finals scheduled for December 18."}</p>
                  <h2 className={styles.heading2}>{"Why this story matters"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"A major upset has opened the title race instead of allowing the defending champions to cruise forward."}</li>
                    <li>{"Close shootouts show how small moments can decide a young team’s tournament."}</li>
                    <li>{"School competitions give emerging players a platform beyond local and district football. For young footballers watching from home, the message is simple: a famous name does not win a match on its own. Preparation, teamwork and belief still count."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"Nicobar Times — tournament report:"}</span>{" "}
                      <a href="https://nicobartimes.com/local-news/andaman-team-loses-to-west-bengal-eight-teams-advance-to-quarter-finals-of-70th-sgfi-national-school-football-championship/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://nicobartimes.com/local-news/andaman-team-loses-to-west-bengal-eight-teams-advance-to-quarter-finals-of-70th-sgfi-national-school-football-championship/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Daily Telegrams — 18 December 2026 edition:"}</span>{" "}
                      <a href="https://dt.andamannicobar.gov.in/epaper/18122026092449818.pdf#page=2" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://dt.andamannicobar.gov.in/epaper/18122026092449818.pdf#page=2"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-18">18 December 2026</time> · Last updated: <time dateTime="2026-12-18">18 December 2026</time></p>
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
