# DIAM SIEUR GROUP — site vitrine (Next.js)

Réécriture en Next.js du site Django `DiamApp`. Site 100 % statique.

## Lancer en local

```powershell
npm install
npm run dev
```

Puis ouvrir http://localhost:3000

## Générer le site pour la mise en ligne

```powershell
npm run build
```

Le dossier `out/` contient le site final (HTML/CSS/JS), à déposer chez n'importe quel hébergeur.

## Formulaire de contact (Web3Forms)

1. Créer une clé gratuite sur https://web3forms.com (avec l'email qui doit recevoir les messages).
2. En local : copier `.env.example` en `.env.local` et y coller la clé.
3. Sur Netlify : *Site configuration > Environment variables* → `NEXT_PUBLIC_WEB3FORMS_KEY`, puis redéployer.

Sans clé, le bouton « Envoyer » ouvre la messagerie du visiteur.

## Déploiement (Netlify)

Tout est configuré dans `netlify.toml` (commande `npm run build`, dossier publié `out`).
Sur Netlify : *Add new project > Import an existing project > GitHub* → choisir ce dépôt → *Deploy*.
Chaque `git push` sur `main` redéploie automatiquement le site.

## Où modifier quoi

| Quoi | Fichier |
|---|---|
| Coordonnées (tél, email, adresse, horaires, réseaux) | `lib/site.ts` |
| Domaines, services, valeurs, réalisations | `lib/content.ts` |
| Header / menu | `components/Header.tsx` |
| Footer | `components/Footer.tsx` |
| Pages | `app/page.tsx`, `app/about/`, `app/services/`, `app/contact/` |
| Images | `public/img/`, `public/icon/` |
