// Infos de l'entreprise, centralisées ici pour ne les modifier qu'à un seul endroit.

export const site = {
  name: "DIAM SIEUR GROUP",
  // Domaine prévu (pas encore acheté). Sert au sitemap, au robots.txt et aux métadonnées.
  url: "https://diam-sieurgroup.com",
  description:
    "DIAM SIEUR GROUP : location d'engins de chantier, aménagement d'intérieur et import-export à Abidjan, Côte d'Ivoire.",
  // Adresse à créer une fois le domaine diam-sieurgroup.com acheté.
  email: "contact@diam-sieurgroup.com",
  phones: ["+225 07 58 25 37 10", "+225 01 01 75 15 06"],
  address: "Yopougon, Abidjan",
  city: "Abidjan, Côte d'Ivoire",
  hours: "Lun – Ven, 08h – 18h",
  whatsapp: "+225 07 58 25 37 10",
  social: {
    linkedin: "#",
    facebook: "#",
  },
};

export const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/about/", label: "À propos" },
  { href: "/services/", label: "Services" },
  { href: "/contact/", label: "Contact" },
];

/** "+225 07 58 25 37 10" -> "tel:+2250758253710" */
export const telHref = (phone: string) => `tel:${phone.replace(/\s+/g, "")}`;

/** "+225 07 58 25 37 10" -> "https://wa.me/2250758253710?text=..." */
export const whatsappHref = (phone: string, text?: string) =>
  `https://wa.me/${phone.replace(/\D/g, "")}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
