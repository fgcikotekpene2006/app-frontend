"use client";

import { useState } from "react";
import { profile } from "../data/data";

export default function ProfileDetails() {
  const [formData, setFormData] = useState({
    bio: profile.bio,
    profession: profile.profession,
    city: profile.city,
    email: profile.email,
    phone: profile.phone,
    chapters: profile.chapters,
    homeChapter: profile.homeChapter,
  });

  const availableChapters = [
    "Akwa Ibom",
    "Lagos",
    "Abuja",
    "Port Harcourt",
    "London",
    "Houston",
    "Toronto",
    "Dubai",
  ];

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  }

  function handleChapterChange(chapter: string) {
    setFormData((prev) => ({
      ...prev,
      chapters: prev.chapters.includes(chapter)
        ? prev.chapters.filter((item) => item !== chapter)
        : [...prev.chapters, chapter],
      homeChapter:
        prev.homeChapter === chapter && prev.chapters.includes(chapter)
          ? ""
          : prev.homeChapter,
    }));
  }

  function handleHomeChapterChange(chapter: string) {
    setFormData((prev) => ({
      ...prev,
      chapters: prev.chapters.includes(chapter)
        ? prev.chapters
        : [...prev.chapters, chapter],
      homeChapter: chapter,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("Profile saved:", formData);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5 p-5">
      <div>
        <label className="text-ink mb-2 block text-sm font-semibold">Bio</label>
        <textarea
          name="bio"
          value={formData.bio}
          onChange={handleChange}
          rows={3}
          className="border-line bg-surface text-ink w-full rounded-xl border p-3 text-sm"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div>
          <label className="text-ink mb-2 block text-sm font-semibold">
            Profession
          </label>
          <input
            name="profession"
            value={formData.profession}
            onChange={handleChange}
            className="border-line bg-surface text-ink w-full rounded-xl border p-3 text-sm"
          />
        </div>

        <div>
          <label className="text-ink mb-2 block text-sm font-semibold">
            City
          </label>
          <input
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="border-line bg-surface text-ink w-full rounded-xl border p-3 text-sm"
          />
        </div>

        <div>
          <label className="text-ink mb-2 block text-sm font-semibold">
            Email (your sign-in)
          </label>
          <input
            name="email"
            type="email"
            value={formData.email}
            readOnly
            className="border-line bg-surface text-ink-soft w-full rounded-xl border p-3 text-sm"
          />
        </div>

        <div>
          <label className="text-ink mb-2 block text-sm font-semibold">
            Phone / WhatsApp
          </label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="border-line bg-surface text-ink w-full rounded-xl border p-3 text-sm"
          />
        </div>
      </div>

      <div>
        <label className="text-ink mb-3 block text-sm font-semibold">
          My chapters (tick all, star your home)
        </label>

        <div className="flex flex-wrap gap-2">
          {availableChapters.map((chapter) => (
            <div
              key={chapter}
              className="border-line flex items-center gap-2 rounded-full border px-3 py-2"
            >
              <input
                type="checkbox"
                checked={formData.chapters.includes(chapter)}
                onChange={() => handleChapterChange(chapter)}
              />

              <span className="text-ink text-sm">{chapter}</span>

              <button
                type="button"
                onClick={() => handleHomeChapterChange(chapter)}
                disabled={!formData.chapters.includes(chapter)}
                aria-label={`Set ${chapter} as home chapter`}
                className={`text-sm ${
                  formData.homeChapter === chapter
                    ? "text-royal"
                    : "text-ink-soft"
                }`}
              >
                ★
              </button>
            </div>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="bg-royal rounded-full px-6 py-3 text-sm font-semibold text-white hover:opacity-90"
      >
        Save profile
      </button>
    </form>
  );
}
