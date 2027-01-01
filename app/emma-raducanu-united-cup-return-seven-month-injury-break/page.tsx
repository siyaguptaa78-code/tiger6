import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/emma-raducanu-united-cup-return-seven-month-injury-break";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Emma Raducanu Returns at United Cup After Seven-Month Injury Layoff";
const ARTICLE_SEO_TITLE = "Emma Raducanu Returns to Tennis at United Cup After Seven Months";
const ARTICLE_DESCRIPTION = "Emma Raducanu returns for Great Britain at the United Cup after a seven-month injury break caused by a stress fracture in her lower right leg.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2027-01-01-1.webp";
const ARTICLE_IMAGE_ALT = "Female tennis player in a ready position on a blue hard court during a professional tournament";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Emma Raducanu United Cup return",
    "Emma Raducanu injury comeback",
    "United Cup 2027",
    "Great Britain tennis",
    "Diane Parry",
    "Australian tennis season",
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

export default function EmmaRaducanuUnitedCupReturnSevenMonthInjuryBreakBlogPage() {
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
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of a tennis player. It is not Emma Raducanu or an actual United Cup match photograph."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A long-awaited return to the tour"}</h2>
                  <p className={styles.paragraph}>{"Emma Raducanu is set to return to competitive tennis at the United Cup in Sydney, representing Great Britain in the mixed-team event. It is her first WTA Tour appearance in more than 200 days, following an extended recovery from a stress fracture in her lower right leg."}</p>
                  <h2 className={styles.heading2}>{"The injury that changed her season"}</h2>
                  <p className={styles.paragraph}>{"Raducanu’s 2026 campaign ended after the HSBC Championships at Queen’s Club in June. The injury also forced her to withdraw from Wimbledon, a tournament she had hoped to play. She later said she was grateful that people around her stopped her from risking further damage."}</p>
                  <h2 className={styles.heading2}>{"Patience through rehabilitation"}</h2>
                  <p className={styles.paragraph}>{"The Brit described a lengthy recovery period that included working on upper-body fitness and swimming while she could not move freely on court. She said she now feels healthy, happy and excited to compete again, while acknowledging that returning to match rhythm takes time."}</p>
                  <h2 className={styles.heading2}>{"A tough first test"}</h2>
                  <p className={styles.paragraph}>{"Raducanu is scheduled to open her United Cup campaign against France’s Diane Parry. Parry has recognised Raducanu’s ability and experience, despite the long break. The result will matter, but the bigger story is whether Raducanu can complete the return without a setback."}</p>
                  <h2 className={styles.heading2}>{"What comes next"}</h2>
                  <p className={styles.paragraph}>{"The United Cup provides an early test before the Australian summer continues. Raducanu is using her protected ranking for the 2027 Australian swing, and the priority will be building consistency and confidence rather than rushing expectations."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Raducanu is returning to WTA Tour competition for the first time in more than 200 days."}</li>
                    <li>{"She is representing Great Britain at the United Cup in Sydney and is scheduled to face France’s Diane Parry."}</li>
                    <li>{"A stress fracture in her lower right leg ended her 2026 season after the Queen’s Club Championships."}</li>
                    <li>{"She says she feels healthy and happy, but is realistic that match sharpness will take time."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"WTA – Raducanu poised for return after seven-month hiatus:"}</span>{" "}
                      <a href="https://www.wtatennis.com/news/4629892/emma-raducanu-poised-for-strong-return-at-united-cup-after-seven-month-hiatus" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.wtatennis.com/news/4629892/emma-raducanu-poised-for-strong-return-at-united-cup-after-seven-month-hiatus"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"IANS – Raducanu returns at United Cup:"}</span>{" "}
                      <a href="https://www.thehawk.in/news/sports/tennis/im-excited-to-start-raducanu-on-return-to-united-cup-after-seven-month-injury-hiatus" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.thehawk.in/news/sports/tennis/im-excited-to-start-raducanu-on-return-to-united-cup-after-seven-month-injury-hiatus"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The Tribune – United Cup comeback report:"}</span>{" "}
                      <a href="https://www.tribuneindia.com/news/sports/excited-to-start-emma-raducanu-returns-to-competitive-tennis-after-seven-month-injury-hiatus/amp" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.tribuneindia.com/news/sports/excited-to-start-emma-raducanu-returns-to-competitive-tennis-after-seven-month-injury-hiatus/amp"}</a>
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
