import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/vinesh-phogat-kajal-haryana-wrestling-trials-december-16-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Vinesh Phogat’s Comeback Bid Hits a Setback After Defeat to Kajal at Haryana Trials";
const ARTICLE_SEO_TITLE = "Vinesh Phogat Loses to Kajal at Haryana Wrestling Trials";
const ARTICLE_DESCRIPTION = "Vinesh Phogat beat Babli 10-0 but was pinned by Kajal in the 55kg category at Haryana trials, ending her route to the Senior Nationals.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-15-dec-2026-a.webp";
const ARTICLE_IMAGE_ALT = "Two women wrestlers competing in a close grappling exchange on an indoor wrestling mat; illustrative AI-generated image.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Vinesh Phogat Haryana trials",
    "Kajal Dhaka",
    "Indian wrestling",
    "55kg wrestling",
    "Senior National Wrestling Championships",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-15T00:00:00.000Z", modifiedTime: "2026-12-15T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1536, height: 1024, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function VineshPhogatHaryanaTrialsBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-15", dateModified: "2026-12-15",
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
                  <span className={styles.categoryTag}>{"Wrestling"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-15">15 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Illustrative AI-generated sports image; not an official event photograph."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"Vinesh Phogat’s return to competitive wrestling took an unexpected turn at the Haryana Senior State selection trials on 16 December. The two-time World Championship medallist won her opening bout convincingly, but was later pinned by Rohtak wrestler Kajal in the women’s 55kg event. The defeat ended her chance of qualifying for the Senior National Wrestling Championships through these trials."}</p>
                  <h2 className={styles.heading2}>{"A Promising Start, Then A Tough Exit"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Vinesh opened her campaign with a 10–0 win over Babli by technical superiority."}</li>
                    <li>{"In her next bout, she took an early 4–0 lead against Kajal."}</li>
                    <li>{"Kajal fought back and secured a pin, bringing Vinesh’s trial campaign to an end."}</li>
                  </ul>
                  <h2 className={styles.heading2}>{"Why This Trial Mattered"}</h2>
                  <p className={styles.paragraph}>{"The Haryana state trials were the qualifying route for the Senior National Wrestling Championships, scheduled in Varanasi from 21 to 23 December. Only the winners in each weight category at the state trials earned qualification, according to the reported selection process."}</p>
                  <h2 className={styles.heading2}>{"The Legal Background"}</h2>
                  <p className={styles.paragraph}>{"Vinesh’s participation had been uncertain after the Wrestling Federation of India ratified a six-month suspension on disciplinary grounds. The Delhi High Court put the suspension in abeyance and allowed her to take part in the weigh-in and selection process. That interim relief cleared the way for her to compete, but it did not change the sporting outcome of the trials."}</p>
                  <h2 className={styles.heading2}>{"What Happens Next?"}</h2>
                  <p className={styles.paragraph}>{"The immediate route to the upcoming Senior Nationals has closed for Vinesh through these Haryana trials. The wider disciplinary matter remains separate from the result on the mat, and the court’s interim order should not be confused with a final resolution of the dispute."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Event: Haryana Senior State selection trials"}</li>
                    <li>{"Category: Women’s 55kg"}</li>
                    <li>{"Opening bout: 10–0 win over Babli"}</li>
                    <li>{"Next bout: pinned by Kajal after leading 4–0"}</li>
                    <li>{"Impact: missed qualification for the upcoming Senior Nationals"}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Indian Express – Vinesh Phogat’s comeback bid stalled by loss to Kajal at Haryana state trials:"}</span>{" "}
                      <a href="https://indianexpress.com/article/sports/vinesh-phogat-loses-quarterfinals-haryana-state-trials-kajal-comeback-55kg-11007940/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://indianexpress.com/article/sports/vinesh-phogat-loses-quarterfinals-haryana-state-trials-kajal-comeback-55kg-11007940/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The Tribune / ANI – Vinesh Phogat’s National Championship hopes end after defeat to Kajal:"}</span>{" "}
                      <a href="https://www.tribuneindia.com/news/sports/setback-for-vinesh-phogat-as-her-national-championship-hopes-end-after-defeat-to-kajal-in-haryana-trials/amp/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.tribuneindia.com/news/sports/setback-for-vinesh-phogat-as-her-national-championship-hopes-end-after-defeat-to-kajal-in-haryana-trials/amp/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Rediff / PTI – Unexpected defeat for Vinesh Phogat at state trials The match result and qualification impact are reported as of 16 December 2026. The court’s interim relief is described separately from the sporting result. The image is illustrative and does not depict Vinesh Phogat or Kajal.:"}</span>{" "}
                      <a href="https://www.rediff.com/sports/report/vinesh-phogat-pinned-by-kajal-in-haryana-trials/20261216.htm" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.rediff.com/sports/report/vinesh-phogat-pinned-by-kajal-in-haryana-trials/20261216.htm"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"Editorial format: concise mobile-first reporting, clear subheadings, and a short quick-facts section. Check for subsequent official updates before republishing."}</em></p>
                    <p>Published: <time dateTime="2026-12-15">15 December 2026</time> · Last updated: <time dateTime="2026-12-15">15 December 2026</time></p>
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
