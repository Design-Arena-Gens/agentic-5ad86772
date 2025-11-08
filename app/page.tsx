import { Header } from "@/components/Header";
import { SearchPanel } from "@/components/SearchPanel";

export default function Home() {
  return (
    <main>
      <Header />
      <section className="mx-auto mt-10 max-w-5xl px-6">
        <div className="rounded-2xl border border-white/5 bg-white/5 p-6 text-sm text-slate-200 shadow-xl shadow-slate-950/50">
          <p>
            Track SKU identifiers across marketplaces with transparent data
            quality signals. Listings marked as{" "}
            <span className="font-semibold text-rose-200">Missing</span> require
            manual verification from seller dashboards or CSV exports before
            publishing.
          </p>
        </div>
      </section>
      <SearchPanel />
    </main>
  );
}
