"use client";

import { useState, FormEvent } from "react";

export function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubscribed(true);
  }

  return (
    <form className="mt-6" onSubmit={handleSubmit}>
      <label
        htmlFor="newsletter"
        className="text-xs font-semibold uppercase tracking-wider text-ink-faint"
      >
        Newsletter
      </label>
      <div className="mt-2 flex overflow-hidden rounded-full glass">
        <input
          id="newsletter"
          type="email"
          required
          placeholder="you@college.edu"
          className="w-full bg-transparent px-4 py-2.5 text-sm text-white placeholder:text-ink-faint focus:outline-none"
        />
        <button
          type="submit"
          className="focus-ring shrink-0 bg-gradient-to-r from-royal to-electric px-4 py-2.5 text-sm font-semibold text-white"
        >
          {subscribed ? "Joined" : "Join"}
        </button>
      </div>
    </form>
  );
}
