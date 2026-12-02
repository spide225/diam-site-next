import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import { atouts, services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nos Services",
  description:
    "Location de bulldozers, niveleuses, camions et compacteurs ; rénovation et aménagement d'intérieur ; import-export et formalités douanières à Abidjan.",
};

export default function ServicesPage() {
  return (
    <>
      {/* Introduction */}
      <section className="bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="font-display text-3xl font-bold text-brand">Nos Services</h1>
          <p className="mt-4 text-lg text-gray-700 max-w-3xl mx-auto">
            Chez DIAM-SIEUR Group, nous plaçons la diversité et la qualité de nos prestations au cœur de notre
            engagement. Qu’il s’agisse de répondre aux besoins des chantiers, de transformer des espaces de vie ou
            encore de faciliter les échanges commerciaux, nous offrons des solutions adaptées, fiables et
            innovantes. Découvrez nos principaux domaines d’intervention.
          </p>
        </div>
      </section>

      {/* Services principaux */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid md:grid-cols-3 gap-10">
        {services.map((s) => (
          <div key={s.title} className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center">
            <img src={s.icon} alt="" className="h-20 w-20 mb-4" />
            <h2 className="font-display text-xl font-semibold text-brand">{s.title}</h2>
            <p className="mt-2 text-gray-700">{s.text}</p>
            <ul className="mt-4 self-start text-sm text-gray-600 list-disc list-inside space-y-1 marker:text-accent">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Pourquoi nous choisir */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl font-bold text-brand">Pourquoi choisir DIAM SIEUR GROUP ?</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {atouts.map((a) => (
              <div key={a.title} className="bg-white rounded-xl shadow-md p-6">
                <h3 className="font-display text-xl font-semibold text-accent">{a.title}</h3>
                <p className="mt-2 text-gray-600 text-sm">{a.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CallToAction
        title="Besoin d’un service ?"
        text="Contactez notre équipe pour une étude personnalisée de vos besoins."
      />
    </>
  );
}
