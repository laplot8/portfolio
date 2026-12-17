"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/lib/data";

export function ContactForm() {
  const [state, setState] = useState<"ready" | "sending" | "sent" | "failed">(
    "ready",
  );
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (state === "sending") return;
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error();
      form.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  }
  return (
    <form
      className="panel space-y-5"
      onSubmit={submit}
      onChange={() => {
        if (state === "sent") setState("ready");
      }}
    >
      <input
        type="text"
        hidden
        tabIndex={-1}
        autoComplete="off"
        name="portfolio_topic_confirm"
      />
      <label>
        Your name
        <input
          required
          name="name"
          autoComplete="name"
          maxLength={100}
          pattern=".*\S.*"
        />
      </label>
      <label>
        Email address
        <input
          required
          type="email"
          name="email"
          autoComplete="email"
          maxLength={254}
        />
      </label>
      <label>
        Project or question
        <textarea required name="message" rows={4} maxLength={5000} />
      </label>
      <button className="action" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}{" "}
        <ArrowUpRight size={16} />
      </button>
      <div role="status" className="text-sm">
        {state === "sent" &&
          "Thanks for reaching out. Your message has been sent."}
        {state === "failed" && (
          <>
            Your message couldn’t be sent. Please email{" "}
            <a className="underline" href={`mailto:${personal.email}`}>
              {personal.email}
            </a>
            .
          </>
        )}
      </div>
    </form>
  );
}
