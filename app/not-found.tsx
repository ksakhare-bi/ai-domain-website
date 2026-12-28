import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl space-y-5 py-20 text-center">
      <p className="token-block px-3 py-1 font-mono text-[14px]">404</p>
      <h1 className="page-heading">Page not found</h1>
      <p className="text-[16px] leading-7 text-[var(--fg-muted)] sm:text-[18px]">
        That route is not part of the AI Explained journey.
      </p>
      <div className="pt-2">
        <Link href="/" className="btn-pill-dark px-6 text-[15px]">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
