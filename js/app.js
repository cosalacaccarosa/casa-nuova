/* ==========================================================================
   app.js — la logica del sito.
   Normalmente non serve toccare questo file: i testi stanno tutti in config.js
   ========================================================================== */
(function () {
  "use strict";

  const $  = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.prototype.slice.call(document.querySelectorAll(sel));

  /* Decodifica i dati offuscati (indirizzo, telefoni) --------------------- */
  function dec(b64) {
    try {
      const bin = atob(b64);
      const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
      return new TextDecoder().decode(bytes);
    } catch (e) {
      console.warn("Dato non decodificabile:", b64);
      return "";
    }
  }

  const menoAnimazioni = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------
     Nomi e testi semplici
     ------------------------------------------------------------------- */
  $$("[data-fill]").forEach((el) => {
    const v = CONFIG[el.dataset.fill];
    if (v) el.textContent = v;
  });

  /* ---------------------------------------------------------------------
     COUNTDOWN
     ------------------------------------------------------------------- */
  (function countdown() {
    const grid  = $("#cd-grid");
    const label = $("#cd-label");
    const dateP = $("#cd-date");
    const box   = $("#countdown");
    if (!grid) return;

    const target = new Date(CONFIG.dataTrasloco + "T00:00:00");
    if (isNaN(target)) { box.hidden = true; return; }

    const mesi = ["gennaio","febbraio","marzo","aprile","maggio","giugno",
                  "luglio","agosto","settembre","ottobre","novembre","dicembre"];
    const dataScritta = target.getDate() + " " + mesi[target.getMonth()] + " " + target.getFullYear();

    let precedenti = [];
    function unita(n, singolare, plurale) {
      return '<div class="cd-unit"><span class="cd-unit__n">' + n +
             '</span><span class="cd-unit__l">' + (n === 1 ? singolare : plurale) + "</span></div>";
    }

    // evidenzia solo le cifre che sono davvero cambiate
    function segnalaCambi(valori) {
      const unita = grid.querySelectorAll(".cd-unit");
      valori.forEach((v, i) => {
        if (precedenti[i] !== undefined && precedenti[i] !== v && unita[i]) {
          unita[i].classList.add("cd-unit--cambia");
        }
      });
      precedenti = valori;
    }

    function tick() {
      const diff = target - new Date();

      if (diff > 0) {
        const s = Math.floor(diff / 1000);
        const valori = [
          Math.floor(s / 86400),
          Math.floor(s / 3600) % 24,
          Math.floor(s / 60) % 60,
          s % 60,
        ];
        grid.innerHTML =
          unita(valori[0], "giorno", "giorni") +
          unita(valori[1], "ora",    "ore") +
          unita(valori[2], "minuto", "minuti") +
          unita(valori[3], "secondo","secondi");
        segnalaCambi(valori);
        label.textContent = "Traslochiamo tra";
        dateP.textContent = (CONFIG.giornoSettimana ? CONFIG.giornoSettimana + " " : "") + dataScritta;
      } else {
        // Dopo il trasloco il countdown diventa un "contadiamo da"
        const giorni = Math.floor(-diff / 86400000);
        grid.innerHTML = unita(giorni, "giorno", "giorni");
        label.textContent = "Conviviamo ufficialmente da";
        dateP.textContent = "Dal " + dataScritta + " — e la porta è già aperta";
        box.classList.add("countdown--arrivati");
        clearInterval(timer);
      }
    }

    tick();
    const timer = setInterval(tick, 1000);
  })();

  /* ---------------------------------------------------------------------
     COSA PORTARE — le card che rivelano una frase diversa a ogni tocco
     ------------------------------------------------------------------- */
  (function cards() {
    const lista = $("#cards");
    if (!lista || !Array.isArray(CONFIG.regali)) return;

    CONFIG.regali.forEach((regalo, i) => {
      const li = document.createElement("li");
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "card";
      btn.setAttribute("aria-describedby", "frase-" + i);
      btn.innerHTML =
        '<span class="card__emoji" aria-hidden="true">' + regalo.emoji + "</span>" +
        '<span class="card__name">' + regalo.nome + "</span>" +
        '<span class="card__phrase" id="frase-' + i + '"></span>';

      const frase = btn.querySelector(".card__phrase");
      let indice = -1;

      btn.addEventListener("click", () => {
        indice = (indice + 1) % regalo.frasi.length;
        frase.textContent = regalo.frasi[indice];
        btn.classList.add("card--open");

        // riavvia le animazioni
        frase.classList.remove("is-new");
        btn.classList.remove("card--pop");
        void btn.offsetWidth;
        frase.classList.add("is-new");
        btn.classList.add("card--pop");
      });

      li.appendChild(btn);
      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     RUOTA DELLA FORTUNA
     ------------------------------------------------------------------- */
  (function ruota() {
    const svg    = $("#wheel");
    const bottone = $("#spin");
    const esito  = $("#wheel-result");
    if (!svg || !bottone) return;

    const voci = CONFIG.regali || [];
    const n = voci.length;
    if (n < 2) { bottone.disabled = true; return; }

    const R = 100;
    const passo = 360 / n;
    const NS = "http://www.w3.org/2000/svg";

    // angolo misurato dall'alto, in senso orario
    const punto = (gradi, raggio) => {
      const rad = (gradi - 90) * Math.PI / 180;
      return [raggio * Math.cos(rad), raggio * Math.sin(rad)];
    };

    voci.forEach((voce, i) => {
      const a0 = i * passo;
      const a1 = a0 + passo;
      const [x0, y0] = punto(a0, R);
      const [x1, y1] = punto(a1, R);

      const spicchio = document.createElementNS(NS, "path");
      spicchio.setAttribute("d",
        "M 0 0 L " + x0.toFixed(2) + " " + y0.toFixed(2) +
        " A " + R + " " + R + " 0 0 1 " + x1.toFixed(2) + " " + y1.toFixed(2) + " Z");
      spicchio.setAttribute("fill", i % 2 ? "var(--salvia)" : "var(--terracotta)");
      spicchio.setAttribute("stroke", "var(--carta)");
      spicchio.setAttribute("stroke-width", "1.5");
      svg.appendChild(spicchio);

      const testo = document.createElementNS(NS, "text");
      testo.setAttribute("transform",
        "rotate(" + (a0 + passo / 2) + ") translate(0 -66)");
      testo.setAttribute("text-anchor", "middle");
      testo.setAttribute("dominant-baseline", "central");
      testo.setAttribute("font-size", "26");
      testo.textContent = voce.emoji;
      svg.appendChild(testo);
    });

    // perno centrale
    const perno = document.createElementNS(NS, "circle");
    perno.setAttribute("r", "17");
    perno.setAttribute("fill", "var(--carta)");
    perno.setAttribute("stroke", "var(--inchiostro)");
    perno.setAttribute("stroke-width", "2.5");
    svg.appendChild(perno);

    let rotazione = 0;
    let inCorso = false;

    bottone.addEventListener("click", () => {
      if (inCorso) return;
      inCorso = true;
      bottone.disabled = true;
      bottone.textContent = "La ruota sta decidendo…";
      esito.textContent = "";
      svg.parentElement.classList.add("wheel-stage--gira");

      const scelto = Math.floor(Math.random() * n);
      const centro = scelto * passo + passo / 2;

      const base = rotazione + 360 * 5;
      const extra = (((-centro - base) % 360) + 360) % 360;
      rotazione = base + extra;
      svg.style.transform = "rotate(" + rotazione + "deg)";

      const attesa = menoAnimazioni ? 120 : 4300;
      setTimeout(() => {
        const voce = voci[scelto];
        const frase = voce.frasi[Math.floor(Math.random() * voce.frasi.length)];
        esito.innerHTML = "<strong>" + voce.emoji + " " + voce.nome + "</strong>" + frase;
        esito.classList.remove("is-new");
        void esito.offsetWidth;
        esito.classList.add("is-new");

        svg.parentElement.classList.remove("wheel-stage--gira");
        bottone.disabled = false;
        bottone.textContent = "Gira di nuovo";
        inCorso = false;

        // se il destino sceglie la gallina, la gallina arriva
        if (/gallin/i.test(voce.nome)) Galline.sbircia();
      }, attesa);
    });
  })();

  /* ---------------------------------------------------------------------
     COSA NON PORTARE
     ------------------------------------------------------------------- */
  (function nonPortare() {
    const lista = $("#dont");
    if (!lista || !Array.isArray(CONFIG.nonPortare)) return;

    CONFIG.nonPortare.forEach((voce) => {
      // alcune voci non hanno spiegazione: in quel caso niente riga vuota
      const li = document.createElement("li");
      li.appendChild(el("span", "dont__t", voce.titolo));
      if (voce.nota) li.appendChild(el("span", "dont__n", voce.nota));
      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     DOVE SIAMO
     ------------------------------------------------------------------- */
  (function dove() {
    const indirizzo = dec(CONFIG._indirizzo);
    const query = dec(CONFIG._mappaQuery);

    const p = $("#address");
    if (p) p.textContent = indirizzo;

    const link = $("#map-link");
    if (link && query) {
      link.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
    }

    const note = $("#notes");
    if (note && Array.isArray(CONFIG.comeArrivare)) {
      // Le righe ancora da compilare non vengono mostrate ai visitatori
      CONFIG.comeArrivare
        // una riga puo essere una stringa oppure { icona, testo }
        .map((r) => (typeof r === "string" ? { icona: "", testo: r } : r))
        .filter((r) => r && r.testo && r.testo.indexOf("[DA COMPLETARE]") === -1)
        .forEach((r) => {
          const li = document.createElement("li");
          if (r.icona) {
            const i = document.createElement("span");
            i.className = "where__nota-icona";
            i.setAttribute("aria-hidden", "true");
            i.textContent = r.icona;
            li.appendChild(i);
          }
          const t = document.createElement("span");
          t.textContent = r.testo;
          li.appendChild(t);
          note.appendChild(li);
        });
    }
  })();

  /* ---------------------------------------------------------------------
     LE FOTO
     Una sola lightbox condivisa, e una funzione che costruisce ogni foto.
     Se il file non esiste ancora, al suo posto resta un riquadro con la
     didascalia: la pagina non si rompe mai.
     ------------------------------------------------------------------- */
  const Foto = (function () {
    const box = $("#lightbox");
    const img = $("#lightbox-img");
    const cap = $("#lightbox-cap");
    let ultimoAperto = null;

    function apri(src, testo) {
      ultimoAperto = document.activeElement;
      img.src = src;
      img.alt = testo || "";
      cap.textContent = testo || "";
      box.hidden = false;
      document.body.style.overflow = "hidden";
      $("#lightbox-close").focus();
    }
    function chiudi() {
      box.hidden = true;
      img.src = "";
      document.body.style.overflow = "";
      if (ultimoAperto && ultimoAperto.focus) ultimoAperto.focus();
    }

    if (box) {
      $("#lightbox-close").addEventListener("click", chiudi);
      box.addEventListener("click", (e) => { if (e.target === box) chiudi(); });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !box.hidden) chiudi();
      });
    }

    /* Costruisce una foto ingrandibile dentro `dove`.
       Parte sempre dal riquadro di riserva e ci mette la foto solo se il file
       esiste davvero: cosi non si vede mai un'immagine rotta, e la pagina
       funziona anche prima che le foto vengano caricate. */
    function monta(dove, voce, classe) {
      const didascalia = voce.didascalia || "";

      function segnaposto() {
        dove.className = classe + " " + classe + "--vuota";
        dove.removeAttribute("role");
        dove.removeAttribute("tabindex");
        dove.removeAttribute("aria-label");
        dove.innerHTML = "";
        const i = el("span", classe + "__icona", "📷");
        i.setAttribute("aria-hidden", "true");
        dove.appendChild(i);
        dove.appendChild(el("span", classe + "__testo", didascalia));
      }

      function mostraFoto(src) {
        const im = document.createElement("img");
        im.src = src;
        im.alt = didascalia;

        dove.className = classe;
        dove.innerHTML = "";
        dove.appendChild(im);
        if (didascalia) dove.appendChild(el("figcaption", classe + "__testo", didascalia));

        dove.tabIndex = 0;
        dove.setAttribute("role", "button");
        dove.setAttribute("aria-label", "Ingrandisci: " + didascalia);
        dove.addEventListener("click", () => apri(src, didascalia));
        dove.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(src, didascalia); }
        });
      }

      segnaposto();
      if (!voce.file) return;

      const src = "assets/foto/" + voce.file;
      const prova = new Image();
      prova.onload = () => mostraFoto(src);   // il file c'e: la foto prende il posto del riquadro
      prova.onerror = () => {};               // il file non c'e: resta il riquadro
      prova.src = src;
    }

    return { monta };
  })();

  /* --- la vostra foto --- */
  (function ritratto() {
    const dove = $("#ritratto");
    if (!dove || !CONFIG.chiTroverai) return;
    Foto.monta(dove, CONFIG.chiTroverai, "ritratto");
  })();

  /* --- le due foto per arrivare --- */
  (function fotoArrivo() {
    const lista = $("#foto-arrivo");
    if (!lista || !Array.isArray(CONFIG.fotoArrivo)) return;

    CONFIG.fotoArrivo.forEach((voce) => {
      const li = document.createElement("li");
      const fig = document.createElement("figure");
      Foto.monta(fig, voce, "scatto");
      li.appendChild(fig);
      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     IL MODULO + I BOTTONI WHATSAPP
     Il sito e statico: non esiste un server a cui mandare i dati. Il modulo
     compone un messaggio WhatsApp gia scritto, che parte solo se lo manda
     l'ospite. Niente lascia il browser prima di quel momento.
     ------------------------------------------------------------------- */
  (function modulo() {
    const box = $("#rsvp");
    if (!box || !Array.isArray(CONFIG.contatti)) return;

    const M = CONFIG.modulo || {};
    const campi = M.campi || {};

    const nome    = $("#m-nome");
    const quando  = $("#m-quando");
    const cibo    = $("#m-cibo");
    const galline = $("#m-galline");
    const piuUno  = $("#m-piuuno");
    const corte   = $("#m-corte");
    const corteBox   = $("#m-corte-box");
    const corteStato = $("#m-corte-stato");
    const reazione   = $("#m-reazione");
    const errore     = $("#m-errore");

    /* --- etichette prese dalla configurazione --- */
    function etichetta(id, testo, campo) {
      const l = $(id);
      if (!l || !testo) return;
      l.textContent = testo;
      if (campo && campo.segnaposto) {
        const input = document.getElementById(l.getAttribute("for"));
        if (input) input.placeholder = campo.segnaposto;
      }
    }
    etichetta("#l-nome",    campi.nome    && campi.nome.etichetta,    campi.nome);
    etichetta("#l-quando",  campi.quando  && campi.quando.etichetta,  campi.quando);
    etichetta("#l-cibo",    campi.cibo    && campi.cibo.etichetta,    campi.cibo);
    etichetta("#l-galline", campi.galline && campi.galline.etichetta, campi.galline);
    etichetta("#l-piuuno",  M.piuUno);
    etichetta("#l-corte",   M.corte);

    /* --- quante galline? --- */
    function quanteGalline() {
      const n = parseInt(galline.value, 10);
      return isNaN(n) || n < 0 ? 0 : Math.min(n, 99);
    }
    function aggiornaReazione() {
      const frasi = M.reazioniGalline || [];
      if (!frasi.length) return;
      const n = quanteGalline();
      reazione.textContent = frasi[Math.min(n, frasi.length - 1)];
    }
    galline.addEventListener("input", aggiornaReazione);
    aggiornaReazione();

    /* --- il +1 apre la questione della Corte Suprema --- */
    function aggiornaCorte() {
      corteBox.hidden = !piuUno.checked;
      if (!piuUno.checked) corte.checked = false;
      corteStato.textContent = corte.checked ? (M.corteOk || "") : (M.corteInAttesa || "");
      corteStato.classList.toggle("corte__stato--ok", corte.checked);
      aggiornaLink();
    }
    piuUno.addEventListener("change", aggiornaCorte);
    corte.addEventListener("change", aggiornaCorte);

    /* --- il messaggio --- */
    function componiMessaggio() {
      const righe = [M.aperturaMessaggio || "Ciao!", ""];
      righe.push("Nome: " + nome.value.trim());
      if (quando.value.trim()) righe.push("Quando vengo: " + quando.value.trim());
      if (cibo.value.trim())   righe.push("Cosa vorrei mangiare: " + cibo.value.trim());
      righe.push("Galline al seguito: " + quanteGalline());
      righe.push(piuUno.checked
        ? "+1: sì, e la Corte Suprema ha approvato"
        : "+1: no, vengo da solo");
      return righe.join("\n");
    }

    function problema() {
      if (!nome.value.trim()) return M.nomeMancante || "Manca il nome.";
      if (piuUno.checked && !corte.checked) return M.corteInAttesa || "Manca l'approvazione.";
      return null;
    }

    /* --- i bottoni --- */
    const bottoni = [];
    CONFIG.contatti.forEach((contatto) => {
      const numero = dec(contatto._tel).replace(/\D/g, "");
      if (!numero) return;
      const a = document.createElement("a");
      a.className = "btn btn--wa";
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.dataset.numero = numero;
      a.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 01-12.6 7.3L3 20.5l1.8-5.2A8.4 8.4 0 1121 11.5z"/></svg>' +
        (M.invia || "Manda a") + " " + contatto.nome;

      a.addEventListener("click", (e) => {
        const p = problema();
        if (!p) { errore.hidden = true; return; }   // link normale, parte WhatsApp
        e.preventDefault();
        errore.textContent = p;
        errore.hidden = false;
        (nome.value.trim() ? corte : nome).focus();
      });

      bottoni.push(a);
      box.appendChild(a);
    });

    function aggiornaLink() {
      const testo = encodeURIComponent(componiMessaggio());
      const bloccato = problema() !== null;
      bottoni.forEach((a) => {
        a.href = "https://wa.me/" + a.dataset.numero + "?text=" + testo;
        a.classList.toggle("btn--bloccato", bloccato);
        a.setAttribute("aria-disabled", bloccato ? "true" : "false");
      });
      if (!bloccato) errore.hidden = true;
    }

    $("#modulo").addEventListener("input", aggiornaLink);
    $("#modulo").addEventListener("submit", (e) => e.preventDefault());
    aggiornaCorte();
  })();

  /* ---------------------------------------------------------------------
     Piccolo aiuto per costruire elementi senza innerHTML
     ------------------------------------------------------------------- */
  function el(tag, classe, testo) {
    const n = document.createElement(tag);
    if (classe) n.className = classe;
    if (testo != null) n.textContent = testo;
    return n;
  }

  /* ---------------------------------------------------------------------
     DOMANDE FREQUENTI
     ------------------------------------------------------------------- */
  (function faq() {
    const box = $("#faq-lista");
    if (!box || !Array.isArray(CONFIG.faq)) return;

    CONFIG.faq.forEach((voce) => {
      const d = document.createElement("details");
      const s = document.createElement("summary");
      s.textContent = voce.d;
      d.appendChild(s);
      d.appendChild(el("p", "faq__r", voce.r));
      box.appendChild(d);
    });
  })();

  /* ---------------------------------------------------------------------
     LE GALLINE
     Un unico posto da cui escono tutte: l'uovo di Pasqua, il modulo,
     la card della gallina e quella che passa ogni tanto per conto suo.
     ------------------------------------------------------------------- */
  const Galline = (function () {
    const conf = CONFIG.galline || {};
    let vive = 0;                 // non più di dodici alla volta, per non impallare il telefono
    const MASSIMO = 12;

    function libera(quante, tipo, ritardoBase) {
      if (menoAnimazioni || conf.attive === false) return;
      const n = Math.min(quante, MASSIMO - vive);
      for (let i = 0; i < n; i++) {
        const g = el("span", "gallina gallina--" + tipo, "🐔");
        g.setAttribute("aria-hidden", "true");

        let durata;
        if (tipo === "sbircia") {
          durata = 3.2;
          g.style.top = (15 + Math.random() * 55) + "vh";
        } else if (tipo === "passeggia") {
          durata = 7 + Math.random() * 4;
          g.style.animationDuration = durata + "s, .5s";
        } else {
          durata = 2.4 + Math.random() * 2.2;
          g.style.top = (10 + Math.random() * 70) + "vh";
          g.style.left = "0";
          g.style.animationDuration = durata + "s";
        }

        const ritardo = (ritardoBase || 0) + i * 0.18;
        if (tipo !== "passeggia") g.style.animationDelay = ritardo + "s";

        document.body.appendChild(g);
        vive++;
        setTimeout(() => { g.remove(); vive--; }, (durata + ritardo + 0.5) * 1000);
      }
    }

    return {
      corrono:    (n, ritardo) => libera(n, "corre", ritardo),
      passeggia:  ()           => libera(1, "passeggia"),
      sbircia:    ()           => libera(1, "sbircia"),
    };
  })();

  /* --- ogni tanto ne passa una, senza motivo --- */
  (function gallinaDiPassaggio() {
    const conf = CONFIG.galline || {};
    if (menoAnimazioni || conf.attive === false) return;

    const [min, max] = conf.ogniQuantiSecondi || [30, 70];

    function prossima() {
      const attesa = (min + Math.random() * (max - min)) * 1000;
      setTimeout(() => {
        // niente galline mentre la scheda è in secondo piano: non le vedrebbe nessuno
        if (!document.hidden) {
          Math.random() < 0.65 ? Galline.passeggia() : Galline.sbircia();
        }
        prossima();
      }, attesa);
    }
    prossima();
  })();

  /* --- cinque clic sul titolo e arrivano tutte insieme --- */
  (function uovoDiPasqua() {
    const titolo = $("#titolo");
    const toast = $("#toast");
    if (!titolo || !toast) return;

    let clic = 0;
    let timerToast;

    titolo.addEventListener("click", () => {
      clic++;
      if (clic < 5) return;
      clic = 0;

      const conf = CONFIG.galline || {};
      toast.textContent = conf.messaggioSegreto || "Le galline restano fuori.";
      toast.hidden = false;
      clearTimeout(timerToast);
      timerToast = setTimeout(() => { toast.hidden = true; }, 4000);

      Galline.corrono(7);
    });
  })();

  /* --- la card della gallina ne fa uscire una --- */
  (function gallinaDallaCard() {
    $$(".card").forEach((card) => {
      const nome = card.querySelector(".card__name");
      if (!nome || !/gallin/i.test(nome.textContent)) return;
      card.addEventListener("click", () => Galline.sbircia());
    });
  })();

  /* --- il modulo: quante ne dichiari, tante ne escono --- */
  (function gallineDalModulo() {
    const campo = $("#m-galline");
    if (!campo) return;
    let ultimo = 0;
    campo.addEventListener("input", () => {
      const n = Math.max(0, Math.min(parseInt(campo.value, 10) || 0, 12));
      if (n > ultimo) Galline.corrono(n - ultimo);
      ultimo = n;
    });
  })();

  /* ---------------------------------------------------------------------
     COMPARSA MENTRE SI SCORRE
     Le sezioni entrano scivolando invece di essere gia lì.
     ------------------------------------------------------------------- */
  (function comparse() {
    if (menoAnimazioni || !("IntersectionObserver" in window)) return;

    // gruppi di elementi che entrano a scalare, uno dopo l'altro
    const gruppi = [
      ".card",
      ".dont li",
      ".faq details",
      ".scatto",
      ".where__notes li",
      ".modulo .campo",
    ];

    const daAnimare = [];
    $$("main .h2, main .section__intro, .wheel-box, .where__address, .where__city, #map-link")
      .forEach((e) => daAnimare.push([e, 0]));
    gruppi.forEach((sel) => {
      $$(sel).forEach((e, i) => daAnimare.push([e, Math.min(i, 7) * 60]));
    });

    daAnimare.forEach(([e, ritardo]) => {
      e.classList.add("appare");
      e.style.setProperty("--ritardo", ritardo + "ms");
    });

    const osservatore = new IntersectionObserver((voci) => {
      voci.forEach((v) => {
        if (!v.isIntersecting) return;
        v.target.classList.add("appare--visibile");
        osservatore.unobserve(v.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });

    daAnimare.forEach(([e]) => osservatore.observe(e));

    // Rete di sicurezza: se dopo qualche secondo non si e mostrato NIENTE,
    // vuol dire che l'osservatore non sta funzionando. In quel caso meglio
    // rinunciare all'effetto che lasciare la pagina vuota.
    setTimeout(() => {
      if (document.querySelector(".appare--visibile")) return;
      daAnimare.forEach(([e]) => {
        e.style.transitionDuration = "0ms";
        e.classList.add("appare--visibile");
      });
    }, 2500);
  })();

  /* ---------------------------------------------------------------------
     Le sezioni vengono costruite da JavaScript: se qualcuno apre il sito
     con un link tipo .../#faq, il browser ha già saltato prima che il
     contenuto esistesse. Riportiamo la pagina al punto giusto.
     ------------------------------------------------------------------- */
  if (location.hash) {
    const bersaglio = document.getElementById(location.hash.slice(1));
    if (bersaglio) {
      const vai = () => bersaglio.scrollIntoView({ behavior: "auto", block: "start" });
      vai();                        // subito, ora che le sezioni esistono
      requestAnimationFrame(vai);   // e di nuovo dopo il primo disegno
    }
  }

})();
