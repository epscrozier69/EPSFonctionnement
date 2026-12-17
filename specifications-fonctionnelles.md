# EPS Fonctionnement — Spécifications fonctionnelles

## Périmètre
PWA « EPS - Fonctionnement et matériel » : inventaire du matériel et utilisation des installations sportives. Évolutive.

## Réserve matériel
- Rappel affiché en permanence, modifiable (texte libre multi-lignes), horodaté et synchronisé. Valeur initiale : sports collectifs (Basket, VB, HB) 13 ballons ; vortex 26.
- 14 sous-onglets : Athlétisme, Basket, Badminton, CO, Futsal, Handball, Natation, Accessoires, Multimédia, Ultimate, Sport partagé, Taekwondo, Tennis de table, Volley.
- Une ligne = un libellé texte + une quantité entière ≥ 0. Total de quantité affiché sur chaque sous-onglet.
- Disposition en grille multi-colonnes pour limiter le défilement.
- Affichage en colonnes (nombre selon la largeur, ≈ 330 px par colonne). Chaque ligne mémorise sa colonne (`col`) et son rang (`c`) ; sans colonne enregistrée, remplissage ligne par ligne. Une colonne enregistrée supérieure au nombre de colonnes disponibles est ramenée à la dernière. Une nouvelle ligne va dans la colonne la moins remplie dès que des colonnes ont été personnalisées.
- Ordre des lignes personnalisable par glisser-déposer via la poignée ⠿ (par sous-onglet). L'ordre est stocké dans le champ `c` de chaque ligne (les valeurs existantes sont redistribuées) ; les lignes déplacées reçoivent un nouveau `ts`, donc l'ordre se synchronise comme le reste.

## Emploi du temps
- Modification d'une case : chaque activité (période/trimestre) a un libellé et un lieu (liste déroulante). Le lieu d'origine est déduit du libellé (Danse poly → Polyvalente) puis modifiable ; il est enregistré dans `lieux[]` de la case. Les mots de lieu (gym, poly, EPS, TV, dh) sont retirés du libellé pour que l'installation ne s'affiche qu'une fois (pastille de lieu).
- Case à libellé seul (AS, SS…) : le lieu choisi est affiché sous le libellé, avec sa couleur (lieu de la période sélectionnée, à défaut le premier renseigné). Sans lieu choisi, la case reste blanche.
- Grille identique à l’emploi du temps du 09-09-2026 : 5 créneaux, 5 jours, 4 professeurs, Q1/Q2.
- Périodes (5e-4e-3e) : P1 01/09–16/10, P2 02/11–18/12, P3 04/01–12/02, P4 01/03–09/04, P5 26/04–25/06. Trimestres (6e) : T1 01/09–04/12, T2 07/12–26/03, T3 30/03–02/07.
- Une saisie dans une case est toujours datée après la version qu’elle remplace : elle n’est pas annulée par la synchronisation, même si l’horloge d’un autre appareil avance.
- Créneaux « Nat. … · Rugby 14h-15h » (lundi et vendredi), même si leur libellé a été retouché (niveau de natation, ou « rugby » avec un horaire) : traités comme des cases 6e (« 6è 14h-15h ») suivant le trimestre — natation (Piscine) aux trimestres 1 et 2, rugby (Stade P. Duboeuf) au trimestre 3. L’horaire réel est affiché dans la case. Vaut aussi après import du PDF.
- Une case dont le libellé porte un horaire (« 14h-15h », « 14h 15h », « 14h à 15h ») finissant au moins 30 min avant la fin de la ligne (13h55-15h50) n’occupe que la moitié haute de la ligne ; les autres cases de la ligne gardent toute la hauteur.
- Lieu « Stade P. Duboeuf » : attribué automatiquement au rugby (6e), modifiable dans la liste **Lieu** de la case.
- Cycles 1 à 3 : mêmes dates que les trimestres. Pour les 5e-4e-3e, affichage de toutes les périodes ayant des semaines dans le cycle (C1 : P1, P2 ; C2 : P2, P3, P4 ; C3 : P4, P5).
- Dates des périodes, trimestres et libellé de l’année : réglables (Réglages → Année scolaire), synchronisées.
- Import PDF : lecture locale du texte positionné du PDF (pdf.js intégré, hors connexion) ; colonnes Q1/Q2, créneaux horaires et noms de professeurs reconnus automatiquement ; 1re ligne d’une case = classe, lignes suivantes = activités (période 1 à 5, ou trimestre 1 à 3 pour les 6e) ; autres cases (AS, SS…) conservées comme libellés. Le nouveau tableau remplace l’ancien (les corrections manuelles de l’ancien sont abandonnées) ; cases douteuses signalées.
- L’installation est déduite de l’activité : Bad, VB, Ult, HB → Gymnase ; Acro, TT → Salle EPS ; Lutte → Salle EPS, sauf « Lutte TV » → Salle TV ; Danse → uniquement selon la mention (« gym » → Gymnase, « EPS » → Salle EPS, « poly » → Salle polyvalente), sinon « Salle ? » ; Biathlon, Ep co → Plateau (« gym » → Gymnase) ; Haies, Relais → Couloir ; Nat → Piscine ; Rugby ou « dh » → Extérieur.
- Cases modifiables (classe + activités), synchronisées ; retour possible à la valeur d’origine.
- Export PDF via impression pleine page A4 paysage (hauteur et largeur exploitées).
- Import d’un PDF d’emploi du temps, stocké localement (IndexedDB) et synchronisé automatiquement : métadonnées {nom, ts} dans les données ; contenu (base64, champ data) joint une seule fois à l’envoi et conservé par le script avec le reste (fusion générique, le plus récent gagne, retrait propagé). Le contenu n’est jamais gardé dans les données locales.
- Mises à jour de l’application : le service worker prend la main dès qu’une nouvelle version est installée et la page se recharge automatiquement.

## Charte graphique
- Aucune teinte verte (ni turquoise) : interface et icône en bleu.

## Données et synchronisation
- Local d'abord (localStorage). Chaque élément (ligne de matériel, case, période) porte un horodatage `ts` ; les suppressions sont des marqueurs (`del`).
- Fusion sans perte : par élément, la version la plus récente l'emporte.
- Synchronisation via une application Web Google Apps Script (fichier JSON dans le Drive de l’utilisatrice, `synchro-google-apps-script.gs`). Un seul échange POST : l’appareil envoie ses données, le script les fusionne (par élément, `ts` le plus récent gagne, sous verrou) et renvoie le résultat, fusionné à son tour dans l’appareil. Accès protégé par une clé partagée (enregistrée localement) ; aucune donnée n’est supprimée ni remplacée par une version vide.
- Garde-fou : une réponse vide, illisible ou incomplète alors que l’appareil a des données ne remplace jamais les données locales ; statut « erreur » et nouvelle tentative après 60 s.
- Déclencheurs : démarrage, événement `online`, retour au premier plan, 3 s après modification, bouton manuel. Aucun blocage hors ligne.
- Sauvegarde : export / import JSON (import fusionné).
