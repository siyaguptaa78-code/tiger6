import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import Image from "next/image";
import styles from "../cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026/blog.module.css";

const ARTICLE_SLUG = "/tanvi-patri-senior-national-badminton-quarterfinals";
const ARTICLE_URL = `https://tiger365playid.com${ARTICLE_SLUG}`;
const ARTICLE_TITLE = "Tanvi Patri’s Senior Nationals Breakthrough: The Young Shuttler Takes Down the Defending Champion";
const ARTICLE_SEO_TITLE = "Tanvi Patri Beats Defending Champion to Reach Senior National Badminton Quarter-Finals";
const ARTICLE_DESCRIPTION = "Tanvi Patri defeated defending champion Surya Charishma Tamiri 15-10, 15-11 to reach the women’s singles quarter-finals at the Senior National Badminton Championships.";
const ARTICLE_IMAGE = "/banners/tiger365playid-com-2026-12-22-3.webp";
const ARTICLE_IMAGE_ALT = "Illustrated badminton court representing the Senior National Badminton Championships in Bhubaneswar";

export const metadata: Metadata = {
  title: ARTICLE_SEO_TITLE,
  description: ARTICLE_DESCRIPTION,
  keywords: [
    "Tanvi Patri Senior National Badminton",
    "Senior National Badminton Championships",
    "Bhubaneswar badminton",
    "Surya Charishma Tamiri",
    "Indian badminton",
  ],
  authors: [{ name: "Tiger365 Editorial Team" }],
  alternates: { canonical: ARTICLE_SLUG },
  openGraph: {
    title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, url: ARTICLE_URL, siteName: "Tiger365",
    type: "article", publishedTime: "2026-12-22T00:00:00.000Z", modifiedTime: "2026-12-22T00:00:00.000Z",
    authors: ["Tiger365 Editorial Team"],
    images: [{ url: ARTICLE_IMAGE, width: 1200, height: 680, alt: ARTICLE_IMAGE_ALT }],
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: ARTICLE_SEO_TITLE, description: ARTICLE_DESCRIPTION, images: [ARTICLE_IMAGE] },
};

export default function TanviPatriSeniorNationalBadmintonQuarterfinalsBlogPage() {
  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article", headline: ARTICLE_TITLE, description: ARTICLE_DESCRIPTION,
    image: `https://tiger365playid.com${ARTICLE_IMAGE}`, datePublished: "2026-12-22", dateModified: "2026-12-22",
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
                    <div className={styles.metaItem}><span>📅</span> Published:{" "}<time dateTime="2026-12-22">22 December 2026</time></div>
                    <div className={styles.metaItem}><span>🕒</span> 3 minutes</div>
                    <div className={styles.metaItem}><span>👤</span> By Tiger365 Editorial Team</div>
                  </div>
                </header>
                <figure className={styles.imageFigure}>
                  <div className={styles.imageWrapper}>
                    <Image src={ARTICLE_IMAGE} alt={ARTICLE_IMAGE_ALT} fill className={styles.featuredImage} sizes="(max-width: 1200px) 100vw, 850px" priority />
                  </div>
                  <figcaption className={styles.imageCaption}>{"Editorial illustration of a badminton court; not a photograph of the current championship."}</figcaption>
                </figure>
                <div className={styles.articleContent}>
                  <h2 className={styles.heading2}>{"A confident win against the defending champion"}</h2>
                  <p className={styles.paragraph}>{"Odisha’s Tanvi Patri has produced one of the standout stories at the Senior National Badminton Championships in Bhubaneswar. The 15th seed defeated defending champion and fourth seed Surya Charishma Tamiri 15-10, 15-11 to book a place in the women’s singles quarter-finals."}</p>
                  <p className={styles.paragraph}>{"The result carries an extra layer of meaning because Patri had finished runner-up to Tamiri in the previous edition. This time, she turned that earlier disappointment into a composed straight-games victory and kept her bid for a maiden senior national title alive."}</p>
                  <h2 className={styles.heading2}>{"The women’s draw remains competitive"}</h2>
                  <p className={styles.paragraph}>{"Patri is not the only player making progress. Top seed Ashmita Chaliha defeated Shaina Manimuthu 15-10, 15-13, while second seed Anmol Kharb beat Durga Esha Kandrapu 15-6, 15-11. Third seed Malvika Bansod also advanced to the quarter-finals."}</p>
                  <p className={styles.paragraph}>{"These results set up an interesting phase of the tournament. The established names are still in contention, but Patri’s performance is a reminder that a lower seed can change the shape of a national championship with one strong match."}</p>
                  <h2 className={styles.heading2}>{"A surprise in the men’s singles"}</h2>
                  <p className={styles.paragraph}>{"The men’s singles competition also delivered a notable upset. Top seed Ginpaul Sonna went down to Mizoram’s Lalthazuala H in three games, 15-13, 16-18, 13-15. Kiran George and sixth seed Dhruv Negi progressed, while several other seeded players exited."}</p>
                  <p className={styles.paragraph}>{"Such results are part of what makes national championships compelling. Players from different states and training systems get a chance to compete on the same stage, and the draw can open up quickly when a favourite is beaten."}</p>
                  <h2 className={styles.heading2}>{"Why the national championships matter"}</h2>
                  <p className={styles.paragraph}>{"For emerging players, a strong showing at the senior national level can be an important confidence boost. It also gives them experience against older and more established opponents, where patience, shot selection and the ability to manage pressure are tested point by point."}</p>
                  <p className={styles.paragraph}>{"Patri’s quarter-final place is a meaningful step, not a title guarantee. The next matches will determine how far she can go, but beating the defending champion has already made her one of the names to follow in Bhubaneswar."}</p>
                  <h2 className={styles.heading2}>{"Key Takeaways"}</h2>
                  <ul className={styles.sourcesList}>
                    <li>{"15th-seeded Tanvi Patri defeated defending champion Surya Charishma Tamiri 15-10, 15-11."}</li>
                    <li>{"The win took Patri into the women’s singles quarter-finals."}</li>
                    <li>{"Top seeds Ashmita Chaliha, Anmol Kharb and Malvika Bansod also progressed."}</li>
                    <li>{"In the men’s singles draw, top seed Ginpaul Sonna was eliminated by Mizoram’s Lalthazuala H."}</li>
                  </ul>
                  <h2 className={styles.heading2}>Sources</h2>
                  <ul className={styles.sourcesList}>
                    <li>
                      <span className={styles.sourceLabel}>{"The Times of India, 22 Dec 2026:"}</span>{" "}
                      <a href="https://timesofindia.indiatimes.com/sports/badminton/tanvi-patri-beats-defending-champ-at-senior-national-badminton-championships/articleshow/136937393.cms" target="_blank" rel="noopener noreferrer" className={styles.sourceLink}>{"https://timesofindia.indiatimes.com/sports/badminton/tanvi-patri-beats-defending-champ-at-senior-national-badminton-championships/articleshow/136937393.cms"}</a>
                    </li>
                  </ul>
                  <div className={styles.editorialNote}>
                    <p><em>{"This article is an independent informational sports summary verified against the cited reporting. Please check official tournament boards for any subsequent schedule or squad updates."}</em></p>
                    <p>Published: <time dateTime="2026-12-22">22 December 2026</time> · Last updated: <time dateTime="2026-12-22">22 December 2026</time></p>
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
