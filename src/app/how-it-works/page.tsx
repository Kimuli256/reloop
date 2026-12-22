import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How it works",
  description: "How buying and selling second-hand works on ReLoop, plus safety tips for meetups.",
};

const steps = [
  {
    emoji: "🛍️",
    title: "1. Browse or search",
    text: "Filter by category, condition, price and location to find exactly what you need nearby.",
  },
  {
    emoji: "💬",
    title: "2. Contact the seller",
    link: "",
    text: "Use the contact button on any listing to reach the seller directly. Ask questions, agree on a meeting spot.",
  },
  {
    emoji: "🤝",
    title: "3. Meet & inspect",
    text: "Meet in a public place, check the item works, then pay. Cash or UPI both work fine.",
  },
  {
    emoji: "♻️",
    title: "4. Sell your own things",
    text: "Got something unused? List it free in under two minutes and give it a second life.",
  },
];

const safety = [
  "Meet in busy public places — metro stations, cafés, malls.",
  "Inspect and test the item fully before handing over money.",
  "Keep conversations on ReLoop until you're comfortable.",
  "Never share OTPs, card PINs, or bank login details.",
  "If a deal feels rushed or too good to be true, walk away.",
];

export default function HowItWorksPage() {
  return (
    <div className="container-page max-w-3xl py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">How ReLoop works</h1>
      <p className="mt-2 text-slate-600">
        ReLoop connects people who have pre-loved things with people who need them. No fees, no middlemen.
      </p>

      <ol className="mt-8 grid gap-4 sm:grid-cols-2">
        {steps.map((s) => (
          <li key={s.title} className="card p-5">
            <span className="text-3xl" aria-hidden>{s.emoji}</span>
            <h2 className="mt-2 font-semibold text-slate-900">{s.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{s.text}</p>
          </li>
        ))}
      </ol>

      <section className="card mt-8 p-6">
        <h2 className="font-semibold text-slate-900">Safety first</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-600">
          {safety.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </section>

      <div className="mt-8 text-center">
        <Link href="/sell" className="btn-primary">List your first item</Link>
      </div>
    </div>
  );
}
