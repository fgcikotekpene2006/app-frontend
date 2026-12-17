const categories = [
  "All",
  "Technology",
  "Construction & Design",
  "Health",
  "Fashion",
  "Crafts & Interiors",
];

export default function BusinessFilters() {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category, index) => (
        <button
          key={category}
          className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
            index === 0
              ? "border-royal bg-royal text-white"
              : "border-line text-ink hover:border-royal"
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
