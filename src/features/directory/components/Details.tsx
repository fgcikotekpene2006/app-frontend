export default function PrivacySettings() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="border-line flex items-center justify-between border-b pb-4">
        <h3 className="text-royal text-xs font-semibold tracking-widest">
          WHO CAN SEE MY DETAILS
        </h3>

        <button className="text-royal text-sm font-medium hover:underline">
          Change
        </button>
      </div>

      {[
        { label: "Phone", visibility: "Hidden" },
        { label: "Email", visibility: "Members" },
        { label: "City", visibility: "Members" },
        { label: "Profession", visibility: "Members" },
      ].map((item) => (
        <div
          key={item.label}
          className="border-line flex items-center justify-between border-b py-3 last:border-0"
        >
          <p className="text-ink text-sm font-medium">{item.label}</p>

          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              item.visibility === "Hidden"
                ? "bg-surface text-ink-soft"
                : "bg-royal/10 text-royal"
            }`}
          >
            {item.visibility}
          </span>
        </div>
      ))}

      <p className="text-ink-soft mt-2 text-sm leading-6">
        Your name, class year and SS3 arm are always visible to verified
        members.
      </p>
    </section>
  );
}
