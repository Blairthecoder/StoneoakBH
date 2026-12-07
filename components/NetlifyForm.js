"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

// Netlify Forms on the Next.js runtime: forms are registered from public/__forms.html
// and submitted here with fetch to that static file.
export default function NetlifyForm({ name, className, children, submitLabel = "Submit", successPath = "/thank-you" }) {
  const router = useRouter();
  const [status, setStatus] = useState("idle");

  async function onSubmit(event) {
    event.preventDefault();
    setStatus("sending");
    const data = new FormData(event.currentTarget);
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(data).toString(),
      });
      if (!res.ok) throw new Error(String(res.status));
      if (typeof window !== "undefined" && window.dataLayer) window.dataLayer.push({ event: "lead_form_submit", form_name: name });
      router.push(`${successPath}?form=${encodeURIComponent(name)}`);
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className={className} name={name} method="POST" data-netlify="true" netlify-honeypot="company-website" onSubmit={onSubmit}>
      <input type="hidden" name="form-name" value={name} />
      <p className="visually-hidden"><label>Leave this field empty<input name="company-website" tabIndex={-1} autoComplete="off" /></label></p>
      {children}
      {status === "error" && <p className="form-error" role="alert">Something went wrong. Please call 281-896-3537 or try again.</p>}
      <button className="button" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : submitLabel}</button>
    </form>
  );
}
