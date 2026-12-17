"use client";

import { useState } from "react";

export default function SidebarSearch() {
  const [searchChapters, setSearchChapters] = useState("");
  const [searchArms, setSearchArms] = useState("");
  const [searchStreams, setSearchStreams] = useState("");
  const [searchProfession, setSearchProfession] = useState("");
  const [searchCity, setSearchCity] = useState("");
  return (
    <div className="relative grid w-full grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
      <select
        value={searchChapters}
        onChange={(event) => setSearchChapters(event.target.value)}
        className="border-line bg-surface text-ink placeholder:text-ink-soft focus:border-royal w-full rounded-full border py-3 pr-4 pl-11 text-sm outline-none"
      >
        <option value="">All Chapters</option>
        <option value="akwa-ibom">Akwa Ibom</option>
        <option value="port-harcourt">Port Harcourt</option>
        <option value="lagos">Lagos</option>
        <option value="aba">Aba</option>
        <option value="diaspora">Diaspora</option>
      </select>
      <select
        value={searchArms}
        onChange={(event) => setSearchArms(event.target.value)}
        className="border-line bg-surface text-ink placeholder:text-ink-soft focus:border-royal w-full rounded-full border py-3 pr-4 pl-11 text-sm outline-none"
      >
        <option value="">All arms</option>
        <option value="c">A</option>
        <option value="b">B</option>
        <option value="c">C</option>
        <option value="d">D</option>
        <option value="e">E</option>
      </select>
      <select
        value={searchStreams}
        onChange={(event) => setSearchStreams(event.target.value)}
        className="border-line bg-surface text-ink placeholder:text-ink-soft focus:border-royal w-full rounded-full border py-3 pr-4 pl-11 text-sm outline-none"
      >
        <option value="">All streams</option>
        <option value="c">C</option>
        <option value="r">R</option>
        <option value="o">O</option>
      </select>
      <select
        value={searchProfession}
        onChange={(event) => setSearchProfession(event.target.value)}
        className="border-line bg-surface text-ink placeholder:text-ink-soft focus:border-royal w-full rounded-full border py-3 pr-4 pl-11 text-sm outline-none"
      >
        <option value="">Any profession</option>
        <option value="catering-services">Catering Services</option>
        <option value="human-resources">Human Resources</option>
        <option value="public-service">Public Services</option>
        <option value="engineering">Engineering</option>
        <option value="agriculture">Agriculture</option>
      </select>
      <select
        value={searchCity}
        onChange={(event) => setSearchCity(event.target.value)}
        className="border-line bg-surface text-ink placeholder:text-ink-soft focus:border-royal w-full rounded-full border py-3 pr-4 pl-11 text-sm outline-none"
      >
        <option value="">Any City</option>
        <option value="abuja">Abuja</option>
        <option value="port-harcourt">Port Harcourt</option>
        <option value="lagos">Lagos</option>
        <option value="aba">Aba</option>
        <option value="toronto">Toronto</option>
      </select>
    </div>
  );
}
