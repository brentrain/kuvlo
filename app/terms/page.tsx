import type { Metadata } from "next";
import Link from "next/link";
import LandingHeader from "../components/LandingHeader";
export const metadata: Metadata = { title: "Terms of Service | Kuvlo", description: "Terms governing use of the Kuvlo service.", alternates: { canonical: "https://kuvlo.io/terms" } };
const sections = [
  ["Using Kuvlo", "You must provide accurate account information, protect your credentials, and use Kuvlo only for lawful business purposes. You are responsible for information entered through your account."],
  ["Plans and payments", "The free plan includes core tools for up to five clients. Paid pricing and features are shown before purchase. Subscriptions continue until canceled according to the checkout terms."],
  ["Acceptable use", "You may not misuse the service, attempt unauthorized access, interfere with its operation, upload unlawful or malicious material, violate another person’s rights, or send deceptive or unsolicited communications."],
  ["Your content", "You retain ownership of information you submit and give Kuvlo the limited permission needed to host, process, transmit, and display it to provide the service."],
  ["Availability and liability", "Kuvlo is provided on an ‘as available’ basis. To the extent permitted by law, Kuvlo disclaims implied warranties and liability for indirect or consequential damages. You remain responsible for reviewing invoices, records, taxes, and payment instructions."],
  ["Termination and updates", "You may stop using Kuvlo at any time. We may restrict access for material violations, security risks, or legal requirements. Updated terms will show a revised effective date."],
];
export default function TermsPage() { return <div className="min-h-screen bg-[#07111f] text-white"><LandingHeader /><main className="mx-auto max-w-3xl px-5 py-16"><p className="text-sm font-bold uppercase tracking-[.18em] text-cyan-300">Legal</p><h1 className="mt-4 text-4xl font-black">Terms of Service</h1><p className="mt-3 text-sm text-slate-400">Effective September 4, 2026</p><div className="mt-10 space-y-8 text-slate-300">{sections.map(([heading,text]) => <section key={heading}><h2 className="text-xl font-bold text-white">{heading}</h2><p className="mt-2 leading-7">{text}</p></section>)}<section><h2 className="text-xl font-bold text-white">Contact</h2><p className="mt-2">Email <a className="text-cyan-300 underline" href="mailto:support@kuvlo.io">support@kuvlo.io</a>.</p></section></div><p className="mt-12"><Link className="text-cyan-300" href="/">← Back to Kuvlo</Link></p></main></div>; }
