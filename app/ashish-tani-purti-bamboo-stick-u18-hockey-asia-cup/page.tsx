import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/ashish-tani-purti-bamboo-stick-u18-hockey-asia-cup";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Ashish Tani Purti: From a Bamboo Stick to India’s U-18 Hockey Top Scorer";
const ARTICLE_SEO_TITLE = "Ashish Tani Purti: From Bamboo Stick to U- 18 Hockey Star";
const ARTICLE_DESCRIPTION = "Meet Ashish Tani Purti, the 16-year-old from Jharkhand who scored 13 goals at the 2026 U-18 Asia Cup after beginning his hockey journey with a bamboo stick.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-26-1.webp";
const ARTICLE_IMAGE_ALT = "Ashish Tani Purti playing hockey for India in an under-18 international match";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Ashish Tani Purti",
    "Indian hockey",
    "U-18 Asia Cup 2026",
    "Hockey India League",
    "Jharkhand hockey",
    "JSW Soorma",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-26T00:00:00.000Z", modifiedTime: "2026-12-26T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 799, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function AshishTaniPurtiBambooStickU18HockeyAsiaCupBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-26", dateModified: "2026-12-26",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-26">26 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"/ visual note Use an authentic photograph of Ashish Tani Purti from the U-18 Asia Cup or Hockey India League, subject to image-use permission. Image guidance Use a genuine, licensed or officially supplied photograph of the named athlete. Do not use an AI-generated image as documentary evidence or present a generic sports image as the athlete. Confirm image-use permission and credit requirements before publishing. Sources for fact-checking • PTI News – From a ₹500 stick to U-18 Asia Cup top scorer • Rediff Sports – Ashish Tani Purti’s journey • Times of India – How a ₹500 hockey stick changed his life Publishing note This is a standalone, site-neutral article. Add the publisher’s own relevant internal links only after choosing where it will appear. Keep the article exclusive to one publication at a time; do not publish duplicate copies across multiple sites."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A small beginning, a big ambition"}</h2>
                  <p className={styles.paragraph}>{"Before he became one of India’s most talked-about young hockey forwards, Ashish Tani Purti from Khunti in Jharkhand played with a bamboo stick. He watched older boys play and tried to copy them, learning the game with whatever was available."}</p>
                  <p className={styles.paragraph}>{"His first proper hockey stick came through a family effort. Around seven years ago, his father and maternal uncle pooled money to buy him a stick worth about ₹500. For a household that earns a living by sharpening agricultural tools, it was a meaningful investment in a young boy’s dream."}</p>
                  <h2 className={styles.heading2}>{"The breakthrough in Japan"}</h2>
                  <p className={styles.paragraph}>{"Purti’s hard work came into focus at the 2026 U-18 Asia Cup in Japan. He scored 13 goals in six matches to finish as the tournament’s leading scorer and played a major role in India’s title-winning campaign."}</p>
                  <p className={styles.paragraph}>{"One of the defining moments came in the final against hosts Japan, where he scored a hat-trick."}</p>
                  <p className={styles.paragraph}>{"It was a performance that showed not only his finishing ability but also his confidence on a major international stage."}</p>
                  <h2 className={styles.heading2}>{"The first in his family to wear India colours"}</h2>
                  <p className={styles.paragraph}>{"Hockey is part of the wider Purti family: several relatives, including his aunts, uncles and younger sister, are connected with the sport. But Ashish is the first member of the family to represent India."}</p>
                  <p className={styles.paragraph}>{"That makes his progress about more than individual recognition. He has become a source of pride for relatives who supported his ambition from the beginning, when the equipment was basic and the dream was still taking shape."}</p>
                  <h2 className={styles.heading2}>{"From junior success to the Hockey India League"}</h2>
                  <p className={styles.paragraph}>{"Purti has already experienced senior professional surroundings. He made his Hockey India League debut with Ranchi Royals in the 2025–26 season and is preparing for another campaign, this time with JSW Soorma Hockey Club."}</p>
                  <p className={styles.paragraph}>{"Playing alongside experienced Indian and overseas players offers a different kind of learning."}</p>
                  <p className={styles.paragraph}>{"The pace, physical demands and tactical detail of league hockey can help a young forward understand what is needed to progress beyond age-group competition."}</p>
                  <h2 className={styles.heading2}>{"The next challenge is consistency"}</h2>
                  <p className={styles.paragraph}>{"Being the top scorer at a youth tournament is a major achievement, but the next stage is about repeating strong performances. Purti’s stated focus is to learn from senior teammates, improve his game and make the most of every opportunity in the league."}</p>
                  <p className={styles.paragraph}>{"His journey—from a bamboo stick in Khunti to 13 goals at an Asian championship—shows how a family’s early support can become the starting point for something much bigger. The next chapter will be shaped by how he develops from a promising junior into a consistent senior player."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"16-year-old forward from Khunti, Jharkhand."}</li>
                    <li>{"Started playing with a bamboo stick before his family bought him a ₹500 hockey stick."}</li>
                    <li>{"Scored 13 goals in six matches at the 2026 U-18 Asia Cup in Japan."}</li>
                    <li>{"Finished as the tournament’s leading scorer and scored a hat-trick in the final against Japan."}</li>
                    <li>{"Made his Hockey India League debut with Ranchi Royals and is preparing for a second season with JSW Soorma."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"www.ptinews.com:"}</span>{" "}
                      <a href="https://www.ptinews.com/story/sports/from-a-rs-500-stick-to-u18-asia-cup-top-scorer-khunti-teen-ashish-tani-purti-eyes-hil-impact/4392190" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.ptinews.com/story/sports/from-a-rs-500-stick-to-u18-asia-cup-top-scorer-khunti-teen-ashish-tani-purti-eyes-hil-impact/4392190"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"www.rediff.com:"}</span>{" "}
                      <a href="https://www.rediff.com/sports/report/ashish-tani-purti-u-18-asia-cup-top-scorer-eyes-hil-impact/20261224.htm" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.rediff.com/sports/report/ashish-tani-purti-u-18-asia-cup-top-scorer-eyes-hil-impact/20261224.htm"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"timesofindia.indiatimes.com:"}</span>{" "}
                      <a href="https://timesofindia.indiatimes.com/sports/hockey/top-stories/hil-how-a-rs-500-hockey-stick-changed-the-life-of-u-18-asia-cup-star-ashish-tani-purti/articleshow/137034291.cms" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://timesofindia.indiatimes.com/sports/hockey/top-stories/hil-how-a-rs-500-hockey-stick-changed-the-life-of-u-18-asia-cup-star-ashish-tani-purti/articleshow/137034291.cms"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-26">26 December 2026</time> · Last updated: <time dateTime="2026-12-26">26 December 2026</time></p>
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
