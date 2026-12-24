import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-u17-womens-asian-cup-2027-group-a-draw";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "India U17 Women Drawn in a Tough Group: What the China 2027 Asian Cup Means for the Young Tigresses";
const ARTICLE_SEO_TITLE = "India U17 Women’s Asian Cup 2027 Draw: Group A, Fixtures and World Cup Route";
const ARTICLE_DESCRIPTION = "India face China, Korea Republic and Chinese Taipei in Group A of the AFC U17 Women’s Asian Cup 2027. Check dates, fixtures and World Cup qualification route.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-22-4.webp";
const ARTICLE_IMAGE_ALT = "Young women footballers taking part in a training drill on a grass pitch";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India U17 Women Asian Cup 2027",
    "Young Tigresses",
    "AFC U17 Women’s Asian Cup",
    "India women’s football",
    "FIFA U17 Women’s World Cup 2027",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-22T00:00:00.000Z", modifiedTime: "2026-12-22T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 675, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function IndiaU17WomensAsianCup2027GroupADrawBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-22", dateModified: "2026-12-22",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-22">22 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative training visual showing a youth women’s football team working through a field drill."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A group that will test India from the start"}</h2>
                  <p className={styles.paragraph}>{"India’s Young Tigresses have learned their group-stage opponents for the AFC U17 Women’s Asian Cup China 2027. The draw places them alongside hosts China PR, Korea Republic and Chinese Taipei in Group A. It is a challenging section, but it also gives the team a clear picture of the level they must reach to move deeper into the competition."}</p>
                  <p className={styles.paragraph}>{"The tournament runs from 2 to 18 April 2027 in Suzhou. India open against Korea Republic on 2 April, meet China PR on 5 April and finish the group stage against Chinese Taipei on 8 April. All three fixtures are scheduled at the Suzhou Taihu Football Sports Centre."}</p>
                  <h2 className={styles.heading2}>{"A milestone worth recognising"}</h2>
                  <p className={styles.paragraph}>{"The qualification itself is significant. AIFF says the Young Tigresses have become the first Indian side, at any women’s age level or senior level, to qualify for back-to-back Women’s Asian Cups. They secured their place by defeating Malaysia, Syria and Iraq in the October qualifiers."}</p>
                  <p className={styles.paragraph}>{"That achievement gives the squad continuity and another opportunity to build on the experience gained in the previous edition. India reached the quarter-finals in 2026, their best-ever finish in the competition, before being eliminated by China PR."}</p>
                  <h2 className={styles.heading2}>{"The route to the World Cup"}</h2>
                  <p className={styles.paragraph}>{"The tournament has 12 teams divided into three groups. The top two teams from each group, together with the two best third-placed teams, advance to the quarter-finals. The four teams that reach the semi-finals will represent Asia at the FIFA U17 Women’s World Cup Morocco 2027."}</p>
                  <p className={styles.paragraph}>{"For India, the immediate task is to prepare for three different styles of opposition. Korea Republic provide the opening challenge, hosts China bring the pressure of a home tournament, and Chinese Taipei offer a final group-stage test that could prove important in the qualification picture."}</p>
                  <h2 className={styles.heading2}>{"Why this matters beyond one tournament"}</h2>
                  <p className={styles.paragraph}>{"Youth tournaments are about more than a single result. They give players exposure to high-level opposition, help coaches assess how a group handles pressure and create a pathway for young footballers to move towards senior international football."}</p>
                  <p className={styles.paragraph}>{"The draw is demanding, but qualification for a second consecutive edition shows progress. The next step is turning that progress into performances that keep India in contention for the semi-finals and a World Cup place."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"India are in Group A with China PR, Korea Republic and Chinese Taipei."}</li>
                    <li>{"The tournament will be played in Suzhou from 2 to 18 April 2027."}</li>
                    <li>{"India’s group fixtures are scheduled for 2, 5 and 8 April."}</li>
                    <li>{"The four semi-finalists will qualify for the FIFA U17 Women’s World Cup Morocco 2027."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"AIFF, 22 Dec 2026:"}</span>{" "}
                      <a href="https://www.the-aiff.com/article/india-drawn-with-china-korea-republic-chinese-taipei-in-afc-u17-womens-asian-cup-china-2027" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.the-aiff.com/article/india-drawn-with-china-korea-republic-chinese-taipei-in-afc-u17-womens-asian-cup-china-2027"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"AFC:"}</span>{" "}
                      <a href="https://www.the-afc.com/en/national/afc_u17_womens_asian_cup.html/news/china-2027-road-to-glory-paved" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.the-afc.com/en/national/afc_u17_womens_asian_cup.html/news/china-2027-road-to-glory-paved"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-22">22 December 2026</time> · Last updated: <time dateTime="2026-12-22">22 December 2026</time></p>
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
