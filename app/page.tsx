import type { Metadata } from "next";
import Link from "next/link";
import CallToAction from "@/components/CallToAction";
import { domaines } from "@/lib/content";

export const metadata: Metadata = {
  title: "Accueil",
  description:
    "Location d'engins de chantier, aménagement d'intérieur sur mesure et import-export à Abidjan. DIAM SIEUR GROUP vous accompagne dans vos projets.",
};

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative isolate overflow-hidden bg-gray-900 bg-cover bg-center"
        style={{ backgroundImage: "url('/img/main-banner-dark.webp')" }}
      >
        {/* Dégradé pour garder le texte lisible quelle que soit la photo */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/60 via-black/40 to-brand/70" aria-hidden="true" />
        <div className="max-w-4xl mx-auto px-4 py-28 md:py-36 text-center animate-fade-up">
          <h1 className="font-display text-4xl font-extrabold text-white sm:text-5xl leading-tight">
            Des engins à votre service, des espaces aménagés à votre image.
          </h1>
          <p className="mt-6 text-lg text-white/90 max-w-2xl mx-auto">
            DIAM SIEUR vous accompagne dans vos projets : location d&apos;engins pour vos chantiers et
            aménagement de vos espaces.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/services/"
              className="bg-accent text-white font-semibold px-6 py-3 rounded-lg transition-colors hover:bg-accent-dark"
            >
              Découvrir nos services
            </Link>
            <Link
              href="/contact/"
              className="border border-white/80 text-white font-semibold px-6 py-3 rounded-lg transition-colors hover:bg-white hover:text-brand"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </section>

      {/* Domaines */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-display text-3xl font-bold text-brand text-center">Nos domaines</h2>
        <p className="mt-3 text-gray-600 text-center max-w-2xl mx-auto">
          Nous intervenons dans plusieurs domaines d&apos;expertise.
        </p>

        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {domaines.map((d) => (
            <div
              key={d.title}
              className="bg-white rounded-xl shadow-md p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
            >
              <img src={d.icon} alt="" className="h-16 mx-auto" />
              <h3 className="mt-4 font-display text-xl font-semibold text-brand">{d.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{d.text}</p>
            </div>
          ))}
        </div>
      </section>

      <CallToAction
        title="Un projet en vue ?"
        text="Contactez-nous pour discuter de vos besoins et obtenir un devis personnalisé."
      />
    </>
  );
}
