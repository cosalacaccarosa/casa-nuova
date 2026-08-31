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
  citta: "Sorrento",
  // Indirizzo e numeri sono codificati per non lasciarli in chiaro nella
  // pagina (i bot che raccolgono dati non li leggono). Il browser li decodifica
  // al volo. Per cambiarli usa lo strumento in fondo a questo file.
  _indirizzo: "VmlhIFByaW9yYSwgMSDigJQgODAwNjcgU29ycmVudG8gKE5BKQ==",
  _mappaQuery: "VmlhIFByaW9yYSAxLCA4MDA2NyBTb3JyZW50byBOQSwgSXRhbGlh",

  // Indicazioni pratiche. Cancella le righe che non ti servono.
  comeArrivare: [
    "Citofono: [DA COMPLETARE]",
    "Piano: [DA COMPLETARE]",
    "Parcheggio: [DA COMPLETARE]",
  ],

  /* --- CONTATTI WHATSAPP ----------------------------------------------- */
  contatti: [
    { nome: "Sasà",   _tel: "MzkzMzQyNDA3MDEx" },
    { nome: "Milena", _tel: "MzkzMzM5MzQ5NTE1" },
  ],
  messaggioWhatsapp: "Ciao! Ho visto il sito della casa nuova 🏡 Quando posso passare a trovarvi?",

  /* --- COSA PORTARE ----------------------------------------------------
     Ogni oggetto ha 3 frasi. Cliccando più volte sulla stessa card ne esce
     una diversa ogni volta. Puoi aggiungerne quante vuoi.
     ------------------------------------------------------------------- */
  regali: [
    {
      emoji: "🪴",
      nome: "Una pianta",
      frasi: [
        "Milena giura che questa la teniamo viva. Sasà ha già preparato il necrologio.",
        "Accettata, ma sappi che entra in una casa dove le piante hanno un'aspettativa di vita da criceto.",
        "Perfetto: ci serve qualcosa di verde che non sia il frigorifero dimenticato aperto.",
      ],
    },
    {
      emoji: "🍷",
      nome: "Una bottiglia di vino",
      frasi: [
        "Scelta impeccabile. Verrà aperta entro undici minuti dal tuo arrivo, promesso.",
        "Sappi che qui il vino non si «conserva per l'occasione». L'occasione sei tu.",
        "Ottimo. Portane due: una per brindare e una per quando si parla di bollette.",
      ],
    },
    {
      emoji: "🕯️",
      nome: "Una candela profumata",
      frasi: [
        "Sì! Serve qualcosa che copra l'odore di scatolone e vernice fresca.",
        "Approvata. Ma se profuma di «brezza oceanica» sappi che il mare vero ce l'abbiamo dietro casa.",
        "Perfetta per la fase «facciamo finta di essere adulti con gusto».",
      ],
    },
    {
      emoji: "🍰",
      nome: "Qualcosa di dolce",
      frasi: [
        "Hai capito tutto. La cucina è nuova, ma il dolce non lo facciamo noi.",
        "Accettato con un entusiasmo sospetto. Sasà ti aspetta già sulla porta.",
        "Sì, ma niente diete: questa casa è stata inaugurata con lo zucchero.",
      ],
    },
    {
      emoji: "🎲",
      nome: "Un gioco da tavolo",
      frasi: [
        "Ammesso, purché non sia Monopoli. Non vogliamo litigare già al primo mese.",
        "Perfetto: il divano è comodo e le serate sono lunghe.",
        "Accettato. Ma se perde Milena, le regole vengono riscritte in corsa.",
      ],
    },
    {
      emoji: "🎶",
      nome: "Un disco",
      frasi: [
        "Sì. Questa casa ha bisogno di una colonna sonora ufficiale.",
        "Approvato. Lo spazio per i vicini che protestano è già stato previsto.",
        "Ottimo, purché non sia quello che ascoltavi a sedici anni. O forse proprio quello.",
      ],
    },
    {
      emoji: "🧂",
      nome: "Pane e sale",
      frasi: [
        "La tradizione! Pane perché non manchi mai, sale perché la vita abbia sapore. Ci hai commossi.",
        "Rispetto assoluto. Le nonne approvano, e con loro tutto il quartiere.",
        "Scelta da persona seria. Ti vogliamo bene.",
      ],
    },
    {
      emoji: "🤗",
      nome: "Solo te stesso",
      frasi: [
        "Risposta esatta. Tutto il resto è scenografia.",
        "Perfetto. Porta la tua faccia, un paio d'ore libere e fame.",
        "Questa è la cosa che ci serve davvero. Le tazzine no, tu sì.",
      ],
    },
  ],

  /* --- COSA NON PORTARE ------------------------------------------------ */
  nonPortare: [
    { titolo: "Un altro set di tazzine", nota: "Siamo a quota quattro. Quattro." },
    { titolo: "Una seconda pianta grassa", nota: "Ne abbiamo nove. E tre sono già in coma farmacologico." },
    { titolo: "Consigli non richiesti sull'arredamento", nota: "Il divano è quello. La discussione è chiusa. Più o meno." },
    { titolo: "Il tuo ex", nota: "Nemmeno per «un caffè veloce»." },
    { titolo: "Altri scatoloni", nota: "Ne abbiamo abbastanza da costruirci una seconda casa." },
    { titolo: "I tuoi problemi irrisolti", nota: "Va bene, questi puoi portarli. Ma tirali fuori dopo il primo bicchiere." },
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
