import Link from "next/link";
import { site, telHref } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="mt-4 text-gray-300 text-sm max-w-sm">
            <strong className="font-display text-white">{site.name}</strong>
            <br />
            Location d&apos;engins
            <br />
            Aménagement d&apos;intérieur
            <br />
            Import / Export
          </p>
        </div>

        <div>
          <h2 className="font-display font-semibold text-white">Liens utiles</h2>
          <ul className="mt-3 space-y-2 text-gray-300">
            <li><Link href="/about/" className="hover:text-accent">À propos</Link></li>
            <li><Link href="/services/" className="hover:text-accent">Services</Link></li>
            <li><Link href="/contact/" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display font-semibold text-white">Contact</h2>
          <p className="mt-3 text-gray-300 text-sm leading-relaxed">
            Adresse : {site.city}
            <br />
            Tél :{" "}
            <a href={telHref(site.phones[0])} className="hover:text-accent">
              {site.phones[0]}
            </a>
            <br />
            Email :{" "}
            <a href={`mailto:${site.email}`} className="hover:text-accent">
              {site.email}
            </a>
          </p>

          <div className="mt-4 flex space-x-3">
            <a href={site.social.linkedin} className="text-gray-300 hover:text-accent" aria-label="LinkedIn">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.11 1 2.5 1 4.98 2.12 4.98 3.5zM0 8h5v16H0zM8 8h4.8v2.2h.1c.7-1.3 2.4-2.2 4.9-2.2 5.2 0 6.1 3.4 6.1 7.8V24H19V15.5c0-2.1 0-4.8-2.9-4.8-2.9 0-3.3 2.3-3.3 4.6V24H8V8z" /></svg>
            </a>
            <a href={site.social.facebook} className="text-gray-300 hover:text-accent" aria-label="Facebook">
              <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M22 12.07C22 6.48 17.52 2 11.93 2S2 6.48 2 12.07c0 4.99 3.66 9.12 8.44 9.92v-7.03H7.9v-2.9h2.54V9.41c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.25c-1.23 0-1.61.77-1.61 1.56v1.87h2.74l-.44 2.9h-2.3v7.03C18.34 21.19 22 17.06 22 12.07z" /></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-4 text-center text-gray-400 text-sm">
          &copy; {new Date().getFullYear()} {site.name}. Tous droits réservés.
        </div>
      </div>
    </footer>
  );
}
