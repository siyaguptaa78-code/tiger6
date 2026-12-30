import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/india-basketball-league-ibl-3x3-captains-2027";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "India Basketball League Names 12 Captains for New 3x3 Tournament Across Six Cities";
const ARTICLE_SEO_TITLE = "India Basketball League Announces 12 Captains for IBL 3x3 2027";
const ARTICLE_DESCRIPTION = "The India Basketball League has named 12 captains for its new IBL 3x3 tournament, set to visit six Indian cities from January 2027.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-29-1.webp";
const ARTICLE_IMAGE_ALT = "Players competing in a fast-paced outdoor three-on- three basketball game on a half court";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India Basketball League 3x3",
    "IBL 3x3 2027",
    "Indian basketball",
    "FIBA 3x3 Challenger",
    "basketball captains",
    "three-on-three basketball",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-29T00:00:00.000Z", modifiedTime: "2026-12-29T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 882, height: 887, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function IndiaBasketballLeagueIbl3x3Captains2027BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-29", dateModified: "2026-12-29",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-29">29 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"AI-generated editorial illustration of a 3x3 basketball game. It does not depict the announced IBL captains or an official tournament match."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A new format gets ready to tip off"}</h2>
                  <p className={styles.paragraph}>{"The India Basketball League has announced 12 captains for its inaugural professional IBL 3x3 competition, which is scheduled to begin in January 2027. The tournament will move across six Indian cities before a grand finale, bringing the fast-paced half-court format to a wider audience."}</p>
                  <h2 className={styles.heading2}>{"Six cities, twelve leaders"}</h2>
                  <p className={styles.paragraph}>{"The city pairings include Pranav Prince and T. Dharshini for Chennai, Aaron Monteiro and Siya Deodhar for Mumbai, and Prince Tyagi and Netra Rawat for Delhi. Kolkata will be led by Amarendra Nayak and Susan Florentina, Chandigarh by Sahaij Pratap Singh Sekhon and Anmolpreet Kaur, and Bengaluru by Pratyanshu Tomar and Harshitha KB."}</p>
                  <h2 className={styles.heading2}>{"A route beyond domestic competition"}</h2>
                  <p className={styles.paragraph}>{"The tournament is designed to offer more than a local title. Two men’s teams will have opportunities to compete in FIBA 3x3 Challenger events, while the women’s champions will qualify for an Asia-based Women’s Series Qualifier, which can open a route towards the FIBA 3x3 Women’s Series."}</p>
                  <h2 className={styles.heading2}>{"How 3x3 basketball works"}</h2>
                  <p className={styles.paragraph}>{"Unlike the traditional five-a-side game, 3x3 is played on a half-court with three players per team and one basket."}</p>
                  <p className={styles.paragraph}>{"Matches last 10 minutes or end when a team reaches 21 points, with a 12-second shot clock keeping the action quick and direct."}</p>
                  <h2 className={styles.heading2}>{"Why this could matter for Indian basketball"}</h2>
                  <p className={styles.paragraph}>{"A structured professional competition can give players more regular high-level games, increase visibility for the sport and create clearer pathways to international events. The organisers are expected to announce the complete schedule, venues and streaming information in the coming weeks."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"The India Basketball League has announced 12 captains for its men’s and women’s IBL 3x3 teams."}</li>
                    <li>{"The tournament is scheduled to begin in January 2027 and will travel through Chennai, Mumbai, Delhi, Kolkata, Chandigarh and Bengaluru."}</li>
                    <li>{"Two men’s teams will get opportunities to compete in FIBA 3x3 Challenger events."}</li>
                    <li>{"The women’s champions will earn a place in an Asia-based Women’s Series Qualifier."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Times of India – IBL names 12 captains for inaugural 3x3 professional basketball tournament:"}</span>{" "}
                      <a href="https://timesofindia.indiatimes.com/sports/more-sports/others/ibl-names-12-captains-for-inaugural-3x3-professional-basketball-tournament/articleshow/137132977.cms" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://timesofindia.indiatimes.com/sports/more-sports/others/ibl-names-12-captains-for-inaugural-3x3-professional-basketball-tournament/articleshow/137132977.cms"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-29">29 December 2026</time> · Last updated: <time dateTime="2026-12-29">29 December 2026</time></p>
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
