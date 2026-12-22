/* ha-card-natale v1.0 - Albero e luci di Natale per Home Assistant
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
const COL = ['#ff4d5e', '#ffd166', '#4cc9f0', '#80ed99', '#f78bff'];
class C extends CardBase {
  verifica(c) { this.obbligatorio(c, ['albero']); }
  predefiniti() { return { nome: 'Natale smart', luci: [] }; }
  stile() { return `
.c{--g1:#7a1f3a66;--a:#ffd166}
.l{animation:lu 1.6s ease-in-out infinite;fill:#33413a}.on .l{fill:var(--q)}.c:not(.on) .l,.c:not(.on) .st{animation:none}
.on .l{filter:drop-shadow(0 0 5px var(--q))}@keyframes lu{50%{opacity:.25}}
.st{fill:#4a4a40;transform-box:fill-box;transform-origin:center}.on .st{fill:#ffd166;filter:drop-shadow(0 0 12px #ffd166);animation:st 2.4s ease-in-out infinite}@keyframes st{50%{transform:scale(1.18) rotate(8deg)}}
.f{fill:#fff;animation:nv linear infinite}@keyframes nv{from{transform:translateY(-20px)}to{transform:translateY(270px)}}
.al{opacity:0;transition:opacity .8s}.on .al{opacity:1}
.b{display:flex;gap:10px;margin-top:14px;align-items:stretch}
.b>div{flex:1;background:#ffffff0f;border-radius:16px;padding:11px 12px}.b b{display:block;font-size:21px}
.p{display:flex;align-items:center;justify-content:center;font-weight:800;background:#ffffff18!important;transition:background .4s,color .4s}.on .p{background:#ffd166!important;color:#2b1c00}
.x{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.x span{padding:8px 12px;border-radius:99px;background:#ffffff10;font-size:13px;font-weight:600;color:#8ea0b5;transition:.4s}.x .si{background:#ffd16633;color:#ffd166}`; }
  struttura() {
    let l = '', f = '', r = 5;
    const c = (i) => (r = (r * 16807) % 2147483647) / 2147483647;
    [[92, 26, 3], [122, 42, 4], [152, 52, 5], [182, 68, 6], [208, 82, 7]].forEach(([y, w, n]) => { for (let i = 0; i < n; i++) l += `<circle class="l" style="--q:${COL[Math.floor(c() * 5)]};animation-delay:-${(c() * 1.6).toFixed(2)}s" cx="${(200 - w + 2 * w * i / (n - 1)).toFixed(1)}" cy="${(y + 6 * Math.sin(i * 2)).toFixed(1)}" r="4.6"/>`; });
    for (let i = 0; i < 34; i++) f += `<circle class="f" style="animation-duration:${(5 + c() * 6).toFixed(1)}s;animation-delay:-${(c() * 10).toFixed(1)}s" cx="${(c() * 400).toFixed(0)}" cy="0" r="${(1 + c() * 2).toFixed(1)}" opacity="${(.3 + c() * .6).toFixed(2)}"/>`;
    return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div>
<svg class="k sc" viewBox="0 0 400 260"><defs><radialGradient id="n"><stop offset="0" stop-color="#ffd166" stop-opacity=".42"/><stop offset="1" stop-color="#ffd166" stop-opacity="0"/></radialGradient><linearGradient id="v" x2="0" y2="1"><stop offset="0" stop-color="#2f8f5b"/><stop offset="1" stop-color="#0f4a30"/></linearGradient><linearGradient id="z" x2="0" y2="1"><stop offset="0" stop-color="#0c1a33"/><stop offset="1" stop-color="#1b2947"/></linearGradient><clipPath id="r"><rect width="400" height="260" rx="20"/></clipPath></defs>
<g clip-path="url(#r)"><rect width="400" height="260" fill="url(#z)"/><circle class="al" cx="200" cy="140" r="170" fill="url(#n)"/>
<path d="M0 232q100-26 200-8t200-6v42H0z" fill="#dfe9f5"/><rect x="190" y="212" width="20" height="26" rx="3" fill="#6b4226"/>
<path d="M200 48l38 54h-20l36 46h-24l44 50h-24l34 24H116l34-24h-24l44-50h-24l36-46h-20z" fill="url(#v)"/>${l}
<path class="st" d="M200 26l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z"/>
<g><rect x="92" y="212" width="40" height="30" rx="4" fill="#e63950"/><path d="M109 212h6v30h-6zM92 224h40v5H92z" fill="#ffd166"/><rect x="272" y="206" width="34" height="36" rx="4" fill="#3a86ff"/><path d="M286 206h6v36h-6zM272 221h34v5h-34z" fill="#fff"/></g>${f}</g></svg>
<div class="b"><div><b class="gg"></b><span class="m gt"></span></div><div class="cw"><b class="w"></b><span class="m">consumo</span></div><div class="p k"></div></div><div class="x"></div>`; }
  collega() {
    const g = () => this.servizio('homeassistant', 'toggle', { entity_id: this.config.albero });
    this.$('.sc').onclick = () => this.dettagli(this.config.albero); this.$('.p').onclick = g;
    this.$('.cw').style.display = this.config.potenza ? '' : 'none';
    this.$('.x').onclick = e => { const id = e.target.dataset && e.target.dataset.id; if (id) this.servizio('homeassistant', 'toggle', { entity_id: id }); };
  }
  disegna() {
    const c = this.config, on = (this.st(c.albero) || {}).state === 'on', o = new Date(Date.now()), y = o.getFullYear();
    this.$('.c').classList.toggle('on', on);
    this.testo('.nome', c.nome); this.testo('.stato', !this.ok(c.albero) ? 'Non disponibile' : on ? 'ACCESO' : 'SPENTO'); this.testo('.p', on ? 'Spegni' : 'Accendi');
    const oggi = new Date(y, o.getMonth(), o.getDate()); let n = new Date(y, 11, 25);
    const feste = (o.getMonth() === 0 && o.getDate() < 7) || (o.getMonth() === 11 && o.getDate() > 25);
    const g = Math.round((n - oggi) / 864e5);
    this.testo('.gg', g === 0 ? '🎄 Oggi!' : feste ? '✨' : g === 1 ? '1 giorno' : `${g} giorni`); this.testo('.gt', g === 0 ? 'Buon Natale' : feste ? 'Buone feste' : 'a Natale');
    this.testo('.w', `${n0(this.watt(c.potenza))} W`);
    const h = c.luci.map(l => { const id = l.entity || l; return `<span class="k ${(this.st(id) || {}).state === 'on' ? 'si' : ''}" data-id="${esc(id)}">${esc(l.nome || this.nomeDi(id))}</span>`; }).join('');
    if (h !== this._lista) { this._lista = h; this.$('.x').innerHTML = h; }
  }
}
if (!customElements.get('ha-card-natale')) customElements.define('ha-card-natale', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-natale', name: 'Albero e luci di Natale', description: 'Card animata di Ladysman183' });
})();
