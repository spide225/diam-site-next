import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable" };

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-24 text-center">
      <p className="font-display text-7xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 font-display text-3xl font-bold text-brand">Page introuvable</h1>
      <p className="mt-4 text-gray-600">
        La page que vous cherchez n&apos;existe pas ou a été déplacée.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="bg-brand text-white font-semibold px-6 py-3 rounded-lg transition-colors hover:bg-accent"
        >
          Retour à l&apos;accueil
        </Link>
        <Link
          href="/contact/"
          className="border border-brand text-brand font-semibold px-6 py-3 rounded-lg transition-colors hover:bg-brand hover:text-white"
        >
          Nous contacter
        </Link>
      </div>
    </section>
  );
}
