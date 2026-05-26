import { Filter } from 'lucide-react';

export default function GenreFilter({ value, onChange, genres = [] }) {
  return (
    <div className="relative">
      <Filter className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted pointer-events-none" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none rounded-lg border border-border bg-input pl-10 pr-10 py-2.5 text-sm text-text outline-none transition-all duration-200 focus:border-primary focus:ring-2 focus:ring-primary-muted cursor-pointer"
      >
        <option value="">All Genres</option>
        {genres.map((genre) => (
          <option key={genre} value={genre}>
            {genre}
          </option>
        ))}
      </select>
      {/* Custom dropdown arrow */}
      <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2">
        <svg className="w-4 h-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}