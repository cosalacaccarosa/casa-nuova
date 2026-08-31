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
    { icona: "🚪", testo: "Piano terra: nessuna scala da fare, nessun ascensore da aspettare." },
    { icona: "🌿", testo: "Zona collinare, cancello elettrico." },
    { icona: "🔔", testo: "Citofono numero 3." },
    { icona: "🚗", testo: "In macchina: conviene parcheggiare dalle parti del ristorante Il Borgo." },
  ],

  /* --- CONTATTI WHATSAPP ----------------------------------------------- */
  contatti: [
    { nome: "Sasà",   _tel: "MzkzMzQyNDA3MDEx" },
    { nome: "Milena", _tel: "MzkzMzM5MzQ5NTE1" },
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
        "Piante possedute finora: zero. Piante uccise finora: zero. Milena però vuole mettere piante ovunque.",
        "Sì, ti prego. Belle e piccole. NIENTE PIANTE FINTE.",
        "Portale, ma se muoiono è anche un po\' colpa tua.",
      ],
    },
    {
      emoji: "🍷",
      nome: "Una bottiglia di vino",
      frasi: [
        "Ottima, impeccabile. La direzione conferma che verrà aperta entro undici minuti dal tuo arrivo, promesso.",
        "Il vino portato verrà consumato sul posto e sul momento. Non verrà conservato.",
        "Non fate bere a Sasà più di un bicchiere, per favore. Non deve guidare, ma meglio di no.",
      ],
    },
    {
      emoji: "🕯️",
      nome: "Una candela profumata",
      frasi: [
        "Sì! Tipo foglie autunnali, sagra della castagna, etc.",
        "Approvata. Meglio se con profumi autunnali, frat cos.",
        "Perfetta. La accendiamo?",
      ],
    },
    {
      emoji: "🍰",
      nome: "Qualcosa di dolce",
      frasi: [
        "Hai capito tutto.",
        "Sasà ti aspetta già sulla porta, tanto è sempre in casa.",
        "Sì, ma prima che ricominciamo la dieta.",
      ],
    },
    {
      emoji: "🎲",
      nome: "Un gioco da tavolo",
      frasi: [
        "Ammesso qualsiasi cosa tranne gli scacchi. Sasà non perde mai e la serata finirebbe in silenzio.",
        "Magari un burraco con delitto.",
        "Accettato. L\'unica regola è che Milena non può perdere.",
      ],
    },
    {
      emoji: "🐔",
      nome: "Una gallina",
      frasi: [
        "Anche 2.",
        "È l\'unica voce di questa lista che non puoi davvero portare.",
        "Anche 3.",
      ],
    },
    {
      emoji: "🍸",
      nome: "Un Gin Mare tonic",
      frasi: [
        "Risposta corretta.",
        "Anche 4.",
        "Portalo e ti perdoniamo qualsiasi altra scelta discutibile tu abbia fatto oggi.",
      ],
    },
    {
      emoji: "🤗",
      nome: "Solo te stesso",
      frasi: [
        "Risposta esatta. Tutto il resto è scenografia.",
        "Tanto abbiamo tutto.",
        "Questa è la cosa che ci serve davvero. Le tazze no. Tu sì.",
      ],
    },
  ],

  /* --- COSA NON PORTARE ------------------------------------------------ */
  nonPortare: [
    { titolo: "Le galline", nota: "Sì, le abbiamo messe anche nella lista dei regali. Era una trappola e ci sei cascato." },
    { titolo: "Un altro set di tazze", nota: "" },
    { titolo: "Gli scacchi", nota: "" },
    { titolo: "I cani", nota: "A meno che non si chiami Pacho. Lui resta l\'unica eccezione riconosciuta." },
    { titolo: "Ex, o fidanzati non approvati dalla Corte Suprema", nota: "La Corte Suprema è Milena." },
    { titolo: "L\'intenzione di aprire un conto corrente", nota: "Entri per un caffè, esci con un piano di risparmio." },
    { titolo: "I bambini", nota: "" },
  ],

  /* --- DOMANDE FREQUENTI ----------------------------------------------- */
  faq: [
    {
      d: "Posso restare a dormire?",
      r: "Sì. C\'è un divano letto e un letto gonfiabile, e chi arriva secondo scopre da solo quale dei due gli tocca. Se vieni da lontano — sì, stiamo guardando chi arriva da Prata Sannita — non è un\'offerta di cortesia: è un obbligo. A quell\'ora non si riparte.",
    },
    {
      d: "Devo avvisare prima?",
      r: "Non è obbligatorio. Magari un po\' prima, così non stiamo proprio in condizioni pietose.",
    },
    {
      d: "Devo togliermi le scarpe?",
      r: "No. Basta che non venite dalla campagna.",
    },
    {
      d: "Posso portare i bambini?",
      r: "No. Mai.",
    },
    {
      d: "Posso portare le galline?",
      r: "Sì.",
    },
    {
      d: "Dove parcheggio?",
      r: "In macchina: lasciala vicino al ristorante Il Borgo e ti veniamo a prendere. In motorino: sali e entra direttamente nel giardino.",
    },
    {
      d: "Ci sono scale?",
      r: "Poche poche. Piano terra.",
    },
  ],

  /* --- CHI TROVERAI ----------------------------------------------------
     Metti la vostra foto dentro  assets/foto/  e scrivi qui il nome del file.
     Finche il file non c\'e, al suo posto resta un riquadro con la didascalia.
     ------------------------------------------------------------------- */
  chiTroverai: {
    file: "noi.jpeg",
    didascalia: "Noi due. Uno dei due è quasi sempre in casa.",
  },

  /* --- LE FOTO PER ARRIVARE --------------------------------------------
     Vanno sotto le indicazioni, dentro "Dove siamo".
     Si ingrandiscono con un tocco.
     ------------------------------------------------------------------- */
  fotoArrivo: [
    { file: "come-arrivare.jpg", didascalia: "La salita da prendere, e dove lasciare la macchina." },
    { file: "cancello.jpg",      didascalia: "Il nostro cancello, in fondo alla salita." },
  ],

  /* --- LE GALLINE ------------------------------------------------------
     Ogni tanto una gallina attraversa lo schermo. Non fa niente, passa.
     Metti  attive: false  per farle sparire tutte.
     ------------------------------------------------------------------- */
  galline: {
    attive: true,
    ogniQuantiSecondi: [30, 70],   // ne passa una a intervalli casuali in questo range
    messaggioSegreto: "Le galline restano fuori. È la regola numero uno.",
  },

  /* --- IL MODULO -------------------------------------------------------
     Il sito non ha un server: il modulo non salva niente da nessuna parte.
     Compone un messaggio WhatsApp gia scritto che l\'ospite manda a voi.
     ------------------------------------------------------------------- */
  modulo: {
    campi: {
      nome:    { etichetta: "Come ti chiami?",          segnaposto: "Nome e cognome, o solo il soprannome" },
      quando:  { etichetta: "Quando vuoi venire?",      segnaposto: "Un sabato, la settimana prossima, quando capita…" },
      cibo:    { etichetta: "Cosa vuoi mangiare?",      segnaposto: "Diccelo ora, non davanti al frigo aperto" },
      galline: { etichetta: "Quante galline porti?" },
    },
    piuUno: "Porto un +1",
    corte: "Confermo che il +1 è approvato dalla Corte Suprema",
    corteInAttesa: "La Corte Suprema non si è ancora pronunciata.",
    corteOk: "Approvazione registrata. Puoi procedere.",
    nomeMancante: "Il nome serve, altrimenti non sappiamo chi aspettare.",

    // reazione al numero di galline: l\'ultima vale per tutti i numeri più alti
    reazioniGalline: [
      "La scelta saggia.",
      "Una. Coraggioso.",
      "Anche 2. L\'avevamo detto.",
      "Anche 3. Ci stai prendendo gusto.",
      "A questo punto è un allevamento. Ne riparliamo di persona.",
    ],

    invia: "Manda a",
    aperturaMessaggio: "Ciao! Ho compilato il modulo sul sito 🏡",
  },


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
