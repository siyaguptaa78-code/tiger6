import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-u19-women-england-5-0-sweep-uma-kashvi-surat-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "India U-19 Women Sweep England 5–0: Uma Kashvi Leads a Perfect Series Finish";
const ARTICLE_SEO_TITLE = "India U-19 Women Sweep England 5–0 in T20 Series";
const ARTICLE_DESCRIPTION = "India U-19 women beat England by seven wickets in Surat to complete a 5–0 T20 series sweep. Uma Kashvi starred with 3/9.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-07-dec-2026.webp";
const ARTICLE_IMAGE_ALT = "Young women cricketers in blue celebrating together under stadium lights; illustrative image.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India U-19 women",
    "India vs England U-19",
    "Uma Kashvi",
    "5-0 T20 series",
    "women’s cricket",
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
    publishedTime: "2026-12-07T00:00:00.000Z",
    modifiedTime: "2026-12-07T00:00:00.000Z",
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

export default function IndiaU19WomenEngland50SweepUmaKashviBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-12-07",
    dateModified: "2026-12-07",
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
                  <span className={styles.categoryTag}>{"Women’s Cricket / Youth Cricket"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-12-07">7 December 2026</time>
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
                    {"Illustrative AI-generated image. It is not an official photograph of the India or England U-19 teams."}
                  </figcaption>
                </figure>

                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"India’s Under-19 women finished their five-match T20 series against England in style, winning the final game by seven wickets in Surat on December 6 and completing a 5–0 sweep. The result was built on disciplined bowling, followed by a calm chase that never allowed England back into the contest."}</p>
                  <h2 className={styles.heading2}>{"The Match in 30 Seconds"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"England U-19: 119 all out in 18.3 overs."}</li>
                    <li>{"India U-19: 123/3 in 16.3 overs."}</li>
                    <li>{"Result: India won by seven wickets, with 21 balls remaining."}</li>
                    <li>{"Player of the Match: Uma Kashvi."}</li>
                  </ul>
                  <h2 className={styles.heading2}>{"Uma Kashvi Set the Tone"}</h2>
                  <p className={styles.paragraph}>{"The 15-year-old right-arm spinner produced the standout spell of the match, taking 3 wickets for just 9 runs in 2.3 overs. Maitri Maniar added 2/14 and Palak Kumari returned 2/25 as India bowled England out for 119. Clara Thaker top-scored for England with 34, while Amelia Oliver made 29."}</p>
                  <h2 className={styles.heading2}>{"A Composed Chase from India"}</h2>
                  <p className={styles.paragraph}>{"India’s reply had contributions from across the top order. Ira Jadhav scored 34, Shreya Chavan led the innings with 39, and Samaira Raghav stayed unbeaten on 22 to guide the team home. India reached 123/3 in 16.3 overs."}</p>
                  <h2 className={styles.heading2}>{"Why This Series Matters"}</h2>
                  <p className={styles.paragraph}>{"A 5–0 result is more than a clean scoreline. It shows the group can defend totals, take wickets at key moments and finish a chase under control. The series was part of India’s preparation for the ICC Under-19 Women’s T20 World Cup 2027, where the team will aim to build on its previous success."}</p>
                  <h2 className={styles.heading2}>{"The Takeaway"}</h2>
                  <p className={styles.paragraph}>{"The headline belongs to the whole team: five matches, five wins. Kashvi’s spell gave the final game its turning point, while Chavan and Jadhav helped make the chase steady. The next test is carrying this form into the tournament environment."}</p>
                  <h2 className={styles.heading2}>{"At A Glance"}</h2>
                  <p className={styles.paragraph}>{"Series result India won 5–0 Final match India won by 7 wickets Top Indian bowler Uma Kashvi — 3/9 Top Indian batter Shreya Chavan — 39 Venue Surat, India Match date 6 December 2026"}</p>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"BCCI official match centre — India U-19 Women vs England U-19 Women, 5th T20I:"}</span>{" "}
                      <a href="https://www.bcci.tv/matches/bad2014b-11c2-4402-996d-fa1d699e0987/india-under-19s-women-vs-england-under-19s-women/match-details" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://www.bcci.tv/matches/bad2014b-11c2-4402-996d-fa1d699e0987/india-under-19s-women-vs-england-under-19s-women/match-details"}
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"India Today — India U-19 women complete 5–0 T20I series sweep:"}</span>{" "}
                      <a href="https://www.indiatoday.in/sports/cricket/story/india-under-19-women-complete-5-0-t20i-series-sweep-against-england-3055345-2026-12-06" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://www.indiatoday.in/sports/cricket/story/india-under-19-women-complete-5-0-t20i-series-sweep-against-england-3055345-2026-12-06"}
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"ThePrint / PTI — Match report and score details:"}</span>{" "}
                      <a href="https://theprint.in/sport/india-u-19-women-sweep-england-5-0-with-seven-wicket-win-in-final-t20/3119165/?amp=" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://theprint.in/sport/india-u-19-women-sweep-england-5-0-with-seven-wicket-win-in-final-t20/3119165/?amp="}
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>{"Editorial note: Match figures are based on the official BCCI match centre and published match reports. The hero image is an AI-generated editorial illustration and should not be presented as an actual match photograph."}</em>
                    </p>
                    <p>
                      Published: <time dateTime="2026-12-07">7 December 2026</time> · Last updated: <time dateTime="2026-12-07">7 December 2026</time>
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
