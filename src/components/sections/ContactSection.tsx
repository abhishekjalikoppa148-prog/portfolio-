"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { SectionHeader } from "@/components/sections/SectionHeader";

interface ContactSectionProps {
  subject: string;
  onSubjectChange: (value: string) => void;
}

export function ContactSection({
  subject,
  onSubjectChange,
}: ContactSectionProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const validate = () => {
    if (name.trim().length < 2) return "Please enter your full name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) return "Please enter a concise subject.";
    if (message.trim().length < 10) {
      return "Please enter a message of at least 10 characters.";
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setFeedback(validationError);
      return;
    }

    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setFeedback(
          data?.error ||
            "Unable to deliver via server email right now. Please email directly below."
        );
        return;
      }

      setStatus("success");
      setFeedback("Thank you! Your message has been sent to Abhishek J.");
      setName("");
      setEmail("");
      onSubjectChange("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(
        "Network error while sending your message. You can also reach me directly via email."
      );
    }
  };

  const mailtoFallback = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    subject || "Portfolio Inquiry"
  )}&body=${encodeURIComponent(message ? `From: ${name} (${email})\n\n${message}` : "")}`;

  return (
    <section
      id="contact"
      className="relative py-20 sm:py-28 bg-[var(--bg-secondary)]/55"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          title="Let’s Connect"
          subtitle="Open to Software Development Intern, AI/ML Intern, and collaborative engineering conversations."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6 }}
            className="space-y-4 lg:col-span-5"
          >
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="group flex items-center justify-between rounded-3xl luxury-glass p-5 transition hover:-translate-y-1 hover:border-[#c9a96e]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#c9a96e]/45 bg-[#c9a96e]/12 text-[var(--accent-gold-strong)]">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
                    Direct Email
                  </p>
                  <p className="truncate text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    {PERSONAL_INFO.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition group-hover:text-[var(--accent-gold-strong)]" />
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-3xl luxury-glass p-5 transition hover:-translate-y-1 hover:border-[#c9a96e]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#c9a96e]/45 bg-[#c9a96e]/12 text-[var(--accent-gold-strong)]">
                  <GitHubIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
                    GitHub Profile
                  </p>
                  <p className="truncate text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    github.com/abhishekjalikoppa148-prog
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition group-hover:text-[var(--accent-gold-strong)]" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-3xl luxury-glass p-5 transition hover:-translate-y-1 hover:border-[#c9a96e]"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#c9a96e]/45 bg-[#c9a96e]/12 text-[var(--accent-gold-strong)]">
                  <LinkedInIcon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-[family-name:var(--font-jetbrains)] uppercase tracking-[0.16em] text-[var(--accent-gold-strong)]">
                    LinkedIn
                  </p>
                  <p className="truncate text-sm sm:text-base font-semibold text-[var(--text-primary)]">
                    linkedin.com/in/abhishek-j-4b33b3311
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] transition group-hover:text-[var(--accent-gold-strong)]" />
            </a>
          </motion.div>

          {/* Validated Contact Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-70px" }}
            transition={{ duration: 0.6 }}
            className="rounded-[30px] luxury-glass gold-shimmer-border p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or colleague name"
                  className="mt-2 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-2 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20"
                />
              </div>
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                required
                value={subject}
                onChange={(e) => onSubjectChange(e.target.value)}
                placeholder="Internship Opportunity / Project Collaboration"
                className="mt-2 w-full rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20"
              />
            </div>

            <div className="mt-5">
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details about the role, project, or inquiry..."
                className="mt-2 w-full resize-y rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none transition focus:border-[#c9a96e] focus:ring-2 focus:ring-[#c9a96e]/20"
              />
            </div>

            {/* Status Feedback */}
            {status === "success" && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 rounded-2xl border border-emerald-600/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{feedback}</span>
              </div>
            )}

            {status === "error" && (
              <div
                role="alert"
                className="mt-5 flex flex-col gap-2 rounded-2xl border border-amber-600/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200"
              >
                <div className="flex items-center gap-2.5">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
                <a
                  href={mailtoFallback}
                  className="self-start text-xs font-semibold underline decoration-[#c9a96e] underline-offset-4"
                >
                  Open in default email client →
                </a>
              </div>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs text-[var(--text-secondary)]">
                Delivered directly to{" "}
                <span className="font-medium text-[var(--text-primary)]">
                  {PERSONAL_INFO.email}
                </span>
              </p>

              <button
                type="submit"
                disabled={status === "submitting"}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#b8924a] via-[#d4af37] to-[#c9a96e] px-7 py-3.5 text-sm font-semibold text-[#1e1e22] shadow-[0_14px_30px_-12px_rgba(184,146,74,0.65)] transition hover:-translate-y-0.5 hover:brightness-105 disabled:opacity-65 disabled:cursor-not-allowed"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
