import Link from "next/link";
import type { Metadata } from "next";
import LandingHeader from "./components/LandingHeader";

export const metadata: Metadata = {
  metadataBase: new URL("https://kuvlo.io"),
  title: "Field Service Software for Owner-Operators | Kuvlo",
  description:
    "Schedule jobs, manage customers, create professional invoices, and collect payments with simple field service software built for owner-operators.",
  alternates: { canonical: "/" },
  keywords: [
    "field service software",
    "field service software for small business",
    "job scheduling software",
    "service business invoicing software",
    "owner operator business software",
  ],
  openGraph: {
    type: "website",
    url: "https://kuvlo.io",
    siteName: "Kuvlo",
    title: "Run Every Job From One Simple App | Kuvlo",
    description:
      "Schedule work, manage customers, create invoices, and collect payments—free for up to five clients.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Run Every Job From One Simple App | Kuvlo",
    description:
      "Simple scheduling, customer management, invoicing, and payments for owner-operated service businesses.",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Kuvlo",
  url: "https://kuvlo.io",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "Field service software for owner-operators to schedule jobs, manage customers, create invoices, and collect payments.",
  offers: [
    {
      "@type": "Offer",
      name: "Free",
      price: "0",
      priceCurrency: "USD",
      description: "All core tools for up to five clients.",
    },
    {
      "@type": "Offer",
      name: "Kuvlo Pro",
      price: "29",
      priceCurrency: "USD",
      description: "Unlimited clients and full access to Kuvlo.",
    },
  ],
  featureList: [
    "Job scheduling",
    "Customer management",
    "Professional invoicing",
    "Online payment links",
  ],
};

const FEATURES = [
  {
    visual: "schedule",
    eyebrow: "Scheduling",
    title: "Know where the work is",
    description: "Plan upcoming jobs, track their status, and keep your day moving without juggling calendars and notes.",
  },
  {
    visual: "contacts",
    eyebrow: "Contacts",
    title: "Keep every customer close",
    description: "Store names, phone numbers, addresses, and job details together, ready whenever you need them in the field.",
  },
  {
    visual: "invoice",
    eyebrow: "Invoicing",
    title: "Send an invoice with a Pay Now button",
    description: "Create a professional invoice and give customers a direct way to pay through your preferred payment provider.",
  },
  {
    visual: "billing",
    eyebrow: "Payments",
    title: "Make it easier for customers to pay",
    description: "Connect a Stripe, PayPal, Venmo, or Lemon Squeezy payment link and move from completed work to payment with fewer steps.",
  },
];

const PLANS = [
  {
    name: "Free",
    tagline: "For getting started",
    price: "$0",
    period: "forever",
    features: [
      "Up to 5 clients",
      "Job scheduling and customer records",
      "Professional invoices",
      "Pay Now button on every invoice",
    ],
    cta: "Start free",
    href: "/auth?mode=signup&utm_campaign=signup&utm_content=pricing_free",
    featured: false,
  },
  {
    name: "Kuvlo Pro",
    tagline: "Unlimited clients, full access",
    price: "$29",
    period: "/month",
    features: [
      "Unlimited clients",
      "Everything in Free",
      "Keep all your existing jobs, clients, and invoices",
      "Cancel anytime from your billing page",
    ],
    cta: "Start free, upgrade when ready",
    href: "/auth?mode=signup&utm_campaign=signup&utm_content=pricing_pro",
    featured: true,
  },
];

function FeaturePreview({ type }: { type: string }) {
  if (type === "schedule") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400"><span>Today&apos;s schedule</span><span>3 jobs</span></div>
        {[
          ["8:30", "HVAC maintenance", "Confirmed"],
          ["11:00", "Kitchen repair", "In progress"],
          ["2:30", "Estimate visit", "Scheduled"],
        ].map(([time, job, status], index) => (
          <div key={job} className="grid grid-cols-[44px_1fr_auto] items-center gap-3 rounded-lg border border-white/10 bg-slate-950/80 p-3 text-xs">
            <span className="font-semibold text-sky-300">{time}</span><span className="text-slate-200">{job}</span>
            <span className={index === 1 ? "text-amber-300" : "text-emerald-300"}>{status}</span>
          </div>
        ))}
      </div>
    );
  }

  if (type === "contacts") {
    return (
      <div className="space-y-3">
        <div className="rounded-lg border border-white/10 bg-slate-950/80 p-4">
          <div className="flex items-start justify-between">
            <div><p className="font-semibold text-white">Jordan&apos;s Coffee</p><p className="mt-1 text-xs text-slate-400">Primary contact · Jordan Lee</p></div>
            <span className="rounded-full bg-sky-400/15 px-2 py-1 text-[10px] font-bold text-sky-300">CUSTOMER</span>
          </div>
          <div className="mt-4 grid gap-2 text-xs text-slate-300 sm:grid-cols-2">
            <p>☎ (555) 014-2280</p><p>✉ jordan@example.com</p><p className="sm:col-span-2">⌖ 225 Market Street, Raleigh, NC</p>
          </div>
        </div>
        <div className="flex gap-2"><span className="rounded-md bg-sky-400 px-3 py-2 text-[11px] font-bold text-slate-950">Schedule job</span><span className="rounded-md border border-white/10 px-3 py-2 text-[11px] text-slate-300">View history</span></div>
      </div>
    );
  }

  if (type === "invoice") {
    return (
      <div className="rounded-lg border border-white/10 bg-slate-950/80 p-4 text-xs">
        <div className="flex justify-between border-b border-white/10 pb-3"><div><p className="text-base font-bold text-white">INVOICE</p><p className="text-slate-500">#INV-1042</p></div><div className="text-right"><p className="text-slate-400">Amount due</p><p className="text-lg font-bold text-white">$485.00</p></div></div>
        <div className="grid grid-cols-[1fr_auto] gap-y-3 py-4 text-slate-300"><span>Service call</span><span>$125.00</span><span>Parts &amp; installation</span><span>$360.00</span></div>
        <div className="flex items-center justify-between border-t border-white/10 pt-3"><span className="rounded-full bg-emerald-400/15 px-2 py-1 font-bold text-emerald-300">READY TO PAY</span><span className="rounded-md bg-gradient-to-r from-cyan-300 to-sky-400 px-3 py-2 font-bold text-slate-950">Pay now</span></div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2 text-center">
        {[["Outstanding", "$1,240"], ["Paid", "$3,860"], ["This month", "$5,100"]].map(([label, value]) => (
          <div key={label} className="rounded-lg border border-white/10 bg-slate-950/80 p-3"><p className="text-[10px] text-slate-500">{label}</p><p className="mt-1 text-sm font-bold text-white">{value}</p></div>
        ))}
      </div>
      <div className="rounded-lg border border-white/10 bg-slate-950/80 p-4">
        <div className="mb-3 flex items-end justify-between text-xs"><span className="text-slate-400">Monthly revenue</span><span className="font-semibold text-emerald-300">+18%</span></div>
        <div className="flex h-20 items-end gap-2">{[35, 52, 44, 68, 57, 82, 72, 94].map((height, index) => <span key={index} className="flex-1 rounded-t bg-sky-400/80" style={{ height: `${height}%` }} />)}</div>
      </div>
    </div>
  );
}

function HeroProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-r from-cyan-400/20 to-violet-500/20 blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/15 bg-[#0b1729]/95 p-3 shadow-2xl shadow-black/40 sm:p-5">
        <div className="flex items-center justify-between border-b border-white/10 pb-4">
          <div>
            <p className="text-xs font-semibold text-slate-400">Today&apos;s route</p>
            <p className="mt-1 font-bold text-white">Three jobs, one clear view</p>
          </div>
          <span className="rounded-full bg-emerald-400/15 px-3 py-1.5 text-xs font-bold text-emerald-300">3 jobs</span>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-2">
            {[
              ["8:30", "HVAC maintenance", "Jordan’s Coffee", "Done"],
              ["11:00", "Kitchen repair", "Maya Williams", "In progress"],
              ["2:30", "Estimate visit", "Oak Street Studio", "Scheduled"],
            ].map(([time, job, customer, status], index) => (
              <div key={job} className="grid grid-cols-[42px_1fr] gap-3 rounded-xl border border-white/10 bg-slate-950/70 p-3 text-left">
                <span className="text-xs font-bold text-cyan-300">{time}</span>
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-xs font-bold text-white sm:text-sm">{job}</p>
                    <span className={index === 1 ? "text-[10px] font-semibold text-amber-300" : "text-[10px] font-semibold text-emerald-300"}>{status}</span>
                  </div>
                  <p className="mt-1 truncate text-[11px] text-slate-400">{customer}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col rounded-xl border border-white/10 bg-slate-950/70 p-4 text-left">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-sky-300">Invoice</span>
              <span className="rounded-full bg-emerald-400/15 px-2 py-1 text-[10px] font-bold text-emerald-300">Paid</span>
            </div>
            <p className="mt-4 text-xs text-slate-400">Jordan’s Coffee</p>
            <p className="mt-1 text-3xl font-black text-white">$485</p>
            <div className="my-4 h-px bg-white/10" />
            <div className="space-y-2 text-xs text-slate-400">
              <p className="flex justify-between"><span>Service call</span><span className="text-slate-200">$125</span></p>
              <p className="flex justify-between"><span>Parts</span><span className="text-slate-200">$360</span></p>
            </div>
            <div className="mt-auto pt-5">
              <div className="rounded-lg bg-gradient-to-r from-cyan-300 to-sky-400 px-3 py-2.5 text-center text-xs font-black text-slate-950">Payment received</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#07111f] text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
      />
      <LandingHeader />

      <main>
        <section className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20 lg:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.28),_transparent_45%),radial-gradient(circle_at_80%_20%,_rgba(139,92,246,0.3),_transparent_38%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
            <div className="text-center lg:text-left">
              <p className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-cyan-300 sm:text-sm">Field service software for owner-operators</p>
              <h1 className="text-4xl font-black tracking-tight sm:text-6xl lg:text-7xl">Run every job from <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-400 bg-clip-text text-transparent">one simple app.</span></h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl lg:mx-0">
                Schedule work, manage customers, create invoices, and collect payments—wherever the day takes you.
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Link href="/auth?mode=signup&utm_campaign=signup&utm_content=homepage_hero" className="w-full rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-7 py-4 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110 sm:w-auto">
                Start free
              </Link>
                <a href="#product-tour" className="w-full rounded-full border border-white/20 px-7 py-3.5 text-sm font-bold transition hover:bg-white/10 sm:w-auto">See how it works</a>
              </div>
              <p className="mt-4 text-sm font-medium text-cyan-100/80">All core tools free for up to 5 clients.</p>

              <ul className="mt-7 grid grid-cols-2 gap-3 text-left text-sm font-semibold text-slate-200" aria-label="Core Kuvlo features">
                {["Job scheduling", "Customer records", "Professional invoices", "Online payments"].map((feature) => (
                  <li key={feature} className="flex items-center gap-2"><span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-xs text-emerald-300">✓</span>{feature}</li>
                ))}
              </ul>
            </div>

            <HeroProductPreview />
          </div>
        </section>

        <section id="product-tour" className="scroll-mt-20 border-y border-white/10 bg-white/[0.04] px-4 py-7 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-4 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:items-center">
            {["Schedule the job", "Complete the work", "Send the invoice", "Get paid"].map((step, index) => (
              <div key={step} className="contents">
                <div className="rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-bold text-slate-100"><span className="mr-2 text-cyan-300">{index + 1}</span>{step}</div>
                {index < 3 ? <span className="hidden text-cyan-300 sm:block">→</span> : null}
              </div>
            ))}
          </div>
        </section>

        <section id="features" className="scroll-mt-20 bg-gradient-to-b from-white/[0.04] to-transparent px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">See Kuvlo in action</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">The essentials, ready when you are</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
            {FEATURES.map((feature) => (
              <article key={feature.title} className="rounded-2xl border border-white/10 bg-[#0b1729]/90 p-4 shadow-xl shadow-black/20 sm:p-7">
                <div className="mb-6 rounded-xl border border-white/10 bg-slate-900 p-4 shadow-2xl shadow-black/20">
                  <div className="mb-4 flex gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400/70" /><span className="h-2 w-2 rounded-full bg-amber-400/70" /><span className="h-2 w-2 rounded-full bg-emerald-400/70" /></div>
                  <FeaturePreview type={feature.visual} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">{feature.eyebrow}</p>
                <h3 className="mt-3 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{feature.description}</p>
              </article>
            ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="scroll-mt-20 border-y border-white/10 bg-white/[0.04] px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-3xl"><p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Built for businesses in motion</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">See how Kuvlo fits your work</h2></div>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {[
                ["Handyman businesses", "Organize repair visits, customer details, invoices, and payments.", "/solutions/handyman-business-software"],
                ["Cleaning businesses", "Keep cleaning jobs, client information, and billing in one place.", "/solutions/cleaning-business-software"],
                ["Mobile service businesses", "Carry the customer-to-payment workflow wherever the work takes you.", "/solutions/mobile-service-business-software"],
              ].map(([title, description, href]) => (
                <Link key={href} href={href} className="group rounded-2xl border border-white/10 bg-[#0b1729] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40">
                  <h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-7 text-slate-400">{description}</p><p className="mt-5 text-sm font-bold text-cyan-300">Explore this solution <span className="transition group-hover:translate-x-1">→</span></p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="why-kuvlo" className="scroll-mt-20 px-4 py-16 sm:px-6 sm:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Made for the way you work</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Built for the person doing the work—and running the business.</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-400">
                Kuvlo is designed for one-person and independent service businesses that need useful tools without a complicated system to manage.
              </p>
            </div>
            <div className="rounded-2xl border border-violet-400/25 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 p-6 sm:p-8">
              <p className="text-2xl font-semibold leading-9">Everything you need to move a customer from booked to paid, without the bloat of enterprise software.</p>
              <p className="mt-5 text-cyan-200">Start free with your first five clients.</p>
            </div>
          </div>
        </section>

        <section id="pricing" className="scroll-mt-20 border-t border-white/10 bg-white/[0.04] px-4 py-16 sm:px-6 sm:py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300">Pricing</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Simple pricing. No surprises.</h2>
              <p className="mt-4 text-lg text-slate-400">Start free. Upgrade only when your business outgrows five clients.</p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {PLANS.map((plan) => (
                <article
                  key={plan.name}
                  className={
                    plan.featured
                      ? "relative flex flex-col rounded-2xl border border-cyan-300/50 bg-gradient-to-br from-cyan-400/10 to-violet-500/15 p-7 shadow-2xl shadow-cyan-500/10 sm:p-8"
                      : "flex flex-col rounded-2xl border border-white/10 bg-[#0b1729] p-7 sm:p-8"
                  }
                >
                  {plan.featured ? (
                    <span className="absolute -top-3 left-7 rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-3 py-1 text-xs font-black text-slate-950">For a growing business</span>
                  ) : null}
                  <h3 className="text-xl font-bold">{plan.name}</h3>
                  <p className="mt-1 text-sm text-slate-400">{plan.tagline}</p>
                  <p className="mt-6 flex items-end gap-1">
                    <span className="text-5xl font-black tracking-tight">{plan.price}</span>
                    <span className="pb-1.5 text-slate-400">{plan.period}</span>
                  </p>
                  <ul className="mt-7 space-y-3 text-sm text-slate-200">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-xs text-emerald-300">✓</span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.href}
                    className={
                      plan.featured
                        ? "mt-8 rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-6 py-3.5 text-center text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/25 transition hover:brightness-110"
                        : "mt-8 rounded-full border border-white/20 px-6 py-3.5 text-center text-sm font-bold transition hover:bg-white/10"
                    }
                  >
                    {plan.cta}
                  </Link>
                </article>
              ))}
            </div>

            <p className="mt-8 text-center text-sm text-slate-400">No credit card required to start. Payments are handled securely by Polar.</p>
          </div>
        </section>

        <section className="border-t border-white/10 px-6 py-20 text-center">
          <div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-500 px-5 py-10 text-slate-950 shadow-2xl shadow-cyan-500/20 sm:px-8 sm:py-12">
            <h2 className="text-3xl font-bold tracking-tight">Your next job belongs in Kuvlo.</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-slate-800">Get organized, invoice professionally, and make it easier to get paid. Start with up to five clients free.</p>
            <Link href="/auth?mode=signup&utm_campaign=signup&utm_content=homepage_final" className="mt-8 inline-flex rounded-full bg-slate-950 px-7 py-3.5 text-sm font-bold text-white transition hover:bg-slate-800">
              Start your free plan
            </Link>
          </div>
        </section>
      </main>

      <footer className="px-6 py-8 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} Kuvlo. Simple field service operations. <Link className="ml-3 hover:text-cyan-300" href="/privacy">Privacy</Link> <Link className="ml-3 hover:text-cyan-300" href="/terms">Terms</Link>
      </footer>
    </div>
  );
}
