// Metadonnees SEO de chaque route publique du site.
// Source unique, lue par :
//   - useSeo (src/seo/useSeo.js) a chaque navigation cote client ;
//   - scripts/prerender.mjs, qui ecrit le HTML statique de chaque route au build
//     et verifie que public/sitemap.xml liste exactement les routes indexables.
// Ajouter une page : voir architecture/seo.md.

export const SITE_URL = "https://yaammoo.rauval.com";
export const SITE_NAME = "Yaammoo Eats";
// Nom court : celui de l'app sur l'App Store et Google Play (JSON-LD alternateName).
export const SITE_SHORT_NAME = "Yaammoo";

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: "Yaammoo Eats — Livraison locale, livrée à votre porte. Disponible sur l'App Store.",
};

export const absoluteUrl = (path) => `${SITE_URL}${path}`;

// title : 60 caracteres environ ; description : 160 caracteres maximum.
// schemaType : type schema.org du noeud de page dans le JSON-LD (WebPage par defaut).
export const PAGES = {
  home: {
    path: "/",
    title: "Yaammoo Eats — Livraison de repas et produits au Cameroun",
    description:
      "Commandez vos repas et produits auprès des restaurants et boutiques de votre quartier. Livraison rapide, suivi en temps réel, paiement à la livraison.",
  },
  support: {
    path: "/support",
    title: "Centre d'aide et contact — Yaammoo Eats",
    description:
      "Une question sur une commande Yaammoo Eats ? Contactez le support par e-mail ou WhatsApp, du lundi au samedi de 8h à 20h, et consultez la foire aux questions.",
    schemaType: "FAQPage",
  },
  privacy: {
    path: "/privacy",
    title: "Politique de confidentialité — Yaammoo Eats",
    description:
      "Quelles données l'application Yaammoo Eats collecte, pourquoi, avec qui elles sont partagées, leur durée de conservation et comment exercer vos droits.",
  },
  deleteAccount: {
    path: "/delete-account",
    title: "Suppression de compte — Yaammoo Eats",
    description:
      "Demander la suppression de votre compte Yaammoo Eats : démarche par e-mail ou dans l'application, délais de traitement, données supprimées et conservées.",
  },
  // Lien boutique des QR codes (/shop/<id>) : redirige vers le store, jamais indexe.
  shop: {
    path: "/shop",
    title: "Ouvrir dans Yaammoo Eats",
    description: "Ouvrez cette boutique dans l'application Yaammoo Eats.",
    noindex: true,
  },
  // Page 404 : jamais indexee, pas de canonical (son URL est quelconque).
  notFound: {
    path: null,
    title: "Page introuvable — Yaammoo Eats",
    description: "Cette page n'existe pas. Retournez à l'accueil de Yaammoo Eats.",
    noindex: true,
  },
};

// Routes prerendues au build : "/" -> dist/index.html, "/support" -> dist/support.html.
// Chaque route indexable doit aussi figurer dans public/sitemap.xml (controle au build).
export const PRERENDER_PAGES = [PAGES.home, PAGES.support, PAGES.privacy, PAGES.deleteAccount, PAGES.shop];
