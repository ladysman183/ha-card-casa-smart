/* ha-card-chi-consuma v1.0 - Classifica dei consumi per Home Assistant
 * di Ladysman183 - github.com/ladysman183 - Licenza MIT
 * Un solo file, nessuna dipendenza. */
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const n0 = (v, d = 0) => v == null ? '—' : v.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
const STILE = `
:host{display:block}*{box-sizing:border-box}
.c{display:block;position:relative;overflow:hidden;border-radius:24px;padding:18px;color:#e6edf6;font-family:var(--primary-font-family,Roboto,sans-serif);
background:radial-gradient(120% 90% at 0 0,var(--g1,#16324a55),#0000 60%),linear-gradient(160deg,#131a24,#090d13);border:1px solid #ffffff1a;box-shadow:0 12px 30px #0006}
.c.vetro{background:none;box-shadow:none}
.t{display:flex;align-items:center;gap:10px;font-size:17px;font-weight:700;margin-bottom:12px}
.t .s{margin-left:auto;font-size:12px;font-weight:700;padding:5px 11px;border-radius:99px;background:#ffffff14;color:var(--a,#38bdf8);white-space:nowrap}
.pt{width:9px;height:9px;border-radius:50%;background:var(--a,#38bdf8);box-shadow:0 0 10px var(--a,#38bdf8)}
.m{color:#8ea0b5;font-size:12px}svg{display:block;width:100%}svg text{font-family:inherit}
.k{cursor:pointer}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}`;
class CardBase extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: 'open' }); }
  setConfig(c) {
    this.verifica(c || {});
    this.config = { ...this.predefiniti(), ...c };
    this._fatto = false;
    if (this._hass) this._aggiorna();
  }
  set hass(h) { this._hass = h; this._aggiorna(); }
  get hass() { return this._hass; }
  getCardSize() { return 6; }
  predefiniti() { return {}; }
  verifica() {}
  obbligatorio(c, campi) { for (const k of campi) if (!c[k]) throw new Error(`Nella card manca "${k}:"`); }
  _aggiorna() {
    if (!this.config || !this._hass) return;
    if (!this._fatto) {
      this.shadowRoot.innerHTML = `<style>${STILE}${this.stile()}</style><ha-card class="c${this.config.sfondo === 'trasparente' ? ' vetro' : ''}">${this.struttura()}</ha-card>`;
      this._fatto = true; this._lista = null;
      if (this.collega) this.collega();
    }
    this.disegna();
  }
  $(s) { return this.shadowRoot.querySelector(s); }
  testo(s, v) { const e = this.$(s); if (e && e.textContent !== String(v)) e.textContent = v; }
  st(id) { return id ? this._hass.states[id] : undefined; }
  ok(id) { const s = this.st(id); return !!s && !['unavailable', 'unknown'].includes(s.state); }
  num(id) { const v = this.ok(id) ? parseFloat(this.st(id).state) : NaN; return Number.isFinite(v) ? v : null; }
  // legge una potenza e la porta sempre in watt, anche se il sensore è in kW
  watt(id) { const v = this.num(id); if (v == null) return null; return this.st(id).attributes.unit_of_measurement === 'kW' ? v * 1000 : v; }
  nomeDi(id) { const s = this.st(id); return (s && s.attributes.friendly_name) || id; }
  fa(id) {
    const s = this.st(id); if (!s) return '';
    const m = Math.max(0, Math.floor((Date.now() - new Date(s.last_changed)) / 60000));
    return m < 1 ? 'adesso' : m < 60 ? `da ${m} min` : m < 1440 ? `da ${Math.floor(m / 60)} h ${m % 60} min` : `da ${Math.floor(m / 1440)} g`;
  }
  dettagli(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
  servizio(d, s, dati) { return this._hass.callService(d, s, dati); }
}
class C extends CardBase {
  verifica(c) { if (!Array.isArray(c.dispositivi) || !c.dispositivi.length) throw new Error('Nella card manca l\'elenco "dispositivi:"'); }
  predefiniti() { return { nome: 'Chi consuma adesso?', tariffa: 0.25, massimo: 3000, righe: 6, soglia: 5 }; }
  stile() { return `
.c{--a:#4ade80;--g1:#14532d66}.c.md{--a:#fbbf24;--g1:#78350f77}.c.al{--a:#fb5c6c;--g1:#7f1d1d88}
.w{display:flex;align-items:center;gap:14px}.o{width:215px;flex:none}.ar{fill:none;stroke-width:14;stroke-linecap:round}.an{stroke:var(--a);transition:stroke-dashoffset .9s,stroke .5s;filter:drop-shadow(0 0 7px var(--a))}.la{transform-origin:110px 112px;transition:transform .9s}
.eu{flex:1}.eu b{font-size:29px;color:var(--a);display:block;white-space:nowrap}.eu div+div{margin-top:12px}.eu div:nth-child(2) b{font-size:21px;color:#fff}
.r{position:relative;margin-top:10px;transition:height .5s}.ri{position:absolute;left:0;right:0;height:46px;display:flex;align-items:center;gap:11px;transition:transform .8s cubic-bezier(.3,1.2,.4,1),opacity .5s}.ic{width:38px;height:38px;border-radius:12px;background:#ffffff10;display:flex;align-items:center;justify-content:center;font-size:20px;flex:none}
.cx{flex:1;min-width:0}.cx span{font-size:14px;font-weight:600;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ba{height:8px;border-radius:9px;background:#ffffff12;margin-top:5px;overflow:hidden}.ba i{display:block;height:100%;border-radius:9px;background:var(--q);transition:width .9s,background .5s}.ri>b{width:74px;text-align:right;font-size:15px}`; }
  struttura() { return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div><div class="w"><svg class="o k" viewBox="0 0 220 142"><path class="ar" d="M26 112a84 84 0 0 1 168 0" stroke="#ffffff14"/><path class="ar an" d="M26 112a84 84 0 0 1 168 0" stroke-dasharray="263.9"/><g stroke="#ffffff40" stroke-width="2">${Array.from({ length: 11 }, (_, i) => `<path d="M46 112h7" transform="rotate(${i * 18} 110 112)"/>`).join('')}</g><path class="la" d="M37 112L62 106v12z" fill="#fff"/><text class="tw" x="110" y="112" text-anchor="middle" fill="#fff" font-size="29" font-weight="800"></text><text x="110" y="137" text-anchor="middle" fill="#8ea0b5" font-size="12">watt in casa</text></svg><div class="eu"><div><b class="e1"></b><span class="m">all'ora</span></div><div><b class="e2"></b><span class="m">se resta così 24 ore</span></div></div></div><div class="r"></div>`; }
  collega() { this._r = {}; this.$('.o').onclick = () => this.dettagli(this.config.totale); }
  disegna() {
    const c = this.config, D = c.dispositivi.map(d => ({ id: d.entity, n: d.nome || this.nomeDi(d.entity), i: d.icona || '🔌', w: this.watt(d.entity) })), som = D.reduce((a, d) => a + Math.max(0, d.w || 0), 0), T = c.totale ? this.watt(c.totale) : som, k = this.$('.c').classList;
    // quello che il contatore vede ma nessuna presa misura
    if (c.totale && T != null && T - som > c.soglia) D.push({ id: '_altro', n: 'Altro (non misurato)', i: '❓', w: T - som });
    const p = Math.max(0, Math.min(1, (T || 0) / c.massimo)); k.toggle('md', p >= .4 && p < .75); k.toggle('al', p >= .75);
    this.testo('.nome', c.nome); this.testo('.tw', n0(T)); this.testo('.stato', T == null ? 'NON DISPONIBILE' : p >= .75 ? 'CONSUMO ALTO' : p >= .4 ? 'NELLA MEDIA' : 'CONSUMO BASSO');
    this.$('.an').style.strokeDashoffset = 263.9 * (1 - p); this.$('.la').style.transform = `rotate(${180 * p}deg)`;
    const e = T == null ? null : T / 1000 * c.tariffa; this.testo('.e1', e == null ? '—' : `${n0(e, 2)} €`); this.testo('.e2', e == null ? '—' : `${n0(e * 24, 2)} €`);
    const v = D.filter(d => d.w != null && d.w > c.soglia).sort((a, b) => b.w - a.w).slice(0, c.righe), R = this.$('.r'), M = v.length ? v[0].w : 1; R.style.height = v.length * 48 + 'px';
    v.forEach((d, i) => {
      let x = this._r[d.id];
      if (!x) { x = this._r[d.id] = document.createElement('div'); x.className = 'ri k'; x.innerHTML = `<div class="ic">${esc(d.i)}</div><div class="cx"><span>${esc(d.n)}</span><div class="ba"><i></i></div></div><b></b>`; x.style.transform = `translateY(${v.length * 48}px)`; x.style.opacity = 0; if (d.id !== '_altro') x.onclick = () => this.dettagli(d.id); R.append(x); x.getBoundingClientRect(); }
      x.style.transform = `translateY(${i * 48}px)`; x.style.opacity = 1; x.style.pointerEvents = ''; x.style.setProperty('--q', d.w > 1000 ? '#fb5c6c' : d.w > 300 ? '#fbbf24' : '#4ade80'); x.querySelector('i').style.width = Math.max(3, 100 * d.w / M) + '%'; x.lastChild.textContent = `${n0(d.w)} W`;
    });
    for (const id in this._r) if (!v.some(d => d.id === id)) { this._r[id].style.opacity = 0; this._r[id].style.pointerEvents = 'none'; }
  }
}
if (!customElements.get('ha-card-chi-consuma')) customElements.define('ha-card-chi-consuma', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-chi-consuma', name: 'Classifica dei consumi', description: 'Card animata di Ladysman183' });
})();
