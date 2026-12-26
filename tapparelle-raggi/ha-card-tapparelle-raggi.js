/* ha-card-tapparelle-raggi v1.0 - Tapparelle: raggi nella stanza per Home Assistant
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
const LAM = (id, a, b, h = 6) => `<pattern id="${id}" width="20" height="${h}" patternUnits="userSpaceOnUse"><rect width="20" height="${h}" fill="${a}"/><rect y="${h * .78}" width="20" height="${h * .22}" fill="${b}"/></pattern>`;
// finestra con la tapparella che scorre: --pN va da 0 (chiusa) a 1 (aperta)
const FIN = (i, x, y, w, h, o = {}) => `<g class="k fi" data-i="${i}"><clipPath id="c${i}${o.u || ''}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3"/></clipPath><g clip-path="url(#c${i}${o.u || ''})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#ce)"/><path d="M${x + w / 2} ${y}v${h}" stroke="var(--fr)" stroke-width="${Math.max(1, w * .035)}" opacity=".7"/><g class="mv" style="transform:translateY(calc(var(--p${i},0)*${-h - 3}px))"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#la)"/><rect x="${x}" y="${y + h - 1}" width="${w}" height="3" fill="var(--a)"/></g></g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="none" stroke="var(--fr)" stroke-width="${o.b || 2}"/></g>`;
const PT = (cx, cy, r, g) => [cx + r * Math.sin(g * Math.PI / 180), cy - r * Math.cos(g * Math.PI / 180)].map(v => v.toFixed(1)).join(' ');
const ARC = (cx, cy, r, a, b) => `M${PT(cx, cy, r, a)}A${r} ${r} 0 ${b - a > 180 ? 1 : 0} 1 ${PT(cx, cy, r, b)}`;
const TX = (x, y, s, t, c = '', a = 'middle', f = 'var(--tx)', w = 700) => `<text class="${c}" x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${a}" fill="${f}">${t}</text>`;
const corto = s => esc(String(s).replace('Cameretta ', 'Cam. ').replace('Matrimoniale', 'Matrim.').replace('Salotto ', 'Sal. ').slice(0, 11));
const VESTE = `
.c{--a:#ffd98a;--a2:#e7a65a;--sub:#aab6c4;--fr:#aab5c3;--on:#231604;background:#151a22}.co .p0{background:linear-gradient(160deg,#ffe3a3,#e7a65a)}.pv{animation:pv 7s linear infinite}@keyframes pv{to{transform:translate(-30px,70px)}}`;
const SCENA = L => { const V = L.slice(0, 3), x0 = V.length === 3 ? [60, 186, 312] : V.length === 2 ? [110, 262] : [186];
return `<svg class="sc" viewBox="0 0 460 290"><defs><linearGradient id="pa" x2="0" y2="1"><stop stop-color="#2c3644"/><stop offset="1" stop-color="#212936"/></linearGradient><linearGradient id="pv" x2="0" y2="1"><stop stop-color="#3a2f25"/><stop offset="1" stop-color="#1b1815"/></linearGradient><linearGradient id="be" x2="0" y2="1"><stop stop-color="#ffe3a3" stop-opacity=".75"/><stop offset="1" stop-color="#ffe3a3" stop-opacity="0"/></linearGradient><linearGradient id="ce" x2="0" y2="1"><stop stop-color="#bfe4ff"/><stop offset="1" stop-color="#fff3cf"/></linearGradient>${LAM('la', '#6b7686', '#414b59', 7)}</defs><rect width="460" height="206" fill="url(#pa)"/><rect y="206" width="460" height="84" fill="url(#pv)"/><rect width="460" height="290" fill="#ffd98a" class="lu" style="opacity:calc(var(--m,0)*.13)"/><path d="M0 206h460" stroke="#0008" stroke-width="2"/>${V.map((v, j) => { const x = x0[j]; return FIN(v.i, x, 84, 88, 100, { b: 4 }) + `<path class="lu" d="M${x} 184H${x + 88}L${x + 60} 290H${x - 80}Z" fill="url(#be)" style="opacity:calc(var(--p${v.i},0)*.95)"/><path class="lu" d="M${x} 88H${x + 88}L${x + 88} 184H${x}Z" fill="url(#be)" style="opacity:calc(var(--p${v.i},0)*.3)"/>` + TX(x + 44, 76, 12, corto(v.nome), '', 'middle', 'var(--sub)', 600); }).join('')}<g fill="#fff1c9" class="lu" style="opacity:calc(var(--m,0)*.8)">${Array.from({ length: 14 }, (_, i) => `<circle class="pv" style="animation-delay:-${i * .5}s" cx="${40 + i * 61 % 390}" cy="${190 + i * 37 % 60}" r="${1 + i % 3 * .5}"/>`).join('')}</g><path d="M300 262q0-26 26-26h70q26 0 26 26v14H300z" fill="#0f1319" opacity=".75"/>${TX(20, 38, 26, '', 'mo', 'start')}${TX(440, 40, 30, '', 'md', 'end', 'var(--a)', 800)}${TX(20, 57, 12.5, '', 'cn', 'start', '#d5dbe3', 500)}</svg>`; };
class C extends CardBase {
  verifica(c) { if (!Array.isArray(c.tapparelle) || !c.tapparelle.length) throw new Error('Nella card manca l\'elenco "tapparelle:"'); if (c.tapparelle.some(x => !(typeof x === 'string' ? x : x && x.entity))) throw new Error('In ogni tapparella serve "entity:"'); }
  predefiniti() { return { nome: 'Tapparelle', elenco: true }; }
  getCardSize() { return 10; }
  righe() { return this.config.tapparelle.slice(0, 12).map(x => typeof x === 'string' ? { entity: x } : x); }
  stile() { return `
.c{--a:#38bdf8;--a2:#7dd3fc;--tx:#f5f7fa;--sub:#a9b3c0;--pn:#ffffff0d;--ln:#ffffff1f;--fr:#707b89;--r:14px;--on:#08121c;color:var(--tx);padding:0 0 16px}
.sc{display:block}.mv,.va,.lu{transition:transform 1.6s cubic-bezier(.4,0,.3,1),opacity 1.6s,stroke-dashoffset 1.6s}
.co{display:grid;grid-template-columns:repeat(var(--nc,4),1fr);gap:8px;padding:14px 16px 0}.co button,.f button{font-family:inherit;color:var(--tx);background:var(--pn);border:1px solid var(--ln);cursor:pointer}.co button{border-radius:var(--r);padding:11px 4px;font-size:13px;font-weight:700}.co button b{display:block;font-size:17px;line-height:1.2;color:var(--a)}.co .p0{background:var(--a);color:var(--on)}.co .p0 b{color:var(--on)}button:active{transform:scale(.96)}
.el{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 16px 0}.f{background:var(--pn);border:1px solid var(--ln);border-radius:var(--r);padding:9px;min-width:0}.f .n{font-size:12.500px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.f .v{display:flex;justify-content:space-between;font-size:11.500px;color:var(--sub);margin:2px 0 7px;white-space:nowrap}.f .v b{color:var(--a);font-size:14px}.f .g{display:flex;gap:4px}.f button{flex:1;border-radius:calc(var(--r)*.6);padding:7px 0;font-size:12px;line-height:1}
@container (max-width:340px){.el{grid-template-columns:repeat(2,1fr)}.co{grid-template-columns:repeat(2,1fr)}}${VESTE}`; }
  struttura() {
    const L = this.righe().map((x, i) => ({ ...x, nome: x.nome || this.nomeDi(x.entity), i })), nt = L.some(x => x.notte), B = [['p0', '▲', 'Apri tutto'], ['p1', '▼', 'Chiudi tutto'], ...(nt ? [['p2', '☾', 'Notte']] : []), ['p3', '■', 'Ferma']];
    return `${SCENA(L, this.config)}<div class="co" style="--nc:${B.length}">${B.map(([k, i, t]) => `<button class="${k}"><b>${i}</b>${t}</button>`).join('')}</div>${this.config.elenco === false ? '' : `<div class="el">${L.map(x => `<div class="f"><div class="n">${esc(x.nome)}${x.escludi_chiudi ? ' 🔒' : ''}</div><div class="v"><span class="s${x.i}"></span><b class="q${x.i}"></b></div><div class="g">${[['open', '▲', 'Apri'], ['stop', '■', 'Ferma'], ['close', '▼', 'Chiudi']].map(([a, s, t]) => `<button data-i="${x.i}" data-a="${a}" aria-label="${t} ${esc(x.nome)}">${s}</button>`).join('')}</div></div>`).join('')}</div>`}`;
  }
  collega() {
    const L = this.righe(), R = this.shadowRoot, on = (s, f) => { const e = this.$(s); if (e) e.onclick = f; };
    R.querySelectorAll('.g button').forEach(b => { b.onclick = () => this.muovi([L[b.dataset.i]], b.dataset.a); });
    R.querySelectorAll('.fi').forEach(b => { b.onclick = () => this.dettagli(L[b.dataset.i].entity); });
    on('.p0', () => this.muovi(L, 'open')); on('.p1', () => this.muovi(L.filter(x => !x.escludi_chiudi), 'close')); on('.p2', () => this.muovi(L.filter(x => x.notte), 'close')); on('.p3', () => this.muovi(L, 'stop'));
  }
  // chi non comunica la posizione viene ricordato con l'ultimo comando dato da questa card
  memo(id, v) { const k = 'tapparelle-ladysman:' + id; try { if (v !== undefined) localStorage.setItem(k, v); const r = localStorage.getItem(k); return r === null ? null : +r; } catch (e) { this._me = this._me || {}; if (v !== undefined) this._me[id] = v; return this._me[id] ?? null; } }
  muovi(l, a) { const ids = l.map(x => x.entity); if (!ids.length) return; if (a !== 'stop') ids.forEach(i => this.memo(i, a === 'open' ? 100 : 0)); this.servizio('cover', a + '_cover', { entity_id: ids }); this.disegna(); }
  leggi(x) {
    const s = this.st(x.entity), e = s ? s.state : 'unavailable', p = s ? parseFloat(s.attributes.current_position) : NaN, m = x.stato && this.ok(x.stato) ? this.st(x.stato).state.toLowerCase() : '';
    if (e === 'unavailable') return { p: 0, t: 'Assente', x: '—', no: true };
    const v = Number.isFinite(p) ? p : /^(aperta|open|on|100)$/.test(m) ? 100 : /^(chiusa|closed|off|0)$/.test(m) ? 0 : /met|semi/.test(m) ? 50 : e === 'open' || e === 'opening' ? 100 : e === 'closed' || e === 'closing' ? 0 : this.memo(x.entity);
    if (v == null) return { p: 0, t: 'Da usare', x: '?', no: true };
    return { p: v, x: `${Math.round(v)}%`, t: e === 'opening' ? 'Apre…' : e === 'closing' ? 'Chiude…' : v >= 95 ? 'Aperta' : v <= 5 ? 'Chiusa' : 'A metà', k: e };
  }
  disegna() {
    const K = this.$('.c'), D = this.righe().map(x => this.leggi(x)), ok = D.filter(d => !d.no), M = ok.length ? ok.reduce((a, d) => a + d.p, 0) / ok.length : 0;
    D.forEach((d, i) => { K.style.setProperty(`--p${i}`, d.p / 100); this.testo(`.s${i}`, d.t); this.testo(`.q${i}`, d.x); this.testo(`.z${i}`, d.x); });
    K.style.setProperty('--m', (M / 100).toFixed(3)); const n = f => ok.filter(f).length, a = n(d => d.p >= 95), h = n(d => d.p < 95 && d.p > 5), c = n(d => d.p <= 5);
    this.testo('.md', `${Math.round(M)}%`); this.testo('.cn', `${a} ${a === 1 ? 'aperta' : 'aperte'} · ${h} a metà · ${c} ${c === 1 ? 'chiusa' : 'chiuse'}`); this.testo('.mo', this.config.nome);
  }
}
if (!customElements.get('ha-card-tapparelle-raggi')) customElements.define('ha-card-tapparelle-raggi', C);
window.customCards = window.customCards || [];
window.customCards.push({ type: 'ha-card-tapparelle-raggi', name: 'Tapparelle: raggi nella stanza', description: 'Card animata di Ladysman183' });
})();
