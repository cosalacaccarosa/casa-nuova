# 🏡 Milena & Sasà — casa nuova

Sito-invito statico per annunciare la convivenza. Niente framework, niente
build, niente dipendenze: si apre con doppio clic su `index.html` e funziona.

## Cosa contiene

| Sezione | Cosa fa |
|---|---|
| **Countdown** | Conta i giorni al 4 settembre 2026. Passata la data si trasforma da solo in *"conviviamo da X giorni"*. |
| **Cosa porto?** | 8 card cliccabili. Ogni tocco rivela una frase diversa (3 per oggetto). |
| **Ruota della fortuna** | Per gli indecisi: gira e il destino sceglie. |
| **Cosa non portare** | Lista ironica. |
| **Dove siamo** | Indirizzo + bottone Google Maps. |
| **Galleria** | Griglia foto con lightbox. |
| **Fatecelo sapere** | Due bottoni WhatsApp con messaggio precompilato. |

## ✏️ Come modificare i testi

**Tutto sta in un solo file: [`js/config.js`](js/config.js).**

Apri quel file con un editor di testo, cambia quello che c'è tra virgolette e
salva. Ricarica la pagina nel browser e vedi il risultato. Non serve altro.

Regole d'oro:
- non cancellare virgole, parentesi e virgolette
- se aggiungi una voce a una lista, copia una riga esistente e modificala

### Aggiungere le foto

1. Copia i file dentro `assets/foto/`
2. In `js/config.js`, nella sezione `foto`, scrivi il nome del file:

```js
{ file: "cucina.jpg", didascalia: "La cucina, finalmente", emoji: "🍳" },
```

Se un file non esiste, al suo posto resta il segnaposto colorato: la pagina
non si rompe mai.

### Completare le indicazioni

In `js/config.js` cerca `comeArrivare` e sostituisci i `[DA COMPLETARE]`.
**Le righe che contengono ancora `[DA COMPLETARE]` non vengono mostrate ai
visitatori**, quindi il sito è già pubblicabile così com'è.

## 🔒 Privacy

GitHub Pages è pubblico, quindi il sito ha alcune protezioni di base:

- **indirizzo e numeri di telefono non sono in chiaro** nell'HTML: sono
  codificati in base64 dentro `config.js` e ricomposti dal browser. Questo
  ferma i bot che raccolgono numeri e indirizzi, non una persona determinata.
- **`noindex` + `robots.txt`**: il sito non finisce su Google.

Per cambiare un dato protetto: apri la console del browser (`Cmd+Option+J`),
scrivi `btoa("il tuo testo")`, e incolla il risultato in `config.js`.

Se vuoi che il sito sia trovabile su Google, cancella il tag `robots` in
`index.html` e il file `robots.txt`.

## 🚀 Pubblicare su GitHub Pages

```bash
gh repo create casa-nuova --public --source=. --push
```

Poi su GitHub: **Settings → Pages → Source: Deploy from a branch → `main` / `root`**.

Dopo un paio di minuti il sito è online su
`https://TUO-UTENTE.github.io/casa-nuova/`.

Per aggiornarlo dopo una modifica:

```bash
git add -A && git commit -m "Aggiorno i testi" && git push
```

## 🧪 Provarlo in locale

Basta il doppio clic su `index.html`. In alternativa:

```bash
python3 -m http.server 8000
```

e apri `http://localhost:8000`.

## Modificare i testi

Tutti i testi del sito sono raccolti in [TESTI.md](TESTI.md), rigenerabile con:

```bash
node strumenti/genera-testi.js
```
