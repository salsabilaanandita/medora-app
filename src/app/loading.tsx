import Image from 'next/image';

export default function Loading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#ffffff_0%,#edfaf6_72%,#d1f4e9_100%)] px-6 text-center"
    >
      <span aria-hidden="true" className="absolute -left-20 -top-32 h-72 w-72 rounded-full bg-[#BCEFE0]/45 blur-2xl" />
      <span aria-hidden="true" className="absolute -bottom-36 -right-20 h-96 w-96 rounded-full bg-[#BCEFE0]/50 blur-3xl" />
      <span aria-hidden="true" className="absolute right-[8%] top-[5%] text-8xl font-light text-[#D4F5EC]">+</span>
      <span aria-hidden="true" className="absolute bottom-[5%] left-[7%] text-8xl font-light text-[#D4F5EC]">+</span>

      <div className="relative flex flex-col items-center">
        <Image
          src="/images/medora-logo.png"
          alt="MEDORA — Your Health, Our Priority"
          width={300}
          height={72}
          priority
          className="h-auto w-56 sm:w-72"
        />
        <span
          aria-hidden="true"
          className="mt-10 h-16 w-16 animate-spin rounded-full border-[7px] border-[#BCEFE0] border-t-[#13A77E] motion-reduce:animate-none"
        />
        <p className="mt-4 text-lg font-medium text-[#176A5A]">Loading...</p>
        <p className="mt-3 text-sm text-[#62A995]">Please wait a moment</p>
        <span className="sr-only">Loading MEDORA. Please wait a moment.</span>
      </div>
    </main>
  );
}
