"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Send,
} from "lucide-react";
import { LinkedInIcon } from "@/components/portfolio/SocialIcons";
import { siteConfig } from "@/data/site";
import { SectionHeading } from "@/components/portfolio/SectionHeading";
import { Reveal } from "@/components/portfolio/Reveal";
import { Sparkle } from "@/components/portfolio/Monogram";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

type FormErrors = Partial<Record<keyof Omit<FormValues, "website">, string>>;

type FormStatus = "idle" | "submitting" | "success" | "error";

const emptyValues: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please share your name.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Please enter at least two characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Please add your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.subject.trim()) {
    errors.subject = "Please add a subject.";
  }

  if (!values.message.trim()) {
    errors.message = "Please write a message.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Please add a little more detail (10+ characters).";
  }

  return errors;
}

const contactItems = [
  {
    label: siteConfig.contact.email.label,
    value: siteConfig.contact.email.value,
    href: siteConfig.contact.email.href,
    placeholder: siteConfig.contact.email.placeholder,
    icon: Mail,
  },
  {
    label: siteConfig.contact.phone.label,
    value: siteConfig.contact.phone.value,
    href: siteConfig.contact.phone.href,
    placeholder: siteConfig.contact.phone.placeholder,
    icon: Phone,
  },
  {
    label: siteConfig.contact.linkedin.label,
    value: siteConfig.contact.linkedin.value,
    href: siteConfig.contact.linkedin.href,
    placeholder: siteConfig.contact.linkedin.placeholder,
    icon: LinkedInIcon,
  },
];

export function Contact() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const reduceMotion = useReducedMotion();

  const updateField =
    (field: keyof Omit<FormValues, "website">) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setValues((current) => ({ ...current, [field]: value }));

      if (errors[field]) {
        setErrors((current) => ({ ...current, [field]: undefined }));
      }

      if (status === "error") setStatus("idle");
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    const firstError = Object.keys(nextErrors)[0];
    if (firstError) {
      document.getElementById(`contact-${firstError}`)?.focus();
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      if (!response.ok) {
        throw new Error("Request failed");
      }

      setSubmittedName(values.name.trim());
      setValues(emptyValues);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const resetForm = () => {
    setValues(emptyValues);
    setErrors({});
    setStatus("idle");
    setSubmittedName("");
  };

  return (
    <section
      id="contact"
      className="section-pad relative overflow-hidden bg-[linear-gradient(160deg,#fff8f5_0%,#f7e9ec_38%,#efe1ea_72%,#fff8f5_100%)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-lavender/35 blur-3xl" />
        <div className="absolute -right-32 bottom-0 h-[28rem] w-[28rem] rounded-full bg-blush/25 blur-3xl" />
        <div className="dot-grid absolute inset-0 opacity-25 [mask-image:radial-gradient(ellipse_at_30%_40%,black,transparent_65%)]" />
      </div>

      <div className="container-lux relative z-10 grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <div>
          <Reveal>
            <SectionHeading
              eyebrow="06 — Get in touch"
              title="Let’s"
              accent="Connect"
              description="Have an opportunity, question, or collaboration in mind? I'd love to hear from you."
            />
          </Reveal>

          <div className="mt-10 space-y-3">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-plum/10 bg-cream/70 text-plum/75 transition-colors duration-300 group-hover:border-blush/40 group-hover:bg-blush/20">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[8px] font-semibold uppercase tracking-[0.22em] text-plum/50">
                      {item.label}
                    </span>
                    <span className="mt-1 block truncate text-sm text-charcoal/75">
                      {item.value}
                    </span>
                  </span>
                  {item.placeholder ? (
                    <span className="ml-auto shrink-0 rounded-full border border-plum/10 bg-lavender/30 px-2 py-1 text-[7px] font-semibold uppercase tracking-[0.16em] text-plum/45">
                      Placeholder
                    </span>
                  ) : null}
                </>
              );

              return (
                <Reveal key={item.label} delay={0.06 + index * 0.06}>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="group flex items-center gap-3.5 rounded-2xl border border-plum/10 bg-cream/55 p-3.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-plum/20 hover:bg-cream/85"
                    >
                      {content}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-3.5 rounded-2xl border border-plum/10 bg-cream/55 p-3.5 backdrop-blur-sm">
                      {content}
                    </div>
                  )}
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.2} className="mt-8 flex items-start gap-3 rounded-2xl border border-plum/10 bg-cream/45 p-4">
            <Sparkle className="mt-0.5 h-3 w-3 shrink-0 text-blush" />
            <p className="text-[11px] leading-relaxed text-charcoal/55">
              Contact details are shown as editable placeholders. Replace them
              with your real email, phone number, and LinkedIn profile before
              publishing.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[2rem] border border-plum/10 bg-cream/80 p-6 shadow-[0_40px_100px_-60px_rgba(84,43,74,0.6)] backdrop-blur-xl sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blush/20 blur-2xl"
            />

            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-plum/55">
                    <span className="eyebrow-line" aria-hidden="true" />
                    Send a note
                  </p>
                  <h3 className="mt-3 font-serif text-3xl leading-none text-plum">
                    Tell me what&apos;s on your mind.
                  </h3>
                </div>
                <Send
                  className="hidden h-5 w-5 shrink-0 text-plum/35 sm:block"
                  aria-hidden="true"
                />
              </div>

              <AnimatePresence mode="wait" initial={false}>
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="flex min-h-[26rem] flex-col items-center justify-center py-10 text-center"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="grid h-16 w-16 place-items-center rounded-full border border-blush/40 bg-blush/20 text-plum">
                      <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
                    </span>
                    <h4 className="mt-6 font-serif text-3xl text-plum">
                      Thank you{submittedName ? `, ${submittedName}` : ""}.
                    </h4>
                    <p className="mt-3 max-w-sm text-sm leading-relaxed text-charcoal/60">
                      Your message has been received. I&apos;ll be in touch
                      soon.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn btn-outline btn-sm mt-7"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    noValidate
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-7 space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="contact-name" className="label-lux">
                          Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          value={values.name}
                          onChange={updateField("name")}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={
                            errors.name ? "contact-name-error" : undefined
                          }
                          className="input-lux"
                          placeholder="Your name"
                        />
                        {errors.name ? (
                          <p
                            id="contact-name-error"
                            className="mt-1.5 text-[11px] text-berry"
                          >
                            {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="label-lux">
                          Email
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          value={values.email}
                          onChange={updateField("email")}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={
                            errors.email ? "contact-email-error" : undefined
                          }
                          className="input-lux"
                          placeholder="you@example.com"
                        />
                        {errors.email ? (
                          <p
                            id="contact-email-error"
                            className="mt-1.5 text-[11px] text-berry"
                          >
                            {errors.email}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="label-lux">
                        Subject
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        value={values.subject}
                        onChange={updateField("subject")}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={
                          errors.subject ? "contact-subject-error" : undefined
                        }
                        className="input-lux"
                        placeholder="What would you like to discuss?"
                      />
                      {errors.subject ? (
                        <p
                          id="contact-subject-error"
                          className="mt-1.5 text-[11px] text-berry"
                        >
                          {errors.subject}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="label-lux">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={5}
                        value={values.message}
                        onChange={updateField("message")}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={
                          errors.message ? "contact-message-error" : undefined
                        }
                        className="input-lux resize-y"
                        placeholder="Share a little about your idea, question, or opportunity."
                      />
                      {errors.message ? (
                        <p
                          id="contact-message-error"
                          className="mt-1.5 text-[11px] text-berry"
                        >
                          {errors.message}
                        </p>
                      ) : null}
                    </div>

                    {/* Honeypot field for basic spam filtering */}
                    <div className="hidden" aria-hidden="true">
                      <label htmlFor="contact-website">Website</label>
                      <input
                        id="contact-website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={(event) =>
                          setValues((current) => ({
                            ...current,
                            website: event.target.value,
                          }))
                        }
                      />
                    </div>

                    <div aria-live="polite">
                      {status === "error" ? (
                        <p className="flex items-start gap-2 rounded-xl border border-berry/25 bg-berry/5 px-3.5 py-3 text-[11px] leading-relaxed text-berry">
                          <AlertCircle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          Something went wrong while sending your message.
                          Please try again.
                        </p>
                      ) : null}
                    </div>

                    <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        className="btn btn-plum group w-full sm:w-auto"
                      >
                        {status === "submitting" ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                            Sending
                          </>
                        ) : (
                          <>
                            Send Message
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </>
                        )}
                      </button>
                      <p className="text-[10px] leading-relaxed text-charcoal/40">
                        Your details are only used to reply.
                      </p>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
