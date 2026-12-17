import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/amdavad-2030-commonwealth-games-five-sports-confirmed";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Amdavad 2030 Gets a Major Boost as Five More Sports Join Commonwealth Games Programme";
const ARTICLE_SEO_TITLE = "Amdavad 2030 Commonwealth Games: Five More Sports Confirmed";
const ARTICLE_DESCRIPTION = "Archery, badminton, shooting, squash and wrestling join the Amdavad 2030 Commonwealth Games programme, taking confirmed sports to 13.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-16-dec-2026-b.webp";
const ARTICLE_IMAGE_ALT = "Amdavad 2030 Gets a Major Boost as Five More Sports Join Commonwealth Games Programme";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Amdavad 2030 Commonwealth Games",
    "Ahmedabad Commonwealth Games",
    "archery",
    "badminton",
    "shooting",
    "squash",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-16T00:00:00.000Z", modifiedTime: "2026-12-16T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1344, height: 756, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function Amdavad2030CommonwealthGamesBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-16", dateModified: "2026-12-16",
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
                  <span className={styles.categoryTag}>{"Multi-sport"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-16">16 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative editorial visual of a multi-sport stadium arena in India representing the Amdavad 2030 Commonwealth Games."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"There is encouraging news for Indian sports fans looking ahead to the 2030 Commonwealth Games. Commonwealth Sport has confirmed five more disciplines for the centenary edition in Amdavad: archery, badminton, shooting, squash and wrestling. Their inclusion takes the number of confirmed sports to 13, adding several disciplines with strong followings and competitive traditions in India."}</p>
                  <h2 className={styles.heading2}>{"Five Sports Back on the Programme"}</h2>
                  <p className={styles.paragraph}>{"The five newly confirmed sports are archery, badminton, shooting, squash and wrestling. All five were absent from the reduced Glasgow 2026 programme. Their return is a significant development for athletes who compete in these disciplines and for Indian fans who follow them closely."}</p>
                  <h2 className={styles.heading2}>{"Why the Announcement Matters to India"}</h2>
                  <p className={styles.paragraph}>{"These sports have produced notable Indian performances at previous Commonwealth Games. Shooting last featured at Gold Coast 2018, while archery last appeared at Delhi 2010. Wrestling has a long history at the Games, having featured at the inaugural edition in 1930. Badminton and squash also return after missing Glasgow 2026."}</p>
                  <h2 className={styles.heading2}>{"13 Sports Are Now Confirmed"}</h2>
                  <p className={styles.paragraph}>{"The five additions join eight previously confirmed sports: athletics, swimming, table tennis, bowls, weightlifting, artistic gymnastics, netball and boxing, including the relevant para disciplines where announced. The current list is a confirmed programme so far, not the final complete schedule."}</p>
                  <h2 className={styles.heading2}>{"What Is Still to Be Decided?"}</h2>
                  <p className={styles.paragraph}>{"The full sport programme, Games dates and details of the integrated para-sport programme are expected to be confirmed in 2027. Large team sports, including hockey, rugby sevens and T20 cricket, remain part of the wider programme discussion. Their inclusion should not be treated as confirmed yet."}</p>
                  <h2 className={styles.heading2}>{"A Home Games Opportunity"}</h2>
                  <p className={styles.paragraph}>{"A home Commonwealth Games can create visibility for athletes, encourage young people to explore different sports and bring attention to training facilities and local sporting communities. The real long-term benefit will depend on preparation, participation opportunities and support reaching beyond the headline event."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Host city: Amdavad (Ahmedabad), India"}</li>
                    <li>{"Edition: 2030 Commonwealth Games centenary edition"}</li>
                    <li>{"Newly confirmed: Archery, badminton, shooting, squash and wrestling"}</li>
                    <li>{"Confirmed sports so far: 13"}</li>
                    <li>{"Full programme and Games dates: expected in 2027"}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"commonwealthsport.com:"}</span>{" "}
                      <a href="https://www.commonwealthsport.com/commonwealth-games/amdavad-2030" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.commonwealthsport.com/commonwealth-games/amdavad-2030"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"commonwealthgames.com.au:"}</span>{" "}
                      <a href="https://commonwealthgames.com.au/13-sports-confirmed-for-centenary-commonwealth-games-in-india/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://commonwealthgames.com.au/13-sports-confirmed-for-centenary-commonwealth-games-in-india/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"newsonair.gov.in:"}</span>{" "}
                      <a href="https://newsonair.gov.in/archery-badminton-shooting-squash-and-wrestling-to-return-to-commonwealth-games-2030-in-ahmedabad/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://newsonair.gov.in/archery-badminton-shooting-squash-and-wrestling-to-return-to-commonwealth-games-2030-in-ahmedabad/"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"Editorial note: Concise factual explainer prepared on 16 December 2026. Featured image is illustrative."}</em></p>
                    <p>Published: <time dateTime="2026-12-16">16 December 2026</time> · Last updated: <time dateTime="2026-12-16">16 December 2026</time></p>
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
