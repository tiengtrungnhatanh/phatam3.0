/* Học phát âm 拼音 — khung trình chiếu và các trang bài học */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = window.AU;
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- âm thanh ---------- */
let longPlayers = [];
const player = new Audio();
let token = 0, lit = null, timers = [];
const src = f => 'a/' + (f.includes('.') ? f : f + '.m4a');
function stopAudio() { token++; player.pause(); player.onended = null; if (lit) lit.classList.remove('playing'); lit = null; }
function play(f, node) {
  stopAudio(); longPlayers.forEach(a => a.pause()); if (!f) return Promise.resolve();
  const my = token;
  player.src = src(f);
  if (node) { lit = node; node.classList.add('playing'); }
  return new Promise(res => {
    player.onended = () => { if (my === token && lit) { lit.classList.remove('playing'); lit = null; } res(my === token); };
    player.play().catch(() => res(false));
  });
}
async function playSeq(list) { // [[file,node]]
  for (const [f, n] of list) {
    const p = play(f, n); const my = token;
    if (!await p || my !== token) return;
    await new Promise(r => setTimeout(r, 350));
    if (my !== token) return;
  }
}
const later = (fn, ms) => { const t = setTimeout(fn, ms); timers.push(t); return t; };
let ac;
function sfx(kind) {
  ac = ac || new (window.AudioContext || window.webkitAudioContext)();
  const notes = { ok: [660, 880, 1175], no: [220, 165], win: [523, 659, 784, 1047, 784, 1047], tick: [900], pop: [320, 640] }[kind];
  notes.forEach((f, i) => {
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09;
    o.type = kind === 'no' ? 'square' : 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(kind === 'tick' ? .04 : .12, t); g.gain.exponentialRampToValueAtTime(.001, t + .16);
    o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .18);
  });
}

/* ---------- pinyin ---------- */
const MARK = { a: 'āáǎà', o: 'ōóǒò', e: 'ēéěè', i: 'īíǐì', u: 'ūúǔù', ü: 'ǖǘǚǜ' };
function mark(s, t) {
  s = s.replace(/v/g, 'ü'); if (!t) return s;
  let i = s.indexOf('a'); if (i < 0) i = s.indexOf('e'); if (i < 0) i = s.indexOf('ou');
  if (i < 0) for (let k = s.length - 1; k >= 0; k--) if (MARK[s[k]]) { i = k; break; }
  return s.slice(0, i) + MARK[s[i]][t - 1] + s.slice(i + 1);
}
function toneOf(p) { for (const v in MARK) for (let t = 0; t < 4; t++) if (p.includes(MARK[v][t])) return t + 1; return 0; }
function colorPy(s) { return '<span class="pl">' + s.split(' ').map(x => `<span class="t${toneOf(x)}">${x}</span>`).join(' ') + '</span>'; }
const TONE_PATH = ['', 'M15 22 H185', 'M20 85 L180 18', 'M18 45 Q75 120 105 90 Q135 70 182 30', 'M20 15 L180 92'];
const toneSvg = t => `<svg viewBox="0 0 200 110"><g stroke="#e3e5f6" stroke-width="2">${[18, 40, 62, 84, 102].map(y => `<path d="M8 ${y}H192"/>`).join('')}</g><path d="${TONE_PATH[t]}" fill="none" stroke="var(--t${t})" stroke-width="12" stroke-linecap="round"/></svg>`;

/* ---------- trang ---------- */
const PAGES = [];
const page = (group, title, render, sub = '', tag = group) => PAGES.push({ group, title, render, sub, tag });

function playerBar(file, label = 'Nghe cả bài') {
  const box = el('div', 'player', `<button class="btn c pl">${I('play')} ${label}</button><button class="btn w bk">${I('back')} 5 giây</button><span class="t0m">0:00</span><input type="range" min="0" max="1000" value="0"><span class="t1m">--:--</span><button class="btn w fw">5 giây ${I('fwd')}</button>`);
  const a = new Audio(src(file)); a.preload = 'metadata';
  const pl = $('.pl', box), rg = $('input', box);
  const f = s => isFinite(s) ? Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0') : '--:--';
  a.onloadedmetadata = () => $('.t1m', box).textContent = f(a.duration);
  a.ontimeupdate = () => { $('.t0m', box).textContent = f(a.currentTime); if (a.duration) rg.value = a.currentTime / a.duration * 1000; };
  a.onplay = () => { stopAudio(); pl.innerHTML = I('pause') + ' Tạm dừng'; };
  a.onpause = () => pl.innerHTML = I('play') + (a.ended ? ' Nghe lại' : ' Nghe tiếp');
  pl.onclick = () => a.paused ? a.play() : a.pause();
  rg.oninput = () => { if (a.duration) a.currentTime = rg.value / 1000 * a.duration; };
  $('.bk', box).onclick = () => a.currentTime = Math.max(0, a.currentTime - 5);
  $('.fw', box).onclick = () => a.currentTime = Math.min(a.duration || 0, a.currentTime + 5);
  box.audio = a; longPlayers.push(a);
  return box;
}

/* thẻ thanh mẫu / vận mẫu: [kí hiệu, cách đọc, file, nổi bật] */
function cards(items, cols, w, h, note) {
  return s => {
    const g = el('div', 'snd'); g.style.gridTemplateColumns = `repeat(${cols},${w}px)`; g.style.gridAutoRows = h + 'px';
    for (const [k, vi, file] of items) {
      const b = el('button', file ? '' : 'mute', `${h >= 190 ? tongueArt(k) || (A.F[k] || k === 'ueng' || k === 'er' ? (h >= 190 && k.length === 1 && 'aoeiuü'.includes(k) ? mouthArt(k) : mouthSeq(k)) : '') : ''}${'ptkqc'.includes(k) && k.length === 1 || k === 'ch' ? puffArt() : ''}<b>${k}</b><span>${vi}</span>`);
      b.onclick = () => play(file, b); g.append(b);
    }
    s.append(g);
    if (note) s.append(el('div', 'note', note));
    const r = el('div', 'row'), all = el('button', 'btn', I('play') + ' Đọc lần lượt cả trang');
    all.onclick = () => playSeq($$('button', g).map((b, i) => [items[i][2], b]).filter(x => x[0]));
    const st = el('button', 'btn w', I('stop') + ' Dừng'); st.onclick = stopAudio;
    r.append(all, st); s.append(r);
  };
}
const ini = (k, vi) => [k, vi, A.I[k]];
const fin = (k, vi) => [k, vi, A.F[k]];

/* bảng ghép âm */
const spell = (i, f) => {
  if (!i) return { i: 'yi', ia: 'ya', ie: 'ye', iao: 'yao', iu: 'you', ian: 'yan', in: 'yin', iang: 'yang', ing: 'ying', iong: 'yong', u: 'wu', ü: 'yu', üe: 'yue', üan: 'yuan', ün: 'yun' }[f] || f;
  if ('jqx'.includes(i)) f = f.replace('ü', 'u');
  return i + f;
};
function table(finals, rows, opt = {}) { // rows: [[thanh mẫu, 'f1 f2 ...']]
  return s => {
    const t = el('table', 'tb'), n = rows.length, rh = Math.min(62, Math.floor((560 - n * 4) / (n + 1))), cw = Math.min(170, Math.floor(1350 / finals.length));
    const head = el('tr', '', `<th class="x" style="width:90px;height:${rh}px">Thanh mẫu \\ Vận mẫu</th>`);
    finals.forEach(f => { const th = el('th', '', f); th.style.width = cw + 'px'; th.onclick = () => play(A.F[f], th); head.append(th); });
    t.append(head);
    for (const [i, has] of rows) {
      const tr = el('tr'), ok = new Set(has === '*' ? finals : has.split(' '));
      const th = el('th', 'r', i || '∅'); th.style.height = rh + 'px'; th.onclick = () => play(A.I[i], th); tr.append(th);
      for (const f of finals) {
        const sy = ok.has(f) ? spell(i, f) : '', file = A.S[sy];
        const td = el('td', sy && file ? '' : 'e', sy);
        if (file) td.onclick = () => play(file, td);
        tr.append(td);
      }
      t.append(tr);
    }
    s.append(t);
    s.append(el('div', 'hint', 'Bấm vào ô để nghe · bấm ô tím (vận mẫu) hoặc ô cam (thanh mẫu) để nghe riêng từng phần'));
    if (opt.long) s.append(playerBar(A.L[opt.long], 'Nghe cả bảng'));
  };
}

/* luyện 4 thanh */
function tones4(list, long, cols = 2) {
  return s => {
    const g = el('div', 'tones'); g.style.gridTemplateColumns = `repeat(${cols},auto)`;
    for (const sy of list) {
      const row = el('div', 'trow'), bs = [1, 2, 3, 4].map(t => {
        const b = el('button', 't' + t, mark(sy, t)), f = A.T[sy + t];
        b.onclick = () => play(f, b); row.append(b); return [f, b];
      });
      const all = el('button', 'all', I('play')); all.onclick = () => playSeq(bs); row.append(all);
      g.append(row);
    }
    s.append(g);
    if (long) s.append(playerBar(A.L[long], 'Nghe cả bài đọc'));
  };
}

/* lưới từ: [key, pinyin, hán, nghĩa] */
const WORDS = [];
function wordGrid(items, cols, w, h, long, note) {
  for (const [k, py, zh] of items) if (!WORDS.some(x => x.k === k)) WORDS.push({ k, py, zh, file: A.W[k] });
  return s => {
    const g = el('div', cols > 5 ? 'words tight' : 'words'); g.style.gridTemplateColumns = `repeat(${cols},${w}px)`; g.style.gridAutoRows = h + 'px';
    for (const [k, py, zh, vi] of items) {
      const b = el('button', '', `${wordArt(k)}<div><span class="py">${colorPy(py)}</span><span class="zh">${zh}</span><span class="vi">${vi}</span></div>`);
      b.onclick = () => play(A.W[k], b);
      g.append(b);
    }
    if (note) s.append(el('div', 'note', note));
    s.append(g);
    const r = el('div', 'row'), hide = el('button', 'btn w', 'Ẩn / hiện pinyin'), all = el('button', 'btn', I('play') + ' Đọc lần lượt'), st = el('button', 'btn w', I('stop') + ' Dừng');
    hide.onclick = () => g.classList.toggle('nopy');
    all.onclick = () => playSeq($$('button', g).map((b, i) => [A.W[items[i][0]], b]));
    st.onclick = stopAudio;
    r.append(all, st, hide); s.append(r);
    if (long) s.append(playerBar(A.L[long], 'Nghe cả bài đọc'));
  };
}
const W_ = str => str.trim().split('\n').map(l => l.trim().split('|'));

/* bài nghe: items: [đề, [lựa chọn], đáp án (chỉ số), cần nghe lại] */
function exercise(id, items, cols, w) {
  return s => {
    const au = A.AUD[id], store = 'pyKey-' + id;
    let fix = {}; try { fix = JSON.parse(localStorage.getItem(store) || '{}'); } catch (e) { }
    const key = i => i in fix ? fix[i] : items[i][2];
    let editing = false; const sel = {};
    const bar = el('div', 'exbar'), g = el('div', 'exg'), score = el('span', 'score');
    g.style.gridTemplateColumns = `repeat(${cols},${w}px)`;
    const rows = items.map(([stem, ops, ans, warn], i) => {
      const q = el('div', 'q' + (warn ? ' warn' : ''), `<button class="sp">${i + 1}${I('speaker', 17)}</button>${stem ? `<span class="stem">${stem}</span>` : ''}<span class="ops"></span>`);
      $('.sp', q).onclick = e => play(au.items[i], e.currentTarget);
      ops.forEach((o, k) => {
        const b = el('button', '', o);
        b.onclick = () => {
          if (editing) { fix[i] = k; try { localStorage.setItem(store, JSON.stringify(fix)); } catch (e) { } paint(i, true); return; }
          sel[i] = k; paint(i);
        };
        $('.ops', q).append(b);
      });
      g.append(q); return q;
    });
    function paint(i, show) {
      $$('.ops button', rows[i]).forEach((b, k) => { b.className = show ? (k === key(i) ? 'ok' : sel[i] === k ? 'no' : '') : (sel[i] === k ? 'sel' : ''); });
    }
    const btn = (t, cls, fn) => { const b = el('button', 'btn ' + cls, t); b.onclick = () => fn(b); bar.append(b); return b; };
    btn(I('check') + ' Chấm điểm', 'c', () => {
      let ok = 0, done = 0;
      rows.forEach((q, i) => { if (i in sel) { done++; paint(i, true); if (sel[i] === key(i)) ok++; } });
      score.textContent = done ? `Đúng ${ok}/${items.length}` : 'Chưa chọn câu nào'; if (done) sfx(ok === items.length ? 'win' : 'ok');
    });
    btn('Hiện đáp án', '', () => rows.forEach((q, i) => paint(i, true)));
    btn('Làm lại', 'w', () => { for (const k in sel) delete sel[k]; rows.forEach((q, i) => paint(i)); score.textContent = ''; });
    btn(I('pen') + ' Sửa đáp án', 'w', b => {
      editing = !editing; b.classList.toggle('on', editing); b.innerHTML = editing ? 'Xong sửa' : I('pen') + ' Sửa đáp án';
      rows.forEach((q, i) => paint(i, editing));
      score.textContent = editing ? 'Bấm đáp án đúng' : '';
    });
    bar.append(score);
    s.append(bar, g, playerBar(au.full, 'Nghe cả bài'));
    if (items.some(x => x[3])) s.append(el('div', 'hint', 'Giáo viên lưu ý: câu có viền cam quanh nút loa là câu đáp án chưa chắc chắn, nên nghe lại trước khi dạy.'));
  };
}
const choose = (arr) => arr.map(([c, ops, a, warn]) => [c, ops.split(' '), ops.split(' ').indexOf(a), warn]);
const tf = arr => arr.map(([p, a, warn]) => [p, [I('check'), I('cross')], a ? 0 : 1, warn]);

/* ================= NỘI DUNG ================= */
page('Mở đầu', 'Bìa', s => {
  s.className = 'full';
  const c = el('div', 'cover', `${coverArt()}<img class="g" src="img/g/vaytay.webp"><div class="ct"><h1>HỌC PHÁT ÂM</h1><h2 class="cpy">Hànyǔ Pīnyīn</h2><h3 class="zh">汉语拼音</h3><p>Thanh mẫu · Vận mẫu · Thanh điệu<br>Biến điệu · Trò chơi luyện âm</p><button class="btn c" style="font-size:30px;padding:16px 46px">Bắt đầu học ${I('next', 26)}</button></div><img class="g2" src="img/g/doc.webp">`);
  $('button', c).onclick = () => go(1);
  s.append(c);
});
page('Mở đầu', 'Lộ trình học', s => {
  const g = el('div', 'map');
  [['Bài 1', '你好|nǐ hǎo', 'b p m f · d t n l<br>g k h<br>vận mẫu đơn, ai ei ao ou<br>an en ang eng ong<br>4 thanh điệu', '#FFD9E6', 'Bài 1', 'chao'],
  ['Bài 2', '谢谢|xiè xie', 'j q x<br>vận mẫu nhóm i<br>vận mẫu nhóm ü<br>thanh nhẹ', '#CFF1E5', 'Bài 2', 'thich'],
  ['Bài 3', '再见|zài jiàn', 'z c s<br>zh ch sh r<br>vận mẫu nhóm u<br>er và âm uốn lưỡi', '#E5DBFF', 'Bài 3', 'tim'],
  ['Biến điệu', '变调|biàn diào', 'hai thanh 3<br>chữ bù (不)<br>chữ yī (一)', '#FFE3C7', 'Biến điệu', 'suyngam'],
  ['Luyện tập', '练习|liàn xí', 'chữ, từ, thành ngữ<br>truyện ngắn<br>8 dạng bài', '#FFF0BF', 'Luyện tập', 'quyettam'],
  ['Trò chơi', '游戏|yóu xì', '9 trò luyện<br>nghe và đọc âm', '#D6EAFF', 'Trò chơi', 'anmung']].forEach(([t, zh, d, c, grp, gau]) => {
    const b = el('button', '', `<img src="img/g/${gau}.webp"><b>${t}</b><div class="mpy">${zh.split('|')[1]}</div><div class="zh">${zh.split('|')[0]}</div><span>${d}</span>`); b.style.background = c;
    b.onclick = () => go(PAGES.findIndex(p => p.group === grp)); g.append(b);
  });
  s.append(g);
}, 'Bấm vào chặng muốn học', 'Mở đầu');

const section = (grp, zh, py, vi, img, list) => page(grp, vi, s => {
  s.append(el('div', 'sec', `<img src="img/g/${img}.webp"><div><h2>${vi}</h2><div class="py">${colorPy(py)}</div><div class="zh">${zh}</div><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></div>`));
});

/* ----- BÀI 1 ----- */
let G = 'Bài 1';
section(G, '你好', 'nǐ hǎo', 'Bài 1 · Xin chào', 'chao', ['Thanh mẫu', 'Vận mẫu', 'Thanh điệu', 'Ghép âm', 'Luyện nghe']);
page(G, 'Thanh mẫu b p m f · d t n l · g k h', cards([
  ini('b', 'như “p”, không bật hơi'), ini('p', '“p” bật hơi'), ini('m', 'như “m”'), ini('f', 'như “ph”'),
  ini('d', 'như “t”, không bật hơi'), ini('t', 'như “th” bật hơi'), ini('n', 'như “n”'), ini('l', 'như “l”'),
  ini('g', 'như “c”'), ini('k', '“kh” bật hơi'), ini('h', 'gần giống “kh”')], 4, 330, 140,
  paperArt() + 'Bật hơi: đặt tờ giấy trước miệng — đọc <b>p t k</b> giấy phải rung, đọc <b>b d g</b> giấy đứng yên.'), 'Bấm vào thẻ để nghe và đọc theo');
page(G, 'Vận mẫu đơn', cards([
  fin('a', 'như “a”'), fin('o', 'như “u + ô”'), fin('e', 'như “ưa” hoặc “ơ”'), fin('i', 'như “i”'), fin('u', 'như “u”'), fin('ü', '“uy” tròn môi')], 3, 380, 190,
  '<b>e</b> đọc gần “ơ” khi ghép với l, d, m, n, zh… mà không có thanh điệu (le, de, me, ne).'), 'Bấm vào thẻ để nghe và đọc theo');
page(G, 'Vận mẫu kép và vận mẫu mũi', cards([
  fin('ai', 'như “ai”'), fin('ei', 'như “ây”'), fin('ao', 'như “ao”'), fin('ou', 'như “âu”'), fin('an', 'như “an”'),
  fin('ang', 'như “ang”'), fin('en', 'như “ân”'), fin('eng', 'như “âng”'), fin('ong', 'như “ung”')], 5, 270, 190,
  'Đuôi <b>-n</b>: đầu lưỡi chạm lợi trên · Đuôi <b>-ng</b>: gốc lưỡi nâng lên, âm vang trong mũi.'), 'Bấm vào thẻ để nghe và đọc theo');
page(G, 'Thanh điệu', s => {
  const w = el('div', 'tonepic', '<img src="img/nui.webp">'), c = el('div', 'tonecards');
  [['mō', 'mo', 1, 'Thanh 1 · cao và ngang'], ['mó', 'mo', 2, 'Thanh 2 · đi lên'], ['mǒ', 'mo', 3, 'Thanh 3 · xuống rồi lên'], ['mò', 'mo', 4, 'Thanh 4 · rơi nhanh, dứt khoát']].forEach(([p, sy, t, d]) => {
    const b = el('button', '', `${toneSvg(t)}<b class="t${t}">${p}</b><span>${d}</span>`); b.onclick = () => play(A.T[sy + t], b); c.append(b);
  });
  w.append(c);
  const all = el('button', 'btn', I('play') + ' Nghe liền 4 thanh'); all.onclick = () => playSeq($$('button', c).map((b, i) => [A.T['mo' + (i + 1)], b]));
  w.append(all); s.append(w);
}, 'Bấm vào thẻ để nghe');
page(G, 'Đổi thanh là đổi nghĩa', s => {
  const g = el('div', 'mama');
  [['mā', '妈', 'mẹ'], ['má', '麻', 'tê'], ['mǎ', '马', 'con ngựa'], ['mà', '骂', 'mắng']].forEach(([p, zh, vi], i) =>
    g.append(el('div', '', `<img src="img/ma${i + 1}.webp"><b class="t${i + 1}">${p}</b><span class="zh">${zh}</span><span>${vi}</span>`)));
  [...g.children].forEach((d, i) => { d.style.cursor = 'pointer'; d.onclick = () => play(A.T['ma' + (i + 1)], d); });
  s.append(g, el('div', 'note', 'Cùng một âm <b>ma</b>, đọc sai thanh là người nghe hiểu sang chuyện khác. Cả lớp đọc theo giáo viên.'));
});
page(G, 'Bảng ghép âm (1)', table(['a', 'o', 'e', 'i', 'u', 'ü', 'ai', 'ei', 'ao', 'ou'], [
  ['b', 'a o i u ai ei ao'], ['p', 'a o i u ai ei ao ou'], ['m', 'a o e i u ai ei ao ou'], ['f', 'a o u ei ou'], ['d', 'a e i u ai ei ao ou'], ['t', 'a e i u ai ei ao ou'],
  ['n', 'a e i u ü ai ei ao ou'], ['l', 'a e i u ü ai ei ao ou'], ['g', 'a e u ai ei ao ou'], ['k', 'a e u ai ei ao ou'], ['h', 'a e u ai ei ao ou'], ['', 'i u ü']]));
page(G, 'Bảng ghép âm (2): vận mẫu mũi', table(['an', 'en', 'ang', 'eng', 'ong'], [
  ['b', 'an en ang eng'], ['p', 'an en ang eng'], ['m', 'an en ang eng'], ['f', 'an en ang eng'], ['d', '*'], ['t', 'an ang eng ong'], ['n', '*'], ['l', 'an ang eng ong'], ['g', '*'], ['k', '*'], ['h', '*']]));
page(G, 'Luyện đọc 4 thanh', tones4(['yi', 'wu', 'bai', 'fei', 'mao', 'hou', 'ke', 'mo', 'tu'], 't1', 2), 'Nút tam giác cuối hàng đọc liền cả 4 thanh');
page(G, 'Nghe và chọn vận mẫu (1)', exercise('m2a', choose([['b', 'a ao u', 'ao'], ['p', 'ao a o', 'a'], ['m', 'o a u', 'u'], ['l', 'i u ü', 'i'], ['n', 'u i ü', 'u'], ['g', 'e ei', 'ei'], ['g', 'u ou', 'ou'], ['k', 'a ai ao', 'ao']]), 2, 560), 'Nghe và chọn vận mẫu ghép với thanh mẫu', 'Bài 1 · Luyện nghe');
page(G, 'Nghe và chọn vận mẫu (2)', exercise('m2b', choose([['p', 'an ang', 'an'], ['f', 'an en', 'en'], ['g', 'en eng', 'eng', 1], ['t', 'ong ang eng', 'ong'], ['b', 'ai an ang', 'ang', 1], ['m', 'en ei eng', 'ei'], ['h', 'ao an ai', 'ao'], ['d', 'ou ong ang', 'ong']]), 2, 560), 'Chú ý phân biệt -n và -ng', 'Bài 1 · Luyện nghe');
const TN4 = ['1 ˉ', '2 ˊ', '3 ˇ', '4 ˋ'];
page(G, 'Nghe và đánh dấu thanh điệu', exercise('m3', [['bao', 0], ['mei', 1], ['yu', 2], ['lai', 1], ['nai', 2], ['fu', 3], ['gei', 2], ['tou', 1], ['hai', 1], ['fei', 0]].map(([p, a]) => [p, TN4, a]), 2, 600), 'Nghe rồi chọn thanh của mỗi âm tiết', 'Bài 1 · Luyện nghe');

/* ----- BÀI 2 ----- */
G = 'Bài 2';
section(G, '谢谢', 'xiè xie', 'Bài 2 · Cảm ơn', 'tim', ['j q x', 'Vận mẫu i, ü', 'Thanh nhẹ', 'Phân biệt âm', 'Luyện nghe']);
page(G, 'Thanh mẫu j q x', cards([ini('j', 'như “ch”, không bật hơi'), ini('q', '“ch” bật hơi'), ini('x', 'như “x”')], 3, 400, 280,
  'Mặt lưỡi áp lên ngạc cứng, miệng dẹt như cười. <b>j q x</b> chỉ đi với vận mẫu bắt đầu bằng <b>i</b> và <b>ü</b>.'), 'Bấm vào thẻ để nghe');
page(G, 'Vận mẫu nhóm i', cards([
  fin('ia', 'i + a · viết riêng: ya'), fin('ie', 'i + ê · ye'), fin('iao', 'i + eo · yao'), fin('iu', 'i + âu · you'), fin('ian', 'i + en · yan'),
  fin('iang', 'i + ang · yang'), fin('in', 'như “in” · yin'), fin('ing', 'i + ưng · ying'), fin('iong', 'i + ung · yong')], 5, 280, 190,
  'Đứng một mình (không có thanh mẫu) thì chữ <b>i</b> viết thành <b>y</b>.'), 'Bấm vào thẻ để nghe');
page(G, 'Vận mẫu nhóm ü', cards([fin('ü', 'uy tròn môi · yu'), fin('üe', 'uê tròn môi · yue'), fin('üan', 'oen tròn môi · yuan'), fin('ün', 'uyn tròn môi · yun')], 4, 330, 280,
  'Sau <b>j q x y</b>, chữ <b>ü</b> bỏ hai chấm (ju, qu, xu, yu) nhưng vẫn đọc là <b>ü</b>.'), 'Giữ môi tròn từ đầu đến cuối');
page(G, 'Bảng ghép âm nhóm i (1)', table(['i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing'], [
  ['j', '*'], ['q', '*'], ['x', '*'], ['b', 'i ie iao ian in ing'], ['p', 'i ie iao ian in ing'], ['m', 'i ie iao iu ian in ing'], ['', '*']], { long: 2 }));
page(G, 'Bảng ghép âm nhóm i (2)', table(['i', 'ia', 'ie', 'iao', 'iu', 'ian', 'in', 'iang', 'ing'], [
  ['d', 'i ie iao iu ian ing'], ['t', 'i ie iao ian ing'], ['n', 'i ie iao iu ian in iang ing'], ['l', '*'], ['', '*']], { long: 2 }));
page(G, 'Bảng ghép âm nhóm ü và iong', table(['ü', 'üe', 'üan', 'ün', 'iong'], [['n', 'ü üe'], ['l', 'ü üe'], ['j', '*'], ['q', '*'], ['x', '*'], ['', '*']], { long: 3 }));
page(G, 'Luyện 4 thanh: j q x y', tones4(['ji', 'xu', 'qiao', 'yao', 'xian', 'jia', 'qin', 'xiang', 'quan', 'xing'], 4), 'Nút tam giác cuối hàng đọc liền cả 4 thanh');
page(G, 'Thanh nhẹ (1)', wordGrid(W_(`
slow_baba|bà ba|爸爸|bố
slow_mama|mā ma|妈妈|mẹ
slow_gege|gē ge|哥哥|anh trai
slow_didi|dì di|弟弟|em trai
slow_meimei|mèi mei|妹妹|em gái
slow_nainai|nǎi nai|奶奶|bà nội
slow_tade|tā de|他的|của anh ấy
slow_hongde|hóng de|红的|cái màu đỏ
slow_baide|bái de|白的|cái màu trắng
slow_heide|hēi de|黑的|cái màu đen
slow_nande|nán de|男的|nam giới
slow_taidu|tài du|态度|thái độ
slow_bufen|bù fen|部分|bộ phận
slow_daifu|dài fu|大夫|bác sĩ
slow_difang|dì fang|地方|nơi chốn
slow_name|nà me|那么|như thế`), 4, 340, 118, 'qs', 'Thanh nhẹ đọc <b>ngắn và nhẹ</b>, không ghi dấu.'), 'Bấm từng ô để nghe');
page(G, 'Thanh nhẹ (2): sau 4 thanh', wordGrid(W_(`
slow_mama|mā ma|妈妈|mẹ
slow_gege|gē ge|哥哥|anh trai
slow_tade|tā de|他的|của anh ấy
slow_tamen|tā men|他们|họ
slow_hongde|hóng de|红的|cái màu đỏ
slow_mangma|máng ma|忙吗|bận không
slow_laima|lái ma|来吗|đến không
slow_baide|bái de|白的|cái màu trắng
slow_nainai|nǎi nai|奶奶|bà nội
slow_haoma|hǎo ma|好吗|được không
slow_baole|bǎo le|饱了|no rồi
slow_paole|pǎo le|跑了|chạy mất rồi
slow_didi|dì di|弟弟|em trai
slow_meimei|mèi mei|妹妹|em gái
slow_leima|lèi ma|累吗|mệt không
slow_leile|lèi le|累了|mệt rồi`), 4, 340, 122, null, 'Mỗi hàng là một thanh đứng trước: <b>thanh 1 · 2 · 3 · 4</b> + thanh nhẹ.'), 'Nghe độ cao của âm nhẹ thay đổi');
page(G, 'Đọc từ phân biệt âm', wordGrid(W_(`
w_jiqi|jī qì|机器|máy móc
w_juqi|jǔ qí|举旗|giơ cờ
w_xiuxi|xiū xi|休息|nghỉ ngơi
w_xiuli|xiū lǐ|修理|sửa chữa
w_juxing3|jǔ xíng|举行|tổ chức
w_juxing4|jù xíng|巨型|khổng lồ
w_xuyao|xū yào|需要|cần
w_xiyao|xī yào|西药|thuốc tây
w_nuli|nǔ lì|努力|cố gắng
w_lvli|lǚ lì|履历|lý lịch
w_quqian|qǔ qián|取钱|rút tiền
w_tiqian|tí qián|提前|sớm hơn
w_jintian|jīn tiān|今天|hôm nay
w_mingtian|míng tiān|明天|ngày mai
w_jinnian|jīn nián|今年|năm nay
w_mingnian|míng nián|明年|sang năm
w_quanxian|quán xiàn|权限|quyền hạn
w_quanmian|quán miàn|全面|toàn diện
w_xinxian|xīn xiān|新鲜|tươi
w_xinnian|xīn nián|新年|năm mới
w_dongbian|dōng bian|东边|phía đông
w_xibian|xī bian|西边|phía tây
w_qianbian|qián bian|前边|phía trước
w_houbian|hòu bian|后边|phía sau`), 6, 240, 124, 5), 'So sánh từng cặp: i – ü, thanh 3 – thanh 4…');
page(G, 'Nghe và chọn vận mẫu', exercise('m4', choose([['j', 'iā iāo', 'iā'], ['n', 'ián iáng', 'ián'], ['q', 'ióng íng ín', 'íng'], ['j', 'ié ué', 'ué'], ['x', 'ùn ìn', 'ìn'], ['q', 'ián uán', 'ián'], ['l', 'iù ǜ ù', 'iù'], ['y', 'ún uán', 'uán'], ['x', 'iàng ìng', 'ìng'], ['p', 'iào iàn', 'iào']]), 2, 600), 'Nghe và chọn vận mẫu (có thanh điệu)', 'Bài 2 · Luyện nghe');
page(G, 'Nghe và phán đoán đúng / sai', exercise('m5', tf([['qiāo', 0], ['yǒu', 0], ['bìng', 1, 1], ['nián', 0], ['xié', 1], ['nín', 1], ['yǒng', 0], ['liǎng', 0], ['yīng', 1, 1], ['xià', 1], ['jǐ', 0], ['lǚ', 0], ['xué', 1], ['quán', 1], ['yùn', 1, 1]]), 3, 440), 'Âm nghe được có giống pinyin trên thẻ không?', 'Bài 2 · Luyện nghe');

/* ----- BÀI 3 ----- */
G = 'Bài 3';
section(G, '再见', 'zài jiàn', 'Bài 3 · Tạm biệt', 'vaytay', ['z c s', 'zh ch sh r', 'Vận mẫu u', 'Âm uốn lưỡi', 'Luyện nghe']);
page(G, 'Thanh mẫu z c s · zh ch sh r', cards([
  ini('z', 'lưỡi sát răng, đọc “ch”'), ini('c', 'như z nhưng bật hơi'), ini('s', 'như “x”, lưỡi thẳng'), ['', '', null],
  ini('zh', 'như “tr”, cong lưỡi'), ini('ch', '“tr” bật hơi'), ini('sh', 'như “s”, cong lưỡi'), ini('r', 'như “r”, cong lưỡi')].filter(x => x[0]), 4, 340, 200,
  'Trong <b>zi ci si zhi chi shi ri</b>, chữ <b>i</b> đọc gần giống “ư”.'), 'Phân biệt lưỡi thẳng (z c s) và lưỡi cong (zh ch sh r)');
page(G, 'Vận mẫu nhóm u và er', cards([
  fin('ua', 'như “oa” · wa'), fin('uo', 'như “ua” · wo'), fin('uai', 'như “oai” · wai'), fin('ui', 'như “uây” · wei'), fin('uan', 'như “oan” · wan'),
  fin('un', 'như “uân” · wen'), fin('uang', 'như “oang” · wang'), fin('ueng', 'như “uâng” · weng'), fin('er', '“ơ” cong lưỡi')], 5, 280, 190,
  '<b>er</b>: đọc “ơ” rồi cuộn đầu lưỡi lên. Luyện thêm bằng các từ ở trang sau.'), 'Bấm vào thẻ để nghe');
page(G, 'Âm uốn lưỡi er', wordGrid(W_(`
e_erge|ér gē|儿歌|bài hát thiếu nhi
e_ersun|ér sūn|儿孙|con cháu
e_ertong|ér tóng|儿童|nhi đồng
e_erqie|ér qiě|而且|hơn nữa
e_erzi|ér zi|儿子|con trai
e_erduo|ěr duo|耳朵|cái tai
e_erbai|èr bǎi|二百|hai trăm
e_nver|nǚ ér|女儿|con gái
e_yinger|yīng ér|婴儿|trẻ sơ sinh
e_jianer|jiàn ér|健儿|người khoẻ giỏi`), 5, 280, 170, 'er', '<b>er</b>: đọc “ơ” rồi cuộn đầu lưỡi lên.'), 'Bấm từng ô để nghe');
page(G, 'Âm cuốn lưỡi érhuà (儿化)', wordGrid(W_(`
e_honghuar|hóng huār|红花儿|bông hoa đỏ
e_minger|míngr|明儿|mai
e_haomar|hào mǎr|号码儿|con số
e_menkour|mén kǒur|门口儿|cửa ra vào
e_miantiaor|miàn tiáor|面条儿|mì sợi
e_qunar|qù nǎr|去哪儿|đi đâu
e_huahuar|huà huàr|画画儿|vẽ tranh
e_haowanr|hǎo wánr|好玩儿|vui, hay
e_yixiar|yí xiàr|一下儿|một chút
e_xiaohair|xiǎo háir|小孩儿|trẻ con
e_liaotianr|liáo tiānr|聊天儿|tán gẫu
e_yihuir|yí huìr|一会儿|một lát
e_yikuair|yí kuàir|一块儿|cùng nhau
e_yidianr|yì diǎnr|一点儿|một ít
e_youdianr|yǒu diǎnr|有点儿|hơi, có chút`), 5, 280, 138, 'erhua', 'Thêm <b>r</b> vào cuối: cuộn lưỡi ngay khi kết thúc âm, không đọc thành tiếng “ơ” riêng.'), 'Bấm từng ô để nghe');
page(G, 'Bảng ghép âm: z c s + nhóm u', table(['u', 'uo', 'ui', 'uan', 'un'], [['z', '*'], ['c', '*'], ['s', '*']], { long: 7 }));
page(G, 'Bảng ghép âm: zh ch sh r + vận mẫu mũi', table(['an', 'en', 'ang', 'eng', 'ong'], [['zh', '*'], ['ch', '*'], ['sh', 'an en ang eng'], ['r', '*']], { long: 7 }));
page(G, 'Bảng ghép âm: zh ch sh r + nhóm u', table(['u', 'ua', 'uo', 'uai', 'ui', 'uan', 'un', 'uang'], [['zh', '*'], ['ch', '*'], ['sh', '*'], ['r', 'u ua uo ui uan un']], { long: 8 }));
page(G, 'Luyện 4 thanh: z c s zh ch sh r', tones4(['can', 'sui', 'zuo', 'cuo', 'zao', 'song', 'sha', 'chang', 'zhu', 'rang', 'sheng', 'zhao'], 9), 'Nút tam giác cuối hàng đọc liền cả 4 thanh');
page(G, 'Nghe và chọn vận mẫu', exercise('m6a', choose([['g', 'uā uān', 'uān'], ['h', 'àn uàn', 'àn'], ['h', 'uī ēi', 'uī'], ['z', 'ǒu uǒ', 'uǒ'], ['h', 'uàn uài àn', 'uài'], ['d', 'uī iū ūn', 'ūn'], ['g', 'āng uāng uān', 'uāng'], ['s', 'ūn ēn', 'ūn']]), 2, 600), 'Nghe và chọn vận mẫu (có thanh điệu)', 'Bài 3 · Luyện nghe');
page(G, 'Nghe và phán đoán đúng / sai', exercise('m6b', tf([['chá', 1], ['zhě', 0], ['rèn', 0], ['shān', 1], ['chuāng', 0], ['zhào', 0], ['shǎo', 1], ['rǎng', 0], ['shèng', 0], ['chūn', 1], ['zhěng', 0], ['róng', 1], ['shàng', 1], ['cháng', 1, 1], ['rán', 1], ['zhāng', 0]]), 4, 340), 'Âm nghe được có giống pinyin trên thẻ không?', 'Bài 3 · Luyện nghe');

/* ----- BIẾN ĐIỆU ----- */
G = 'Biến điệu';
section(G, '变调', 'biàn diào', 'Biến điệu', 'suyngam', ['Thanh 3 + thanh 3', 'Chữ bù (不)', 'Chữ yī (一)']);
const T33 = W_(`
s_wubai|wǔ bǎi|wú bǎi|五百|năm trăm
s_fayu|Fǎ yǔ|Fá yǔ|法语|tiếng Pháp
s_fudao|fǔ dǎo|fú dǎo|辅导|phụ đạo
s_gaohao|gǎo hǎo|gáo hǎo|搞好|làm cho tốt
s_beihai|Běi hǎi|Béi hǎi|北海|Bắc Hải
s_keyi|kě yǐ|ké yǐ|可以|có thể
s_kouyu|kǒu yǔ|kóu yǔ|口语|khẩu ngữ
s_laoma|lǎo mǎ|láo mǎ|老马|ngựa già
s_maimi|mǎi mǐ|mái mǐ|买米|mua gạo
s_yufa|yǔ fǎ|yú fǎ|语法|ngữ pháp
s_maibi|mǎi bǐ|mái bǐ|买笔|mua bút`);
page(G, 'Hai thanh 3 đứng cạnh nhau', s => {
  s.append(el('div', 'rule', '<span class="t3">thanh 3</span> + <span class="t3">thanh 3</span> → đọc <em>thanh 2</em> + <span class="t3">thanh 3</span>'));
  const g = el('div', 'sandhi'); g.style.gridTemplateColumns = 'repeat(4,320px)';
  const first = el('button', '', '<span class="zh">你好</span><s>viết: nǐ hǎo</s><b>đọc: ní hǎo</b>');
  first.onclick = () => play(A.X['你好'], first);
  g.append(first);
  for (const [k, wr, rd, zh, vi] of T33) {
    const b = el('button', '', `<span class="zh">${zh}</span><s>viết: ${wr} · ${vi}</s><b>đọc: ${colorPy(rd)}</b>`);
    b.onclick = () => play(A.W[k], b); g.append(b);
  }
  s.append(g, el('div', 'hint', 'Khi viết pinyin vẫn giữ dấu thanh 3, chỉ đổi lúc đọc.'));
}, 'Bấm vào từ để nghe');
const sandhi = (rule, list, cols, note) => s => {
  s.append(el('div', 'rule', rule));
  const g = el('div', 'sandhi'); g.style.gridTemplateColumns = `repeat(${cols},300px)`;
  for (const [zh, rd, vi] of list) { const b = el('button', '', `<span class="zh">${zh}</span><b>${colorPy(rd)}</b><s>${vi}</s>`); b.onclick = () => play(A.X[zh], b); g.append(b); }
  s.append(g); if (note) s.append(el('div', 'note', note));
};
// mỗi cột một thanh đứng sau 不: thanh 1 · 2 · 3 · 4
const BU4 = W_(`
gao|不高|bù gāo|không cao
mang|不忙|bù máng|không bận
hao|不好|bù hǎo|không tốt
hui|不会|bú huì|không biết
he|不喝|bù hē|không uống
hong|不红|bù hóng|không đỏ
dong|不懂|bù dǒng|không hiểu
qu|不去|bú qù|không đi
ting|不听|bù tīng|không nghe
nan|不难|bù nán|không khó
shao|不少|bù shǎo|không ít
yao|不要|bú yào|không cần
hei|不黑|bù hēi|không đen
xing|不行|bù xíng|không được
mei|不美|bù měi|không đẹp
yong|不用|bú yòng|không phải (làm)`);
page(G, 'Biến điệu của bù (不)', s => {
  s.append(el('div', 'rule', '<span class="t4">bù</span> <span class="zh">不</span> + thanh 4 → đọc <em>bú</em>'));
  const g = el('div', 'sandhi compact'); g.style.gridTemplateColumns = 'repeat(4,300px)';
  for (const [k, zh, rd, vi] of BU4) {
    const b = el('button', '', `<span class="zh">${zh}</span><b>${colorPy(rd)}</b><s>${vi}</s>`);
    b.onclick = () => play(A.BU[k], b); g.append(b);
  }
  s.append(g, el('div', 'hint', 'Trước thanh 1, 2, 3 vẫn đọc bù · mỗi cột là một thanh đứng sau bù (不) · bấm vào từ để nghe'), playerBar(A.L.bu, 'Nghe cả bài đọc'));
}, 'Bấm vào từ để nghe');
page(G, 'Biến điệu của yī (一)', sandhi('yī <span class="zh">一</span> · số đếm <em>yī</em> · trước thanh 4 <em>yí</em> · trước thanh 1, 2, 3 <em>yì</em>', [
  ['十一', 'shí yī', 'mười một'], ['一个', 'yí ge', 'một cái'], ['一天', 'yì tiān', 'một ngày'], ['一本', 'yì běn', 'một quyển'],
  ['星期一', 'xīng qī yī', 'thứ Hai'], ['一半', 'yí bàn', 'một nửa'], ['一些', 'yì xiē', 'một số'], ['一条', 'yì tiáo', 'một con, một chiếc'],
  ['一定', 'yí dìng', 'nhất định'], ['一共', 'yí gòng', 'tổng cộng'], ['一瓶', 'yì píng', 'một chai'], ['一件', 'yí jiàn', 'một chiếc (áo)']], 4,
  '<b>gè</b> (个) gốc là thanh 4 nên đọc <b>yí ge</b> (一个). Bấm vào từ để nghe.'));

/* ================= TỰ CÂN CHỮ ================= */
/* chữ rộng hơn khung thì thu nhỏ; lựa chọn bị rớt lẻ thì xếp lại cho đều */
function tidyLayout() {
  for (const box of $$('#slide .choices')) {
    const bs = [...box.children].filter(b => b.tagName === 'BUTTON');
    if (bs.length < 3 || box.classList.contains('even')) continue;
    if (new Set(bs.map(b => b.offsetTop)).size > 1) {
      box.classList.add('even');
      box.style.gridTemplateColumns = `repeat(${Math.ceil(bs.length / 2)}, max-content)`;
    }
  }
  for (const t of $$('#slide button .pl, #slide button .py, #slide button b, #slide .mrow button, #slide .xtop .py, #slide .flash .py')) {
    const box = t.matches('.mrow button') ? t : t.closest('button, .card');
    if (!box || box.closest('.sky, .cover') || !t.textContent.trim()) continue;
    const wide = () => {
      const r = document.createRange(); r.selectNodeContents(t);
      const a = r.getBoundingClientRect(), b = box.getBoundingClientRect();
      return a.width && (a.left < b.left + 6 || a.right > b.right - 6);
    };
    let size = parseFloat(getComputedStyle(t).fontSize), n = 0;
    while (n++ < 20 && size > 20 && wide()) {
      size -= 2; t.style.fontSize = size + 'px';
      $$('.pl', t).forEach(p => p.style.fontSize = size + 'px');
    }
  }
}
/* màu theo dòng: mỗi dòng một màu, lặp lại 4 màu */
function rowColors() {
  for (const box of $$('#slide .xg, #slide .words, #slide .sandhi, #slide .choices, #slide .lines, #slide .match, #slide .psg, #slide .snd')) {
    const items = box.matches('.match') ? $$('button', box) : [...box.children];
    const tops = [...new Set(items.map(e => e.offsetTop + (box.matches('.match') ? e.parentElement.offsetTop : 0)))].sort((a, b) => a - b);
    for (const e of items) {
      const k = tops.indexOf(e.offsetTop + (box.matches('.match') ? e.parentElement.offsetTop : 0));
      e.classList.remove('row0', 'row1', 'row2', 'row3');
      e.classList.add('row' + (k % 4));
    }
  }
}
let tidyWait = 0;
function tidySoon() { if (!tidyWait) tidyWait = requestAnimationFrame(() => { tidyWait = 0; tidyLayout(); rowColors(); }); }

/* ================= KHUNG ================= */
let cur = 0, cleanup = null;
function go(n) {
  cur = Math.max(0, Math.min(PAGES.length - 1, n));
  stopAudio(); timers.forEach(clearTimeout); timers = []; longPlayers.forEach(a => a.pause()); longPlayers = [];
  if (cleanup) cleanup(); cleanup = null; if (typeof stopMic === 'function') stopMic();
  const p = PAGES[cur], s = $('#slide'), h = $('#head');
  s.innerHTML = ''; s.className = '';
  h.hidden = cur === 0;
  h.innerHTML = `<span class="tag">${p.tag}</span><h1>${p.title}</h1><p>${p.sub}</p>`;
  $('#stage').dataset.g = p.group;
  p.render(s);
  mascot(cur);
  $('#num').textContent = `${cur + 1} / ${PAGES.length}`;
  $('#toc').hidden = true;
  try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { }
}
/* gấu minh hoạ cạnh tiêu đề, mỗi trang một dáng */
const POSES = ['chao', 'chibang', 'doc', 'cuoi', 'ok', 'thich', 'votay', 'nhaymat', 'quyettam', 'reo', 'ngacnhien', 'hoho', 'cuoivay', 'mungro'];
function mascot(n) {
  const m = $('#mascot'); m.hidden = n === 0 || $('#slide').classList.contains('full');
  const ex = PAGES[n].tag.includes('Luyện nghe');
  m.src = `img/g/${ex ? 'hoi' : POSES[n % POSES.length]}.webp`;
}
function buildToc() {
  const t = $('#toc'); t.innerHTML = '';
  let sec, g;
  PAGES.forEach((p, i) => {
    if (p.group !== g) { g = p.group; sec = el('section', '', `<h3>${g}</h3>`); t.append(sec); }
    const b = el('button', i === cur ? 'cur' : '', `${i + 1}. ${p.title}`); b.onclick = () => go(i); sec.append(b);
  });
}
function fit() {
  const k = Math.min(innerWidth / 1600, innerHeight / 900);
  $('#stage').style.transform = `scale(${k}) translate(-800px,-450px)`;
}
function initBoard() {
  const cv = $('#cv'), c = cv.getContext('2d'); let down = false, color = '#4A3B63';
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * cv.width / r.width, (e.clientY - r.top) * cv.height / r.height]; };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); c.beginPath(); c.moveTo(...pos(e)); };
  cv.onpointermove = e => { if (!down) return; c.lineWidth = 6; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = color; c.lineTo(...pos(e)); c.stroke(); };
  cv.onpointerup = () => down = false;
  $$('.pen').forEach(b => b.onclick = () => { color = b.dataset.c; $$('.pen').forEach(x => x.classList.toggle('on', x === b)); });
  $('#bErase').onclick = () => c.clearRect(0, 0, cv.width, cv.height);
  $('#bClose').onclick = () => $('#boardWrap').hidden = true;
  $('#bBoard').onclick = () => $('#boardWrap').hidden = !$('#boardWrap').hidden;
}
function start() {
  addEventListener('resize', fit); fit(); initBoard();
  $('#scene').innerHTML = scenery();
  $('#bMenu').innerHTML = I('menu') + ' Mục lục'; $('#bBoard').innerHTML = I('pen') + ' Bảng viết'; $('#bFull').innerHTML = I('full');
  $('#bPrev').innerHTML = I('prev'); $('#bNext').innerHTML = I('next'); $('#bClose').innerHTML = 'Đóng ' + I('cross', 16);
  const logo = $('#foot .brand img'); logo.title = 'Về trang đầu'; logo.onclick = () => go(0);
  $('#bPrev').onclick = () => go(cur - 1); $('#bNext').onclick = () => go(cur + 1);
  $('#bMenu').onclick = () => { buildToc(); $('#toc').hidden = !$('#toc').hidden; };
  $('#bFull').onclick = () => document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
  addEventListener('keydown', e => {
    if (e.target.tagName === 'INPUT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(cur + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(cur - 1);
    if (e.key === 'Escape') { $('#toc').hidden = true; $('#boardWrap').hidden = true; }
  });
  new MutationObserver(tidySoon).observe($('#slide'), { childList: true, subtree: true });
  if (document.fonts) document.fonts.ready.then(tidySoon);
  go((parseInt(location.hash.slice(1)) || 1) - 1);
  tidySoon();
}
