"use client";

import { useState } from "react";

const privacyOptions = [
  {
    id: "email",
    label: "Show my email address",
    description: "Allow other members to see your email address.",
  },
  {
    id: "phone",
    label: "Show my phone number",
    description: "Allow other members to see your phone number.",
  },
  {
    id: "city",
    label: "Show my location",
    description: "Allow other members to see your city.",
  },
  {
    id: "chapters",
    label: "Show my chapters",
    description: "Allow other members to see the chapters you belong to.",
  },
  {
    id: "connections",
    label: "Show my connections",
    description: "Allow other members to see your connections.",
  },
];

export default function ProfilePrivacy() {
  const [settings, setSettings] = useState({
    email: true,
    phone: true,
    city: true,
    chapters: true,
    connections: true,
  });

  function handleToggle(id: keyof typeof settings) {
    setSettings((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  }

  return (
    <section className="space-y-5 p-5">
      <div>
        <h2 className="text-lg font-semibold text-ink">
          Privacy settings
        </h2>
        <p className="mt-1 text-sm text-ink-soft">
          Choose what other alumni members can see on your profile.
        </p>
      </div>

      <div className="divide-y divide-line">
        {privacyOptions.map((option) => (
          <div
            key={option.id}
            className="flex items-center justify-between gap-4 py-4"
          >
            <div>
              <h3 className="font-medium text-ink">
                {option.label}
              </h3>
              <p className="mt-1 text-sm text-ink-soft">
                {option.description}
              </p>
            </div>

            <input
              type="checkbox"
              checked={settings[option.id as keyof typeof settings]}
              onChange={() =>
                handleToggle(option.id as keyof typeof settings)
              }
              className="h-5 w-5 accent-royal"
            />
          </div>
        ))}
      </div>
    </section>
  );
}