/* ha-card-ups v1.0 - Gruppo di continuità (UPS) per Home Assistant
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
  verifica(c) { this.obbligatorio(c, ['stato', 'batteria']); }
  predefiniti() { return { nome: 'Gruppo di continuità', dispositivo: 'Server' }; }
  stile() { return `
.c{--a:#38bdf8;--g1:#0c4a6e88}.c.bat{--a:#fbbf24;--g1:#78350f99}.c.cri{--a:#fb5c6c;--g1:#7f1d1d99}
.liv{transition:transform 1s}.on1{animation:o1 4s linear infinite}@keyframes o1{to{transform:translateX(-80px)}}.an{stroke:var(--a);transition:stroke .5s;filter:drop-shadow(0 0 7px var(--a))}.cri .an{animation:pu .8s infinite}@keyframes pu{50%{opacity:.25}}
.fl{fill:none;stroke-width:5;stroke-linecap:round;stroke-dasharray:2 14;animation:fl 1s linear infinite;stroke:#4ade80;transition:stroke .4s,opacity .4s}@keyframes fl{to{stroke-dashoffset:-16}}.bat .f1{opacity:0}.bat .f2{stroke:var(--a)}.ko{opacity:0;transition:opacity .3s}.bat .ko{opacity:1}.no{stroke:#4ade80;transition:stroke .4s}.bat .r1{stroke:#fb5c6c}
.q{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}.q div{background:#ffffff0d;border-radius:14px;padding:10px 12px}.q b{display:block;font-size:20px;white-space:nowrap}.q .m{white-space:nowrap}`; }
  struttura() { const i = (x, d, c) => `<circle class="no ${c}" cx="${x}" cy="100" r="37" fill="#0b1118" stroke-width="3"/>${d}`;
    return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div><svg class="k" viewBox="0 0 400 200"><defs><clipPath id="v"><circle cx="200" cy="96" r="64"/></clipPath></defs>
<path d="M82 100h38M280 100h38" stroke="#ffffff1c" stroke-width="9" stroke-linecap="round"/><path class="fl f1" d="M82 100h40"/><path class="fl f2" d="M280 100h40"/>
${i(44, '<path d="M49 78L34 104h10l-5 20 17-28H45z" fill="#facc15"/><path class="ko" d="M20 76l48 48" stroke="#fb5c6c" stroke-width="7" stroke-linecap="round"/>', 'r1')}${i(356, '<g fill="none" stroke="#cbd5e1" stroke-width="3"><rect x="338" y="80" width="36" height="16" rx="3"/><rect x="338" y="102" width="36" height="16" rx="3"/></g><circle cx="345" cy="88" r="2.4" fill="#4ade80"/><circle cx="345" cy="110" r="2.4" fill="#4ade80"/>', '')}
<circle cx="200" cy="96" r="82" fill="#0b1118" stroke="#ffffff1c"/><circle class="an" cx="200" cy="96" r="74" fill="none" stroke-width="6"/><g clip-path="url(#v)"><rect x="130" y="26" width="140" height="140" fill="#101a26"/><g class="liv"><path class="on1" d="M130 32q20-9 40 0t40 0 40 0 40 0 40 0 40 0V240H130z" fill="var(--a)" opacity=".55"/></g></g>
<text class="pc" x="200" y="106" text-anchor="middle" fill="#fff" font-size="36" font-weight="800"></text><text x="200" y="126" text-anchor="middle" fill="#dbe6f2" font-size="12">batteria</text><g fill="#8ea0b5" font-size="13" text-anchor="middle"><text x="44" y="160">Rete</text><text class="dv" x="356" y="160"></text></g></svg><div class="q"><div><b class="au"></b><span class="m">autonomia</span></div><div><b class="ca"></b><span class="m cl"></span></div><div><b class="te"></b><span class="m">tensione rete</span></div></div>`; }
  collega() { this.$('svg').onclick = () => this.dettagli(this.config.stato); }
  minuti(id) { const v = this.num(id); if (v == null) return null; const u = this.st(id).attributes.unit_of_measurement; return u === 'min' ? v : u === 'h' ? v * 60 : v / 60; }
  disegna() {
    const c = this.config, s = ((this.st(c.stato) || {}).state || '').toUpperCase(), ko = !this.ok(c.stato), p = s.split(/[\s,]+/);
    // OB = on battery (manca corrente), LB = low battery, CHRG = in carica
    const bat = p.includes('OB') || /ON BATTERY|A BATTERIA/.test(s), b = this.num(c.batteria), cri = p.includes('LB') || /LOW BATTERY/.test(s) || (bat && b != null && b <= 25), car = p.includes('CHRG') || (/CHARGING/.test(s) && !/DISCHARGING/.test(s)), k = this.$('.c').classList;
    k.toggle('bat', bat); k.toggle('cri', cri);
    this.testo('.nome', c.nome); this.testo('.dv', c.dispositivo); this.testo('.stato', ko ? 'NON DISPONIBILE' : cri ? 'BATTERIA QUASI FINITA' : bat ? 'MANCA CORRENTE' : car ? 'IN CARICA' : 'RETE OK');
    this.testo('.pc', b == null ? '—' : `${n0(b)}%`); this.$('.liv').style.transform = `translateY(${128 * (1 - Math.min(100, b || 0) / 100)}px)`;
    const m = this.minuti(c.autonomia), w = this.num(c.carico), t = this.num(c.tensione);
    this.testo('.au', m == null ? '—' : m >= 60 ? `${Math.floor(m / 60)} h ${Math.round(m % 60)} m` : `${Math.round(m)} min`); this.testo('.ca', w == null ? '—' : `${n0(w)}%`); this.testo('.cl', w != null && c.watt_massimi ? `carico · ${n0(w * c.watt_massimi / 100)} W` : 'carico'); this.testo('.te', t == null ? '—' : `${n0(t)} V`);
  }
}
if (!customElements.get('ha-card-ups')) customElements.define('ha-card-ups', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-ups', name: 'Gruppo di continuità (UPS)', description: 'Card animata di Ladysman183' });
})();
