import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/lodenga-ramu-two-gold-medals-khelo-india-youth-games-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Lodenga Ramu: From a One-Room Home to Two Gold Medals at Khelo India";
const ARTICLE_SEO_TITLE = "Lodenga Ramu Wins Two Golds at Khelo India Youth Games 2026";
const ARTICLE_DESCRIPTION = "Telangana sprinter Lodenga Ramu won two gold medals and a relay silver at Khelo India Youth Games 2026, setting meet records in the 200m and 400m.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-26-2.webp";
const ARTICLE_IMAGE_ALT = "Lodenga Ramu competing in an athletics sprint race at a track meet";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Lodenga Ramu",
    "Khelo India Youth Games 2026",
    "Telangana athletics",
    "Indian sprinting",
    "200m",
    "400m",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-26T00:00:00.000Z", modifiedTime: "2026-12-26T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 675, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function LodengaRamuTwoGoldMedalsKheloIndiaYouthGames2026BlogPage() {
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
                  <figcaption className={styles.imageCaption}>{"/ visual note Use an authentic competition photograph of Lodenga Ramu from the Khelo India Youth Games or an official athletics source. Image guidance Use a genuine, licensed or officially supplied photograph of the named athlete. Do not use an AI-generated image as documentary evidence or present a generic sports image as the athlete. Confirm image-use permission and credit requirements before publishing. Sources for fact-checking • Telangana Today – Lodenga Ramu wins two gold medals at Khelo India Youth Games • Times of India – Ramu’s family background and three-medal campaign • Khelo India – Official meet records Publishing note This is a standalone, site-neutral article. Add the publisher’s own relevant internal links only after choosing where it will appear. Keep the article exclusive to one publication at a time; do not publish duplicate copies across multiple sites."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A breakthrough built on more than speed"}</h2>
                  <p className={styles.paragraph}>{"At the 2026 Khelo India Youth Games, Telangana sprinter Lodenga Ramu gave the home crowd plenty to celebrate. The 18-year-old from Jangaon won gold in both the 400 metres and 200 metres, then added a silver medal as part of Telangana’s men’s 4x400m relay team."}</p>
                  <p className={styles.paragraph}>{"His 400m victory came in 47.22 seconds, a new meet record. Two days later, he produced another record-breaking run in the 200m, clocking 21.24 seconds. The result completed a three-medal campaign that made him one of the standout athletes of the Games."}</p>
                  <h2 className={styles.heading2}>{"A family that kept the dream alive"}</h2>
                  <p className={styles.paragraph}>{"Ramu’s progress has come against difficult circumstances. His father died when he was very young, and his mother has worked as a daily-wage labourer to support the family. Reports say the family has lived in a single room, with his mother earning around ₹300–400 on a good working day."}</p>
                  <p className={styles.paragraph}>{"Sport has become a shared pursuit at home. Ramu’s elder brother is involved in long-distance running, while his other brother participates in judo. Their encouragement, along with the support of his mother, has helped him keep moving towards bigger goals."}</p>
                  <h2 className={styles.heading2}>{"Five years of guidance, one step at a time"}</h2>
                  <p className={styles.paragraph}>{"Coach G. Rajesh has worked with Ramu for around five years, helping him develop through the junior ranks. That consistency matters in sprinting, where progress is built through repeated training, technical improvement and the ability to perform under pressure."}</p>
                  <p className={styles.paragraph}>{"The Khelo India event also had a special setting for Ramu. He had trained at the Jawaharlal Nehru Stadium in the region for several years, making the competition feel close to home."}</p>
                  <h2 className={styles.heading2}>{"The next target is the senior level"}</h2>
                  <p className={styles.paragraph}>{"Ramu has already represented India at the 2025 Asian Youth Games in Bahrain and competed at the 2026 BIMSTEC meet. His immediate ambition is to earn a place in the senior Indian team for the Asian Athletics Championships."}</p>
                  <p className={styles.paragraph}>{"His Khelo India medals are an important milestone, but they are not the finish line. The next challenge will be to improve his personal bests, adapt to senior-level competition and continue delivering when the pressure rises."}</p>
                  <h2 className={styles.heading2}>{"Why his story matters"}</h2>
                  <p className={styles.paragraph}>{"Ramu’s journey is a reminder that talent can emerge from places far beyond the usual sporting spotlight. Family encouragement, committed coaching and access to competition can help young athletes turn potential into performance."}</p>
                  <p className={styles.paragraph}>{"For young players watching from small towns, his message is simple: a difficult start does not have to decide how far you can go. The work still has to be done, one training session and one race at a time."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Two individual gold medals at the 2026 Khelo India Youth Games."}</li>
                    <li>{"Meet-record performances: 47.22 seconds in the 400m and 21.24 seconds in the 200m."}</li>
                    <li>{"Added silver in the men’s 4x400m relay for Telangana."}</li>
                    <li>{"Trained under coach G. Rajesh for around five years."}</li>
                    <li>{"Now targeting a place in India’s senior team for the Asian Athletics Championships."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"telanganatoday.com:"}</span>{" "}
                      <a href="https://telanganatoday.com/telangana-sprinter-lodenga-ramu-wins-two-gold-medals-at-khelo-india-youth-games" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://telanganatoday.com/telangana-sprinter-lodenga-ramu-wins-two-gold-medals-at-khelo-india-youth-games"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"timesofindia.indiatimes.com:"}</span>{" "}
                      <a href="https://timesofindia.indiatimes.com/life-style/people/a-telangana-boy-lost-his-father-young-and-shared-one-room-with-his-mother-and-two-brothers-as-she-earned-rs-300-400-a-day-he-has-now-broken-two-meet-records-and-won-three-medals-at-khelo-india-youth-games/articleshow/137007733.cms" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://timesofindia.indiatimes.com/life-style/people/a-telangana-boy-lost-his-father-young-and-shared-one-room-with-his-mother-and-two-brothers-as-she-earned-rs-300-400-a-day-he-has-now-broken-two-meet-records-and-won-three-medals-at-khelo-india-youth-games/articleshow/137007733.cms"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"youth.kheloindia.gov.in:"}</span>{" "}
                      <a href="https://youth.kheloindia.gov.in/records" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://youth.kheloindia.gov.in/records"}</a>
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
