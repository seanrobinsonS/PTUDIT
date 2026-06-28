"use client";

import { useState, useRef } from "react";
import { Send, CheckCircle, AlertCircle, Loader } from "lucide-react";

interface FormData {
  name: string;
  company: string;
  country: string;
  email: string;
  species: string;
  volume: string;
  message: string;
}

const initialForm: FormData = {
  name: "",
  company: "",
  country: "",
  email: "",
  species: "",
  volume: "",
  message: "",
};

const woodSpecies = [
  "Teak (Jati)",
  "Merbau",
  "Red Meranti",
  "White Meranti",
  "Ulin / Ironwood",
  "Nyatoh",
  "Kapur",
  "Multiple species",
  "Other / Not sure",
];

type Status = "idle" | "loading" | "success" | "error";

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [status, setStatus] = useState<Status>("idle");
  const firstErrorRef = useRef<HTMLElement | null>(null);

  function validate(): boolean {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Full name is required.";
    if (!form.company.trim()) e.company = "Company name is required.";
    if (!form.country.trim()) e.country = "Country is required.";
    if (!form.email.trim()) {
      e.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Please enter a valid email address.";
    }
    if (!form.message.trim()) e.message = "Please describe your inquiry.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("loading");
    try {
      await new Promise((r) => setTimeout(r, 1200));
      setStatus("success");
      setForm(initialForm);
      setErrors({});
    } catch {
      setStatus("error");
    }
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  if (status === "success") {
    return (
      <div
        className="flex flex-col items-center justify-center text-center py-16 px-6 bg-green-50 rounded-2xl border border-green-200"
        role="status"
        aria-live="polite"
      >
        <CheckCircle size={48} className="text-green-600 mb-4" aria-hidden="true" />
        <h3 className="text-xl font-bold text-green-800 mb-2">Inquiry Received!</h3>
        <p className="text-green-700 text-sm max-w-sm leading-relaxed mb-6">
          Thank you for reaching out. Our team will review your inquiry and respond within
          48 business hours.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="px-5 py-2 text-sm font-semibold bg-green-700 text-white rounded-lg hover:bg-green-800 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-green-600"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  const inputBase =
    "w-full px-4 py-2.5 rounded-lg border text-sm text-stone-800 placeholder:text-stone-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--forest)] transition-colors";
  const inputNormal = `${inputBase} border-stone-300 bg-white hover:border-stone-400`;
  const inputError = `${inputBase} border-red-400 bg-red-50`;

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Timber inquiry form">
      {status === "error" && (
        <div
          className="flex items-start gap-3 p-4 mb-6 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
          <span>Something went wrong. Please try again or email us directly at info@ptudit.com.</span>
        </div>
      )}

      <div className="space-y-5">
        {/* Name + Company */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Full Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              className={errors.name ? inputError : inputNormal}
              aria-required="true"
              aria-describedby={errors.name ? "name-error" : undefined}
              aria-invalid={!!errors.name}
              placeholder="John Smith"
            />
            {errors.name && (
              <p id="name-error" className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.name}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="company" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Company Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={form.company}
              onChange={handleChange}
              className={errors.company ? inputError : inputNormal}
              aria-required="true"
              aria-describedby={errors.company ? "company-error" : undefined}
              aria-invalid={!!errors.company}
              placeholder="Your company"
            />
            {errors.company && (
              <p id="company-error" className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.company}
              </p>
            )}
          </div>
        </div>

        {/* Country + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="country" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Country <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="country"
              name="country"
              type="text"
              autoComplete="country-name"
              value={form.country}
              onChange={handleChange}
              className={errors.country ? inputError : inputNormal}
              aria-required="true"
              aria-describedby={errors.country ? "country-error" : undefined}
              aria-invalid={!!errors.country}
              placeholder="United States"
            />
            {errors.country && (
              <p id="country-error" className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.country}
              </p>
            )}
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Email Address <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              className={errors.email ? inputError : inputNormal}
              aria-required="true"
              aria-describedby={errors.email ? "email-error" : "email-help"}
              aria-invalid={!!errors.email}
              placeholder="you@company.com"
            />
            {errors.email ? (
              <p id="email-error" className="mt-1.5 text-xs text-red-600" role="alert">
                {errors.email}
              </p>
            ) : (
              <p id="email-help" className="mt-1.5 text-xs text-stone-400">
                We'll send the quote to this address.
              </p>
            )}
          </div>
        </div>

        {/* Species + Volume */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="species" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Wood Species of Interest
            </label>
            <select
              id="species"
              name="species"
              value={form.species}
              onChange={handleChange}
              className={`${inputNormal} cursor-pointer`}
            >
              <option value="">— Select a species —</option>
              {woodSpecies.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="volume" className="block text-sm font-semibold text-stone-700 mb-1.5">
              Estimated Volume / Quantity
            </label>
            <input
              id="volume"
              name="volume"
              type="text"
              value={form.volume}
              onChange={handleChange}
              className={inputNormal}
              placeholder="e.g. 1 × 20ft container, 20 CBM"
            />
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="message" className="block text-sm font-semibold text-stone-700 mb-1.5">
            Inquiry Details <span className="text-red-500" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={form.message}
            onChange={handleChange}
            className={`${errors.message ? inputError : inputNormal} resize-y min-h-[120px]`}
            aria-required="true"
            aria-describedby={errors.message ? "message-error" : "message-help"}
            aria-invalid={!!errors.message}
            placeholder="Please describe the timber specifications you need: species, dimensions (thickness × width × length), grade, moisture content, destination port, and any other requirements."
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-xs text-red-600" role="alert">
              {errors.message}
            </p>
          ) : (
            <p id="message-help" className="mt-1.5 text-xs text-stone-400">
              Include dimensions, grade, MC%, destination port, and delivery timeline.
            </p>
          )}
        </div>

        {/* Privacy note */}
        <p className="text-xs text-stone-400 leading-relaxed">
          Your information is used solely to respond to your inquiry. We do not share or sell
          your details to third parties.
        </p>

        {/* Submit */}
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[var(--forest)] text-white font-semibold rounded-lg text-sm hover:bg-[var(--forest-light)] disabled:opacity-60 disabled:cursor-not-allowed transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--forest)]"
          aria-disabled={status === "loading"}
        >
          {status === "loading" ? (
            <>
              <Loader size={16} className="animate-spin" aria-hidden="true" />
              Sending…
            </>
          ) : (
            <>
              <Send size={16} aria-hidden="true" />
              Send Inquiry
            </>
          )}
        </button>
      </div>
    </form>
  );
}
