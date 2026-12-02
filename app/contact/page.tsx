import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { site, telHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez DIAM SIEUR GROUP à Abidjan : téléphone, email, horaires et formulaire de demande de devis.",
};

type Card = { icon: string; title: string; lines: { text: string; href?: string }[] };

export default function ContactPage() {
  const cards: Card[] = [
    { icon: "📞", title: "Téléphone", lines: site.phones.map((p) => ({ text: p, href: telHref(p) })) },
    { icon: "📧", title: "Email", lines: [{ text: site.email, href: `mailto:${site.email}` }] },
    { icon: "📍", title: "Adresse", lines: [{ text: site.address }] },
    { icon: "⏰", title: "Horaires", lines: [{ text: site.hours }] },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-brand text-white py-16 px-4 text-center">
        <h1 className="font-display text-4xl font-bold">Restons en contact</h1>
        <p className="mt-4 text-lg text-white/90 max-w-2xl mx-auto">
          Vous avez un projet, une question ou un besoin spécifique ? Nous sommes disponibles pour vous
          accompagner.
        </p>
      </section>

      {/* Coordonnées */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {cards.map((c) => (
          <div key={c.title} className="bg-white shadow rounded-xl p-6">
            <div className="text-3xl mb-4" aria-hidden="true">{c.icon}</div>
            <h2 className="font-display text-lg text-accent font-semibold">{c.title}</h2>
            {c.lines.map((line) => (
              <p key={line.text} className="mt-2 text-brand break-words">
                {line.href ? (
                  <a href={line.href} className="hover:text-accent hover:underline">
                    {line.text}
                  </a>
                ) : (
                  line.text
                )}
              </p>
            ))}
          </div>
        ))}
      </section>

      {/* Formulaire */}
      <section className="bg-gray-50 py-16 px-4">
        <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">
          <h2 className="font-display text-2xl font-bold text-center text-brand">Écrivez-nous</h2>
          <p className="text-center text-gray-600 mt-2 mb-8">
            Remplissez le formulaire ci-dessous, nous vous répondrons rapidement.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* Carte */}
      <section className="mt-16">
        <iframe
          title="Localisation DIAM SIEUR GROUP sur Google Maps"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.545215315871!2d-4.008256685256449!3d5.345317137189437!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10209309d4b4ef1d%3A0x7a8ec37b693c0f0!2sCocody%2C%20Abidjan!5e0!3m2!1sfr!2sci!4v1694444444444!5m2!1sfr!2sci"
          width="100%"
          height="350"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
