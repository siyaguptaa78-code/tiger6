import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/nyra-sharma-youngest-indian-shooter-national-championship";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "At Just 10, Nyra Sharma Reaches India’s National Shooting Championship";
const ARTICLE_SEO_TITLE = "10-Year-Old Nyra Sharma Becomes India’s Youngest Shooter at Nationals";
const ARTICLE_DESCRIPTION = "Delhi’s Nyra Sharma, aged 10 years and six months, becomes the youngest shooter to compete at India’s 69th National Shooting Championship in Pune.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-16-dec-2026-a.webp";
const ARTICLE_IMAGE_ALT = "At Just 10, Nyra Sharma Reaches India’s National Shooting Championship";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Nyra Sharma",
    "youngest Indian shooter",
    "National Shooting Championship 2026",
    "10m air rifle",
    "Indian shooting talent SOURCES & EDITORIAL CHECK • PTI report – Nyra Sharma becomes India’s youngest shooter to compete at Nationals • Newsband – 10-year-old Nyra Sharma becomes India’s youngest shooter to compete at Nationals The age",
    "competition history and qualification score are reported details. Avoid describing Nyra as a future champion or predicting medals; this is a story about an early milestone",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-16T00:00:00.000Z", modifiedTime: "2026-12-16T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1344, height: 756, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function NyraSharmaYoungestShooterBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-16", dateModified: "2026-12-16",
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
                  <span className={styles.categoryTag}>{"Shooting"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-16">16 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative editorial visual of an indoor 10m air rifle shooting range; not a photograph of Nyra Sharma or the event."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"A young athlete from Delhi has given Indian shooting a story worth following. Nyra Sharma, aged 10 years and six months, has become the youngest shooter to compete at the National Shooting Championship. She is taking part in the 10m air rifle event at the 69th National Shooting Championship in Pune and has also attained the ‘Renowned Shot’ status."}</p>
                  <h2 className={styles.heading2}>{"A Quick Journey to the National Stage"}</h2>
                  <p className={styles.paragraph}>{"Nyra’s competitive journey moved forward quickly in 2026. She made her debut at the Delhi State Championship in June, competed at the India Open in Dehradun in July and then took part in the All India Inter School Championship in Bhopal in September. Her performance in Bhopal helped her qualify for the Nationals."}</p>
                  <h2 className={styles.heading2}>{"The Score That Opened the Door"}</h2>
                  <p className={styles.paragraph}>{"At the inter-school competition, Nyra scored 363 out of 400 to secure qualification. That result gave her a place at the national championship and made her the youngest Indian to achieve the qualification milestone, according to the reports on her achievement."}</p>
                  <h2 className={styles.heading2}>{"Training, Guidance and Patience"}</h2>
                  <p className={styles.paragraph}>{"Nyra trains at TOPGUN Shooting Academy in Delhi under former Indian shooter Shimon Sharif. The most important part of a young athlete’s development is not simply collecting records. It is learning the basics, staying consistent and enjoying the process while receiving age-appropriate guidance."}</p>
                  <h2 className={styles.heading2}>{"Why This Story Matters"}</h2>
                  <p className={styles.paragraph}>{"India’s sporting future depends not only on established champions but also on accessible pathways for children who want to try a sport. Nyra’s progress can encourage families and schools to notice talent early, while remembering that every young athlete needs time, support and balance."}</p>
                  <h2 className={styles.heading2}>{"What Comes Next?"}</h2>
                  <p className={styles.paragraph}>{"The National Championship is an important learning experience. Nyra’s next steps will be about building technique and confidence gradually. At this stage, development matters more than pressure to deliver another headline."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Athlete: Nyra Sharma"}</li>
                    <li>{"Age: 10 years, 6 months"}</li>
                    <li>{"Discipline: 10m air rifle"}</li>
                    <li>{"Championship: 69th National Shooting Championship"}</li>
                    <li>{"Venue: Pune"}</li>
                    <li>{"Qualification score reported: 363/400 at the All India Inter School Championship"}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"thesamaja.com:"}</span>{" "}
                      <a href="https://www.thesamaja.com/en/science-technology/nyra-sharma-becomes-indias-youngest-shooter-to-compete-at-nationals" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.thesamaja.com/en/science-technology/nyra-sharma-becomes-indias-youngest-shooter-to-compete-at-nationals"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"newsband.in:"}</span>{" "}
                      <a href="https://www.newsband.in/article_detail/10-year-old-nyra-sharma-becomes-indias-youngest-shooter-to-compete-at-nationals" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.newsband.in/article_detail/10-year-old-nyra-sharma-becomes-indias-youngest-shooter-to-compete-at-nationals"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"Editorial note: Concise factual explainer prepared on 16 December 2026. Featured image is illustrative."}</em></p>
                    <p>Published: <time dateTime="2026-12-16">16 December 2026</time> · Last updated: <time dateTime="2026-12-16">16 December 2026</time></p>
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
