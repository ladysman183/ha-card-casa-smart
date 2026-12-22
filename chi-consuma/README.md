# ⚡ Chi consuma adesso? · card per Home Assistant

<p align="center"><img src="ha-card-chi-consuma.gif" width="460" alt="Chi consuma adesso?: card animata"></p>

**La classifica in diretta di chi ti fa salire la bolletta.** Accendi il forno e lo vedi salire in cima. In più scopri i consumi che nessuna presa sta misurando.

Un solo file, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 🏆 | **Classifica dal vivo** | Chi consuma di più sale in cima, con animazione |
| 💶 | **In euro** | Quanto spendi all'ora e quanto sarebbe in 24 ore |
| ❓ | **Consumi nascosti** | Differenza tra contatore e somma delle prese |
| 🚦 | **Colori** | Verde, giallo e rosso in base al consumo |
| 👆 | **Tocca** | Apre lo storico del dispositivo |

## 🧰 Cosa serve

- **Home Assistant**
- **Prese o moduli che misurano i watt** e, se ce l'hai, un misuratore generale → [cerca prese con misura consumi su Amazon](https://www.amazon.it/s?k=presa+smart+zigbee+misura+consumi&tag=ladysman183-21)

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-chi-consuma.js](./ha-card-chi-consuma.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-chi-consuma.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-chi-consuma
nome: Chi consuma adesso?
totale: sensor.consumo_casa_potenza   # facoltativo: il misuratore generale
tariffa: 0.25                         # euro per kWh, guarda la tua bolletta
massimo: 3000                         # potenza del tuo contratto, in watt
righe: 6                              # quanti dispositivi mostrare
dispositivi:
  - entity: sensor.presa_frigo_potenza
    nome: Frigorifero
    icona: "🧊"
  - entity: sensor.presa_lavatrice_potenza
    nome: Lavatrice
    icona: "🧺"
  - entity: sensor.presa_tv_potenza
    nome: TV
    icona: "📺"
```

3. Cambia i nomi dei sensori con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Aggiungi `sfondo: trasparente` se vuoi lo sfondo della tua dashboard.

### 3️⃣ L'automazione (facoltativa)
Ti avvisa quando superi 2800 W per un minuto, prima che salti il contatore. Se il tuo sensore è in kW scrivi `above: 2.8`.

1. **Impostazioni → Automazioni → Crea automazione → Crea nuova automazione**.
2. Menu ⋮ in alto a destra → **Modifica in YAML**.
3. Incolla **[automazione.yaml](./automazione.yaml)**, cambia i nomi con i tuoi e salva.

Al posto di `notify.notify` puoi mettere il tuo telefono, per esempio `notify.mobile_app_iphone_di_mario`.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-chi-consuma`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**"Altro (non misurato)" è molto alto.** Vuol dire che c'è qualcosa acceso senza presa smart: luci, forno, boiler, pompe. È proprio quello che la card ti aiuta a trovare.

**Un dispositivo non compare.** Consuma meno di 5 W. Aggiungi `soglia: 0` per vedere tutti quelli sopra lo zero.

**Gli euro sono precisi?** Sono una stima: watt × tariffa. Mancano i costi fissi della bolletta.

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
