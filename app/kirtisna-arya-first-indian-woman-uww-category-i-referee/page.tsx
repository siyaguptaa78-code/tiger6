import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/kirtisna-arya-first-indian-woman-uww-category-i-referee";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Kirtisna Arya Makes History as First Indian Woman to Clear United World Wrestling’s Category I Referee Exam";
const ARTICLE_SEO_TITLE = "Kirtisna Arya Becomes First Indian Woman to Clear UWW Category I Referee Exam";
const ARTICLE_DESCRIPTION = "Kirtisna Arya is the first Indian woman to clear United World Wrestling’s Category I referee exam, following her historic Asian Games officiating role.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-27-1.webp";
const ARTICLE_IMAGE_ALT = "Editorial illustration of a woman wrestling referee monitoring a match beside the mat";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Kirtisna Arya wrestling referee",
    "United World Wrestling Category I",
    "Indian women wrestling officials",
    "Asian Games referee",
    "Wrestling Federation of India",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-27T00:00:00.000Z", modifiedTime: "2026-12-27T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 882, height: 887, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function KirtisnaAryaFirstIndianWomanUwwCategoryIRefereeBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-27", dateModified: "2026-12-27",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-27">27 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of a woman wrestling official. It does not depict Kirtisna Arya or a real competition."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A milestone beyond the athletes’ spotlight"}</h2>
                  <p className={styles.paragraph}>{"Wrestling headlines usually focus on the people competing for medals. But every fair contest also depends on officials who understand the rules, make difficult calls and keep matches under control. Kirtisna Arya has now reached a major milestone in that less-visible side of the sport."}</p>
                  <p className={styles.paragraph}>{"Arya became the first Indian woman to clear United World Wrestling’s Category I examination, the top level of the international referee qualification pathway. The achievement was reported by The New Indian Express on December 25."}</p>
                  <h2 className={styles.heading2}>{"From the wrestling mat to the referee’s chair"}</h2>
                  <p className={styles.paragraph}>{"Arya’s journey began as a wrestler before she moved into officiating. She cleared Category III in 2022 and progressed to Category II a couple of years later. Her latest qualification marks another step up in a demanding international system."}</p>
                  <p className={styles.paragraph}>{"Earlier in 2026, she also became the first woman referee from India to officiate at the Asian Games in Aichi-Nagoya, Japan. That experience placed her on a major multi-sport stage before the Category I result was announced."}</p>
                  <h2 className={styles.heading2}>{"The exam tests more than rulebook knowledge"}</h2>
                  <p className={styles.paragraph}>{"According to Arya, the assessment includes a written component, video-based decisions and practical work on the mat. Candidates are shown short clips and must judge scoring situations, answer technical questions and demonstrate how they manage a live contest."}</p>
                  <p className={styles.paragraph}>{"That combination matters because wrestling officials must make quick decisions while understanding positioning, scoring, safety and match control. Knowing the rules on paper is only one part of being ready to apply them under pressure."}</p>
                  <h2 className={styles.heading2}>{"Persistence after an earlier setback"}</h2>
                  <p className={styles.paragraph}>{"Arya said she had attempted the examination previously but did not clear it. She returned to the process and succeeded this time, a reminder that high-level officiating requires the same resilience expected from athletes."}</p>
                  <p className={styles.paragraph}>{"She also credited the Wrestling Federation of India and the Sports Authority of India for providing competition opportunities, support and assistance that helped her prepare. Her story highlights how institutional backing can help officials progress, not only competitors."}</p>
                  <h2 className={styles.heading2}>{"Why the achievement can open doors"}</h2>
                  <p className={styles.paragraph}>{"A stronger pool of qualified women officials can make the sport more accessible and help build confidence among girls who want to remain involved in wrestling beyond their competitive careers."}</p>
                  <p className={styles.paragraph}>{"Arya’s next ambition is to gain more experience at national and international tournaments before aiming for the next qualification level. For now, she has already broken a barrier in Indian wrestling officiating — and created a visible example for the next generation."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Kirtisna Arya became the first Indian woman to clear United World Wrestling’s Category I examination."}</li>
                    <li>{"She had earlier become the first woman referee from India to officiate at the 2026 Asian Games in Aichi- Nagoya, Japan."}</li>
                    <li>{"She cleared Category III in 2022 before progressing to Category II and then Category I."}</li>
                    <li>{"The qualification includes written, video-based rules assessment and practical officiating tests."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The New Indian Express, 25 December 2026:"}</span>{" "}
                      <a href="https://www.newindianexpress.com/sport/sports-news/2026/Dec/25/wrestling-referee-kirtisna-first-indian-woman-to-clear-uwws-category-i-exam" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.newindianexpress.com/sport/sports-news/2026/Dec/25/wrestling-referee-kirtisna-first-indian-woman-to-clear-uwws-category-i-exam"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Wrestling Federation of India:"}</span>{" "}
                      <a href="https://wrestlingfederationofindia.org/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://wrestlingfederationofindia.org/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"United World Wrestling:"}</span>{" "}
                      <a href="https://uww.org/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://uww.org/"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-27">27 December 2026</time> · Last updated: <time dateTime="2026-12-27">27 December 2026</time></p>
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
