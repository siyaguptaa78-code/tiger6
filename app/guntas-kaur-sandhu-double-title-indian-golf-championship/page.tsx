import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/guntas-kaur-sandhu-double-title-indian-golf-championship";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Punjab’s Guntas Kaur Sandhu Wins Two Golf Titles in One Championship";
const ARTICLE_SEO_TITLE = "Punjab’s Guntas Kaur Sandhu Wins Two Golf Titles in One Championship";
const ARTICLE_DESCRIPTION = "Punjab golfer Guntas Kaur Sandhu won the Ladies and Category A titles at the Indian Golf Union All-India Ladies and Junior Girls’ Golf Championship in Kolar. SOURCE • IANS Editorial note: Written as a short news explainer based on the linked reporting. Check for updates before publication.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-19-4.webp";
const ARTICLE_IMAGE_ALT = "Punjab’s Guntas Kaur Sandhu Wins Two Golf Titles in One Championship";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Guntas Kaur Sandhu golf championship",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-19T00:00:00.000Z", modifiedTime: "2026-12-19T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 675, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function GuntasKaurSandhuDoubleTitleIndianGolfChampionshipBlogPage() {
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
                  <figcaption className={styles.imageCaption}>{"AI-generated illustrative golf image; not a photograph of Guntas Kaur Sandhu."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"Overview"}</h2>
                  <p className={styles.paragraph}>{"A young golfer from Punjab has delivered one of the standout performances in Indian sport this week. Guntas Kaur Sandhu won two titles at the Indian Golf Union All-India Ladies and Junior Girls’ Golf Championship in Kolar."}</p>
                  <h2 className={styles.heading2}>{"Two trophies, one impressive week"}</h2>
                  <p className={styles.paragraph}>{"Guntas claimed both the Ladies title and the Category A (15–17 years) crown at Zion Hills Golf County. Winning across both categories makes the result more than a routine junior success."}</p>
                  <h2 className={styles.heading2}>{"Why this result matters"}</h2>
                  <p className={styles.paragraph}>{"Junior golf demands patience, course management and the ability to stay composed over several rounds. A double-title finish suggests Guntas handled the pressure and maintained consistency across the championship."}</p>
                  <h2 className={styles.heading2}>{"A boost for women’s golf in India"}</h2>
                  <p className={styles.paragraph}>{"Stories like this help bring attention to a sport that often receives less everyday coverage than cricket or football. Young winners need visibility, competition opportunities and support if they are to progress to the international level."}</p>
                  <h2 className={styles.heading2}>{"What comes next?"}</h2>
                  <p className={styles.paragraph}>{"The next challenge is to build on this result through stronger national and international fields. For now, Guntas has delivered a performance that puts her name firmly on the Indian golf watchlist."}</p>
                  <h2 className={styles.heading2}>{"Quick Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Guntas Kaur Sandhu is from Punjab."}</li>
                    <li>{"She won both the Ladies and Category A (15–17) titles."}</li>
                    <li>{"The championship was held at Zion Hills Golf County in Kolar."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"ianslive.in:"}</span>{" "}
                      <a href="https://ianslive.in/guntas-kaur-sandhu-clinches-double-crown-in-all-india-ladies-and-junior-girls-golf-cship--20261219172237" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://ianslive.in/guntas-kaur-sandhu-clinches-double-crown-in-all-india-ladies-and-junior-girls-golf-cship--20261219172237"}</a>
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
