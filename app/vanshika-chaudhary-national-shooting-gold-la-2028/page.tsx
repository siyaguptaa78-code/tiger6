import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/vanshika-chaudhary-national-shooting-gold-la-2028";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Vanshika Chaudhary’s National Shooting Gold Carries a Bigger Goal: Olympic Qualification";
const ARTICLE_SEO_TITLE = "Vanshika Chaudhary Wins National Shooting Gold, Targets LA 2028";
const ARTICLE_DESCRIPTION = "Vanshika Chaudhary and Himanshu won 10m air pistol mixed-team gold at the 69th National Shooting Championship as the 21-year-old targets the 2028 Olympics.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-23-1.webp";
const ARTICLE_IMAGE_ALT = "Editorial illustration of an Indian female pistol shooter aiming at targets in an indoor shooting range";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Vanshika Chaudhary",
    "69th National Shooting Championship",
    "10m air pistol mixed team",
    "Indian shooting",
    "LA 2028 Olympics",
    "Uttar Pradesh shooting",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-23T00:00:00.000Z", modifiedTime: "2026-12-23T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 900, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function VanshikaChaudharyNationalShootingGoldLa2028BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-23", dateModified: "2026-12-23",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-23">23 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Editorial illustration of a female pistol shooter at an indoor range. This is not a documentary photograph of Vanshika Chaudhary."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A close final, decided by composure"}</h2>
                  <p className={styles.paragraph}>{"Vanshika Chaudhary and Himanshu delivered a winning performance in the senior 10m air pistol mixed-team final at the 69th National Shooting Championship. Representing Uttar Pradesh, they combined for 478.1 points to take gold by a margin of 1.4 points."}</p>
                  <p className={styles.paragraph}>{"The pair had qualified second with a combined score of 579. The narrow final margin shows how small details and emotional control can shape a shooting contest, where a single difficult shot can quickly change the pressure."}</p>
                  <h2 className={styles.heading2}>{"A family’s support behind the result"}</h2>
                  <p className={styles.paragraph}>{"For Vanshika, the medal means more than another entry in her results record. The 21-year-old has spoken about the sacrifices made by her family, including her farmer father taking a loan to support her shooting ambitions."}</p>
                  <p className={styles.paragraph}>{"She has said she now wants to become self-reliant and avoid placing further financial pressure on her family."}</p>
                  <p className={styles.paragraph}>{"Her words offer a reminder that an athlete’s journey often involves more than training sessions and competition days. Travel, equipment, coaching and time all require support behind the scenes."}</p>
                  <h2 className={styles.heading2}>{"From a national medal to the Olympic dream"}</h2>
                  <p className={styles.paragraph}>{"Vanshika began shooting in 2023 and has already built an encouraging record in international junior competition. In 2026, she won two gold medals at the ISSF Junior World Cup in Cairo and a mixed-team silver at the Junior World Championship in Suhl."}</p>
                  <p className={styles.paragraph}>{"Her immediate focus is the upcoming national trials, while the longer-term ambition is to qualify for the 2028 Los Angeles Olympics. She has also described how a coach’s advice helped her recover mentally after a 7.7 shot during the national final. That ability to reset, trust the process and focus on the next attempt may prove just as important as technical skill."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Vanshika Chaudhary and Himanshu won the senior 10m air pistol mixed-team gold for Uttar Pradesh at the 69th National Shooting Championship."}</li>
                    <li>{"The pair scored 478.1 in the final and won by 1.4 points."}</li>
                    <li>{"Vanshika has set her sights on the 2028 Los Angeles Olympics and says becoming financially self-reliant is important to her."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"IANS – Vanshika eyes LA Olympics after national shooting gold:"}</span>{" "}
                      <a href="https://ianslive.in/i-want-to-be-self-reliant-vanshika-eyes-la-olympics-after-national-shooting-gold--20261223134728" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://ianslive.in/i-want-to-be-self-reliant-vanshika-eyes-la-olympics-after-national-shooting-gold--20261223134728"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The Tribune – Vanshika’s national championship milestone:"}</span>{" "}
                      <a href="https://www.tribuneindia.com/news/sports/farmer-fathers-loan-fuels-shooting-dreams-vanshika-chaudhary-eyes-2028-los-angeles-olympics/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.tribuneindia.com/news/sports/farmer-fathers-loan-fuels-shooting-dreams-vanshika-chaudhary-eyes-2028-los-angeles-olympics/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"ThePrint / PTI – Senior 10m air pistol mixed-team result:"}</span>{" "}
                      <a href="https://theprint.in/sport/shooting-nationals-vanshika-himanshu-win-senior-10m-air-pistol-mixed-team-gold/3133966/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://theprint.in/sport/shooting-nationals-vanshika-himanshu-win-senior-10m-air-pistol-mixed-team-gold/3133966/"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-23">23 December 2026</time> · Last updated: <time dateTime="2026-12-23">23 December 2026</time></p>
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
