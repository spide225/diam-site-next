import type { Metadata } from "next";
import CallToAction from "@/components/CallToAction";
import Gallery from "@/components/Gallery";
import { realisations, valeurs } from "@/lib/content";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Découvrez DIAM SIEUR GROUP, ses valeurs, le mot de son dirigeant et ses réalisations en aménagement d'intérieur : cuisines, salons, chambres.",
};

export default function AboutPage() {
  return (
    <>
      {/* Présentation entreprise */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-brand text-center">À propos de DIAM SIEUR GROUP</h1>
        <p className="mt-6 text-lg text-gray-700 text-center max-w-3xl mx-auto">
          DIAM-SIEUR Group est une entreprise qui évolue dans plusieurs secteurs :{" "}
          <strong>la location d’engins, l’aménagement d’intérieur et l’import-export</strong>.
          <br />
          Notre mission est d’apporter des solutions fiables, modernes et adaptées aux besoins de nos clients,
          en alliant professionnalisme, qualité et respect des délais. Animés par la volonté de participer
          activement au développement économique, nous faisons de la rigueur, de l’intégrité et de la
          satisfaction client le socle de notre engagement.
        </p>
      </section>

      {/* Mot du dirigeant */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <img src="/img/dirigeant.webp" alt="Sekou DIABATE, Directeur Général" className="rounded-2xl shadow-md" />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-brand">Le mot du dirigeant</h2>
            <blockquote className="mt-4 text-gray-700 border-l-4 border-accent pl-4">
              « Dès la création de DIAM-SIEUR Group, notre ambition a toujours été claire : bâtir une entreprise
              qui crée de la valeur, inspire confiance et contribue au progrès. Chaque projet que nous menons,
              qu’il s’agisse de fournir des engins fiables, de repenser les espaces de vie ou de faciliter les
              échanges commerciaux, est guidé par une seule exigence : l’excellence. Je crois profondément que
              notre force réside dans notre capacité à écouter nos partenaires, à comprendre leurs besoins et à
              proposer des solutions sur mesure. Avec une équipe engagée et des valeurs solides, DIAM-SIEUR Group
              est prêt à relever les défis d’aujourd’hui et à construire les succès de demain. »
            </blockquote>
            <p className="mt-6 font-semibold text-accent">Sekou DIABATE</p>
            <p className="text-sm text-accent">Directeur Général</p>
          </div>
        </div>
      </section>

      {/* Valeurs */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="font-display text-2xl font-bold text-brand text-center">Nos valeurs</h2>
        <div className="mt-12 grid md:grid-cols-3 gap-8">
          {valeurs.map((v) => (
            <div key={v.title} className="bg-white rounded-xl shadow-md p-6 text-center">
              <h3 className="font-display text-xl font-semibold text-accent">{v.title}</h3>
              <p className="mt-2 text-gray-600 text-sm">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Réalisations */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-brand text-center">Nos Réalisations</h2>
          <p className="mt-3 text-gray-600 text-center max-w-2xl mx-auto">
            Quelques projets réalisés avec nos clients. Cliquez sur une photo pour l&apos;agrandir.
          </p>
          <Gallery items={realisations} />
        </div>
      </section>

      <CallToAction
        title="Un partenaire de confiance"
        text="Discutons de vos besoins techniques et construisons vos projets ensemble."
      />
    </>
  );
}
