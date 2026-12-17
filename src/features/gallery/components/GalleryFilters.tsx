const filters = [
  {
    label: "By event",
    options: ["All events", "Resumption day", "Inter-house sports", "Reunion"],
  },
  {
    label: "By graduation year",
    options: ["All years", "2006", "2016", "2026"],
  },
  {
    label: "By class set",
    options: ["All classes", "Whole set", "SS3 B"],
  },
];

export default function GalleryFilters() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      {filters.map((filter) => (
        <select
          key={filter.label}
          defaultValue={filter.options[0]}
          className="border-line bg-surface text-ink rounded-full border px-4 py-2 text-sm outline-none focus:border-royal"
        >
          {filter.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ))}

      <button className="bg-royal rounded-full px-5 py-2 text-sm font-semibold text-white">
        All
      </button>
    </div>
  );
}