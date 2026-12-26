import { backgroundById } from '../data/backgrounds.js';
import { fontPair } from '../data/fonts.js';
import { layoutLabel } from '../data/templates.js';
import { safeState } from './hero.js';

// Texte prêt à coller dans Claude pour obtenir une variante du hero affiché.
export function buildPrompt(inputState) {
  const s = safeState(inputState);
  const bg = backgroundById(s.bgId);
  const pair = fontPair(s.fontId);
  const c = s.content;
  const p = c.proof;
  const proofLine =
    p.type === 'citation'
      ? `citation « ${p.quote} » — ${p.author}`
      : p.type === 'logos'
        ? `logos : ${p.logos}`
        : p.type === 'note'
          ? `note ${p.value} (${p.label})`
          : `chiffre ${p.value} (${p.label})`;

  return `Tu es directeur artistique et développeur front spécialisé en landing pages SaaS.

Je te donne le hero que j'ai réglé dans mon studio. Produis une VARIANTE plus forte du même produit, sans changer le produit ni le secteur.

RÉGLAGES ACTUELS DU HERO
- Produit : ${c.brand}
- Disposition : ${layoutLabel(s.layout)}
- Fond : ${bg.nom} (${bg.type}, ton ${bg.tone})
- Polices : ${pair.nom} (titre ${pair.titre}, texte ${pair.corps})
- Couleurs : fond ${s.colors.bg}, encre ${s.colors.ink}, texte secondaire ${s.colors.muted}, bouton ${s.colors.accent} avec texte ${s.colors.accentInk}
- Visuel : ${s.visual === 'aucune' ? 'aucun visuel' : s.visual}
- Taille du titre : ${s.titleSize} px sur desktop, ${Math.min(44, Math.max(30, Math.round(s.titleSize * 0.58)))} px sur mobile
- Titre actuel : « ${c.title} »
- Sous-titre actuel : « ${c.subtitle} »
- Bouton principal : « ${c.cta} »
- Bouton secondaire : ${c.secondary ? `« ${c.secondary} »` : 'aucun'}
- Réducteur de risque : ${c.risk ? `« ${c.risk} »` : 'aucun'}
- Pastille d'annonce : ${c.badge ? `« ${c.badge} »` : 'aucune'}
- Preuve : ${proofLine}

CE QUE JE TE DEMANDE (dans cet ordre)
1. Trois titres, un par formule : le résultat pour le client, le problème en négatif, la catégorie + le client. Chaque titre fait 4 à 14 mots et dit ce que le client gagne. Aucun mot creux (« solution tout-en-un », « le futur de », « boostez votre »).
2. Un hero complet en HTML et CSS, dans un seul fichier, prêt à coller : responsive 390 px, 768 px et 1440 px, sans bibliothèque ni script. Garde la disposition, le fond, les polices et les couleurs indiqués. Le titre, le sous-titre et le bouton doivent être visibles sans faire défiler sur un écran de 390 px de large.
3. Une note de 5 lignes qui explique chaque choix : titre retenu, sous-titre, bouton, preuve, hiérarchie visuelle.

CONTRAINTES
- Contraste WCAG 2.2 AA : 4,5:1 pour le texte courant, 3:1 pour le grand texte et les boutons.
- Un seul bouton principal, 44 px de hauteur minimum.
- La preuve reste à côté du bouton ou juste en dessous.
- Un seul effet de fond, discret, jamais derrière le texte.
- Noms de clients et de marques fictifs uniquement, aucun logo ou texte copié d'un site existant.
- Mobile d'abord : une seule colonne sous 860 px, titre entre 32 et 44 px, preuve compacte (3 logos maximum).

Réponds uniquement avec les 3 titres, le code du hero, puis la note de 5 lignes.`;
}
