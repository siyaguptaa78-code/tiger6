import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/rbi-digital-payment-security-cyber-resilience-directions-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "RBI’s New Cyber Directions: 4 Things to Know About Digital Payment Security";
const ARTICLE_SEO_TITLE = "RBI Digital Payment Security Directions 2026: Key Points";
const ARTICLE_DESCRIPTION = "The RBI issued cyber-resilience and digital payment security directions for non-bank payment operators on 5 November 2026. Read the key points and timelines.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-13-dec-2026.webp";
const ARTICLE_IMAGE_ALT = "Customer scanning a QR code to make a digital payment at a small shop; illustrative image.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "RBI digital payment security 2026",
    "cyber resilience directions",
    "non-bank payment system operators",
    "RBI November 2026",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: {
    canonical: ARTICLE_SLUG,
  },
  openGraph: {
    title: ARTICLE_SEO_TITLE,
    description: ARTICLE_DESCRIPTION,
    url: ARTICLE_URL,
    siteName: "Tiger365",
    type: "article",
    publishedTime: "2026-12-13T00:00:00.000Z",
    modifiedTime: "2026-12-13T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 362,
        height: 724,
        alt: ARTICLE_IMAGE_ALT,
      },
    ],
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: ARTICLE_SEO_TITLE,
    description: ARTICLE_DESCRIPTION,
    images: [ARTICLE_IMAGE],
  },
};

export default function RbiDigitalPaymentSecurityDirections2026BlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-12-13",
    dateModified: "2026-12-13",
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
                  <span className={styles.categoryTag}>{"Digital Payments"}</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-12-13">13 December 2026</time>
                    </div>
                    <div className={styles.metaItem}>
                      <span>🕒</span> 3 minutes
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
                    {"Illustrative AI-generated editorial image; not an official document or news photograph."}
                  </figcaption>
                </figure>

                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"The Story"}</h2>
                  <p className={styles.paragraph}>{"When a QR payment or online transfer works smoothly, users rarely see the systems behind it. Payment gateways, processors and other operators are part of that chain. On 5 November 2026, the Reserve Bank of India issued consolidated Master Directions on Cyber Resilience and Digital Payment Security Controls for authorised non-bank Payment System Operators."}</p>
                  <h2 className={styles.heading2}>{"1. the Directions Were Issued on 5 November"}</h2>
                  <p className={styles.paragraph}>{"The RBI said the new Master Direction consolidates earlier instructions into one reference framework. Its purpose is to strengthen the safety and security of payment systems and improve information-security preparedness."}</p>
                  <h2 className={styles.heading2}>{"2. Who Is Covered?"}</h2>
                  <p className={styles.paragraph}>{"The directions apply to authorised non-bank Payment System Operators. They also address cyber and technology risks arising from connections with third-party service providers and other entities in the payment ecosystem, subject to the framework and agreements described by the RBI."}</p>
                  <h2 className={styles.heading2}>{"3. the Start Dates Are Not the Same for Every Operator"}</h2>
                  <p className={styles.paragraph}>{"The directions take effect on publication for large and medium non-bank PSOs. For small non-bank PSOs, the RBI specified 1 April 2028. These are operator compliance timelines, not a new deadline for ordinary customers to complete a payment-app task."}</p>
                  <h2 className={styles.heading2}>{"4. What Can Customers Do Today?"}</h2>
                  <p className={styles.paragraph}>{"Use official payment apps, verify the recipient name before confirming a transfer, keep devices and apps updated, and never share a UPI PIN or OTP. If a transaction looks wrong, contact the bank or payment provider through its official channel."}</p>
                  <h2 className={styles.heading2}>{"The Big Picture"}</h2>
                  <p className={styles.paragraph}>{"Digital payment security is shared across multiple systems. The RBI directions focus on the operators and their technology-risk controls, while users still need to protect their own devices and credentials."}</p>
                  <h2 className={styles.heading2}>{"The Quick Take"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"RBI Master Direction date: 5 November 2026"}</li>
                    <li>{"Applies to authorised non-bank PSOs"}</li>
                    <li>{"Large and medium: effective on publication"}</li>
                    <li>{"Small operators: 1 April 2028"}</li>
                  </ul>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"RBI – Master Directions on Cyber Resilience and Digital Payment Security Controls for non-bank PSOs, 5 November 2026:"}</span>{" "}
                      <a href="https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13751" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://www.rbi.org.in/scripts/NotificationUser.aspx?Id=13751"}
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>{"RBI – Master Directions index:"}</span>{" "}
                      <a href="https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx?id=13751" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        {"https://www.rbi.org.in/Scripts/BS_ViewMasterDirections.aspx?id=13751"}
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>{"The implementation dates and scope are taken from the RBI notification. This article is a public-facing summary, not a compliance checklist or financial advice."}</em>
                    </p>
                    <p>
                      Published: <time dateTime="2026-12-13">13 December 2026</time> · Last updated: <time dateTime="2026-12-13">13 December 2026</time>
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
