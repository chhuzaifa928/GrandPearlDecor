import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <div className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-4 py-24 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.jpg" alt="Grand Pearl Decor" className="h-16 w-16 rounded-full object-cover" />
        <span className="mt-6 font-display text-6xl text-gold">404</span>
        <h1 className="mt-2 font-display text-2xl text-neutral-900">Page not found</h1>
        <p className="mt-2 text-neutral-600">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-neutral-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gold-dark"
        >
          Back to homepage
        </Link>
      </div>
    </div>
  );
}
