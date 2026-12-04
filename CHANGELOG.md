# Journal des versions / Changelog

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/). Les versions suivent le [versionnage sémantique](https://semver.org/lang/fr/). Chaque version est décrite en français, puis en anglais.

*Based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), following [semantic versioning](https://semver.org/). Each version is described in French, then in English.*

## [1.10.0] — 2026-12-04

### Ajouté
- **Style segments** (`ring_style: segments`, menu « Couronne ouverte » de l'éditeur) : la couronne ouverte devient des quartiers arrondis séparés par un espace. Chaque quartier garde une bande à son pied (couleur de l'entrée si elle est allumée) qui gonfle jusqu'à remplir le quartier sous la souris ou le doigt, sur un ressort souple ; un appui écrase le quartier, qui rebondit et bouscule ses voisins ; les quartiers sortent du bouton l'un après l'autre à l'ouverture et à l'entrée d'un groupe ; pendant un réglage, le quartier se remplit selon la valeur. Texte en noir ou en blanc selon ce qui est lisible, thèmes clair et sombre, souris, doigt et clavier, « réduire les animations » respecté. Sans réglage, rien ne change.
- Dans l'éditeur, les réglages sans effet avec ce style (animation d'ouverture, forme et fondu de la zone, traits de séparation, lueur) sont grisés, avec une explication.
- Animation du style segments dans le README ; `scripts/demo-gif.js` accepte des options de carte.
- 53 vérifications automatiques de plus (390 au total).

#### English

##### Added
- **Segments style** (`ring_style: segments`, editor's "Open dial" menu): the open dial becomes rounded slices separated by a gap. Each slice keeps a strip at its foot (the entry's color when it is on) that swells until it fills the slice under the mouse or the finger, on a soft spring; a press squashes the slice, which bounces back and nudges its neighbours; the slices pop out of the knob one after another on opening and when entering a group; during a setting, the slice fills up as the value changes. Black or white text, whichever reads best, light and dark themes, mouse, finger and keyboard, "reduce motion" respected. Without the setting, nothing changes.
- In the editor, the settings that have no effect with this style (opening animation, zone shape and fade, separator lines, glow) are greyed out, with an explanation.
- Segments style animation in the README; `scripts/demo-gif.js` accepts card options.
- 53 more automated checks (390 in total).

## [1.9.1] — 2026-11-17

### Corrigé
- **Réglage d'une entrée dans un groupe** : pendant l'appui long sur une entrée d'un groupe (luminosité, volume, consigne…), la valeur affichée au centre du bouton se superposait à l'icône du groupe. L'icône s'efface maintenant le temps du réglage, puis revient.
- 4 vérifications automatiques de plus (337 au total).

### Modifié
- **Animation d'aperçu du README** refaite : une lumière, un thermostat, un volet roulant, un ampli et un ventilateur sur la même couronne, puis un groupe, avec les noms sous les icônes. Le script qui la génère est dans le dépôt (`scripts/demo-gif.js`).

#### English

##### Fixed
- **Setting an entry inside a group**: during a long press on a group's entry (brightness, volume, setpoint…), the value shown at the center of the knob overlapped the group's icon. The icon now fades out while setting, then comes back.
- 4 more automated checks (337 in total).

##### Changed
- **README preview animation** redone: a light, a thermostat, a roller shutter, an amplifier and a fan on the same dial, then a group, with names under the icons. The script that generates it is in the repository (`scripts/demo-gif.js`).

## [1.9.0] — 2026-11-17

### Ajouté
- **Taille de la lueur de l'entrée choisie ou survolée** (`glow_size`, 0 à 200 %, 100 par défaut) : la lueur colorée qui apparaît entre l'icône de l'entrée et le bouton central peut être réduite, agrandie ou supprimée (`0`). Elle grandit et rétrécit depuis le bord du bouton, donc elle reste visible même petite, et elle suit le bouton quand il recule à l'ouverture (`knob_shrink`). Le réglage est une barre dans le menu « Couronne ouverte » de l'éditeur, avec aperçu en direct ; sans réglage, rien ne change.
- 10 vérifications automatiques de plus (333 au total).

#### English

##### Added
- **Size of the glow of the selected or hovered entry** (`glow_size`, 0 to 200 %, 100 by default): the colored glow that appears between the entry's icon and the central knob can be made smaller, larger or removed (`0`). It grows and shrinks from the knob's edge, so it stays visible even when small, and it follows the knob when it moves back on opening (`knob_shrink`). The setting is a slider in the editor's "Open dial" menu, with live preview; without it, nothing changes.
- 10 more automated checks (333 in total).

## [1.8.2] — 2026-11-16

### Corrigé
- **Ombre du thème sur les boutons de coin et la ligne de boutons** : ces boutons avaient une ombre fixe et ignoraient l'ombre portée que le thème donne aux cartes (`ha-card-box-shadow`). Ils la reprennent maintenant : les boutons ronds avec le thème de bouton « Thème Home Assistant », et les tuiles avec tous les thèmes de bouton. L'ombre suit un changement de thème sans recharger, y compris quand la carte elle-même est transparente ou sans fond. Un thème sans ombre définie ne change rien ; un thème qui la met à « none » retire l'ombre des boutons.
- 10 vérifications automatiques de plus (323 au total).

#### English

##### Fixed
- **Theme shadow on the corner buttons and the row of buttons**: these buttons had a fixed shadow and ignored the drop shadow the theme gives to cards (`ha-card-box-shadow`). They now use it: round buttons with the "Home Assistant theme" knob, and tile buttons with every knob theme. The shadow follows a theme change without reloading, even when the card itself is transparent or has no background. A theme that defines no shadow changes nothing; a theme that sets it to "none" removes the buttons' shadow.
- 10 more automated checks (323 in total).

## [1.8.1] — 2026-11-11

### Corrigé
- **Noms sous les icônes** (`show_names`) : les **trois points** qui signalent un groupe se superposaient au nom du groupe ; ils sont maintenant sous le nom, à la place de la valeur.
- **Valeur de l'entrée du haut** : elle pouvait passer sous l'anneau sombre qui entoure le bouton, surtout avec les noms affichés. Le garde-fou tient désormais compte de cet anneau et de la taille réelle de la carte : les icônes ne reculent que du nécessaire (rien ne bouge sans noms sur une carte de taille courante), le halo les suit, et l'ensemble icône + nom + valeur est un peu plus compact.
- 2 vérifications automatiques de plus (313 au total).

#### English

##### Fixed
- **Names under the icons** (`show_names`): the **three dots** that mark a group overlapped the group's name; they now sit below the name, in the value's place.
- **Value of the top entry**: it could slip under the dark ring around the knob, mostly with names shown. The guard now accounts for that ring and for the card's real size: icons move back only as much as needed (nothing moves without names on a usual-size card), the halo follows them, and the icon + name + value stack is slightly more compact.
- 2 more automated checks (313 in total).

## [1.8.0] — 2026-11-10

### Ajouté
- **Couronne ouverte réglable**, pour agrandir les zones tactiles : dix options facultatives, regroupées dans une section dépliante de l'éditeur (« Couronne ouverte : zones et icônes », fermée par défaut, avec un bouton « Revenir à la forme d'origine »). Sans option, la carte garde exactement sa forme actuelle.
  - `open_size` (diamètre du disque ouvert), `knob_shrink` (le bouton recule à l'ouverture ; le liseré, l'arc du variateur et les zones réactives le suivent), `icon_radius` (distance des icônes au centre ; les icônes ne descendent jamais plus bas que ce qui laisse leur nom et leur valeur hors du bouton), `zone_gap` (creux entre le liseré et les zones, 12 = comme aujourd'hui), `zone_edge` (marge au bord du disque).
  - `zone_style` : forme de la zone survolée : `fill` (pleine), `halo` (un disque de lumière centré sur l'icône de la zone, qui suit les icônes), `band` (bandeau au bord). `zone_fade` : fondu de la zone vers le bord du disque (`edge`, actuel), zone jusqu'au bord du disque, ombrée depuis ce bord (sur `zone_edge` px) et au pied du bouton (`knob`, effet de profondeur, comme au fond d'une cuvette), ou aucun (`none`). `separators` : traits `normal`, `soft` ou `none`.
  - Deux effets d'ouverture : `knob_press` (le bouton s'enfonce puis se cale) et `open_wave` (une onde de la couleur de l'entrée parcourt la couronne). Désactivés si « réduire les animations » est actif.
- **Éditeur en menus dépliants** : toutes les sections se replient, et sont repliées à chaque ouverture de l'éditeur, pour garder l'aperçu de la carte sous les yeux ; l'état de chaque section est ensuite conservé pendant l'édition. Les boutons « + Ajouter » passent sous l'en-tête des sections, pour ne pas les cliquer par mégarde en dépliant.
- **README** : chaque langue dans un menu dépliant, l'aperçu de la carte en premier.
- 48 vérifications automatiques de plus (311 au total), dont la forme d'origine au pixel près sans option.

#### English

##### Added
- **Adjustable open dial**, to enlarge the touch zones: ten optional settings, grouped in a collapsible editor section ("Open dial: zones and icons", closed by default, with a "Back to the original shape" button). Without them, the card keeps exactly its current shape.
  - `open_size` (open disc diameter), `knob_shrink` (the knob shrinks when opening; the rim, the dimmer arc and the reactive zones follow), `icon_radius` (icons' distance from the center; the icons never go closer than what keeps their name and value clear of the knob), `zone_gap` (gap between the rim and the zones, 12 = as today), `zone_edge` (margin at the disc edge).
  - `zone_style`: shape of the hovered zone: `fill`, `halo` (a disc of light centered on the zone's icon, following the icons), `band` (at the edge). `zone_fade`: zone fade toward the disc edge (`edge`, current), a zone reaching the disc edge, shaded from that edge (over `zone_edge` px) and at the foot of the knob (`knob`, a depth effect, like the bottom of a bowl), or none. `separators`: `normal`, `soft` or `none` lines.
  - Two opening effects: `knob_press` (the knob sinks then settles) and `open_wave` (a ring in the entry's color sweeps the dial). Off when "reduce motion" is enabled.
- **Collapsible editor**: every section folds, and all are folded each time the editor opens, to keep the card preview in sight; each section's state is then kept while editing. The "+ Add" buttons move below the section headers, so they are not clicked by mistake when unfolding.
- **README**: each language in a collapsible section, the card preview first.
- 48 more automated checks (311 in total), including the pixel-exact original shape without options.

## [1.7.2] — 2026-11-09

### Corrigé
- **Voyant du bouton fermé sur téléphone et tablette** : après un appui sur le bouton central, le voyant restait à la couleur de l'entrée choisie (violet vif par exemple), puis reprenait sa couleur de repos dès qu'on touchait ailleurs ou changeait d'onglet. C'était le « survol » que les navigateurs mobiles gardent sur le dernier élément touché. La couleur au survol est désormais réservée à la souris et au pavé tactile : sur écran tactile, le voyant garde toujours la même couleur au repos, et prend la couleur de l'entrée quand le cercle est ouvert.
- 8 vérifications automatiques de plus (263 au total).

#### English

##### Fixed
- **Closed knob indicator on phones and tablets**: after tapping the center knob, the indicator stayed in the selected entry's color (bright purple for example), then went back to its resting color as soon as you touched elsewhere or switched tabs. It was the "hover" state mobile browsers keep on the last touched element. The hover color is now limited to mice and touchpads: on touch screens the indicator always keeps the same resting color, and takes the entry's color while the dial is open.
- 8 more automated checks (263 in total).

## [1.7.1] — 2026-11-09

### Corrigé
- **Pop-up (Bubble Card…)** : quand une pop-up s'ouvre par-dessus le tableau de bord, les **boutons de coin** de la carte restaient nets, au-dessus de son fond flou (et pouvaient dépasser sur la pop-up). Leur ordre d'affichage s'échappait de la carte ; il y reste désormais (`isolation`), et toute la carte passe sous le fond flou comme les autres cartes. Sans pop-up, rien ne change : les boutons de coin restent au-dessus du cercle.
- 5 vérifications automatiques de plus (255 au total).

#### English

##### Fixed
- **Pop-ups (Bubble Card…)**: when a pop-up opened over the dashboard, the card's **corner buttons** stayed sharp, above its blurred backdrop (and could overlap the pop-up). Their stacking order escaped the card; it now stays inside (`isolation`), and the whole card goes under the blurred backdrop like the other cards. Without a pop-up nothing changes: corner buttons stay above the dial.
- 5 more automated checks (255 in total).

## [1.7.0] — 2026-11-07

### Ajouté
- **Noms sous les icônes** : nouvelle option **`show_names`** (« Afficher le nom en petit sous l'icône » dans l'éditeur). Le nom de chaque entrée et de chaque groupe s'affiche en petit sous son icône, dans le cercle comme dans les sous-cercles : le nom choisi (`name`), sinon celui de Home Assistant. La valeur (50 %, 20,5°…) passe sous le nom, et l'ensemble reste centré sur la place de l'entrée. Un nom trop long est raccourci avec « … », selon la place laissée par les entrées voisines. Désactivée par défaut : les cartes existantes ne changent pas.
- 13 vérifications automatiques de plus (250 au total).

### Modifié
- **README** réorganisé : l'anglais d'abord, puis le français, chaque partie complète ; nouvelles sections « Apparence de la carte » et images des zones tactiles et des fonds de carte.

#### English

##### Added
- **Names under the icons**: new **`show_names`** option ("Show the name in small under the icon" in the editor). Each entry's and group's name shows in small under its icon, in the dial and in sub-dials: the chosen name (`name`), otherwise Home Assistant's. The value (50 %, 20.5°…) moves below the name, and the whole stays centered on the entry's spot. A name that is too long is shortened with "…", depending on the room left by the neighbouring entries. Off by default: existing cards don't change.
- 13 more automated checks (250 in total).

##### Changed
- **README** reorganized: English first, then French, each part complete; new "Card appearance" sections and pictures of the touch zones and card backgrounds.

## [1.6.1] — 2026-11-05

### Modifié
- **Titre de la carte** : le nom affiché avec « Afficher le nom en titre en haut de la carte » (`show_title`) utilise maintenant le **titre standard des cartes Home Assistant** (l'en-tête de la carte), au lieu d'un titre propre à la carte. Il a la même taille, les mêmes marges et la même police que les autres cartes du tableau de bord, et suit les variables du thème (`--ha-card-header-font-size`, `--ha-card-header-color`, `--ha-card-header-font-family`). Le titre est plus grand qu'avant : la carte demande une ligne de plus dans la grille.
- 2 vérifications automatiques de plus (237 au total).

#### English

##### Changed
- **Card title**: the name shown with "Show the name as a title at the top of the card" (`show_title`) now uses **Home Assistant's standard card title** (the card header) instead of a title of its own. It has the same size, spacing and font as the other cards on the dashboard, and follows the theme variables (`--ha-card-header-font-size`, `--ha-card-header-color`, `--ha-card-header-font-family`). The title is larger than before: the card asks for one more row in the grid.
- 2 more automated checks (237 in total).

## [1.6.0] — 2026-11-05

### Ajouté
- **Nom de la carte en titre** : nouvelle option **`show_title`** (« Afficher le nom en titre en haut de la carte » dans l'éditeur). Le nom s'affiche en haut de la carte, toujours visible, comme dans Day Wheel Card. Désactivée par défaut : les cartes existantes ne changent pas.
- Avec le titre affiché, le libellé sous le cercle ne répète pas le nom quand le cercle est fermé ; il affiche toujours l'entrée survolée ou choisie quand il est ouvert. La carte prend une ligne de plus dans la grille.
- Éditeur : une indication explique où s'affiche le nom de la carte.
- 13 vérifications automatiques de plus (235 au total).

#### English

##### Added
- **Card name as a title**: new **`show_title`** option ("Show the name as a title at the top of the card" in the editor). The name is shown at the top of the card, always visible, as in Day Wheel Card. Off by default: existing cards don't change.
- With the title shown, the label under the dial doesn't repeat the name while the dial is closed; it still shows the hovered or selected entry when open. The card takes one more row in the grid.
- Editor: a hint explains where the card name is shown.
- 13 more automated checks (235 in total).

## [1.5.0] — 2026-11-05

### Modifié
- **Noms des entités comme dans Home Assistant** : sans `name` choisi, une entrée prend le nom que Home Assistant affiche lui-même (`hass.formatEntityName`, fourni par les versions récentes de Home Assistant), au lieu de l'attribut `friendly_name`, dont la suppression est annoncée. Depuis 2026.11, ce nom est souvent celui de l'appareil suivi de celui de l'entité (ex. « Séjour Plafonnier »), comme dans les cartes de Home Assistant. Pour garder un nom court, choisissez-le dans l'éditeur (champ « Nom ») ou avec `name`. Sur les versions qui ne le fournissent pas, rien ne change (`friendly_name`).

### Corrigé
- **Lecteurs d'écran** : les noms des entrées, des boutons de coin et de la ligne de boutons sont mis à jour avec les états de Home Assistant ; avant, ils pouvaient rester sur l'entity_id.
- 7 vérifications automatiques de plus (222 au total).

#### English

##### Changed
- **Entity names like Home Assistant's**: without a chosen `name`, an entry uses the name Home Assistant itself displays (`hass.formatEntityName`, provided by recent Home Assistant versions), instead of the `friendly_name` attribute, whose removal has been announced. Since 2026.11, this name is often the device name followed by the entity name (e.g. "Living room Ceiling"), as in Home Assistant's cards. To keep a short name, set it in the editor ("Name" field) or with `name`. On versions that don't provide it, nothing changes (`friendly_name`).

##### Fixed
- **Screen readers**: the names of the entries, corner buttons and button row are updated with Home Assistant's states; they could previously stay on the entity_id.
- 7 more automated checks (222 in total).

## [1.4.1] — 2026-11-05

### Corrigé
- **Éditeur : fond des champs et des listes** : ils reprenaient l'image de fond du tableau de bord (`--lovelace-background`). Avec un thème au fond en dégradé ou en image (par exemple une aurore boréale), chaque champ en affichait une version réduite et floue. Ils prennent maintenant la couleur de champ du thème (`--input-fill-color`, à défaut la couleur secondaire), comme les champs de Home Assistant.

#### English

##### Fixed
- **Editor: field and dropdown background**: they used the dashboard's background image (`--lovelace-background`). With a theme whose background is a gradient or an image (an aurora, for example), every field showed a small, blurry copy of it. They now use the theme's field color (`--input-fill-color`, or the secondary background color), like Home Assistant's own fields.

## [1.4.0] — 2026-11-04

### Ajouté
- **Couleurs du nombre d'entités allumées** : nouvelles options **`count_background`** (fond) et **`count_color`** (chiffre), réglables dans l'éditeur, section « Bouton central », pour le voyant comme pour la pastille. L'option `count_position` ne change pas.

### Modifié
- **Le thème Home Assistant devient le défaut** : sans réglage, le fond prend la couleur principale du thème actif (`--primary-color`) et le chiffre sa couleur de texte (`--text-primary-color`), quel que soit le thème du bouton, et suivent le thème quand il change. Chaque thème du bouton garde son relief. Les couleurs propres aux thèmes laiton, carbone, néon, etc. ne sont donc plus appliquées d'office : elles se retrouvent en les choisissant dans les options.
- **Chiffre toujours lisible** : sans couleur de chiffre choisie, celui-ci passe en noir ou en blanc si le texte du thème est peu lisible sur sa couleur principale (contraste inférieur à 2,5), ou si seul le fond est choisi.

#### English

##### Added
- **Colors of the number of entities on**: new **`count_background`** (background) and **`count_color`** (digit) options, available in the editor, "Center knob" section, for both the indicator and the badge. The `count_position` option is unchanged.

##### Changed
- **The Home Assistant theme is now the default**: with nothing set, the background uses the active theme's primary color (`--primary-color`) and the digit its text color (`--text-primary-color`), whatever the knob theme, and they follow the theme when it changes. Each knob theme keeps its own relief. The colors specific to the brass, carbon, neon… themes are therefore no longer applied automatically: pick them in the options to get them back.
- **Always readable digit**: without a chosen digit color, the digit turns black or white if the theme's text is hard to read on its primary color (contrast below 2.5), or if only the background is set.

## [1.3.1] — 2026-11-04

### Corrigé
- **Réduction automatique** : un geste (touche, souris, doigt) arrivé moins de 250 ms après le précédent ne repoussait pas la fermeture, si bien que le cercle pouvait se refermer jusqu'à 250 ms trop tôt. Le délai repart maintenant toujours du dernier geste. Le test de navigation au clavier, qui échouait parfois pour cette raison, est désormais stable.

#### English

##### Fixed
- **Auto-collapse**: a gesture (key, mouse, touch) arriving less than 250 ms after the previous one did not push back the closing, so the dial could close up to 250 ms too early. The delay now always restarts from the latest gesture. The keyboard navigation test, which sometimes failed for this reason, is now stable.

## [1.3.0] — 2026-11-04

### Amélioré
- **Nombre d'entités allumées dans le voyant** : sur le bouton fermé, le voyant s'élargit en un petit bouton légèrement enfoncé, où le nombre est incrusté (au repos, il garde sa forme habituelle). Les chiffres restent droits quelle que soit l'orientation du bouton. Creux, biseau et chiffres sont adaptés à chaque thème (métal, Home Assistant, verre, doux, laiton, carbone, néon).
- Nouvelle option **`count_position`** : `knob` (défaut, dans le voyant) ou `badge` (pastille dans le coin, qui masque le nombre du voyant). La pastille prend désormais les couleurs du thème au lieu du bleu fixe. Réglable dans l'éditeur, section « Bouton central ».

#### English

##### Improved
- **Number of entities on, inside the indicator**: on the closed knob, the indicator widens into a small, slightly recessed button with the number inlaid in it (at rest, it keeps its usual shape). The digits stay upright whatever the knob's orientation. The recess, bevel and digits match each knob theme (metal, Home Assistant, glass, soft, brass, carbon, neon).
- New **`count_position`** option: `knob` (default, inside the indicator) or `badge` (corner badge, which hides the number in the indicator). The badge now uses the theme's colors instead of a fixed blue. Available in the editor, "Center knob" section.

## [1.2.1] — 2026-11-04

### Corrigé
- **Clavier et réduction automatique** : les touches (flèches, Tab, Entrée, Espace) relancent maintenant le délai `auto_close`, comme un geste à la souris ou au doigt. Avant, le cercle pouvait se refermer pendant qu'on le parcourait au clavier.

### Maintenance
- Workflow « Tests » : `actions/setup-node` passe à la version 7 (la version 4 utilisait Node.js 20, abandonné par GitHub).

#### English

##### Fixed
- **Keyboard and auto-collapse**: keys (arrows, Tab, Enter, Space) now restart the `auto_close` timer, like a mouse or touch gesture. Before, the dial could close while you were navigating it with the keyboard.

##### Maintenance
- "Tests" workflow: `actions/setup-node` moves to version 7 (version 4 used Node.js 20, retired by GitHub).

## [1.2.0] — 2026-11-04

### Ajouté
- **Bouton rotatif physique (jumeau)** : blueprint `blueprints/radial_knob_twin.yaml`. Tourner = entrée suivante / précédente, appuyer = allumer / éteindre, appuyer en tournant (ou double / triple appui) = luminosité, volume, position, consigne, vitesse ou valeur. Mode réglage optionnel (minuteur ou interrupteur) pour les boutons qui ne savent que tourner, geste « tout éteindre ». Modèles Tuya / Moes, IKEA Symfonisk, Philips Hue Tap Dial ; sources Zigbee2MQTT (MQTT), ZHA, entité événement ou capteur d'action, et événement `radial_selector_knob`.
- **`sync_entity`** (aide `input_text` / `input_select`) : la carte s'ouvre et pointe l'entrée choisie au bouton, y compris dans un groupe ; le bouton fermé la pointe aussi. `sync_open: false` : la carte reste fermée. Un appui sur une entrée de la carte la fait piloter par le bouton (`sync_from_card: false` pour désactiver). Section « Bouton rotatif physique » dans l'éditeur.
- 19 vérifications automatiques de plus (189 au total).

#### English

##### Added
- **Physical rotary knob (twin)**: blueprint `blueprints/radial_knob_twin.yaml`. Turn = next / previous entry, press = toggle, press and turn (or double / triple press) = brightness, volume, position, setpoint, speed or value. Optional adjust mode (timer or switch) for knobs that can only turn, "all off" gesture. Tuya / Moes, IKEA Symfonisk and Philips Hue Tap Dial presets; sources: Zigbee2MQTT (MQTT), ZHA, event entity or action sensor, and the `radial_selector_knob` event.
- **`sync_entity`** (`input_text` / `input_select` helper): the card opens and points at the entry chosen with the knob, including inside a group; the closed knob points at it too. `sync_open: false`: the card stays closed. Tapping an entry in the card makes the knob control it (`sync_from_card: false` to disable). "Physical rotary knob" section in the editor.
- 19 more automated checks (189 in total).

## [1.1.0] — 2026-11-03

### Ajouté
- **Molette pour d'autres appareils** : l'appui long règle le volume d'un `media_player`, la position d'un volet (`cover`), la consigne d'un thermostat (`climate`, au pas de l'appareil), la vitesse d'un ventilateur (`fan`) et la valeur d'un `input_number` / `number`. La valeur s'affiche sous l'icône (35 %, 20,5°, 12 dB…).
- **Lumières couleur** : appuis longs successifs (moins de 3 s d'écart) = luminosité → blanc (température en kelvins) → couleur (teinte). Arc dégradé, valeur et nom du mode au centre.
- **Groupes** : une entrée avec ses propres `items` ouvre un sous-cercle ; appui sur le bouton central (ou Échap) = retour. Sans entité, l'appui long sur le groupe allume ou éteint tout le groupe ; « 2/3 » sous l'icône.
- **Appui long sur le bouton central** (`center_hold_action`) : tout éteindre (`all_off`), pop-up, vue, scène ou action YAML, avec une onde de confirmation.
- **Bouton fermé** : nombre d'entités allumées (`show_count`) et halo coloré à la place de chaque entrée allumée (`show_halo`).
- **Retour haptique** au doigt (`haptics`) : application Home Assistant (respecte le réglage « Vibration » du profil) ou vibreur du navigateur.
- **Mode nuit** (`night_mode`: `sun`, `entity`, `always`, avec `night_entity` et `night_level`) : carte atténuée la nuit.
- Action **`all_off`** disponible aussi pour les boutons de coin et la ligne de boutons.
- **Anglais** : carte et éditeur suivent la langue de Home Assistant (français ou anglais).
- **Tests automatiques** (170 vérifications dans Chrome) lancés par GitHub Actions à chaque modification.

### Amélioré
- **Éditeur plus rapide** : les champs texte sont enregistrés 250 ms après la dernière frappe (ou en quittant le champ) ; la carte ne se reconstruit plus si la configuration n'a pas changé.
- Éditeur : sections « Bouton central » et « Mode nuit », réglage de l'appui long par entrée, édition des groupes.
- Clavier : les flèches parcourent les entrées sans rien activer, Entrée / Espace activent.

### Corrigé
- Clavier : Espace sur l'entrée déjà sélectionnée ne faisait rien, et les flèches activaient chaque entrée au passage.

#### English

##### Added
- **Rotary control for more devices**: a long press adjusts a `media_player`'s volume, a `cover`'s position, a `climate` setpoint (at the device's step), a `fan`'s speed and an `input_number` / `number` value. The value is shown under the icon (35 %, 20.5°, 12 dB…).
- **Color lights**: successive long presses (less than 3 s apart) = brightness → white (color temperature in kelvins) → color (hue). Gradient arc, value and mode name in the center.
- **Groups**: an entry with its own `items` opens a sub-dial; press the center knob (or Esc) to go back. Without an entity, a long press on the group turns the whole group on or off; "2/3" under the icon.
- **Long press on the center knob** (`center_hold_action`): turn everything off (`all_off`), pop-up, view, scene or YAML action, with a confirmation ripple.
- **Closed knob**: number of entities on (`show_count`) and a colored halo in place of each entry that is on (`show_halo`).
- **Haptic feedback** on touch (`haptics`): Home Assistant app (follows the profile's "Vibrate" setting) or the browser's vibration.
- **Night mode** (`night_mode`: `sun`, `entity`, `always`, with `night_entity` and `night_level`): dimmed card at night.
- **`all_off`** action also available for corner buttons and the button row.
- **English**: the card and its editor follow Home Assistant's language (French or English).
- **Automated tests** (170 checks in Chrome) run by GitHub Actions on every change.

##### Improved
- **Faster editor**: text fields are saved 250 ms after the last keystroke (or when leaving the field); the card is no longer rebuilt when the configuration hasn't changed.
- Editor: "Center knob" and "Night mode" sections, per-entry long press setting, group editing.
- Keyboard: arrows move between entries without activating anything, Enter / Space activate.

##### Fixed
- Keyboard: Space on the already selected entry did nothing, and the arrows activated every entry along the way.

## [1.0.0] — 2026-11-03

Première version publique : cercle de 2 à 10 entrées, zones tactiles, variateur (appui long, molette), pourcentage sous les lumières, boutons de coin, ligne de boutons, 7 thèmes, 7 animations d'ouverture, apparence de la carte, éditeur visuel complet, écran tactile, souris et clavier, réduction automatique.

#### English

First public release: dial of 2 to 10 entries, touch zones, dimmer (long press, mouse wheel), percentage under lights, corner buttons, button row, 7 themes, 7 opening animations, card appearance, full visual editor, touch screen, mouse and keyboard, auto-collapse.

[1.10.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.10.0
[1.9.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.9.1
[1.9.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.9.0
[1.8.2]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.8.2
[1.8.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.8.1
[1.8.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.8.0
[1.7.2]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.7.2
[1.7.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.7.1
[1.7.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.7.0
[1.6.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.6.1
[1.6.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.6.0
[1.5.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.5.0
[1.4.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.4.1
[1.4.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.4.0
[1.3.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.3.1
[1.3.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.3.0
[1.2.1]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.2.1
[1.2.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.2.0
[1.1.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.1.0
[1.0.0]: https://github.com/benshoesweb/radial-selector-card/releases/tag/v1.0.0
