import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/sujeet-kalkal-fourth-national-wrestling-title";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Sujeet Kalkal Turns World Championship Heartbreak into a Fourth National Wrestling Title";
const ARTICLE_SEO_TITLE = "Sujeet Kalkal Wins Fourth National Wrestling Title After World Setback";
const ARTICLE_DESCRIPTION = "Sujeet Kalkal bounced back from a World Championships quarter-final loss to win his fourth national wrestling title in the 65kg freestyle category in Varanasi.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-23-2.webp";
const ARTICLE_IMAGE_ALT = "Editorial illustration of an Indian freestyle wrestler celebrating on an indoor wrestling mat";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Sujeet Kalkal",
    "Senior National Wrestling Championships",
    "65kg freestyle",
    "Indian wrestling",
    "Varanasi wrestling nationals",
    "Pro Wrestling League",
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

export default function SujeetKalkalFourthNationalWrestlingTitleBlogPage() {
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
                  <figcaption className={styles.imageCaption}>{"Editorial illustration of a wrestler celebrating after a competition. This is not a documentary photograph of Sujeet Kalkal."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A strong response on the mat"}</h2>
                  <p className={styles.paragraph}>{"Sujeet Kalkal finished the Senior National Wrestling Championships with another gold medal, winning the men’s 65kg freestyle title in Varanasi. The Haryana wrestler controlled the final against experienced opponent Vishal Kaliraman and secured an 8-0 victory."}</p>
                  <p className={styles.paragraph}>{"His route to the final was equally convincing. He opened with an 11-0 win over Niayas of Kerala, followed it with an 11-3 result against Sachin Bhati and then beat Nishit Jaiswal 10-0. The fourth national crown underlined his consistency on the domestic circuit."}</p>
                  <h2 className={styles.heading2}>{"Why this medal matters after a difficult setback"}</h2>
                  <p className={styles.paragraph}>{"The win carried extra meaning because it came after a painful quarter-final defeat at the World Championships."}</p>
                  <p className={styles.paragraph}>{"Kalkal had beaten the same opponent, Tajikistan’s Abdulmazhid Kudiev, in the Asian Games final, making the later loss especially difficult to accept."}</p>
                  <p className={styles.paragraph}>{"Kalkal also reflected on the demands of a packed competition calendar. He felt fatigue and a short preparation gap may have affected his world-level performance. Rather than making excuses, he said he wanted to learn, improve and plan his preparations better for the next season."}</p>
                  <h2 className={styles.heading2}>{"The next challenge is already approaching"}</h2>
                  <p className={styles.paragraph}>{"The national title offers a positive platform, but the bigger test is maintaining form while preparing for the Olympic qualification cycle. His coach has identified ground defence as an area to strengthen, while his standing defence is already considered a major strength."}</p>
                  <p className={styles.paragraph}>{"Kalkal is expected to compete in the Pro Wrestling League from January 4 before heading to the Zagreb Open ranking series. For young athletes watching his journey, the message is simple: one disappointing result does not erase years of work. The response after a setback can matter just as much as the medal itself."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Sujeet Kalkal won his fourth national title in the 65kg freestyle category at the Senior National Wrestling Championships in Varanasi."}</li>
                    <li>{"He defeated Vishal Kaliraman 8-0 in the final after a series of convincing wins."}</li>
                    <li>{"The victory followed a quarter-final exit at the World Championships, which he said taught him lessons about preparation and recovery."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Indian Express – Sujeet Kalkal bounces back with national gold:"}</span>{" "}
                      <a href="https://indianexpress.com/article/sports/sujeet-kalkal-wrestling-nationals-4th-title-come-back-class-11017151/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://indianexpress.com/article/sports/sujeet-kalkal-wrestling-nationals-4th-title-come-back-class-11017151/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"ThePrint / PTI – Sujeet discusses packed calendar and recovery:"}</span>{" "}
                      <a href="https://theprint.in/sport/sujeet-blames-packed-calendar-inadequate-recovery-for-worlds-setback/3134277/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://theprint.in/sport/sujeet-blames-packed-calendar-inadequate-recovery-for-worlds-setback/3134277/"}</a>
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
