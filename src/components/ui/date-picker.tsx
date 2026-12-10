"use client";
import { CalendarDays } from "lucide-react";

import { useState } from "react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/style.css";
type DatePickerProps = {
  value?: Date;
  onChange: (date: Date | undefined) => void;
};
export function DatePicker({ value, onChange }: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      {isOpen && (
        <DayPicker
          mode="single"
          className="fgc-calendar"
          captionLayout="dropdown"
          selected={value}
          onSelect={(date) => {
            onChange(date);
            setIsOpen(false);
          }}
        />
      )}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="border-line bg-background text-ink focus:border-royal focus:ring-royal/20 flex w-full items-center justify-between rounded-xl border px-4 py-3 transition focus:ring-2"
      >
        <span>{value ? value.toLocaleDateString("en-GB") : "DD.MM.YYYY"}</span>
        <CalendarDays size={20} />
      </button>
    </>
  );
}
