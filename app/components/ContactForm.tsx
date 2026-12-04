"use client";

import { useState } from "react";
import { siteConfig } from "../lib/siteConfig";

type Status = "idle" | "sending" | "success" | "error";

// Enquiry form posting to Web3Forms (no backend). Paste your access key into
// siteConfig.web3formsAccessKey to activate it.
export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    formData.append("access_key", siteConfig.web3formsAccessKey);
    formData.append("from_name", siteConfig.name);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (data.success) {
        setStatus("success");
        e.currentTarget.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full border border-ink/20 bg-transparent px-4 py-3 text-ink placeholder:text-stone focus:border-ink focus:outline-none";

  if (status === "success") {
    return (
      <div className="border border-ink/15 p-8 text-center">
        <p className="font-display text-2xl text-ink">Thank you.</p>
        <p className="mt-2 text-stone">Your enquiry is on its way — I&rsquo;ll be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* Honeypot spam trap (hidden from people) */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="topic" className="mb-2 block text-xs font-medium uppercase tracking-widest text-stone">
          What&rsquo;s this about?
        </label>
        <select id="topic" name="topic" defaultValue="Brand project" className={field}>
          <option>Brand project</option>
          <option>Calligraphy commission</option>
          <option>Something else</option>
        </select>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input name="name" required placeholder="Your name" className={field} />
        <input name="email" type="email" required placeholder="Your email" className={field} />
      </div>
      <textarea name="message" required rows={6} placeholder="Tell me a little about it" className={field} />

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      {status === "error" && (
        <p className="text-sm text-gold">
          Something went wrong. Please email {siteConfig.email} directly.
        </p>
      )}
    </form>
  );
}
