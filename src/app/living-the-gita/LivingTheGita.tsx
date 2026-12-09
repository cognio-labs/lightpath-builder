"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Flower2,
  GraduationCap,
  Landmark,
  MonitorPlay,
  Users,
  Globe2,
  MapPin,
  Download,
  Presentation,
} from "lucide-react";
import { DonationForm } from "@/components/donation/DonationForm";
import styles from "./living-the-gita.module.css";

const vision = [
  {
    icon: BookOpen,
    title: "Gita Learning for All",
    text: "Practical and value-based learning programs for all age groups.",
  },
  {
    icon: Users,
    title: "Youth & Community Programs",
    text: "Empowering the next generation with timeless wisdom and positive values.",
  },
  {
    icon: MonitorPlay,
    title: "Digital Reach Every Home",
    text: "Bringing Gita knowledge to every home through online content, courses and community initiatives.",
  },
  {
    icon: Landmark,
    title: "Stronger Society",
    text: "Building a more compassionate, conscious and harmonious world.",
  },
];

const initiatives = [
  {
    image: "/images/living-the-moment/learning-sessions.jpg",
    title: "GITA LEARNING SESSIONS",
    text: "Conducting sessions, workshops and study circles for all age groups across cities and villages.",
    metrics: [["25,000+", "People Reached"], ["120+", "Cities & Villages"]],
  },
  {
    image: "/images/living-the-moment/books-resources.jpg",
    title: "BOOKS & LEARNING RESOURCES",
    text: "Creating and distributing books, study material and digital content in simple and practical formats.",
    metrics: [["1,00,000+", "Books Distributed"], ["500+", "Digital Resources"]],
  },
  {
    image: "/images/living-the-moment/youth-outreach.jpg",
    title: "YOUTH OUTREACH",
    text: "Special programs for students and young professionals to build a positive mindset and value-based living.",
    metrics: [["10,000+", "Students Engaged"], ["200+", "Workshops Conducted"]],
  },
  {
    image: "/images/living-the-moment/digital-reach.jpg",
    title: "DIGITAL REACH & COMMUNITY EVENTS",
    text: "Expanding our online content, community initiatives and awareness programs to reach every home.",
    metrics: [["5,00,000+", "Online Viewers"], ["300+", "Community Events"]],
  },
];

const impact = [
  { icon: Users, number: "1,00,000+", label: "People Reached", detail: "through sessions and events" },
  { icon: BookOpen, number: "500+", label: "Learning Sessions", detail: "across India" },
  { icon: GraduationCap, number: "50,000+", label: "Youth Impacted", detail: "through special programs" },
  { icon: Globe2, number: "100+", label: "Cities & Communities", detail: "with ongoing initiatives" },
];

const stories = [
  {
    image: "/images/uploads/2025/09/sneha.webp",
    quote: "The Gita sessions have given me clarity and practical guidance for everyday life. I feel more calm and positive in facing challenges.",
    name: "A Community Member",
  },
  {
    image: "/images/uploads/2025/09/akhilesh.webp",
    quote: "The teachings have helped me stay focused and build a positive mindset. It's relevant and very practical for today's generation.",
    name: "A Young Learner",
  },
  {
    image: "/images/uploads/2025/09/guruji-1.webp",
    quote: "This movement is creating a real change in society. More people are discovering the practical wisdom of the Gita and living better lives.",
    name: "A Supporter",
  },
];

const faqs = [
  {
    q: "How will my donation be used?",
    a: "Your contribution supports Gita learning sessions, educational resources, youth outreach, digital content and community initiatives.",
  },
  {
    q: "Can I make a one-time contribution?",
    a: "Yes. Choose a preset or custom amount and complete your one-time contribution through secure Razorpay Checkout.",
  },
  {
    q: "Will I receive a receipt?",
    a: "Payment confirmation is provided through the payment page. For a formal donation receipt, contact the team with your payment details.",
  },
  {
    q: "Is my donation eligible for tax benefits?",
    a: "Please check the payment page or contact the team for the current tax benefit details before contributing.",
  },
  {
    q: "Is my payment information secure?",
    a: "The contribution button takes you to our Razorpay payment page, where payment details are handled by Razorpay.",
  },
  {
    q: "Can I choose a specific initiative to support?",
    a: "Please contact the movement team if you would like to discuss support for a particular initiative.",
  },
  {
    q: "Will I get updates on the impact?",
    a: "You can follow the movement through its community channels and contact the team for updates about supported initiatives.",
  },
  {
    q: "How can I support in other ways?",
    a: "Share the movement, attend a learning session, volunteer or help bring these programs to your community.",
  },
];

export default function LivingTheGita() {
  return (
    <div className={`${styles.page} gita-page`}>
      {/* 1. HERO SECTION — Selectable Text + Copyable Clean Auditorium Photo */}
      <section
        id="top"
        className="relative w-full overflow-hidden text-white bg-[#2E0907]"
        aria-label="Living the Gita Movement Banner"
      >
        {/* Desktop Right-side Clean Photo (copyable/downloadable) */}
        <div className="hidden md:block absolute inset-y-0 right-0 w-[60%] lg:w-[62%] z-0">
          <img
            src="/images/prachar-prasar-auditorium.png"
            alt="Sadguru Sakshi Shree addressing a massive audience at the Living the Gita Movement auditorium"
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 35%" }}
            loading="eager"
            fetchPriority="high"
            className="block"
          />
          <div
            className="absolute inset-y-0 left-0 w-[34%] pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, #2E0907 0%, rgba(46,9,7,0.85) 36%, rgba(46,9,7,0.32) 72%, transparent 100%)",
            }}
          />
        </div>

        {/* Left Text Content (selectable & copyable) */}
        <div className="relative z-10 max-w-[1320px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="w-full md:w-[46%] lg:w-[45%] flex flex-col items-start text-left space-y-4 select-text">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] text-[#E6BC6A] uppercase">
              TIMELESS WISDOM | STRONGER SOCIETY | BRIGHTER TOMORROW
            </p>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[48px] font-extrabold leading-[1.08] tracking-wide text-[#F7D78A] uppercase">
              Living The Gita
              <br />
              Movement
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] text-[#FFF3DE]/95 leading-relaxed font-normal max-w-[520px]">
              <strong className="text-[#F7D78A] font-semibold">Help the Gita reach every home</strong>, your contribution helps us take practical Gita wisdom, learning programs and community
              initiatives to millions of people across India and beyond.
            </p>

            {/* Decorative Gold Line */}
            <div className="w-56 h-[1px] bg-gradient-to-r from-[#E6BC6A]/80 via-[#E6BC6A]/40 to-transparent my-1" />

            <div className="pt-1 flex flex-wrap items-center gap-3">
              <a
                href="#gita-contribution"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-[#F7C951] hover:bg-[#FFDC73] text-[#4A0F13] font-extrabold text-xs sm:text-sm tracking-wider uppercase shadow-lg shadow-black/30 transition-all duration-200 hover:-translate-y-0.5"
                aria-label="Donate Now to Living the Gita Movement"
              >
                <span>DONATE NOW</span>
                <ArrowRight size={17} aria-hidden="true" />
              </a>
              <a
                href="/volunteer"
                className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/30 backdrop-blur-sm font-bold text-xs sm:text-sm tracking-wider uppercase transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>JOIN OUR VOLUNTEER</span>
              </a>
            </div>
          </div>
        </div>

        {/* Mobile Photo (below text with smooth top blend) */}
        <div className="w-full md:hidden relative z-10">
          <div
            className="absolute inset-x-0 top-0 h-12 pointer-events-none z-10"
            style={{
              background: "linear-gradient(to bottom, #2E0907 0%, transparent 100%)",
            }}
          />
          <img
            src="/images/prachar-prasar-auditorium.png"
            alt="Sadguru Sakshi Shree addressing a massive audience at the Living the Gita Movement auditorium"
            className="w-full h-auto object-cover block"
          />
        </div>
      </section>

      {/* 2. OUR VISION */}
      <section className={styles.vision} id="vision">
        <div className={styles.container}>
          <div className={styles.visionGrid}>
            <div className={styles.visionIntro}>
              <span className={styles.eyebrow}>OUR VISION</span>
              <h2>
                A MOVEMENT FOR<br />A BRIGHTER TOMORROW
              </h2>
              <p>
                The Living the Gita Movement is dedicated to making the wisdom of the Gita practical, accessible and relevant for every individual, family and community. Through learning sessions, educational resources, youth programs and digital initiatives, we aim to create a more conscious, compassionate and value-driven society.
              </p>
              <a className={styles.smallOutline} href="#initiatives">
                LEARN MORE <ArrowRight size={15} />
              </a>
            </div>

            <div className={styles.visionCards}>
              {vision.map(({ icon: Icon, title, text }) => (
                <article className={styles.visionCard} key={title}>
                  <div className={styles.visionIconWrap}>
                    <Icon aria-hidden="true" size={26} />
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.pillars} aria-labelledby="pillars-title">
        <div className={styles.container}>
          <div className={styles.pillarsHeading}>
            <span>THE 3 PILLARS OF</span>
            <h2 id="pillars-title">LIVING THE GITA MOVEMENT</h2>
            <p>FROM KNOWLEDGE <ArrowRight size={15} /> PRACTICE <ArrowRight size={15} /> COMMUNITY</p>
          </div>
          <div className={styles.pillarGrid}>
            {[
              ["/images/living-the-moment/pillar-knowledge-books.jpg?v=2", "01 · KNOWLEDGE", "LIFE-CHANGING MAHA MANTRAS", "Discover the timeless wisdom of the Gita and learn how to live it every day.", "#initiatives", BookOpen],
              ["/images/living-the-moment/pillar-practice-meditation.jpg?v=2", "02 · PRACTICE", "SAKSHI SADHANA", "Go beyond reading the Gita and experience its wisdom in life.", "#vision", Flower2],
              ["/images/living-the-moment/pillar-community-circle.jpg?v=2", "03 · COMMUNITY", "GITA CIRCLE", "Learn, discuss, practise and grow together with a community of like-minded seekers.", "#initiatives", Users],
            ].map(([image, label, title, text, href, Icon]) => {
              const PillarIcon = Icon as typeof BookOpen;
              return <article className={styles.pillarCard} key={String(label)}>
                <img src={String(image)} alt={String(title)} loading="lazy" />
                <div className={styles.pillarIcon}><PillarIcon size={25} /></div>
                <span>{String(label)}</span><h3>{String(title)}</h3><p>{String(text)}</p>
                <a href={String(href)}>EXPLORE <ArrowRight size={16} /></a>
              </article>;
            })}
          </div>
        </div>
      </section>

      {/* 3. YOUR SUPPORT CREATES REAL IMPACT + MAKE A DIFFERENCE TODAY */}
      <section className={styles.support} id="donate">
        <div className={styles.container}>
          <div className={styles.supportGrid}>
            {/* Left Column: Impact Card with Audience Background */}
            <article className={styles.supportImpactCard}>
              <div className={styles.supportImpactContent}>
                <span className={styles.supportEyebrow}>YOUR SUPPORT</span>
                <h2 className={styles.supportHeading}>
                  CREATES<br />REAL IMPACT
                </h2>
                <p className={styles.supportText}>
                  Your contribution helps us conduct Gita learning sessions, create educational resources, reach youth and communities, and take this timeless wisdom to every corner of society.
                </p>
                <div className={styles.supportQuoteCard}>
                  <span className={styles.supportQuoteMark}>“</span>
                  <blockquote>
                    When a child is well nourished, their mind can learn, their heart can dream and their future can be brighter.
                  </blockquote>
                  <cite>- Sadguru Sakshi Shree</cite>
                </div>
                <a
                  className={styles.supportDonateBtn}
                  href="#gita-contribution"
                >
                  DONATE NOW <ArrowRight size={18} />
                </a>
              </div>
            </article>

            <DonationForm
              id="gita-contribution"
              title="Make a Contribution"
              subtitle="Choose an amount and help take the practical wisdom of the Gita to every home."
              sewa="gita"
              trustMessage="Support Timeless Wisdom"
            />
          </div>
        </div>
      </section>

      {/* 4. WHERE YOUR DONATION GOES */}
      <section className={styles.initiatives} id="initiatives">
        <div className={styles.container}>
          <div className={styles.sectionTitle}>
            <h2>WHERE YOUR DONATION GOES</h2>
            <p>Your support enables multiple initiatives that take Gita wisdom to individuals and communities.</p>
          </div>
          <div className={styles.initiativeGrid}>
            {initiatives.map((item, index) => (
              <article className={styles.initiativeCard} key={item.title}>
                <div className={styles.initiativeImage}>
                  <img src={item.image} alt={item.title} loading="lazy" />
                </div>
                <div className={styles.initiativeBody}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <div className={styles.initiativeMetrics}>
                    {item.metrics.map(([number, label], metricIndex) => (
                      <span key={label}>{metricIndex === 0 ? <Users size={20} /> : index === 0 ? <MapPin size={20} /> : index === 1 ? <Download size={20} /> : index === 2 ? <Presentation size={20} /> : <Globe2 size={20} />}<b>{number}</b><small>{label}</small></span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <a className={styles.initiativesDonate} href="#gita-contribution">DONATE NOW <ArrowRight size={19} /></a>
        </div>
      </section>

      {/* 5. OUR IMPACT SO FAR */}
      <section className={styles.impact} id="impact">
        <div className={styles.container}>
          <div className={styles.sectionTitle}>
            <h2>OUR IMPACT SO FAR</h2>
            <p>With the support of thousands of well-wishers, the Living the Gita Movement has already touched many lives.</p>
          </div>
          <div className={styles.impactCardWrap}>
            <div className={styles.impactGrid}>
              {impact.map(({ icon: Icon, number, label, detail }) => (
                <article className={styles.impactCard} key={label}>
                  <Icon aria-hidden="true" size={36} />
                  <div>
                    <strong>{number}</strong>
                    <span>{label}</span>
                    <small>{detail}</small>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. HEARTFELT STORIES */}
      <section className={styles.stories} id="stories">
        <div className={styles.container}>
          <div className={styles.sectionTitle}>
            <h2>HEARTFELT STORIES</h2>
            <p>Real experiences from people whose lives have been touched by the movement.</p>
          </div>
          <div className={styles.storyGrid}>
            {stories.map((story) => (
              <article className={styles.storyCard} key={story.name}>
                <img src={story.image} alt={story.name} loading="lazy" />
                <div>
                  <span className={styles.quoteMark}>“</span>
                  <blockquote>{story.quote}</blockquote>
                  <cite>- {story.name}</cite>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FREQUENTLY ASKED QUESTIONS */}
      <section className={styles.faq} id="faqs">
        <div className={styles.container}>
          <div className={styles.sectionTitle}>
            <h2>FREQUENTLY ASKED QUESTIONS</h2>
            <p>Find quick answers to common questions about donations.</p>
          </div>
          <div className={styles.faqGrid}>
            <div className={styles.faqCol}>
              {faqs.slice(0, 4).map(({ q, a }) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span>+</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
            <div className={styles.faqCol}>
              {faqs.slice(4, 8).map(({ q, a }) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span>+</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CALL-TO-ACTION BANNER */}
      <section className={styles.finalCta}>
        <div className={styles.container}>
          <h2>BE A PART OF A WISER, MORE AWARE WORLD</h2>
          <p>
            Your support helps spread the timeless wisdom of the Gita to more people,<br />
            more communities and every home.
          </p>
          <a className={styles.goldButton} href="#gita-contribution">
            MAKE YOUR CONTRIBUTION <ArrowRight size={18} />
          </a>
        </div>
      </section>
    </div>
  );
}
