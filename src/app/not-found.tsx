import Image from 'next/image';
import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7FAF8] p-4">
      <div className="relative aspect-[753/448] w-full max-w-[1100px] overflow-hidden rounded-2xl">
        <Image
          src="/images/medora-not-found-404.png"
          alt="404 — Page Not Found. The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1100px"
          className="object-contain"
        />
        <h1 className="sr-only">404 — Page Not Found</h1>
        <p className="sr-only">
          The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
        </p>
        <Link
          href="/"
          aria-label="Back to Home"
          className="absolute left-[7.5%] top-[76%] h-[12%] w-[22%] rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0D5C63] focus-visible:ring-offset-2"
        />
      </div>
    </main>
  );
}
