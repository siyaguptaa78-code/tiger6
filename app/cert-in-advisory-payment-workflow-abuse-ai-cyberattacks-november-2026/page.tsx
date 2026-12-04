import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "./blog.module.css";

const ARTICLE_SLUG =
  "/cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE =
  "CERT-In Flags Payment Workflow Abuse and AI-Assisted Cyberattacks: What Organisations Should Know";
const ARTICLE_DESCRIPTION =
  "A 20 November CERT-In advisory warned of attacks abusing business payment and disbursement workflows, alongside AI-assisted cyber threats.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-26-nov-2026.webp";
const ARTICLE_IMAGE_ALT =
  "Cybersecurity analyst reviewing a critical alert on a computer monitor";

export const metadata: Metadata = {
  title: ARTICLE_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "CERT-In advisory November 2026",
    "payment workflow security",
    "AI-assisted cyberattacks",
    "business payment fraud",
    "CERT-In CIAD-2026-0062",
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
    publishedTime: "2026-11-26T00:00:00.000Z",
    modifiedTime: "2026-11-26T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 508,
        height: 514,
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

export default function CertInAdvisoryBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-11-26",
    dateModified: "2026-11-26",
    author: {
      "@type": "Organization",
      name: "Tiger365 Editorial Team",
    },
    publisher: {
      "@type": "Organization",
      name: "Tiger365",
      url: "https://tiger365playid.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": ARTICLE_URL,
    },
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
                {/* Back button */}
                <Link href="/blogs" className={styles.backBtn}>
                  ← Back to Blogs
                </Link>

                {/* Article Header */}
                <header className={styles.articleHeader}>
                  <span className={styles.categoryTag}>Editorial Article</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-11-26">26 November 2026</time>
                    </div>
                    <div className={styles.metaItem}>
                      <span>🕒</span> Quick read
                    </div>
                    <div className={styles.metaItem}>
                      <span>👤</span> By Tiger365 Editorial Team
                    </div>
                  </div>
                </header>

                {/* Featured Image with Caption */}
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
                    CERT-In&apos;s November advisory highlights risks to
                    business payment and approval workflows.
                  </figcaption>
                </figure>

                {/* Article Body */}
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>
                    A new advisory highlights business payment risks
                  </h2>
                  <p className={styles.paragraph}>
                    India&apos;s Computer Emergency Response Team issued
                    Advisory CIAD-2026-0062 on 20 November 2026. It describes
                    abuse of business payment and disbursement workflows, as
                    well as the use of AI-driven offensive frameworks in
                    cyberattacks.
                  </p>
                  <p className={styles.paragraph}>
                    CERT-In said unauthorised transactions can exploit
                    legitimate business systems by targeting records and
                    approval processes.
                  </p>

                  <h2 className={styles.heading2}>
                    Why ordinary-looking processes can be targeted
                  </h2>
                  <p className={styles.paragraph}>
                    An attacker does not always need to break a payment platform
                    itself. Weak approval checks, compromised accounts or
                    manipulated vendor records can create opportunities to
                    redirect a legitimate payment.
                  </p>
                  <p className={styles.paragraph}>
                    Organisations should verify changes to beneficiary details
                    through a separate trusted channel and require appropriate
                    approval for high-value or unusual transactions.
                  </p>

                  <h2 className={styles.heading2}>
                    Practical checks for organisations
                  </h2>
                  <p className={styles.paragraph}>
                    Use multi-factor authentication for accounts that can
                    approve payments. Restrict access according to job role and
                    remove permissions when they are no longer needed.
                  </p>
                  <p className={styles.paragraph}>
                    Keep an audit trail for changes to bank details, review
                    unusual payment requests and train staff to verify urgent
                    instructions independently. Security teams should review the
                    full CERT-In advisory for technical indicators and
                    recommended mitigations.
                  </p>

                  <h2 className={styles.heading2}>The takeaway</h2>
                  <p className={styles.paragraph}>
                    The advisory is a reminder that payment security depends on
                    people, processes and technology working together. A second
                    verification step can help stop a convincing but fraudulent
                    payment request.
                  </p>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>
                        CERT-In Advisory CIAD-2026-0062, 20 November 2026:
                      </span>{" "}
                      <a
                        href="https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&pageid=PUBVLNOTES02"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.sourceLink}
                      >
                        https://www.cert-in.org.in/s2cMainServlet?VLCODE=CIAD-2026-0062&amp;pageid=PUBVLNOTES02
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>
                        RBI payment security directions, 5 November 2026:
                      </span>{" "}
                      <a
                        href="https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=13751&Mode=0&fn=2745"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.sourceLink}
                      >
                        https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=13751&amp;Mode=0&amp;fn=2745
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>
                        Editorial note: Prepared from the cited sources
                        available on 26 November 2026. This article is an
                        independent informational summary and does not
                        constitute legal advice.
                      </em>
                    </p>
                    <p>
                      Published:{" "}
                      <time dateTime="2026-11-26">26 November 2026</time> · Last
                      updated:{" "}
                      <time dateTime="2026-11-26">26 November 2026</time>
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
