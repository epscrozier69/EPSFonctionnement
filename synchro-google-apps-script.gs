/**
 * EPS Fonctionnement — synchronisation entre appareils (Google Apps Script)
 *
 * Mode d'emploi : voir « Synchronisation » dans manuel-utilisateur.md.
 * 1. Remplacer CLE ci-dessous par un mot de passe de votre choix (à saisir aussi dans l'application).
 * 2. Déployer > Nouveau déploiement > Application Web
 *    Exécuter en tant que : Moi / Qui a accès : Tout le monde.
 * 3. Copier l'adresse se terminant par /exec dans l'application (Réglages).
 *
 * Les données sont stockées dans un fichier de VOTRE Google Drive (NOM_FICHIER). Le PDF de l’emploi du temps est stocké dans un second fichier (NOM_PDF).
 * Chaque appareil envoie ses données ; le script les fusionne avec celles du Drive :
 * pour chaque élément, la version la plus récente (champ ts) l'emporte. Rien n'est supprimé
 * ni remplacé par une version vide. La clé est vérifiée à chaque appel.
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
    if (req.op === "getpdf" || req.op === "putpdf") return operationPdf_(req);
    const cur = lire_();
    const d = req.d || {};
    fusionMap_(cur.items, d.items);
    fusionMap_(cur.cells, d.cells);
    fusionMap_(cur.texts, d.texts);
    fichier_().setContent(JSON.stringify(cur));
    return reponse_({ ok: true, d: cur });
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

// ---- Fichier PDF de l'emploi du temps (stocké en base64 dans un second fichier du Drive) ----
const NOM_PDF = "eps-fonctionnement-edt.pdf.b64";

function lirePdf_() {
  const it = DriveApp.getFilesByName(NOM_PDF);
  if (!it.hasNext()) return null;
  const p = PropertiesService.getScriptProperties();
  return { name: p.getProperty("pdfName") || "emploi-du-temps.pdf", ts: Number(p.getProperty("pdfTs")) || 0, data: it.next().getBlob().getDataAsString() };
}

function ecrirePdf_(name, ts, data) {
  const it = DriveApp.getFilesByName(NOM_PDF);
  if (it.hasNext()) it.next().setContent(data); else DriveApp.createFile(NOM_PDF, data, MimeType.PLAIN_TEXT);
  const p = PropertiesService.getScriptProperties();
  p.setProperty("pdfName", String(name || "emploi-du-temps.pdf"));
  p.setProperty("pdfTs", String(ts));
}

function operationPdf_(req) {
  if (req.op === "getpdf") {
    const f = lirePdf_();
    return reponse_(f ? { ok: true, pdf: "ok", name: f.name, ts: f.ts, data: f.data } : { ok: true, pdf: "ok", data: null });
  }
  // putpdf : on n'écrase que par un fichier plus récent et qui ressemble à un PDF (base64 de « %PDF »)
  if (typeof req.data !== "string" || req.data.indexOf("JVBER") !== 0) return reponse_({ ok: false, err: "Fichier PDF invalide" });
  const cur = Number(PropertiesService.getScriptProperties().getProperty("pdfTs")) || 0;
  if ((req.ts || 0) > cur) ecrirePdf_(req.name, req.ts, req.data);
  return reponse_({ ok: true, pdf: "ok" });
}
