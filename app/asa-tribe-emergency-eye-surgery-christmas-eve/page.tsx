import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/asa-tribe-emergency-eye-surgery-christmas-eve";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Asa Tribe Opens Up on Emergency Christmas Eve Surgery That May Have Saved His Eyesight";
const ARTICLE_SEO_TITLE = "Asa Tribe Emergency Eye Surgery: England Batter Shares Christmas Eve Scare";
const ARTICLE_DESCRIPTION = "England batter Asa Tribe says emergency surgery on Christmas Eve may have saved sight in his right eye after a sinus infection worsened during the South Africa tour.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2027-01-01-2.webp";
const ARTICLE_IMAGE_ALT = "Generic cricket player recovering in a hospital chair with an eye dressing and cricket kit nearby";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Asa Tribe emergency surgery",
    "England cricket",
    "South Africa Test series",
    "Asa Tribe eyesight",
    "England batter recovery",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2027-01-01T00:00:00.000Z", modifiedTime: "2027-01-01T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 764, height: 1024, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function AsaTribeEmergencyEyeSurgeryChristmasEveBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2027-01-01", dateModified: "2027-01-01",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2027-01-01">1 January 2027</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of an athlete’s recovery. It is not Asa Tribe or a photograph of his hospital treatment."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A sudden medical emergency during the tour"}</h2>
                  <p className={styles.paragraph}>{"England batter Asa Tribe has described how a sinus infection quickly developed into a serious eye problem during the team’s South Africa tour. The 22-year-old began feeling unwell on 23 December, with a headache on the right side of his head. The swelling and pressure around his right eye worsened overnight."}</p>
                  <h2 className={styles.heading2}>{"Doctors moved the operation forward"}</h2>
                  <p className={styles.paragraph}>{"Tribe was taken to hospital in Johannesburg after his vision deteriorated. Doctors had initially planned surgery for Christmas morning, but moved the procedure to 5 pm on Christmas Eve after he said he was losing sight in his right eye. The operation lasted around three to four hours."}</p>
                  <h2 className={styles.heading2}>{"A promising Test debut interrupted"}</h2>
                  <p className={styles.paragraph}>{"The medical emergency came shortly after an impressive Test debut at The Wanderers, where Tribe scored 56 and 36 in England’s victory. He had been expected to continue in the side for the second Test, but his health had to come first."}</p>
                  <h2 className={styles.heading2}>{"Recovery is now the priority"}</h2>
                  <p className={styles.paragraph}>{"Tribe has said he is in a fortunate position and expects to recover fully. He is returning home for further medical assessments. The episode is a reminder that athlete welfare must come before selection, fixtures or competition schedules."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Tribe said doctors warned that delaying surgery could have cost him some sight in his right eye."}</li>
                    <li>{"The operation was brought forward to Christmas Eve after his vision deteriorated."}</li>
                    <li>{"He scored 56 and 36 on Test debut in England’s first-Test win over South Africa."}</li>
                    <li>{"Tribe is expected to make a full recovery, with further assessments planned in London."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Indian Express – Asa Tribe’s emergency surgery account:"}</span>{" "}
                      <a href="https://indianexpress.com/article/sports/cricket/asa-tribe-eye-surgery-saved-eyesight-england-south-africa-test-11029698/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://indianexpress.com/article/sports/cricket/asa-tribe-eye-surgery-saved-eyesight-england-south-africa-test-11029698/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Reuters – England’s Tribe feared losing eyesight before surgery:"}</span>{" "}
                      <a href="https://www.reuters.com/sports/cricket/englands-tribe-feared-losing-eyesight-before-surgery-christmas-eve-2026-12-31/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.reuters.com/sports/cricket/englands-tribe-feared-losing-eyesight-before-surgery-christmas-eve-2026-12-31/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Sky Sports – full account of the emergency:"}</span>{" "}
                      <a href="https://www.skysports.com/cricket/news/13628837/asa-tribe-england-batter-reveals-he-was-at-risk-of-losing-some-sight-before-emergency-surgery-on-christmas-eve-during-tour-of-south-africa" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.skysports.com/cricket/news/13628837/asa-tribe-england-batter-reveals-he-was-at-risk-of-losing-some-sight-before-emergency-surgery-on-christmas-eve-during-tour-of-south-africa"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2027-01-01">1 January 2027</time> · Last updated: <time dateTime="2027-01-01">1 January 2027</time></p>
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
