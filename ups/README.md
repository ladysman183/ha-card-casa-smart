# 🔌 Gruppo di continuità (UPS) · card per Home Assistant

<p align="center"><img src="ha-card-ups.gif" width="460" alt="Gruppo di continuità (UPS): card animata"></p>

**Salta la corrente: quanti minuti ti restano?** La batteria dell'UPS si svuota in diretta sulla dashboard, con autonomia, carico e tensione.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🌊 | **Batteria animata** | Il livello scende e sale come un liquido |
| ⚡ | **Rete → UPS → Server** | Vedi da dove arriva la corrente |
| ⏳ | **Autonomia** | Minuti rimasti stimati dall'UPS |
| 🚨 | **Colori** | Azzurro, giallo e rosso quando sta per finire |
| 🔌 | **Carico** | Percentuale e watt stimati |

## 🧰 Cosa serve

- **Home Assistant**
- Un **UPS con porta USB** compatibile con [NUT](https://networkupstools.org/) e l'integrazione [Network UPS Tools](https://www.home-assistant.io/integrations/nut/) → [cerca UPS con USB su Amazon](https://www.amazon.it/s?k=gruppo+di+continuità+UPS+USB&tag=ladysman183-21)

ℹ️ La card mostra lo stato, **non spegne il server**. Per lo spegnimento automatico va configurato NUT.

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-ups.js](./ha-card-ups.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-ups.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-ups
nome: Gruppo di continuità
dispositivo: Server                       # cosa protegge
stato: sensor.ups_status_data             # OL, OB, LB...
batteria: sensor.ups_battery_charge       # percentuale
autonomia: sensor.ups_battery_runtime     # facoltativo
carico: sensor.ups_load                   # facoltativo
tensione: sensor.ups_input_voltage        # facoltativo
watt_massimi: 900                         # facoltativo: i watt scritti sull'UPS
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Ti avvisa quando salta la corrente e quando torna. Perché il messaggio parta, anche il router deve essere collegato all'UPS.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

Al posto di `notify.notify` puoi mettere il tuo telefono, per esempio `notify.mobile_app_iphone_di_mario`.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-ups`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**Non trovo `status_data`.** Nell'integrazione NUT alcuni sensori sono disattivati: apri il dispositivo, cerca tra le entità nascoste e attiva quello dei dati di stato.

**Autonomia vuota.** Non tutti gli UPS la comunicano. La card mostra un trattino.

**I watt sono precisi?** Sono una stima: percentuale di carico × `watt_massimi`.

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
