import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Check, FileCheck2 } from "lucide-react";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata(
  "Selected Work",
  "Selected work in customer coordination, certification operations, CRM workflows, and team recognition.",
  "/portfolio",
);

const workflowSteps = [
  "Receive customer requests and clarify the next step",
  "Track required documents and open items in CRM",
  "Coordinate timelines with the customer, internal teams, and auditor",
  "Follow up through annual audit and certificate renewal activities",
];

export default function PortfolioPage() {
  return (
    <div className="portfolio-page space-y-16 pb-10 sm:space-y-20">
      <SectionHeading
        title="Selected Work"
        subtitle="A closer look at the coordination, tracking, and follow-through behind certification operations. Customer and commercially sensitive details are kept private."
      />

      <section className="case-study reveal">
        <div className="case-index">CASE STUDY <span>01</span></div>
        <div className="grid gap-9 lg:grid-cols-[.92fr_1.08fr]">
          <div>
            <p className="case-overline">CUSTOMER RELATIONSHIP MANAGEMENT · SGS THAILAND</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] text-[var(--ink)] sm:text-4xl">Keeping certification work on track.</h2>
            <p className="mt-5 leading-7 text-[var(--muted-ink)]">Customer requests, supporting documents, and audit dates often move at the same time. My role is to keep the status visible, follow up on what is still needed, and connect the right people to the next step.</p>
            <div className="mt-7 flex flex-wrap gap-2">
              {["Customer communication", "CRM tracking", "Document follow-up", "Audit coordination"].map((tag) => <span className="case-tag" key={tag}>{tag}</span>)}
            </div>
          </div>
          <div className="workflow-panel">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--forest)]">A dependable workflow</p>
            <ol className="mt-5 space-y-0">
              {workflowSteps.map((step, index) => (
                <li key={step} className="workflow-step">
                  <span className="workflow-dot">{String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <p className="mt-5 border-t border-[var(--line)] pt-4 text-xs leading-5 text-[var(--muted-ink)]">This is a summary of the coordination process, not a claim of an independently measured business result.</p>
          </div>
        </div>
      </section>

      <section className="case-study reveal">
        <div className="case-index">CASE STUDY <span>02</span></div>
        <div className="grid gap-9 lg:grid-cols-[.92fr_1.08fr]">
          <div>
            <p className="case-overline">TEAM PROJECT · 2023</p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-.04em] text-[var(--ink)] sm:text-4xl">CRM Auto Alert</h2>
            <p className="mt-5 leading-7 text-[var(--muted-ink)]">Fern helped design the CRM Auto Alert workflow and is named as a team member on SGS Thailand’s Certificate of Recognition for the Productivity Improvement Projects 2023.</p>
            <p className="mt-4 text-sm leading-6 text-[var(--muted-ink)]">The certificate verifies team recognition. It does not state the individual project scope or quantify impact, so no performance metric is claimed here.</p>
            <Link href="#crm-auto-alert" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--forest)] hover:text-[var(--ink)]">
              View supporting evidence <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
          <div className="recognition-panel flex flex-col justify-between gap-8">
            <div className="flex items-start gap-4">
              <span className="recognition-icon"><Check aria-hidden="true" size={21} /></span>
              <div>
                <p className="font-semibold text-[var(--ink)]">Team contribution recognised</p>
                <p className="mt-1 text-sm leading-6 text-[var(--muted-ink)]">Productivity Improvement Projects 2023 · SGS Thailand</p>
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-[var(--line)] pt-5">
              <span className="text-sm text-[var(--muted-ink)]">Evidence available below</span>
              <FileCheck2 aria-hidden="true" className="text-[var(--forest)]" size={20} />
            </div>
          </div>
        </div>
      </section>

      <section id="evidence" className="evidence-section scroll-mt-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="section-kicker section-kicker-dark"><span /> SUPPORTING EVIDENCE</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-.04em] text-[var(--ink)]">Recognition & credentials</h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[var(--muted-ink)]">Original certificate image shown as supplied. Names of other team members and the issuing manager remain visible on the document.</p>
        </div>
        <div className="mt-7 grid gap-5 lg:grid-cols-2">
        <article id="crm-auto-alert" className="evidence-card reveal scroll-mt-28">
          <div className="evidence-image-wrap">
            <Image
              src="/images/achievements/sgs-crm-auto-alert-recognition-2023.jpg"
              alt="SGS Certificate of Recognition for Productivity Improvement Projects 2023, CRM Auto Alert team"
              width={1380}
              height={960}
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--forest)]">Certificate of Recognition</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-.025em] text-[var(--ink)]">Productivity Improvement Projects 2023</h3>
              <p className="mt-2 text-sm text-[var(--muted-ink)]">Project: CRM Auto Alert · SGS (Thailand) Limited</p>
            </div>
            <a href="/images/achievements/sgs-crm-auto-alert-recognition-2023.jpg" target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-[var(--forest)] hover:text-[var(--ink)]">
              Open original image <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </article>
        <article id="top-crm" className="evidence-card reveal scroll-mt-28">
          <div className="evidence-image-wrap">
            <Image
              src="/images/achievements/sgs-top-crm-executive-2025.jpg"
              alt="SGS Top CRM Executive performance summary recognising Sukanya Kijjapalo for 2025"
              width={1284}
              height={958}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full object-contain"
            />
          </div>
          <div className="flex flex-col justify-between gap-5 p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--forest)]">Individual recognition · 2025</p>
              <h3 className="mt-3 text-xl font-semibold leading-snug tracking-[-.025em] text-[var(--ink)]">Top CRM Executive</h3>
              <p className="mt-2 text-sm text-[var(--muted-ink)]">SGS performance summary · Sukanya Kijjapalo</p>
            </div>
            <a href="/images/achievements/sgs-top-crm-executive-2025.jpg" target="_blank" rel="noreferrer" className="inline-flex min-h-11 w-fit items-center gap-2 font-semibold text-[var(--forest)] hover:text-[var(--ink)]">
              Open supporting image <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </div>
        </article>
        </div>
      </section>

      <section className="reveal flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-[var(--ink)] p-7 sm:flex-row sm:items-center sm:p-9">
        <div>
          <p className="section-kicker"><span /> NEXT STEP</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-.035em] text-white">Want to know more about my experience?</h2>
        </div>
        <Link href="/contact" className="home-button home-button-primary w-fit">Let’s connect <ArrowUpRight aria-hidden="true" size={16} /></Link>
      </section>
    </div>
  );
}
