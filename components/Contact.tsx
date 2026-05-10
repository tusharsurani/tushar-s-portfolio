"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Loader2, Mail, MapPin, Send } from "lucide-react";
import dynamic from "next/dynamic";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";
import { GlassCard } from "./ui/GlassCard";
import { SectionHeading } from "./ui/SectionHeading";

const FloatingShapes = dynamic(() => import("./3D/FloatingShapes"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center">
      <div className="h-40 w-40 rounded-3xl bg-gradient-to-br from-accent/20 via-glow-purple/20 to-transparent blur-2xl" />
    </div>
  ),
});

const ContactSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("That doesn't look like a valid email."),
  subject: z
    .string()
    .min(2, "Subject is too short.")
    .max(120, "Subject is too long."),
  message: z
    .string()
    .min(10, "Message should be at least 10 characters.")
    .max(2000, "Message is too long."),
});

type ContactFormValues = z.infer<typeof ContactSchema>;

type Status =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success"; message: string }
  | { kind: "error"; message: string };

export function Contact() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus({ kind: "submitting" });

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey || accessKey.includes("your-web3forms-access-key")) {
      // Allow local development without an access key.
      await new Promise((r) => setTimeout(r, 800));
      setStatus({
        kind: "success",
        message:
          "Message captured locally. Add NEXT_PUBLIC_WEB3FORMS_KEY to enable real delivery.",
      });
      reset();
      return;
    }

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[Portfolio] ${values.subject}`,
          from_name: values.name,
          email: values.email,
          message: values.message,
        }),
      });

      const data = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && data.success) {
        setStatus({
          kind: "success",
          message: "Thanks! Your message is on its way.",
        });
        reset();
      } else {
        throw new Error(data.message ?? "Something went wrong.");
      }
    } catch (e) {
      setStatus({
        kind: "error",
        message:
          e instanceof Error
            ? e.message
            : "Could not send message. Please try again.",
      });
    }
  });

  return (
    <section
      id="contact"
      className="relative section-padding"
      aria-labelledby="contact-title"
    >
      <div className="container-wide">
        <SectionHeading
          index="05."
          title="Get in touch"
          description="My inbox is always open. Whether it's a collaboration, a question, or just hello — I'll get back to you."
          align="center"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Floating 3D contact card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <GlassCard intensity="strong" className="relative overflow-hidden">
              <div className="absolute inset-0 -z-10">
                <FloatingShapes className="absolute inset-0 h-full w-full opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-navy/20 to-navy/60" />
              </div>

              <div className="relative flex flex-col gap-6 p-8">
                <span className="font-mono text-xs uppercase tracking-wider text-accent">
                  Let's connect
                </span>
                <h3 className="font-display text-2xl font-semibold leading-tight text-ink">
                  Building something interesting? <br />
                  <span className="text-gradient">I'd love to hear about it.</span>
                </h3>
                <p className="text-sm text-ink-dim">
                  I'm currently open to internships, full-time data-science
                  roles, and collaborative ML projects.
                </p>

                <div className="flex flex-col gap-3 text-sm">
                  <a
                    href={`mailto:${personalInfo.email}`}
                    className="group inline-flex items-center gap-3 text-ink-dim transition-colors hover:text-accent"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] transition-colors group-hover:border-accent/40 group-hover:text-accent">
                      <Mail className="h-4 w-4" />
                    </span>
                    {personalInfo.email}
                  </a>
                  <span className="inline-flex items-center gap-3 text-ink-dim">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/[0.03]">
                      <MapPin className="h-4 w-4" />
                    </span>
                    {personalInfo.location}
                  </span>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  {personalInfo.socials.map(({ label, href, icon: Icon }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      aria-label={label}
                      whileHover={{ y: -3 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/10 text-ink-dim transition-colors hover:border-accent/40 hover:text-accent hover:shadow-glow"
                    >
                      <Icon className="h-4 w-4" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </GlassCard>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <GlassCard className="p-6 md:p-8">
              <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate>
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <Field
                    label="Name"
                    error={errors.name?.message}
                    htmlFor="name"
                  >
                    <input
                      id="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Ada Lovelace"
                      {...register("name")}
                      className={inputCls(!!errors.name)}
                    />
                  </Field>

                  <Field
                    label="Email"
                    error={errors.email?.message}
                    htmlFor="email"
                  >
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@domain.com"
                      {...register("email")}
                      className={inputCls(!!errors.email)}
                    />
                  </Field>
                </div>

                <Field
                  label="Subject"
                  error={errors.subject?.message}
                  htmlFor="subject"
                >
                  <input
                    id="subject"
                    type="text"
                    placeholder="Quick question about your churn predictor"
                    {...register("subject")}
                    className={inputCls(!!errors.subject)}
                  />
                </Field>

                <Field
                  label="Message"
                  error={errors.message?.message}
                  htmlFor="message"
                >
                  <textarea
                    id="message"
                    rows={5}
                    placeholder="Tell me a bit about what you're working on…"
                    {...register("message")}
                    className={cn(inputCls(!!errors.message), "resize-none")}
                  />
                </Field>

                <div className="flex flex-col-reverse items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <AnimatePresence mode="wait">
                    {status.kind !== "idle" ? (
                      <motion.span
                        key={status.kind}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        className={cn(
                          "text-sm",
                          status.kind === "success" && "text-accent",
                          status.kind === "error" && "text-rose-400",
                          status.kind === "submitting" && "text-ink-dim"
                        )}
                      >
                        {status.kind === "submitting"
                          ? "Sending…"
                          : status.kind === "success"
                          ? status.message
                          : status.message}
                      </motion.span>
                    ) : (
                      <span />
                    )}
                  </AnimatePresence>

                  <button
                    type="submit"
                    disabled={status.kind === "submitting"}
                    className="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status.kind === "submitting" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Send className="h-4 w-4" />
                    )}
                    Send message
                  </button>
                </div>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="font-mono text-xs uppercase tracking-wider text-ink-dim"
      >
        {label}
      </label>
      {children}
      {error ? (
        <span className="text-xs text-rose-400">{error}</span>
      ) : null}
    </div>
  );
}

function inputCls(hasError: boolean) {
  return cn(
    "w-full rounded-md border bg-white/[0.03] px-4 py-3 text-sm text-ink",
    "placeholder:text-ink-dim/60 transition-colors",
    "focus:outline-none focus:ring-2 focus:ring-accent/30",
    hasError
      ? "border-rose-400/40 focus:border-rose-400/60"
      : "border-white/10 focus:border-accent/50"
  );
}
