/* ha-card-porte-finestre v1.0 - Porte e finestre per Home Assistant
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
  verifica(c) { if (!Array.isArray(c.aperture) || !c.aperture.length) throw new Error('Nella card manca l\'elenco "aperture:"'); }
  predefiniti() { return { nome: 'Porte e finestre' }; }
  stile() { return `
.c{--a:#4ade80;--g1:#14532d77}.c.ap{--a:#fb923c;--g1:#7c2d1288}
.h{display:flex;gap:16px;align-items:center;margin-bottom:14px}.o{width:118px;flex:none}.an{stroke:var(--a);transition:stroke .5s;filter:drop-shadow(0 0 6px var(--a));transform-origin:60px 60px;animation:gi 16s linear infinite}.ap .an{animation-duration:5s}@keyframes gi{to{transform:rotate(360deg)}}
.h h2{margin:0;font-size:25px;color:#fff;line-height:1.1}.h .m{margin-top:6px;font-size:13px}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:10px}.f{background:#ffffff0c;border:1px solid #ffffff12;border-radius:16px;padding:12px 6px 10px;text-align:center;transition:background .5s,border-color .5s}.f.si{background:#fb923c22;border-color:#fb923c88}.f.no{opacity:.45}
.v{height:62px;width:46px;margin:0 auto 8px;border:3px solid #64748b;border-radius:5px;position:relative;perspective:170px;background:linear-gradient(#0f2b46,#1d4d72);transition:border-color .5s}.si .v{border-color:#fb923c;box-shadow:0 0 14px #fb923c66}
.an2{position:absolute;inset:0;transform-origin:left;transition:transform .9s cubic-bezier(.3,1.4,.5,1);background:linear-gradient(135deg,#8fd3ff88,#3b82b688 50%,#8fd3ff66);border:2px solid #cbd5e1}.an2:after{content:"";position:absolute;right:3px;top:46%;width:3px;height:9px;border-radius:2px;background:#f8fafc}.porta .an2{background:linear-gradient(120deg,#8a5a34,#6b4226)}.si .an2{transform:rotateY(-62deg)}
.f b{display:block;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.f .m{font-size:11px}.si .m{color:#fdba74}`; }
  struttura() { return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div><div class="h"><svg class="o" viewBox="0 0 120 120"><circle cx="60" cy="60" r="56" fill="#0b1118" stroke="#ffffff1c"/><circle class="an" cx="60" cy="60" r="49" fill="none" stroke-width="6" stroke-dasharray="60 17"/><text class="nn" x="60" y="70" text-anchor="middle" fill="#fff" font-size="36" font-weight="800"></text><text x="60" y="87" text-anchor="middle" fill="#8ea0b5" font-size="11">aperte</text></svg><div><h2></h2><div class="m chi"></div></div></div><div class="g">${this.config.aperture.map((a, i) => `<div class="f k ${a.tipo === 'porta' ? 'porta' : ''}" data-i="${i}"><div class="v"><div class="an2"></div></div><b>${esc(a.nome || this.nomeDi(a.entity))}</b><span class="m"></span></div>`).join('')}</div>`; }
  collega() { this._f = [...this.shadowRoot.querySelectorAll('.f')]; this._f.forEach((e, i) => { e.onclick = () => this.dettagli(this.config.aperture[i].entity); }); }
  disegna() {
    const A = this.config.aperture, x = A.map(a => ['on', 'open'].includes((this.st(a.entity) || {}).state)), ko = A.map(a => !this.ok(a.entity)), n = x.filter(Boolean).length, nk = ko.filter(Boolean).length;
    this.$('.c').classList.toggle('ap', n > 0 || nk > 0); this.testo('.nome', this.config.nome); this.testo('.nn', n);
    this.testo('.stato', n ? 'ATTENZIONE' : nk ? 'DA CONTROLLARE' : 'TUTTO CHIUSO'); this.testo('h2', n ? (n === 1 ? '1 aperta' : `${n} aperte`) : nk ? 'Sensori assenti' : 'Casa chiusa');
    this.testo('.chi', n ? A.filter((_, i) => x[i]).map(a => a.nome || this.nomeDi(a.entity)).join(', ') : nk ? `${nk} non rispondono` : 'Puoi uscire tranquillo');
    this._f.forEach((e, i) => { e.classList.toggle('si', x[i]); e.classList.toggle('no', ko[i]); const s = e.querySelector('.m'), t = ko[i] ? 'non risponde' : x[i] ? this.fa(A[i].entity) : 'chiusa'; if (s.textContent !== t) s.textContent = t; });
  }
}
if (!customElements.get('ha-card-porte-finestre')) customElements.define('ha-card-porte-finestre', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-porte-finestre', name: 'Porte e finestre', description: 'Card animata di Ladysman183' });
})();
