import type { Metadata } from 'next'
import Link from 'next/link'
import {
  ArrowRight, FileText, Clock, Users,
  Check, PenTool, LayoutDashboard, ArrowUpRight, Receipt
} from 'lucide-react'
import { ModeToggle } from '@/components/mode-toggle'
import { LandingProfileDropdown } from '@/components/landing-profile-dropdown'
import { auth } from '@/auth'

export const metadata: Metadata = {
  title: 'Soloflow — Freelancer Billing, Time Ledger & Client Portal',
  description: 'Independent billing, time-tracking, and client portal for freelancers. Log billable hours, draft proposals, and settle GST invoices via Razorpay.',
  alternates: {
    canonical: '/',
  },
}

const capabilities = [
  {
    icon: Users,
    tag: '01 / CLIENTS',
    title: 'Client & Project Directory',
    desc: 'Keep contracts, billing contacts, GSTIN details, and project milestones in one structured record instead of scattered email threads.',
  },
  {
    icon: Clock,
    tag: '02 / TIME',
    title: 'Billable Time Ledger',
    desc: 'Log session hours against active projects with automatic hourly rate calculations ready to convert into invoice line items.',
  },
  {
    icon: Receipt,
    tag: '03 / BILLING',
    title: 'GST Invoices & Razorpay',
    desc: 'Generate clean PDF invoices with tax breakdowns and accept direct UPI, card, or netbanking settlements via Razorpay webhooks.',
  },
  {
    icon: PenTool,
    tag: '04 / PROPOSALS',
    title: 'Scoped Proposal Drafting',
    desc: 'Turn a short project brief into a structured scope of work, timeline, and milestone breakdown with streaming GPT-4o assistance.',
  },
]

const workflowSteps = [
  {
    step: '01',
    title: 'Scope & onboard the client',
    desc: 'Create a client record, draft a milestone proposal, and lock in your hourly or fixed project rate.',
  },
  {
    step: '02',
    title: 'Log billable work',
    desc: 'Track hours per deliverable. Unbilled time stays queued so nothing slips through at month-end.',
  },
  {
    step: '03',
    title: 'Issue & settle the invoice',
    desc: 'Convert logged hours into a GST-ready invoice. Clients pay online via Razorpay and status updates automatically.',
  },
]

const sampleInvoices = [
  { id: 'INV-2026-041', client: 'Kora Studio', project: 'Design System Audit', amount: '₹48,500', status: 'Paid', date: 'Nov 24' },
  { id: 'INV-2026-042', client: 'Verve Logistics', project: 'API Integration Sprint', amount: '₹72,000', status: 'Pending', date: 'Due Dec 02' },
  { id: 'INV-2026-043', client: 'Northstar Labs', project: 'Frontend Retainer', amount: '₹35,000', status: 'Draft', date: '18.5 hrs' },
]

export default async function LandingPage() {
  const session = await auth()

  return (
    <main className="min-h-screen bg-[var(--bg)] text-[var(--text-1)] selection:bg-[var(--primary)]/20 antialiased overflow-x-hidden">
      {/* 1. NAVIGATION */}
      <header className="sticky top-0 z-50 bg-[var(--bg)]/95 backdrop-blur-sm border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect x="1.5" y="1.5" width="25" height="25" rx="6" fill="var(--surface)" stroke="var(--border-hov)" strokeWidth="1.5" />
              <path d="M8 9.5H20M8 14H15.5M8 18.5H12" stroke="var(--text-1)" strokeWidth="2" strokeLinecap="round" />
              <circle cx="19" cy="18.5" r="2.5" fill="var(--primary)" />
            </svg>
            <span className="text-lg font-bold tracking-tight text-[var(--text-1)]">Soloflow</span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--text-2)]">
            <a href="#capabilities" className="hover:text-[var(--text-1)] transition-colors">Capabilities</a>
            <a href="#workflow" className="hover:text-[var(--text-1)] transition-colors">Workflow</a>
            <a href="#pricing" className="hover:text-[var(--text-1)] transition-colors">Pricing</a>
          </nav>

          <div className="flex items-center gap-3">
            <ModeToggle />
            {session?.user ? (
              <LandingProfileDropdown user={session.user} />
            ) : (
              <>
                <Link href="/login" className="hidden sm:inline-block text-sm font-medium text-[var(--text-2)] hover:text-[var(--text-1)] transition-colors px-2">
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="bg-[var(--primary)] hover:bg-[var(--primary-hov)] text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors inline-flex items-center gap-1.5"
                >
                  Open Workspace <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* 2. EDITORIAL HERO */}
      <section className="pt-16 pb-20 sm:pt-24 sm:pb-28 px-5 sm:px-8 border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          <div className="lg:col-span-6 space-y-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--primary)]">
              Freelancer Billing & Client Ledger
            </p>

            <h1 className="font-[family-name:var(--font-serif)] text-4xl sm:text-5xl lg:text-[58px] leading-[1.06] tracking-[-0.015em] text-[var(--text-1)]">
              Client billing, time logs, and proposals — <span className="italic text-[var(--primary)]">settled in one ledger.</span>
            </h1>

            <p className="text-base sm:text-lg text-[var(--text-2)] max-w-xl leading-relaxed">
              Built for independent developers, designers, and consultants. Track billable hours, draft scoped proposals, issue GST-ready PDF invoices, and collect Razorpay payments without juggling five subscriptions.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              {session?.user ? (
                <Link
                  href="/dashboard"
                  className="px-6 py-3 bg-[var(--primary)] hover:bg-[var(--primary-hov)] text-white rounded-lg font-medium text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" /> Go to Dashboard
                </Link>
              ) : (
                <Link
                  href="/register"
                  className="px-6 py-3 bg-[var(--primary)] hover:bg-[var(--primary-hov)] text-white rounded-lg font-medium text-sm transition-colors inline-flex items-center justify-center gap-2"
                >
                  Create Free Account <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              <a
                href="#workflow"
                className="px-6 py-3 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--border-hov)] text-[var(--text-1)] rounded-lg font-medium text-sm transition-colors inline-flex items-center justify-center gap-2"
              >
                See how it works
              </a>
            </div>

            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-mono text-[var(--text-3)]">
              <span>Next.js 15 + PostgreSQL</span>
              <span>·</span>
              <span>Razorpay Webhooks</span>
              <span>·</span>
              <span>GST PDF Export</span>
            </div>
          </div>

          {/* Realistic Studio Ledger Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[var(--border-hov)] bg-[var(--surface)] overflow-hidden shadow-lg">
              <div className="px-5 py-3.5 border-b border-[var(--border)] bg-[var(--surface-2)] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[var(--primary)]" />
                  <span className="font-mono text-xs font-medium text-[var(--text-1)]">ledger / november-2026</span>
                </div>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--primary-subtle)] text-[var(--primary)] border border-[var(--primary-border)]">
                  Razorpay Live
                </span>
              </div>

              <div className="p-5 space-y-5">
                {/* Summary Row */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                    <p className="text-[11px] font-mono uppercase text-[var(--text-3)]">Collected</p>
                    <p className="text-lg sm:text-xl font-bold font-mono text-[var(--text-1)] mt-1">₹1,42,500</p>
                  </div>
                  <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                    <p className="text-[11px] font-mono uppercase text-[var(--text-3)]">Outstanding</p>
                    <p className="text-lg sm:text-xl font-bold font-mono text-[var(--accent)] mt-1">₹72,000</p>
                  </div>
                  <div className="p-3.5 rounded-lg border border-[var(--border)] bg-[var(--bg)]">
                    <p className="text-[11px] font-mono uppercase text-[var(--text-3)]">Unbilled</p>
                    <p className="text-lg sm:text-xl font-bold font-mono text-[var(--text-1)] mt-1">18.5 hrs</p>
                  </div>
                </div>

                {/* Invoice Table */}
                <div className="rounded-lg border border-[var(--border)] overflow-hidden">
                  <div className="px-4 py-2.5 bg-[var(--surface-2)] border-b border-[var(--border)] flex items-center justify-between text-[11px] font-mono uppercase text-[var(--text-3)]">
                    <span>Recent Invoices</span>
                    <span>Settlement</span>
                  </div>
                  <div className="divide-y divide-[var(--border)] bg-[var(--bg)]">
                    {sampleInvoices.map((inv) => (
                      <div key={inv.id} className="px-4 py-3 flex items-center justify-between gap-3 text-sm">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs text-[var(--text-3)]">{inv.id}</span>
                            <span className="font-medium text-[var(--text-1)] truncate">{inv.client}</span>
                          </div>
                          <p className="text-xs text-[var(--text-3)] truncate mt-0.5">{inv.project} · {inv.date}</p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono font-semibold text-[var(--text-1)]">{inv.amount}</p>
                          <span
                            className={`inline-block font-mono text-[10px] px-1.5 py-0.5 rounded mt-0.5 ${
                              inv.status === 'Paid'
                                ? 'bg-[var(--primary-subtle)] text-[var(--primary)]'
                                : inv.status === 'Pending'
                                ? 'bg-amber-500/10 text-[var(--accent)]'
                                : 'bg-[var(--surface-2)] text-[var(--text-3)]'
                            }`}
                          >
                            {inv.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CAPABILITIES */}
      <section id="capabilities" className="py-20 px-5 sm:px-8 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--primary)] mb-2">Core Modules</p>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[var(--text-1)] tracking-tight">
              Everything you need to quote, track, and get paid.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="p-6 sm:p-7 rounded-xl border border-[var(--border)] bg-[var(--bg)] flex flex-col justify-between gap-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[var(--text-3)]">{item.tag}</span>
                  <item.icon className="w-5 h-5 text-[var(--primary)]" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-[var(--text-1)] mb-2">{item.title}</h3>
                  <p className="text-sm text-[var(--text-2)] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WORKFLOW */}
      <section id="workflow" className="py-20 px-5 sm:px-8 border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--primary)] mb-2">How It Works</p>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[var(--text-1)] tracking-tight">
              From project brief to settled payment in three steps.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workflowSteps.map((s) => (
              <div key={s.step} className="p-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] space-y-3">
                <span className="font-mono text-xs font-semibold text-[var(--primary)]">STEP {s.step}</span>
                <h3 className="text-lg font-semibold text-[var(--text-1)]">{s.title}</h3>
                <p className="text-sm text-[var(--text-2)] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PRICING */}
      <section id="pricing" className="py-20 px-5 sm:px-8 border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--primary)] mb-2">Pricing</p>
            <h2 className="font-[family-name:var(--font-serif)] text-3xl sm:text-4xl text-[var(--text-1)] tracking-tight">
              Simple plans for solo operators and small studios.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Starter */}
            <div className="p-7 rounded-xl border border-[var(--border)] bg-[var(--bg)] flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-1)]">Starter</h3>
                <div className="flex items-baseline gap-1 mt-3 mb-4">
                  <span className="text-3xl font-bold font-mono">₹0</span>
                  <span className="text-sm text-[var(--text-3)]">/month</span>
                </div>
                <p className="text-sm text-[var(--text-2)] pb-6 border-b border-[var(--border)]">
                  For independent freelancers managing their first recurring clients.
                </p>
                <ul className="space-y-3 my-6 text-sm text-[var(--text-2)]">
                  {['Up to 5 active clients', 'Unlimited PDF invoices', 'Time log tracking', 'Client portal access'].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--primary)] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/register"
                className="block w-full py-2.5 px-4 text-center rounded-lg border border-[var(--border-hov)] text-[var(--text-1)] font-medium text-sm hover:bg-[var(--surface-2)] transition-colors"
              >
                Start Free
              </Link>
            </div>

            {/* Pro */}
            <div className="p-7 rounded-xl border-2 border-[var(--primary)] bg-[var(--bg)] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-[var(--text-1)]">Studio</h3>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[var(--primary-subtle)] text-[var(--primary)]">
                    Recommended
                  </span>
                </div>
                <div className="flex items-baseline gap-1 mt-3 mb-4">
                  <span className="text-3xl font-bold font-mono">₹499</span>
                  <span className="text-sm text-[var(--text-3)]">/month</span>
                </div>
                <p className="text-sm text-[var(--text-2)] pb-6 border-b border-[var(--border)]">
                  Full billing automation, GPT-4o proposals, and Razorpay settlements.
                </p>
                <ul className="space-y-3 my-6 text-sm text-[var(--text-2)]">
                  {['Unlimited clients & projects', 'Streaming GPT-4o proposals', 'Razorpay payment links', 'GST breakdown & analytics'].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--primary)] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/register"
                className="block w-full py-2.5 px-4 text-center rounded-lg bg-[var(--primary)] hover:bg-[var(--primary-hov)] text-white font-medium text-sm transition-colors"
              >
                Start 14-Day Trial
              </Link>
            </div>

            {/* Agency */}
            <div className="p-7 rounded-xl border border-[var(--border)] bg-[var(--bg)] flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold text-[var(--text-1)]">Agency</h3>
                <div className="flex items-baseline gap-1 mt-3 mb-4">
                  <span className="text-3xl font-bold font-mono">₹1,499</span>
                  <span className="text-sm text-[var(--text-3)]">/month</span>
                </div>
                <p className="text-sm text-[var(--text-2)] pb-6 border-b border-[var(--border)]">
                  Shared workspaces and custom invoice branding for small teams.
                </p>
                <ul className="space-y-3 my-6 text-sm text-[var(--text-2)]">
                  {['Everything in Studio', 'Multi-seat team access', 'Custom invoice branding', 'Priority support'].map((f) => (
                    <li key={f} className="flex items-center gap-2.5">
                      <Check className="w-4 h-4 text-[var(--primary)] shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/register"
                className="block w-full py-2.5 px-4 text-center rounded-lg border border-[var(--border-hov)] text-[var(--text-1)] font-medium text-sm hover:bg-[var(--surface-2)] transition-colors"
              >
                Create Agency Workspace
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FOOTER */}
      <footer className="bg-[var(--bg)] py-12 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <span className="text-base font-bold tracking-tight text-[var(--text-1)]">Soloflow</span>
            <span className="text-xs font-mono text-[var(--text-3)]">· Client & Billing Ledger</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-2)]">
            <Link href="/login" className="hover:text-[var(--text-1)] transition-colors">Sign in</Link>
            <Link href="/register" className="hover:text-[var(--text-1)] transition-colors">Register</Link>
            <a
              href="https://github.com/dev-x-mohit/soloflow"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-1)] transition-colors"
            >
              GitHub <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </main>
  )
}
