import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/sourav-kothari-asian-billiards-grand-slam-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Sourav Kothari Completes Rare Billiards Grand Slam with Asian Championship Win";
const ARTICLE_SEO_TITLE = "Sourav Kothari Wins Asian Billiards Title to Complete Grand Slam";
const ARTICLE_DESCRIPTION = "Sourav Kothari defeated Min Sithu Tun 4–2 in Bangkok to win the 2026 Asian Billiards Championship and complete a rare National, Asian and World title sweep.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-28-1.webp";
const ARTICLE_IMAGE_ALT = "Sourav Kothari playing a competitive billiards shot at a green baize table";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Sourav Kothari Asian Billiards Champion",
    "Asian Billiards Championship 2026",
    "Indian billiards",
    "Min Sithu Tun",
    "Pankaj Advani",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-28T00:00:00.000Z", modifiedTime: "2026-12-28T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 675, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function SouravKothariAsianBilliardsGrandSlam2026BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-28", dateModified: "2026-12-28",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-28">28 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative editorial visual for this article."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A memorable year ends with an Asian crown"}</h2>
                  <p className={styles.paragraph}>{"India’s Sourav Kothari has completed a remarkable season by winning the 2026 Asian Billiards Championship in Bangkok. He defeated Myanmar’s Min Sithu Tun 4–2 in a demanding final, adding the continental title to the national and world crowns he had already secured this year."}</p>
                  <h2 className={styles.heading2}>{"A final built on patience and control"}</h2>
                  <p className={styles.paragraph}>{"The best-of-seven final was a long test of concentration, lasting around four-and-a-half hours. Kothari took the opening frame, then responded whenever his opponent fought back. He produced breaks of 79 and 76 during the contest before sealing the deciding frame with a break of 86."}</p>
                  <h2 className={styles.heading2}>{"A rare achievement in Indian cue sports"}</h2>
                  <p className={styles.paragraph}>{"By winning the National, Asian and World titles in one calendar year, Kothari became only the second Indian to complete this billiards Grand Slam. Pankaj Advani had previously achieved the same combination, and did so four times."}</p>
                  <h2 className={styles.heading2}>{"Why the result deserves attention"}</h2>
                  <p className={styles.paragraph}>{"Billiards often receives less mainstream coverage than cricket or football, but Kothari’s achievement is a major moment for Indian cue sports. It highlights the skill, patience and consistency needed to perform across national, continental and world championships."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Sourav Kothari beat Min Sithu Tun of Myanmar 4–2 in the Asian Billiards Championship final."}</li>
                    <li>{"The final was played in Bangkok and lasted around four-and-a-half hours."}</li>
                    <li>{"Kothari completed a rare National–Asian–World title sweep in the same calendar year."}</li>
                    <li>{"He became only the second Indian after Pankaj Advani to achieve the feat."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"PTI report carried by ThePrint:"}</span>{" "}
                      <a href="https://theprint.in/sport/kothari-completes-billiards-grand-slam-adds-asian-crown-to-world-and-national-titles/3137300/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://theprint.in/sport/kothari-completes-billiards-grand-slam-adds-asian-crown-to-world-and-national-titles/3137300/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"News On AIR report:"}</span>{" "}
                      <a href="https://newsonair.gov.in/indias-sourav-kothari-beat-min-sithu-tun-of-myanmar-4-2-to-clinch-asian-billiards-title-in-bangkok/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://newsonair.gov.in/indias-sourav-kothari-beat-min-sithu-tun-of-myanmar-4-2-to-clinch-asian-billiards-title-in-bangkok/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"PTI News:"}</span>{" "}
                      <a href="https://www.ptinews.com/story/sports/kothari-completes-billiards-grand-slam-adds-asian-crown-to-world-and-national-titles/4398122" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.ptinews.com/story/sports/kothari-completes-billiards-grand-slam-adds-asian-crown-to-world-and-national-titles/4398122"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-28">28 December 2026</time> · Last updated: <time dateTime="2026-12-28">28 December 2026</time></p>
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
