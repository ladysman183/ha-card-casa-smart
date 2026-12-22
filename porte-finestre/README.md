# 🪟 Porte e finestre · card per Home Assistant

<p align="center"><img src="ha-card-porte-finestre.gif" width="460" alt="Porte e finestre: card animata"></p>

**Hai chiuso tutto prima di uscire?** Ogni porta e finestra si apre davvero anche sulla card, con il tempo da quanto è aperta.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🪟 | **Si aprono sulla card** | Animazione 3D per porte e finestre |
| 🔢 | **Quante aperte** | Numero e nomi in evidenza |
| ⏱️ | **Da quanto** | Minuti, ore o giorni |
| 🛡️ | **Tutto chiuso** | La card diventa verde |
| 👻 | **Sensori assenti** | Non dice mai "chiuso" se un sensore non risponde |

## 🧰 Cosa serve

- **Home Assistant**
- Un **sensore porta/finestra** per ogni apertura → [cerca sensori porta/finestra su Amazon](https://www.amazon.it/s?k=sensore+porta+finestra+zigbee&tag=ladysman183-21)

ℹ️ È una card informativa: non sostituisce un vero sistema di allarme.

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-porte-finestre.js](./ha-card-porte-finestre.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-porte-finestre.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-porte-finestre
nome: Porte e finestre
aperture:
  - entity: binary_sensor.porta_ingresso
    nome: Ingresso
    tipo: porta
  - entity: binary_sensor.finestra_cucina
    nome: Cucina
  - entity: binary_sensor.finestra_bagno
    nome: Bagno
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Quando non c'è più nessuno in casa ti scrive cosa è rimasto aperto. Serve l'app di Home Assistant con la posizione attiva.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

Al posto di `notify.notify` puoi mettere il tuo telefono, per esempio `notify.mobile_app_iphone_di_mario`.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-porte-finestre`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Una finestra è grigia.** Il sensore non risponde: controlla la batteria o la distanza.

**Dice aperta quando è chiusa.** Il magnete è troppo lontano dal sensore, oppure è montato al contrario.

**Il tempo è ripartito da zero.** Succede dopo un riavvio di Home Assistant.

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
