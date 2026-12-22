import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/nikhat-zareen-54kg-national-boxing-gold";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Nikhat Zareen’s 54kg Gold Marks a Powerful Return to India’s Boxing Team";
const ARTICLE_SEO_TITLE = "Nikhat Zareen Wins 54kg Gold, Qualifies for World Championships";
const ARTICLE_DESCRIPTION = "Nikhat Zareen beats Preeti Pawar 3-2 in the national final after moving up to 54kg, earning a World Championships place and restarting her campaign in a new weight class.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-21-1.webp";
const ARTICLE_IMAGE_ALT = "Nikhat Zareen’s 54kg Gold Marks a Powerful Return to India’s Boxing Team";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Nikhat Zareen",
    "54kg boxing",
    "Women's National Boxing Championship 2026",
    "Preeti Pawar",
    "World Boxing Championships",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-21T00:00:00.000Z", modifiedTime: "2026-12-21T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 396, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function NikhatZareen54kgNationalBoxingGoldBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-21", dateModified: "2026-12-21",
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
                  <span className={styles.categoryTag}>{"Sports News Feature"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-21">21 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative image of a women's boxing bout. It is not a photograph of Nikhat Zareen or the national championship final."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A close final, and an important win"}</h2>
                  <p className={styles.paragraph}>{"Nikhat Zareen has given her boxing campaign a fresh lift by winning the 54kg title at the 10th Elite Women’s National Boxing Championships. The two-time world champion defeated reigning Asian champion Preeti Pawar by a 3-2 split decision in a closely fought final on December 20."}</p>
                  <p className={styles.paragraph}>{"The victory also secured Nikhat a place at the World Championships scheduled for April. It was an important result after she moved up from the 51kg category."}</p>
                  <h2 className={styles.heading2}>{"A change in weight, a new challenge"}</h2>
                  <p className={styles.paragraph}>{"Moving to a different weight division is not simply a matter of stepping on the scale. Boxers must adapt to opponents with different physical attributes, reach, speed and strength. The 54kg final tested Nikhat against a high-quality rival who has already achieved success at major events."}</p>
                  <p className={styles.paragraph}>{"Winning by a split decision shows how tight the contest was. It was not an easy route to gold, and that makes the result especially valuable as she settles into the new category."}</p>
                  <h2 className={styles.heading2}>{"Other national champions also make their mark"}</h2>
                  <p className={styles.paragraph}>{"The championship produced several notable performances. Minakshi Hooda won the 51kg title, Jaismine Lamboria claimed gold at 57kg, and Arundhati Choudhary retained her 70kg crown."}</p>
                  <p className={styles.paragraph}>{"The results across the weight categories matter because the national championships are a key route towards international selection. A strong domestic performance can open the door to bigger tests on the world stage."}</p>
                  <h2 className={styles.heading2}>{"Why the World Championships berth matters"}</h2>
                  <p className={styles.paragraph}>{"The April World Championships will offer a major opportunity for the selected boxers to measure themselves against international competition. For Nikhat, the immediate task will be to carry the confidence from this final into preparation and make the adjustments required at 54kg."}</p>
                  <p className={styles.paragraph}>{"One national title does not guarantee an easy international campaign. The level rises quickly, and every opponent brings a different style. But this win gives her a clear starting point."}</p>
                  <h2 className={styles.heading2}>{"A comeback built on adaptation"}</h2>
                  <p className={styles.paragraph}>{"Sport often rewards athletes who are willing to adjust rather than remain comfortable. Nikhat’s move to 54kg and her narrow victory over Preeti Pawar make this result more than another medal."}</p>
                  <p className={styles.paragraph}>{"Her next chapter will be judged by how effectively she builds on this performance at international level. For now, the national gold and World Championships qualification are meaningful steps in the right direction."}</p>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"India Today:"}</span>{" "}
                      <a href="https://www.indiatoday.in/sports/other-sports/story/nikhat-zareen-54kg-gold-national-boxing-championships-world-championships-qualification-3065391-2026-12-20" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.indiatoday.in/sports/other-sports/story/nikhat-zareen-54kg-gold-national-boxing-championships-world-championships-qualification-3065391-2026-12-20"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The New Indian Express:"}</span>{" "}
                      <a href="https://www.newindianexpress.com/sport/sports-news/2026/Dec/20/nikhat-minakshi-jaismine-claim-gold-in-womens-national-boxing-meet" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.newindianexpress.com/sport/sports-news/2026/Dec/20/nikhat-minakshi-jaismine-claim-gold-in-womens-national-boxing-meet"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-21">21 December 2026</time> · Last updated: <time dateTime="2026-12-21">21 December 2026</time></p>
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
