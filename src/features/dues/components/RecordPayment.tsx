"use client";

import { useState, type FormEvent } from "react";

export default function RecordPayment() {
  const [purpose, setPurpose] = useState("Annual dues 2026");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [reference, setReference] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Demo only: this payment has not been sent or saved.");
  }

  return (
    <section className="border-line bg-surface rounded-2xl border p-5">
      <h2 className="text-ink text-lg font-bold">Record a payment</h2>

      <p className="bg-background text-ink-soft mt-4 rounded-xl p-3 text-xs leading-relaxed">
        The app keeps records only. It never takes card payments or holds money.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div>
          <label
            htmlFor="payment-purpose"
            className="text-ink mb-2 block text-sm font-medium"
          >
            For
          </label>
          <select
            id="payment-purpose"
            value={purpose}
            onChange={(event) => setPurpose(event.target.value)}
            required
            className="border-line bg-surface text-ink w-full rounded-xl border px-4 py-3 text-sm"
          >
            <option>Annual dues 2026</option>
            <option>20th anniversary levy</option>
            <option>JSS1 block project</option>
            <option>Welfare contribution</option>
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="payment-amount"
              className="text-ink mb-2 block text-sm font-medium"
            >
              Amount (₦)
            </label>
            <input
              id="payment-amount"
              type="number"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
              min="1"
              placeholder="e.g. 25000"
              className="border-line bg-surface text-ink w-full rounded-xl border px-4 py-3 text-sm"
            />
          </div>

          <div>
            <label
              htmlFor="payment-date"
              className="text-ink mb-2 block text-sm font-medium"
            >
              Date paid
            </label>
            <input
              id="payment-date"
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
              required
              className="border-line bg-surface text-ink w-full rounded-xl border px-4 py-3 text-sm"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="payment-reference"
            className="text-ink mb-2 block text-sm font-medium"
          >
            Bank transfer reference
          </label>
          <input
            id="payment-reference"
            type="text"
            value={reference}
            onChange={(event) => setReference(event.target.value)}
            required
            placeholder="e.g. TRF-26-1032"
            className="border-line bg-surface text-ink w-full rounded-xl border px-4 py-3 text-sm"
          />
        </div>

        <div>
          <label
            htmlFor="payment-receipt"
            className="text-ink mb-2 block text-sm font-medium"
          >
            Receipt or screenshot (optional)
          </label>
          <input
            id="payment-receipt"
            type="file"
            accept="image/*,.pdf"
            className="border-line bg-surface text-ink w-full rounded-xl border p-3 text-sm"
          />
        </div>

        <button
          type="submit"
          className="bg-royal w-full rounded-full px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Record payment
        </button>
        {message && (
          <p role="status" className="text-ink-soft text-sm">
            {message}
          </p>
        )}
      </form>
    </section>
  );
}
