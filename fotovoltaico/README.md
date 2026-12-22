# ☀️ Flussi del fotovoltaico · card per Home Assistant

<p align="center"><img src="ha-card-fotovoltaico.gif" width="460" alt="Flussi del fotovoltaico: card animata"></p>

**Dove va l'energia del tuo sole?** Sole, casa, batteria e rete collegati da flussi animati che corrono più veloci quando passa più energia.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| ☀️ | **Flussi animati** | La direzione cambia da sola |
| 🏠 | **Autosufficienza** | Quanta energia non stai comprando adesso |
| 🔋 | **Batteria** | Percentuale e potenza, se ce l'hai |
| 💶 | **Vendi o compri** | Lo capisci a colpo d'occhio |
| 🔄 | **kW o W** | Li riconosce da sola |

## 🧰 Cosa serve

- **Home Assistant**
- Un **impianto fotovoltaico** già collegato a Home Assistant

ℹ️ La card legge soltanto i dati: non cambia nessuna impostazione dell'inverter.

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-fotovoltaico.js](./ha-card-fotovoltaico.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-fotovoltaico.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-fotovoltaico
nome: Fotovoltaico
sole: sensor.produzione_fv_potenza
casa: sensor.consumo_casa_potenza
rete: sensor.rete_potenza                  # + compri, - vendi
inverti_rete: false                        # metti true se è al contrario
batteria: sensor.batteria_percentuale      # facoltativo
batteria_potenza: sensor.batteria_potenza  # facoltativo: + si scarica, - si carica
inverti_batteria: false                    # metti true se è al contrario
oggi: sensor.produzione_fv_oggi            # facoltativo: kWh di oggi
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Ti avvisa quando vendi più di 1500 W per 10 minuti. Vale se il sensore è in watt e il segno meno significa "vendo".

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

Al posto di `notify.notify` puoi mettere il tuo telefono, per esempio `notify.mobile_app_iphone_di_mario`.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-fotovoltaico`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Dice che vendo quando compro.** Metti `inverti_rete: true`.

**La batteria va al contrario.** Metti `inverti_batteria: true`.

**Non ho la batteria.** Togli le righe della batteria: il cerchio sparisce.

**I conti non tornano al watt.** I sensori si aggiornano in momenti diversi: piccole differenze sono normali.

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
