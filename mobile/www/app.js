// Spell Buddy for Android: fixes spelling as you type and helps you practise. Copyright (C) 2026 carol. GNU AGPL v3 or later.
"use strict";
const main = $("main"), dict = new Set(WORDS.map(w => w.toLowerCase()));
const common = new Set([...Object.keys(STARTERS), ...Object.values(FIXES)].map(w => w.toLowerCase()));
for (const w of common) for (const x of w.split(" ")) dict.add(x);
let mine = store.get("words", {}), personal = new Set(store.get("personal", [])), opts = Object.assign({ fix: true, spell: true }, store.get("opts", {})), page = "Write";
const saveWords = () => store.set("words", mine);
const fixOf = w => Object.prototype.hasOwnProperty.call(FIXES, w) ? FIXES[w] : null;
const matchCase = (o, s) => o.length > 1 && o === o.toUpperCase() ? s.toUpperCase() : /^[A-Z]/.test(o) ? s[0].toUpperCase() + s.slice(1) : s;
const spellOut = w => [...w].map(c => c === "'" ? "apostrophe" : c === " " ? "space" : /[A-Z]/.test(c) ? "capital " + c : c).join(", ");
function dist(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i-1][j] + 1, d[i][j-1] + 1, d[i-1][j-1] + (a[i-1] === b[j-1] ? 0 : 1));
    if (i > 1 && j > 1 && a[i-1] === b[j-2] && a[i-2] === b[j-1]) d[i][j] = Math.min(d[i][j], d[i-2][j-2] + 1); }
  return d[a.length][b.length];
}
function edits(w) {
  const out = new Set(), L = "abcdefghijklmnopqrstuvwxyz'";
  for (let i = 0; i <= w.length; i++) { const a = w.slice(0, i), b = w.slice(i);
    if (b) out.add(a + b.slice(1)); if (b.length > 1) out.add(a + b[1] + b[0] + b.slice(2));
    for (const c of L) { out.add(a + c + b); if (b) out.add(a + c + b.slice(1)); } }
  return out;
}
function correct(w) { const l = w.replace(/’/g, "'").toLowerCase(); if (personal.has(l)) return true; if (fixOf(l)) return w === fixOf(l); return l.length < 2 || dict.has(l) || (l.endsWith("'s") && dict.has(l.slice(0, -2))); }
function suggest(w, n) {
  const l = w.replace(/’/g, "'").toLowerCase(), e1 = edits(l); let c = [...e1].filter(x => dict.has(x));
  if (!c.length && l.length <= 12) { const s = new Set(); for (const e of e1) for (const x of edits(e)) if (dict.has(x)) s.add(x); c = [...s]; }
  const k = x => [dist(l, x), common.has(x) ? 0 : 1, x[0] === l[0] ? 0 : 1, Math.abs(x.length - l.length)];
  c = c.map(x => [k(x), x]).sort((a, b) => { for (let i = 0; i < 4; i++) if (a[0][i] !== b[0][i]) return a[0][i] - b[0][i]; return a[1] < b[1] ? -1 : 1; }).map(x => x[1]);
  if (fixOf(l)) c.unshift(fixOf(l));
  return [...new Set(c)].filter(x => x !== l).slice(0, n || 6).map(x => matchCase(w, x));
}
function best(w) {
  const l = w.replace(/’/g, "'").toLowerCase(); if (fixOf(l)) return matchCase(w, fixOf(l));
  const s = suggest(w, 3); if (!s.length) return null;
  const d = dist(l, s[0].toLowerCase()); if (d > (l.length <= 4 ? 1 : 2)) return null;
  // Two equally good guesses: ask instead of changing the word.
  if (s[1] && dist(l, s[1].toLowerCase()) === d && !common.has(s[0].toLowerCase())) return null;
  return s[0];
}
function miss(w) { if (w.includes(" ")) return; const k = STARTERS[w] ? w : w.toLowerCase(), e = mine[k] || (mine[k] = { misses: 0, streak: 0, learned: false }); e.misses++; e.streak = 0; e.learned = false; saveWords(); }
function skip(text, a, b) { const w = text.slice(a, b); if (w.length > 1 && w === w.toUpperCase()) return true; while (a > 0 && !/\s/.test(text[a-1])) a--; while (b < text.length && !/\s/.test(text[b])) b++; return /[\d@\/\\_#=&]|\w\.\w/.test(text.slice(a, b)); }
const ignored = new Set();
function writePage() {
  const t = el("textarea", { rows: 8, value: store.get("text", ""), spellcheck: false, autocapitalize: "sentences" }); t.setAttribute("autocorrect", "off"); t.setAttribute("autocomplete", "off");
  const box = el("div"); let undo = null, last = t.value;
  const set = (a, b, r) => { t.value = t.value.slice(0, a) + r + t.value.slice(b); last = t.value; store.set("text", t.value); };
  t.addEventListener("input", () => {
    const grew = t.value.length === last.length + 1; last = t.value; store.set("text", t.value);
    const p = t.selectionStart; if (!opts.fix || !grew || !/[\s.,!?;:]/.test(t.value[p-1] || "")) return;
    const m = /[A-Za-z]+(?:['’][A-Za-z]+)*$/.exec(t.value.slice(0, p-1)); if (!m) return;
    const w = m[0], a = m.index, b = p - 1; if (skip(t.value, a, b) || ignored.has(w.toLowerCase()) || correct(w)) return;
    const r = best(w); if (!r) { miss0(w); return; }
    undo = { before: t.value, word: w }; set(a, b, r); const np = p + r.length - w.length; t.setSelectionRange(np, np); miss(r);
    undo.after = t.value; say(`Fixed ${w} to ${r}` + (opts.spell ? ", " + spellOut(r) : ""));
  });
  const miss0 = w => say(`Not sure about ${w}. Use Check spelling.`);
  function check() {
    box.textContent = ""; const re = /[A-Za-z]+(?:['’][A-Za-z]+)*/g; let m;
    while ((m = re.exec(t.value))) {
      const w = m[0], a = m.index, b = a + w.length; if (skip(t.value, a, b) || ignored.has(w.toLowerCase()) || correct(w)) continue;
      const s = suggest(w), h = el("h2", { textContent: "Check this word: " + w, tabIndex: -1 }); box.append(h);
      for (const x of s) box.append(button("Change to " + x, () => { if (t.value.slice(a, b) !== w) return check(); set(a, b, x); miss(x); check(); }));
      box.append(button("Skip " + w, () => { ignored.add(w.toLowerCase()); check(); }), button("It is right, remember " + w, () => { personal.add(w.toLowerCase()); store.set("personal", [...personal]); check(); }));
      h.focus(); say(`${w}, ${spellOut(w)}. ` + (s.length ? `Best guess: ${s[0]}.` : "No suggestions.")); return;
    }
    say("No spelling mistakes found.");
  }
  main.append(field("Write here", t), button("Check spelling", check), box, button("Undo last fix", () => { if (!undo || undo.after !== t.value) return say("Nothing to undo."); t.value = last = undo.before; store.set("text", t.value); ignored.add(undo.word.toLowerCase()); say("Put back " + undo.word); undo = null; }),
    button("Read it aloud", () => say(t.value || "Nothing written yet.")), button("Share what I wrote", () => shareText("From Spell Buddy", t.value)), button("Clear", () => { if (confirm("Clear everything you wrote?")) { set(0, t.value.length, ""); say("Cleared."); } }));
}
function practise() {
  let word = "", tries = 0; const hint = el("p"), i = el("input", { type: "text", autocapitalize: "off", spellcheck: false }); i.setAttribute("autocomplete", "off"); i.setAttribute("autocorrect", "off");
  // Practice words must be heard, so the phone's voice says them even with TalkBack on.
  const speak = x => { if (native) native.speak(x, prefs.rate, true); };
  const hear = () => speak(word + ". " + (STARTERS[word] ? STARTERS[word][0] : "") + " " + word);
  function next() { const own = Object.keys(mine).filter(w => !mine[w].learned && w !== word), all = Object.keys(STARTERS).filter(w => !(mine[w] || {}).learned && w !== word); const pool = own.length && Math.random() < .7 ? own : all.length ? all : own.length ? own : Object.keys(STARTERS); word = pick(pool); tries = 0; i.value = ""; hint.textContent = ""; $("status").textContent = "Listen, then type the word."; i.focus(); hear(); }
  function check() {
    const g = i.value.trim().replace(/’/g, "'"); if (!g) return hear();
    if (g.toLowerCase() === word.toLowerCase()) {
      const e = mine[word] || (mine[word] = { misses: 0, streak: 0, learned: false }); let extra = "";
      if (!tries) { e.streak++; if (e.streak >= 3) { e.learned = true; extra = " You have learned this word!"; } saveWords(); }
      tone([[660,.1],[880,.15]]); hint.textContent = ""; say(`Right! ${word}, ${spellOut(word)}.${extra} Press Next word.`); return; }
    if (!tries) miss(word); tries++; tone([[220,.25]]);
    const n = [...word].findIndex((c, k) => c.toLowerCase() !== (g[k] || "").toLowerCase());
    say(n < 0 ? "Too many letters at the end. Try again." : !g[n] ? `So far so good, but it needs more letters. Next is ${word[n]}.` : `Letter ${n+1} should be ${word[n]}, you typed ${g[n]}. Try again.`);
    if (tries > 1 && STARTERS[word]) hint.textContent = "Tip: " + STARTERS[word][1];
  }
  i.addEventListener("keydown", e => { if (e.key === "Enter") check(); });
  main.append(button("Hear the word", hear), field("Type the word you hear", i), button("Check", check), button("Next word", next), button("Spell it for me", () => { if (!tries) miss(word); tries++; say(spellOut(word)); }), button("Hear a tip", () => say(STARTERS[word] ? STARTERS[word][1] : spellOut(word))), hint);
  setTimeout(next, 600);
}
function wordsPage() {
  const i = el("input", { type: "text", autocapitalize: "off" });
  main.append(field("Add a word to practise", i), button("Add word", () => { const w = i.value.trim().toLowerCase(); if (!/^[a-z']+$/.test(w)) return say("Type one word."); mine[w] = mine[w] || { misses: 0, streak: 0, learned: false }; mine[w].learned = false; saveWords(); go("My words"); say("Added " + w); }));
  const ws = Object.keys(mine).sort(); if (!ws.length) main.append(el("p", { textContent: "Words you get wrong will appear here." }));
  for (const w of ws) main.append(el("h2", { textContent: w }), el("p", { textContent: mine[w].learned ? "Learned" : `Missed ${mine[w].misses}, right in a row ${mine[w].streak} of 3` }), button("Hear " + w, () => say(w + ", " + spellOut(w))), button("Remove " + w, () => { delete mine[w]; saveWords(); go("My words"); say("Removed."); }));
}
function settingsPage() {
  const d = settingsPanel(); d.open = true; main.append(d);
  for (const [k, t] of [["fix", "Fix mistakes as I type"], ["spell", "Spell out the fixed word"]]) main.append(el("label", { className: "check" }, el("input", { type: "checkbox", checked: opts[k], onchange: e => { opts[k] = e.target.checked; store.set("opts", opts); } }), " " + t));
}
const PAGES = { Write: writePage, Practise: practise, "My words": wordsPage, Settings: settingsPage };
function go(n) { page = n; main.textContent = ""; $("status").textContent = ""; $("title").textContent = "Spell Buddy: " + n; for (const b of $("nav").children) b.setAttribute("aria-current", b.textContent === n ? "page" : "false"); $("title").focus(); PAGES[n](); }
for (const n in PAGES) $("nav").append(button(n, () => go(n)));
window.appBack = () => { if (page === "Write") return false; go("Write"); return true; };
go("Write");
