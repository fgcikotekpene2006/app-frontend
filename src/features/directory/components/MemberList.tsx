import React from "react";
import SearchBar from "@/features/directory/components/SearchBar";
import SearchFilter from "@/features/directory/components/SearchFilters";
const classmatesDetails = [
  {
    id: 1,
    name: "Chukwuemeka Nwosu",
    classYear: "Class of 2006",
    arm: "SS3A",
    stream: "Science",
    city: "Port Harcourt",
    jobDescription:
      "Paediatrician at a teaching hospital. Still the fastest 100m in our set, allegedly.",
    profession: "Medical Doctor",
    email: "chukwuemeka.nwosu@example.com",
    phone: "+234 801 137 1211",
  },
  {
    id: 2,
    name: "Adaeze Okafor",
    classYear: "Class of 2006",
    arm: "SS3C",
    stream: "Arts",
    city: "Abuja",
    jobDescription:
      "Corporate lawyer. Happy to help classmates with contracts and property.",
    profession: "Lawyer",
    email: "adaeze.okafor@example.com",
    phone: "+234 803 456 7890",
  },
  {
    id: 3,
    name: "Tamarapreye Ebiware",
    classYear: "Class of 2006",
    arm: "SS3A",
    stream: "Science",
    city: "Port Harcourt",
    jobDescription: "Offshore most months. Ping me when I'm back on land.",
    profession: "Petroleum Engineer",
    email: "tamarapreye.ebiware@example.com",
    phone: "+234 806 123 4567",
  },
];

function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const avatarColors = [
  "bg-yellow-400 text-blue-950",
  "bg-indigo-400 text-white",
];

export default function MemberList() {
  return (
    <section className="border-line bg-surface grid grid-cols-1 gap-6 rounded-2xl border p-5">
      <SearchBar />
      <SearchFilter />
      <div className="flex flex-col">
        {classmatesDetails.map((classmate, index) => (
          <article
            key={classmate.id}
            className="border-line flex gap-3 border-b py-4 first:pt-0 last:border-0 last:pb-0"
          >
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                avatarColors[index % avatarColors.length]
              }`}
            >
              {getInitials(classmate.name)}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="text-ink font-semibold">{classmate.name}</h3>
              <div className="text-ink-soft mt-1 flex flex-wrap items-center gap-1.5 text-xs">
                <span>{classmate.classYear}</span>
                <span>·</span>
                <span>{classmate.arm}</span>
                <span>·</span>
                <span>{classmate.stream}</span>
                <span className="bg-royal/10 text-royal rounded-full px-2 py-0.5">
                  {classmate.city}
                </span>
              </div>
              <p className="text-ink-soft mt-2 text-sm leading-6">
                {classmate.jobDescription}
              </p>
              <div className="text-ink-soft mt-2 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                <span>{classmate.profession}</span>
                <span>{classmate.city}</span>
                <span>{classmate.email}</span>
                <span>{classmate.phone}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
