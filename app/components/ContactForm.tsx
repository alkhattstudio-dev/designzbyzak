"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "success" | "error";

type ContactFormProps = {
  initialProject?: string;
  projectTypes?: string[];
  budgetOptions?: string[];
  successHeading?: string;
  successMessage?: string;
  privacyLine?: string;
};

const DEFAULT_TYPES = [
  "Collaboration",
  "Space / commission",
  "Licensing",
  "Brand identity",
  "Live calligraphy",
  "Artwork",
  "Other",
];
const DEFAULT_BUDGETS = ["Under £1k", "£1k – £2.5k", "£2.5k – £5k", "£5k+", "Not set yet"];

// Which option reveals the "event location" field.
function isLive(option: string) {
  return option.toLowerCase().includes("live calligraphy");
}

export default function ContactForm({
  initialProject = "",
  projectTypes,
  budgetOptions,
  successHeading = "Thank you.",
  successMessage = "I’ll reply within 3 working days.",
  privacyLine = "",
}: ContactFormProps) {
  const TYPE_OPTIONS = projectTypes && projectTypes.length ? projectTypes : DEFAULT_TYPES;
  const BUDGET_OPTIONS = budgetOptions && budgetOptions.length ? budgetOptions : DEFAULT_BUDGETS;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [brand, setBrand] = useState("");
  const [project, setProject] = useState(initialProject);
  const [typeOfWork, setTypeOfWork] = useState<string[]>([]);
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");
  const [eventLocation, setEventLocation] = useState("");

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const showEventLocation = typeOfWork.some(isLive);

  function toggleType(option: string) {
    setTypeOfWork((prev) =>
      prev.includes(option) ? prev.filter((o) => o !== option) : [...prev, option]
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    // Inline validation of required fields.
    if (!name.trim() || !email.trim() || !website.trim() || !brand.trim() || typeOfWork.length === 0 || !deadline || !budget) {
      setError("Please fill in all required fields (marked *).");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          website,
          brand,
          project,
          typeOfWork,
          deadline,
          budget,
          eventLocation: showEventLocation ? eventLocation : "",
        }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const field =
    "w-full border border-ink/20 bg-transparent px-4 py-3 text-ink placeholder:text-stone focus:border-ink focus:outline-none";
  const label = "mb-2 block text-xs font-medium uppercase tracking-widest text-stone";

  if (status === "success") {
    return (
      <div className="border border-ink/15 p-10 text-center">
        <p className="font-display text-3xl text-ink">{successHeading}</p>
        <p className="mt-3 text-stone">{successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="name">Name *</label>
          <input id="name" className={field} value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label className={label} htmlFor="email">Email *</label>
          <input id="email" type="email" className={field} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="website">Website or Instagram *</label>
          <input id="website" className={field} value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="@handle or https://" />
        </div>
        <div>
          <label className={label} htmlFor="brand">Brand or company *</label>
          <input id="brand" className={field} value={brand} onChange={(e) => setBrand(e.target.value)} />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="project">What&rsquo;s the product or project?</label>
        <textarea id="project" rows={4} className={field} value={project} onChange={(e) => setProject(e.target.value)} />
      </div>

      {/* Type of work — multi-select */}
      <div>
        <span className={label}>Type of work *</span>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {TYPE_OPTIONS.map((option) => {
            const checked = typeOfWork.includes(option);
            return (
              <label
                key={option}
                className={`flex cursor-pointer items-start gap-3 border p-3 text-sm transition ${
                  checked ? "border-ink bg-ink/5" : "border-ink/20 hover:border-ink/40"
                }`}
              >
                <input
                  type="checkbox"
                  className="mt-1 accent-[color:var(--color-gold)]"
                  checked={checked}
                  onChange={() => toggleType(option)}
                />
                <span className="text-ink/80">{option}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Event location — only for live calligraphy */}
      {showEventLocation && (
        <div>
          <label className={label} htmlFor="eventLocation">Event location (for live calligraphy)</label>
          <input id="eventLocation" className={field} value={eventLocation} onChange={(e) => setEventLocation(e.target.value)} />
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="deadline">Deadline *</label>
          <input id="deadline" type="date" className={field} value={deadline} onChange={(e) => setDeadline(e.target.value)} />
        </div>
        <div>
          <label className={label} htmlFor="budget">Budget range *</label>
          <select id="budget" className={field} value={budget} onChange={(e) => setBudget(e.target.value)}>
            <option value="" disabled>Select…</option>
            {BUDGET_OPTIONS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>

      {error && <p className="text-sm text-gold">{error}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-ink px-8 py-4 text-sm uppercase tracking-widest text-paper transition hover:bg-gold disabled:opacity-50"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>

      {status === "error" && (
        <p className="text-sm text-gold">Something went wrong — please try again, or email me directly.</p>
      )}

      {privacyLine && <p className="text-xs leading-relaxed text-stone">{privacyLine}</p>}
    </form>
  );
}
