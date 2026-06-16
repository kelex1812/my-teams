import Link from "next/link";

export default function TeamNotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 text-slate-100">
      <div className="text-center px-4">
        <h1 className="text-4xl font-bold text-white mb-4">Team Not Found</h1>
        <p className="text-slate-400 mb-6">The team you&apos;re looking for doesn&apos;t exist or has been removed.</p>
        <Link href="/" className="text-emerald-400 hover:text-emerald-300 transition-colors">
          &larr; Back to Dashboard
        </Link>
      </div>
    </main>
  );
}
