import type { Metadata } from "next";
import Link from "next/link";
import LandingHeader from "../components/LandingHeader";

export const metadata: Metadata = { title: "Privacy Policy | Kuvlo", description: "How Kuvlo collects, uses, and protects information.", alternates: { canonical: "https://kuvlo.io/privacy" } };
const sections = [
  ["Information we collect", "Kuvlo collects account and business information you provide, including contact details, company settings, clients, jobs, invoices, and payment-link settings. We also collect limited technical usage information such as page visits, device category, referrals, and campaign parameters."],
  ["How we use information", "We use information to provide and secure Kuvlo, authenticate users, operate scheduling and invoicing features, send requested service emails, process subscriptions, understand usage, troubleshoot problems, and improve the service."],
  ["Service providers", "Kuvlo uses providers for hosting, authentication and data storage, email delivery, payments, and subscriptions. They process information as needed to deliver those services. Kuvlo does not sell personal information."],
  ["Retention and your choices", "We retain information while an account is active and as reasonably needed for service, security, legal, and accounting purposes. You may request access, correction, or deletion of your account information."],
  ["Security and updates", "We use reasonable safeguards designed to protect information, but no online service can guarantee absolute security. We may update this policy as Kuvlo evolves and will revise the effective date."],
];
export default function PrivacyPage() { return <LegalPage title="Privacy Policy" sections={sections} />; }
function LegalPage({ title, sections }: { title: string; sections: string[][] }) { return <div className="min-h-screen bg-[#07111f] text-white"><LandingHeader /><main className="mx-auto max-w-3xl px-5 py-16"><p className="text-sm font-bold uppercase tracking-[.18em] text-cyan-300">Legal</p><h1 className="mt-4 text-4xl font-black">{title}</h1><p className="mt-3 text-sm text-slate-400">Effective September 4, 2026</p><div className="mt-10 space-y-8 text-slate-300">{sections.map(([heading, text]) => <section key={heading}><h2 className="text-xl font-bold text-white">{heading}</h2><p className="mt-2 leading-7">{text}</p></section>)}<section><h2 className="text-xl font-bold text-white">Contact</h2><p className="mt-2">Email <a className="text-cyan-300 underline" href="mailto:support@kuvlo.io">support@kuvlo.io</a>.</p></section></div><p className="mt-12"><Link className="text-cyan-300" href="/">← Back to Kuvlo</Link></p></main></div>; }
