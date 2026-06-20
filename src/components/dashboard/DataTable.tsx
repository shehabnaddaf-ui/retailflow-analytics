"use client";

import { useMemo, useState } from "react";
import { useLanguage } from "@/hooks/useLanguage";
import { inventory, type InventoryItem } from "@/lib/data";
import { StatusBadge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Badge";
import {
  FilterDropdown,
  SearchInput,
  SortButton,
} from "@/components/ui/TableControls";

type SortKey = "productName" | "category" | "stock" | "price";
type SortDir = "asc" | "desc";

function TableToolbar({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  status,
  onStatusChange,
  sortKey,
  sortDir,
  onSort,
  categories,
}: {
  search: string;
  onSearchChange: (v: string) => void;
  category: string;
  onCategoryChange: (v: string) => void;
  status: string;
  onStatusChange: (v: string) => void;
  sortKey: SortKey;
  sortDir: SortDir;
  onSort: (key: SortKey) => void;
  categories: string[];
}) {
  const { t } = useLanguage();

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="w-full lg:max-w-sm">
        <SearchInput
          label={t.table.searchPlaceholder}
          placeholder={t.table.searchPlaceholder}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <FilterDropdown
          label={t.table.category}
          value={category}
          onChange={onCategoryChange}
          options={[
            { value: "all", label: t.table.allCategories },
            ...categories.map((c) => ({ value: c, label: c })),
          ]}
        />
        <FilterDropdown
          label={t.table.status}
          value={status}
          onChange={onStatusChange}
          options={[
            { value: "all", label: t.table.allStatuses },
            { value: "In Stock", label: t.table.statusInStock },
            { value: "Low Stock", label: t.table.statusLowStock },
            { value: "Out of Stock", label: t.table.statusOutOfStock },
          ]}
        />
        <span className="hidden h-6 w-px bg-border sm:block" aria-hidden="true" />
        <SortButton
          label={t.table.stock}
          active={sortKey === "stock"}
          direction={sortDir}
          onClick={() => onSort("stock")}
        />
        <SortButton
          label={t.table.price}
          active={sortKey === "price"}
          direction={sortDir}
          onClick={() => onSort("price")}
        />
      </div>
    </div>
  );
}

function getStatusLabel(
  status: InventoryItem["status"],
  t: ReturnType<typeof useLanguage>["t"]
) {
  if (status === "In Stock") return t.table.statusInStock;
  if (status === "Low Stock") return t.table.statusLowStock;
  return t.table.statusOutOfStock;
}

export function DataTable() {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [sortKey, setSortKey] = useState<SortKey>("productName");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const categories = useMemo(
    () => [...new Set(inventory.map((i) => i.category))].sort(),
    []
  );

  const filtered = useMemo(() => {
    let rows = [...inventory];

    if (search.trim()) {
      const q = search.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.productName.toLowerCase().includes(q) ||
          r.sku.toLowerCase().includes(q) ||
          r.category.toLowerCase().includes(q)
      );
    }
    if (category !== "all") rows = rows.filter((r) => r.category === category);
    if (status !== "all") rows = rows.filter((r) => r.status === status);

    rows.sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (typeof av === "string" && typeof bv === "string") {
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      }
      return sortDir === "asc"
        ? (av as number) - (bv as number)
        : (bv as number) - (av as number);
    });

    return rows;
  }, [search, category, status, sortKey, sortDir]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  return (
    <Card className="overflow-hidden p-0" glow>
      <div className="border-b border-border p-4 md:p-5">
        <TableToolbar
          search={search}
          onSearchChange={setSearch}
          category={category}
          onCategoryChange={setCategory}
          status={status}
          onStatusChange={setStatus}
          sortKey={sortKey}
          sortDir={sortDir}
          onSort={handleSort}
          categories={categories}
        />
        <p className="mt-3 text-xs text-text-secondary">
          {t.table.showing} {filtered.length} {t.table.of} {inventory.length}{" "}
          {t.table.products}
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-start">
          <thead className="sticky top-0 z-10 bg-bg-card/95 backdrop-blur-sm">
            <tr className="border-b border-border">
              {[t.table.productName, t.table.category, t.table.sku, t.table.stock, t.table.price, t.table.status].map(
                (h) => (
                  <th
                    key={h}
                    scope="col"
                    className="px-4 py-3.5 text-xs font-semibold tracking-wider text-text-secondary uppercase first:ps-5 last:pe-5"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-16 text-center">
                  <p className="text-sm font-medium text-text-primary">
                    {t.table.noResults}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    {t.table.noResultsHint}
                  </p>
                </td>
              </tr>
            ) : (
              filtered.map((row) => (
                <tr
                  key={row.id}
                  className="border-b border-border/60 transition-colors hover:bg-accent/5"
                >
                  <td className="px-4 py-3.5 ps-5 text-sm font-medium text-text-primary">
                    {row.productName}
                  </td>
                  <td className="px-4 py-3.5 text-sm text-text-secondary">
                    {row.category}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-text-secondary">
                    {row.sku}
                  </td>
                  <td className="px-4 py-3.5 text-sm tabular-nums text-text-primary">
                    {row.stock}
                  </td>
                  <td className="px-4 py-3.5 text-sm tabular-nums text-text-primary">
                    ${row.price.toFixed(2)}
                  </td>
                  <td className="px-4 py-3.5 pe-5">
                    <StatusBadge
                      status={row.status}
                      label={getStatusLabel(row.status, t)}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
