"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
  Send,
  X,
} from "lucide-react";

export default function ContactForm({ emailDeliveryConfigured }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const submittingRef = useRef(false);

  useEffect(() => {
    if (!toast) return undefined;

    const timeoutId = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(timeoutId);
  }, [toast]);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (submittingRef.current) return;

    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    submittingRef.current = true;
    setIsSubmitting(true);
    setToast(null);

    const formData = new FormData(form);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
      website: String(formData.get("website") ?? "").trim(),
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error(
          "The contact service returned an invalid response. Your message was not sent.",
        );
      }

      if (!response.ok) {
        throw new Error(
          typeof result.error === "string"
            ? result.error
            : "Your message could not be sent. Please try again.",
        );
      }

      form.reset();
      setToast({
        type: "success",
        message: "Your message was sent successfully. Thanks for reaching out.",
      });
    } catch (error) {
      setToast({
        type: "error",
        message:
          error instanceof TypeError
            ? "The contact service could not be reached. Your message was not sent."
            : error instanceof Error
              ? error.message
              : "Your message was not sent. Please try again.",
      });
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <div className="rounded-3xl border border-line bg-surface/70 p-5 shadow-2xl shadow-black/20 sm:p-7 lg:p-8">
        <div className="flex items-start gap-3">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
            <Send className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Send Me a Message
            </h3>
            <p className="mt-1.5 text-sm text-muted">
              Share a few details and I&apos;ll get back to you.
            </p>
          </div>
        </div>

        <p
          id="email-delivery-status"
          role="status"
          className={`mt-5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
            emailDeliveryConfigured
              ? "border-accent/20 bg-accent/[0.04] text-zinc-300"
              : "border-amber-300/20 bg-amber-300/[0.04] text-amber-100/80"
          }`}
        >
          {emailDeliveryConfigured
            ? "Messages are sent securely through the server."
            : "Email delivery is not configured in this preview yet. Submissions will not be sent until Resend is set up on the server."}
        </p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-2 block text-sm font-medium text-zinc-200"
              >
                Full Name <span className="text-accent">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                required
                maxLength={100}
                className="min-h-12 w-full rounded-xl border border-line bg-base/80 px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 hover:border-zinc-600 focus:border-accent/60"
              />
            </div>
            <div>
              <label
                htmlFor="contact-email"
                className="mb-2 block text-sm font-medium text-zinc-200"
              >
                Email Address <span className="text-accent">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                required
                maxLength={254}
                className="min-h-12 w-full rounded-xl border border-line bg-base/80 px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 hover:border-zinc-600 focus:border-accent/60"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Subject <span className="text-accent">*</span>
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="What would you like to discuss?"
              required
              maxLength={160}
              className="min-h-12 w-full rounded-xl border border-line bg-base/80 px-4 text-sm text-white outline-none transition-colors placeholder:text-zinc-600 hover:border-zinc-600 focus:border-accent/60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-2 block text-sm font-medium text-zinc-200"
            >
              Message <span className="text-accent">*</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Write your message here..."
              required
              minLength={10}
              maxLength={5000}
              className="min-h-36 w-full resize-y rounded-xl border border-line bg-base/80 px-4 py-3 text-sm leading-relaxed text-white outline-none transition-colors placeholder:text-zinc-600 hover:border-zinc-600 focus:border-accent/60"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
          >
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-xl bg-accent px-5 text-sm font-semibold text-base transition-all duration-300 hover:bg-accent-soft hover:shadow-lg hover:shadow-accent/15 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <LoaderCircle
                  className="h-4 w-4 animate-spin"
                  aria-hidden="true"
                />
                Sending Message...
              </>
            ) : (
              <>
                Send Message
                <Send className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      </div>

      {toast ? (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          aria-live={toast.type === "error" ? "assertive" : "polite"}
          className={`fixed bottom-5 left-5 right-5 z-[60] mx-auto flex max-w-md items-start gap-3 rounded-2xl border p-4 shadow-2xl shadow-black/40 sm:left-auto sm:right-6 ${
            toast.type === "error"
              ? "border-red-400/30 bg-[#171012] text-red-100"
              : "border-accent/30 bg-[#10150b] text-zinc-100"
          }`}
        >
          {toast.type === "error" ? (
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-300" />
          ) : (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          )}
          <p className="flex-1 text-sm leading-relaxed">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="rounded-lg p-1 text-current/70 transition-colors hover:text-current"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </>
  );
}
