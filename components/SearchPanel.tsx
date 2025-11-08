"use client";

import { useMemo, useState } from "react";
import { productCatalog, type ProductRecord } from "@/lib/products";

type SortKey = "confidence" | "name" | "brand";

const confidenceRank: Record<ProductRecord["confidence"], number> = {
  confirmed: 0,
  unverified: 1,
  missing: 2
};

function sortCatalog(data: ProductRecord[], sortKey: SortKey) {
  return [...data].sort((a, b) => {
    if (sortKey === "confidence") {
      return confidenceRank[a.confidence] - confidenceRank[b.confidence];
    }
    return a[sortKey].localeCompare(b[sortKey]);
  });
}

export function SearchPanel() {
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("confidence");

  const results = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    const filtered = productCatalog.filter(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.brand.toLowerCase().includes(normalized) ||
        item.marketplace.toLowerCase().includes(normalized)
    );

    return sortCatalog(filtered, sortKey);
  }, [query, sortKey]);

  return (
    <section className="mx-auto mt-12 w-full max-w-5xl px-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-white/5 p-6 shadow-xl shadow-slate-900/50 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full sm:w-2/3">
          <label
            htmlFor="sku-query"
            className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-300"
          >
            Filter Listings
          </label>
          <input
            id="sku-query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search by product, brand, or marketplace..."
            className="mt-3 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/50"
          />
        </div>
        <div className="w-full sm:w-1/3">
          <label
            htmlFor="sort"
            className="block text-xs font-semibold uppercase tracking-[0.2em] text-slate-300"
          >
            Sort Signal
          </label>
          <select
            id="sort"
            value={sortKey}
            onChange={(event) => setSortKey(event.target.value as SortKey)}
            className="mt-3 w-full rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/50"
          >
            <option value="confidence">Confidence</option>
            <option value="name">Name</option>
            <option value="brand">Brand</option>
          </select>
        </div>
      </div>
      <div className="mt-8 space-y-4">
        {results.map((record) => (
          <RecordCard key={record.id} record={record} />
        ))}
        {results.length === 0 && (
          <p className="rounded-xl border border-white/5 bg-white/5 px-6 py-8 text-center text-sm text-slate-300">
            No matching entries yet. Add field data from your latest marketplace
            exports.
          </p>
        )}
      </div>
    </section>
  );
}

function Badge({
  label,
  tone
}: {
  label: string;
  tone: "green" | "yellow" | "red" | "slate";
}) {
  const palette = {
    green: "bg-emerald-500/15 text-emerald-200 border-emerald-400/50",
    yellow: "bg-amber-500/15 text-amber-200 border-amber-400/50",
    red: "bg-rose-500/15 text-rose-200 border-rose-400/50",
    slate: "bg-slate-500/15 text-slate-200 border-slate-400/50"
  } as const;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${palette[tone]}`}
    >
      {label}
    </span>
  );
}

function RecordCard({ record }: { record: ProductRecord }) {
  const confidenceTone =
    record.confidence === "confirmed"
      ? "green"
      : record.confidence === "unverified"
        ? "yellow"
        : "red";

  return (
    <article className="rounded-2xl border border-white/5 bg-slate-900/60 p-6 shadow-lg shadow-slate-950/50 backdrop-blur">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-xl font-semibold text-white">
              {record.brand} {record.name}
            </h2>
            <Badge label={record.marketplace} tone="slate" />
            <Badge
              label={
                record.confidence === "confirmed"
                  ? "Confirmed"
                  : record.confidence === "unverified"
                    ? "Unverified"
                    : "Missing"
              }
              tone={confidenceTone}
            />
          </div>
          <p className="mt-1 text-sm text-slate-300">
            Reference ID: {record.id}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Last verified:{" "}
            {record.lastVerified ? record.lastVerified : "Pending"}
          </p>
        </div>
        <div className="flex flex-col items-start gap-2">
          <span className="text-xs uppercase tracking-[0.3em] text-slate-400">
            SKU
          </span>
          <span className="rounded-lg border border-dashed border-slate-700 bg-slate-950/70 px-4 py-2 text-sm font-mono text-slate-200">
            {record.sku ?? "Not available"}
          </span>
        </div>
      </div>
      {record.notes && (
        <p className="mt-4 text-sm text-slate-300">{record.notes}</p>
      )}
      {record.source && (
        <a
          href={record.source}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-sky-300 transition hover:text-sky-200"
        >
          View source
          <span aria-hidden>↗</span>
        </a>
      )}
    </article>
  );
}
