import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/matheesha-pathirana-28-crore-ipl-auction-18-crore-fee-cap";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Matheesha Pathirana’s ₹28 Crore IPL Record: Why His Actual Fee Is Capped at ₹18 Crore";
const ARTICLE_SEO_TITLE = "Matheesha Pathirana ₹28 Crore IPL Auction: Why Salary Is Capped at ₹18 Crore";
const ARTICLE_DESCRIPTION = "Mumbai Indians bought Matheesha Pathirana for a record ₹28 crore at the IPL 2027 auction, but the overseas mini-auction rule caps his fee at ₹18 crore.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-15-dec-2026-b.webp";
const ARTICLE_IMAGE_ALT = "Cricket fast bowler in a blue training jersey preparing with the ball at a practice ground; illustrative AI-generated sports image.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Matheesha Pathirana IPL 2027",
    "Mumbai Indians auction",
    "Pathirana 28 crore",
    "IPL overseas player fee cap",
    "IPL auction record",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-15T00:00:00.000Z", modifiedTime: "2026-12-15T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 434, height: 362, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function MatheeshaPathiranaRecordIplBlogPage() {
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
                  <span className={styles.categoryTag}>{"IPL"}</span>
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
                  <p className={styles.paragraph}>{"The IPL 2027 mini-auction in Goa delivered a record moment on 16 December. Mumbai Indians secured Sri Lankan fast bowler Matheesha Pathirana for ₹28 crore, making him the most expensive auction signing in IPL history. But the headline bid and the player’s actual fee are not the same: an IPL rule caps an overseas player’s mini-auction earnings at ₹18 crore."}</p>
                  <h2 className={styles.heading2}>{"How the Bidding Reached ₹28 Crore"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Pathirana entered the auction with a base price of ₹2 crore."}</li>
                    <li>{"Chennai Super Kings and Punjab Kings were involved early before Mumbai Indians entered the contest."}</li>
                    <li>{"Delhi Capitals also joined the late bidding, but Mumbai eventually secured the player at ₹28 crore."}</li>
                  </ul>
                  <h2 className={styles.heading2}>{"Why Pathirana Will Receive ₹18 Crore"}</h2>
                  <p className={styles.paragraph}>{"Under the BCCI’s maximum-fee rule for overseas players at mini-auctions, the player’s personal fee is capped at the lower of the highest retention slab or the highest winning bid at the previous mega-auction. For this auction cycle, the cap is ₹18 crore."}</p>
                  <h2 className={styles.heading2}>{"Where Does the Extra ₹10 Crore Go?"}</h2>
                  <p className={styles.paragraph}>{"Mumbai Indians still lose the full ₹28 crore from their auction purse. Pathirana’s fee is capped at ₹18 crore, while the remaining ₹10 crore is directed to the BCCI player-welfare fund. The rule affects the player’s payment, not the franchise’s purse deduction."}</p>
                  <h2 className={styles.heading2}>{"Why This Signing Matters for Mumbai"}</h2>
                  <p className={styles.paragraph}>{"Pathirana gives Mumbai another specialist fast-bowling option alongside an attack that includes Jasprit Bumrah and Arshdeep Singh. His ability to bowl difficult overs makes the signing a major tactical move, although fitness and availability across the season will matter."}</p>
                  <h2 className={styles.heading2}>{"The Bigger Auction Takeaway"}</h2>
                  <p className={styles.paragraph}>{"The record price shows how strongly franchises value specialist overseas bowlers. It also highlights why fans should distinguish between an auction bid, a player’s actual contract fee and the amount deducted from a team’s purse."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"Player: Matheesha Pathirana (Sri Lanka)"}</li>
                    <li>{"Team: Mumbai Indians"}</li>
                    <li>{"Winning bid: ₹28 crore"}</li>
                    <li>{"Capped player fee: ₹18 crore"}</li>
                    <li>{"₹10 crore surplus: BCCI player-welfare fund"}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"IPL – Official 2027 auction tracker and sold-player details:"}</span>{" "}
                      <a href="https://www.iplt20.com/auction/2027" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.iplt20.com/auction/2027"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"The Indian Express – Why Pathirana will get ₹18 crore despite Mumbai Indians’ ₹28 crore bid:"}</span>{" "}
                      <a href="https://indianexpress.com/article/sports/cricket/why-pathirana-get-18-crore-despite-28-crore-mi-bid-ipl-auction-11008029/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://indianexpress.com/article/sports/cricket/why-pathirana-get-18-crore-despite-28-crore-mi-bid-ipl-auction-11008029/"}</a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"Reuters – Sri Lanka’s Pathirana breaks IPL auction record Auction price, salary cap and purse deduction are distinct figures. This article follows the IPL auction tracker and reporting on the BCCI mini-auction fee rule. The image is illustrative and does not depict Matheesha Pathirana.:"}</span>{" "}
                      <a href="https://www.reuters.com/sports/cricket/sri-lankas-pathirana-breaks-ipl-auction-record-kolkata-snare-stokes-2026-12-16/" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://www.reuters.com/sports/cricket/sri-lankas-pathirana-breaks-ipl-auction-record-kolkata-snare-stokes-2026-12-16/"}</a>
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
