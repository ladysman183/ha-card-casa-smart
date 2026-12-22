# 🤖 Robot lavapavimenti · card per Home Assistant

<p align="center"><img src="ha-card-robot.gif" width="460" alt="Robot lavapavimenti: card animata"></p>

**Il robot gira sulla dashboard e lo comandi con un tocco.** Batteria, metri quadri, stazione e pezzi di ricambio in una sola card.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🤖 | **Robot animato** | Pulisce, va in pausa e torna alla base |
| 🎮 | **Comandi** | Avvia, pausa, stop, base e trova |
| 🧺 | **Stazione** | Svuota cestino, lava e asciuga il mocio |
| 🧽 | **Ricambi** | Spazzole, filtro e mocio con anello colorato |
| ✋ | **Doppio tocco** | Conferma prima di azzerare o avviare la stazione |

## 🧰 Cosa serve

- **Home Assistant**
- Un **robot aspirapolvere o lavapavimenti** già in Home Assistant (Xiaomi, Roborock, Dreame, Ecovacs...) → [cerca ricambi per robot su Amazon](https://www.amazon.it/s?k=ricambi+robot+lavapavimenti&tag=ladysman183-21)

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-robot.js](./ha-card-robot.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-robot.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-robot
nome: Robot lavapavimenti
robot: vacuum.robot
batteria: sensor.robot_batteria          # facoltativo
area: sensor.robot_area_pulita           # facoltativo: metri quadri
tempo: sensor.robot_tempo_pulizia        # facoltativo: minuti
trova: button.robot_play_sound           # facoltativo: se "Trova" non funziona
stazione:                                # facoltativo: i pulsanti del tuo robot
  - entity: button.robot_svuota_cestino
    nome: Svuota cestino
    icona: "🗑️"
  - entity: button.robot_lava_mocio
    nome: Lava mocio
    icona: "💧"
  - entity: button.robot_asciuga_mocio
    nome: Asciuga mocio
    icona: "🌬️"
consumabili:                             # facoltativo: percentuale rimasta
  - entity: sensor.robot_spazzola_principale
    nome: Spazzola
    azzera: button.robot_azzera_spazzola # facoltativo: riporta al 100%
  - entity: sensor.robot_spazzola_laterale
    nome: Laterale
  - entity: sensor.robot_filtro
    nome: Filtro
  - entity: sensor.robot_mocio
    nome: Mocio
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Ti scrive quando il robot si blocca e quando torna alla base.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

Al posto di `notify.notify` puoi mettere il tuo telefono, per esempio `notify.mobile_app_iphone_di_mario`.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-robot`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Il robot sulla card segue la mappa vera?** No: il percorso è un'animazione. Mostra lo **stato** vero (pulisce, pausa, torna, base, errore), non la posizione.

**Il pulsante "Trova" non fa niente.** Alcuni robot non lo supportano così: usa `trova:` con il pulsante della tua integrazione.

**Un ricambio mostra un trattino.** Il sensore non esiste o non è in percentuale.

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
