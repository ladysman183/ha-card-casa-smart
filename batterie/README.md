# 🔋 Batterie dei sensori · card per Home Assistant

<p align="center"><img src="ha-card-batterie.gif" width="460" alt="Batterie dei sensori: card animata"></p>

**Mai più un sensore morto senza saperlo.** La card trova da sola tutte le batterie, mette in cima le più scariche e diventa rossa quando una è da cambiare.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🔎 | **Le trova da sola** | Nessun elenco da scrivere |
| 📉 | **Ordine automatico** | Le più scariche sempre in cima |
| 🚦 | **Colori** | Verde, giallo e rosso |
| 👻 | **Non rispondono** | Conta i sensori spariti |
| 👆 | **Tocca** | Apre lo storico della batteria |

## 🧰 Cosa serve

- **Home Assistant**
- **Sensori a batteria** già in Home Assistant (Zigbee, Wi-Fi, Bluetooth...) → [cerca pile di scorta su Amazon](https://www.amazon.it/s?k=batterie+CR2032+CR2450&tag=ladysman183-21)

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-batterie.js](./ha-card-batterie.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-batterie.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-batterie
nome: Batterie sensori
soglia: 20        # sotto questa percentuale è da cambiare
righe: 6          # quante mostrarne
escludi:          # facoltativo: quelle che non ti interessano
  - sensor.telefono_battery_level
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Ogni sera alle 19 ti scrive quali batterie sono sotto il 20%. Se è tutto a posto non ti disturba.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

Al posto di `notify.notify` puoi mettere il tuo telefono, per esempio `notify.mobile_app_iphone_di_mario`.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-batterie`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Manca un sensore.** La card cerca i sensori di tipo "batteria" in percentuale. Se il tuo è diverso, scrivi tu l'elenco con `entita:`.

**Compaiono telefono e tablet.** Mettili sotto `escludi:`.

**La percentuale resta ferma per mesi.** Molti sensori la mandano di rado: è normale.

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
