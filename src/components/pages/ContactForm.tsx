"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <Field label="Име" name="name" autoComplete="name" />
      <Field label="Телефон" name="phone" type="tel" autoComplete="tel" />
      <label className="grid gap-2">
        <span className="text-text-primary text-sm font-medium">Съобщение</span>
        <textarea
          name="message"
          rows={4}
          required
          className="border-glass-border text-text-primary placeholder:text-text-secondary/70 focus:border-primary/40 w-full resize-none rounded-2xl border bg-white/75 px-4 py-3 text-base outline-none dark:bg-white/5"
          placeholder="Кога Ви е удобно и какво искате да променим"
        />
      </label>
      <Button type="submit" size="lg" className="mt-2 w-full sm:w-auto">
        Запази час
      </Button>
      {sent ? (
        <p className="text-text-secondary text-sm leading-relaxed" role="status">
          Заявката остава на тази страница и не се изпраща автоматично.
        </p>
      ) : null}
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <label className="grid gap-2">
      <span className="text-text-primary text-sm font-medium">{label}</span>
      <input
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        className="border-glass-border text-text-primary focus:border-primary/40 h-12 w-full rounded-2xl border bg-white/75 px-4 text-base outline-none dark:bg-white/5"
      />
    </label>
  );
}
