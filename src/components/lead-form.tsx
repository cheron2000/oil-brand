"use client";

import { useState, type FormEvent } from "react";
import { products } from "@/lib/products";

type LeadFormProps = { selectedProduct?: string; source?: string };

export function LeadForm({ selectedProduct = "", source = "website" }: LeadFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setFeedback("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "Could not submit your enquiry.");
      setStatus("success");
      setFeedback("Thank you. Your enquiry has been received. Our team will contact you.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <form className="lead-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>Your name <span>*</span><input name="customer_name" autoComplete="name" required maxLength={100} placeholder="Enter your name" /></label>
        <label>Mobile number <span>*</span><input name="phone" type="tel" inputMode="tel" autoComplete="tel" required maxLength={20} placeholder="10-digit mobile number" /></label>
        <label>Interested in <span>*</span><select name="product_slug" required defaultValue={selectedProduct}>
          <option value="" disabled>Select an oil</option>
          {products.map((product) => <option key={product.slug} value={product.slug}>{product.name}</option>)}
        </select></label>
        <label>Approximate quantity<input name="quantity" maxLength={80} placeholder="e.g. 2 litres or 5 bottles" /></label>
        <label className="form-grid__wide">Your area / locality <span>*</span><input name="locality" autoComplete="address-level2" required maxLength={120} placeholder="Your area in or around Pune" /></label>
        <label className="form-grid__wide">Additional message<textarea name="message" rows={4} maxLength={1000} placeholder="What would you like to know? (optional)" /></label>
      </div>
      <input type="hidden" name="source" value={source} />
      <label className="honeypot" aria-hidden="true">Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <button className="button button--dark form-submit" type="submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending enquiry…" : "Send enquiry"} <span aria-hidden="true">↗</span>
      </button>
      {feedback && <p className={"form-feedback form-feedback--" + status} role="status">{feedback}</p>}
      <p className="form-note">Your details are used only to respond to this enquiry. Payments and order confirmation are handled manually.</p>
    </form>
  );
}
