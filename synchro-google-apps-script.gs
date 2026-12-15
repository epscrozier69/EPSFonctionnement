/**
 * EPS Fonctionnement — synchronisation entre appareils (Google Apps Script)
 *
 * Mode d'emploi : voir « Synchronisation » dans manuel-utilisateur.md.
 * 1. Remplacer CLE ci-dessous par un mot de passe de votre choix (à saisir aussi dans l'application).
 * 2. Déployer > Nouveau déploiement > Application Web
 *    Exécuter en tant que : Moi / Qui a accès : Tout le monde.
 * 3. Copier l'adresse se terminant par /exec dans l'application (Réglages).
 *
 * Les données sont stockées dans un fichier de VOTRE Google Drive (NOM_FICHIER).
 * Chaque appareil envoie ses données ; le script les fusionne avec celles du Drive :
 * pour chaque élément, la version la plus récente (champ ts) l'emporte. Rien n'est supprimé
 * ni remplacé par une version vide. La clé est vérifiée à chaque appel.
 * Version « allégée » : la réponse n’inclut pas le PDF de l’emploi du temps si l’appareil l’a déjà.
 */
const CLE = "CHANGEZ-MOI";
const NOM_FICHIER = "eps-fonctionnement-sync.json";

function vide_() { return { v: 1, items: {}, cells: {}, texts: {} }; }

function fichier_() {
  const it = DriveApp.getFilesByName(NOM_FICHIER);
  return it.hasNext() ? it.next() : DriveApp.createFile(NOM_FICHIER, JSON.stringify(vide_()), MimeType.PLAIN_TEXT);
}

function lire_() {
  const txt = fichier_().getBlob().getDataAsString();
  if (!txt.trim()) return vide_();
  const d = JSON.parse(txt); // fichier illisible : erreur, on n'écrase jamais
  d.items = d.items || {}; d.cells = d.cells || {}; d.texts = d.texts || {};
  return d;
}

function fusionMap_(a, b) {
  for (const k in (b || {})) {
    if (!a[k] || ((b[k] && b[k].ts) || 0) > ((a[k] && a[k].ts) || 0)) a[k] = b[k];
  }
}

function reponse_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  const verrou = LockService.getScriptLock();
  verrou.waitLock(25000);
  try {
    const req = JSON.parse(e.postData.contents);
    if (req.k !== CLE) return reponse_({ ok: false, err: "Clé incorrecte" });
    const cur = lire_();
    const d = req.d || {};
    fusionMap_(cur.items, d.items);
    fusionMap_(cur.cells, d.cells);
    fusionMap_(cur.texts, d.texts);
    fichier_().setContent(JSON.stringify(cur));
    // Réponse allégée : si l'appareil possède déjà le PDF (même date), on ne le renvoie pas
    let sortie = cur;
    const m = cur.texts.edtpdf;
    if (req.pdf && m && m.data && (m.ts || 0) <= req.pdf) {
      sortie = { v: cur.v, items: cur.items, cells: cur.cells,
                 texts: Object.assign({}, cur.texts, { edtpdf: { name: m.name, ts: m.ts, has: true } }) };
    }
    return reponse_({ ok: true, d: sortie });
  } catch (err) {
    return reponse_({ ok: false, err: String(err) });
  } finally {
    verrou.releaseLock();
  }
}

// Lecture seule (test dans le navigateur : adresse/exec?k=VOTRE_CLE)
function doGet(e) {
  if (!e.parameter || e.parameter.k !== CLE) return reponse_({ ok: false, err: "Clé incorrecte" });
  try { return reponse_({ ok: true, d: lire_() }); } catch (err) { return reponse_({ ok: false, err: String(err) }); }
}
