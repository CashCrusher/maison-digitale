// 47 palettes contrôlées : 34 palettes métier + 13 palettes inspirées des codes des grandes marques SaaS
// (sans reprendre leurs noms ni leurs logos). Chaque palette : fond, surface, encre, encre secondaire,
// accent (bouton) et encre du bouton. Les ratios de contraste sont calculés dans l'app (src/lib/color.js).
const pal = (id, nom, categorie, usage, tone, bg, surface, ink, muted, accent, accentInk, secteur, note) => ({
  id,
  nom,
  categorie,
  usage,
  secteur: secteur || categorie,
  tone,
  colors: { bg, surface, ink, muted, accent, accentInk },
  ...(note ? { note } : {}),
});

export const PALETTES = [
  // ————— Créées pour le studio (34)
  pal('papier-encre', 'Papier & encre', 'PME', 'SaaS clair, PME, services : le défaut le plus sûr.', 'clair', '#faf9f6', '#ffffff', '#14161a', '#555b66', '#1f4fff', '#ffffff', 'PME / SaaS'),
  pal('nuit-electrique', 'Nuit électrique', 'dev', 'SaaS sombre, outil tech, produit IA.', 'sombre', '#0b0f1a', '#131a2b', '#f4f6fb', '#a7b0c2', '#7aa2ff', '#0b0f1a', 'Tech / Dév'),
  pal('encre-citron', 'Encre & citron', 'dev', 'Outil dev-first, produit technique qui assume son style.', 'sombre', '#0d0e11', '#16181d', '#f5f5f2', '#a3a7b0', '#d7f24b', '#14160a', 'Tech / Dév'),
  pal('terminal', 'Terminal', 'dev', 'Outil développeur, API, monitoring.', 'sombre', '#0a1a12', '#10261b', '#e9f7ef', '#9dbfae', '#3ddc84', '#06210f', 'Tech / Dév'),
  pal('fintech-confiance', 'Fintech confiance', 'fintech', 'Fintech, paiement, comptabilité.', 'clair', '#f4f7fb', '#ffffff', '#0f1b2d', '#4d5e74', '#0b5fff', '#ffffff', 'Fintech'),
  pal('fintech-nuit', 'Fintech nuit', 'fintech', 'Fintech sombre, carte bancaire, investissement.', 'sombre', '#0a1322', '#111d31', '#eef3fb', '#9fb0c7', '#59d3b8', '#04241d', 'Fintech'),
  pal('sante-douce', 'Santé douce', 'santé', 'Santé, bien-être, cabinet en ligne.', 'clair', '#f5faf9', '#ffffff', '#102a2a', '#4e6a68', '#0b7a6b', '#ffffff', 'Santé'),
  pal('clinique-bleue', 'Clinique bleue', 'santé', 'Santé, matériel médical, assurance santé.', 'clair', '#f3f7fd', '#ffffff', '#0f2035', '#4a5e77', '#1257c9', '#ffffff', 'Santé'),
  pal('clinique-nuit', 'Clinique nuit', 'santé', 'Santé tech, imagerie, logiciel médical.', 'sombre', '#07151a', '#0d2229', '#eafcff', '#9bbec4', '#22d3ee', '#04222a', 'Santé'),
  pal('educ-craie', 'Éducation craie', 'éducation', 'Éducation, formation, organismes.', 'clair', '#fbf8ef', '#ffffff', '#2a2416', '#5f5642', '#b83c0d', '#ffffff', 'Éducation'),
  pal('educ-nuit', 'Éducation nuit', 'éducation', 'Apprentissage en ligne, cours du soir.', 'sombre', '#141128', '#1e1a38', '#f3f0ff', '#b3abcf', '#ffd166', '#2a1f00', 'Éducation'),
  pal('creatif-corail', 'Créatif corail', 'créatif', 'Studio, agence, portfolio.', 'clair', '#fff6f2', '#ffffff', '#2b1410', '#6b4a42', '#c9371f', '#ffffff', 'Créatif'),
  pal('creatif-nuit', 'Créatif nuit', 'créatif', 'Studio créatif sombre, photo, motion.', 'sombre', '#140f1c', '#1e1629', '#faf5ff', '#b9a9c9', '#ff8ad4', '#2a0d24', 'Créatif'),
  pal('eco-foret', 'Éco forêt', 'éco', 'Éco, agriculture, mobilité douce.', 'clair', '#f3f8f1', '#ffffff', '#12251a', '#455c4d', '#1f7a4d', '#ffffff', 'Éco'),
  pal('eco-nuit', 'Éco nuit', 'éco', 'Éco tech, énergie, climat.', 'sombre', '#0d1a14', '#13261d', '#eefff5', '#a2c2b0', '#8fe3a8', '#072312', 'Éco'),
  pal('artisan-terre', 'Artisan terre', 'PME', 'Artisans, bâtiment, services locaux.', 'clair', '#faf5ee', '#ffffff', '#2a1c10', '#634e3a', '#a3461c', '#ffffff', 'Artisans & PME'),
  pal('artisan-nuit', 'Artisan nuit', 'PME', 'Artisanat premium, atelier, chantier.', 'sombre', '#1a120c', '#261b13', '#fdf4ea', '#c9b39c', '#ffb05c', '#2a1500', 'Artisans & PME'),
  pal('immo-sable', 'Immo sable', 'PME', 'Immobilier, gestion locative, architecture.', 'clair', '#f7f4ef', '#ffffff', '#1d1f24', '#52565f', '#2f5d50', '#ffffff', 'Immobilier'),
  pal('immo-nuit', 'Immo nuit', 'PME', 'Immobilier haut de gamme, visite virtuelle.', 'sombre', '#10151a', '#182027', '#f1f5f8', '#a3b0ba', '#e6c07b', '#1d1505', 'Immobilier'),
  pal('logistique-orange', 'Logistique orange', 'PME', 'Transport, livraison, entrepôt.', 'clair', '#f8f6f2', '#ffffff', '#17181c', '#4f535c', '#bc3c0c', '#ffffff', 'Logistique'),
  pal('logistique-nuit', 'Logistique nuit', 'PME', 'Suivi de flotte, entrepôt connecté.', 'sombre', '#11151c', '#1a202a', '#f2f5fa', '#a5b2c2', '#ff9f43', '#241200', 'Logistique'),
  pal('resto-bordeaux', 'Restauration bordeaux', 'PME', 'Restauration, table, traiteur.', 'clair', '#fbf5f1', '#ffffff', '#2a1517', '#634a4c', '#8f1d3a', '#ffffff', 'Restauration'),
  pal('resto-nuit', 'Restauration nuit', 'PME', 'Bar, restaurant le soir, réservation.', 'sombre', '#170d10', '#241419', '#fdf1f2', '#c4a3a6', '#ffb4a2', '#2f0f0a', 'Restauration'),
  pal('dev-glacier', 'Dév glacier', 'dev', 'Outil dev clair, documentation, API.', 'clair', '#f2f7fc', '#ffffff', '#0e1c2b', '#465b73', '#0369a1', '#ffffff', 'Tech / Dév'),
  pal('dev-violette', 'Dév nuit violette', 'IA', 'Plateforme dev, analytics, IA.', 'sombre', '#0f0d1e', '#181530', '#f1efff', '#aaa3cc', '#a78bfa', '#180f36', 'Tech / Dév'),
  pal('saas-menthe', 'SaaS menthe', 'PME', 'SaaS clair, collaboratif, productivité.', 'clair', '#f3fbf8', '#ffffff', '#10221e', '#455c56', '#0f766e', '#ffffff', 'PME / SaaS'),
  pal('saas-peche', 'SaaS pêche', 'PME', 'SaaS chaleureux, accueil, relation client.', 'clair', '#fff8f3', '#ffffff', '#271812', '#634a41', '#b93e0c', '#ffffff', 'PME / SaaS'),
  pal('noir-et-or', 'Noir & or', 'créatif', 'Offre premium, studio, conseil haut de gamme.', 'sombre', '#0c0c0c', '#171717', '#f7f3ea', '#b9b2a3', '#e7c26a', '#1d1405', 'Créatif'),
  pal('minimal-gris', 'Minimal gris', 'créatif', 'Portfolio, agence, produit sobre.', 'clair', '#f5f5f4', '#ffffff', '#18181b', '#4f4f57', '#18181b', '#ffffff', 'Créatif'),
  pal('nuit-ambre', 'Nuit ambre', 'PME', 'Logistique, énergie, produit industriel.', 'sombre', '#14110b', '#1f1a11', '#faf6ec', '#bdb39e', '#f5b301', '#241a00', 'Logistique'),
  pal('ecommerce-framboise', 'E-commerce framboise', 'PME', 'E-commerce, boutique, fidélité.', 'clair', '#fff5f7', '#ffffff', '#26141a', '#634a53', '#be123c', '#ffffff', 'E-commerce'),
  pal('ecommerce-nuit', 'E-commerce nuit', 'créatif', 'Boutique premium, abonnement, box.', 'sombre', '#150f1c', '#20172b', '#fbf5ff', '#bfb0cd', '#f0abfc', '#2a0b33', 'E-commerce'),
  pal('cabinet-dore', 'Cabinet doré', 'PME', 'Conseil, juridique, courtage.', 'clair', '#faf7ef', '#ffffff', '#221c10', '#5e543f', '#7c5a12', '#ffffff', 'Services'),
  pal('sport-energie', 'Sport énergie', 'PME', 'Sport, coaching, club, bien-être actif.', 'clair', '#f4f7f2', '#ffffff', '#14200f', '#4c5c45', '#2f6b18', '#ffffff', 'Services'),
  pal('fintech-ardoise', 'Ardoise bancaire', 'fintech', 'Banque en ligne, carte professionnelle, trésorerie.', 'clair', '#f6f7f9', '#ffffff', '#0c1118', '#4a5361', '#1c4ed8', '#ffffff', 'Fintech'),

  // ————— Inspirées des codes de grandes marques SaaS, renommées (13)
  pal('encre-profonde', 'Encre profonde', 'IA', 'Produit IA ou outil de dev haut de gamme : noir profond, un accent clair, aucune couleur parasite.', 'sombre', '#08090b', '#101216', '#f5f6f8', '#9ba1aa', '#8b93ff', '#0b0c15'),
  pal('vert-terminal', 'Vert terminal', 'dev', 'Base de données, API, infra : sombre et un seul vert franc, comme un terminal allumé.', 'sombre', '#0c1210', '#121b17', '#e9f5ee', '#9db5a5', '#3ecf8e', '#052015'),
  pal('blanc-papier', 'Blanc papier', 'fintech', 'Paiement et fintech : blanc net, encre presque noire, un seul violet pour l’action.', 'clair', '#ffffff', '#f7f7f8', '#0a0b0d', '#4b5058', '#5448e8', '#ffffff'),
  pal('corail-nuit', 'Corail nuit', 'IA', 'Outil pour développeurs : fond nuit brune et corail chaud réservé au bouton.', 'sombre', '#0e0b0a', '#191412', '#faf3f0', '#bfa9a1', '#ff7a5c', '#2a0d07'),
  pal('nuit-ardoise', 'Nuit ardoise', 'dev', 'Déploiement, hébergement : noir ardoise, blanc pur, zéro couleur (l’accent est blanc).', 'sombre', '#0b0d10', '#14171c', '#f5f6f7', '#a4abb5', '#ffffff', '#0b0d10'),
  pal('brume-citron', 'Brume citron', 'PME', 'Agenda, réservation : blanc brumeux, texte noir, bouton noir, pas de couleur vive.', 'clair', '#fbfbf9', '#ffffff', '#101113', '#555a62', '#111827', '#ffffff'),
  pal('sarcelle-soir', 'Sarcelle soir', 'fintech', 'Banque et trésorerie en sombre : bleu-vert profond et accent sarcelle clair.', 'sombre', '#0a1a1e', '#11262b', '#eefafb', '#9dbfc4', '#63d6c4', '#05201d'),
  pal('mandarine-vive', 'Mandarine vive', 'créatif', 'Analytics ou produit assumé : fond crème, mandarine franche, texte foncé sur le bouton.', 'clair', '#fff8f1', '#ffffff', '#1e130c', '#5e4a3d', '#e85d1f', '#1e1006'),
  pal('encre-lin', 'Encre & lin', 'créatif', 'Site éditorial ou no-code : lin clair, encre noire, bouton noir, aucune couleur.', 'clair', '#f7f5f0', '#ffffff', '#111214', '#54565c', '#111214', '#f7f5f0'),
  pal('capsule-noire', 'Capsule noire', 'dev', 'CRM ou outil d’équipe : noir total, gris capsules, accent gris clair pour les boutons secondaires.', 'sombre', '#060608', '#101013', '#f4f4f5', '#a0a0a8', '#d4d4d8', '#09090b'),
  pal('menthe-doc', 'Menthe doc', 'dev', 'Documentation et API : fond menthe très pâle, encre forêt, accent vert lisible.', 'clair', '#f5faf7', '#ffffff', '#0e1f18', '#4b6057', '#0b7a52', '#ffffff'),
  pal('lettre-du-matin', 'Lettre du matin', 'PME', 'Newsletter et contenu : papier chaud, encre douce, vert bouteille pour l’abonnement.', 'clair', '#fffdf6', '#ffffff', '#1b1a14', '#5b5747', '#1f6f4a', '#ffffff'),
  pal('etincelle-ia', 'Étincelle IA', 'IA', 'Assistant ou agent IA : violet nuit et lavande claire, lisible sans clinquant.', 'sombre', '#0b0a12', '#141222', '#f4f2ff', '#aaa5c4', '#b79cff', '#160f2e'),

  // ————— Ajoutées depuis le rapport « Landing pages » (26 déc. 2026) — 5 palettes nommées
  pal('confiance', 'Confiance', 'fintech', 'Services B2B, banque, assurance, santé : blanc net, encre marine, un seul bleu pour agir.', 'clair', '#ffffff', '#f8fafc', '#0f172a', '#475569', '#1d4ed8', '#ffffff', 'Fintech'),
  pal('chaleureux', 'Chaleureux', 'PME', 'Artisan, alimentation, accueil, services de proximité : papier chaud, encre brune, orange terre cuite.', 'clair', '#faf7f2', '#ffffff', '#292524', '#57534e', '#c2410c', '#ffffff', 'Artisans & PME'),
  pal('nature', 'Nature', 'éco', 'Éco, agriculture, randonnée, énergie : fond vert très pâle, encre forêt, bouton vert profond.', 'clair', '#f4f7f2', '#ffffff', '#1a2e1a', '#4b5e4b', '#15803d', '#ffffff', 'Éco'),
  pal('creatif-violet', 'Créatif', 'créatif', 'Studio, design, IA créative : lavande pâle, prune profond, violet franc pour l’action.', 'clair', '#faf5ff', '#ffffff', '#2e1065', '#5b4b7a', '#6d28d9', '#ffffff', 'Créatif'),
  pal('sombre-violet', 'Sombre', 'IA', 'Produit tech ou IA en mode sombre : noir bleuté, texte clair, violet pour l’action.', 'sombre', '#0b0b10', '#14141c', '#f4f4f5', '#a1a1aa', '#7c3aed', '#ffffff', 'Tech / Dév', 'Bouton éclairci : #7c3aed au lieu du #6d28d9 du rapport, pour atteindre 5,70:1 avec le texte blanc et 3,45:1 sur le fond #0b0b10 (le violet d’origine plafonnait à 2,76:1 sur ce fond).'),
];

export function paletteById(id) {
  return PALETTES.find((p) => p.id === id) || PALETTES[0];
}
