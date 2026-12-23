/* ha-card-bagno v1.0 - Bagno: apro la finestra? per Home Assistant
 * di Ladysman183 - github.com/ladysman183 - Licenza MIT
 * Un solo file, nessuna dipendenza. */
(() => {
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const n0 = (v, d = 0) => v == null ? '—' : v.toLocaleString('it-IT', { minimumFractionDigits: d, maximumFractionDigits: d });
const STILE = `
:host{display:block;container-type:inline-size}*{box-sizing:border-box}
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
  verifica(c) { if (!c.termostato && !(c.temperatura && c.umidita)) throw new Error('Nella card manca "termostato:" (oppure "temperatura:" e "umidita:")'); this.obbligatorio(c, ['esterno_temperatura', 'esterno_umidita']); }
  predefiniti() { return { nome: 'Bagno: apro la finestra?', stanza: 'Bagno', timer: 'timer.bagno_arieggia', script: 'script.bagno_arieggia' }; }
  stile() { return `
.c{--a:#4ade80;--g1:#14532d88}.c.apri{--a:#fbbf24;--g1:#78350f88}.c.tanto{--a:#fb5c6c;--g1:#7f1d1d88}.c.no{--a:#fb923c;--g1:#7c2d1288}.c.doc{--a:#a78bfa;--g1:#4c1d9588}.c.air{--a:#22d3ee;--g1:#164e6388}.c.nd{--a:#94a3b8;--g1:#33415588}
.liv{transition:transform 1.2s}.on1{animation:o1 4s linear infinite}@keyframes o1{to{transform:translateX(-60px)}}.an{stroke:var(--a);transition:stroke .5s,stroke-dashoffset 1s linear;filter:drop-shadow(0 0 6px var(--a))}
.va{fill:none;stroke:#dbeafe;stroke-width:5;stroke-linecap:round;opacity:0}.apri .va,.doc .va,.no .va{animation:va 3s ease-in infinite}@keyframes va{0%{opacity:0;transform:translateY(12px)}35%{opacity:.55}to{opacity:0;transform:translateY(-34px)}}
.an1{transition:transform 1.1s cubic-bezier(.4,0,.2,1)}.ap .sx{transform:scaleX(.24)}.ap .dx{transform:scaleX(.24)}.sx{transform-origin:34px 0}.dx{transform-origin:186px 0}
.ar{fill:none;stroke:#a5f3fc;stroke-width:4;stroke-linecap:round;stroke-dasharray:22 60;opacity:0;transition:opacity .6s}.ap .ar{opacity:.95;animation:ar 1.5s linear infinite}@keyframes ar{to{stroke-dashoffset:-82}}.nu{animation:nu 14s linear infinite alternate}@keyframes nu{to{transform:translateX(60px)}}
.tit{font-size:27px;font-weight:800;color:var(--a);line-height:1.1;margin-top:12px}.sub{font-size:13.5px;color:#b6c4d4;margin:4px 0 12px}.r{display:grid;grid-template-columns:52px 1fr 62px;align-items:center;gap:10px;margin-top:7px;font-size:13px}.r div{height:9px;border-radius:9px;background:#ffffff14;overflow:hidden}.r i{display:block;height:100%;border-radius:9px;transition:width 1s;background:var(--a)}.r .f2{background:#60a5fa}.r b{text-align:right;white-space:nowrap}
.ch{display:flex;flex-wrap:wrap;gap:7px;margin-top:13px}.ch span{font-size:12px;font-weight:600;padding:5px 10px;border-radius:99px;background:#ffffff10;color:#c7d3e0;white-space:nowrap}.ch span:empty{display:none}
.bt{width:100%;margin-top:13px;border:0;border-radius:15px;padding:13px;font:700 15px inherit;font-family:inherit;cursor:pointer;color:#0b1118;background:var(--a);transition:background .4s}.no .bt,.c.ok .bt{background:#ffffff14;color:#e6edf6}`; }
  struttura() { return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s fu"></span></div><svg viewBox="0 0 400 190"><defs><linearGradient id="ci" x2="0" y2="1"><stop stop-color="#5fb4e6"/><stop offset="1" stop-color="#d6eefb"/></linearGradient><clipPath id="fi"><rect x="34" y="16" width="152" height="150"/></clipPath><clipPath id="ob"><circle cx="300" cy="92" r="60"/></clipPath></defs>
<rect x="24" y="6" width="172" height="170" rx="8" fill="#e2e8f0"/><g clip-path="url(#fi)"><rect x="34" y="16" width="152" height="150" fill="url(#ci)"/><circle cx="158" cy="44" r="13" fill="#fff3c4"/><g class="nu" fill="#fff" opacity=".9"><path d="M46 62q0-11 12-11 4-10 15-7 10-3 13 7 12 0 11 11z"/></g><path d="M34 166v-26q30-22 62-8t90-10v44z" fill="#6aa06a"/><path d="M34 166v-14q50-14 90-4t62-6v24z" fill="#4c8455"/></g>
<g class="an1 sx"><rect x="34" y="16" width="76" height="150" fill="#cfe8f655" stroke="#f8fafc" stroke-width="8"/><path d="M48 60l28-30M52 78l40-42" stroke="#fff" stroke-width="4" opacity=".55"/><rect x="99" y="84" width="5" height="22" rx="2" fill="#94a3b8"/></g><g class="an1 dx"><rect x="110" y="16" width="76" height="150" fill="#cfe8f655" stroke="#f8fafc" stroke-width="8"/><path d="M124 146l36-38" stroke="#fff" stroke-width="4" opacity=".55"/></g><rect x="16" y="172" width="188" height="11" rx="4" fill="#cbd5e1"/>
<path class="ar" d="M70 60q60-18 110 4t74-10"/><path class="ar" style="animation-delay:-.5s" d="M62 96q66 16 118 0t60 4"/><path class="ar" style="animation-delay:-1s" d="M72 130q50-14 104 2t76-6"/>
<circle cx="300" cy="92" r="80" fill="#0b1118" stroke="#ffffff1c"/><circle cx="300" cy="92" r="72" fill="none" stroke="#ffffff12" stroke-width="7"/><circle class="an" cx="300" cy="92" r="72" fill="none" stroke-width="7" stroke-linecap="round" stroke-dasharray="452.4" stroke-dashoffset="452.4" transform="rotate(-90 300 92)"/><g clip-path="url(#ob)"><rect x="240" y="32" width="120" height="120" fill="#101a26"/><g class="liv"><path class="on1" d="M236 36q15-8 30 0t30 0 30 0 30 0 30 0 30 0 30 0V220H236z" fill="var(--a)" opacity=".5"/></g></g>
<path class="va" d="M274 40c-8-9 8-15 0-24"/><path class="va" style="animation-delay:1s" d="M300 34c-8-9 8-15 0-24"/><path class="va" style="animation-delay:2s" d="M326 40c-8-9 8-15 0-24"/><text class="pc" x="300" y="102" text-anchor="middle" fill="#fff" font-size="35" font-weight="800"></text><text class="pl" x="300" y="122" text-anchor="middle" fill="#dbe6f2" font-size="12"></text></svg>
<div class="tit"></div><div class="sub"></div><div class="m">Acqua in ogni metro cubo d'aria</div><div class="r"><span class="n1"></span><div><i class="f1"></i></div><b class="g1"></b></div><div class="r"><span>Fuori</span><div><i class="f2"></i></div><b class="g2"></b></div>
<div class="ch"><span class="c1"></span><span class="c2"></span><span class="c3"></span><span class="c4"></span></div><button class="bt"></button>`; }
  collega() {
    this.$('.bt').onclick = () => this.servizio('script', 'turn_on', { entity_id: this.config.script });
    this.$('.bt').style.display = this.config.script ? '' : 'none';
    this.$('svg').classList.toggle('k', !!this.config.termostato); this.$('svg').onclick = () => this.dettagli(this.config.termostato);
  }
  acceso(id) { return this.ok(id) && this.st(id).state === 'on'; }
  // grammi di acqua in un metro cubo d'aria, da temperatura e umidità
  grammi(t, u) { return 6.112 * Math.exp(17.67 * t / (t + 243.5)) * u * 2.1674 / (273.15 + t); }
  disconnectedCallback() { clearInterval(this._iv); this._iv = 0; }
  disegna() {
    const c = this.config, T = this.ok(c.termostato) ? this.st(c.termostato) : null, A = T ? T.attributes : {}, d = v => { const n = parseFloat(v); return Number.isFinite(n) ? n : null; };
    const ti = c.temperatura ? this.num(c.temperatura) : d(A.current_temperature), ui = c.umidita ? this.num(c.umidita) : d(A.current_humidity), te = this.num(c.esterno_temperatura), ue = this.num(c.esterno_umidita);
    const ok = [ti, ui, te, ue].every(v => v != null) && ui > 0, gi = ok ? this.grammi(ti, ui) : null, ge = ok ? this.grammi(te, ue) : null, df = gi - ge;
    const qui = [].concat(c.presenza || []).some(x => this.acceso(x)), aperta = this.acceso(c.finestra), tm = this.st(c.timer), air = !!tm && tm.state === 'active';
    const min = ok ? Math.min(15, Math.max(5, Math.round(4 + df - (ti - te > 12 ? 2 : 0)))) : 10, fine = air ? new Date(tm.attributes.finishes_at) : null, sec = air ? Math.max(0, Math.round((fine - Date.now()) / 1000)) : 0;
    let m, t, s;
    if (air) { m = 'air'; t = 'Arieggio in corso'; s = `Chiudi la finestra alle ${fine.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' })}`; }
    else if (!ok) { m = 'nd'; t = 'Dati mancanti'; s = 'Controlla i nomi dei sensori'; }
    else if (ui < 60) { m = 'ok'; t = 'Aria a posto'; s = 'Umidità sotto il 60%, non serve aprire'; }
    else if (df < 1) { m = 'no'; t = aperta ? 'Chiudi la finestra' : 'Tieni chiuso'; s = 'Fuori c\'è troppa acqua nell\'aria'; }
    else if (qui && ui >= 75) { m = 'doc'; t = 'Doccia in corso?'; s = `Apri quando hai finito: bastano ${min} minuti`; }
    else { m = ui >= 75 ? 'apri tanto' : 'apri'; t = `Apri ${min} minuti`; s = 'L\'aria fuori è più secca'; }
    const K = this.$('.c'), v = c.sfondo === 'trasparente' ? ' vetro' : ''; if (this._m !== m || !K.classList.contains(m.split(' ')[0])) { K.className = `c ${m}${v}`; this._m = m; }
    this.$('svg').classList.toggle('ap', air || aperta);
    this.testo('.nome', c.nome); this.testo('.fu', te == null ? 'FUORI —' : `FUORI ${n0(te, 1)}°`); this.testo('.tit', t); this.testo('.sub', s); this.testo('.n1', c.stanza);
    const du = air ? String(tm.attributes.duration || '0:10:00').split(':').reduce((a, x) => a * 60 + +x, 0) : 0;
    this.testo('.pc', air ? `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}` : ui == null ? '—' : `${n0(ui)}%`); this.testo('.pl', air ? 'minuti rimasti' : 'umidità');
    this.$('.an').style.strokeDashoffset = 452.4 * (1 - (air ? (du ? Math.min(1, sec / du) : 0) : Math.min(100, ui || 0) / 100)); this.$('.liv').style.transform = `translateY(${120 * (1 - Math.min(100, ui || 0) / 100)}px)`;
    const mx = Math.max(14, gi || 0, ge || 0); this.$('.f1').style.width = `${(gi || 0) / mx * 100}%`; this.$('.f2').style.width = `${(ge || 0) / mx * 100}%`; this.testo('.g1', gi == null ? '—' : `${n0(gi, 1)} g`); this.testo('.g2', ge == null ? '—' : `${n0(ge, 1)} g`);
    const x = ok ? Math.log(ui / 100) + 17.62 * ti / (243.12 + ti) : 0, ru = 243.12 * x / (17.62 - x), ob = d(A.temperature);
    this.testo('.c1', !T ? '' : T.state === 'off' ? '⏻ Termostato spento' : `🌡️ ${n0(ti, 1)}°${ob == null ? '' : ` → ${n0(ob, 1)}°`}${A.hvac_action === 'heating' ? ' scalda' : ''}`);
    this.testo('.c2', ok ? `💧 Condensa sotto ${n0(ru, 1)}°` : ''); this.testo('.c3', c.presenza ? (qui ? '🚿 Occupato' : 'Libero') : ''); this.testo('.c4', c.finestra ? (aperta ? '🪟 Finestra aperta' : 'Finestra chiusa') : '');
    this.testo('.bt', air ? '■ Ferma' : m.startsWith('apri') || m === 'doc' ? `▶ Arieggia ${min} minuti` : '▶ Arieggia lo stesso');
    if (air && !this._iv) this._iv = setInterval(() => { if (this.isConnected) this.disegna(); }, 1000); else if (!air && this._iv) { clearInterval(this._iv); this._iv = 0; }
  }
}
if (!customElements.get('ha-card-bagno')) customElements.define('ha-card-bagno', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-bagno', name: 'Bagno: apro la finestra?', description: 'Card animata di Ladysman183' });
})();
