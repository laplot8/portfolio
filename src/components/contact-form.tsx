"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send, AlertCircle } from "lucide-react";

import { personal } from "@/lib/data";
import { Button } from "@/components/ui/button";

type Status = "idle" | "loading" | "success" | "error";

type FieldErrors = {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
};

function validateFields(name: string, email: string, phone: string, message: string): FieldErrors {
  const errors: FieldErrors = {};

  if (!name.trim()) {
    errors.name = "Name is required";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!phone.trim()) {
    errors.phone = "Phone number is required";
  } else if (!/^[\+\d\s\-()]{8,20}$/.test(phone.trim())) {
    errors.phone = "Please enter a valid phone number";
  }

  if (!message.trim()) {
    errors.message = "Message is required";
  } else if (message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters";
  }

  return errors;
}

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  function handleBlur(field: string, value: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const allErrors = validateFields(
      field === "name" ? value : "",
      field === "email" ? value : "",
      field === "phone" ? value : "",
      field === "message" ? value : ""
    );
    setFieldErrors((prev) => ({
      ...prev,
      [field]: allErrors[field as keyof FieldErrors],
    }));
  }

  function handleChange(field: string, value: string) {
    if (touched[field]) {
      const dummyName = field === "name" ? value : "placeholder";
      const dummyEmail = field === "email" ? value : "a@b.co";
      const dummyPhone = field === "phone" ? value : "0300-1234567";
      const dummyMessage = field === "message" ? value : "long enough message";
      const allErrors = validateFields(dummyName, dummyEmail, dummyPhone, dummyMessage);
      setFieldErrors((prev) => ({
        ...prev,
        [field]: allErrors[field as keyof FieldErrors],
      }));
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const message = String(formData.get("message") ?? "");
    const portfolio_topic_confirm = String(
      formData.get("portfolio_topic_confirm") ?? ""
    );

    // Client-side validation
    const errors = validateFields(name, email, phone, message);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setTouched({ name: true, email: true, message: true });
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    setFieldErrors({});

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, message, portfolio_topic_confirm }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("Network error — please try again or email me directly.");
    }
  }

  if (status === "success") {
    return (
      <div className="glass flex h-full min-h-80 flex-col items-center justify-center gap-3 rounded-2xl p-8 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-success/10">
          <CheckCircle2 size={32} className="text-success" aria-hidden="true" />
        </div>
        <p className="font-heading text-lg font-semibold">Message sent</p>
        <p className="max-w-xs text-sm text-muted-foreground">
          Thanks for reaching out — I&apos;ll get back to you as soon as I can.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setTouched({});
            setFieldErrors({});
          }}
          className="mt-3 text-sm text-primary hover:underline"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-border bg-[#14141e] p-6 sm:p-8"
    >
      <div className="space-y-5">
        <div
          className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
          aria-hidden="true"
        >
          <label htmlFor="portfolio_topic_confirm">
            Leave this field blank
          </label>
          <input
            id="portfolio_topic_confirm"
            name="portfolio_topic_confirm"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div>
          <label htmlFor="name" className="text-sm font-medium text-foreground">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            onBlur={(e) => handleBlur("name", e.target.value)}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`input-animated mt-2 h-11 w-full rounded-lg border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              fieldErrors.name && touched.name
                ? "border-destructive"
                : "border-border-strong"
            }`}
            placeholder="Your name"
          />
          {fieldErrors.name && touched.name && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-destructive">
              <AlertCircle size={12} />
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="text-sm font-medium text-foreground">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            onBlur={(e) => handleBlur("email", e.target.value)}
            onChange={(e) => handleChange("email", e.target.value)}
            className={`input-animated mt-2 h-11 w-full rounded-lg border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              fieldErrors.email && touched.email
                ? "border-destructive"
                : "border-border-strong"
            }`}
            placeholder="you@example.com"
          />
          {fieldErrors.email && touched.email && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-destructive">
              <AlertCircle size={12} />
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="text-sm font-medium text-foreground">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            onBlur={(e) => handleBlur("phone", e.target.value)}
            onChange={(e) => handleChange("phone", e.target.value)}
            className={`input-animated mt-2 h-11 w-full rounded-lg border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              fieldErrors.phone && touched.phone
                ? "border-destructive"
                : "border-border-strong"
            }`}
            placeholder="0300-1234567"
          />
          {fieldErrors.phone && touched.phone && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-destructive">
              <AlertCircle size={12} />
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="text-sm font-medium text-foreground">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            onBlur={(e) => handleBlur("message", e.target.value)}
            onChange={(e) => handleChange("message", e.target.value)}
            className={`input-animated mt-2 w-full resize-none rounded-lg border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
              fieldErrors.message && touched.message
                ? "border-destructive"
                : "border-border-strong"
            }`}
            placeholder="What are you looking to build?"
          />
          {fieldErrors.message && touched.message && (
            <p className="mt-1.5 flex items-center gap-1 text-xs text-destructive">
              <AlertCircle size={12} />
              {fieldErrors.message}
            </p>
          )}
        </div>

        {status === "error" ? (
          <div
            role="alert"
            aria-live="polite"
            className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive"
          >
            {errorMessage}{" "}
            <a href={`mailto:${personal.email}`} className="underline">
              Email me instead
            </a>
            .
          </div>
        ) : null}

        <Button type="submit" disabled={status === "loading"} className="w-full">
          {status === "loading" ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <Send size={16} />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
