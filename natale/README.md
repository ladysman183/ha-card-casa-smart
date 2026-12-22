# 🎄 Albero di Natale smart · card per Home Assistant

<p align="center"><img src="ha-card-natale.gif" width="460" alt="Albero di Natale smart: card animata"></p>

**L'albero si accende con un tocco, anche sulla dashboard.** Le lucine lampeggiano, la stella brilla, nevica, e intanto vedi quanto consuma e quanti giorni mancano a Natale.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🎄 | **Albero animato** | Spento è buio, acceso si illumina davvero |
| 👆 | **Un tocco** | Accendi e spegni dalla card |
| ✨ | **Altre luci** | Balcone, presepe, giardino: un pulsante per ognuna |
| ⚡ | **Consumo** | I watt in tempo reale, se la presa li misura |
| 📅 | **Conto alla rovescia** | Giorni a Natale, calcolati da soli ogni anno |

## 🧰 Cosa serve

- **Home Assistant**
- Una **presa smart** per l'albero, meglio se misura i consumi → [cerca presa smart su Amazon](https://www.amazon.it/s?k=presa+smart+zigbee+misura+consumi&tag=ladysman183-21)

⚠️ Usa luci e prese adatte, da esterno se stanno fuori, e non lasciare acceso l'albero quando esci.

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-natale.js](./ha-card-natale.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-natale.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-natale
nome: Natale smart
albero: switch.presa_albero            # la presa dell'albero
potenza: sensor.presa_albero_potenza   # facoltativo: i watt
luci:                                  # facoltativo: altre luci
  - entity: switch.luci_balcone
    nome: Balcone
  - entity: light.presepe
    nome: Presepe
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Accende l'albero al tramonto e lo spegne alle 23:30.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione_1.yaml](./automazione_1.yaml)** e poi, in una seconda automazione, **[automazione_2.yaml](./automazione_2.yaml)**, cambia i nomi con i tuoi e salva.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-natale`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Il consumo non compare.** La riga `potenza:` manca oppure la presa non misura i watt. La card funziona lo stesso.

**Posso usarla dopo le feste?** Sì: dal 26 dicembre al 6 gennaio scrive "Buone feste", poi ricomincia il conto alla rovescia.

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
