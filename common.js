// Wspólny kod ekranu prowadzącego i telefonów graczy.
// Łączność na żywo: Supabase Realtime (kanał broadcast, bez bazy danych).
// Tryb testowy bez internetu: dopisz do adresu ?local=1 (działa między kartami jednej przeglądarki).
window.Q = {
  VERSION: "Nowa wersja 10 · nowe kategorie i punkty za kategorie",
  SUPABASE_URL: "https://btkqywzhcdpimbsvrwfd.supabase.co",
  SUPABASE_KEY: "sb_publishable_malGfzTjMgNQ2MGKzQh7EQ_qikTTY_r",

  esc: s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])),
  // gwiazdka, bombka, choinka, prezent
  SHAPES: [
    '<svg class="shape" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.6l-6.4 3.5L7 14 1.7 9l7.2-.9z"/></svg>',
    '<svg class="shape" viewBox="0 0 24 24" aria-hidden="true"><rect x="10" y="1.5" width="4" height="4" rx="1"/><circle cx="12" cy="14" r="8.5"/></svg>',
    '<svg class="shape" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5l6 8h-3l5 7H4l5-7H6z"/><rect x="10" y="16.5" width="4" height="5"/></svg>',
    '<svg class="shape" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h18v4H3zM4.5 13h15v9h-15z"/><path d="M12 9c-2-5-7-5-6-2s6 2 6 2c0 0 5 1 6-2s-4-3-6 2z" fill="none" stroke="currentColor" stroke-width="2"/></svg>'
  ],
  NAMES: ["Gwiazdka", "Bombka", "Choinka", "Prezent"],
  EVENTS: ["state", "join", "joinerr", "answer", "hello"],
  local: new URLSearchParams(location.search).has("local"),

  rid(n) { const a = new Uint32Array(n); crypto.getRandomValues(a); return [...a].map(x => "abcdefghijkmnpqrstuvwxyz23456789"[x % 32]).join(""); },
  roomCode() { const a = new Uint32Array(4); crypto.getRandomValues(a); return [...a].map(x => "ABCDEFGHJKLMNPRSTUVWXYZ"[x % 23]).join(""); },

  // Połącz z pokojem. onMsg(event, payload); onStatus(true|false). Zwraca {send(event, payload)}.
  connect(room, onMsg, onStatus) {
    if (this.local) {
      const bc = new BroadcastChannel("xmasquiz-" + room);
      bc.onmessage = e => onMsg(e.data.event, e.data.payload);
      setTimeout(() => onStatus(true), 50);
      return { send: (event, payload) => bc.postMessage({ event, payload }) };
    }
    if (!window.supabase) { setTimeout(() => onStatus(false), 0); return { send() {} }; }
    const sb = window.supabase.createClient(this.SUPABASE_URL, this.SUPABASE_KEY, { realtime: { params: { eventsPerSecond: 20 } } });
    const ch = sb.channel("xmasquiz-" + room, { config: { broadcast: { self: false, ack: false } } });
    for (const ev of this.EVENTS) ch.on("broadcast", { event: ev }, m => onMsg(ev, m.payload));
    let ok = false;
    ch.subscribe(st => { ok = st === "SUBSCRIBED"; onStatus(ok); });
    return { send: (event, payload) => { if (ok) ch.send({ type: "broadcast", event, payload }).catch(() => {}); } };
  },

  // ekran nie gaśnie w trakcie gry (tam, gdzie przeglądarka pozwala)
  async keepAwake() {
    try { if (navigator.wakeLock && !this._wl) { this._wl = await navigator.wakeLock.request("screen"); this._wl.addEventListener("release", () => { this._wl = null; }); } } catch (e) {}
  },


  // ---- statystyki: ranking i wyniki końcowe (ekran prowadzącego i telefony) ----
  sec(ms) { return (ms / 1000).toFixed(1).replace(".", ",") + " s"; },
  rk(list, p) { return 1 + list.filter(x => x.score > p.score).length; },
  rankRows(list, done, meId) {
    return list.map(p => `<div class="row${p.id === meId ? " me" : ""}"><span class="pl">${this.rk(list, p)}.</span><span class="nm">${this.esc(p.name)}${p.id === meId ? " (Ty)" : ""}<small class="ok">${p.ok || 0}/${done} dobrze</small></span><span class="gn">${p.last && p.last.gain ? "+" + p.last.gain : ""}</span><span class="pt">${p.score}</span></div>`).join("");
  },
  statsTable(list, done, meId) {
    return `<div class="scroll"><table class="stats"><thead><tr><th>#</th><th>Gracz</th><th>Dobrze</th><th title="Najdłuższa seria dobrych odpowiedzi">Seria</th><th title="Średni czas dobrej odpowiedzi">Czas</th><th>Pkt</th></tr></thead><tbody>${list.map(p => `<tr${p.id === meId ? ' class="me"' : ""}><td>${this.rk(list, p)}.</td><td class="nmc">${this.esc(p.name)}</td><td>${p.ok || 0}/${done}</td><td>${p.best || 0}</td><td>${p.avg ? this.sec(p.avg) : "–"}</td><td><b>${p.score}</b></td></tr>`).join("")}</tbody></table></div><p class="stats-note">Seria: najwięcej dobrych odpowiedzi z rzędu. Czas: średni czas dobrej odpowiedzi.</p>`;
  },
  // podział punktów na kategorie: cats = [{k, name, n}], gracze mają cp {kat: pkt} i co {kat: dobre}
  catStats(list, cats, meId) {
    if (!cats || !cats.length || !list.length) return "";
    const pts = (p, k) => (p.cp && p.cp[k]) || 0, ok = (p, k) => (p.co && p.co[k]) || 0;
    const box = c => {
      const s = list.slice().sort((a, b) => pts(b, c.k) - pts(a, c.k) || ok(b, c.k) - ok(a, c.k) || a.name.localeCompare(b.name, "pl"));
      const place = p => 1 + s.filter(x => pts(x, c.k) > pts(p, c.k)).length;
      let shown = s.slice(0, 3); const me = s.find(p => p.id === meId);
      if (me && !shown.includes(me)) shown = shown.concat(me);
      const top = pts(s[0], c.k);
      return `<div class="cbox"><div class="ch"><span class="cat ${this.esc(c.k)}">${this.esc(c.name)}</span><small>${c.n} ${c.n === 1 ? "pytanie" : c.n < 5 ? "pytania" : "pytań"}</small></div>${top > 0
        ? shown.map(p => `<div class="crow${p.id === meId ? " me" : ""}"><span>${place(p)}.</span><span class="cn">${this.esc(p.name)}${p.id === meId ? " (Ty)" : ""}</span><span class="co">${ok(p, c.k)}/${c.n}</span><b>${pts(p, c.k)}</b></div>`).join("")
        : `<div class="crow"><span></span><span class="cn mute">Nikt nie zdobył tu punktów</span></div>`}</div>`;
    };
    return `<div class="panel"><h3 class="disp" style="font-size:24px;margin-bottom:10px">Punkty w kategoriach</h3><div class="cstats">${cats.map(box).join("")}</div><p class="stats-note">Liczby: dobre odpowiedzi w kategorii i zdobyte w niej punkty (z bonusem za serię).</p></div>`;
  },
  awards(list) {
    const out = [], names = arr => arr.map(p => this.esc(p.name)).join(", ");
    const fast = list.filter(p => p.ok > 0 && p.avg);
    if (fast.length) { const m = Math.min(...fast.map(p => p.avg)); out.push(["Najszybsze palce", names(fast.filter(p => p.avg === m)), `średnio ${this.sec(m)} na dobrą odpowiedź`]); }
    const mo = Math.max(0, ...list.map(p => p.ok || 0));
    if (mo > 0) out.push(["Najwięcej trafień", names(list.filter(p => (p.ok || 0) === mo)), `${mo} dobrych odpowiedzi`]);
    const mb = Math.max(0, ...list.map(p => p.best || 0));
    if (mb >= 2) out.push(["Najdłuższa seria", names(list.filter(p => (p.best || 0) === mb)), `${mb} dobrych z rzędu`]);
    return out.length ? `<div class="awards">${out.map(([t, n, d]) => `<div class="award pop"><span>${t}</span><b>${n}</b><small>${d}</small></div>`).join("")}</div>` : "";
  },

  // ---- muzyka: melodie grane w przeglądarce (Web Audio), bez plików z nagraniami ----
  // Telefony grają dźwięk dopiero po dotknięciu ekranu, więc unlockAudio() wołamy przy każdym kliknięciu.
  audio: null, _voices: [],
  unlockAudio() {
    try {
      if (!this.audio) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; this.audio = new AC(); }
      if (this.audio.state === "suspended") this.audio.resume();
    } catch (e) {}
    return this.audio;
  },
  freq(n) {
    const m = /^([A-G])(#|b)?(\d)$/.exec(n); if (!m) return 0;
    const midi = 12 * (+m[3] + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
    return 440 * 2 ** ((midi - 69) / 12);
  },
  stopMelody() { for (const o of this._voices) try { o.stop(); } catch (e) {} this._voices = []; clearTimeout(this._endT); },
  // m = {bpm, notes:"E4 E4:.5 R:.5 …"}; zwraca czas trwania w sekundach
  playMelody(m, onEnd) {
    const ac = this.unlockAudio(); if (!ac || !m) return 0;
    this.stopMelody();
    const beat = 60 / (m.bpm || 100), out = ac.createGain(); out.gain.value = 0.25; out.connect(ac.destination);
    let t = ac.currentTime + 0.08;
    for (const tok of m.notes.trim().split(/\s+/)) {
      const [n, len] = tok.split(":"), d = (len ? parseFloat(len) : 1) * beat, f = this.freq(n);
      if (f) {
        const o = ac.createOscillator(), g = ac.createGain(), end = t + d * 0.92;
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(1, t + 0.015);
        g.gain.setValueAtTime(1, Math.max(t + 0.02, end - 0.05)); g.gain.exponentialRampToValueAtTime(0.0001, end);
        o.connect(g); g.connect(out); o.start(t); o.stop(end + 0.02); this._voices.push(o);
      }
      t += d;
    }
    const dur = t - ac.currentTime;
    this._endT = setTimeout(() => { this._voices = []; onEnd && onEnd(); }, dur * 1000);
    return dur;
  },

  deadline: 0,
  setRemaining(ms) { this.deadline = performance.now() + ms; },
  left() { return Math.max(0, this.deadline - performance.now()); },
  store: {
    // w trybie testowym każda karta to osobny „telefon”, więc pamięć jest per karta
    get(k) { try { return JSON.parse((Q.local ? sessionStorage : localStorage).getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { (Q.local ? sessionStorage : localStorage).setItem(k, JSON.stringify(v)); } catch (e) {} }
  }
};
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && Q._wlWanted) Q.keepAwake(); });
document.addEventListener("pointerdown", () => Q.unlockAudio(), true);
