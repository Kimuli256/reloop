import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page grid place-items-center py-24 text-center">
      <p className="text-5xl" aria-hidden>🧐</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">We couldn't find that page</h1>
      <p className="mt-2 text-slate-500">The listing may have been sold or removed.</p>
      <Link href="/" className="btn-primary mt-6">Back to browse</Link>
    </div>
  );
}
