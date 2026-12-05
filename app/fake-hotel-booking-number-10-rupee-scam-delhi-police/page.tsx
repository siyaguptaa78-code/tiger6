import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/fake-hotel-booking-number-10-rupee-scam-delhi-police";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE =
  "A ₹10 Hotel Booking Fee Became a ₹1.58 Lakh Loss: The Fake Customer-Care Trap";
const ARTICLE_SEO_TITLE =
  "₹10 Hotel Booking Scam: Delhi Police Case Shows ₹1.58 Lakh Loss";
const ARTICLE_DESCRIPTION =
  "A Delhi Police case explains how a fake hotel contact number and a ₹10 booking request allegedly led to a ₹1.58 lakh card fraud. Learn how to verify numbers safely.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-05-dec-2026.webp";
const ARTICLE_IMAGE_ALT =
  "File photograph of cyber police officers during a separate cybercrime operation; not the officers or suspects in the hotel-booking case.";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "fake hotel booking scam India",
    "fake customer care number",
    "hotel booking fraud",
    "OTP scam",
    "Delhi Police cyber fraud",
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
    publishedTime: "2026-12-05T00:00:00.000Z",
    modifiedTime: "2026-12-05T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [
      {
        url: ARTICLE_IMAGE,
        width: 1200,
        height: 900,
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

export default function FakeHotelBookingScamBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: ARTICLE_TITLE,
    description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`,
    datePublished: "2026-12-05",
    dateModified: "2026-12-05",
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
                  <span className={styles.categoryTag}>Real Cyber Fraud Case Study</span>
                  <h1 className={styles.articleTitle}>{ARTICLE_TITLE}</h1>
                  <div className={styles.articleMeta}>
                    <div className={styles.metaItem}>
                      <span>📅</span> Published:{" "}
                      <time dateTime="2026-12-05">5 December 2026</time>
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
                    ANI file photograph, published by Lokmat Times; image depicts a separate cybercrime operation, not this hotel-booking case.
                  </figcaption>
                </figure>

                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>The call that looked ordinary</h2>
                  <p className={styles.paragraph}>
                    A 61-year-old man wanted to book a room at a hotel in Bengaluru. He searched online for the hotel’s contact number and called a number that appeared in the results. The person who answered allegedly posed as a hotel representative. The first request sounded harmless: pay just ₹10 to confirm the booking.
                  </p>

                  <h2 className={styles.heading2}>How the loss happened</h2>
                  <p className={styles.paragraph}>
                    According to the Delhi Police Central District press release dated 26 November 2026, the caller allegedly persuaded the customer to share his credit-card number, CVV and multiple one-time passwords. Three unauthorised online shopping transactions followed: ₹6,980 and two transactions of ₹75,892 each. The total reported loss was ₹1,58,764.
                  </p>

                  <h2 className={styles.heading2}>The investigation widened</h2>
                  <p className={styles.paragraph}>
                    Police said the investigation linked the same calling numbers and devices to 101 complaints registered in 18 states, involving around ₹33 lakh in reported cyber-fraud amounts. Three accused were arrested in Jaipur. Police also described how the alleged network used fake online advertisements and mule SIM cards.
                  </p>

                  <h2 className={styles.heading2}>The five-second lesson</h2>
                  <p className={styles.paragraph}>
                    A phone number appearing near the top of a search page is not automatically an official customer-care number. Open the hotel’s own website or verified app and use the contact details published there. Never disclose a CVV, PIN or OTP over a call—even if the caller says the payment is only ₹1 or ₹10.
                  </p>

                  <h2 className={styles.heading2}>If you have already shared details</h2>
                  <p className={styles.paragraph}>
                    Contact your bank immediately and ask it to block the affected card or payment instrument. Report suspected cyber financial fraud quickly through helpline 1930 and the National Cyber Crime Reporting Portal at cybercrime.gov.in. Keep transaction messages and complaint references.
                  </p>

                  <h2 className={styles.heading2}>The takeaway</h2>
                  <p className={styles.paragraph}>
                    The striking part of this case is how small the first request appeared. The ₹10 payment was allegedly used to create trust; the real risk came when sensitive card details and OTPs were shared. Verify contact details independently before making even a small booking payment.
                  </p>

                  <h2 className={styles.heading2}>Key facts at a glance</h2>
                  <ul className={styles.sourcesList}>
                    <li>Victim: a 61-year-old man seeking a Bengaluru hotel booking.</li>
                    <li>Reported loss: ₹1,58,764 through three unauthorised online shopping transactions.</li>
                    <li>Delhi Police linked 101 complaints across 18 states to the syndicate, involving about ₹33 lakh in reported fraud.</li>
                    <li>Three accused were arrested in Jaipur, according to the police release.</li>
                  </ul>

                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>Delhi Police Central District press release, 26 November 2026:</span>{" "}
                      <a href="https://www.delhipolice.gov.in/Images/newpressrelease/4707_26%2011%202026%20CD%20PS%20CYBER%20IMPERSONATION.pdf" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        https://www.delhipolice.gov.in/Images/newpressrelease/4707_26%2011%202026%20CD%20PS%20CYBER%20IMPERSONATION.pdf
                      </a>
                    </li>
                    <li>
                      <span className={styles.sourceLabel}>PTI report on the arrests, 26 November 2026:</span>{" "}
                      <a href="https://www.theweek.in/wire-updates/national/2026/11/26/three-arrested-for-duping-senior-citizen-of-rs-1-58-lakh-through-fake-hotel-booking-number.html" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>
                        https://www.theweek.in/wire-updates/national/2026/11/26/three-arrested-for-duping-senior-citizen-of-rs-1-58-lakh-through-fake-hotel-booking-number.html
                      </a>
                    </li>
                  </ul>

                  <div className={styles.editorialNote}>
                    <p>
                      <em>
                        Editorial note: The allegations are attributed to Delhi Police; an arrest is not a conviction. The photograph is a file image from a separate cybercrime operation and is labelled accordingly.
                      </em>
                    </p>
                    <p>
                      Published: <time dateTime="2026-12-05">5 December 2026</time> · Last updated: <time dateTime="2026-12-05">5 December 2026</time>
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
