import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, FileCheck2, Mail, Workflow } from "lucide-react";
import { profile } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  "Home",
  "Sukanya Kijjapalo (Fern) — CRM coordination, certification operations, and customer support.",
  "/",
);

const strengths = [
  {
    number: "01",
    title: "Customer coordination",
    detail: "Clear follow-up across customers, internal teams, and auditors.",
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    title: "Certification workflows",
    detail: "Document tracking and annual audit and renewal coordination.",
    icon: FileCheck2,
  },
  {
    number: "03",
    title: "CRM operations",
    detail: "Organised status, next steps, and timelines in CRM workflows.",
    icon: Workflow,
  },
];

export default function HomePage() {
  return (
    <div className="home-page space-y-20 pb-10 sm:space-y-28">
      <section className="home-hero reveal relative grid min-h-[620px] overflow-hidden rounded-[2rem] bg-[var(--ink)] lg:grid-cols-[1.08fr_.92fr]">
        <div className="hero-copy relative z-10 flex flex-col justify-center px-7 py-12 sm:px-12 lg:px-16 lg:py-16">
          <p className="section-kicker"><span /> CRM · CLIENT COORDINATION · OPERATIONS</p>
          <h1 className="mt-7 max-w-3xl text-5xl font-semibold leading-[1.06] tracking-[-.055em] text-white sm:text-6xl lg:text-[4.65rem]">
            Making complex work feel <em className="font-normal text-[var(--sage)]">well organised.</em>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-white/72 sm:text-lg">
            I’m {profile.fullName} ({profile.nickname}), a customer relationship and certification operations professional at SGS Thailand. I keep requests, documents, and timelines moving with care and clarity.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/portfolio" className="home-button home-button-primary">
              Explore selected work <ArrowRight aria-hidden="true" size={17} />
            </Link>
            <Link href="/resume" className="home-button home-button-quiet">
              View résumé <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <a href="#work" className="mt-14 inline-flex w-fit items-center gap-2 text-xs font-semibold uppercase tracking-[.18em] text-white/55 transition-colors hover:text-white">
            A little more about my work <ArrowDown aria-hidden="true" size={14} />
          </a>
        </div>

        <div className="hero-portrait relative min-h-[410px] lg:min-h-full">
          <Image
            src="/images/people/formal/fern-boardroom-professional.jpg"
            alt="Sukanya Kijjapalo at work"
            fill
            sizes="(min-width: 1024px) 44vw, 100vw"
            className="object-cover object-[center_32%]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--ink)]/75 via-[var(--ink)]/5 to-[var(--ink)]/10 lg:bg-gradient-to-r lg:from-[var(--ink)]/55 lg:via-transparent lg:to-transparent" />
          <div className="portrait-note absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-[var(--ink)]/45 p-4 text-white backdrop-blur-md sm:bottom-9 sm:left-9 sm:right-auto sm:min-w-64">
            <span className="block text-[.68rem] font-semibold uppercase tracking-[.2em] text-[var(--sage)]">Currently</span>
            <span className="mt-1 block text-sm font-medium">SGS Thailand · Since 2021</span>
          </div>
        </div>
      </section>

      <section id="work" className="scroll-mt-28">
        <div className="section-intro reveal">
          <p className="section-kicker section-kicker-dark"><span /> HOW I HELP</p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-.04em] text-[var(--ink)] sm:text-4xl">The details behind a dependable customer experience.</h2>
          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted-ink)]">My work brings people, information, and deadlines together—so customers know what happens next.</p>
        </div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {strengths.map(({ number, title, detail, icon: Icon }) => (
            <article key={number} className="strength-card reveal">
              <div className="flex items-center justify-between">
                <span className="strength-number">{number}</span>
                <Icon aria-hidden="true" className="text-[var(--forest)]" size={21} strokeWidth={1.6} />
              </div>
              <h3 className="mt-10 text-xl font-semibold tracking-[-.025em] text-[var(--ink)]">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-[var(--muted-ink)]">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="reveal proof-band grid gap-8 rounded-[1.75rem] p-7 sm:p-10 lg:grid-cols-2">
        <article>
          <p className="section-kicker"><span /> INDIVIDUAL RECOGNITION</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-.035em] text-white sm:text-3xl">Top CRM Executive · 2025</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">SGS performance summary recognising Fern’s Top CRM Executive result for 2025.</p>
          <Link href="/portfolio#top-crm" className="home-button home-button-outline mt-5 w-fit">
            View recognition <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </article>
        <article className="border-t border-white/15 pt-7 lg:border-l lg:border-t-0 lg:pl-9 lg:pt-0">
          <p className="section-kicker"><span /> RECOGNISED TEAM CONTRIBUTION</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-[-.035em] text-white sm:text-3xl">CRM Auto Alert · 2023</h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-white/70">Certificate of Recognition for Productivity Improvement Projects. Fern is named as one of the team members.</p>
          <Link href="/portfolio#crm-auto-alert" className="home-button home-button-outline mt-5 w-fit">
            See the certificate <ArrowUpRight aria-hidden="true" size={16} />
          </Link>
        </article>
      </section>

      <section className="reveal flex flex-col gap-6 border-t border-[var(--line)] pt-9 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-kicker section-kicker-dark"><span /> LET’S CONNECT</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[var(--ink)]">Good work starts with a clear conversation.</h2>
        </div>
        <Link href="/contact" className="home-button home-button-dark w-fit">
          <Mail aria-hidden="true" size={16} /> Get in touch <ArrowRight aria-hidden="true" size={16} />
        </Link>
      </section>
    </div>
  );
}
