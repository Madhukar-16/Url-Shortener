import { Search } from "lucide-react";
import Input from "./ui/Input";

const filters = [
  { value: "all", label: "All links" },
  { value: "most-clicked", label: "Most clicked" },
  { value: "newest", label: "Newest" },
  { value: "oldest", label: "Oldest" },
];

export default function SearchFilter({ query, onQueryChange, sortBy, onSortChange }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-light dark:text-muted-dark" />
        <Input
          type="text"
          placeholder="Search by URL or short code…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          className="pl-10"
          aria-label="Search links"
        />
      </div>
      <select
        value={sortBy}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort links"
        className="h-12 rounded-xl border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark px-4 text-sm text-ink-light dark:text-ink-dark focus:border-brand-indigo focus:ring-2 focus:ring-brand-indigo/20"
      >
        {filters.map((f) => (
          <option key={f.value} value={f.value}>
            {f.label}
          </option>
        ))}
      </select>
    </div>
  );
}
