import { profile } from "../data/data";

export default function ProfileHeader() {
  const initials = profile.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <section className="border-line bg-surface overflow-hidden rounded-2xl border">
      {/* Cover banner */}
      <div className="bg-blue-950 flex h-44 items-end justify-end p-6">
        <span className="text-6xl font-bold text-white">
          {profile.classYear}
        </span>
      </div>

      <div className="p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row">
          {/* Avatar */}
          <div className="-mt-12 flex h-20 w-20 items-center justify-center rounded-full border-4 border-surface bg-yellow-400 text-2xl font-bold text-blue-950">
            {initials}
          </div>

          <button className="border-line text-ink h-fit rounded-full border px-5 py-2 text-sm font-semibold hover:border-royal">
            Edit profile
          </button>
        </div>

        {/* Member information */}
        <div className="mt-4">
          <h1 className="text-ink text-2xl font-bold">
            {profile.name}
            <span className="ml-2 text-royal">✓</span>
          </h1>

          <p className="text-ink-soft mt-1 text-sm">
            Class of {profile.classYear} · {profile.classSet} ·{" "}
            {profile.stream} · {profile.role}
          </p>

          <p className="text-ink mt-4 text-sm leading-relaxed">
            {profile.bio}
          </p>

          <p className="text-ink-soft mt-3 text-sm">
            {profile.profession} · {profile.city} ·{" "}
            {profile.homeChapter} (home)
          </p>

          <div className="mt-4 flex gap-5 text-sm">
            <p className="text-ink">
              <strong>{profile.connections}</strong>{" "}
              <span className="text-ink-soft">connections</span>
            </p>

            <p className="text-ink">
              <strong>{profile.eventsAttended}</strong>{" "}
              <span className="text-ink-soft">events attended</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}