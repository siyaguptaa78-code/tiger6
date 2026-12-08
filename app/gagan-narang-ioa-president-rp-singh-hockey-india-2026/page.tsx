import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/gagan-narang-ioa-president-rp-singh-hockey-india-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Indian Sport Gets New Leadership: Gagan Narang Takes Charge at IOA, RP Singh Leads Hockey India";
const ARTICLE_SEO_TITLE = "Gagan Narang, RP Singh Lead Indian Sports Bodies: What Changes?";
const ARTICLE_DESCRIPTION = "Gagan Narang is the new IOA President and RP Singh will lead Hockey India for 2026–2030. Here are the key facts and what Indian sports fans should watch.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-06-dec-2026-a.webp";
const ARTICLE_IMAGE_ALT = "Illustrative Indian sports leadership scene with a medal, hockey stick and ball in a stadium.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Indian Sports News",
    "Indian sports news",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: {
    canonical: ARTICLE_SLUG,
  },
  openGraph: {
    title: ARTICLE_SEO_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    siteName: "Tiger365",
    type: "article",
    publishedTime: "2026-12-06T00:00:00.000Z",
    modifiedTime: "2026-12-06T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 1672,
        height: 941,
        alt: ARTICLE_IMAGE_ALT,
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE_SEO_TITLE,
    description: ARTICLE_DESCRIPTION,
    images: [ARTICLE_IMAGE],
  },
};

export default function GaganNarangIoaPresidentRpSinghHockeyBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-12-06",
    dateModified: "2026-12-06",
    author: { "@type": "Organization", name: "Tiger365 Editorial Team" },
    publisher: { "@type": "Organization", name: "Tiger365", url: "https://tiger365playid.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  return (
    <div className="main-wrapper">
      <Navbar />
      <div className="layout-body-wrapper">
        <div className="layout-content-area">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
          />
          <article className={styles.articleContainer}>
            <div className="container">
              <div className={styles.articleWrapper}>
                <Link href="/blogs" className={styles.backBtn}>
                  ← Back to Blogs
                </Link>
                <header className={styles.articleHeader}>
                  <span className={styles.categoryTag}>{"Indian Sports News"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-12-06">6 December 2026</time>
                    </div>
                    <div className={styles.metaItem}>
                      <span>🕒</span> 3 minutes
                    </div>
                    <div className={styles.metaItem}>
                      <span>👤</span> By Tiger365 Editorial Team
                    </div>
                  </div>
                </header>

                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={ARTICLE_IMAGE}
                      alt={ARTICLE_IMAGE_ALT}
                      fill
                      className={styles.featuredImage}
                      sizes="(max-width: 1200px) 100vw, 850px"
                      priority
                    />
                  </div>
                  <figcaption className={styles.imageCaption}>
                    {"Illustrative AI-generated sports image. It is not a photograph of Gagan Narang, RP Singh, or an official event."}
                  </figcaption>
                </figure>

                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Headlines in 20 Seconds"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Gagan Narang was elected President of the Indian Olympic Association (IOA) for the 2026–2030 term on 5 December."}</li>
                    <li>{"The 2012 Olympic bronze medallist becomes the first Olympic medal-winning athlete to lead the IOA."}</li>
                    <li>{"Former India hockey player Ram Prakash Singh, popularly known as RP Singh, was elected Hockey India President for 2026–2030."}</li>
                    <li>{"RP Singh won the Hockey India presidential vote 48–2 against Hitesh Sindhwani."}</li>
                  </ul>
                  <h2 className={styles.heading2}>{"Why Gagan Narang’s Appointment Matters"}</h2>
                  <p className={styles.paragraph}>{"Narang won bronze in the 10m air rifle event at the London 2012 Olympics. His election gives an Olympic medallist the top administrative role in the IOA. The returning officer’s official result document lists Narang as President and also names athlete representatives PV Sindhu and Harmanpreet Singh in the association’s structure."}</p>
                  <p className={styles.paragraph}>{"The bigger test now is delivery: athlete support, coordination between federations, preparation for major events and India’s long-term sporting ambitions. A former athlete in the top office brings first-hand experience, but results will depend on decisions, funding and execution."}</p>
                  <h2 className={styles.heading2}>{"What Changes for Indian Hockey?"}</h2>
                  <p className={styles.paragraph}>{"RP Singh succeeds Dilip Tirkey after winning the election by 48 votes to two. Hockey India said the new executive board will serve the 2026–2030 term. The federation also highlighted a ‘District to Podium’ programme aimed at strengthening grassroots and school hockey."}</p>
                  <p className={styles.paragraph}>{"That grassroots focus is important. A strong national team needs more than a talented senior squad: it needs school-level access, district competitions, coaching, facilities and a clear pathway for young players. The new leadership will be judged on whether those opportunities reach beyond the established hockey centres."}</p>
                  <h2 className={styles.heading2}>{"What Sports Fans Should Watch Next"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Whether athlete representation translates into practical improvements in training, support and decisionmaking."}</li>
                    <li>{"How the IOA coordinates with national federations as India prepares for upcoming international competitions."}</li>
                    <li>{"Whether Hockey India’s grassroots plans create more regular competition and better pathways for young players."}</li>
                    <li>{"How both organisations communicate measurable progress during their four-year terms."}</li>
                  </ul>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"IOA President: Gagan Narang (2026–2030)"}</li>
                    <li>{"Hockey India President: RP Singh (2026–2030)"}</li>
                    <li>{"RP Singh won 48–2"}</li>
                    <li>{"Key test: turning athlete-led leadership into stronger grassroots and high-performance systems"}</li>
                  </ul>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"IOA Returning Officer – Form 9: Declaration of Election Results, 5 December 2026:"}</span>{" "}
                      <a href="https://olympic.ind.in/wp-content/uploads/2026/12/FORM-9-Declaration-of-Result.pdf" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://olympic.ind.in/wp-content/uploads/2026/12/FORM-9-Declaration-of-Result.pdf"}
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Hockey India – Dr. RP Singh elected President; new executive board for 2026–2030:"}</span>{" "}
                      <a href="https://hockeyindia.org/news/hockey-india-elections-dr-rp-singh-elected-as-new-president-bhola-nath-singh-retains-secretary-general-post" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://hockeyindia.org/news/hockey-india-elections-dr-rp-singh-elected-as-new-president-bhola-nath-singh-retains-secretary-general-post"}
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"DD News – Gagan Narang to take charge as IOA President reporting. It is an informational article, not a betting, wagering or playing guide. Verify any later announcements before updating.:"}</span>{" "}
                      <a href="https://ddnews.gov.in/en/gagan-narang-to-take-charge-as-ioa-president/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://ddnews.gov.in/en/gagan-narang-to-take-charge-as-ioa-president/"}
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>{"Editorial note: This is a concise sports-news explainer based on official election information and current"}</em>
                    </p>
                    <p>
                      Published: <time dateTime="2026-12-06">6 December 2026</time> · Last updated: <time dateTime="2026-12-06">6 December 2026</time>
                    </p>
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
