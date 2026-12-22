import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-junior-pickleball-nationals-ahmedabad-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Pickleball Is Finding Its Next Generation in India — 556 Entries Tell the Story";
const ARTICLE_SEO_TITLE = "India’s Pickleball Boom: 556 Entries at 2026 Junior Nationals";
const ARTICLE_DESCRIPTION = "Ahmedabad’s IPA Junior Nationals drew 556 entries across U-12 to U-18 categories, highlighting the growing reach of competitive pickleball in India.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-18-5.webp";
const ARTICLE_IMAGE_ALT = "Representatives at the Indian Pickleball Association Junior Nationals event in Ahmedabad.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India Junior Pickleball Nationals 2026",
    "IPA Junior Nationals Ahmedabad",
    "pickleball in India",
    "junior pickleball",
    "556 entries",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-18T00:00:00.000Z", modifiedTime: "2026-12-18T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 675, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function IndiaJuniorPickleballNationalsAhmedabad2026BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-18", dateModified: "2026-12-18",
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
                  <span className={styles.categoryTag}>{"New-Generation Sport"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-18">18 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative editorial sports visual created for this article."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"Overview"}</h2>
                  <p className={styles.paragraph}>{"A sport that can look easy to pick up is becoming a serious competitive pathway for young Indians."}</p>
                  <p className={styles.paragraph}>{"Ahmedabad’s latest junior event shows just how quickly interest is growing."}</p>
                  <p className={styles.paragraph}>{"Pickleball is moving beyond the ‘try it with friends’ stage in India. The Indian Pickleball Association’s Junior Nationals 2026, being held from December 18 to 20 at Dinkers Pickleball Academy in Ahmedabad, has attracted 556 entries across boys’ and girls’ Under-12, Under-14, Under-16 and Under-18 categories."}</p>
                  <p className={styles.paragraph}>{"The scale is the headline, but the age groups are just as important. The tournament gives children and teenagers a structured competition environment, rather than limiting the sport to casual weekend games."}</p>
                  <p className={styles.paragraph}>{"The event also carries a junior prize purse of ₹5 lakh. More importantly for developing players, it has official Asian Pickleball Association continental ranking status alongside PWR 2000 ranking points, giving performances a pathway beyond a single domestic event."}</p>
                  <h2 className={styles.heading2}>{"What makes pickleball approachable?"}</h2>
                  <p className={styles.paragraph}>{"The game combines elements familiar to people who have watched tennis, badminton and table tennis. It is played on a smaller court than tennis, with a paddle and a perforated plastic ball. That makes it easier for many beginners to understand the basics, while competitive play still demands quick reactions, control and smart positioning."}</p>
                  <h2 className={styles.heading2}>{"Why the junior numbers matter"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"556 entries point to growing interest among young players and families."}</li>
                    <li>{"Four age brackets create a clearer progression from beginner years to teenage competition."}</li>
                    <li>{"Continental ranking recognition gives the event a wider competitive context. The bigger takeaway is not that pickleball will replace established sports. It is that Indian youngsters are getting another way to compete, stay active and discover a sport they may not have considered a few years ago."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Tribune / ANI — 18 December report:"}</span>{" "}
                      <a href="https://www.tribuneindia.com/news/sports/indian-pickleball-association-draws-record-556-entries-at-ipa-junior-nationals/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.tribuneindia.com/news/sports/indian-pickleball-association-draws-record-556-entries-at-ipa-junior-nationals/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The News Mill — event report and photograph:"}</span>{" "}
                      <a href="https://thenewsmill.com/2026/12/ipa-junior-nationals-attract-record-556-entries-across-age-groups/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://thenewsmill.com/2026/12/ipa-junior-nationals-attract-record-556-entries-across-age-groups/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Gujarat Samachar — tournament details:"}</span>{" "}
                      <a href="https://english.gujaratsamachar.com/news/ahmedabad/ahmedabad-to-host-asias-largest-junior-pickleball-tournament-as-556-players-enter-ipa-nationals-59638789544" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://english.gujaratsamachar.com/news/ahmedabad/ahmedabad-to-host-asias-largest-junior-pickleball-tournament-as-556-players-enter-ipa-nationals-59638789544"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-18">18 December 2026</time> · Last updated: <time dateTime="2026-12-18">18 December 2026</time></p>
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
