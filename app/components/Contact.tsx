"use client";

import { useState } from "react";

const inputClass =
  "w-full rounded-xl border-[1.5px] border-navy/30 bg-cream px-4 py-2.5 text-navy placeholder-navy-soft/60 transition focus:border-navy focus:outline-none focus:ring-2 focus:ring-coral/40";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          name: formData.name,
          email: formData.email,
          message: formData.message,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setStatus("idle"), 3000);
      } else {
        console.error("Web3Forms error:", result);
        setStatus("error");
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 pb-16 pt-24 md:px-8 md:pt-28"
    >
      <div className="mb-12 text-center">
        <p className="section-label">05 / contact</p>
        <h2 className="mb-5 font-display text-[40px] font-bold leading-none tracking-tight md:text-6xl lg:text-[80px]">
          Let&apos;s build something <span className="text-coral">useful.</span>
        </h2>
        <p className="text-lg text-navy-soft">
          Hiring for 2027, or just want to talk about a project? My inbox is
          open.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="flex flex-col justify-center gap-3 rounded-3xl bg-navy p-8 text-cream">
          <p className="mb-2 font-hand text-2xl text-butter">find me here →</p>
          <a
            href="mailto:suha.m.qazi@gmail.com"
            className="text-lg font-semibold hover:text-butter"
          >
            suha.m.qazi@gmail.com
          </a>
          <a
            href="https://github.com/suhaqazi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-butter"
          >
            github.com/suhaqazi ↗
          </a>
          <a
            href="https://linkedin.com/in/suha-qazi"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-butter"
          >
            linkedin.com/in/suha-qazi ↗
          </a>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-4 rounded-3xl border-[1.5px] border-navy bg-white p-8"
        >
          <div>
            <label htmlFor="name" className="mb-1 block text-sm font-medium">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className={inputClass}
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className={inputClass}
              placeholder="you@company.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-1 block text-sm font-medium">
              Message
            </label>
            <textarea
              id="message"
              rows={4}
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              className={inputClass}
              placeholder="Hi Suha, I saw your work on..."
            />
          </div>
          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full rounded-full bg-coral px-4 py-3 font-semibold text-coral-ink transition hover:bg-coral-dark hover:text-white disabled:opacity-50"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          {status === "success" && (
            <p className="text-center text-sm text-[#1F7A5A]">
              Message sent. I&apos;ll reply soon.
            </p>
          )}
          {status === "error" && (
            <p className="text-center text-sm text-coral-dark">
              That didn&apos;t send. Try emailing me directly.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
