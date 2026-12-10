import React from "react";
interface FeatureCardProps {
  number?: string;
  title: string;
  description: string;
}

export default function FeatureCard({
  number,
  title,
  description,
}: FeatureCardProps) {
  return (
    <div>
      <div className="border-line bg-surface h-full min-h-52 rounded-2xl border p-8">
        <p className="text-royal mb-4 text-2xl font-black">{number}</p>
        <h3 className="text-ink mb-3 text-xl font-bold">{title}</h3>
        <p className="text-ink-soft leading-7">{description}</p>
      </div>
    </div>
  );
}
