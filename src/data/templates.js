// 35 modèles de hero originaux, ancrés sur 35 SaaS réels vérifiés le 26 décembre 2026 (HTTP 200).
// Les textes, marques et preuves sont fictifs : seule la structure s'inspire du SaaS cité.
// Chaque modèle porte : sa référence réelle (nom, URL, ce qui est repris, date de vérification),
// sa disposition, son fond, sa police, sa palette, son visuel et sa structure (chrome).
import { paletteById } from './palettes.js';
import { backgroundById } from './backgrounds.js';

export const LAYOUTS = [
  { id: 'center', label: 'Centré' },
  { id: 'split-left', label: 'Texte gauche / visuel droite' },
  { id: 'split-right', label: 'Visuel gauche / texte droite' },
  { id: 'image-bg', label: 'Image pleine largeur' },
  { id: 'form', label: 'Champ de saisie' },
  { id: 'bento', label: 'Bento' },
];

export const PROOF_TYPES = [
  { id: 'chiffre', label: 'Chiffre' },
  { id: 'citation', label: 'Citation' },
  { id: 'logos', label: 'Logos' },
  { id: 'note', label: 'Note' },
];

export const VISUALS = [
  { id: 'cadre', label: 'Faux cadre de produit' },
  { id: 'capture', label: 'Tableau de bord' },
  { id: 'mobile', label: 'Capture mobile' },
  { id: 'collage', label: 'Collage de cartes' },
  { id: 'cartes', label: 'Cartes flottantes' },
  { id: 'illustration', label: 'Illustration' },
  { id: 'aucune', label: 'Aucun visuel' },
];

export const MENUS = [
  { id: 'simple', label: 'Liens simples' },
  { id: 'centre', label: 'Liens centrés + bouton' },
  { id: 'capsules', label: 'Liens en capsules' },
  { id: 'aucun', label: 'Aucun menu' },
];

export const PREUVE_PLACES = [
  { id: 'inline', label: 'Sous le bouton' },
  { id: 'bandeau', label: 'Bandeau en bas du hero' },
  { id: 'sous-visuel', label: 'Sous le visuel' },
];

export const SECTEURS = [
  'Artisans & PME',
  'Fintech',
  'Santé',
  'Éducation',
  'Créatif',
  'Tech / Dév',
  'Éco',
  'Immobilier',
  'Logistique',
  'Restauration',
  'E-commerce',
  'Services',
  'PME',
];

export const VERIF_DATE = '2026-12-26';

export function layoutLabel(id) {
  return (LAYOUTS.find((l) => l.id === id) || LAYOUTS[0]).label;
}

export function proofLabel(id) {
  return (PROOF_TYPES.find((p) => p.id === id) || PROOF_TYPES[0]).label;
}

export function visualLabel(id) {
  return (VISUALS.find((v) => v.id === id) || VISUALS[0]).label;
}

export function menuLabel(id) {
  return (MENUS.find((m) => m.id === id) || MENUS[0]).label;
}

export function preuveLabel(id) {
  return (PREUVE_PLACES.find((p) => p.id === id) || PREUVE_PLACES[0]).label;
}

const RAW_TEMPLATES = [
  // ————————————————————————— Centré (9)
  {
    id: 't01',
    nom: 'Orbite · Pilotage produit',
    ref: { nom: 'Linear', url: 'https://linear.app/', repris: 'Disposition centrée, noir profond, un seul halo fin au-dessus du titre, titre serré en grotesque, barre d’annonce discrète, logos clients en bandeau bas.', signature: true },
    layout: 'center', bg: 'halo-fin', font: 'geist-geist', palette: 'encre-profonde', visual: 'cadre',
    chrome: { menu: 'centre', annonce: 'Nouveau · Vue Chronologie partagée', preuve: 'bandeau', compteur: false },
    titre: 'Ton équipe planifie, construit et livre au même endroit', sousTitre: 'Orbite réunit les tickets, les cycles et la revue de code dans un seul outil rapide.',
    cta: 'Commencer gratuitement', secondaire: 'Voir la démo', risque: 'Sans carte bancaire · 14 jours offerts', badge: '',
    preuve: { type: 'logos', value: '', label: 'Utilisé par des équipes comme', author: '', quote: '', logos: 'Octave, Verdan, Kobalt, Nébule' },
    brand: 'Orbite', secteur: 'Tech / Dév', titleSize: 60, contentWidth: 1120,
  },
  {
    id: 't02',
    nom: 'Rivage · Hébergement',
    ref: { nom: 'Vercel', url: 'https://vercel.com/', repris: 'Fond noir dégradé, titre très serré en haut de page, faux cadre produit sous le titre, logos clients en bandeau, un seul bouton clair.', signature: true },
    layout: 'center', bg: 'deg-encre', font: 'host-inter', palette: 'nuit-ardoise', visual: 'cadre',
    chrome: { menu: 'simple', annonce: '', preuve: 'bandeau', compteur: false },
    titre: 'Déploie chaque idée en quelques secondes', sousTitre: 'Rivage met ton site en ligne, le protège et le met à l’échelle sans que tu y penses.',
    cta: 'Démarrer un projet', secondaire: 'Lire la documentation', risque: 'Offre gratuite pour les projets personnels', badge: '',
    preuve: { type: 'logos', value: '', label: 'Des équipes déploient avec Rivage', author: '', quote: '', logos: 'Dorsale, Kobalt, Verdan, Maison Pampa' },
    brand: 'Rivage', secteur: 'Tech / Dév', titleSize: 68, contentWidth: 1080,
  },
  {
    id: 't03',
    nom: 'Courriel · Email transactionnel',
    ref: { nom: 'Resend', url: 'https://resend.com/', repris: 'Fond noir avec dégradé corail très subtil derrière le titre, titre court et serré, cartes flottantes, logos clients en bandeau.', signature: true },
    layout: 'center', bg: 'aurore-corail', font: 'inter-inter', palette: 'corail-nuit', visual: 'cartes',
    chrome: { menu: 'centre', annonce: 'Nouveau · Webhooks en trois lignes', preuve: 'bandeau', compteur: false },
    titre: 'L’email des développeurs, sans la douleur', sousTitre: 'Envoie tes emails transactionnels avec une API claire et des logs lisibles.',
    cta: 'Envoyer mon premier email', secondaire: 'Documentation', risque: '3 000 emails offerts chaque mois', badge: '',
    preuve: { type: 'logos', value: '', label: 'Ils envoient avec Courriel', author: '', quote: '', logos: 'Octave, Dorsale, Trame, Nébule' },
    brand: 'Courriel', secteur: 'Tech / Dév', titleSize: 64, contentWidth: 1080,
  },
  {
    id: 't04',
    nom: 'Socle · Base Postgres',
    ref: { nom: 'Supabase', url: 'https://supabase.com/', repris: 'Fond sombre, grille fine verte, halo vert unique, titre centré, capture produit, logos en bandeau et barre d’annonce.', signature: true },
    layout: 'center', bg: 'grille-verte', font: 'schibsted-inter', palette: 'vert-terminal', visual: 'capture',
    chrome: { menu: 'simple', annonce: 'Nouveau · Base Postgres hébergée à Lyon', preuve: 'bandeau', compteur: false },
    titre: 'Construis en un week-end, tiens jusqu’au million', sousTitre: 'Base de données, authentification et stockage prêts en quelques minutes.',
    cta: 'Démarrer un projet', secondaire: 'Voir la documentation', risque: 'Deux projets gratuits · Aucune carte requise', badge: '',
    preuve: { type: 'logos', value: '', label: 'Des produits construits sur Socle', author: '', quote: '', logos: 'Trame, Octave, Balise, Verdan' },
    brand: 'Socle', secteur: 'Tech / Dév', titleSize: 62, contentWidth: 1100,
  },
  {
    id: 't05',
    nom: 'Heure · Agenda partagé',
    ref: { nom: 'Cal.com', url: 'https://cal.com/', repris: 'Fond blanc crème, typo simple, titre centré, faux cadre produit, logos clients sous le hero, aucune couleur vive.', signature: true },
    layout: 'center', bg: 'deg-creme', font: 'inter-inter', palette: 'brume-citron', visual: 'cadre',
    chrome: { menu: 'centre', annonce: '', preuve: 'bandeau', compteur: false },
    titre: 'Trouve le créneau qui arrange tout le monde', sousTitre: 'Partage ton lien de réservation : chacun choisit l’heure, ton agenda se remplit seul.',
    cta: 'Réserver un créneau', secondaire: 'Voir les tarifs', risque: 'Gratuit pour un agenda individuel', badge: '',
    preuve: { type: 'logos', value: '', label: 'Utilisé par des équipes chez', author: '', quote: '', logos: 'Atelier Nova, Maison Pampa, Dorsale, Kobalt' },
    brand: 'Heure', secteur: 'Tech / Dév', titleSize: 60, contentWidth: 1080,
  },
  {
    id: 't06',
    nom: 'Clairière · Documentation',
    ref: { nom: 'Mintlify', url: 'https://mintlify.com/', repris: 'Fond clair avec arcs de lignes fins, léger motif, titre centré, faux cadre produit, preuve chiffrée compacte.', signature: true },
    layout: 'center', bg: 'design-arcs-clair', font: 'plus-jakarta-jakarta', palette: 'menthe-doc', visual: 'cadre',
    chrome: { menu: 'capsules', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Une documentation que tes agents lisent aussi', sousTitre: 'Des pages claires, cherchables et à jour, générées depuis ton dépôt.',
    cta: 'Ouvrir la documentation', secondaire: 'Voir un exemple', risque: 'Premier espace gratuit · Publication en un clic', badge: 'Nouveau · Recherche assistée',
    preuve: { type: 'chiffre', value: '4 200', label: 'équipes publient leur doc avec Clairière', author: '', quote: '', logos: '' },
    brand: 'Clairière', secteur: 'Tech / Dév', titleSize: 62, contentWidth: 1080,
  },
  {
    id: 't07',
    nom: 'Planche · Site sans code',
    ref: { nom: 'Framer', url: 'https://www.framer.com/', repris: 'Fond papier clair et éditorial, typographie énorme, collage de cartes en bas, palette neutre, titre centré sur deux lignes.', signature: true },
    layout: 'center', bg: 'papier-grain', font: 'bricolage-figtree', palette: 'encre-lin', visual: 'collage',
    chrome: { menu: 'centre', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Le site que tu imagines, publié ce soir', sousTitre: 'Compose ta page, ajuste le mouvement, mets-la en ligne sans développeur.',
    cta: 'Ouvrir un projet', secondaire: 'Voir les modèles', risque: 'Gratuit tant que tu publies sur ton domaine', badge: '',
    preuve: { type: 'note', value: '4,8/5', label: 'sur 2 300 avis de créateurs', author: '', quote: '', logos: '' },
    brand: 'Planche', secteur: 'Créatif', titleSize: 84, contentWidth: 1240,
  },
  {
    id: 't08',
    nom: 'Badge · Connexion',
    ref: { nom: 'Clerk', url: 'https://clerk.com/', repris: 'Fond clair avec lignes d’ondes discrètes, capture mobile à droite du centre, titre court centré, preuve chiffrée inline.', signature: false },
    layout: 'center', bg: 'design-ondes-clair', font: 'geist-geist', palette: 'blanc-papier', visual: 'mobile',
    chrome: { menu: 'simple', annonce: 'Nouveau · Connexion sans mot de passe', preuve: 'inline', compteur: false },
    titre: 'L’authentification ne doit jamais être ton problème', sousTitre: 'Inscription, connexion, sessions et organisations : tout est prêt à brancher.',
    cta: 'Ajouter la connexion', secondaire: 'Lire la doc', risque: '10 000 utilisateurs actifs offerts chaque mois', badge: '',
    preuve: { type: 'chiffre', value: '18 min', label: 'pour brancher la connexion sur ton application', author: '', quote: '', logos: '' },
    brand: 'Badge', secteur: 'Tech / Dév', titleSize: 58, contentWidth: 1080,
  },
  {
    id: 't09',
    nom: 'Éclat · Espace santé',
    ref: { nom: 'Alan', url: 'https://alan.com/', repris: 'Fond clair menthe avec halo doux, titre centré rassurant, cartes flottantes, preuve note, ton calme.', signature: false },
    layout: 'center', bg: 'halo-menthe', font: 'manrope-inter', palette: 'sante-douce', visual: 'cartes',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'La santé n’attend pas, ton dossier non plus', sousTitre: 'Un espace unique pour tes remboursements, tes ordonnances et tes questions.',
    cta: 'Créer mon espace santé', secondaire: 'Parler à un conseiller', risque: 'Données hébergées en France · Sans engagement', badge: '',
    preuve: { type: 'note', value: '4,9/5', label: 'sur 1 200 avis vérifiés', author: '', quote: '', logos: '' },
    brand: 'Éclat', secteur: 'Santé', titleSize: 58, contentWidth: 1080,
  },

  // ————————————————————————— Texte gauche / visuel droite (7)
  {
    id: 't10',
    nom: 'Dorsale · Paiements',
    ref: { nom: 'Stripe', url: 'https://stripe.com/', repris: 'Fond clair avec halo très doux, maquette produit à droite, titre à gauche, preuve en logos sous le bouton, couleurs sobres.', signature: true },
    layout: 'split-left', bg: 'halo-blanc', font: 'familjen-inter', palette: 'fintech-confiance', visual: 'cadre',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Une seule plateforme pour encaisser, partout', sousTitre: 'Paiements en ligne, abonnements et facturation réunis dans une même interface.',
    cta: 'Ouvrir un compte', secondaire: 'Contacter l’équipe', risque: 'Aucun frais fixe · Virement sous 48 h', badge: '',
    preuve: { type: 'logos', value: '', label: 'Des entreprises encaissent avec Dorsale', author: '', quote: '', logos: 'Atelier Nova, Rivage, Kobalt' },
    brand: 'Dorsale', secteur: 'Fintech', titleSize: 60, contentWidth: 1160,
  },
  {
    id: 't11',
    nom: 'Fiche · CRM',
    ref: { nom: 'Attio', url: 'https://attio.com/', repris: 'Fond noir ardoise, menu en capsules, titre à gauche serré, cartes flottantes à droite, preuve note placée sous le visuel.', signature: true },
    layout: 'split-left', bg: 'deg-ardoise', font: 'inter-inter', palette: 'capsule-noire', visual: 'cartes',
    chrome: { menu: 'capsules', annonce: '', preuve: 'sous-visuel', compteur: false },
    titre: 'Ton CRM doit suivre ton rythme, pas l’inverse', sousTitre: 'Contacts, échanges et relances se mettent à jour tout seuls dans une fiche claire.',
    cta: 'Importer mes contacts', secondaire: 'Voir une démo', risque: 'Reprise de tes données accompagnée', badge: '',
    preuve: { type: 'note', value: '4,9/5', label: 'sur 380 équipes commerciales', author: '', quote: '', logos: '' },
    brand: 'Fiche', secteur: 'Tech / Dév', titleSize: 58, contentWidth: 1160,
  },
  {
    id: 't12',
    nom: 'Hérisson · Analytics produit',
    ref: { nom: 'PostHog', url: 'https://posthog.com/', repris: 'Couleurs franches, disque corail en fond, illustration dessinée à droite, titre à gauche, preuve chiffrée.', signature: true },
    layout: 'split-left', bg: 'marque-disque', font: 'gabarito-inter', palette: 'mandarine-vive', visual: 'illustration',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Comprends ce que tes utilisateurs font vraiment', sousTitre: 'Sessions, entonnoirs et sondages dans un seul outil, sans script à rallonge.',
    cta: 'Essayer gratuitement', secondaire: 'Voir une démo', risque: 'Un million d’événements offerts chaque mois', badge: '',
    preuve: { type: 'chiffre', value: '1,2 M', label: 'd’événements analysés chaque heure', author: '', quote: '', logos: '' },
    brand: 'Hérisson', secteur: 'Tech / Dév', titleSize: 58, contentWidth: 1160,
  },
  {
    id: 't13',
    nom: 'Ligne · Dépenses pro',
    ref: { nom: 'Ramp', url: 'https://ramp.com/', repris: 'Fond clair quadrillé, fintech nette, trois compteurs sous le bouton, capture produit à droite, barre d’annonce.', signature: true },
    layout: 'split-left', bg: 'grille-papier', font: 'schibsted-inter', palette: 'fintech-ardoise', visual: 'capture',
    chrome: { menu: 'centre', annonce: 'Nouveau · Cartes virtuelles en dix secondes', preuve: 'inline', compteur: true },
    stats: [{ v: '1,5 M€', l: 'économisés par nos clients' }, { v: '12 h', l: 'gagnées chaque mois' }, { v: '99,99 %', l: 'de disponibilité' }],
    titre: 'Maîtrise tes dépenses, sans tableau Excel', sousTitre: 'Cartes, notes de frais et paiements fournisseurs suivis au même endroit.',
    cta: 'Ouvrir un compte', secondaire: 'Voir les tarifs', risque: 'Ouverture gratuite · Sans engagement', badge: '',
    preuve: { type: 'chiffre', value: '2 800', label: 'entreprises suivent leurs dépenses avec Ligne', author: '', quote: '', logos: '' },
    brand: 'Ligne', secteur: 'Fintech', titleSize: 56, contentWidth: 1180,
  },
  {
    id: 't14',
    nom: 'Sceau · Conformité',
    ref: { nom: 'Vanta', url: 'https://www.vanta.com/', repris: 'Fond papier lin, titre à gauche, capture à droite, logos clients en bandeau bas, ton sobre et rassurant.', signature: false },
    layout: 'split-left', bg: 'papier-lin', font: 'onest-onest', palette: 'brume-citron', visual: 'capture',
    chrome: { menu: 'simple', annonce: '', preuve: 'bandeau', compteur: false },
    titre: 'La conformité, sans y passer six mois', sousTitre: 'Sceau prépare tes preuves, suit tes contrôles et te garde prêt pour l’audit.',
    cta: 'Réserver une démo', secondaire: 'Voir la checklist', risque: 'Premier audit accompagné', badge: '',
    preuve: { type: 'logos', value: '', label: 'Ils préparent leurs audits avec Sceau', author: '', quote: '', logos: 'Octave, Dorsale, Verdan, Kobalt' },
    brand: 'Sceau', secteur: 'Tech / Dév', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't15',
    nom: 'Atelier · Outils internes',
    ref: { nom: 'Retool', url: 'https://retool.com/', repris: 'Fond sombre quadrillé, titre à gauche en grotesque, capture produit à droite, preuve chiffrée sous le visuel.', signature: false },
    layout: 'split-left', bg: 'grille-ardoise', font: 'jetbrains-inter', palette: 'encre-citron', visual: 'capture',
    chrome: { menu: 'simple', annonce: '', preuve: 'sous-visuel', compteur: false },
    titre: 'Construis l’outil interne qu’il te manque', sousTitre: 'Branche tes données, glisse un tableau et publie l’outil à ton équipe.',
    cta: 'Créer une application', secondaire: 'Voir un modèle', risque: 'Gratuit pour cinq utilisateurs', badge: '',
    preuve: { type: 'chiffre', value: '40 min', label: 'pour livrer un premier outil interne', author: '', quote: '', logos: '' },
    brand: 'Atelier', secteur: 'Tech / Dév', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't16',
    nom: 'Plis · Email transactionnel',
    ref: { nom: 'Postmark', url: 'https://postmarkapp.com/', repris: 'Fond dégradé sable, titre éditorial à empattements à gauche, cartes flottantes à droite, preuve note.', signature: false },
    layout: 'split-left', bg: 'deg-sable', font: 'fraunces-dm-sans', palette: 'lettre-du-matin', visual: 'cartes',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Chaque email arrive, tout de suite', sousTitre: 'Plis envoie tes messages transactionnels en moins d’une seconde, avec des journaux clairs.',
    cta: 'Envoyer un email test', secondaire: 'Voir les tarifs', risque: '100 emails offerts chaque mois', badge: '',
    preuve: { type: 'note', value: '4,8/5', label: 'sur 900 développeurs', author: '', quote: '', logos: '' },
    brand: 'Plis', secteur: 'Tech / Dév', titleSize: 58, contentWidth: 1160,
  },

  // ————————————————————————— Visuel gauche / texte droite (6)
  {
    id: 't17',
    nom: 'Compte Clair · Banque',
    ref: { nom: 'Mercury', url: 'https://mercury.com/', repris: 'Fintech claire et nette, fond verre givré, visuel à gauche (cadre produit), texte à droite, menu centré, logos en bandeau.', signature: true },
    layout: 'split-right', bg: 'verre-givre', font: 'host-inter', palette: 'brume-citron', visual: 'cadre',
    chrome: { menu: 'centre', annonce: '', preuve: 'bandeau', compteur: false },
    titre: 'La banque des entreprises qui construisent', sousTitre: 'Compte, cartes et virements pilotés depuis une interface nette, sans agence.',
    cta: 'Ouvrir un compte', secondaire: 'Voir les fonctionnalités', risque: 'Sans frais de tenue de compte', badge: '',
    preuve: { type: 'logos', value: '', label: 'Ils bancassent avec Compte Clair', author: '', quote: '', logos: 'Rivage, Trame, Octave, Dorsale' },
    brand: 'Compte Clair', secteur: 'Fintech', titleSize: 56, contentWidth: 1180,
  },
  {
    id: 't18',
    nom: 'Grand Livre · Comptabilité',
    ref: { nom: 'Pennylane', url: 'https://www.pennylane.com/', repris: 'Fond dégradé menthe, visuel gauche, titre droit, capture produit, preuve chiffrée, barre d’annonce.', signature: false },
    layout: 'split-right', bg: 'deg-menthe', font: 'rubik-nunito', palette: 'saas-menthe', visual: 'capture',
    chrome: { menu: 'simple', annonce: 'Nouveau · Clôture en trois jours', preuve: 'inline', compteur: false },
    titre: 'Ta comptabilité et tes finances, enfin réunies', sousTitre: 'Grand Livre rapproche tes factures, tes relevés et ta trésorerie dans un seul espace.',
    cta: 'Essayer gratuitement', secondaire: 'Réserver une démo', risque: 'Sans engagement · Reprise de dossier offerte', badge: '',
    preuve: { type: 'chiffre', value: '6 h', label: 'économisées chaque mois sur la compta', author: '', quote: '', logos: '' },
    brand: 'Grand Livre', secteur: 'Fintech', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't19',
    nom: 'Étendue · Postgres serverless',
    ref: { nom: 'Neon', url: 'https://neon.com/', repris: 'Fond sombre aurore verte, visuel à gauche, titre à droite, capture produit, preuve chiffrée, code couleur unique.', signature: false },
    layout: 'split-right', bg: 'aurore-verte', font: 'space-grotesk-inter', palette: 'eco-nuit', visual: 'capture',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'La base Postgres qui s’adapte à ta charge', sousTitre: 'Crée une branche de base en un clic, mets-la en pause, réveille-la en 200 ms.',
    cta: 'Créer une base', secondaire: 'Lire la doc', risque: 'Offre gratuite généreuse · Sans carte', badge: '',
    preuve: { type: 'chiffre', value: '200 ms', label: 'pour réveiller une base en veille', author: '', quote: '', logos: '' },
    brand: 'Étendue', secteur: 'Tech / Dév', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't20',
    nom: 'Trame CMS · Contenu',
    ref: { nom: 'Storyblok', url: 'https://www.storyblok.com/', repris: 'Fond clair constellation, visuel collage à gauche, texte à droite, menu en capsules, citation intégrée.', signature: false },
    layout: 'split-right', bg: 'design-constellation-clair', font: 'syne-inter', palette: 'saas-peche', visual: 'collage',
    chrome: { menu: 'capsules', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Le contenu que tes équipes peuvent vraiment gérer', sousTitre: 'Un éditeur visuel, des composants réutilisables et une API pour aller plus vite.',
    cta: 'Voir la démo', secondaire: 'Créer un espace', risque: 'Premier espace gratuit', badge: '',
    preuve: { type: 'citation', value: '', label: '', author: 'Salomé, responsable éditoriale chez Dorsale', quote: 'Nos rédacteurs publient sans attendre un développeur, et ça change tout.', logos: '' },
    brand: 'Trame CMS', secteur: 'Tech / Dév', titleSize: 54, contentWidth: 1160,
  },
  {
    id: 't21',
    nom: 'Colonne · Banque API',
    ref: { nom: 'Column', url: 'https://column.com/', repris: 'Fond sombre rayé, visuel à gauche en cartes, texte à droite, preuve chiffrée sous le visuel, ton développeur.', signature: false },
    layout: 'split-right', bg: 'rayures-nuit', font: 'familjen-inter', palette: 'sarcelle-soir', visual: 'cartes',
    chrome: { menu: 'simple', annonce: '', preuve: 'sous-visuel', compteur: false },
    titre: 'Bouge, garde et prête le dollar à l’échelle', sousTitre: 'Une banque construite pour les développeurs : comptes, virements et webhooks en API.',
    cta: 'Parler à un ingénieur', secondaire: 'Lire la doc', risque: 'Bac à sable disponible immédiatement', badge: '',
    preuve: { type: 'chiffre', value: '99,99 %', label: 'de disponibilité sur l’API de paiement', author: '', quote: '', logos: '' },
    brand: 'Colonne', secteur: 'Fintech', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't22',
    nom: 'Volume · Design 3D',
    ref: { nom: 'Spline', url: 'https://www.spline.design/', repris: 'Fond sombre en perspective, visuel illustration à gauche, texte à droite, titre grand, menu centré, preuve note.', signature: false },
    layout: 'split-right', bg: 'design-perspective-nuit', font: 'outfit-inter', palette: 'etincelle-ia', visual: 'illustration',
    chrome: { menu: 'centre', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Le design 3D qui se publie dans ton navigateur', sousTitre: 'Modélise, anime et intègre une scène 3D sur ton site, sans moteur à installer.',
    cta: 'Essayer dans le navigateur', secondaire: 'Voir la galerie', risque: 'Gratuit pour trois projets', badge: '',
    preuve: { type: 'note', value: '4,8/5', label: 'sur 1 100 avis de designers', author: '', quote: '', logos: '' },
    brand: 'Volume', secteur: 'Créatif', titleSize: 64, contentWidth: 1160,
  },

  // ————————————————————————— Image pleine largeur (5)
  {
    id: 't23',
    nom: 'Atelier de contenu · CMS éditorial',
    ref: { nom: 'Sanity', url: 'https://sanity.io/', repris: 'Image pleine largeur claire (architecture), voile papier, titre éditorial à empattements centré, citation intégrée, aucun visuel UI.', signature: false },
    layout: 'image-bg', bg: 'photo-39', font: 'newsreader-inter', palette: 'encre-lin', visual: 'aucune',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Un contenu, mille pages, sans copier-coller', sousTitre: 'Atelier de contenu réunit tes textes, tes images et tes traductions au même endroit.',
    cta: 'Réserver une démo', secondaire: 'Lire le manifeste', risque: 'Migration accompagnée par notre équipe', badge: '',
    preuve: { type: 'citation', value: '', label: '', author: 'Hugo, fondateur de Kobalt', quote: 'On publie dans quatre langues sans dupliquer une seule page.', logos: '' },
    brand: 'Atelier de contenu', secteur: 'Créatif', titleSize: 64, contentWidth: 1040,
  },
  {
    id: 't24',
    nom: 'Aéroport · Cloud régional',
    ref: { nom: 'Fly.io', url: 'https://fly.io/', repris: 'Image de fond sombre (réseau), voile nuit, titre centré, barre d’annonce, preuve chiffrée, bouton unique.', signature: false },
    layout: 'image-bg', bg: 'photo-10', font: 'host-inter', palette: 'encre-profonde', visual: 'aucune',
    chrome: { menu: 'simple', annonce: 'Nouveau · Région Lyon ouverte', preuve: 'inline', compteur: false },
    titre: 'Des machines à côté de tes données', sousTitre: 'Déploie ton application dans la région de tes utilisateurs, sans monter un serveur.',
    cta: 'Déployer mon application', secondaire: 'Voir les prix', risque: 'Mise à l’échelle automatique incluse', badge: '',
    preuve: { type: 'chiffre', value: '35', label: 'régions disponibles dans le monde', author: '', quote: '', logos: '' },
    brand: 'Aéroport', secteur: 'Tech / Dév', titleSize: 66, contentWidth: 1040,
  },
  {
    id: 't25',
    nom: 'Accueil · Support client',
    ref: { nom: 'Crisp', url: 'https://crisp.chat/', repris: 'Image claire de bureaux en fond, voile papier, titre centré, logos clients en bandeau, ton accessible.', signature: false },
    layout: 'image-bg', bg: 'photo-01', font: 'onest-onest', palette: 'papier-encre', visual: 'aucune',
    chrome: { menu: 'simple', annonce: '', preuve: 'bandeau', compteur: false },
    titre: 'Une boîte partagée pour toutes tes conversations', sousTitre: 'Chat, emails et appels réunis dans une seule boîte, avec les réponses assistées.',
    cta: 'Essayer gratuitement', secondaire: 'Voir la démo', risque: 'Deux sièges offerts · Sans carte', badge: '',
    preuve: { type: 'logos', value: '', label: 'Des équipes répondent avec Accueil', author: '', quote: '', logos: 'Maison Pampa, Atelier Nova, Kobalt, Verdan' },
    brand: 'Accueil', secteur: 'Services', titleSize: 60, contentWidth: 1040,
  },
  {
    id: 't26',
    nom: 'Sillage · Analytics produit',
    ref: { nom: 'Mixpanel', url: 'https://mixpanel.com/', repris: 'Image sombre de tableau de bord, voile nuit, menu centré, titre centré, trois compteurs, bouton clair.', signature: false },
    layout: 'image-bg', bg: 'photo-29', font: 'inter-inter', palette: 'dev-violette', visual: 'aucune',
    chrome: { menu: 'centre', annonce: '', preuve: 'inline', compteur: true },
    stats: [{ v: '24 h', l: 'pour voir les parcours' }, { v: '120', l: 'rapports prêts à l’emploi' }, { v: '0', l: 'ligne de code à écrire' }],
    titre: 'Chaque clic raconte ce que tes clients veulent', sousTitre: 'Sillage montre où les gens décrochent et ce qui les fait revenir.',
    cta: 'Voir un tableau de bord', secondaire: 'Réserver une démo', risque: 'Essai de 30 jours · Sans engagement', badge: '',
    preuve: { type: 'chiffre', value: '5 M', label: 'd’événements suivis chaque jour', author: '', quote: '', logos: '' },
    brand: 'Sillage', secteur: 'Tech / Dév', titleSize: 62, contentWidth: 1060,
  },
  {
    id: 't27',
    nom: 'Riviera · Banque pro',
    ref: { nom: 'Qonto', url: 'https://qonto.com/', repris: 'Image de ville de nuit en fond, voile sombre, titre centré, preuve note, barre de menu simple, ton bancaire.', signature: false },
    layout: 'image-bg', bg: 'photo-08', font: 'schibsted-inter', palette: 'fintech-nuit', visual: 'aucune',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Ta banque pro qui tient enfin ses promesses', sousTitre: 'Compte, cartes et factures pensés pour les indépendants et les équipes qui grandissent.',
    cta: 'Ouvrir un compte', secondaire: 'Comparer les offres', risque: 'Souscription en 10 minutes', badge: '',
    preuve: { type: 'note', value: '4,8/5', label: 'sur 3 100 avis de dirigeants', author: '', quote: '', logos: '' },
    brand: 'Riviera', secteur: 'Fintech', titleSize: 62, contentWidth: 1040,
  },

  // ————————————————————————— Champ de saisie (4)
  {
    id: 't28',
    nom: 'Question · Formulaires',
    ref: { nom: 'Typeform', url: 'https://www.typeform.com/', repris: 'Fond papier découpé clair, titre éditorial centré, champ de saisie mis en avant, cartes flottantes, preuve note.', signature: false },
    layout: 'form', bg: 'design-papier-clair', font: 'instrument-serif-instrument-sans', palette: 'creatif-corail', visual: 'cartes',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Pose les bonnes questions, obtiens de vraies réponses', sousTitre: 'Crée un formulaire agréable et reçois les réponses prêtes à être lues.',
    cta: 'Recevoir mon formulaire', secondaire: '', risque: 'Gratuit · Sans carte bancaire', badge: '', inputPlaceholder: 'ton@email.fr',
    preuve: { type: 'note', value: '4,7/5', label: 'sur 1 800 créateurs de formulaires', author: '', quote: '', logos: '' },
    brand: 'Question', secteur: 'Tech / Dév', titleSize: 58, contentWidth: 1080,
  },
  {
    id: 't29',
    nom: 'Ligne claire · Formulaires',
    ref: { nom: 'Tally', url: 'https://tally.so/', repris: 'Fond points bleus très léger, titre centré simple, champ de saisie, preuve chiffrée, aucune décoration lourde.', signature: false },
    layout: 'form', bg: 'points-bleus', font: 'familjen-inter', palette: 'brume-citron', visual: 'aucune',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Des formulaires beaux et gratuits, sans limite', sousTitre: 'Glisse tes questions, choisis un style : ton formulaire est prêt à partager.',
    cta: 'Créer mon formulaire', secondaire: '', risque: 'Formulaires et réponses illimités', badge: '', inputPlaceholder: 'ton@email.fr',
    preuve: { type: 'chiffre', value: '300 000', label: 'formulaires remplis chaque semaine', author: '', quote: '', logos: '' },
    brand: 'Ligne claire', secteur: 'Tech / Dév', titleSize: 56, contentWidth: 1040,
  },
  {
    id: 't30',
    nom: 'Lettre · Newsletter',
    ref: { nom: 'MailerLite', url: 'https://www.mailerlite.com/', repris: 'Fond clair dégradé aube, titre chaleureux centré, champ de saisie, preuve note, aucune image.', signature: false },
    layout: 'form', bg: 'deg-aube', font: 'fraunces-dm-sans', palette: 'lettre-du-matin', visual: 'aucune',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Une lettre que tes abonnés ouvrent vraiment', sousTitre: 'Écris, programme et suis tes envois depuis un outil simple.',
    cta: 'Commencer ma newsletter', secondaire: '', risque: '1 000 abonnés offerts · Aucune carte', badge: '', inputPlaceholder: 'ton@email.fr',
    preuve: { type: 'note', value: '4,9/5', label: 'sur 2 400 créateurs', author: '', quote: '', logos: '' },
    brand: 'Lettre', secteur: 'Services', titleSize: 56, contentWidth: 1040,
  },
  {
    id: 't31',
    nom: 'Page libre · CMS web',
    ref: { nom: 'Prismic', url: 'https://prismic.io/', repris: 'Fond topographie verte sombre, menu en capsules, titre centré, champ de saisie, preuve chiffrée.', signature: false },
    layout: 'form', bg: 'design-topo-vert', font: 'schibsted-inter', palette: 'etincelle-ia', visual: 'aucune',
    chrome: { menu: 'capsules', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Publie une nouvelle page en décrivant ce que tu veux', sousTitre: 'Ton site se met à jour sans développeur, avec des blocs prêts à réutiliser.',
    cta: 'Recevoir une démo', secondaire: '', risque: 'Démo personnalisée en 20 minutes', badge: '', inputPlaceholder: 'email professionnel',
    preuve: { type: 'chiffre', value: '−60 %', label: 'de temps passé à publier une page', author: '', quote: '', logos: '' },
    brand: 'Page libre', secteur: 'Tech / Dév', titleSize: 58, contentWidth: 1080,
  },

  // ————————————————————————— Bento (4)
  {
    id: 't32',
    nom: 'Carré · Base collaborative',
    ref: { nom: 'Airtable', url: 'https://www.airtable.com/', repris: 'Fond soleil clair, grille bento, titre à gauche avec boutons à droite, capture produit, preuve intégrée, logos en bandeau.', signature: false },
    layout: 'bento', bg: 'design-soleil-clair', font: 'inter-inter', palette: 'encre-lin', visual: 'capture',
    chrome: { menu: 'simple', annonce: '', preuve: 'bandeau', compteur: false },
    titre: 'Chaque équipe construit ce dont elle a besoin', sousTitre: 'Des bases claires, des automatisations simples et des vues qui parlent à tout le monde.',
    cta: 'Créer une base', secondaire: 'Voir un modèle', risque: 'Gratuit pour cinq collaborateurs', badge: '',
    preuve: { type: 'logos', value: '', label: 'Des équipes s’organisent avec Carré', author: '', quote: '', logos: 'Atelier Nova, Kobalt, Verdan, Trame' },
    brand: 'Carré', secteur: 'PME', titleSize: 56, contentWidth: 1180,
  },
  {
    id: 't33',
    nom: 'Banc · Base no-code',
    ref: { nom: 'Baserow', url: 'https://baserow.io/', repris: 'Fond échiquier incliné sombre, grille bento, capture produit, titre à gauche, preuve chiffrée intégrée.', signature: false },
    layout: 'bento', bg: 'design-echiquier-nuit', font: 'space-grotesk-inter', palette: 'sarcelle-soir', visual: 'capture',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Ta base de données, sans écrire une ligne de code', sousTitre: 'Crée tes tables, tes vues et tes automatisations, puis héberge-les où tu veux.',
    cta: 'Essayer gratuitement', secondaire: 'Voir la doc', risque: 'Code source ouvert · Sans engagement', badge: 'Nouveau · Agents intégrés',
    preuve: { type: 'chiffre', value: '150 000', label: 'bases créées avec Banc', author: '', quote: '', logos: '' },
    brand: 'Banc', secteur: 'Tech / Dév', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't34',
    nom: 'Portail · Applications sans code',
    ref: { nom: 'Softr', url: 'https://www.softr.io/', repris: 'Fond verre menthe, grille bento, cartes flottantes dans la tuile visuelle, citation intégrée, titre à gauche.', signature: false },
    layout: 'bento', bg: 'verre-menthe', font: 'manrope-inter', palette: 'saas-menthe', visual: 'cartes',
    chrome: { menu: 'simple', annonce: '', preuve: 'inline', compteur: false },
    titre: 'Un portail client prêt ce soir, sans développeur', sousTitre: 'Connecte tes données, choisis des blocs et publie un espace client à ton image.',
    cta: 'Construire mon portail', secondaire: 'Voir un exemple', risque: 'Gratuit jusqu’à 10 utilisateurs', badge: '',
    preuve: { type: 'citation', value: '', label: '', author: 'Nora, gérante de Maison Pampa', quote: 'Notre espace client a remplacé trois tableurs en une semaine.', logos: '' },
    brand: 'Portail', secteur: 'PME', titleSize: 56, contentWidth: 1160,
  },
  {
    id: 't35',
    nom: 'Tableau du lundi · Travail d’équipe',
    ref: { nom: 'monday.com', url: 'https://monday.com/', repris: 'Fond topographie clair, menu capsules, grille bento, capture produit, compteurs, titre à gauche avec boutons à droite.', signature: false },
    layout: 'bento', bg: 'design-topo-clair', font: 'poppins-poppins', palette: 'saas-peche', visual: 'capture',
    chrome: { menu: 'capsules', annonce: '', preuve: 'inline', compteur: true },
    stats: [{ v: '3×', l: 'moins de points hebdo' }, { v: '92 %', l: 'des équipes livrent à l’heure' }, { v: '1', l: 'espace pour tout suivre' }],
    titre: 'Le travail avance quand tout le monde voit où il en est', sousTitre: 'Projets, responsables et échéances dans un tableau que personne ne fuit.',
    cta: 'Essayer l’équipe', secondaire: 'Voir les tarifs', risque: 'Deux sièges gratuits · Sans engagement', badge: '',
    preuve: { type: 'chiffre', value: '9 sur 10', label: 'des équipes finissent leur premier projet dans les délais', author: '', quote: '', logos: '' },
    brand: 'Tableau du lundi', secteur: 'PME', titleSize: 54, contentWidth: 1160,
  },
];

export function templateToState(tpl) {
  const pal = paletteById(tpl.palette);
  const bgObj = backgroundById(tpl.bg);
  const p = tpl.preuve || {};
  const ch = tpl.chrome || {};
  return {
    templateId: tpl.id,
    nom: tpl.nom,
    reference: tpl.ref ? { ...tpl.ref } : null,
    layout: tpl.layout,
    bgId: tpl.bg,
    fontId: tpl.font,
    paletteId: tpl.palette,
    visual: tpl.visual,
    titleSize: tpl.titleSize || 58,
    contentWidth: tpl.contentWidth || 1120,
    chrome: {
      menu: ch.menu || 'simple',
      annonce: ch.annonce || '',
      preuve: ch.preuve || 'inline',
      compteur: Boolean(ch.compteur),
    },
    stats: tpl.stats || [
      { v: '10 000', l: 'équipes équipées' },
      { v: '4,8/5', l: 'de satisfaction' },
      { v: '99,9 %', l: 'de disponibilité' },
    ],
    colors: { ...pal.colors },
    content: {
      brand: tpl.brand,
      badge: tpl.badge || '',
      title: tpl.titre,
      subtitle: tpl.sousTitre,
      cta: tpl.cta,
      secondary: tpl.secondaire || '',
      risk: tpl.risque || '',
      inputPlaceholder: tpl.inputPlaceholder || 'ton@email.fr',
      proof: {
        type: p.type || 'chiffre',
        value: p.value || '',
        label: p.label || '',
        author: p.author || '',
        quote: p.quote || '',
        logos: p.logos || '',
      },
    },
    _bgTone: bgObj ? bgObj.tone : pal.tone,
  };
}

export const TEMPLATES = RAW_TEMPLATES.map((t) => {
  const state = templateToState(t);
  const bgObj = backgroundById(t.bg);
  return {
    ...t,
    state,
    fondLabel: bgObj.type,
    fondTone: bgObj.tone,
    fondSource: bgObj.source,
    elements: {
      sousTitre: Boolean(t.sousTitre),
      capture: t.visual !== 'aucune',
      preuve: Boolean(t.preuve && t.preuve.type),
      boutonSecondaire: Boolean(t.secondaire),
      reducteur: Boolean(t.risque),
      pastille: Boolean(t.badge),
      annonce: Boolean(t.chrome && t.chrome.annonce),
      compteur: Boolean(t.chrome && t.chrome.compteur),
    },
  };
});

export const REFERENCE_COUNT = new Set(RAW_TEMPLATES.map((t) => t.ref && t.ref.url).filter(Boolean)).size;
export const SIGNATURE_COUNT = RAW_TEMPLATES.filter((t) => t.ref && t.ref.signature).length;
