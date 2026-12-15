"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send
} from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/lib/data";

type FieldName = "name" | "email" | "message";
type FormValues = Record<FieldName, string>;
type FormErrors = Partial<Record<FieldName, string>>;
type FormStatus = "idle" | "opened" | "copied" | "copy-failed";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const initialValues: FormValues = { name: "", email: "", message: "" };

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");

  const handleChange =
    (field: FieldName) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));
      setErrors((current) => {
        if (!current[field]) return current;
        const next = { ...current };
        delete next[field];
        return next;
      });
      if (status !== "idle") setStatus("idle");
    };

  const buildSubject = () => `Portfolio enquiry from ${values.name.trim() || "a visitor"}`;

  const buildBody = () =>
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      const firstInvalid = (Object.keys(nextErrors) as FieldName[])[0];
      if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
      buildSubject()
    )}&body=${encodeURIComponent(buildBody())}`;

    window.location.href = mailto;
    setStatus("opened");
  };

  const handleCopy = async () => {
    const text = `To: ${profile.email}\nSubject: ${buildSubject()}\n\n${buildBody()}`;

    try {
      if (!navigator.clipboard) throw new Error("Clipboard API unavailable");
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("copy-failed");
    }
  };

  return (
    <section id="contact" className="section">
      <div className="shell">
        <Reveal>
          <SectionHeading
            kicker="07 / Contact"
            title={
              <>
                Have an idea?
                <br />
                <span className="gold-text">Let&apos;s build it.</span>
              </>
            }
            description="I am open to collaboration and meaningful projects in web development and AI. Tell me what you are working on."
          />
        </Reveal>

        <div className="contact-grid">
          <Reveal delay={80}>
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-head">
                <p className="card-kicker">Send a message</p>
                <span className="form-badge">No backend needed</span>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={values.name}
                    onChange={handleChange("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    required
                  />
                  {errors.name ? (
                    <p className="field-error" id="contact-name-error">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="field">
                  <label htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={handleChange("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    required
                  />
                  {errors.email ? (
                    <p className="field-error" id="contact-email-error">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project, role or idea…"
                  value={values.message}
                  onChange={handleChange("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  required
                />
                {errors.message ? (
                  <p className="field-error" id="contact-message-error">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-gold">
                  <Send size={16} aria-hidden="true" />
                  Open in email app
                </button>
                <button type="button" className="btn btn-outline" onClick={handleCopy}>
                  <Copy size={15} aria-hidden="true" />
                  Copy message
                </button>
              </div>

              <p className="form-help">
                This form opens your own email app with the message pre-filled. Nothing is
                stored or sent to a server.
              </p>

              <div className="form-status" role="status" aria-live="polite">
                {status === "opened" ? (
                  <p>
                    <Check size={15} aria-hidden="true" />
                    Your email app should open now. If it did not, use “Copy message”.
                  </p>
                ) : null}
                {status === "copied" ? (
                  <p>
                    <Check size={15} aria-hidden="true" />
                    Message copied to your clipboard.
                  </p>
                ) : null}
                {status === "copy-failed" ? (
                  <p className="is-error">
                    Copying was blocked by your browser. Select the text in the fields and
                    copy it manually.
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>

          <div className="contact-side">
            <Reveal delay={140}>
              <div className="contact-card">
                <p className="card-kicker">Direct contact</p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-icon">
                    <Github size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <small>GitHub</small>
                    {profile.githubHandle}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-link"
                >
                  <span className="contact-icon">
                    <Linkedin size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <small>LinkedIn</small>
                    Negasa Chala
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                <a href={`mailto:${profile.email}`} className="contact-link">
                  <span className="contact-icon">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <span>
                    <small>Email</small>
                    {profile.email}
                  </span>
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>

                {profile.phones.map((phone, index) => (
                  <a
                    className="contact-link"
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    key={phone}
                  >
                    <span className="contact-icon">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <span>
                      <small>{index === 0 ? "Phone" : "Alternative phone"}</small>
                      {phone}
                    </span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </Reveal>

            <Reveal delay={220}>
              <div className="contact-card contact-availability">
                <span className="availability">
                  <span className="pulse-dot" aria-hidden="true" />
                  Available for collaboration
                </span>

                <ul className="availability-list">
                  <li>
                    <GraduationCap size={16} aria-hidden="true" />
                    {profile.program}, {profile.university}
                  </li>
                  <li>
                    <MapPin size={16} aria-hidden="true" />
                    Based in {profile.location}
                  </li>
                </ul>

                <p>
                  Prefer a direct conversation? Email is the fastest way to reach me.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
