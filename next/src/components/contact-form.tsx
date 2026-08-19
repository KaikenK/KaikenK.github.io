"use client";

import { useState } from "react";

import { PROFILE } from "@/lib/content";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * The site is a static export, so there is no endpoint to post to. Rather than
 * fake a submission, the form composes the message and hands it to the reader's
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

  const set =
    (key: keyof typeof values) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((v) => ({ ...v, [key]: event.target.value }));
      setErrors((e) => ({ ...e, [key]: undefined }));
    };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const found: Errors = {};
    if (!values.name.trim()) found.name = "Add your name so I know who is writing.";
    if (!values.email.trim()) {
      found.email = "Add an address I can reply to.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      found.email = "That address is missing something — check it over.";
    }
    if (!values.message.trim()) found.message = "Tell me what this is about.";

    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const subject = values.subject.trim() || `Hello from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n—\n${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} noValidate>
      <FieldGroup>
        <Field data-invalid={errors.name ? true : undefined}>
          <FieldLabel htmlFor="name" className="mono">
            Your name
          </FieldLabel>
          <Input
            id="name"
            value={values.name}
            onChange={set("name")}
            aria-invalid={errors.name ? true : undefined}
          />
          {errors.name ? <FieldDescription>{errors.name}</FieldDescription> : null}
        </Field>

        <Field data-invalid={errors.email ? true : undefined}>
          <FieldLabel htmlFor="email" className="mono">
            Your email
          </FieldLabel>
          <Input
            id="email"
            type="email"
            inputMode="email"
            value={values.email}
            onChange={set("email")}
            aria-invalid={errors.email ? true : undefined}
          />
          {errors.email ? <FieldDescription>{errors.email}</FieldDescription> : null}
        </Field>

        <Field>
          <FieldLabel htmlFor="subject" className="mono">
            Subject
          </FieldLabel>
          <Input id="subject" value={values.subject} onChange={set("subject")} />
          <FieldDescription>Optional.</FieldDescription>
        </Field>

        <Field data-invalid={errors.message ? true : undefined}>
          <FieldLabel htmlFor="message" className="mono">
            Message
          </FieldLabel>
          <Textarea
            id="message"
            rows={6}
            value={values.message}
            onChange={set("message")}
            aria-invalid={errors.message ? true : undefined}
          />
          {errors.message ? (
            <FieldDescription>{errors.message}</FieldDescription>
          ) : null}
        </Field>

        <Field orientation="horizontal">
          <Button type="submit">Open in mail app</Button>
        </Field>

        <FieldDescription>
          This composes the message and hands it to your mail client — nothing is
          sent from this page, and nothing is stored here.
        </FieldDescription>
      </FieldGroup>
    </form>
  );
}
