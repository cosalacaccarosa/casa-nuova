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

    function unita(n, singolare, plurale) {
      return '<div class="cd-unit"><span class="cd-unit__n">' + n +
             '</span><span class="cd-unit__l">' + (n === 1 ? singolare : plurale) + "</span></div>";
    }

    function tick() {
      const diff = target - new Date();

      if (diff > 0) {
        const s = Math.floor(diff / 1000);
        grid.innerHTML =
          unita(Math.floor(s / 86400),      "giorno", "giorni") +
          unita(Math.floor(s / 3600) % 24,  "ora",    "ore") +
          unita(Math.floor(s / 60) % 60,    "minuto", "minuti") +
          unita(s % 60,                     "secondo","secondi");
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

        bottone.disabled = false;
        bottone.textContent = "Gira di nuovo";
        inCorso = false;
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
      const li = document.createElement("li");
      li.innerHTML =
        '<span class="dont__t">' + voce.titolo + "</span>" +
        '<span class="dont__n">' + voce.nota + "</span>";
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
        .filter((riga) => riga && riga.indexOf("[DA COMPLETARE]") === -1)
        .forEach((riga) => {
          const li = document.createElement("li");
          li.textContent = riga;
          note.appendChild(li);
        });
    }
  })();

  /* ---------------------------------------------------------------------
     GALLERIA + LIGHTBOX
     ------------------------------------------------------------------- */
  (function galleria() {
    const lista = $("#gallery");
    if (!lista || !Array.isArray(CONFIG.foto)) return;

    const box = $("#lightbox");
    const img = $("#lightbox-img");
    const cap = $("#lightbox-cap");

    function apri(src, testo) {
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
    }

    $("#lightbox-close").addEventListener("click", chiudi);
    box.addEventListener("click", (e) => { if (e.target === box) chiudi(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !box.hidden) chiudi(); });

    CONFIG.foto.forEach((foto) => {
      const li = document.createElement("li");

      if (foto.file) {
        li.className = "shot shot--photo";
        li.tabIndex = 0;
        li.setAttribute("role", "button");
        const src = "assets/foto/" + foto.file;
        const el = document.createElement("img");
        el.src = src;
        el.alt = foto.didascalia || "";
        el.loading = "lazy";
        // se il file non esiste, torna al segnaposto invece di mostrare l'icona rotta
        el.addEventListener("error", () => {
          li.className = "shot";
          li.removeAttribute("role");
          li.removeAttribute("tabindex");
          li.innerHTML =
            '<span class="shot__emoji" aria-hidden="true">' + (foto.emoji || "📷") + "</span>" +
            '<span class="shot__cap">' + (foto.didascalia || "") + "</span>";
        });
        li.appendChild(el);
        const c = document.createElement("span");
        c.className = "shot__cap";
        c.textContent = foto.didascalia || "";
        li.appendChild(c);

        li.addEventListener("click", () => apri(src, foto.didascalia));
        li.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apri(src, foto.didascalia); }
        });
      } else {
        li.className = "shot";
        li.innerHTML =
          '<span class="shot__emoji" aria-hidden="true">' + (foto.emoji || "📷") + "</span>" +
          '<span class="shot__cap">' + (foto.didascalia || "") + "</span>";
      }

      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     BOTTONI WHATSAPP
     ------------------------------------------------------------------- */
  (function scrivici() {
    const box = $("#rsvp");
    if (!box || !Array.isArray(CONFIG.contatti)) return;

    const testo = encodeURIComponent(CONFIG.messaggioWhatsapp || "Ciao!");

    CONFIG.contatti.forEach((contatto) => {
      const numero = dec(contatto._tel).replace(/\D/g, "");
      if (!numero) return;
      const a = document.createElement("a");
      a.className = "btn btn--wa";
      a.href = "https://wa.me/" + numero + "?text=" + testo;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.4 8.4 0 01-12.6 7.3L3 20.5l1.8-5.2A8.4 8.4 0 1121 11.5z"/></svg>' +
        "Scrivi a " + contatto.nome;
      box.appendChild(a);
    });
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
     LA NOSTRA STORIA — la timeline
     ------------------------------------------------------------------- */
  (function storia() {
    const lista = $("#timeline");
    if (!lista || !Array.isArray(CONFIG.storia)) return;

    CONFIG.storia.forEach((tappa) => {
      const li = el("li", "tappa");
      li.appendChild(el("span", "tappa__quando", tappa.quando));
      li.appendChild(el("h3", "tappa__titolo", tappa.titolo));
      li.appendChild(el("p", "tappa__testo", tappa.testo));
      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     I DUE INQUILINI
     ------------------------------------------------------------------- */
  (function inquilini() {
    const box = $("#inquilini-lista");
    if (!box || !Array.isArray(CONFIG.inquilini)) return;

    CONFIG.inquilini.forEach((p) => {
      const card = el("article", "inquilino");

      const testa = el("div", "inquilino__testa");
      const emoji = el("span", "inquilino__emoji", p.emoji);
      emoji.setAttribute("aria-hidden", "true");
      testa.appendChild(emoji);
      const chi = el("div");
      chi.appendChild(el("h3", "inquilino__nome", p.nome));
      chi.appendChild(el("p", "inquilino__ruolo", p.ruolo));
      testa.appendChild(chi);
      card.appendChild(testa);

      card.appendChild(el("p", "inquilino__quando", p.quando));
      card.appendChild(el("span", "inquilino__super", "Superpotere: " + p.superpotere));
      card.appendChild(el("p", "inquilino__avviso", p.avvertenza));

      const voci = el("ul", "inquilino__voci");
      (p.voci || []).forEach((v) => {
        const li = el("li");
        li.appendChild(el("span", null, v.etichetta));
        li.appendChild(el("span", null, v.valore));
        voci.appendChild(li);
      });
      card.appendChild(voci);

      box.appendChild(card);
    });
  })();

  /* ---------------------------------------------------------------------
     CHI FA COSA — le barre divise a metà (o quasi)
     ------------------------------------------------------------------- */
  (function chiFaCosa() {
    const lista = $("#split");
    if (!lista || !Array.isArray(CONFIG.chiFaCosa)) return;

    const lei = CONFIG.lei || "Lei";
    const lui = CONFIG.lui || "Lui";

    CONFIG.chiFaCosa.forEach((riga) => {
      const li = el("li", riga.lei === 0 || riga.lui === 0 ? "split--speciale" : null);

      const testa = el("div", "split__testa");
      testa.appendChild(el("span", "split__cosa", riga.cosa));

      const parti = [];
      if (riga.lei > 0) parti.push(lei + " " + riga.lei + "%");
      if (riga.lui > 0) parti.push(lui + " " + riga.lui + "%");
      testa.appendChild(el("span", "split__quote", parti.join(" · ")));
      li.appendChild(testa);

      const barra = el("div", "split__barra");
      barra.setAttribute("role", "img");
      barra.setAttribute("aria-label", riga.cosa + ": " + parti.join(", "));
      const a = el("div", "split__lei");
      a.style.width = riga.lei + "%";
      const b = el("div", "split__lui");
      b.style.width = riga.lui + "%";
      barra.appendChild(a);
      barra.appendChild(b);
      li.appendChild(barra);

      if (riga.nota) li.appendChild(el("p", "split__nota", riga.nota));

      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     LA CASA IN NUMERI
     ------------------------------------------------------------------- */
  (function numeri() {
    const lista = $("#numeri-lista");
    if (!lista || !Array.isArray(CONFIG.casa)) return;

    CONFIG.casa.forEach((voce) => {
      const li = el("li", "numero");
      const e = el("span", "numero__emoji", voce.emoji);
      e.setAttribute("aria-hidden", "true");
      li.appendChild(e);
      li.appendChild(el("span", "numero__n", voce.numero));
      li.appendChild(el("span", "numero__l", voce.etichetta));
      lista.appendChild(li);
    });
  })();

  /* ---------------------------------------------------------------------
     SCOMMESSE APERTE
     ------------------------------------------------------------------- */
  (function scommesse() {
    const lista = $("#bets");
    if (!lista || !Array.isArray(CONFIG.scommesse)) return;

    CONFIG.scommesse.forEach((s) => {
      const li = el("li", "bet");
      li.appendChild(el("span", "bet__evento", s.evento));
      const q = el("span", "bet__quota", s.quota);
      q.setAttribute("aria-label", "quota " + s.quota);
      li.appendChild(q);
      li.appendChild(el("span", "bet__nota", s.nota));
      lista.appendChild(li);
    });
  })();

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
     UOVO DI PASQUA — cinque clic sul titolo e arrivano loro
     ------------------------------------------------------------------- */
  (function galline() {
    const titolo = $("#titolo");
    const toast = $("#toast");
    if (!titolo || !toast) return;

    let clic = 0;
    let timerToast;

    titolo.addEventListener("click", () => {
      clic++;
      if (clic < 5) return;
      clic = 0;

      toast.textContent = "Le galline restano fuori. È la regola numero uno.";
      toast.hidden = false;
      clearTimeout(timerToast);
      timerToast = setTimeout(() => { toast.hidden = true; }, 4000);

      if (menoAnimazioni) return;

      for (let i = 0; i < 7; i++) {
        const g = el("span", "gallina", "🐔");
        g.setAttribute("aria-hidden", "true");
        g.style.top = (10 + Math.random() * 70) + "vh";
        g.style.left = "0";
        const durata = 2.4 + Math.random() * 2.2;
        g.style.animationDuration = durata + "s";
        g.style.animationDelay = (i * 0.18) + "s";
        document.body.appendChild(g);
        setTimeout(() => g.remove(), (durata + i * 0.18 + 0.4) * 1000);
      }
    });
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
