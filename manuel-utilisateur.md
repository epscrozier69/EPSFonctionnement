# EPS Fonctionnement — Manuel utilisateur

## Installation (Samsung Galaxy S10+, téléphone, ordinateur)
1. Publier le dossier sur un dépôt GitHub avec GitHub Pages (https est requis pour l'installation et le mode hors ligne).
2. Ouvrir l'adresse de l'application **une première fois en ligne** dans Chrome.
3. Menu ⋮ → « Installer l'application » (ou « Ajouter à l'écran d'accueil »). L'icône s'appelle « EPS Fonctionnement ».
4. Ensuite l'application fonctionne sans connexion.

Pour partager avec des collègues : leur envoyer l'adresse GitHub Pages, ils l'installent de la même façon.

## Version
Sous le titre, l’application affiche la date de la dernière mise à jour publiée sur GitHub, suivie de son numéro dans la journée (ex. « 17/12/2026-1 », puis « -2 » pour une 2e mise à jour le même jour). Elle permet de vérifier que chaque appareil a bien la dernière version.

## Réserve matériel
- Un bandeau **RAPPEL** affiche au départ : 13 ballons pour les sports collectifs (Basket, VB, HB), 26 pour le vortex. **✎ Modifier** permet de changer le texte (une information par ligne).
- Choisir le sous-onglet (Athlétisme, Basket, … Volley). Le nombre à côté du nom est le total du matériel.
- **+ Ajouter une ligne** : saisir le matériel (texte) et la quantité (boutons − / + ou saisie directe).
- **⠿** (poignée à gauche de chaque ligne) : maintenir et glisser pour réordonner les lignes d'une catégorie ; l'ordre est enregistré et synchronisé. Le matériel est présenté en colonnes : déposer la ligne sur une autre ligne (trait bleu au-dessus ou en dessous) ou n'importe où dans la zone de colonnes, y compris dans le vide sous les lignes (la ligne rejoint la colonne la plus proche, à la hauteur du doigt ; cadre en pointillés si la colonne est vide) pour l'aligner sous une autre, sans que la première ligne soit complète.
- **×** supprime une ligne. Tout est enregistré automatiquement.

## Emploi du temps
- **Utilisation des installations** : mêmes lignes (créneaux) et colonnes (jours, professeurs, Q1/Q2) que l’emploi du temps. Chaque case indique la classe, l’activité et l’installation (couleur).
- Menus en haut : **Période** (5e, 4e, 3e), **Trimestre** (6e), **Jour** (semaine entière ou un jour). Période et trimestre se placent sur la date du jour.
- Un trait épais sépare les jours.
- Menu **Cycle** (Aucun, Cycle 1 à 3 ; mêmes dates que les trimestres) : les cases de 5e, 4e et 3e listent l’activité de chaque période du cycle (P1, P2…), colorée selon l’installation ; les 6e suivent le cycle. Les menus Période et Trimestre sont alors grisés.
- **Nouvelle année scolaire** : (1) ⚙ Réglages → **Année scolaire** : saisir les dates des périodes et des trimestres ; (2) onglet **Emploi du temps (PDF)** → **Importer un PDF** : l’application lit le PDF et refait le tableau (professeurs, créneaux, classes, activités) après confirmation. Les cases dont la lecture est incertaine sont entourées en rouge pointillé ; appuyer dessus pour les corriger. **Mettre à jour le tableau** relit le PDF déjà importé. Le PDF doit avoir la même mise en page que celui de 2026-2027 (colonnes Q1/Q2, horaires à gauche, 5 activités sous chaque classe de 5e-4e-3e, 3 sous chaque 6e).
- Cases sans activité (AS, SS…) : appuyer sur la case et choisir le **Lieu** ; il s’affiche sous le libellé et la case prend sa couleur.
- « Salle ? » : danse sans salle précisée ; appuyer sur la case et choisir le lieu dans la liste à droite de l’activité (Gymnase, Salle EPS, Polyvalente…).
- Dans la fenêtre de modification, chaque activité a un champ texte et une liste **Lieu** : le lieu d’origine est proposé automatiquement et reste modifiable. Il n’est plus nécessaire d’écrire le lieu dans le libellé (il n’apparaît qu’une fois dans la case).
- Appuyer sur une case pour la corriger ; **Valeur d’origine** rétablit l’emploi du temps initial.
- **PDF / Imprimer** : exporte le tableau en pleine page (paysage) via la fenêtre d'impression → « Enregistrer au format PDF ».
- **Synchroniser le PDF** (onglet PDF) : lance la synchro et indique l’état du PDF (envoyé vers le Drive, récupéré, pas encore sur le Drive…).
- **Emploi du temps (PDF)** : importer le PDF de l'emploi du temps actuel. Il est synchronisé avec les autres appareils par le script Google (si la synchro est configurée) : l’importer une seule fois suffit. Le document s’affiche en pleine page ; toucher le document l’agrandit ou le réduit. « Ouvrir » l’ouvre dans le lecteur PDF de l’appareil.

## Synchronisation entre appareils (facultative, via Google Apps Script)
Le point coloré en haut à droite indique l'état : bleu = synchronisé, orange = hors ligne, rouge = erreur, gris = local seulement.

**Mise en place (une fois, avec votre compte Google)**
1. Aller sur https://script.google.com → **Nouveau projet**.
2. Effacer le contenu et coller celui du fichier `synchro-google-apps-script.gs`.
3. Remplacer `CHANGEZ-MOI` par un mot de passe de votre choix (la « clé »), puis enregistrer.
4. **Déployer → Nouveau déploiement → type « Application Web »** ; *Exécuter en tant que* : **Moi** ; *Qui a accès* : **Tout le monde** → Déployer.
5. Autoriser l'accès demandé (Google Drive : le script crée un fichier `eps-fonctionnement-sync.json` dans votre Drive). Si Google affiche « application non validée » : *Paramètres avancés → Accéder au projet*.
6. Copier l'**adresse de l'application Web** (elle se termine par `/exec`).

**Sur chaque appareil (tablette, ordinateur, téléphone)**
⚙ Réglages → coller l'adresse et saisir la clé → **Enregistrer et synchroniser**.

Test : ouvrir `adresse/exec?k=VOTRE_CLE` dans un navigateur : une réponse `{"ok":true,…}` s'affiche.

**Le PDF de l’emploi du temps est aussi synchronisé automatiquement** : importé sur un appareil, il est envoyé une fois puis récupéré par les autres (il est rangé dans le même fichier du Drive, aucune configuration en plus).
Facultatif : recollez le nouveau `synchro-google-apps-script.gs` (puis *Déployer → Gérer les déploiements → Modifier → Nouvelle version*) pour que le script ne renvoie plus le PDF à chaque synchro (réponse beaucoup plus légère). Sans cette mise à jour, tout fonctionne quand même.
La version de l’application s’affiche dans ⚙ Réglages (utile pour vérifier qu’un appareil est à jour).

**Fonctionnement** : au démarrage, au retour en ligne, 3 s après une modification, et via le bouton d'état. Les données sont fusionnées élément par élément (le plus récent gagne), rien n'est écrasé. Sans réseau, l'application continue de fonctionner et se synchronise plus tard.
**Sécurité** : l'adresse et la clé jouent le rôle de mot de passe, ne les communiquez qu'à vos collègues de confiance. Après une modification du script, refaire *Déployer → Gérer les déploiements → Modifier → Nouvelle version*.

## Sauvegarde
⚙ Réglages → **Exporter JSON** (sauvegarde) / **Importer JSON** (fusionné avec les données actuelles, sans rien écraser de plus récent).
