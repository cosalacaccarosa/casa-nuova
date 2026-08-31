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
        "Sì! Serve qualcosa che copra l\'odore di casa appena traslocata.",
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
      emoji: "🐔",
      nome: "Una gallina",
      frasi: [
        "Sappiamo perfettamente cosa stai pensando. La risposta resta no. Ma apprezziamo lo spirito.",
        "È l\'unica voce di questa lista che non puoi davvero portare. Sta qui solo per farti soffrire un po\'.",
        "Se ci riesci hai la nostra ammirazione eterna e il divieto assoluto di rifarlo.",
      ],
    },
    {
      emoji: "🍸",
      nome: "Un Gin Mare tonic",
      frasi: [
        "Risposta corretta. Si prepara subito, si beve fuori e non si discute.",
        "Accettato senza riserve: è l\'unica cosa su cui non abbiamo mai litigato.",
        "Portalo e ti perdoniamo qualsiasi altra scelta discutibile tu abbia fatto oggi.",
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
    { titolo: "Le galline", nota: "Sì, le abbiamo messe anche nella lista dei regali. Era una trappola e ci sei cascato." },
    { titolo: "Un altro set di tazze", nota: "Abbiamo litigato per settimane su quante comprarne. Il dossier è chiuso e sigillato." },
    { titolo: "Gli scacchi", nota: "Per il tuo bene, non per il nostro." },
    { titolo: "Ex, o fidanzati non approvati dalla Corte Suprema", nota: "La Corte Suprema è Milena. Il giudizio è insindacabile e non esiste appello." },
    { titolo: "L\'intenzione di aprire un conto corrente", nota: "Milena è una banchiera. Entri per un caffè, esci con un piano di risparmio." },
    { titolo: "I bambini", nota: "Quaranta metri quadri. Ci abbiamo pensato. La risposta è no." },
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
