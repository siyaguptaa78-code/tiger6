import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/sourav-kothari-asian-billiards-title-grand-slam-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Sourav Kothari Completes a Rare Billiards Grand Slam: National, Asian and World Titles in One Year";
const ARTICLE_SEO_TITLE = "Sourav Kothari Wins Asian Billiards Title to Complete Grand Slam";
const ARTICLE_DESCRIPTION = "Sourav Kothari beat Min Sithu Tun 4–2 in Bangkok to win the Asian billiards title and complete the National, Asian and World treble in 2026.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-27-2.webp";
const ARTICLE_IMAGE_ALT = "Editorial illustration of a cue-sport player lining up a shot on a green billiards table";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Sourav Kothari Asian billiards title",
    "Indian billiards",
    "Asian billiards championship 2026",
    "National Asian World treble",
    "Pankaj Advani",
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

export default function SouravKothariAsianBilliardsTitleGrandSlam2026BlogPage() {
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
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of a billiards player at the table. This is not a photograph of Sourav Kothari or the Bangkok final."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A title won through patience and nerve"}</h2>
                  <p className={styles.paragraph}>{"Some sporting victories are built on explosive moments. Others are earned through long stretches of concentration, small adjustments and the ability to stay calm when the pressure rises. Sourav Kothari’s Asian billiards triumph in Bangkok had all of those ingredients."}</p>
                  <p className={styles.paragraph}>{"The Indian defeated Myanmar’s Min Sithu Tun 4–2 in the final on December 26. The best-of-seven contest was closely fought, with both players trading frames before Kothari found the decisive edge."}</p>
                  <h2 className={styles.heading2}>{"A rare treble in Indian billiards"}</h2>
                  <p className={styles.paragraph}>{"The victory completed a remarkable calendar year for the 42-year-old from Kolkata. He had won the National title in January and retained the IBSF World billiards crown in April. The Asian championship completed the set."}</p>
                  <p className={styles.paragraph}>{"Kothari became only the second Indian, after Pankaj Advani, to hold all three titles in the same year. Advani has achieved the feat four times, which gives a sense of how difficult this combination is to complete."}</p>
                  <h2 className={styles.heading2}>{"The deciding frame told the story"}</h2>
                  <p className={styles.paragraph}>{"Kothari took the opening frame, but Sithu Tun repeatedly fought back. The Indian then won three consecutive frames, compiling breaks of 79 and 76, before his opponent claimed the fifth to force a decider."}</p>
                  <p className={styles.paragraph}>{"With the title hanging in the balance, Kothari produced an 86 break in the final frame to close out the match. The result came after around four and a half hours at the table — a test not only of skill but also of stamina and focus."}</p>
                  <h2 className={styles.heading2}>{"A personal milestone behind the sporting achievement"}</h2>
                  <p className={styles.paragraph}>{"Kothari’s season carried an emotional layer. He had won the National title just days after the death of his father, and after the Asian final he spoke about wishing his father could have been there to see the achievement."}</p>
                  <p className={styles.paragraph}>{"That context does not change the technical demands of the sport, but it helps explain why the title meant so much to him. The year ends with a rare sporting treble and a moment that will stand out in Indian cue-sports history."}</p>
                  <h2 className={styles.heading2}>{"Why this matters for cue sports in India"}</h2>
                  <p className={styles.paragraph}>{"Billiards and snooker do not receive the same everyday attention as cricket, but Indian players have built a strong record on the international circuit. Kothari’s achievement is another reminder that the country’s sporting success comes from disciplines well beyond the biggest television audiences."}</p>
                  <p className={styles.paragraph}>{"For younger players, the lesson is clear: consistency across a full season matters. Winning one major event is difficult; sustaining form across national, continental and world championships is a different level of challenge."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Sourav Kothari defeated Myanmar’s Min Sithu Tun 4–2 in the Asian billiards final in Bangkok on December 26."}</li>
                    <li>{"The 42-year-old became only the second Indian, after Pankaj Advani, to win National, Asian and World titles in the same calendar year."}</li>
                    <li>{"He won the National title in January and retained the IBSF World billiards crown in April."}</li>
                    <li>{"An 86-point break in the deciding frame sealed the Asian title after a contest lasting around four and a half hours."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"PTI report via The Week:"}</span>{" "}
                      <a href="https://www.theweek.in/wire-updates/sports/2026/12/26/kothari-completes-billiards-grand-slam-adds-asian-crown-to-world-and-national-titles.amp.html" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.theweek.in/wire-updates/sports/2026/12/26/kothari-completes-billiards-grand-slam-adds-asian-crown-to-world-and-national-titles.amp.html"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Sports Minister congratulates Kothari – Akashvani:"}</span>{" "}
                      <a href="https://newsonair.gov.in/sports-minister-dr-mansukh-mandaviya-congratulates-sourav-kothari-on-winning-2026-asian-billiards-title/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://newsonair.gov.in/sports-minister-dr-mansukh-mandaviya-congratulates-sourav-kothari-on-winning-2026-asian-billiards-title/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The Hindu sports roundup, 27 December 2026:"}</span>{" "}
                      <a href="https://preppyq.in/wp-content/uploads/2026/12/th.th_international.27_12_2026.pdf#page=14" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://preppyq.in/wp-content/uploads/2026/12/th.th_international.27_12_2026.pdf#page=14"}</a>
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
