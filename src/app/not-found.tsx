import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[65vh] items-center justify-center overflow-hidden bg-linear-to-br from-lime-300 via-primary to-lime-500 px-4 py-24 text-black">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGZpbGw9IiMwMDAwMDAiIGZpbGwtb3BhY2l0eT0iMC4wMiIgZD0iTTAgMGg2MHY2MEgweiIvPjxwYXRoIGQ9Ik02MCAwdjYwSDBWMGg2MHpNMzAgMzBoMzBWMEgzMHYzMHpNMCA2MGgzMFYzMEgwdjMweiIgZmlsbC1vcGFjaXR5PSIuMDUiIGZpbGw9IiMwMDAiLz48L2c+PC9zdmc+')] opacity-50"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 right-0 h-96 w-96 rounded-full bg-lime-200 opacity-20 blur-3xl"
      />

      <section className="relative z-10 mx-auto max-w-3xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/10 px-4 py-2 backdrop-blur-md">
          <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="text-sm font-medium">404 · Page not found</span>
        </div>
        <h1 className="mb-6 text-5xl font-black leading-none tracking-tight md:text-7xl">
          Looks like this page went off the grid.
        </h1>
        <p className="mx-auto mb-8 max-w-xl text-lg text-black/70 md:text-xl">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link
          href="/"
          className="inline-flex rounded-full bg-black px-6 py-3 font-semibold text-primary transition-colors hover:bg-black/80"
        >
          Back to home
        </Link>
      </section>
    </main>
  );
}
