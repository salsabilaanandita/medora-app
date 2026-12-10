'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7FAF8] p-4">
      <div className="relative aspect-[755/448] w-full max-w-[1100px] overflow-hidden rounded-2xl">
        <Image
          src="/images/medora-error-500.png"
          alt="500 — Internal Server Error. Something went wrong on our end. Please try again later."
          fill
          priority
          sizes="(max-width: 768px) 100vw, 1100px"
          className="object-contain"
        />
        <h1 className="sr-only">500 — Internal Server Error</h1>
        <p className="sr-only">Something went wrong on our end. Please try again later.</p>
        <button
          type="button"
          onClick={retry}
          aria-label="Try Again"
          className="absolute left-[7.5%] top-[71%] h-[13%] w-[20%] rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0D5C63] focus-visible:ring-offset-2"
        />
        <Link
          href="/"
          aria-label="Back to Home"
          className="absolute right-[3%] top-[3%] h-[11%] w-[20%] rounded-lg focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#0D5C63] focus-visible:ring-offset-2"
        />
      </div>
    </main>
  );
}
