/* ==========================================================================
   CONFIG.JS — L'UNICO FILE CHE DEVI TOCCARE
   --------------------------------------------------------------------------
   Qui dentro ci sono tutti i testi, le date e le frasi del sito.
   Cambia quello che vuoi tra le virgolette e ricarica la pagina.
   Non serve sapere programmare: basta non cancellare virgole e parentesi.
   ========================================================================== */

const CONFIG = {

  /* --- CHI SIAMO ------------------------------------------------------- */
  lei: "Milena",
  lui: "Sasà",

  /* --- QUANDO ----------------------------------------------------------
     Formato: "ANNO-MESE-GIORNO". Il countdown punta a mezzanotte di
     questo giorno. Dopo la data si trasforma da solo in "conviventi da X giorni".
     ------------------------------------------------------------------- */
  dataTrasloco: "2026-09-04",
  giornoSettimana: "venerdì",

  /* --- DOVE ------------------------------------------------------------ */
  citta: "80067 Sorrento (NA)",
  // Indirizzo e numeri sono codificati per non lasciarli in chiaro nella
  // pagina (i bot che raccolgono dati non li leggono). Il browser li decodifica
  // al volo. Per cambiarli usa lo strumento in fondo a questo file.
  _indirizzo: "VmlhIFByaW9yYSwgMQ==",
  _mappaQuery: "VmlhIFByaW9yYSAxLCA4MDA2NyBTb3JyZW50byBOQSwgSXRhbGlh",

  // Indicazioni pratiche. Cancella le righe che non ti servono.
  comeArrivare: [
    "Piano terra: nessuna scala da fare, nessun ascensore da aspettare.",
    "Zona collinare, cancello elettrico.",
    "Citofono numero 3.",
    "In macchina: conviene parcheggiare dalle parti del ristorante Il Borgo.",
  ],

  /* --- CONTATTI WHATSAPP ----------------------------------------------- */
  contatti: [
    { nome: "Sasà",   _tel: "MzkzMzQyNDA3MDEx" },
    { nome: "Milena", _tel: "MzkzMzM5MzQ5NTE1" },
  ],
  messaggioWhatsapp: "Ciao! Ho visto il sito della casa nuova 🏡 Quando posso passare a trovarvi?",

  /* --- LA NOSTRA STORIA ------------------------------------------------ */
  storia: [
    {
      quando: "Da sempre",
      titolo: "Eravamo «quei due amici»",
      testo: "Ci conosciamo da una vita. Per anni tutti ci hanno guardati con quella faccia lì. Avevano ragione loro.",
    },
    {
      quando: "1 marzo 2025",
      titolo: "Diventiamo ufficialmente noi",
      testo: "Nessun colpo di scena, nessuna app di incontri. Solo il momento in cui abbiamo smesso di fare finta.",
    },
    {
      quando: "Il primo appuntamento",
      titolo: "Sushi",
      testo: "Non è andato storto niente. Assolutamente niente. Cosa che, secondo i nostri amici, è la parte più sospetta di tutta la storia.",
    },
    {
      quando: "Poco dopo",
      titolo: "Il piano esisteva già",
      testo: "Parlavamo di andare a vivere insieme ancora prima di essere ufficialmente fidanzati. Non è stato un passo avanti: era il programma dall\'inizio.",
    },
    {
      quando: "4 settembre 2026",
      titolo: "Le chiavi",
      testo: "Via Priora, 1. Quaranta metri quadri, un terrazzo con vista mare e un numero di scatoloni che nessuno dei due vuole contare.",
    },
    {
      quando: "1 marzo 2027",
      titolo: "Due anni",
      testo: "I primi da conviventi. Se stai leggendo questa riga e non sei ancora passato a trovarci, è tardi.",
    },
  ],

  /* --- I DUE INQUILINI ------------------------------------------------- */
  inquilini: [
    {
      nome: "Sasà",
      emoji: "👨‍💻",
      ruolo: "Programmatore in smart working",
      quando: "Sempre a casa. Letteralmente sempre.",
      superpotere: "Scacchi",
      avvertenza: "Non portare gli scacchi se non hai voglia di perdere.",
      voci: [
        { etichetta: "Presenza in casa", valore: "100%" },
        { etichetta: "Partite a scacchi perse", valore: "0" },
        { etichetta: "Potere di veto sulla musica", valore: "totale" },
      ],
    },
    {
      nome: "Milena",
      emoji: "👩‍💼",
      ruolo: "Banchiera",
      quando: "A casa dalle 18 in poi.",
      superpotere: "Convincerti",
      avvertenza: "Non farti aprire un conto. Succede senza che te ne accorga.",
      voci: [
        { etichetta: "Arrivo stimato", valore: "18:00" },
        { etichetta: "Conti aperti agli amici", valore: "finora 0" },
        { etichetta: "Tazze ritenute necessarie", valore: "più di Sasà" },
      ],
    },
  ],

  /* --- CHI FA COSA ------------------------------------------------------
     Percentuale a sinistra = Milena, a destra = Sasà.
     ------------------------------------------------------------------- */
  chiFaCosa: [
    { cosa: "Cucinare",           lei: 50,  lui: 50 },
    { cosa: "Pulire",             lei: 50,  lui: 50 },
    { cosa: "Scegliere la serie", lei: 50,  lui: 50 },
    { cosa: "Pagare le bollette", lei: 50,  lui: 50 },
    { cosa: "Scegliere la musica", lei: 0,  lui: 100, nota: "L\'unica voce non negoziabile." },
  ],

  /* --- LA CASA IN QUATTRO NUMERI --------------------------------------- */
  casa: [
    { emoji: "📐", numero: "40",  etichetta: "metri quadri, scatoloni inclusi" },
    { emoji: "🪜", numero: "0",   etichetta: "scale da fare: siamo al piano terra" },
    { emoji: "🌅", numero: "1",   etichetta: "terrazzo con vista mare (il motivo di tutto)" },
    { emoji: "🪴", numero: "0",   etichetta: "piante possedute, e quindi zero piante uccise" },
  ],

  /* --- COSA PORTARE ----------------------------------------------------
     Ogni oggetto ha 3 frasi. Cliccando più volte sulla stessa card ne esce
     una diversa ogni volta. Puoi aggiungerne quante vuoi.
     ------------------------------------------------------------------- */
  regali: [
    {
      emoji: "🪴",
      nome: "Una pianta",
      frasi: [
        "Piante possedute finora: zero. Piante uccise finora: zero. Il record è immacolato — decidi tu se rovinarlo.",
        "Sì, ti prego. Le vogliamo da mesi e continuiamo a rimandare come si rimanda il dentista.",
        "Il terrazzo guarda il mare ed è tragicamente vuoto. Stai praticamente facendo beneficenza.",
      ],
    },
    {
      emoji: "🍷",
      nome: "Una bottiglia di vino",
      frasi: [
        "Scelta impeccabile. Verrà aperta entro undici minuti dal tuo arrivo, promesso.",
        "Sappi che qui il vino non si «conserva per l\'occasione». L\'occasione sei tu.",
        "Da bere sul terrazzo al tramonto. È l\'unico motivo per cui abbiamo preso questa casa, diciamocelo.",
      ],
    },
    {
      emoji: "🕯️",
      nome: "Una candela profumata",
      frasi: [
        "Sì! Serve qualcosa che copra l\'odore di scatolone e di cartone.",
        "Approvata. Ma se profuma di «brezza marina» sappi che il mare vero ce l\'abbiamo davanti, dal terrazzo.",
        "Perfetta per la fase «facciamo finta di essere adulti con gusto».",
      ],
    },
    {
      emoji: "🍰",
      nome: "Qualcosa di dolce",
      frasi: [
        "Hai capito tutto. Qui si cucina in due, ma il dolce non lo fa nessuno dei due.",
        "Accettato con un entusiasmo sospetto. Sasà ti aspetta già sulla porta, tanto è sempre in casa.",
        "Sì, ma niente diete: questa casa è stata inaugurata con lo zucchero.",
      ],
    },
    {
      emoji: "🎲",
      nome: "Un gioco da tavolo",
      frasi: [
        "Ammesso qualsiasi cosa tranne gli scacchi. Sasà non perde mai e la serata finirebbe in silenzio.",
        "Perfetto: siamo al piano terra, nessuno può scappare per le scale.",
        "Accettato. Ma se perde Milena, le regole vengono riscritte in corsa.",
      ],
    },
    {
      emoji: "🎶",
      nome: "Un disco",
      frasi: [
        "Puoi portarlo. Ma la musica in questa casa la sceglie Sasà, e non è una discussione aperta.",
        "Accettato con riserva. Verrà valutato da una commissione composta da Sasà e da Sasà.",
        "Se passa il veto entra nella colonna sonora ufficiale di Via Priora. Se non passa, lo teniamo comunque: siamo educati.",
      ],
    },
    {
      emoji: "🧂",
      nome: "Pane e sale",
      frasi: [
        "La tradizione! Pane perché non manchi mai, sale perché la vita abbia sapore. Ci hai commossi.",
        "Rispetto assoluto. Le nonne approvano, e con loro tutta la zona collinare.",
        "Scelta da persona seria. Ti vogliamo bene.",
      ],
    },
    {
      emoji: "🤗",
      nome: "Solo te stesso",
      frasi: [
        "Risposta esatta. Tutto il resto è scenografia.",
        "Perfetto. Porta la tua faccia, un paio d\'ore libere e fame.",
        "Questa è la cosa che ci serve davvero. Le tazze no. Tu sì.",
      ],
    },
  ],

  /* --- COSA NON PORTARE ------------------------------------------------ */
  nonPortare: [
    { titolo: "Le galline", nota: "Purtroppo non si può. Sappiamo tutti perché. Non ne parliamo più." },
    { titolo: "Un altro set di tazze", nota: "Abbiamo litigato per settimane su quante comprarne. Il dossier è chiuso e sigillato." },
    { titolo: "Gli scacchi", nota: "Per il tuo bene, non per il nostro." },
    { titolo: "Ex, o fidanzati non ancora approvati", nota: "I partner nuovi passano prima da una valutazione. Il comitato siamo noi due e non facciamo sconti." },
    { titolo: "L\'intenzione di aprire un conto corrente", nota: "Milena è una banchiera. Entri per un caffè, esci con un piano di risparmio." },
    { titolo: "I bambini", nota: "Quaranta metri quadri. Ci abbiamo pensato. La risposta è no." },
    { titolo: "Altri scatoloni", nota: "Ne abbiamo abbastanza da costruirci una seconda casa accanto a questa." },
  ],

  /* --- DOMANDE FREQUENTI ----------------------------------------------- */
  faq: [
    {
      d: "Posso restare a dormire?",
      r: "Sì. C\'è un divano letto e un letto gonfiabile, e chi arriva secondo scopre da solo quale dei due gli tocca. Se vieni da lontano — sì, stiamo guardando chi arriva da Prata Sannita — non è un\'offerta di cortesia: è un obbligo. A quell\'ora non si riparte.",
    },
    {
      d: "Devo avvisare prima?",
      r: "Non è obbligatorio. Sasà è un programmatore in smart working: è a casa sempre, ed è statisticamente provato. Milena c\'è dalle 18 in poi.",
    },
    {
      d: "Devo togliermi le scarpe?",
      r: "No. Non siamo quel tipo di casa e non lo diventeremo.",
    },
    {
      d: "Posso portare il cane?",
      r: "Sì, volentieri. Siamo al piano terra e c\'è il terrazzo: è più comodo per lui che per te.",
    },
    {
      d: "Posso portare i bambini?",
      r: "No. Ci dispiace, ma no.",
    },
    {
      d: "Posso portare le galline?",
      r: "No. E se stai ridendo, sai già perché.",
    },
    {
      d: "Ci sono scale?",
      r: "Nemmeno una. Piano terra. Non hai più scuse.",
    },
    {
      d: "Quanto è grande?",
      r: "Quaranta metri quadri. Piccola, onesta, e con un terrazzo panoramico che vale il doppio del resto.",
    },
  ],

  /* --- SCOMMESSE APERTE ------------------------------------------------- */
  scommesse: [
    { evento: "La prima pianta che entra qui sopravvive più di un mese", quota: "3.50", nota: "Nessuno dei due ha mai avuto una pianta. Nessuno dei due sa cosa aspettarsi." },
    { evento: "La prima cena bruciata è opera di Sasà",  quota: "1.90", nota: "Cucinano in due, ma uno dei due è anche in call." },
    { evento: "Entro Natale si compra un\'altra tazza",   quota: "1.40", nota: "Nonostante tutto. Nonostante il dossier chiuso." },
    { evento: "Un ospite esce di qui con un conto aperto", quota: "2.20", nota: "Non è mai successo. Non è mai stato così probabile." },
    { evento: "Qualcuno prova comunque a portare le galline", quota: "8.00", nota: "Speriamo di no. Ma le quote sono quote." },
  ],

  /* --- GALLERIA --------------------------------------------------------
     Metti le tue foto dentro la cartella  assets/foto/  e poi scrivi qui
     il nome del file. Esempio:
         { file: "cucina.jpg", didascalia: "La cucina, finalmente" },
     Le voci senza "file" restano dei segnaposto colorati.
     ------------------------------------------------------------------- */
  foto: [
    { file: null, didascalia: "Il giorno delle chiavi",        emoji: "🔑" },
    { file: null, didascalia: "Montaggio mobili, atto primo",  emoji: "🔧" },
    { file: null, didascalia: "La cucina",                     emoji: "🍳" },
    { file: null, didascalia: "Il divano contestato",          emoji: "🛋️" },
    { file: null, didascalia: "Vista dalla finestra",          emoji: "🌅" },
    { file: null, didascalia: "Primo caffè da conviventi",     emoji: "☕" },
  ],

};

/* ==========================================================================
   COME CODIFICARE UN NUOVO INDIRIZZO O NUMERO
   --------------------------------------------------------------------------
   1. Apri il sito nel browser
   2. Premi Cmd+Option+J (Chrome) per aprire la console
   3. Scrivi:   btoa("il tuo testo qui")
   4. Copia il risultato e incollalo qui sopra al posto del vecchio codice
   I numeri di telefono vanno scritti con il prefisso e senza spazi: 393331234567
   ========================================================================== */
