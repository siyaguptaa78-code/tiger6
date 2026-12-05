import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG =
  "/india-online-gaming-law-2026-digital-information-websites";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE =
  "India's Online Gaming Law: What the 2026 Rules Mean for Digital Information Websites";
const ARTICLE_DESCRIPTION =
  "India's online gaming law prohibits online money games and related advertising and facilitation. Here's a concise guide to the framework for digital publishers.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-29-nov-2026.webp";
const ARTICLE_IMAGE_ALT =
  "Indian professional reviewing digital compliance information on a laptop";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "India online gaming law 2026 rules",
    "Promotion and Regulation of Online Gaming Act 2025",
    "online money games prohibition",
    "MeitY 2026 rules",
    "digital publisher compliance",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: {
    canonical: ARTICLE_SLUG,
  },
  openGraph: {
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    siteName: "Tiger365",
    type: "article",
    publishedTime: "2026-11-29T00:00:00.000Z",
    modifiedTime: "2026-11-29T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 506,
        height: 509,
        alt: ARTICLE_IMAGE_ALT,
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    images: [ARTICLE_IMAGE],
  },
};

export default function OnlineGamingLaw2026BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    author: { "@type": "Organization", name: "Tiger365 Editorial Team" },
    publisher: { "@type": "Organization", name: "Tiger365", url: "https://tiger365playid.com" },
    mainEntityOfPage: { "@type": "WebPage", "@id": ARTICLE_URL },
  };

  return (
    <div className="main-wrapper">
      <Navbar />
      <div className="layout-body-wrapper">
        <div className="layout-content-area">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
          />
          <article className={styles.articleContainer}>
            <div className="container">
              <div className={styles.articleWrapper}>
                <Link href="/blogs" className={styles.backBtn}>
                  ← Back to Blogs
                </Link>
                <header className={styles.articleHeader}>
                  <span className={styles.categoryTag}>Daily Editorial</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-11-29">29 November 2026</time>
                    </div>
                    <div className={styles.metaItem}>
                      <span>🕒</span> Quick 2-minute read
                    </div>
                    <div className={styles.metaItem}>
                      <span>👤</span> By Tiger365 Editorial Team
                    </div>
                  </div>
                </header>

                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image
                      src={ARTICLE_IMAGE}
                      alt={ARTICLE_IMAGE_ALT}
                      fill
                      className={styles.featuredImage}
                      sizes="(max-width: 1200px) 100vw, 850px"
                      priority
                    />
                  </div>
                  <figcaption className={styles.imageCaption}>
                    The 2026 rules put user safety, transparency and compliance at the centre of India&apos;s online gaming framework.
                  </figcaption>
                </figure>

                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>The law and rules are now in force</h2>
                  <p className={styles.paragraph}>
                    The Promotion and Regulation of Online Gaming Act, 2025 was enacted to create a framework for online gaming in India. The Promotion and Regulation of Online Gaming Rules, 2026 came into force on 1 May 2026.
                  </p>
                  <p className={styles.paragraph}>
                    Government material describes a distinction between e-sports and online social games on one side, and prohibited online money games on the other.
                  </p>

                  <h2 className={styles.heading2}>What the framework prohibits</h2>
                  <p className={styles.paragraph}>
                    The Act prohibits online money games and also addresses their advertising, promotion and facilitation, as well as related financial transactions. It provides enforcement powers and penalties for contraventions.
                  </p>
                  <p className={styles.paragraph}>
                    This makes it important for website owners to review not only article text but also banners, outbound links, affiliate material and calls to action.
                  </p>

                  <h2 className={styles.heading2}>A cautious checklist for information websites</h2>
                  <ul className={styles.sourcesList}>
                    <li>Keep content factual, sourced and non-promotional.</li>
                    <li>Do not publish number predictions, participation instructions or deposit prompts.</li>
                    <li>Review advertising and external links separately from editorial content.</li>
                    <li>Provide clear ownership and contact information.</li>
                    <li>Seek advice from a qualified Indian legal professional before publishing material connected to regulated or prohibited activities.</li>
                  </ul>

                  <h2 className={styles.heading2}>The takeaway</h2>
                  <p className={styles.paragraph}>
                    The regulatory framework is a significant development for India&apos;s digital ecosystem. Websites should not assume that describing a page as informational automatically resolves every legal question; the full content and how the service operates matter.
                  </p>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>MeitY – Promotion and Regulation of Online Gaming Act, 2025:</span>{" "}
                      <a href="https://www.meity.gov.in/static/uploads/2025/10/8a7f103cefc68ed8aaa2ebc9a2ed7c13.pdf" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        https://www.meity.gov.in/static/uploads/2025/10/8a7f103cefc68ed8aaa2ebc9a2ed7c13.pdf
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>PIB – Promotion and Regulation of Online Gaming Rules, 2026:</span>{" "}
                      <a href="https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254606&lang=1&reg=3" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        https://www.pib.gov.in/PressReleasePage.aspx?PRID=2254606&amp;lang=1&amp;reg=3
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>MIB – 2 November 2026 digital publisher advisory:</span>{" "}
                      <a href="https://www.mib.gov.in/sites/default/files/2026-11/advisory-dated.pdf" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        https://www.mib.gov.in/sites/default/files/2026-11/advisory-dated.pdf
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>
                        Editorial note: Prepared for publication dated 29 November 2026 using sources available at research time. Recheck developing updates before publishing. This is general information, not legal advice.
                      </em>
                    </p>
                    <p>
                      Published: <time dateTime="2026-11-29">29 November 2026</time> · Last updated: <time dateTime="2026-11-29">29 November 2026</time>
                    </p>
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
