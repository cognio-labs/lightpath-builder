import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowRight,
  BarChart3,
  CalendarDays,
  Clapperboard,
  ClipboardList,
  Globe2,
  Mail,
  Megaphone,
  Monitor,
  ShieldCheck,
  Target,
  Video,
} from "lucide-react";
import { DonationForm } from "@/components/donation/DonationForm";
import styles from "./prachar-prasar.module.css";

export const metadata: Metadata = {
  title: "Prachar-Prasar Sewa | Science Divine Foundation",
  description: "Help take the teachings of Sadguru Sakshi Shree to every home through digital campaigns, creative content and nationwide outreach.",
  alternates: { canonical: "/prachar-prasar-sewa" },
  openGraph: {
    title: "Prachar-Prasar Sewa | Science Divine Foundation",
    description: "Help take the light of wisdom to every home.",
    url: "/prachar-prasar-sewa",
    images: ["/images/living-the-moment/digital-reach.jpg"],
  },
};

const uses = [
  {
    letter: "A",
    icon: Megaphone,
    title: "Digital Marketing & Online Promotion",
    description: "Promote Gurujis teachings and Science Divine programs across digital platforms.",
    points: [
      "Facebook and Instagram campaigns",
      "YouTube video and channel promotion",
      "Google search and display campaigns",
      "Targeted outreach for courses, workshops and retreats",
    ],
    tone: "saffron",
  },
  {
    letter: "B",
    icon: Clapperboard,
    title: "Creative Content & Video Production",
    description: "Create clear, engaging content that communicates the essence of Gurujis teachings.",
    points: [
      "Posters, banners and campaign creatives",
      "Pravachan and meditation video editing",
      "Short-form videos, reels and learning content",
      "Subtitles and regional-language adaptations",
    ],
    tone: "rose",
  },
  {
    letter: "C",
    icon: CalendarDays,
    title: "Promotion of Upcoming Programs & Events",
    description: "Help more people discover and take part in Science Divine programs.",
    points: [
      "Meditation sessions, workshops and courses",
      "Awareness for special events and gatherings",
      "Registration and seat-booking campaigns",
      "Communication before, during and after programs",
    ],
    tone: "lavender",
  },
  {
    letter: "D",
    icon: Globe2,
    title: "Nationwide Outreach & Awareness",
    description: "Take the message of Science Divine beyond its existing audience.",
    points: [
      "Reach new audiences in cities and regions",
      "City-specific and region-specific campaigns",
      "Local awareness and promotional initiatives",
      "Communication for people from different backgrounds",
    ],
    tone: "sage",
  },
  {
    letter: "E",
    icon: Monitor,
    title: "Website & Digital Communication",
    description: "Improve the digital platforms through which people discover and connect with Science Divine.",
    points: [
      "Program landing pages and registration pages",
      "Online visibility and search improvements",
      "Audience engagement and digital communication",
      "Reliable infrastructure for outreach campaigns",
    ],
    tone: "blue",
  },
];

const stages = [
  {
    icon: Megaphone,
    label: "Before the program",
    title: "Create awareness",
    text: "Introduce upcoming programs through digital campaigns, promotional videos, social posts, targeted advertisements and online communication.",
    tone: "peach",
  },
  {
    icon: Video,
    label: "During the program",
    title: "Build engagement",
    text: "Where feasible, share program updates, photographs, videos and important messages so more people can connect with the experience.",
    tone: "lavender",
  },
  {
    icon: Globe2,
    label: "After the program",
    title: "Extend the reach",
    text: "Edit and share meaningful moments, teaching highlights and knowledge-based content so the message keeps travelling.",
    tone: "sage",
  },
];

const impactPoints = [
  "Reach new audiences through digital platforms.",
  "Make more people aware of meditation programs and workshops.",
  "Share Gurujis teachings through videos and educational content.",
  "Promote Science Divine initiatives across different cities.",
  "Build stronger online communities around awareness and self-discovery.",
  "Make important programs more visible and accessible to the public.",
];

const accountability = [
  { icon: ClipboardList, title: "Keep clear records", text: "Maintain records of contributions received." },
  { icon: BarChart3, title: "Track activity", text: "Track expenditure across promotion and outreach." },
  { icon: Target, title: "Monitor reach", text: "Review campaign performance and audience reach." },
  { icon: Mail, title: "Share updates", text: "Share periodic updates on supported activities." },
];

const questions = [
  ["What is Prachar-Prasar Sewa?", "Prachar-Prasar Sewa is a Science Divine Foundation initiative to share Sadguru Sakshi Shree Ji’s teachings and promote the Foundation’s programs through online and nationwide outreach."],
  ["How will my contribution be used?", "Your contribution will support activities such as digital promotion, content creation, video production, event awareness, website improvements and outreach campaigns."],
  ["Can I make a small contribution?", "Yes. Contributions of every size are valuable. Choose an amount that works for you."],
  ["Can I contribute regularly?", "You can make another contribution whenever you choose. Automatic monthly payments are not currently enabled for this initiative."],
  ["Can I help without making a financial contribution?", "Yes. You can also contribute through volunteering, content creation, digital marketing, design, video editing, communication and other relevant skills."],
  ["How can I know about the impact of my contribution?", "Science Divine aims to share periodic updates about promotional activities, campaigns and outreach supported through this initiative."],
];

function SectionHeading({ eyebrow, title, children, mark }: { eyebrow: string; title: string; children?: ReactNode; mark?: ReactNode }) {
  return (
    <header className={styles.sectionHeading}>
      {mark && <div className={styles.headingMark}>{mark}</div>}
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2>{title}</h2>
      {children && <p className={styles.sectionIntro}>{children}</p>}
    </header>
  );
}

export default function PracharPrasarSewaPage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.heroBadge}><Megaphone size={15} /> PRACHAR-PRASAR SEWA</p>
          <p className={styles.heroKicker}>A flagship initiative of Science Divine Foundation</p>
          <h1>Help take the light of wisdom <em>to every home</em></h1>
          <p className={styles.heroLead}>Be a part of spreading the teachings of Sadguru Sakshi Shree Ji and bringing awareness, meditation and self-discovery to people across India and beyond.</p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="#contribution">Contribute to Prachar-Prasar Sewa <ArrowRight size={17} /></Link>
            <a className={styles.textLink} href="#why-it-matters">Why this sewa matters <ArrowDownRight size={15} /></a>
          </div>
          <div className={styles.heroNote}><span className={styles.noteMark}>✦</span><p>Every program, teaching and message can transform a life. Your support helps carry it beyond the walls of our centres and into more homes.</p></div>
        </div>
        <div className={styles.heroVisual} aria-label="Social media platforms for sharing the teachings">
          <div className={styles.visualGlow} aria-hidden="true" />
          <div className={styles.visualOrbit} aria-hidden="true" />
          <div className={styles.visualCore}>
            <span>PRACHAR · PRASAR</span>
            <strong>Wisdom<br />for every home</strong>
            <small>One message, many platforms</small>
          </div>
          <div className={`${styles.socialNode} ${styles.youtubeNode}`} aria-label="YouTube">
            <span className={`${styles.socialMark} ${styles.youtubeMark}`}><svg viewBox="0 0 32 24" aria-hidden="true"><path d="M31.3 3.8a4 4 0 0 0-2.8-2.8C26 .3 16 .3 16 .3S6 .3 3.5 1A4 4 0 0 0 .7 3.8 41 41 0 0 0 0 12a41 41 0 0 0 .7 8.2 4 4 0 0 0 2.8 2.8c2.5.7 12.5.7 12.5.7s10 0 12.5-.7a4 4 0 0 0 2.8-2.8A41 41 0 0 0 32 12a41 41 0 0 0-.7-8.2Z" /><path className={styles.playGlyph} d="m13 17.2 8-5.2-8-5.2v10.4Z" /></svg></span>
            <span>YouTube</span>
          </div>
          <div className={`${styles.socialNode} ${styles.instagramNode}`} aria-label="Instagram">
            <span className={`${styles.socialMark} ${styles.instagramMark}`}><svg viewBox="0 0 36 36" aria-hidden="true"><rect x="3" y="3" width="30" height="30" rx="9" /><circle cx="18" cy="18" r="7" /><circle className={styles.instagramDot} cx="27" cy="9.5" r="1.8" /></svg></span>
            <span>Instagram</span>
          </div>
          <div className={`${styles.socialNode} ${styles.facebookNode}`} aria-label="Facebook">
            <span className={`${styles.socialMark} ${styles.facebookMark}`}><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="18" /><path d="M20.8 31V19.5h3.9l.6-4.5h-4.5v-2.9c0-1.3.4-2.2 2.3-2.2h2.4v-4A31 31 0 0 0 22 5.7c-3.5 0-5.9 2.1-5.9 6.1V15h-4v4.5h4V31h4.7Z" /></svg></span>
            <span>Facebook</span>
          </div>
          <div className={`${styles.socialNode} ${styles.googleNode}`} aria-label="Google Ads">
            <span className={`${styles.socialMark} ${styles.googleMark}`}><svg viewBox="0 0 36 36" aria-hidden="true"><path d="M12 4.8a7 7 0 0 1 12.1 0l10.2 17.7a7 7 0 0 1-12.1 7L12 11.8a7 7 0 0 1 0-7Z" /><path d="M24.1 4.8a7 7 0 0 0-12.1 0L1.8 22.5a7 7 0 0 0 12.1 7L24.1 11.8a7 7 0 0 0 0-7Z" /><circle cx="7.8" cy="26" r="6.5" /></svg></span>
            <span>Google Ads</span>
          </div>
        </div>
      </section>

      <section id="why-it-matters" className={styles.whySection}>
        <div className={styles.whyCopy}>
          <p className={styles.eyebrow}>WHY PRACHAR-PRASAR SEWA MATTERS</p>
          <h2>A meaningful message can change how a person sees life.</h2>
          <p>Every day, people are searching for answers, peace, clarity and a deeper understanding of themselves. Through the teachings of Sadguru Sakshi Shree Ji, Science Divine aims to make the wisdom of meditation, awareness and self-discovery accessible to more people.</p>
          <p>Reaching them takes consistent communication: digital promotion, creative content, program awareness and outreach. Prachar-Prasar Sewa helps bring the Foundation’s initiatives to people who may not yet know about them.</p>
        </div>
        <figure className={styles.whyImage}>
          <Image src="/images/volunteer/prachar-prasar-seva-hd.webp" alt="Community members receiving learning materials through a Science Divine outreach initiative" fill sizes="(max-width: 800px) 100vw, 40vw" />
          <figcaption><span>Reach more people</span><span>Share what helps</span></figcaption>
        </figure>
      </section>

      <section className={styles.usesSection}>
        <div className={styles.sectionWrap}>
          <SectionHeading eyebrow="WHERE WILL YOUR CONTRIBUTION BE USED?" title="Help the message travel further">
            Your support strengthens the communication and outreach activities of Science Divine Foundation.
          </SectionHeading>
          <div className={styles.useGrid}>
            {uses.map(({ letter, icon: Icon, title, description, points, tone }) => (
              <article className={`${styles.useCard} ${styles[tone]}`} key={letter}>
                <div className={styles.useTop}><span className={styles.useLetter}>{letter}</span><span className={styles.useIcon}><Icon size={25} strokeWidth={1.8} /></span></div>
                <h3>{title}</h3>
                <p className={styles.useDescription}>{description}</p>
                <ul>{points.map(point => <li key={point}><span aria-hidden="true">✦</span>{point}</li>)}</ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.stagesSection}>
        <div className={styles.sectionWrap}>
          <SectionHeading eyebrow="A MESSAGE THAT KEEPS MOVING" title="From first announcement to lasting reach">
            We support the full journey of a program, so its most meaningful ideas can continue to reach people.
          </SectionHeading>
          <div className={styles.stageGrid}>
            {stages.map(({ icon: Icon, label, title, text, tone }, index) => (
              <article className={`${styles.stageCard} ${styles[tone]}`} key={label}>
                <div className={styles.stageIcon}><Icon size={25} strokeWidth={1.8} /></div>
                <p className={styles.stageLabel}>{label}</p>
                <h3>{title}</h3>
                <p className={styles.stageText}>{text}</p>
                {index < stages.length - 1 && <ArrowRight className={styles.stageArrow} size={22} aria-hidden="true" />}
              </article>
            ))}
          </div>
          <p className={styles.stageFootnote}>The goal is not just to promote an event. It is to help its message reach many more lives.</p>
        </div>
      </section>

      <section className={styles.contributionSection}>
        <div className={styles.impactCopy}>
          <p className={styles.eyebrow}>YOUR CONTRIBUTION CAN HELP CREATE A WIDER IMPACT</p>
          <h2>Make wisdom easier to find and share.</h2>
          <p>Every contribution supports the larger mission of spreading awareness and making Gurujis teachings accessible to more people.</p>
          <ul className={styles.impactList}>{impactPoints.map(point => <li key={point}><span>✓</span>{point}</li>)}</ul>
          <p className={styles.impactClosing}>Together, we can help the message travel further.</p>
        </div>
        <div className={styles.donationColumn}>
          <div className={styles.donationIntro}>
            <p className={styles.eyebrow}>BECOME A PART OF THIS SEWA</p>
            <h2>Share the message with more homes.</h2>
            <p>You do not need to be present at every program to help its message reach others. Every contribution and every skill can be part of this effort.</p>
          </div>
          <DonationForm
            id="contribution"
            sewa="prachar"
            title="Choose your contribution"
            subtitle="Every contribution counts. Select an amount or enter your own."
            trustMessage="Spread the Message"
          />
          <p className={styles.skillNote}>You can also offer your time, creative skills, marketing expertise or other relevant services.</p>
        </div>
      </section>

      <section className={styles.accountabilitySection}>
        <div className={styles.sectionWrap}>
          <SectionHeading
            eyebrow="YOUR TRUST MATTERS"
            title="Transparency & accountability"
            mark={<ShieldCheck size={34} strokeWidth={1.7} />}
          >
            We believe every contribution comes with trust and responsibility. Contributions will be used thoughtfully for communication, promotion and outreach activities.
          </SectionHeading>
          <div className={styles.accountabilityGrid}>
            {accountability.map(({ icon: Icon, title, text }) => (
              <article className={styles.accountabilityCard} key={title}><span className={styles.accountabilityIcon}><Icon size={25} strokeWidth={1.8} /></span><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
          <p className={styles.trustLine}>Your trust inspires this sewa. Transparency helps us honour it.</p>
        </div>
      </section>

      <section className={styles.faqSection}>
        <div className={styles.faqLayout}>
          <div className={styles.faqHeading}>
            <p className={styles.eyebrow}>GOOD TO KNOW</p>
            <h2>Frequently asked questions</h2>
            <p>More about how Prachar-Prasar Sewa works and how you can take part.</p>
            <Link href="#contribution">Make a contribution <ArrowRight size={16} /></Link>
          </div>
          <div className={styles.faqList}>
            {questions.map(([question, answer]) => (
              <details key={question} className={styles.faqItem}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.closingSection}>
        <Image src="/images/living-the-moment/digital-reach.jpg" alt="A digital teaching reaching a viewer at home" fill sizes="100vw" />
        <div className={styles.closingShade} />
        <div className={styles.closingContent}>
          <p className={styles.eyebrow}>SCIENCE DIVINE FOUNDATION</p>
          <h2>Let us take this message further.</h2>
          <p>A message of wisdom should not remain limited to a few people or a few places. Help us reach more homes and connect more hearts with awareness, meditation and self-discovery.</p>
          <Link className={styles.primaryButton} href="#contribution">Support Prachar-Prasar Sewa <ArrowRight size={17} /></Link>
        </div>
        <div className={styles.closingSignature}><span>Your contribution.</span><span>Our collective sewa.</span><strong>A message that reaches further.</strong></div>
      </section>
    </main>
  );
}
