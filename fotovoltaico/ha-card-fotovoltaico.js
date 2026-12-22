/* ha-card-fotovoltaico v1.0 - Flussi del fotovoltaico per Home Assistant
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
  verifica(c) { this.obbligatorio(c, ['sole', 'casa', 'rete']); }
  predefiniti() { return { nome: 'Fotovoltaico', inverti_rete: false, inverti_batteria: false }; }
  stile() { return `
.c{--a:#fbbf24;--g1:#78350f77}
.no{fill:#0b1118;stroke-width:4;transition:opacity .5s}.su{transform-origin:200px 62px;animation:gi 14s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}
.ln{stroke:#ffffff16;stroke-width:8;fill:none;stroke-linecap:round}.fl{fill:none;stroke-width:6;stroke-linecap:round;stroke-dasharray:1 17;animation:fl var(--d,1s) linear infinite;transition:opacity .5s;filter:drop-shadow(0 0 5px currentColor);stroke:currentColor}@keyframes fl{to{stroke-dashoffset:-18}}.fl.ri{animation-direction:reverse}.fl.of{opacity:0}
.q{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:8px}.q div{background:#ffffff0d;border-radius:14px;padding:10px 13px}.q b{display:block;font-size:19px}.ab{height:7px;border-radius:9px;background:#ffffff14;margin-top:8px;overflow:hidden;padding:0!important}.ab i{display:block;height:100%;background:linear-gradient(90deg,#fbbf24,#4ade80);transition:width .8s}`; }
  struttura() { const t = (x, y, c, l) => `<text class="${c}" x="${x}" y="${y}" text-anchor="middle" fill="#fff" font-size="18" font-weight="800"></text><text class="${c}l" x="${x}" y="${y + 17}" text-anchor="middle" fill="#8ea0b5" font-size="10.5">${l}</text>`;
    return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div><svg viewBox="0 0 400 352"><path class="ln" d="M200 112V232M118 176H282"/><g class="gb"><path class="ln" d="M118 176H200"/></g>
<path class="fl f1" color="#fbbf24" d="M200 114V174"/><path class="fl f2" color="#60a5fa" d="M284 176H202"/><path class="fl f3" color="#4ade80" d="M116 176H198"/><path class="fl f4" color="#f472b6" d="M200 178V236"/>
<circle cx="200" cy="176" r="11" fill="#0b1118" stroke="#ffffff55" stroke-width="3"/>
<g class="k" data-e="sole"><circle class="no" cx="200" cy="62" r="54" stroke="#fbbf24"/><g class="su" stroke="#fbbf24" stroke-width="3" stroke-linecap="round" opacity=".8">${Array.from({ length: 12 }, (_, i) => `<path d="M200 13v7" transform="rotate(${i * 30} 200 62)"/>`).join('')}</g><circle cx="200" cy="40" r="8" fill="#fbbf24"/>${t(200, 72, 'v1', 'Sole')}</g>
<g class="k" data-e="rete"><circle class="no" cx="336" cy="176" r="50" stroke="#60a5fa"/><path d="M336 142l-8 18h16zm-11 18h22" stroke="#60a5fa" stroke-width="2.6" fill="none"/>${t(336, 184, 'v2', 'Rete')}</g>
<g class="k gb" data-e="batteria_potenza"><circle class="no" cx="64" cy="176" r="50" stroke="#4ade80"/><rect x="52" y="142" width="22" height="13" rx="3" fill="none" stroke="#4ade80" stroke-width="2.4"/><rect class="lv" x="54.500" y="144.500" height="8" rx="1" fill="#4ade80"/><path d="M76 146v5" stroke="#4ade80" stroke-width="3"/>${t(64, 184, 'v3', 'Batteria')}</g>
<g class="k" data-e="casa"><circle class="no" cx="200" cy="290" r="54" stroke="#f472b6"/><path d="M184 268l16-14 16 14v13h-32z" fill="none" stroke="#f472b6" stroke-width="3" stroke-linejoin="round"/>${t(200, 305, 'v4', 'Casa')}</g></svg>
<div class="q"><div><b class="au"></b><span class="m">autosufficienza adesso</span><div class="ab"><i></i></div></div><div><b class="og"></b><span class="m ogl"></span></div></div>`; }
  collega() { this.shadowRoot.querySelectorAll('[data-e]').forEach(e => { e.onclick = () => this.dettagli(this.config[e.dataset.e]); }); const b = this.config.batteria_potenza || this.config.batteria; this.shadowRoot.querySelectorAll('.gb').forEach(e => { e.style.display = b ? '' : 'none'; }); }
  p(v) { return v == null ? '—' : Math.abs(v) >= 1000 ? `${n0(Math.abs(v) / 1000, 2)} kW` : `${n0(Math.abs(v))} W`; }
  flusso(s, v, inv) { const e = this.$(s), a = Math.abs(v || 0); e.classList.toggle('of', a < 15); e.classList.toggle('ri', !!inv); const d = (a > 3000 ? .45 : a > 1200 ? .7 : a > 400 ? 1.1 : 1.8) + 's'; if (e.style.getPropertyValue('--d') !== d) e.style.setProperty('--d', d); }
  disegna() {
    const c = this.config, S = this.watt(c.sole), H = this.watt(c.casa); let R = this.watt(c.rete), B = this.watt(c.batteria_potenza);
    // rete: + prendo, - vendo. batteria: + si scarica, - si carica
    if (R != null && c.inverti_rete) R = -R; if (B != null && c.inverti_batteria) B = -B;
    this.testo('.nome', c.nome); this.testo('.v1', this.p(S)); this.testo('.v2', this.p(R)); this.testo('.v4', this.p(H));
    const L = this.num(c.batteria); this.testo('.v3', L == null ? this.p(B) : `${n0(L)}%`); this.$('.lv').setAttribute('width', (17 * Math.min(100, L || 0) / 100).toFixed(1));
    this.testo('.v3l', B == null || Math.abs(B) < 15 ? 'Batteria' : `${B > 0 ? 'dà' : 'carica'} ${Math.abs(B) >= 1000 ? n0(Math.abs(B) / 1000, 1) + ' kW' : this.p(B)}`); this.testo('.v2l', R == null || Math.abs(R) < 15 ? 'Rete' : R > 0 ? 'prelevo' : 'vendo');
    this.flusso('.f1', S); this.flusso('.f2', R, R < 0); this.flusso('.f3', B, B < 0); this.flusso('.f4', H);
    this.testo('.stato', [S, H, R].some(v => v == null) ? 'DATI MANCANTI' : R < -15 ? 'STO VENDENDO' : R > 15 ? 'PRELEVO DALLA RETE' : 'AUTONOMO');
    const a = H > 0 && R != null ? Math.round(100 * Math.max(0, Math.min(1, (H - Math.max(0, R)) / H))) : null; this.testo('.au', a == null ? '—' : `${a}%`); this.$('.ab i').style.width = (a || 0) + '%';
    const g = this.num(c.oggi); this.testo('.og', g == null ? this.p(S) : `${n0(g, 1)} kWh`); this.testo('.ogl', g == null ? 'produzione adesso' : 'prodotti oggi');
  }
}
if (!customElements.get('ha-card-fotovoltaico')) customElements.define('ha-card-fotovoltaico', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-fotovoltaico', name: 'Flussi del fotovoltaico', description: 'Card animata di Ladysman183' });
})();
