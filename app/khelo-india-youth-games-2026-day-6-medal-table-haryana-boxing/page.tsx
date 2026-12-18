import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/khelo-india-youth-games-2026-day-6-medal-table-haryana-boxing";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Khelo India Youth Games 2026: Maharashtra Leads Medal Race as Haryana’s Boxers Make a Big Push";
const ARTICLE_SEO_TITLE = "Khelo India Youth Games 2026: Maharashtra Leads, Haryana Wins 11 Boxing Golds";
const ARTICLE_DESCRIPTION = "Maharashtra led the Khelo India Youth Games medal table after Day 6, while Haryana won 11 boxing golds and Telangana claimed women's basketball gold.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-17-dec-2026-b.webp";
const ARTICLE_IMAGE_ALT = "Illustrative sports editorial photograph for INDIAN SPORTS • KHELO INDIA YOUTH GAMES SOURCE & EDITORIAL NOTE News On AIR – Maharashtra leads Khelo India Youth Games medal tally Medal figures reflect reporting published on 17 December 2026. Standings are live and may change as later events finish.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Khelo India Youth Games 2026",
    "Maharashtra Haryana",
    "Gunjan boxing",
    "Aditi Hegde",
    "Saanvi Deshwal",
    "Telangana basketball",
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

export default function KheloIndiaYouthGamesDay6BlogPage() {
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
                  <span className={styles.categoryTag}>{"Indian Sports"}</span>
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
                  <p className={styles.paragraph}>{"The eighth Khelo India Youth Games in Telangana reached its halfway point with a busy day across swimming, boxing and basketball. Maharashtra remained out in front, Haryana enjoyed a major boxing haul, and host Telangana celebrated by winning the women’s basketball title."}</p>
                  <h2 className={styles.heading2}>{"Maharashtra Sets the Pace"}</h2>
                  <p className={styles.paragraph}>{"Maharashtra led the medal table with 43 gold, 15 silver and 28 bronze medals at the end of Day 6. Swimmers Aditi Hegde and Saanvi Deshwal each finished their campaigns with seven gold medals."}</p>
                  <h2 className={styles.heading2}>{"Haryana’s Boxing Gold Rush"}</h2>
                  <p className={styles.paragraph}>{"Haryana won 11 of the 20 boxing gold medals available on the day and strengthened its second-place position. Youth Olympic champion Gunjan was among the gold medallists."}</p>
                  <h2 className={styles.heading2}>{"Telangana Celebrates at Home"}</h2>
                  <p className={styles.paragraph}>{"The host state’s women’s basketball team won the title with an 85–52 victory over Tamil Nadu. Telangana also collected medals in boxing and swimming and moved to eighth in the standings."}</p>
                  <h2 className={styles.heading2}>{"Why These Games Matter"}</h2>
                  <p className={styles.paragraph}>{"The event gives young athletes a national platform across multiple sports. Performances can help emerging competitors gain experience, visibility and confidence as they work toward senior-level competition."}</p>
                  <h2 className={styles.heading2}>{"What to Watch Next"}</h2>
                  <p className={styles.paragraph}>{"The next phase features medal events across shooting, archery, judo, kabaddi and softball. The medal table can change quickly as more disciplines reach their finals."}</p>
                  <h2 className={styles.heading2}>{"The Quick Takeaway"}</h2>
                  <p className={styles.paragraph}>{"Maharashtra leads, Haryana is building momentum through boxing, and Telangana has a home gold in women’s basketball."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Maharashtra: 43 gold, 15 silver, 28 bronze"}</li>
                    <li>{"Haryana: 26 gold, 9 silver, 10 bronze"}</li>
                    <li>{"Aditi Hegde: seven swimming golds"}</li>
                    <li>{"Saanvi Deshwal: seven swimming golds"}</li>
                    <li>{"Telangana women won basketball final 85–52"}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"newsonair.gov.in:"}</span>{" "}
                      <a href="https://newsonair.gov.in/maharashtra-leads-khelo-india-youth-games-2026-medal-tally-with-43-gold-haryana-remains-second/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://newsonair.gov.in/maharashtra-leads-khelo-india-youth-games-2026-medal-tally-with-43-gold-haryana-remains-second/"}</a>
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
