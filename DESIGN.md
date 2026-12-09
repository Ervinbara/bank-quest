---
name: FinMate
description: Le carnet de suivi financier de chacun de vos clients.
colors:
  cover-deep: "#2f5d50"
  cover: "#cfe3da"
  cover-line: "#b5cfc3"
  page: "#f4f8f6"
  ink: "#16324f"
  ink-deep: "#0f2440"
  ink-soft: "#2a4763"
  band: "#a8d5c2"
  band-soft: "#dcece4"
  grid: "#dbe9e2"
  rule: "#9dbcae"
  leaf: "#2f7a63"
  tab: "#f2c46d"
  tab-deep: "#eab34f"
  tab-soft: "#fbecc6"
  stamp: "#b8461f"
  on-deep-soft: "#d7e7df"
  on-deep-rule: "#5b8577"
typography:
  display:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "66px"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "46px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.015em"
  figure:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "64px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
    fontFeature: "tnum"
  title:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 900
    lineHeight: 1.33
  lede:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.5
  stamp:
    fontFamily: "Alegreya Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 900
    letterSpacing: "0.06em"
rounded:
  page: "6px"
  control: "8px"
  button: "10px"
  option: "12px"
  cover: "20px"
  pill: "9999px"
spacing:
  cover-inset-sm: "8px"
  cover-inset: "20px"
  page-gutter-sm: "12px"
  page-gutter: "24px"
  page-gutter-lg: "40px"
  page-pad-x: "24px"
  page-pad-x-md: "40px"
  page-pad-x-lg: "56px"
  section-pad-y: "56px"
  section-pad-y-lg: "80px"
  ledger-row: "12px"
  tap-min: "44px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    typography: "{typography.title}"
    rounded: "{rounded.button}"
    padding: "0 28px"
    height: "56px"
  button-primary-hover:
    backgroundColor: "{colors.ink-deep}"
  button-on-deep:
    backgroundColor: "{colors.tab}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 28px"
    height: "56px"
  button-on-deep-hover:
    backgroundColor: "{colors.tab-deep}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 20px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.cover}"
  segment:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "44px"
  segment-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
  index-tab:
    backgroundColor: "{colors.tab}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    width: "48px"
    height: "160px"
  door-tab:
    backgroundColor: "{colors.cover-line}"
    textColor: "{colors.ink-soft}"
    rounded: "{rounded.control}"
    padding: "0 28px"
    height: "48px"
  door-tab-active:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
  badge-fictif:
    backgroundColor: "{colors.tab-soft}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "2px 12px"
  stamp:
    backgroundColor: "transparent"
    textColor: "{colors.stamp}"
    typography: "{typography.stamp}"
    rounded: "50%"
    padding: "6px 12px"
  quiz-option:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    rounded: "{rounded.option}"
    padding: "0 16px"
    height: "48px"
  quiz-option-selected:
    backgroundColor: "{colors.cover}"
---

# Design System: FinMate

## Overview

**Creative North Star: "Le carnet de suivi"**

Chaque client de l'adhérent a son carnet : une couverture en carton céladon, des pages intérieures blanc cassé froid, des courbes de référence avec leur zone normale, un point par rendez-vous, des lignes de registre pointillées et un tampon encreur quand il faut être vigilant. C'est la transposition adulte du carnet de santé : on n'y lit pas une promesse, on y lit la fiche elle-même, datée et suivie dans le temps.

Le système est plat, imprimé, sobre. La profondeur vient de l'emboîtement des matières (fond vert profond, couverture céladon, pages claires), pas des ombres. La densité est celle d'un document de travail lisible : corps de texte à 18-22 px, filets encre de 2 px pour ouvrir chaque registre, rangées séparées par des tirets. Les couleurs vives sont rares et chacune a un seul emploi : l'ocre signale l'onglet et le point actif, la brique signale la vigilance et rien d'autre.

Périmètre actuel : tout le produit. Les pages publiques (accueil, démo, bannière cookies), le questionnaire client et les pages de compte utilisent directement les jetons `carnet-*`. Le tableau de bord conseiller passe par une autre voie : dans `tailwind.config.js`, les palettes Tailwind par défaut (`gray`, `slate`, `emerald`, `teal`, `red`, `amber`…) sont redéfinies sur les teintes du carnet, `font-sans` est Alegreya Sans, les ombres de carte sont remplacées par un filet et les dégradés sont retirés. Pour un nouvel écran, utiliser les jetons `carnet-*` ; les classes Tailwind par défaut ne servent qu'à garder l'existant cohérent.

**Key Characteristics:**
- Trois matières emboîtées : fond vert profond, couverture céladon arrondie, pages claires presque carrées.
- Encre marine unique pour le texte, les filets, les boutons pleins et la courbe.
- Registres : filet encre de 2 px en tête, rangées séparées par des tirets.
- Une seule famille, Alegreya Sans, Black pour les titres.
- Brique réservée à la vigilance ; ocre réservé à l'onglet, au point actif et à l'appel sur fond profond.
- Un seul mouvement : la page de droite se pose à l'ouverture.

## Colors

Une palette de papeterie froide : verts céladon et sapin, encre marine, deux accents rares (ocre, brique).

### Primary
- **Encre marine** (ink) : tout le texte, les titres, les filets de tête de registre, la courbe et ses points, les boutons pleins et les segments sélectionnés. Survol des boutons pleins en **Encre nuit** (ink-deep).
- **Encre adoucie** (ink-soft) : texte secondaire (ledes, libellés de définition, légendes, chiffres d'axe).

### Secondary
- **Ocre d'intercalaire** (tab) : l'onglet « Fiche exemple » sur la tranche, l'anneau du point actif de la courbe, le bouton d'appel sur fond vert profond, la sélection de texte, le survol des onglets de porte. Survol en **Ocre foncé** (tab-deep). **Ocre pâle** (tab-soft) pour la pastille « Client fictif ».
- **Vert feuille** (leaf) : numéros de priorité, pointillés des seuils 50 et 75 de la courbe, barre de progression du questionnaire, soulignement au survol des liens texte.

### Tertiary
- **Brique de tampon** (stamp) : le tampon VIGILANCE et la cellule « 1/5 » d'une réponse au plus bas. Rien d'autre.

### Neutral
- **Vert couverture profond** (cover-deep) : fond de page autour du carnet, quatrième de couverture (pied de page), fond `html` des pages publiques. Texte posé dessus en page ; texte secondaire en **Céladon clair** (on-deep-soft), filet en **Sapin moyen** (on-deep-rule).
- **Céladon couverture** (cover) : la couverture qui encadre les pages ; aussi le survol des boutons contour et la réponse sélectionnée du questionnaire.
- **Filet de couverture** (cover-line) : pli central entre les deux pages, bordure du graphique, onglets de porte inactifs.
- **Page** (page) : fond des pages intérieures. Blanc cassé froid, jamais crème. Le blanc pur n'apparaît que pour un encart posé sur la page (lien envoyé, écran du téléphone, case de consentement).
- **Bande** (band) et **Bande pâle** (band-soft) : zones « Excellent niveau » (≥ 75) et « Bon potentiel » (≥ 50) de la courbe ; la zone « Priorité d'accompagnement » reste couleur page.
- **Filet pointillé** (rule) : tirets des rangées de registre, bordures fines, contours des segments inactifs. **Quadrillage** (grid) : contours des réponses non sélectionnées.

### Named Rules
**La règle du tampon.** La brique (#b8461f) ne sert qu'à la vigilance : le tampon et la cellule d'une réponse notée 1/5. Jamais pour un bouton, un lien, une erreur de formulaire ni une décoration.

**La règle de l'intercalaire.** L'ocre marque ce qui est actif ou à saisir : l'onglet, le point du rendez-vous affiché, l'appel sur fond profond. Un seul élément ocre par zone.

## Typography

**Display Font:** Alegreya Sans Black 900 (repli ui-sans-serif, system-ui, sans-serif)
**Body Font:** Alegreya Sans 400 / 500 / 700

Auto-hébergée (`/fonts/alegreya-sans-{400,500,700,900}-{latin,latin-ext}.woff2`, `font-display: swap`). Seules ces quatre graisses existent.

**Character:** Une humaniste aux formes calligraphiques, chaleureuse sans être enfantine ; en Black, serrée, elle donne aux titres le poids d'une couverture imprimée.

### Hierarchy
- **Display** (900, 44 → 58 → 66 px, interligne 1.02, -0.02em) : le seul H1 de l'accueil, limité à ~13ch. La démo utilise 38 → 52 px.
- **Headline** (900, 36 → 46 px, interligne 1.05, -0.015em) : titres de section et de quatrième de couverture (jusqu'à 50 px sur fond profond).
- **Figure** (900, 64 px, interligne 1, chiffres tabulaires) : le score de la fiche, suivi de « /100 » en 28 px 700 encre adoucie. Prix en 34 px 900.
- **Title** (900, 24 px ; 20 px en 700/900 dans les fiches) : intitulés de registre (Avant / Pendant / Après), noms d'offre, sous-titres de fiche.
- **Lede** (400, 20-22 px, interligne 1.625, encre adoucie) : chapeaux, ≤ 34-46rem.
- **Body** (400, 18 px) : rangées de registre, tableaux, définitions.
- **Label** (500, 16 px) : pastilles, légende du graphique, compteur du questionnaire. Dans le SVG, axes en 14 px, dates en 15 px, scores en 16 px 700.
- **Stamp** (900, 13 px, capitales, 0.06em) : uniquement dans le tampon.

### Named Rules
**La règle de la famille unique.** Alegreya Sans partout sur les pages carnet, y compris dans le SVG de la courbe. Pas de seconde famille, pas de police système en titre.

**La règle des graisses chargées.** N'utiliser que 400, 500, 700 et 900. Une autre graisse (600 notamment) est synthétisée par le navigateur.

## Layout

Le carnet est une enveloppe : fond vert profond avec 8 px (mobile) puis 20 px de marge, couverture céladon arrondie de 1400 px de large maximum, en-tête posé sur la couverture, puis des pages claires empilées avec 12 / 24 / 40 px de gouttière latérale et 12 / 24 px entre elles. Le pied de page sort du carnet, sur le fond profond, comme une quatrième de couverture.

La première section est une double page : deux colonnes égales à partir de 1024 px, séparées par un pli de 2 px (filet de couverture) ; sous ce seuil, le pli devient horizontal. Les pages ont un padding horizontal de 24 → 40 → 56 px et vertical de 56 → 80 px.

Les contenus se rangent en registres : un filet encre de 2 px ouvre la liste, chaque rangée se ferme par un tiret, 12 à 32 px de padding vertical selon la densité. Les registres en trois temps utilisent une grille `12rem / 1fr / 1fr` sur grand écran ; les offres passent de 1 à 2 puis 4 colonnes séparées par des tirets verticaux.

Cible tactile minimale : 44 px pour tout lien ou bouton, 48-56 px pour les boutons principaux. La navigation passe en menu repliable sous 1024 px. La courbe se dessine à la largeur réelle de son conteneur (ResizeObserver) ; sous 520 px les libellés de zones quittent la marge droite pour une légende sous le graphique.

## Elevation & Depth

Le système est plat. La profondeur vient des matières emboîtées (fond profond → couverture → page) et des filets, pas des ombres. Les pages ne portent qu'un filet bas de 1 px (#9dbcae) comme tranche.

Les ombres, douces et teintées d'encre, sont réservées à ce qui flotte au-dessus du carnet ou en sort physiquement.

### Shadow Vocabulary
- **Tranche de page** (`box-shadow: 0 1px 0 #9dbcae`) : sous la double page d'ouverture.
- **Onglet sur la tranche** (`box-shadow: 2px 2px 6px -3px rgba(22,50,79,0.4)`) : onglet ocre en position verticale, grand écran.
- **Flottant** (`box-shadow: 0 12px 30px -18px rgba(22,50,79,0.45)` ; bannière `0 18px 40px -20px rgba(22,50,79,0.5)`) : menu mobile déplié, bannière cookies.
- **Objet posé** (`box-shadow: 0 24px 40px -24px rgba(22,50,79,0.6)`) : le cadre téléphone de la démo.
- **Onglet de porte actif** (`box-shadow: inset 0 3px 0 #16324f`) : filet encre en haut de l'onglet sélectionné.

### Named Rules
**La règle du papier posé.** Rien ne flotte dans le carnet. Une ombre n'existe que pour un élément qui le recouvre (menu, bannière) ou qui en dépasse (onglet, téléphone), et elle reste diffuse et teintée d'encre.

## Shapes

Couverture généreusement arrondie (20 px), pages presque à angle droit (6 px) : le carton est doux, la feuille est nette. Boutons à 10 px, segments et onglets à 8 px, réponses du questionnaire à 12 px, pastilles en pilule. Le tampon est un ovale (`border-radius: 50%`, bordure 2.5 px) incliné de -6°. Les onglets n'arrondissent que leur côté libre (haut pour les portes, extérieur pour l'intercalaire vertical).

Bordures : 2 px pour ce qui structure ou s'actionne (filets de tête, pli, boutons contour, segments), 1 px en tirets pour les rangées, 1 px plein pour les encarts posés.

## Components

### Buttons
Pleins, francs, sans relief.
- **Shape:** coins doux (10 px) ; segments et petits boutons d'en-tête à 8 px.
- **Primary:** encre marine, texte page, 21 px 700, hauteur 56 px, padding 0 28 px, flèche à droite quand le bouton mène à la fiche exemple.
- **Hover / Focus:** survol encre nuit ; transition de couleur seule, pas de translation ni d'ombre. Focus clavier : contour encre de 2 px à 3 px de distance (ocre sur fond profond).
- **Sur fond profond:** ocre, texte encre, survol ocre foncé.
- **Contour:** bordure encre 2 px, transparent, survol céladon (offres payantes, bannière cookies).
- **Lien texte:** 20 px 700, soulignement 2 px décalé de 6 px, survol soulignement vert feuille ; c'est la forme de l'action secondaire.

### Segments (sélecteurs de rendez-vous)
- **Style:** bordure 2 px filet pointillé, 18 px 700, 44 px de haut.
- **State:** sélectionné en encre pleine et texte page (`aria-pressed`) ; survol bordure encre. Changer de date redessine le point actif de la courbe et le registre des réponses.

### Chips
- **Pastille « Client fictif »:** ocre pâle, pilule, 16-18 px 500. Toute donnée de démonstration en porte une.

### Cards / Containers
- **Corner Style:** pages à 6 px, encarts à 8 px.
- **Background:** page ; encart posé en blanc avec bordure 1 px filet pointillé.
- **Shadow Strategy:** aucune (voir Elevation & Depth).
- **Border:** pas de cadre autour des pages ; la structure vient des registres.
- **Internal Padding:** 24 → 40 → 56 px horizontal.

### Inputs / Fields
- **Réponses du questionnaire:** boutons pleine largeur, 48 px, bordure 2 px quadrillage, coins 12 px ; survol bordure encre ; sélection en céladon, bordure encre, texte 700.
- **Case de consentement:** encart blanc bordé de filet, `accent-color` encre.

### Navigation
- **En-tête:** posé sur la couverture, logotype « FinMate » en 28 px 900 ; liens 18 px encre, survol soulignement ; sélecteur FR/EN en capitales 700, langue active soulignée 2 px ; « Créer un compte » en bouton plein 8 px.
- **Mobile:** sous 1024 px, bouton menu 44 × 44 px ; le menu s'ouvre en feuille page (coins 12 px, ombre flottante), liens 20 px de 48 px séparés par des tirets.
- **Onglets de porte (démo):** 48 px, coins hauts 8 px ; inactif en filet de couverture et encre adoucie, actif en page avec filet encre en haut ; flèches gauche/droite au clavier.

### Courbe de suivi (signature)
Graphique SVG de 260 px de haut, axe de 20 à 100. Trois zones de qualification du produit : « Excellent niveau » (≥ 75, bande), « Bon potentiel » (≥ 50, bande pâle), « Priorité d'accompagnement » (couleur page), seuils en tirets vert feuille. Une colonne céladon par rendez-vous, polyligne encre de 3 px. Point inactif : disque encre r 6.5 cerné de page ; **point actif : disque encre r 9 cerné d'un anneau ocre de 4 px**, date en gras.

### Registre (ledger)
Liste ou tableau ouvert par un filet encre de 2 px, rangées séparées par des tirets filet pointillé : date en gras, score « 60/100 » en gras, sujets faibles, tampon éventuel aligné à droite. Dans le tableau des réponses, la note « n/5 » est alignée à droite en chiffres tabulaires, en brique quand elle vaut 1.

### Tampon
Ovale bordé brique 2.5 px, texte brique 13 px 900 capitales, incliné de -6°. Un seul libellé : VIGILANCE (EN : WATCH).

### Onglet intercalaire
Onglet ocre « Fiche exemple » sur la tranche droite de la page d'ouverture : vertical (48 × 160 px, texte en `writing-mode: vertical-rl`) sur grand écran, horizontal en haut de la page sur mobile. C'est un lien vers `/demo`.

### Mouvement
Un seul moment : à l'ouverture, la page de droite se pose (`carnet-settle`, rotation Y de -7° à 0°, 900 ms, `cubic-bezier(0.16, 1, 0.3, 1)`, origine au pli). Le contenu est visible dès la première image. Désactivé sous `prefers-reduced-motion`. Ailleurs, seules des transitions de couleur.

## Do's and Don'ts

### Do:
- **Do** poser chaque écran public dans l'enveloppe fond profond → couverture céladon (20 px) → pages (#f4f8f6, 6 px).
- **Do** ouvrir chaque liste par un filet encre de 2 px et séparer les rangées par des tirets #9dbcae.
- **Do** réserver la brique (#b8461f) au tampon VIGILANCE et aux réponses 1/5.
- **Do** marquer le point de rendez-vous actif par un disque encre cerné d'ocre.
- **Do** reprendre exactement les libellés du produit : Excellent niveau (≥ 75), Bon potentiel (≥ 50), Priorité d'accompagnement.
- **Do** garder toutes les cibles tactiles à 44 px minimum.
- **Do** étiqueter « Client fictif » toute donnée de démonstration.
- **Do** utiliser les tokens `carnet-*` plutôt que des hex en dur.

### Don't:
- **Don't** utiliser de dégradés, de verre dépoli (`backdrop-filter`), de blobs ni d'ombres décoratives sur les pages.
- **Don't** utiliser de bordure latérale colorée comme accent de carte ; l'onglet intercalaire ocre est un objet du carnet, pas un liseré.
- **Don't** utiliser d'emoji, d'icônes décoratives ni de surtitres (« kickers ») au-dessus des titres.
- **Don't** passer la page en crème ni ajouter des pastels hors palette.
- **Don't** ajouter un second mouvement d'entrée ; la page qui se pose reste le seul.
- **Don't** réintroduire de dégradé, d'effet de verre ou de couleur hors palette dans le tableau de bord : les palettes Tailwind redéfinies sont la seule source de couleur.
- **Don't** charger ou appeler une graisse d'Alegreya Sans autre que 400, 500, 700, 900.
