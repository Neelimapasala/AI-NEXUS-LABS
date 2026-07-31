"use client";

import { useState, FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { domains } from "@/data/domains";
import { Button } from "@/components/ui/Button";

const inputClasses =
  "w-full rounded-xl glass px-4 py-3 text-sm text-white placeholder:text-ink-faint focus:outline-none focus:border-electric/60 transition-colors";
const labelClasses = "mb-2 block text-xs font-semibold uppercase tracking-wider text-ink-faint";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 900);
  }

  if (submitted) {
    return (
      <div className="glass flex flex-col items-center rounded-3xl p-12 text-center">
        <CheckCircle2 className="h-12 w-12 text-gold" />
        <h3 className="mt-4 text-xl font-semibold text-white">
          Message received
        </h3>
        <p className="mt-2 max-w-sm text-sm text-ink-muted">
          Thanks for reaching out. We&apos;ll get back to you within 24 hours
          with next steps for your project.
        </p>
        <Button
          className="mt-6"
          variant="secondary"
          onClick={() => setSubmitted(false)}
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelClasses}>
            Full Name
          </label>
          <input id="name" name="name" type="text" required placeholder="Your name" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="you@college.edu" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="phone" className={labelClasses}>
            Phone
          </label>
          <input id="phone" name="phone" type="tel" required placeholder="+91 00000 00000" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="college" className={labelClasses}>
            College / Company
          </label>
          <input id="college" name="college" type="text" placeholder="Your college or company" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="branch" className={labelClasses}>
            Branch / Program
          </label>
          <input id="branch" name="branch" type="text" placeholder="e.g. CSE, M.Tech AI, MCA" className={inputClasses} />
        </div>
        <div>
          <label htmlFor="domain" className={labelClasses}>
            Project Domain
          </label>
          <select id="domain" name="domain" defaultValue="" className={inputClasses}>
            <option value="" disabled>
              Select a domain
            </option>
            {domains.map((d) => (
              <option key={d.title} value={d.title} className="bg-navy-deep">
                {d.title}
              </option>
            ))}
            <option value="Other" className="bg-navy-deep">
              Other
            </option>
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label htmlFor="message" className={labelClasses}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Tell us about your project idea, timeline, and any specific requirements..."
          className={`${inputClasses} resize-none`}
        />
      </div>

      <Button type="submit" size="lg" className="mt-8 w-full justify-center sm:w-auto" disabled={submitting}>
        {submitting ? "Sending..." : "Send Message"}
        <Send className="h-4 w-4" />
      </Button>
    </form>
  );
}
