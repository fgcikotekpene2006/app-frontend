const members = [
  {
    name: "Ada Okon",
    profession: "Software Engineer",
    location: "Berlin, Germany",
    initials: "AO",
  },
  {
    name: "John Bassey",
    profession: "Medical Doctor",
    location: "Lagos, Nigeria",
    initials: "JB",
  },
  {
    name: "Mary James",
    profession: "Business Consultant",
    location: "London, UK",
    initials: "MJ",
  },
];

export default function ReconnectCard() {
  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="font-heading text-ink text-lg font-bold">
          Reconnect with members
        </h2>

        <a
          href="/directory"
          className="text-royal text-sm font-semibold hover:underline"
        >
          View directory
        </a>
      </div>

      <div className="flex flex-col gap-4">
        {members.map((member) => (
          <article key={member.name} className="flex items-center gap-3">
            <div className="bg-royal/10 text-royal flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold">
              {member.initials}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-ink truncate text-sm font-semibold">
                {member.name}
              </h3>
              <p className="text-ink-soft text-xs">{member.profession}</p>
              <p className="text-ink-soft text-xs">{member.location}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
