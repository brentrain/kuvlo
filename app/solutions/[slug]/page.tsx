import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LandingHeader from "../../components/LandingHeader";

type Solution = {
  name: string;
  audience: string;
  title: string;
  description: string;
  promise: string;
  jobs: string[];
  problems: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
};

const SOLUTIONS: Record<string, Solution> = {
  "handyman-business-software": {
    name: "Handyman business software",
    audience: "For independent handymen and home-repair professionals",
    title: "Keep every handyman job organized—from first call to final payment.",
    description: "Kuvlo brings your schedule, customer details, job status, invoices, and payment links together in one straightforward workspace.",
    promise: "Spend less time piecing together calendars, notes, and invoice apps—and more time finishing paid work.",
    jobs: ["Drywall repair", "Faucet installation", "Deck maintenance"],
    problems: [
      { title: "A schedule you can trust", text: "See upcoming repair visits, appointment times, and job status before you head to the next address." },
      { title: "Customer details stay with the work", text: "Keep names, phone numbers, service addresses, and job information together instead of searching old texts." },
      { title: "Invoice while the job is fresh", text: "Create a professional invoice and give the customer a direct payment option before the paperwork piles up." },
    ],
    faqs: [
      { question: "Is Kuvlo suitable for a one-person handyman business?", answer: "Yes. Kuvlo is designed for owner-operators who need the core workflow without a complicated dispatch or enterprise system." },
      { question: "Can I use Kuvlo for free?", answer: "Yes. Every core tool is available for up to five clients. Kuvlo Pro is available when you need unlimited clients." },
      { question: "Can customers pay from an invoice?", answer: "You can add your preferred Stripe, PayPal, Venmo, or Lemon Squeezy payment link so customers have a direct way to pay." },
    ],
  },
  "cleaning-business-software": {
    name: "Cleaning business software",
    audience: "For independent residential and commercial cleaners",
    title: "Organize cleaning jobs, clients, and invoices without the paperwork pile.",
    description: "Kuvlo gives independent cleaners one simple place to schedule work, keep customer details, send invoices, and track payments.",
    promise: "Open the day knowing where you are going, who you are cleaning for, and which invoices still need attention.",
    jobs: ["Residential cleaning", "Move-out cleaning", "Office cleaning"],
    problems: [
      { title: "Keep the week visible", text: "Plan upcoming cleans and check each job’s status from one schedule rather than scattered calendars and messages." },
      { title: "Remember the customer details", text: "Store contact information, service addresses, and job notes where they are easy to reach before every visit." },
      { title: "Move from clean to paid", text: "Send a clear invoice with a direct payment option as soon as the work is complete." },
    ],
    faqs: [
      { question: "Is Kuvlo made for solo cleaning businesses?", answer: "Yes. Kuvlo focuses on the essential workflow an independent cleaner needs without adding a large-team management system." },
      { question: "Does Kuvlo support residential and commercial clients?", answer: "Yes. You can store customer contact and service-address details for either type of client and connect them to scheduled jobs and invoices." },
      { question: "How much does Kuvlo cost?", answer: "The core workflow is free for up to five clients. Kuvlo Pro provides unlimited clients for $29 per month." },
    ],
  },
  "mobile-service-business-software": {
    name: "Mobile service business software",
    audience: "For owner-operated businesses that work at customer locations",
    title: "Run your mobile service business wherever the next job takes you.",
    description: "Schedule appointments, carry customer details, create invoices, and make payment easier from one field-ready workspace.",
    promise: "Kuvlo keeps the customer-to-payment workflow together while you keep the business moving.",
    jobs: ["Mobile detailing", "Equipment repair", "On-site maintenance"],
    problems: [
      { title: "Know what comes next", text: "Keep appointment times and job statuses visible so the day does not depend on a paper notebook or memory." },
      { title: "Take customer information with you", text: "Reach contact details, addresses, and job information whenever you are working away from a desk." },
      { title: "Close the loop in the field", text: "Create the invoice after the work and provide a straightforward path to payment." },
    ],
    faqs: [
      { question: "What types of mobile service businesses can use Kuvlo?", answer: "Kuvlo fits independent businesses that schedule work at customer locations, including mobile detailers, repair specialists, maintenance providers, and similar owner-operators." },
      { question: "Do I need to install complicated software?", answer: "No. Kuvlo is a web application designed to keep the core field-service workflow straightforward and accessible." },
      { question: "Can I try the complete workflow before paying?", answer: "Yes. You can use the core scheduling, customer, invoicing, and payment-link tools with up to five clients for free." },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(SOLUTIONS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const solution = SOLUTIONS[slug];
  if (!solution) return {};
  return {
    metadataBase: new URL("https://kuvlo.io"),
    title: `${solution.name} for Owner-Operators | Kuvlo`,
    description: solution.description,
    alternates: { canonical: `/solutions/${slug}` },
    openGraph: { type: "website", title: `${solution.name} | Kuvlo`, description: solution.description, url: `/solutions/${slug}` },
    twitter: { card: "summary_large_image", title: `${solution.name} | Kuvlo`, description: solution.description },
  };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = SOLUTIONS[slug];
  if (!solution) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "SoftwareApplication", name: "Kuvlo", applicationCategory: "BusinessApplication", operatingSystem: "Web", url: "https://kuvlo.io", description: solution.description },
      { "@type": "FAQPage", mainEntity: solution.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) },
    ],
  };

  return (
    <div className="min-h-screen bg-[#07111f] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <LandingHeader />
      <main>
        <section className="relative overflow-hidden px-4 py-16 sm:px-6 sm:py-24">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.25),_transparent_42%),radial-gradient(circle_at_85%_20%,_rgba(139,92,246,0.26),_transparent_38%)]" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.85fr]">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">{solution.audience}</p>
              <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-6xl">{solution.title}</h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">{solution.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href={`/auth?mode=signup&utm_campaign=signup&utm_content=${slug}_hero`} className="rounded-full bg-gradient-to-r from-cyan-300 to-sky-400 px-7 py-4 text-center text-sm font-black text-slate-950">Start free</Link>
                <Link href="/#features" className="rounded-full border border-white/20 px-7 py-3.5 text-center text-sm font-bold hover:bg-white/10">See Kuvlo in action</Link>
              </div>
              <p className="mt-4 text-sm text-cyan-100/80">All core tools free for up to 5 clients.</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-[#0b1729]/95 p-5 shadow-2xl shadow-black/40">
              <div className="flex items-center justify-between border-b border-white/10 pb-4"><p className="font-bold">Today&apos;s jobs</p><span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-bold text-emerald-300">On track</span></div>
              <div className="mt-4 space-y-3">{solution.jobs.map((job, index) => <div key={job} className="flex items-center justify-between rounded-xl border border-white/10 bg-slate-950/70 p-4"><div><p className="text-xs text-cyan-300">{["8:30 AM", "11:00 AM", "2:30 PM"][index]}</p><p className="mt-1 font-bold">{job}</p></div><span className="text-xs text-slate-400">{index === 0 ? "Complete" : "Scheduled"}</span></div>)}</div>
              <div className="mt-4 rounded-xl bg-emerald-400/10 p-4"><p className="text-xs text-emerald-300">Latest invoice</p><p className="mt-1 text-2xl font-black">$485 <span className="text-xs font-semibold text-emerald-300">Paid</span></p></div>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[0.04] px-4 py-16 sm:px-6">
          <div className="mx-auto max-w-6xl"><h2 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">One clear workflow for the work you already do.</h2><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-400">{solution.promise}</p>
            <div className="mt-10 grid gap-5 md:grid-cols-3">{solution.problems.map((problem) => <article key={problem.title} className="rounded-2xl border border-white/10 bg-[#0b1729] p-6"><h3 className="text-xl font-bold">{problem.title}</h3><p className="mt-3 leading-7 text-slate-400">{problem.text}</p></article>)}</div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 sm:py-24"><div className="mx-auto max-w-4xl"><h2 className="text-center text-3xl font-black tracking-tight sm:text-4xl">From booked to paid in four steps</h2><div className="mt-10 grid gap-3 sm:grid-cols-4">{["Schedule", "Serve", "Invoice", "Get paid"].map((step, index) => <div key={step} className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"><p className="text-sm font-black text-cyan-300">0{index + 1}</p><p className="mt-2 font-bold">{step}</p></div>)}</div></div></section>

        <section className="border-y border-white/10 bg-white/[0.04] px-4 py-16 sm:px-6"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-black tracking-tight">Questions, answered</h2><div className="mt-8 space-y-4">{solution.faqs.map((faq) => <details key={faq.question} className="group rounded-2xl border border-white/10 bg-[#0b1729] p-5"><summary className="cursor-pointer list-none font-bold">{faq.question}<span className="float-right text-cyan-300 group-open:rotate-45">+</span></summary><p className="mt-4 leading-7 text-slate-400">{faq.answer}</p></details>)}</div></div></section>

        <section className="px-4 py-16 text-center sm:px-6 sm:py-20"><div className="mx-auto max-w-3xl rounded-3xl bg-gradient-to-br from-cyan-300 via-sky-400 to-violet-500 px-6 py-12 text-slate-950"><h2 className="text-3xl font-black">Put your next job in Kuvlo.</h2><p className="mx-auto mt-4 max-w-xl text-lg">Start with the complete core workflow and your first five clients free.</p><Link href={`/auth?mode=signup&utm_campaign=signup&utm_content=${slug}_final`} className="mt-8 inline-flex rounded-full bg-slate-950 px-7 py-4 text-sm font-black text-white">Start free</Link></div></section>
      </main>
      <footer className="px-6 py-8 text-center text-sm text-slate-500">© {new Date().getFullYear()} Kuvlo. <Link className="ml-3 hover:text-cyan-300" href="/privacy">Privacy</Link> <Link className="ml-3 hover:text-cyan-300" href="/terms">Terms</Link></footer>
    </div>
  );
}
