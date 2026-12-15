# EPS Fonctionnement — Manuel utilisateur

## Installation (Samsung Galaxy S10+, téléphone, ordinateur)
1. Publier le dossier sur un dépôt GitHub avec GitHub Pages (https est requis pour l'installation et le mode hors ligne).
2. Ouvrir l'adresse de l'application **une première fois en ligne** dans Chrome.
3. Menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »). L'icône s'appelle « EPS Fonctionnement ».
4. Ensuite l'application fonctionne sans connexion.

Pour partager avec des collègues : leur envoyer l'adresse GitHub Pages, ils l'installent de la même façon.

## Réserve matériel
- Un bandeau **RAPPEL** affiche au départ : 13 ballons pour les sports collectifs (Basket, VB, HB), 26 pour le vortex. **✎ Modifier** permet de changer le texte (une information par ligne).
- Choisir le sous-onglet (Athlétisme, Basket, … Volley). Le nombre à côté du nom est le total du matériel.
- **+ Ajouter une ligne** : saisir le matériel (texte) et la quantité (boutons − / + ou saisie directe).
- **×** supprime une ligne. Tout est enregistré automatiquement.

## Emploi du temps
- **Utilisation des installations** : mêmes lignes (créneaux) et colonnes (jours, professeurs, Q1/Q2) que l’emploi du temps. Chaque case indique la classe, l’activité et l’installation (couleur).
- Menus en haut : **Période** (5e, 4e, 3e), **Trimestre** (6e), **Jour** (semaine entière ou un jour). Période et trimestre se placent sur la date du jour.
- Un trait épais sépare les jours.
- Menu **Cycle** (Aucun, Cycle 1 à 3 ; mêmes dates que les trimestres) : les cases de 5e, 4e et 3e listent l’activité de chaque période du cycle (P1, P2…), colorée selon l’installation ; les 6e suivent le cycle. Les menus Période et Trimestre sont alors grisés.
- **Nouvelle année scolaire** : (1) ⚙ Réglages → **Année scolaire** : saisir les dates des périodes et des trimestres ; (2) onglet **Emploi du temps (PDF)** → **Importer un PDF** : l’application lit le PDF et refait le tableau (professeurs, créneaux, classes, activités) après confirmation. Les cases dont la lecture est incertaine sont entourées en rouge pointillé ; appuyer dessus pour les corriger. **Mettre à jour le tableau** relit le PDF déjà importé. Le PDF doit avoir la même mise en page que celui de 2026-2027 (colonnes Q1/Q2, horaires à gauche, 5 activités sous chaque classe de 5e-4e-3e, 3 sous chaque 6e).
- « Salle ? » : danse sans salle précisée ; appuyer sur la case et écrire « Danse gym », « Danse EPS » ou « Danse poly ».
- Appuyer sur une case pour la corriger ; **Valeur d’origine** rétablit l’emploi du temps initial.
- **PDF / Imprimer** : exporte le tableau en pleine page (paysage) via la fenêtre d'impression → « Enregistrer au format PDF ».
- **Emploi du temps (PDF)** : importer le PDF de l'emploi du temps actuel. Il reste sur l'appareil (non synchronisé). Sur Android, utiliser « Ouvrir ».

## Synchronisation entre appareils (facultative)
Le point coloré en haut à droite indique l'état : bleu = synchronisé, orange = hors ligne, rouge = erreur, gris = local seulement.
1. Créer un dépôt GitHub public (celui de l'application).
2. GitHub → Settings → Developer settings → Fine-grained tokens : jeton limité à ce dépôt, permission **Contents : Read and write**.
3. Dans l'application : ⚙ Réglages → renseigner propriétaire, dépôt, branche, fichier (`data/eps-sync.json`) et le jeton → **Enregistrer et synchroniser**.
4. Le jeton reste sur l'appareil, jamais dans le code. À faire sur chaque appareil.

Synchro automatique : au démarrage, au retour en ligne, 3 s après une modification, et via le bouton d'état. Sans jeton, l'appareil ne fait que lire.
Rappel : la lecture du fichier JSON reste publique.

## Sauvegarde
⚙ Réglages → **Exporter JSON** (sauvegarde) / **Importer JSON** (fusionné avec les données actuelles, sans rien écraser de plus récent).
