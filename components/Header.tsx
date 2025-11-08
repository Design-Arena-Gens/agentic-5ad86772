export function Header() {
  return (
    <header className="border-b border-white/5 bg-slate-950/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-sky-400/80">
            Marketplace Intelligence
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">
            SKU Reference Hub
          </h1>
        </div>
        <div className="rounded-xl border border-sky-400/30 bg-sky-500/10 px-4 py-3 text-sm text-sky-100 shadow-lg shadow-sky-900/50">
          <p className="font-medium text-sky-200">
            Tecno Pova 7 · Meesho Listing
          </p>
          <p className="text-xs text-sky-200/70">
            Current status: SKU pending manual confirmation
          </p>
        </div>
      </div>
    </header>
  );
}
