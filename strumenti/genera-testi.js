const fs = require("fs");

// carico config.js senza eseguire il sito
const sorgente = fs.readFileSync("js/config.js", "utf8");
const CONFIG = new Function(sorgente + "; return CONFIG;")();

const html = fs.readFileSync("index.html", "utf8");
const app  = fs.readFileSync("js/app.js", "utf8");
const css  = fs.readFileSync("css/style.css", "utf8");

// estraggo un testo dall'HTML in base alla classe
function daHtml(re, etichetta) {
  const m = html.match(re);
  if (!m) throw new Error("non trovato nell'HTML: " + etichetta);
  return m[1].replace(/<br\s*\/?>/g, " / ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();
}
function daFile(testo, re, etichetta) {
  const m = testo.match(re);
  if (!m) throw new Error("non trovato: " + etichetta);
  return m[1];
}

const O = [];
const push = (s) => O.push(s);

push("# Testi del sito — Milena & Sasà");
push("");
push("Questo file contiene **tutte** le parole che compaiono sul sito.");
push("");
push("Modifica quello che vuoi direttamente qui sotto e rimandamelo: li riporto io");
push("nel sito. Non serve rispettare nessuna sintassi, scrivi come ti viene.");
push("");
push("- Per **cancellare** una voce, scrivici accanto `TOGLI`");
push("- Per **aggiungerne** una, copia una riga esistente e riempila");
push("- Le righe che iniziano con `>` sono le frasi che appaiono cliccando");
push("");
push(`Sito: https://cosalacaccarosa.github.io/casa-nuova/`);
push("");
push("---");
push("");

/* ---------- 1. APERTURA ---------- */
push("## 1 · Apertura");
push("");
push("| Cosa | Testo |");
push("|---|---|");
push(`| Occhiello | ${daHtml(/hero__eyebrow">([^<]+)</, "occhiello")} |`);
push(`| Nomi | ${CONFIG.lei} & ${CONFIG.lui} |`);
push(`| Seguito del titolo | ${daHtml(/hero__verbo">([^<]+)</, "verbo")} |`);
push(`| Titolo della scheda del browser | ${daHtml(/<title>([^<]+)<\/title>/, "title")} |`);
push("");
push("**Frase di apertura**");
push("");
push(daHtml(/<p class="hero__lead">([\s\S]*?)<\/p>/, "lead"));
push("");
push("**Sotto il countdown**");
push("");
push(daHtml(/<p class="hero__invite">([\s\S]*?)<\/p>/, "invite"));
push("");
push(`**Freccia in fondo:** ${daHtml(/scroll-hint[^>]*>\s*<span>([^<]+)</, "scroll")}`);
push("");
push("### Countdown");
push("");
push("| Cosa | Testo |");
push("|---|---|");
const mesi = ["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
const d = new Date(CONFIG.dataTrasloco + "T00:00:00");
push(`| Data del trasloco | ${CONFIG.giornoSettimana} ${d.getDate()} ${mesi[d.getMonth()]} ${d.getFullYear()} |`);
push(`| Etichetta prima del trasloco | ${daFile(app, /label\.textContent = "([^"]+)";\s*\n\s*dateP\.textContent = \(CONFIG/, "cd1")} |`);
push(`| Etichetta dopo il trasloco | ${daFile(app, /label\.textContent = "(Conviviamo[^"]+)"/, "cd2")} |`);
push(`| Riga sotto, dopo il trasloco | Dal [data] ${daFile(app, /dataScritta \+ "([^"]+)"/, "cd3")} |`);
push("");

/* ---------- 3. COSA PORTO ---------- */
push("## 2 · Cosa porto?");
push("");
push(`**Titolo:** ${daHtml(/id="cosa-portare">[\s\S]*?<h2 class="h2">([\s\S]*?)<\/h2>/, "t regali")}`);
push(`**Sottotitolo:** ${daHtml(/id="cosa-portare">[\s\S]*?section__intro">([\s\S]*?)<\/p>/, "i regali")}`);
push(`**Scritta sulla card non ancora cliccata:** ${daFile(css, /content: "(Tocca per scoprire[^"]*)"/, "hint card")}`);
push(`**Nota in fondo:** ${daHtml(/cards__hint">([\s\S]*?)<\/p>/, "hint")}`);
push("");
push("Ogni oggetto ha tre frasi: cliccando più volte escono a turno.");
push("");
CONFIG.regali.forEach((r) => {
  push(`### ${r.emoji} ${r.nome}`);
  push("");
  r.frasi.forEach((f) => push(`> ${f}`));
  push("");
});

/* ---------- 4. RUOTA ---------- */
push("## 3 · La ruota della fortuna");
push("");
push(`**Titolo:** ${daHtml(/id="ruota">[\s\S]*?<h2 class="h2">([\s\S]*?)<\/h2>/, "t ruota")}`);
push(`**Sottotitolo:** ${daHtml(/id="ruota">[\s\S]*?section__intro">([\s\S]*?)<\/p>/, "i ruota")}`);
push("");
push("| Cosa | Testo |");
push("|---|---|");
push(`| Bottone | ${daHtml(/id="spin"[^>]*>([^<]+)</, "spin")} |`);
push(`| Mentre gira | ${daFile(app, /bottone\.textContent = "(La ruota[^"]+)"/, "gira")} |`);
push(`| Bottone dopo | ${daFile(app, /bottone\.textContent = "(Gira di nuovo)"/, "gira2")} |`);
push("");
push("_La ruota usa gli stessi oggetti e le stesse frasi della sezione 2._");
push("");

/* ---------- 5. NON PORTARE ---------- */
push("## 4 · Cosa non portare");
push("");
push(`**Titolo:** ${daHtml(/id="non-portare">[\s\S]*?<h2 class="h2">([\s\S]*?)<\/h2>/, "t dont")}`);
push(`**Sottotitolo:** ${daHtml(/id="non-portare">[\s\S]*?section__intro">([\s\S]*?)<\/p>/, "i dont")}`);
push("");
push("| Voce | Spiegazione |");
push("|---|---|");
CONFIG.nonPortare.forEach((v) => push(`| ${v.titolo} | ${v.nota} |`));
push("");

/* ---------- 7. FAQ ---------- */
push("## 5 · Domande frequenti");
push("");
push(`**Titolo:** ${daHtml(/id="faq">[\s\S]*?<h2 class="h2">([\s\S]*?)<\/h2>/, "t faq")}`);
push(`**Sottotitolo:** ${daHtml(/id="faq">[\s\S]*?section__intro">([\s\S]*?)<\/p>/, "i faq")}`);
push("");
CONFIG.faq.forEach((f) => {
  push(`**D. ${f.d}**`);
  push("");
  push(`R. ${f.r}`);
  push("");
});

/* ---------- 8. DOVE ---------- */
push("## 6 · Dove siamo");
push("");
push(`**Titolo:** ${daHtml(/id="dove">[\s\S]*?<h2 class="h2">([\s\S]*?)<\/h2>/, "t dove")}`);
push("");
push("| Cosa | Testo |");
push("|---|---|");
push(`| Indirizzo | ${Buffer.from(CONFIG._indirizzo, "base64").toString("utf8")} |`);
push(`| Città | ${CONFIG.citta} |`);
CONFIG.comeArrivare.forEach((r, i) => {
  const voce = typeof r === "string" ? { icona: "", testo: r } : r;
  push(`| Indicazione ${i + 1} | ${voce.icona} ${voce.testo} |`);
});
push(`| Bottone | ${daHtml(/id="map-link"[^>]*>[\s\S]*?<\/svg>\s*([^<]+)</, "maps")} |`);
push("");

/* ---------- 9. GALLERIA ---------- */
push("## 7 · Le foto");
push("");
push("Le foto vanno messe nella cartella `assets/foto/`.");
push("Finché il file non c'è, al suo posto resta un riquadro con la didascalia.");
push("");
push("| Dove | Nome del file | Didascalia |");
push("|---|---|---|");
push(`| Sezione "Chi troverai" | ${CONFIG.chiTroverai.file} | ${CONFIG.chiTroverai.didascalia} |`);
CONFIG.fotoArrivo.forEach((f) => push(`| Sotto "Dove siamo" | ${f.file} | ${f.didascalia} |`));
push("");

push("## 8 · Fatecelo sapere");
push("");
push(`**Titolo:** ${daHtml(/id="scrivici">[\s\S]*?<h2 class="h2">([\s\S]*?)<\/h2>/, "t rsvp")}`);
push(`**Sottotitolo:** ${daHtml(/id="scrivici">[\s\S]*?section__intro">([\s\S]*?)<\/p>/, "i rsvp")}`);
push("");
push("| Cosa | Testo |");
push("|---|---|");
const M = CONFIG.modulo;
push(`| Domanda 1 | ${M.campi.nome.etichetta} |`);
push(`| — suggerimento nel campo | ${M.campi.nome.segnaposto} |`);
push(`| Domanda 2 | ${M.campi.quando.etichetta} |`);
push(`| — suggerimento nel campo | ${M.campi.quando.segnaposto} |`);
push(`| Domanda 3 | ${M.campi.cibo.etichetta} |`);
push(`| — suggerimento nel campo | ${M.campi.cibo.segnaposto} |`);
push(`| Domanda 4 | ${M.campi.galline.etichetta} |`);
push(`| Spunta del +1 | ${M.piuUno} |`);
push(`| Spunta della Corte Suprema | ${M.corte} |`);
push(`| Se la Corte non ha approvato | ${M.corteInAttesa} |`);
push(`| Se la Corte ha approvato | ${M.corteOk} |`);
push(`| Se manca il nome | ${M.nomeMancante} |`);
CONFIG.contatti.forEach((c) => push(`| Bottone | ${M.invia} ${c.nome} |`));
push(`| Prima riga del messaggio WhatsApp | ${M.aperturaMessaggio} |`);
push("");
push("**Reazione al numero di galline** (l'ultima vale per 4 e oltre)");
push("");
M.reazioniGalline.forEach((r, i) => push(`- **${i}${i === M.reazioniGalline.length - 1 ? "+" : ""}** — ${r}`));
push("");

/* ---------- 11. CHIUSURA + SEGRETO ---------- */
push("## 9 · Le galline");
push("");
push("Ogni tanto una gallina attraversa lo schermo da sola. Ne escono anche");
push("cliccando la card della gallina, girando la ruota, scrivendo un numero");
push("nel modulo, o cliccando cinque volte sul titolo.");
push("");
push("| Cosa | Valore |");
push("|---|---|");
push(`| Galline attive | ${CONFIG.galline.attive ? "sì" : "no"} |`);
push(`| Ne passa una ogni | da ${CONFIG.galline.ogniQuantiSecondi[0]} a ${CONFIG.galline.ogniQuantiSecondi[1]} secondi |`);
push(`| Messaggio dei cinque clic | ${CONFIG.galline.messaggioSegreto} |`);
push("");

push("## 10 · Chiusura");
push("");
push("| Cosa | Testo |");
push("|---|---|");
push(`| Piè di pagina | ${daHtml(/<p>\s*(Fatto in casa[\s\S]*?)<\/p>/, "footer").replace(/\s+/g, " ")} |`);
push(`| Ultima riga | ${daHtml(/footer__small">([^<]+)</, "footer small")} |`);
push("");
push("---");
push("");
push("_File generato dal sito, non scritto a mano: se una parola compare sul sito, compare anche qui._");
push("");

fs.writeFileSync("TESTI.md", O.join("\n"), "utf8");
console.log("TESTI.md creato — " + O.length + " righe");
