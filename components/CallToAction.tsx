import Link from "next/link";

type Props = {
  title: string;
  text: string;
};

// Bandeau "Nous contacter" présent en bas de chaque page.
export default function CallToAction({ title, text }: Props) {
  return (
    <section className="bg-brand py-16 px-4 text-center text-white">
      <h2 className="font-display text-3xl font-bold">{title}</h2>
      <p className="mt-3 text-white/90">{text}</p>
      <Link
        href="/contact/"
        className="mt-6 inline-block bg-white text-brand font-semibold px-8 py-3 rounded-lg transition-colors hover:bg-accent hover:text-white"
      >
        Nous contacter
      </Link>
    </section>
  );
}
