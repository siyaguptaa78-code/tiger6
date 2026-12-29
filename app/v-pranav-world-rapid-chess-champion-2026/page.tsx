import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/v-pranav-world-rapid-chess-champion-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "V. Pranav Wins World Rapid Chess Crown, Creates a New Milestone for Indian Chess";
const ARTICLE_SEO_TITLE = "V Pranav Wins 2026 World Rapid Chess Championship";
const ARTICLE_DESCRIPTION = "Indian grandmaster V. Pranav wins the 2026 World Rapid Chess Championship in Istanbul with 10/13, beating R Praggnanandhaa in the final round.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-28-2.webp";
const ARTICLE_IMAGE_ALT = "Indian grandmaster V. Pranav at a chess tournament, concentrating over the board";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "V Pranav World Rapid Champion",
    "FIDE World Rapid Championship 2026",
    "Pranav V",
    "Praggnanandhaa",
    "Indian chess",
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

export default function VPranavWorldRapidChessChampion2026BlogPage() {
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
                  <h2 className={styles.heading2}>{"A breakthrough finish in Istanbul"}</h2>
                  <p className={styles.paragraph}>{"India’s V. Pranav has claimed the open title at the 2026 FIDE World Rapid Championship, completing a remarkable tournament with an unbeaten score. The 20-year-old finished on 10 points from 13 rounds in Istanbul."}</p>
                  <h2 className={styles.heading2}>{"The final-round result that decided the title"}</h2>
                  <p className={styles.paragraph}>{"Pranav secured the championship by defeating compatriot R. Praggnanandhaa in the final round. The result gave him sole first place. Defending champion Magnus Carlsen ended on 9.5 points after drawing his final game against Nodirbek Abdusattorov."}</p>
                  <h2 className={styles.heading2}>{"Following a legendary Indian name"}</h2>
                  <p className={styles.paragraph}>{"The victory places Pranav alongside Viswanathan Anand as the only Indian winners of the open World Rapid crown. Anand won the title in 2003 and 2017. Pranav’s triumph is another strong signal of India’s growing depth in elite chess."}</p>
                  <h2 className={styles.heading2}>{"Why this matters for Indian chess"}</h2>
                  <p className={styles.paragraph}>{"The result is bigger than one tournament win. It shows how a younger generation of Indian grandmasters is now competing for, and winning, major global titles. Pranav’s calm finish under pressure will also give aspiring players a memorable example of tournament consistency."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Pranav V scored 10 points from 13 rounds to win the FIDE World Rapid Championship in Istanbul."}</li>
                    <li>{"He defeated fellow Indian R. Praggnanandhaa in the final round."}</li>
                    <li>{"Magnus Carlsen finished second with 9.5 points after drawing his last game."}</li>
                    <li>{"Pranav became only the second Indian to win the open World Rapid title, after Viswanathan Anand."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"Official final standings – Chess-Results:"}</span>{" "}
                      <a href="https://s2.chess-results.com/tnr1562607.aspx" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://s2.chess-results.com/tnr1562607.aspx"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Hindustan Times report:"}</span>{" "}
                      <a href="https://www.hindustantimes.com/sports/others/indias-pranav-v-wins-world-rapid-chess-championship-101798475894340.html" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.hindustantimes.com/sports/others/indias-pranav-v-wins-world-rapid-chess-championship-101798475894340.html"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"FIDE official website:"}</span>{" "}
                      <a href="https://www.fide.com/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.fide.com/"}</a>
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
