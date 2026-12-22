/* ha-card-batterie v1.0 - Batterie dei sensori per Home Assistant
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
  predefiniti() { return { nome: 'Batterie sensori', soglia: 20, righe: 6, escludi: [] }; }
  stile() { return `
.c{--a:#4ade80;--g1:#14532d77}.c.avv{--a:#fbbf24;--g1:#78350f77}.c.all{--a:#fb5c6c;--g1:#7f1d1d77}
.w{display:flex;gap:16px;align-items:center}.o{width:158px;flex:none}.an{fill:none;stroke:var(--a);stroke-width:12;stroke-linecap:round;transition:stroke-dashoffset 1s,stroke .5s;filter:drop-shadow(0 0 6px var(--a))}
.gi{transform-origin:80px 80px;animation:gi 14s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}
.all .pt{animation:pu 1s infinite}@keyframes pu{50%{opacity:.2}}
.q{flex:1;display:grid;gap:9px}.q div{background:#ffffff0d;border-radius:14px;padding:9px 13px;display:flex;align-items:baseline;justify-content:space-between}.q b{font-size:21px}
.r{position:relative;margin-top:14px;transition:height .5s}.ri{position:absolute;left:0;right:0;height:36px;display:flex;align-items:center;gap:10px;font-size:14px;transition:transform .7s,opacity .5s}
.ri .n{width:41%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.ba{flex:1;height:14px;border-radius:5px;background:#ffffff12;overflow:hidden}.ba i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#0003,#0000),var(--q);transition:width .8s,background .5s}.ri b{width:46px;text-align:right;color:var(--q)}`; }
  struttura() { return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div><div class="w"><svg class="o" viewBox="0 0 160 160"><circle cx="80" cy="80" r="74" fill="#0b1118" stroke="#ffffff1c"/><circle class="gi" cx="80" cy="80" r="73" fill="none" stroke="var(--a)" stroke-width="2" stroke-dasharray="3 12" opacity=".7"/><circle cx="80" cy="80" r="58" fill="none" stroke="#ffffff14" stroke-width="12"/><circle class="an" cx="80" cy="80" r="58" transform="rotate(-90 80 80)" stroke-dasharray="364.4"/><text class="pc" x="80" y="84" text-anchor="middle" fill="#fff" font-size="34" font-weight="800"></text><text x="80" y="104" text-anchor="middle" fill="#8ea0b5" font-size="12">la più scarica</text></svg>
<div class="q"><div><span class="m">Da cambiare</span><b class="n1" style="color:var(--a)"></b></div><div><span class="m">Controllati</span><b class="n2"></b></div><div><span class="m">Non rispondono</span><b class="n3"></b></div></div></div><div class="r"></div>`; }
  collega() { this._r = {}; }
  // senza elenco trova da sola tutte le batterie in percentuale
  elenco() {
    const c = this.config, S = this._hass.states;
    const l = c.entita ? c.entita.map(e => typeof e === 'string' ? { entity: e } : e)
      : Object.keys(S).filter(i => i.startsWith('sensor.') && S[i].attributes.device_class === 'battery' && S[i].attributes.unit_of_measurement === '%').map(i => ({ entity: i }));
    return l.filter(e => !c.escludi.includes(e.entity)).map(e => ({ id: e.entity, v: this.num(e.entity), n: e.nome || this.nomeDi(e.entity).replace(/\s*(livello )?(batteria|battery)( level)?\s*/ig, ' ').trim() || e.entity }));
  }
  disegna() {
    const c = this.config, t = this.elenco(), b = t.filter(x => x.v != null).sort((x, y) => x.v - y.v || x.n.localeCompare(y.n)), s = b.filter(x => x.v <= c.soglia).length, m = b.length ? b[0].v : null, k = this.$('.c').classList;
    k.toggle('all', s > 0); k.toggle('avv', !s && m != null && m <= c.soglia * 2);
    this.testo('.nome', c.nome); this.testo('.stato', !b.length ? 'Nessuna batteria' : s ? (s === 1 ? '1 da cambiare' : `${s} da cambiare`) : 'Tutto ok');
    this.testo('.pc', m == null ? '—' : `${n0(m)}%`); this.testo('.n1', s); this.testo('.n2', b.length); this.testo('.n3', t.length - b.length);
    this.$('.an').style.strokeDashoffset = 364.4 * (1 - Math.min(100, m || 0) / 100);
    const v = b.slice(0, c.righe), R = this.$('.r'); R.style.height = v.length * 38 + 'px';
    v.forEach((x, i) => {
      let e = this._r[x.id];
      if (!e) { e = this._r[x.id] = document.createElement('div'); e.className = 'ri k'; e.innerHTML = '<span class="n"></span><span class="ba"><i></i></span><b></b>'; e.onclick = () => this.dettagli(x.id); R.append(e); }
      e.style.transform = `translateY(${i * 38}px)`; e.style.opacity = 1; e.style.pointerEvents = '';
      e.style.setProperty('--q', x.v <= c.soglia ? '#fb5c6c' : x.v <= c.soglia * 2 ? '#fbbf24' : '#4ade80');
      e.children[0].textContent = x.n; e.querySelector('i').style.width = Math.max(3, Math.min(100, x.v)) + '%'; e.children[2].textContent = n0(x.v) + '%';
    });
    for (const id in this._r) if (!v.some(x => x.id === id)) { this._r[id].style.opacity = 0; this._r[id].style.pointerEvents = 'none'; }
  }
}
if (!customElements.get('ha-card-batterie')) customElements.define('ha-card-batterie', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-batterie', name: 'Batterie dei sensori', description: 'Card animata di Ladysman183' });
})();
