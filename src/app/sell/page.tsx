import type { Metadata } from "next";
import { SellForm } from "@/components/sections/sell-form";

export const metadata: Metadata = {
  title: "Sell an item",
  description: "List your second-hand item on ReLoop in under two minutes — free, local, and simple.",
};

export default function SellPage() {
  return (
    <div className="container-page max-w-2xl py-10">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Sell an item</h1>
      <p className="mt-2 text-slate-600">
        Listing takes under two minutes and is completely free. Describe your item honestly and it will
        find a new home faster.
      </p>
      <div className="mt-8">
        <SellForm />
      </div>
    </div>
  );
}
