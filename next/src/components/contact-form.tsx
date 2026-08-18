"use client";

import { useState } from "react";
import { toast, Toaster } from "sonner";

import { PROFILE } from "@/lib/content";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * The site is a static export, so there is no endpoint to post to. Rather than
 * fake a submission, the form composes a message and hands it to the reader's
 * mail client — which is also the only route that cannot silently drop mail.
 */
export function ContactForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<Errors>({});

  const set = (key: keyof typeof values) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setValues((v) => ({ ...v, [key]: event.target.value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next: Errors = {};
    if (!values.name.trim()) next.name = "Add your name so I know who is writing.";
    if (!values.email.trim()) {
      next.email = "Add an address I can reply to.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "That address is missing something — check it over.";
    }
    if (!values.message.trim()) next.message = "Tell me what this is about.";
    return next;
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = values.subject.trim() || `Hello from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      toast.success("Email address copied");
    } catch {
      toast.error("Could not copy — select the address and copy it manually");
    }
  };

  const fieldClass =
    "mt-2 rounded-none border-seam bg-haze/50 text-chalk placeholder:text-faint focus-visible:border-price";

  return (
    <>
      <form onSubmit={onSubmit} noValidate className="space-y-7">
        <div className="grid gap-7 sm:grid-cols-2">
          <div>
            <Label htmlFor="name" className="annot">
              Your name
            </Label>
            <Input
              id="name"
              value={values.name}
              onChange={set("name")}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
              className={fieldClass}
            />
            {errors.name ? (
              <p id="name-error" className="mt-2 text-xs text-destructive">
                {errors.name}
              </p>
            ) : null}
          </div>

          <div>
            <Label htmlFor="email" className="annot">
              Your email
            </Label>
            <Input
              id="email"
              type="email"
              inputMode="email"
              value={values.email}
              onChange={set("email")}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              className={fieldClass}
            />
            {errors.email ? (
              <p id="email-error" className="mt-2 text-xs text-destructive">
                {errors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <Label htmlFor="subject" className="annot">
            Subject
          </Label>
          <Input
            id="subject"
            value={values.subject}
            onChange={set("subject")}
            className={fieldClass}
          />
          <p className="annot mt-2">Optional</p>
        </div>

        <div>
          <Label htmlFor="message" className="annot">
            Message
          </Label>
          <Textarea
            id="message"
            rows={6}
            value={values.message}
            onChange={set("message")}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
            className={fieldClass}
          />
          {errors.message ? (
            <p id="message-error" className="mt-2 text-xs text-destructive">
              {errors.message}
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" className="btn btn-primary">
            Open in mail app
          </button>
          <button type="button" onClick={copyEmail} className="btn btn-ghost">
            Copy address
          </button>
        </div>

        <p className="text-xs leading-relaxed text-faint">
          This composes the message and hands it to your mail client — nothing is sent
          from this page, and nothing is stored here.
        </p>
      </form>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "var(--color-shelf)",
            border: "1px solid var(--color-seam)",
            color: "var(--color-chalk)",
            borderRadius: 0,
          },
        }}
      />
    </>
  );
}
