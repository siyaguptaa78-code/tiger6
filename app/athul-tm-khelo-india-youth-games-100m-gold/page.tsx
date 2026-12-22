import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/athul-tm-khelo-india-youth-games-100m-gold";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "From a Fisherman’s Family to Khelo India Gold: Athul TM’s 10.74-Second Story";
const ARTICLE_SEO_TITLE = "From a Fisherman’s Family to Khelo India Gold: Athul TM’s 10";
const ARTICLE_DESCRIPTION = "Kerala’s 17-year-old Athul TM won the Khelo India Youth Games 100m gold in 10.74 seconds, with support from the Sanju Samson Foundation. SOURCE • Rediff Sports Editorial note: Written as a short news explainer based on the linked reporting. Check for updates before publication.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-19-3.webp";
const ARTICLE_IMAGE_ALT = "From a Fisherman’s Family to Khelo India Gold: Athul TM’s 10.74-Second Story";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Athul TM Khelo India gold",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-19T00:00:00.000Z", modifiedTime: "2026-12-19T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 520, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function AthulTmKheloIndiaYouthGames100mGoldBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-19", dateModified: "2026-12-19",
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
                  <span className={styles.categoryTag}>{"Sports News"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-19">19 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of a sprinter; not a photograph of Athul TM."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"Overview"}</h2>
                  <p className={styles.paragraph}>{"A 17-year-old sprinter from Kerala has given Indian athletics a story worth celebrating. Athul TM won the men’s 100m gold at the Khelo India Youth Games 2026, clocking 10.74 seconds despite dealing with a hamstring injury during the heats."}</p>
                  <h2 className={styles.heading2}>{"A finish that changed his week"}</h2>
                  <p className={styles.paragraph}>{"Athul improved on his heat performance and crossed the line in 10.74 seconds in the final at Hanumakonda, Telangana. The result earned him the title of the fastest athlete at the Youth Games."}</p>
                  <h2 className={styles.heading2}>{"The support behind the sprint"}</h2>
                  <p className={styles.paragraph}>{"Athul comes from Mararikulam in Alappuzha. His father works as a fisherman and also drives an auto-rickshaw to support the family. The Sanju Samson Foundation has helped fund Athul’s training, equipment, travel and diet since last year."}</p>
                  <h2 className={styles.heading2}>{"More than a medal"}</h2>
                  <p className={styles.paragraph}>{"Access to coaching, proper equipment, nutrition and competition travel can make a major difference for young athletes. Athul’s story shows how targeted support can help talent from a modest background get a fair chance."}</p>
                  <h2 className={styles.heading2}>{"The next target"}</h2>
                  <p className={styles.paragraph}>{"Athul has said that representing India is his bigger ambition. The gold medal is an important step, but the next stage will require consistent training, injury management and more exposure to high-level competition."}</p>
                  <h2 className={styles.heading2}>{"Quick Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Athul TM won the Khelo India Youth Games 100m gold."}</li>
                    <li>{"He clocked 10.74 seconds in the final."}</li>
                    <li>{"The Sanju Samson Foundation supported his training and competition needs."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"www.rediff.com:"}</span>{" "}
                      <a href="https://www.rediff.com/sports/report/sanju-samson-quiet-support-helps-fishermans-son-athul-win-khelo-india-gold/20261219.htm" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.rediff.com/sports/report/sanju-samson-quiet-support-helps-fishermans-son-athul-win-khelo-india-gold/20261219.htm"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-19">19 December 2026</time> · Last updated: <time dateTime="2026-12-19">19 December 2026</time></p>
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
