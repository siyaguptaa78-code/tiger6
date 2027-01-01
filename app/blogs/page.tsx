import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import Link from "next/link";
import Image from "next/image";
import styles from "./blogs.module.css";

export const metadata: Metadata = {
  title: "Blogs - Tiger365 Platform Ultimate Guide",
  description: "Stay updated with the latest blogs, guides, and updates from Tiger365 - the premier sports exchange and live casino platform in India.",
  alternates: {
    canonical: '/blogs',
  },
};

export default function BlogsPage() {
  return (
    <div className="main-wrapper">
      <Navbar />
      <WhatsAppFloat />

      <div className="layout-body-wrapper">
        <div className="layout-content-area">
          <section className={styles.blogsSection}>
            <div className="container">
              <h1 className="section-title text-center">
                Our Latest <span>Blogs</span>
              </h1>
              <p className={`text-center ${styles.subtitle}`}>
                Stay informed with the latest updates, tournament analysis, and guides from the cricket world and beyond.
              </p>

              <div className={styles.blogsGrid}>
                {/* Blog Card (28 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-28-1.webp" alt="Sourav Kothari playing a competitive billiards shot at a green baize table" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Sourav Kothari Completes Rare Billiards Grand Slam with Asian Championship Win"}</h2>
                    <p className={styles.cardExcerpt}>{"Sourav Kothari defeated Min Sithu Tun 4–2 in Bangkok to win the 2026 Asian Billiards Championship and complete a rare National, Asian and World title sweep."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 28, 2026</span>
                      <Link href="/sourav-kothari-asian-billiards-grand-slam-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (28 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-28-2.webp" alt="Indian grandmaster V. Pranav at a chess tournament, concentrating over the board" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"V. Pranav Wins World Rapid Chess Crown, Creates a New Milestone for Indian Chess"}</h2>
                    <p className={styles.cardExcerpt}>{"Indian grandmaster V. Pranav wins the 2026 World Rapid Chess Championship in Istanbul with 10/13, beating R Praggnanandhaa in the final round."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 28, 2026</span>
                      <Link href="/v-pranav-world-rapid-chess-champion-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (29 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-29-1.webp" alt="Players competing in a fast-paced outdoor three-on- three basketball game on a half court" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"India Basketball League Names 12 Captains for New 3x3 Tournament Across Six Cities"}</h2>
                    <p className={styles.cardExcerpt}>{"The India Basketball League has named 12 captains for its new IBL 3x3 tournament, set to visit six Indian cities from January 2027."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 29, 2026</span>
                      <Link href="/india-basketball-league-ibl-3x3-captains-2027" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (29 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-29-2.webp" alt="Two chess players studying a board during a crowded indoor rapid chess tournament" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Tata Steel Chess India Joins FIDE Circuit, Giving Kolkata Event a Bigger Global Stage"}</h2>
                    <p className={styles.cardExcerpt}>{"Tata Steel Chess India joins the 2026–27 FIDE Circuit. The Kolkata rapid and blitz event runs from 7–10 January 2027, with points counting towards Candidates qualification."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 29, 2026</span>
                      <Link href="/tata-steel-chess-india-fide-circuit-2026-27" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (1 January 2027) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2027-01-01-1.webp" alt="Female tennis player in a ready position on a blue hard court during a professional tournament" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Emma Raducanu Returns at United Cup After Seven-Month Injury Layoff"}</h2>
                    <p className={styles.cardExcerpt}>{"Emma Raducanu returns for Great Britain at the United Cup after a seven-month injury break caused by a stress fracture in her lower right leg."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: January 1, 2027</span>
                      <Link href="/emma-raducanu-united-cup-return-seven-month-injury-break" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (1 January 2027) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2027-01-01-2.webp" alt="Generic cricket player recovering in a hospital chair with an eye dressing and cricket kit nearby" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Asa Tribe Opens Up on Emergency Christmas Eve Surgery That May Have Saved His Eyesight"}</h2>
                    <p className={styles.cardExcerpt}>{"England batter Asa Tribe says emergency surgery on Christmas Eve may have saved sight in his right eye after a sinus infection worsened during the South Africa tour."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: January 1, 2027</span>
                      <Link href="/asa-tribe-emergency-eye-surgery-christmas-eve" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (27 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-27-1.webp" alt="Editorial illustration of a woman wrestling referee monitoring a match beside the mat" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Kirtisna Arya Makes History as First Indian Woman to Clear United World Wrestling’s Category I Referee Exam"}</h2>
                    <p className={styles.cardExcerpt}>{"Kirtisna Arya is the first Indian woman to clear United World Wrestling’s Category I referee exam, following her historic Asian Games officiating role."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 27, 2026</span>
                      <Link href="/kirtisna-arya-first-indian-woman-uww-category-i-referee" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (27 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-27-2.webp" alt="Editorial illustration of a cue-sport player lining up a shot on a green billiards table" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Sourav Kothari Completes a Rare Billiards Grand Slam: National, Asian and World Titles in One Year"}</h2>
                    <p className={styles.cardExcerpt}>{"Sourav Kothari beat Min Sithu Tun 4–2 in Bangkok to win the Asian billiards title and complete the National, Asian and World treble in 2026."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 27, 2026</span>
                      <Link href="/sourav-kothari-asian-billiards-title-grand-slam-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (26 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-26-1.webp" alt="Ashish Tani Purti playing hockey for India in an under-18 international match" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Ashish Tani Purti: From a Bamboo Stick to India’s U-18 Hockey Top Scorer"}</h2>
                    <p className={styles.cardExcerpt}>{"Meet Ashish Tani Purti, the 16-year-old from Jharkhand who scored 13 goals at the 2026 U-18 Asia Cup after beginning his hockey journey with a bamboo stick."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 26, 2026</span>
                      <Link href="/ashish-tani-purti-bamboo-stick-u18-hockey-asia-cup" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (26 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-26-2.webp" alt="Lodenga Ramu competing in an athletics sprint race at a track meet" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Lodenga Ramu: From a One-Room Home to Two Gold Medals at Khelo India"}</h2>
                    <p className={styles.cardExcerpt}>{"Telangana sprinter Lodenga Ramu won two gold medals and a relay silver at Khelo India Youth Games 2026, setting meet records in the 200m and 400m."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 26, 2026</span>
                      <Link href="/lodenga-ramu-two-gold-medals-khelo-india-youth-games-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (23 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-23-1.webp" alt="Editorial illustration of an Indian female pistol shooter aiming at targets in an indoor shooting range" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Vanshika Chaudhary’s National Shooting Gold Carries a Bigger Goal: Olympic Qualification"}</h2>
                    <p className={styles.cardExcerpt}>{"Vanshika Chaudhary and Himanshu won 10m air pistol mixed-team gold at the 69th National Shooting Championship as the 21-year-old targets the 2028 Olympics."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 23, 2026</span>
                      <Link href="/vanshika-chaudhary-national-shooting-gold-la-2028" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (23 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-23-2.webp" alt="Editorial illustration of an Indian freestyle wrestler celebrating on an indoor wrestling mat" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Sujeet Kalkal Turns World Championship Heartbreak into a Fourth National Wrestling Title"}</h2>
                    <p className={styles.cardExcerpt}>{"Sujeet Kalkal bounced back from a World Championships quarter-final loss to win his fourth national wrestling title in the 65kg freestyle category in Varanasi."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 23, 2026</span>
                      <Link href="/sujeet-kalkal-fourth-national-wrestling-title" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (22 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-22-3.webp" alt="Illustrated badminton court representing the Senior National Badminton Championships in Bhubaneswar" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Tanvi Patri’s Senior Nationals Breakthrough: The Young Shuttler Takes Down the Defending Champion"}</h2>
                    <p className={styles.cardExcerpt}>{"Tanvi Patri defeated defending champion Surya Charishma Tamiri 15-10, 15-11 to reach the women’s singles quarter-finals at the Senior National Badminton Championships."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 22, 2026</span>
                      <Link href="/tanvi-patri-senior-national-badminton-quarterfinals" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (22 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-22-4.webp" alt="Young women footballers taking part in a training drill on a grass pitch" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"India U17 Women Drawn in a Tough Group: What the China 2027 Asian Cup Means for the Young Tigresses"}</h2>
                    <p className={styles.cardExcerpt}>{"India face China, Korea Republic and Chinese Taipei in Group A of the AFC U17 Women’s Asian Cup 2027. Check dates, fixtures and World Cup qualification route."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 22, 2026</span>
                      <Link href="/india-u17-womens-asian-cup-2027-group-a-draw" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (21 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-21-1.webp" alt="Nikhat Zareen’s 54kg Gold Marks a Powerful Return to India’s Boxing Team" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News Feature"}</span>
                    <h2 className={styles.cardTitle}>{"Nikhat Zareen’s 54kg Gold Marks a Powerful Return to India’s Boxing Team"}</h2>
                    <p className={styles.cardExcerpt}>{"Nikhat Zareen beats Preeti Pawar 3-2 in the national final after moving up to 54kg, earning a World Championships place and restarting her campaign in a new weight class."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 21, 2026</span>
                      <Link href="/nikhat-zareen-54kg-national-boxing-gold" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (21 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-21-2.webp" alt="India’s Young Archers Make a Big Statement with 14 Medals in Sharjah" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News Feature"}</span>
                    <h2 className={styles.cardTitle}>{"India’s Young Archers Make a Big Statement with 14 Medals in Sharjah"}</h2>
                    <p className={styles.cardExcerpt}>{"Nishtha Gupta and Devansh Singh lead India's medal rush in Sharjah as the young archers collect 14 medals, including eight gold, at the Asian Youth Championships."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 21, 2026</span>
                      <Link href="/india-14-medals-asian-youth-archery-championships" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (19 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-19-3.webp" alt="From a Fisherman’s Family to Khelo India Gold: Athul TM’s 10.74-Second Story" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"From a Fisherman’s Family to Khelo India Gold: Athul TM’s 10.74-Second Story"}</h2>
                    <p className={styles.cardExcerpt}>{"Kerala’s 17-year-old Athul TM won the Khelo India Youth Games 100m gold in 10.74 seconds, with support from the Sanju Samson Foundation. SOURCE • Rediff Sports Editorial note: Written as a short news explainer based on the linked reporting. Check for updates before publication."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 19, 2026</span>
                      <Link href="/athul-tm-khelo-india-youth-games-100m-gold" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (19 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-19-4.webp" alt="Punjab’s Guntas Kaur Sandhu Wins Two Golf Titles in One Championship" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Sports News"}</span>
                    <h2 className={styles.cardTitle}>{"Punjab’s Guntas Kaur Sandhu Wins Two Golf Titles in One Championship"}</h2>
                    <p className={styles.cardExcerpt}>{"Punjab golfer Guntas Kaur Sandhu won the Ladies and Category A titles at the Indian Golf Union All-India Ladies and Junior Girls’ Golf Championship in Kolar. SOURCE • IANS Editorial note: Written as a short news explainer based on the linked reporting. Check for updates before publication."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 19, 2026</span>
                      <Link href="/guntas-kaur-sandhu-double-title-indian-golf-championship" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (18 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-18-5.webp" alt="Representatives at the Indian Pickleball Association Junior Nationals event in Ahmedabad." fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"New-Generation Sport"}</span>
                    <h2 className={styles.cardTitle}>{"Pickleball Is Finding Its Next Generation in India — 556 Entries Tell the Story"}</h2>
                    <p className={styles.cardExcerpt}>{"Ahmedabad’s IPA Junior Nationals drew 556 entries across U-12 to U-18 categories, highlighting the growing reach of competitive pickleball in India."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 18, 2026</span>
                      <Link href="/india-junior-pickleball-nationals-ahmedabad-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (18 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-2026-12-18-6.webp" alt="Young footballers compete during a school-level football match at the SGFI championship." fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Youth Football"}</span>
                    <h2 className={styles.cardTitle}>{"Kerala’s Shock Exit Makes the SGFI School Football Knockouts Wide Open"}</h2>
                    <p className={styles.cardExcerpt}>{"Jharkhand stunned defending champions Keralam at the 70th SGFI U-19 National School Football Championship as eight teams advanced to the quarter-finals."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 18, 2026</span>
                      <Link href="/sgfi-u19-school-football-kerala-exit-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (17 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-17-dec-2026-b.webp" alt="Illustrative sports editorial photograph for INDIAN SPORTS • KHELO INDIA YOUTH GAMES SOURCE & EDITORIAL NOTE News On AIR – Maharashtra leads Khelo India Youth Games medal tally Medal figures reflect reporting published on 17 December 2026. Standings are live and may change as later events finish." fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Indian Sports"}</span>
                    <h2 className={styles.cardTitle}>{"Khelo India Youth Games 2026: Maharashtra Leads Medal Race as Haryana’s Boxers Make a Big Push"}</h2>
                    <p className={styles.cardExcerpt}>{"Maharashtra led the Khelo India Youth Games medal table after Day 6, while Haryana won 11 boxing golds and Telangana claimed women's basketball gold."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 17, 2026</span>
                      <Link href="/khelo-india-youth-games-2026-day-6-medal-table-haryana-boxing" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (17 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-17-dec-2026-a.webp" alt="Illustrative sports editorial photograph for WOMEN’S CRICKET SOURCE & EDITORIAL NOTE PTI via The Week – India defeat South Africa by 80 runs Figures are from the completed first ODI on 16 December 2026. The second ODI is scheduled for 19 December; verify the official fixture before updating." fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Women’s Cricket"}</span>
                    <h2 className={styles.cardTitle}>{"WOMEN’S CRICKET Harmanpreet Kaur’s 110 Leads India to 80-Run Win in Women’s ODI Series Opener"}</h2>
                    <p className={styles.cardExcerpt}>{"Harmanpreet Kaur scored 110 as India beat South Africa by 80 runs in the first women's ODI at Paarl, taking a 1-0 series lead."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 17, 2026</span>
                      <Link href="/india-women-south-africa-1st-odi-harmanpreet-110-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (16 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-16-dec-2026-b.webp" alt="Amdavad 2030 Gets a Major Boost as Five More Sports Join Commonwealth Games Programme" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Multi-sport"}</span>
                    <h2 className={styles.cardTitle}>{"Amdavad 2030 Gets a Major Boost as Five More Sports Join Commonwealth Games Programme"}</h2>
                    <p className={styles.cardExcerpt}>{"Archery, badminton, shooting, squash and wrestling join the Amdavad 2030 Commonwealth Games programme, taking confirmed sports to 13."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 16, 2026</span>
                      <Link href="/amdavad-2030-commonwealth-games-five-sports-confirmed" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (16 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-16-dec-2026-a.webp" alt="At Just 10, Nyra Sharma Reaches India’s National Shooting Championship" fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Shooting"}</span>
                    <h2 className={styles.cardTitle}>{"At Just 10, Nyra Sharma Reaches India’s National Shooting Championship"}</h2>
                    <p className={styles.cardExcerpt}>{"Delhi’s Nyra Sharma, aged 10 years and six months, becomes the youngest shooter to compete at India’s 69th National Shooting Championship in Pune."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 16, 2026</span>
                      <Link href="/nyra-sharma-youngest-indian-shooter-national-championship" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (15 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-15-dec-2026-b.webp" alt="Cricket fast bowler in a blue training jersey preparing with the ball at a practice ground; illustrative AI-generated sports image." fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"IPL"}</span>
                    <h2 className={styles.cardTitle}>{"Matheesha Pathirana’s ₹28 Crore IPL Record: Why His Actual Fee Is Capped at ₹18 Crore"}</h2>
                    <p className={styles.cardExcerpt}>{"Mumbai Indians bought Matheesha Pathirana for a record ₹28 crore at the IPL 2027 auction, but the overseas mini-auction rule caps his fee at ₹18 crore."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 15, 2026</span>
                      <Link href="/matheesha-pathirana-28-crore-ipl-auction-18-crore-fee-cap" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (15 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image src="/banners/tiger365playid-com-15-dec-2026-a.webp" alt="Two women wrestlers competing in a close grappling exchange on an indoor wrestling mat; illustrative AI-generated image." fill className={styles.cardImage} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" priority />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Wrestling"}</span>
                    <h2 className={styles.cardTitle}>{"Vinesh Phogat’s Comeback Bid Hits a Setback After Defeat to Kajal at Haryana Trials"}</h2>
                    <p className={styles.cardExcerpt}>{"Vinesh Phogat beat Babli 10-0 but was pinned by Kajal in the 55kg category at Haryana trials, ending her route to the Senior Nationals."}</p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 15, 2026</span>
                      <Link href="/vinesh-phogat-kajal-haryana-wrestling-trials-december-16-2026" className={styles.readMoreBtn}>Show More →</Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (14 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-14-dec-2026.webp"
                      alt="Reader comparing a dated online result archive with source information on a laptop; illustrative image."
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Search & Publishing"}</span>
                    <h2 className={styles.cardTitle}>
                      {"Searching “Matka” Online? How to Read Result Archives Without Confusing Them With Predictions"}
                    </h2>
                    <p className={styles.cardExcerpt}>
                      {"Searching Matka online? Learn how to distinguish dated result archives from predictions, verify source notes and avoid misleading guaranteed-outcome claims."}
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 14, 2026</span>
                      <Link href="/matka-search-guide-read-result-archives-verify-updates" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (13 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-13-dec-2026.webp"
                      alt="Customer scanning a QR code to make a digital payment at a small shop; illustrative image."
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Digital Payments"}</span>
                    <h2 className={styles.cardTitle}>
                      {"RBI’s New Cyber Directions: 4 Things to Know About Digital Payment Security"}
                    </h2>
                    <p className={styles.cardExcerpt}>
                      {"The RBI issued cyber-resilience and digital payment security directions for non-bank payment operators on 5 November 2026. Read the key points and timelines."}
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 13, 2026</span>
                      <Link href="/rbi-digital-payment-security-cyber-resilience-directions-2026" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (7 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-07-dec-2026.webp"
                      alt="Young women cricketers in blue celebrating together under stadium lights; illustrative image."
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Women’s Cricket / Youth Cricket"}</span>
                    <h2 className={styles.cardTitle}>
                      {"India U-19 Women Sweep England 5–0: Uma Kashvi Leads a Perfect Series Finish"}
                    </h2>
                    <p className={styles.cardExcerpt}>
                      {"India U-19 women beat England by seven wickets in Surat to complete a 5–0 T20 series sweep. Uma Kashvi starred with 3/9."}
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 7, 2026</span>
                      <Link href="/india-u19-women-england-5-0-sweep-uma-kashvi-surat-2026" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (6 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-06-dec-2026-b.webp"
                      alt="Young women cricketers in blue uniforms celebrating together on a cricket field; illustrative image."
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Women’s Cricket / U-19 Cricket"}</span>
                    <h2 className={styles.cardTitle}>
                      {"India U-19 Women Complete 5–0 T20 Sweep Against England"}
                    </h2>
                    <p className={styles.cardExcerpt}>
                      {"India U-19 women beat England by seven wickets in Surat to complete a 5–0 T20 series sweep. Uma Kashvi starred with 3/9."}
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 6, 2026</span>
                      <Link href="/india-u19-women-england-5-0-t20-series-sweep-2026" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card (6 December 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-06-dec-2026-a.webp"
                      alt="Illustrative Indian sports leadership scene with a medal, hockey stick and ball in a stadium."
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>{"Indian Sports News"}</span>
                    <h2 className={styles.cardTitle}>
                      {"Indian Sport Gets New Leadership: Gagan Narang Takes Charge at IOA, RP Singh Leads Hockey India"}
                    </h2>
                    <p className={styles.cardExcerpt}>
                      {"Gagan Narang is the new IOA President and RP Singh will lead Hockey India for 2026–2030. Here are the key facts and what Indian sports fans should watch."}
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 6, 2026</span>
                      <Link href="/gagan-narang-ioa-president-rp-singh-hockey-india-2026" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card 5 (Latest - 5 Dec 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-05-dec-2026.webp"
                      alt="File photograph of cyber police officers during a separate cybercrime operation"
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>Cyber Fraud Case Study</span>
                    <h2 className={styles.cardTitle}>
                      A ₹10 Hotel Booking Fee Became a ₹1.58 Lakh Loss: The Fake Customer-Care Trap
                    </h2>
                    <p className={styles.cardExcerpt}>
                      A Delhi Police case explains how a fake hotel contact number and a ₹10 booking request allegedly led to a ₹1.58 lakh card fraud. Learn how to verify numbers safely.
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: December 5, 2026</span>
                      <Link href="/fake-hotel-booking-number-10-rupee-scam-delhi-police" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card 4 (29 Nov 2026) */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-29-nov-2026.webp"
                      alt="Indian professional reviewing digital compliance information on a laptop"
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>Daily Editorial</span>
                    <h2 className={styles.cardTitle}>
                      India&apos;s Online Gaming Law: What the 2026 Rules Mean for Digital Information Websites
                    </h2>
                    <p className={styles.cardExcerpt}>
                      India&apos;s online gaming law prohibits online money games and related advertising and facilitation. Here&apos;s a concise guide to the framework for digital publishers.
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: November 29, 2026</span>
                      <Link href="/india-online-gaming-law-2026-digital-information-websites" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card 3 */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/tiger365playid-com-26-nov-2026.webp"
                      alt="Cybersecurity analyst reviewing a critical alert on a computer monitor"
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>Editorial Article</span>
                    <h2 className={styles.cardTitle}>
                      CERT-In Flags Payment Workflow Abuse and AI-Assisted Cyberattacks: What Organisations Should Know
                    </h2>
                    <p className={styles.cardExcerpt}>
                      A 20 November CERT-In advisory warned of attacks abusing business payment and disbursement workflows, alongside AI-assisted cyber threats.
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Published: November 26, 2026</span>
                      <Link href="/cert-in-advisory-payment-workflow-abuse-ai-cyberattacks-november-2026" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card 2 */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/football_banner.jpg"
                      alt="India Football Friendlies vs Brazil, Uruguay and Panama"
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>Football News</span>
                    <h2 className={styles.cardTitle}>
                      India Football Braces for Historic Run Against Brazil, Uruguay and Panama
                    </h2>
                    <p className={styles.cardExcerpt}>
                      Indian football is preparing for an extraordinary international window, with the national team set to face Panama, five-time FIFA World Cup winners Brazil and two-time champions Uruguay over the coming weeks...
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Last updated: September 4, 2026</span>
                      <Link href="/india-football-team-squad-brazil-uruguay-panama-friendlies-2026/" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>

                {/* Blog Card 1 */}
                <div className={styles.blogCard}>
                  <div className={styles.cardImageWrapper}>
                    <Image
                      src="/banners/cricket-winners-banner.png"
                      alt="Women's Cricket World Cup Winners List"
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      priority
                    />
                  </div>
                  <div className={styles.cardContent}>
                    <span className={styles.cardTag}>Cricket Guide</span>
                    <h2 className={styles.cardTitle}>
                      Women's Cricket World Cup Winners List (1973–2025): All ODI & T20 Champions
                    </h2>
                    <p className={styles.cardExcerpt}>
                      Two facts stand out in the history of the women's game. India won their first-ever World Cup in November 2025, defeating South Africa by 52 runs in Navi Mumbai. In turn, Australia reclaimed the Women's T20 title...
                    </p>
                    <div className={styles.cardFooter}>
                      <span className={styles.cardDate}>Last updated: July 10, 2026</span>
                      <Link href="/womens-cricket-world-cup-winners-list/" className={styles.readMoreBtn}>
                        Show More →
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <Footer />
        </div>
      </div>
    </div>
  );
}
