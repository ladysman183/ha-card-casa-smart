# 🪟 Bagno: apro la finestra? · card per Home Assistant

<p align="center"><img src="ha-card-bagno.gif" width="460" alt="Bagno, apro la finestra: card animata"></p>

**Dopo la doccia conviene aprire? Te lo dice la card, con i minuti giusti.** Confronta quanta acqua c'è davvero nell'aria del bagno e in quella fuori.

Un solo file per la card, **nessun altro componente da installare**. Gratis e in italiano. 🇮🇹

> ⭐ **Ti piace? Lascia una stella in alto a destra!** Mi aiuta a pubblicarne altre, sempre gratis.

*La GIF mostra la card vera con valori di esempio.*

---

## ✨ Cosa fa

| | | |
|---|---|---|
| 💧 | **Pesa l'acqua nell'aria** | In grammi per metro cubo, dentro e fuori |
| ⏱️ | **Ti dice i minuti** | Da 5 a 15, secondo umidità e freddo |
| 🪟 | **Finestra animata** | Si apre e fa entrare l'aria |
| ▶️ | **Arieggia con un tocco** | Spegne il termostato, conta il tempo, lo riaccende com'era |
| 🔔 | **Avviso** | Ti ricorda di chiudere la finestra |
| 🚿 | **Capisce la doccia** | Con un sensore di presenza aspetta che finisci |

**Perché non basta la percentuale?** L'aria fredda contiene meno acqua: anche con il 75% di umidità fuori, d'inverno aprire asciuga il bagno. La card fa questo conto per te.

## 🧰 Cosa serve

- **Home Assistant**
- Un **termostato del bagno che dia temperatura e umidità** (Tado, Netatmo…), oppure un sensore → [cerca sensori temperatura e umidità su Amazon](https://www.amazon.it/s?k=sensore+temperatura+umidità+zigbee&tag=ladysman183-21)
- **Temperatura e umidità esterne**, da un sensore o da un servizio meteo

ℹ️ I minuti sono una stima: dipendono anche da quanto è grande il bagno e da quanto apri.

---

## 🚀 Installazione passo passo

### 1️⃣ Il file della card
1. Scarica **[ha-card-bagno.js](./ha-card-bagno.js)** (aprilo e premi l'icona di download).
2. Con **File editor** o **Studio Code Server** mettilo in `/config/www/`. Se la cartella `www` non esiste, creala e riavvia Home Assistant.
3. Vai in **Impostazioni → Dashboard → ⋮ → Risorse → Aggiungi risorsa**.
4. URL: `/local/ha-card-bagno.js?v=1` · Tipo: **Modulo JavaScript** → **Crea**.
5. Ricarica la pagina con **Cmd/Ctrl + Shift + R**.

### 2️⃣ Il pulsante Arieggia (facoltativo)
Crea il conto alla rovescia, lo script e l'avviso. Se non ti serve, salta questo passo e aggiungi `script: ''` alla card.

1. Apri **configuration.yaml** e controlla che ci siano queste righe. Se `homeassistant:` c'è già, aggiungi solo la seconda:

```yaml
homeassistant:
  packages: !include_dir_named packages
```

2. Crea la cartella `/config/packages/` e dentro il file `bagno_finestra.yaml`.
3. Incolla tutto **[package_bagno.yaml](./package_bagno.yaml)** e cambia i nomi indicati in alto con i tuoi.
4. **Strumenti per sviluppatori → YAML → Verifica configurazione**. Se è verde, **Riavvia**.

### 3️⃣ La card
1. Dashboard → ✏️ **Modifica** → **Aggiungi card** → **Manuale**.
2. Cancella l'esempio e incolla tutto:

```yaml
type: custom:ha-card-bagno
nome: "Bagno: apro la finestra?"
termostato: climate.bagno                       # deve dare temperatura e umidità
esterno_temperatura: sensor.esterno_temperatura
esterno_umidita: sensor.esterno_umidita
presenza: binary_sensor.bagno_presenza          # facoltativo
finestra: binary_sensor.bagno_finestra          # facoltativo
```

3. Cambia i nomi con i tuoi (li trovi in **Strumenti per sviluppatori → Stati**) e salva.

> 💡 Il termostato non dà l'umidità? Aggiungi `umidita: sensor.bagno_umidita`. Se non hai un termostato, togli quella riga e metti `temperatura:` e `umidita:`. Con `sfondo: trasparente` prende lo sfondo della tua dashboard.

---

## ❓ Problemi frequenti

**`Custom element doesn't exist: ha-card-bagno`.** Controlla l'URL della risorsa e che sia un *Modulo JavaScript*, poi ricarica con Cmd/Ctrl + Shift + R. Sull'app chiudi e riapri.

**"Dati mancanti".** Uno dei quattro valori non arriva: controlla temperatura e umidità, dentro e fuori.

**Premo Arieggia e non succede niente.** Manca il pacchetto del passo 2, oppure non hai riavviato.

**Il termostato si riaccende prima.** Un'altra tua automazione lo sta comandando: aggiungi lì la condizione che `timer.bagno_arieggia` non sia attivo.

**Uso solo sensori, senza termostato.** La card funziona. Il pacchetto invece va adattato, perché comanda un termostato.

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
