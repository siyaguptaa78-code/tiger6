import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/tata-steel-chess-india-fide-circuit-2026-27";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Tata Steel Chess India Joins FIDE Circuit, Giving Kolkata Event a Bigger Global Stage";
const ARTICLE_SEO_TITLE = "Tata Steel Chess India Joins FIDE Circuit 2026–27";
const ARTICLE_DESCRIPTION = "Tata Steel Chess India joins the 2026–27 FIDE Circuit. The Kolkata rapid and blitz event runs from 7–10 January 2027, with points counting towards Candidates qualification.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-29-2.webp";
const ARTICLE_IMAGE_ALT = "Two chess players studying a board during a crowded indoor rapid chess tournament";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Tata Steel Chess India FIDE Circuit",
    "Kolkata chess tournament 2027",
    "FIDE Circuit 2026- 27",
    "Viswanathan Anand",
    "rapid chess",
    "blitz chess",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-29T00:00:00.000Z", modifiedTime: "2026-12-29T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 882, height: 887, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function TataSteelChessIndiaFideCircuit202627BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-29", dateModified: "2026-12-29",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-29">29 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of a chess tournament setting. It is not a photograph of the Tata Steel Chess India event or its named players."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A major step for Indian chess"}</h2>
                  <p className={styles.paragraph}>{"Tata Steel Chess India has earned a place in the 2026–27 FIDE Circuit, adding a new level of importance to one of the country’s leading rapid and blitz events. The eighth edition is scheduled to take place in Kolkata from 7 to 10 January 2027."}</p>
                  <h2 className={styles.heading2}>{"Why the FIDE Circuit recognition matters"}</h2>
                  <p className={styles.paragraph}>{"The inclusion means players will be able to earn official circuit points at the tournament. Those points count towards qualification for the FIDE Candidates Tournament, making the Kolkata event more than just a high-profile competition on the domestic calendar."}</p>
                  <h2 className={styles.heading2}>{"A strong field expected in Kolkata"}</h2>
                  <p className={styles.paragraph}>{"The Open section is set to feature Indian names such as Viswanathan Anand, Arjun Erigaisi, Nihal Sarin, Vidit Gujrathi and Aravindh Chithambaram, alongside international players including Ian Nepomniachtchi, Daniil Dubov and Hans Niemann. The women’s field includes Koneru Humpy, Harika Dronavalli, Kateryna Lagno, Aleksandra Goryachkina and Carissa Yip."}</p>
                  <h2 className={styles.heading2}>{"A bigger platform for Indian talent"}</h2>
                  <p className={styles.paragraph}>{"For Indian players, the event offers the chance to compete against elite international opposition at home while gaining points in a recognised qualification pathway. It also strengthens Kolkata’s position as an important stop on the global chess calendar."}</p>
                  <h2 className={styles.heading2}>{"What to watch next"}</h2>
                  <p className={styles.paragraph}>{"The tournament begins on 7 January. The final player list, pairings and results will determine how much the new circuit status changes the competitive picture, but the recognition itself is already a meaningful boost for Indian chess."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Tata Steel Chess India has been included in the 2026–27 FIDE Circuit."}</li>
                    <li>{"The eighth edition is scheduled in Kolkata from 7 to 10 January 2027."}</li>
                    <li>{"Viswanathan Anand, Arjun Erigaisi, Nihal Sarin and other leading players are expected in the Open field."}</li>
                    <li>{"Players can earn official circuit points that contribute towards qualification for the FIDE Candidates Tournament."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Indian Express – Tata Steel Chess India earns place in FIDE Circuit 2026–27:"}</span>{" "}
                      <a href="https://indianexpress.com/article/sports/chess/tata-steel-chess-india-fide-circuit-2026-27-viswanathan-anand-11026086/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://indianexpress.com/article/sports/chess/tata-steel-chess-india-fide-circuit-2026-27-viswanathan-anand-11026086/"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-29">29 December 2026</time> · Last updated: <time dateTime="2026-12-29">29 December 2026</time></p>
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
