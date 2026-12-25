# 🌇 Tapparelle: facciata al tramonto · card per Home Assistant

<p align="center"><img src="ha-card-tapparelle-tramonto.gif" width="460" alt="Tapparelle: facciata al tramonto: card animata"></p>

**La tua casa al tramonto, con le finestre che si aprono davvero.** Apri, fermi e chiudi le tapparelle, una per una o tutte insieme.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*Le immagini mostrano la card vera con valori di esempio.*

<p align="center"><img src="completa.jpg" width="380" alt="La card completa con i comandi"></p>

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🌇 | **Disegno animato** | Ogni tapparella si muove per conto suo |
| ▲■▼ | **Comandi singoli** | Apri, ferma e chiudi ogni finestra |
| 🏠 | **Apri tutto, Chiudi tutto, Ferma** | Con un tocco solo |
| ☾ | **Notte** | Chiude solo quelle che scegli tu, per esempio le camere |
| 🔒 | **Esclusioni** | Una finestra può restare fuori da "Chiudi tutto" |
| 🧠 | **Anche senza posizione** | Se il motore non la comunica, ricorda l'ultimo comando |

Funziona con un massimo di **12 tapparelle** e anche con tende e veneziane, purché in Home Assistant siano entità `cover.`

## 🧰 Cosa serve

- **Home Assistant**
- Tapparelle motorizzate già comandate da Home Assistant → [cerca moduli per tapparelle su Amazon](https://www.amazon.it/s?k=modulo+smart+tapparelle+zigbee&tag=ladysman183-21)

⚠️ Prima di chiudere tutto a distanza controlla che non ci sia nessuno sul balcone. I collegamenti elettrici falli fare a un elettricista.

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-tapparelle-tramonto.js](./ha-card-tapparelle-tramonto.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-tapparelle-tramonto.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-tapparelle-tramonto
nome: Tapparelle
tapparelle:
  - entity: cover.camera          # cambia con le tue
    nome: Camera
    notte: true                   # si chiude con il tasto Notte
  - entity: cover.bagno
    nome: Bagno
    notte: true
  - entity: cover.cucina
    nome: Cucina
    escludi_chiudi: true          # "Chiudi tutto" la lascia com'è
  - entity: cover.salotto
    nome: Salotto
```

3. Cambia i nomi con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**, cercando `cover.`) e salva.

> 💡 Vuoi solo il disegno e i 4 tasti grandi? Aggiungi `elenco: false`.

### 3️⃣ L'automazione (facoltativa)
Chiude le tapparelle mezz'ora dopo il tramonto.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-tapparelle-tramonto`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Leggo "Da usare" con il punto di domanda.** Il motore non dice se è aperto o chiuso. Dai un comando dalla card: da lì in poi se lo ricorda, su quel telefono o computer.

**Ho già un sensore che sa se è aperta.** Aggiungi `stato: sensor.mia_tapparella` sotto quella finestra. Capisce aperta, chiusa, a metà, on e off.

**La card dice aperta, ma l'ho chiusa a mano.** Se il motore non comunica la posizione, la card conosce solo i comandi dati da lei.

**Ho aggiornato il file ma vedo la versione vecchia.** Nella risorsa cambia `?v=1` in `?v=2`.

---

## 🔗 Altri progetti
- 📚 **[Tutte le card di questa raccolta](../README.md)**
- 🔥 [Card animate: pompa di calore, caldaia, piano cottura](https://github.com/ladysman183/ha-card-animate)
- 🌡️ [Card temperature](https://github.com/ladysman183/ha-card-temperature)
- 📬 [Cassetta della posta smart](https://github.com/ladysman183/ha-card-posta)
- 📆 [Calendario e promemoria](https://github.com/ladysman183/ha-calendario-promemoria)
- 🗑️ [Raccolta differenziata](https://github.com/ladysman183/ha-card-spazzatura)
- 💧 [Contatore acqua smart](https://github.com/ladysman183/contatore-acqua-smart)

---

💬 **Domande?** Apri una Issue oppure scrivimi su TikTok e YouTube: **Ladysman183** · [Tutti i link](https://linktr.ee/ladysman183)

📄 Licenza MIT: puoi usarla, modificarla e condividerla liberamente.

<sub>Il link Amazon è affiliato: in qualità di Affiliato Amazon ricevo un guadagno dagli acquisti idonei, a te non costa nulla in più.</sub>
