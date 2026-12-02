"use client";

import { FormEvent, useState } from "react";
import { site } from "@/lib/site";

// Envoi via Web3Forms (https://web3forms.com) : le message arrive par email, sans serveur.
// La clé se met dans la variable d'environnement NEXT_PUBLIC_WEB3FORMS_KEY
// (fichier .env.local en local, réglages du site sur Netlify en production).
// Cette clé est publique par conception : elle ne permet que d'envoyer vers TON email.
// Sans clé, le formulaire ouvre la messagerie du visiteur (mailto) en repli.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "") || "Demande de contact";
    const message = String(data.get("message") ?? "");

    if (!WEB3FORMS_KEY) {
      const body = `${message}\n\n--\n${name}\n${email}`;
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: WEB3FORMS_KEY,
          subject: `[Site web] ${subject}`,
          from_name: "Site DIAM SIEUR GROUP",
          name,
          email,
          message,
          botcheck: data.get("botcheck") ? true : false,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const inputClass =
    "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-brand focus:ring-1 focus:ring-brand focus:outline-none";

  if (status === "success") {
    return (
      <div role="status" className="rounded-lg bg-green-50 border border-green-200 p-6 text-center">
        <p className="font-display text-lg font-semibold text-green-800">Message envoyé, merci !</p>
        <p className="mt-2 text-green-700">Nous vous répondrons dans les plus brefs délais.</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-sm font-medium text-brand underline hover:text-accent"
        >
          Envoyer un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Piège anti-spam : invisible pour les humains, les robots le cochent */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Nom complet</label>
        <input type="text" id="name" name="name" required autoComplete="name" className={inputClass} />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <input type="email" id="email" name="email" required autoComplete="email" className={inputClass} />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Sujet</label>
        <input type="text" id="subject" name="subject" className={inputClass} />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
        <textarea id="message" name="message" rows={5} required className={inputClass} />
      </div>

      {status === "error" && (
        <p role="alert" className="rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-700">
          L&apos;envoi a échoué. Réessayez, ou écrivez-nous directement à{" "}
          <a href={`mailto:${site.email}`} className="underline">{site.email}</a>.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full bg-brand text-white font-semibold py-3 rounded-lg transition-colors hover:bg-accent disabled:opacity-60 disabled:cursor-wait"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer"}
      </button>
    </form>
  );
}
