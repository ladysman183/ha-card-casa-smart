/* ha-card-robot v1.0 - Robot lavapavimenti per Home Assistant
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
// percorso della pulizia: [x, y] in ordine
const VIA = [[52, 40], [330, 40], [330, 76], [120, 76], [120, 112], [330, 112], [330, 148], [84, 148], [84, 112], [52, 112]];
const LUN = VIA.slice(1).map((p, i) => Math.hypot(p[0] - VIA[i][0], p[1] - VIA[i][1])), TOT = LUN.reduce((a, b) => a + b, 0);
const PASSI = (() => { let s = 0, o = ''; VIA.forEach((p, i) => { const g = q => Math.atan2(VIA[q + 1][1] - VIA[q][1], VIA[q + 1][0] - VIA[q][0]) * 180 / Math.PI, k = v => `${(v * 92).toFixed(2)}%{transform:translate(${p[0]}px,${p[1]}px)`; if (i) o += k(s / TOT) + '}'; else o += k(0) + '}'; if (i < LUN.length) s += LUN[i]; }); return o + `100%{transform:translate(${VIA[VIA.length - 1].join('px,')}px)}`; })();
const NOMI = { cleaning: 'IN PULIZIA', docked: 'IN BASE', returning: 'TORNA ALLA BASE', paused: 'IN PAUSA', idle: 'FERMO', error: 'ERRORE' };
class C extends CardBase {
  verifica(c) { this.obbligatorio(c, ['robot']); }
  predefiniti() { return { nome: 'Robot lavapavimenti', consumabili: [], stazione: [] }; }
  stile() { return `
.c{--a:#94a3b8;--g1:#1e293b88}.c.pul{--a:#22d3ee;--g1:#0c4a6e88}.c.tor{--a:#fbbf24;--g1:#78350f77}.c.pau{--a:#fb923c}.c.err{--a:#fb5c6c;--g1:#7f1d1d88}.c.bas{--a:#4ade80;--g1:#14532d66}
.st{border-radius:20px;border:1px solid #ffffff14}.rob{transform:translate(52px,112px);transition:transform 2.2s ease-in-out}.pul .rob{animation:via 16s linear infinite;transition:none}@keyframes via{${PASSI}}
.sci{fill:none;stroke:#22d3ee;stroke-width:32;stroke-linecap:round;stroke-linejoin:round;opacity:0;stroke-dasharray:${TOT.toFixed(0)};stroke-dashoffset:${TOT.toFixed(0)};transition:opacity .8s}.pul .sci{opacity:.2;animation:sci 16s linear infinite}@keyframes sci{92%,to{stroke-dashoffset:0}}
.pan{transform-box:fill-box;transform-origin:center}.pul .pan{animation:gi .8s linear infinite}@keyframes gi{to{transform:rotate(360deg)}}.rad{opacity:0}.pul .rad{animation:rad 1.8s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes rad{0%{transform:scale(.5);opacity:.8}to{transform:scale(1.9);opacity:0}}.led{fill:var(--a)}.err .led,.pau .led{animation:pu 1s infinite}@keyframes pu{50%{opacity:.2}}
.b{display:flex;gap:14px;align-items:center;margin:12px 0}.bb{flex:1;height:22px;border-radius:8px;background:#ffffff12;overflow:hidden;position:relative}.bb i{display:block;height:100%;background:linear-gradient(90deg,#0004,#0000),var(--q);transition:width .8s,background .5s}.bb span{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px}.b .z{white-space:nowrap;font-size:14px;font-weight:700}
.g{display:grid;gap:8px}.g5{grid-template-columns:repeat(5,1fr)}.p{padding:10px 2px;border-radius:14px;background:#ffffff0e;text-align:center;font-size:12px;font-weight:700;border:1px solid #0000;transition:.3s}.p em{display:block;font-style:normal;font-size:20px;line-height:1.3}.p.at{border-color:var(--a);background:#ffffff1c;color:var(--a)}.cf{background:#fbbf24!important;color:#231700!important}.cf text,.cf .m{fill:#231700;color:#231700}
.z1{font-size:12px;font-weight:700;color:#8ea0b5;margin:14px 0 8px;letter-spacing:.06em}.g4{grid-template-columns:repeat(4,1fr)}.g2{grid-template-columns:repeat(2,1fr)}.co svg{width:62px;margin:0 auto}.co circle{transition:stroke-dashoffset .9s,stroke .5s}.co .p{font-size:11.5px}`; }
  struttura() { const c = this.config, d = 'M' + VIA.map(p => p.join(' ')).join('L'), P = (k, i, t) => `<div class="p k" data-a="${k}"><em>${i}</em>${t}</div>`;
    return `<div class="t"><i class="pt"></i><span class="nome"></span><span class="s stato"></span></div>
<svg class="st k" viewBox="0 0 400 180"><defs><pattern id="pq" width="50" height="18" patternUnits="userSpaceOnUse"><rect width="50" height="18" fill="#1b2532"/><path d="M0 0h50M0 9h50M14 0v9M38 9v9" stroke="#0f1620" stroke-width="1.500"/></pattern><radialGradient id="ro"><stop offset="0" stop-color="#f8fafc"/><stop offset="1" stop-color="#94a3b8"/></radialGradient></defs><rect width="400" height="180" fill="url(#pq)"/>
<rect x="160" y="0" width="120" height="16" rx="5" fill="#334155"/><rect x="368" y="50" width="32" height="90" rx="8" fill="#3b4a5e"/><rect x="374" y="58" width="20" height="34" rx="5" fill="#526480"/><rect x="374" y="98" width="20" height="34" rx="5" fill="#526480"/><circle cx="222" cy="176" r="15" fill="#2f6b4a"/><circle cx="214" cy="172" r="8" fill="#3f8f63"/><circle cx="231" cy="174" r="8" fill="#3f8f63"/>
<path class="sci" d="${d}"/><rect x="4" y="88" width="24" height="48" rx="7" fill="#e2e8f0"/><rect x="9" y="94" width="14" height="22" rx="3" fill="#0b1118"/><circle class="led" cx="16" cy="126" r="3"/>
<g class="rob"><circle class="rad" r="20" fill="none" stroke="var(--a)" stroke-width="2.500"/><g class="pan"><circle r="22" fill="none"/><path d="M0-22v8M0 22v-8M-22 0h8M22 0h-8M-15-15l5 5M15 15l-5-5" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/></g><circle r="17" fill="url(#ro)" stroke="#475569" stroke-width="1.500"/><circle r="7" fill="#1e293b"/><circle class="led" r="3.500"/></g></svg>
<div class="b"><div class="bb"><i></i><span class="bt"></span></div><div class="z"></div></div><div class="g g5">${P('start', '▶\uFE0E', 'Avvia')}${P('pause', '❚❚', 'Pausa')}${P('stop', '■', 'Stop')}${P('return_to_base', '⌂', 'Base')}${P('locate', '◎', 'Trova')}</div>
${c.stazione.length ? `<div class="z1">STAZIONE</div><div class="g g2">${c.stazione.map((s, i) => `<div class="p k" data-s="${i}">${esc(s.icona || '⚙️')} <span>${esc(s.nome || this.nomeDi(s.entity))}</span></div>`).join('')}</div>` : ''}
${c.consumabili.length ? `<div class="z1">PEZZI DI RICAMBIO</div><div class="g g4 co">${c.consumabili.map((s, i) => `<div class="p ${s.azzera ? 'k' : ''}" data-c="${i}"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="24" fill="none" stroke="#ffffff16" stroke-width="6"/><circle class="an" cx="30" cy="30" r="24" fill="none" stroke-width="6" stroke-linecap="round" stroke-dasharray="150.8" transform="rotate(-90 30 30)"/><text x="30" y="35" text-anchor="middle" font-size="14" font-weight="800" fill="#fff"></text></svg><span class="nm">${esc(s.nome || this.nomeDi(s.entity))}</span></div>`).join('')}</div>` : ''}`; }
  // doppio tocco: il primo chiede conferma, il secondo esegue
  due(e, f) { e.onclick = () => { if (!e._ok) { e._ok = true; e.classList.add('cf'); const s = e.querySelector('span:not(.m)'), t = s.textContent; s.textContent = 'Confermi?'; e._t = setTimeout(() => { e._ok = false; e.classList.remove('cf'); s.textContent = t; }, 4000); e._r = () => { s.textContent = t; }; return; } clearTimeout(e._t); e._ok = false; e.classList.remove('cf'); e._r(); f(); }; }
  collega() {
    const c = this.config, R = this.shadowRoot; this.$('.st').onclick = () => this.dettagli(c.robot);
    R.querySelectorAll('[data-a]').forEach(e => { e.onclick = () => e.dataset.a === 'locate' && c.trova ? this.servizio('button', 'press', { entity_id: c.trova }) : this.servizio('vacuum', e.dataset.a, { entity_id: c.robot }); });
    R.querySelectorAll('[data-s]').forEach(e => this.due(e, () => this.servizio('button', 'press', { entity_id: c.stazione[e.dataset.s].entity })));
    R.querySelectorAll('[data-c]').forEach(e => { const s = c.consumabili[e.dataset.c]; if (s.azzera) this.due(e, () => this.servizio('button', 'press', { entity_id: s.azzera })); });
  }
  disegna() {
    const c = this.config, s = (this.st(c.robot) || {}).state, k = this.$('.c').classList, R = this.shadowRoot;
    Object.entries({ pul: 'cleaning', tor: 'returning', pau: 'paused', err: 'error', bas: 'docked' }).forEach(([a, b]) => k.toggle(a, s === b));
    this.testo('.nome', c.nome); this.testo('.stato', NOMI[s] || (this.ok(c.robot) ? s.toUpperCase() : 'NON DISPONIBILE'));
    const at = (this.st(c.robot) || { attributes: {} }).attributes, b = this.num(c.batteria) ?? (Number.isFinite(at.battery_level) ? at.battery_level : null), B = this.$('.bb');
    B.style.setProperty('--q', b == null ? '#64748b' : b < 20 ? '#fb5c6c' : b < 45 ? '#fbbf24' : '#4ade80'); this.$('.bb i').style.width = (b || 0) + '%'; this.testo('.bt', b == null ? 'batteria —' : `${n0(b)}%`);
    const a = this.num(c.area), t = this.num(c.tempo); this.testo('.z', [a == null ? '' : `${n0(a)} m²`, t == null ? '' : `${n0(t)} min`].filter(Boolean).join(' · '));
    const q = { cleaning: 'start', paused: 'pause', returning: 'return_to_base', docked: 'return_to_base' }[s]; R.querySelectorAll('[data-a]').forEach(e => e.classList.toggle('at', e.dataset.a === q));
    c.consumabili.forEach((x, i) => { const e = R.querySelector(`[data-c="${i}"]`), v = this.num(x.entity), n = e.querySelector('.an'); n.style.strokeDashoffset = 150.8 * (1 - Math.max(0, Math.min(100, v || 0)) / 100); n.style.stroke = v == null ? '#64748b' : v < 15 ? '#fb5c6c' : v < 35 ? '#fbbf24' : '#4ade80'; const tx = e.querySelector('text'), y = v == null ? '—' : `${n0(v)}%`; if (tx.textContent !== y) tx.textContent = y; });
  }
}
if (!customElements.get('ha-card-robot')) customElements.define('ha-card-robot', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-robot', name: 'Robot lavapavimenti', description: 'Card animata di Ladysman183' });
})();
