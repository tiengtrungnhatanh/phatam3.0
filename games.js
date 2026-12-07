/* Trò chơi luyện phát âm */
const GAMES = [];
function game(id, name, desc, color, render) {
  GAMES.push({ id, name, desc, color });
  page('Trò chơi', name, s => { const g = el('div', 'game'); s.append(g); render(g); }, desc, 'Trò chơi');
}
page('Trò chơi', 'Sân chơi luyện âm', s => {
  const h = el('div', 'hub');
  for (const x of GAMES) {
    const b = el('button', '', `${gameArt(x.id)}<b>${x.name}</b><span>${x.desc}</span>`); b.style.background = x.color;
    b.onclick = () => go(PAGES.findIndex(p => p.group === 'Trò chơi' && p.title === x.name)); h.append(b);
  }
  s.append(h);
}, 'Chọn một trò chơi');

const has = sy => sy in A.S;
const filt = list => list.map(x => x.split(' ')).filter(g => g.every(has));
/* nhóm âm dễ lẫn */
const PAIRS = {
  'b – p': filt(['ba pa', 'bo po', 'bi pi', 'bu pu', 'bai pai', 'bei pei', 'bao pao', 'ban pan', 'bang pang', 'bian pian', 'bie pie']),
  'd – t': filt(['da ta', 'de te', 'di ti', 'du tu', 'dai tai', 'dao tao', 'dou tou', 'dan tan', 'dian tian', 'die tie']),
  'g – k': filt(['ga ka', 'ge ke', 'gu ku', 'gai kai', 'gao kao', 'gou kou', 'gan kan', 'gong kong']),
  'j – q – x': filt(['ji qi xi', 'jia qia xia', 'jie qie xie', 'jiao qiao xiao', 'jian qian xian', 'ju qu xu', 'jing qing xing', 'juan quan xuan']),
  'z – zh': filt(['zu zhu', 'zuo zhuo', 'zui zhui', 'zuan zhuan', 'zun zhun', 'cu chu', 'cuo chuo', 'cui chui', 'cuan chuan', 'su shu', 'suo shuo', 'sui shui', 'suan shuan']),
  'zh – ch – sh – r': filt(['zhu chu shu ru', 'zhan chan shan ran', 'zhen chen shen ren', 'zhang chang shang rang', 'zhuo chuo shuo ruo', 'zheng cheng sheng reng']),
  'n – l': filt(['na la', 'ni li', 'nu lu', 'nü lü', 'nai lai', 'nao lao', 'nian lian', 'niang liang', 'nan lan']),
  'an – ang': filt(['ban bang', 'pan pang', 'man mang', 'fan fang', 'dan dang', 'tan tang', 'gan gang', 'kan kang', 'han hang', 'zhan zhang', 'shan shang']),
  'en – eng · in – ing': filt(['ben beng', 'pen peng', 'men meng', 'fen feng', 'gen geng', 'zhen zheng', 'shen sheng', 'bin bing', 'pin ping', 'min ming', 'jin jing', 'qin qing', 'xin xing', 'lin ling']),
  'u – ü': filt(['nu nü', 'lu lü', 'wu yu', 'zhu ju', 'chu qu', 'shu xu']),
};
const ALL = Object.keys(A.S).filter(k => !/^(ng|hng)$/.test(k));
const TONES = [...new Set(Object.keys(A.T).map(k => k.slice(0, -1)))].filter(s => [1, 2, 3, 4].every(t => A.T[s + t]));
const rnd = a => a[Math.floor(Math.random() * a.length)];

function chips(names, cur, fn) {
  const c = el('div', 'chips');
  names.forEach(n => {
    const b = el('button', n === cur ? 'on' : '', n);
    b.onclick = () => { $$('button', c).forEach(x => x.classList.toggle('on', x === b)); fn(n); }; c.append(b);
  });
  return c;
}
const stats = () => {
  const e = el('div', 'stat'); let ok = 0, n = 0, streak = 0;
  const draw = () => e.innerHTML = `<span>Đúng <em>${ok}/${n}</em></span><span>Chuỗi liên tiếp <em>${streak}</em>${I('fire')}</span>`;
  draw();
  e.add = good => { n++; if (good) { ok++; streak++; } else streak = 0; draw(); sfx(good ? 'ok' : 'no'); };
  e.reset = () => { ok = n = streak = 0; draw(); };
  return e;
};
const win = (g, text) => { sfx('win'); g.innerHTML = `<div class="win"><img src="img/g/anmung.webp">${text}<button class="btn">Chơi lại</button></div>`; return $('.btn', g); };

/* khung hỏi – đáp bằng tai dùng chung */
function quiz(g, makeQ, st) {
  const ear = el('button', 'ear', I('speaker', 70)), box = el('div', 'choices'), msg = el('div', 'msg'), next = el('button', 'btn', 'Câu tiếp ' + I('next'));
  let q, done = true, tries = 0;
  function ask() {
    q = makeQ(); done = false; tries = 0; msg.textContent = ''; box.innerHTML = '';
    q.options.forEach(o => {
      const b = el('button', '', o.label);
      b.onclick = () => {
        if (done) { play(o.file, b); return; }
        const good = o === q.answer; b.classList.add(good ? 'ok' : 'no');
        if (!tries++) st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; msg.textContent = 'Chính xác! Bấm lại vào các ô để so sánh âm.'; }
        else msg.textContent = 'Chưa đúng, nghe lại và thử nhé.';
      };
      box.append(b);
    });
    play(q.answer.file, ear);
  }
  ear.onclick = () => q ? play(q.answer.file, ear) : ask();
  next.onclick = ask;
  msg.textContent = 'Bấm loa để bắt đầu';
  g.append(st, ear, box, msg, next);
  return () => { q = null; done = true; box.innerHTML = ''; msg.textContent = 'Bấm loa để bắt đầu'; };
}

game('tai', 'Tai thính', 'Nghe và phân biệt các âm dễ lẫn', '#FFDCE8', g => {
  let set = 'b – p', reset, last;
  const st = stats();
  g.append(chips(Object.keys(PAIRS), set, n => { set = n; st.reset(); reset(); }));
  reset = quiz(g, () => {
    let grp; do grp = rnd(PAIRS[set]); while (PAIRS[set].length > 1 && grp === last); last = grp;
    const options = grp.map(sy => ({ label: sy, file: A.S[sy] }));
    return { options, answer: rnd(options) };
  }, st);
});

game('thanh', 'Bắt thanh điệu', 'Nghe và chọn đúng thanh 1, 2, 3, 4', '#D3F2E7', g => {
  quiz(g, () => {
    const sy = rnd(TONES);
    const options = [1, 2, 3, 4].map(t => ({ label: `${toneSvg(t)}<small class="t${t}">${mark(sy, t)}</small>`, file: A.T[sy + t] }));
    return { options, answer: rnd(options) };
  }, stats());
});

game('rap', 'Ráp âm', 'Nghe rồi ghép thanh mẫu + vận mẫu', '#E8DFFF', g => {
  const SY = [];
  for (const i of Object.keys(A.I)) for (const f of Object.keys(A.F)) {
    const sy = spell(i, f);
    if (A.S[sy] && !(('jqx'.includes(i)) && /^u/.test(f))) SY.push([i, f, sy]);
  }
  const st = stats(), ear = el('button', 'ear sm', I('speaker', 48)), r1 = el('div', 'pick'), r2 = el('div', 'pick'), msg = el('div', 'msg', 'Bấm loa để bắt đầu'), next = el('button', 'btn', 'Câu tiếp ' + I('next')), chk = el('button', 'btn c', I('check') + ' Ghép');
  let q, pi, pf, done;
  // 6 lựa chọn: đáp án + các âm dễ lẫn với nó + vài âm ngẫu nhiên
  const near = (k, all, groups) => {
    const gr = (groups.find(x => x.includes(k)) || []).filter(x => x !== k);
    const rest = shuffle(all.filter(x => x !== k && !gr.includes(x)));
    return shuffle([k, ...[...shuffle(gr), ...rest].slice(0, 5)]);
  };
  function ask() {
    q = rnd(SY); pi = pf = null; done = false; msg.textContent = '';
    const row = (box, list, set) => { box.innerHTML = ''; list.forEach(x => { const b = el('button', '', x); b.onclick = () => { $$('button', box).forEach(y => y.classList.toggle('sel', y === b)); set(x); }; box.append(b); }); };
    row(r1, near(q[0], Object.keys(A.I), [['b', 'p', 'd', 't'], ['g', 'k', 'h'], ['j', 'q', 'x'], ['z', 'c', 's', 'zh', 'ch', 'sh'], ['n', 'l', 'r', 'm'], ['f', 'h']]), x => pi = x);
    row(r2, near(q[1], Object.keys(A.F), [['an', 'ang'], ['en', 'eng'], ['in', 'ing'], ['ian', 'iang'], ['uan', 'uang'], ['ai', 'ei'], ['ao', 'ou'], ['u', 'ü'], ['ie', 'üe'], ['iu', 'ui'], ['ia', 'ua']]), x => pf = x);
    play(A.S[q[2]], ear);
  }
  chk.onclick = () => {
    if (!q || done) return;
    if (!pi || !pf) { msg.textContent = 'Chọn đủ cả thanh mẫu và vận mẫu nhé.'; return; }
    done = true; const good = pi === q[0] && pf === q[1]; st.add(good);
    msg.innerHTML = good ? `Đúng rồi: ${q[0]} + ${q[1]} → ${q[2]}` : `Đáp án: ${q[0]} + ${q[1]} → ${q[2]}`;
  };
  ear.onclick = () => q ? play(A.S[q[2]], ear) : ask(); next.onclick = ask;
  const r = el('div', 'row'); r.append(chk, next);
  g.append(st, ear, el('div', 'hint', 'Thanh mẫu'), r1, el('div', 'hint', 'Vận mẫu'), r2, msg, r);
});

game('bong', 'Bắn bóng pinyin', 'Nghe và bấm vỡ quả bóng đúng trong 60 giây', '#FFE5CC', g => {
  let set = 'Tất cả', score = 0, left = 60, target, running = false, tick;
  const info = el('div', 'stat'), sky = el('div', 'sky'), r = el('div', 'row'), go_ = el('button', 'btn c', I('play') + ' Bắt đầu'), again = el('button', 'btn w', I('speaker') + ' Nghe lại');
  const draw = () => info.innerHTML = `<span>Điểm <em>${score}</em></span><span>Thời gian <em>${left}s</em></span>`;
  const pool = () => set === 'Tất cả' ? ALL : [...new Set(PAIRS[set].flat())];
  let busy = false;
  function burst(b) {
    const x = b.offsetLeft + 75, y = b.offsetTop + 87 - 150, col = b.style.background;
    b.style.animationDelay = '0s'; b.classList.add('pop');
    later(() => {
      for (let k = 0; k < 14; k++) {
        const d = el('i', 'drop'), an = k / 14 * Math.PI * 2, r = 90 + (k % 3) * 35;
        d.style.cssText = `left:${x}px;top:${y}px;background:${col};--dx:${Math.cos(an) * r}px;--dy:${Math.sin(an) * r}px`;
        sky.append(d);
      }
      const w = el('b', 'boom', 'Bụp!'); w.style.cssText = `left:${x}px;top:${y}px`; sky.append(w); sfx('pop');
    }, 420);
  }
  function round() {
    sky.innerHTML = ''; busy = false;
    const p = pool(), opts = new Set();
    target = rnd(p); opts.add(target);
    const grp = set === 'Tất cả' ? [] : PAIRS[set].find(x => x.includes(target)); grp.forEach(x => opts.add(x));
    while (opts.size < Math.min(6, p.length)) opts.add(rnd(p));
    shuffle([...opts]).forEach((sy, i) => {
      const b = el('button', 'bal', sy);
      b.style.cssText = `left:${40 + i * 195}px;top:${60 + (i % 2) * 170 + Math.random() * 60}px;background:${['#FFB6CC', '#BFD9FF', '#A9E4D2', '#FFD98A', '#C9B8F7', '#FFC4A3'][i]};animation-delay:${i * .3}s`;
      b.onclick = () => {
        if (!running || busy) return;
        if (sy === target) { busy = true; score++; sfx('ok'); burst(b); draw(); later(() => running && round(), 1150); }
        else { score = Math.max(0, score - 1); sfx('no'); b.style.opacity = .35; draw(); }
      };
      sky.append(b);
    });
    play(A.S[target]);
  }
  go_.onclick = () => {
    clearInterval(tick); score = 0; left = 60; running = true; draw(); round();
    tick = setInterval(() => { left--; draw(); if (left <= 0) { clearInterval(tick); running = false; stopAudio(); sfx('win'); sky.innerHTML = `<div class="win" style="height:100%;justify-content:center">Hết giờ! Bạn bắn trúng ${score} bóng.</div>`; } }, 1000);
  };
  again.onclick = () => running && play(A.S[target]);
  cleanup = () => clearInterval(tick);
  r.append(go_, again); draw();
  g.append(chips(['Tất cả', ...Object.keys(PAIRS).slice(0, 9)], set, n => set = n), info, sky, r);
});

game('bingo', 'Bingo nghe âm', 'Nghe âm, đánh dấu ô, đủ một hàng là thắng', '#FFF0BF', g => {
  let set = 'Tất cả';
  const board = el('div', 'bingo'), msg = el('div', 'msg'), call = el('button', 'ear', I('speaker', 70)), re = el('button', 'btn w', I('speaker') + ' Nghe lại'), nw = el('button', 'btn', 'Ván mới'), peek = el('button', 'btn w', 'Xem âm vừa đọc');
  let cells, queue, curS;
  const lines = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15], [0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15], [0, 5, 10, 15], [3, 6, 9, 12]];
  const start = () => {
    const p = set === 'Tất cả' ? ALL : [...new Set(PAIRS[set].flat())];
    const sys = shuffle(p).slice(0, 16); while (sys.length < 16) { const s = rnd(ALL); if (!sys.includes(s)) sys.push(s); }
    board.innerHTML = ''; curS = null; queue = shuffle(sys); msg.textContent = 'Bấm loa để gọi âm';
    cells = sys.map(sy => {
      const b = el('button', '', sy);
      b.onclick = () => {
        if (b.classList.contains('on') || !curS) return;
        if (queue.includes(sy) && sy !== curS) { sfx('no'); msg.textContent = 'Âm này chưa được gọi.'; return; }
        b.classList.add('on'); sfx('ok'); msg.textContent = '';
        const l = lines.find(l => l.every(i => cells[i].classList.contains('on')));
        if (l) { l.forEach(i => cells[i].classList.add('win')); msg.textContent = 'BINGO!'; sfx('win'); }
      };
      board.append(b); return b;
    });
  };
  call.onclick = () => { if (!queue.length) { msg.textContent = 'Đã gọi hết 16 âm.'; return; } curS = queue.pop(); msg.textContent = `Đã gọi ${16 - queue.length}/16 âm`; play(A.S[curS], call); };
  re.onclick = () => curS && play(A.S[curS], call);
  peek.onclick = () => curS && (msg.textContent = 'Âm vừa đọc: ' + curS);
  nw.onclick = start;
  const col = el('div', 'col'); col.append(call, msg, re, peek, nw);
  const side = el('div', 'side'); side.append(col, board);
  g.append(chips(['Tất cả', 'j – q – x', 'zh – ch – sh – r', 'an – ang', 'n – l'], set, n => { set = n; start(); }), side);
  start();
});

const READ_SETS = {
  'Âm tiết': () => ALL.map(s => ({ py: s, zh: '', file: A.S[s] })),
  '4 thanh': () => TONES.flatMap(s => [1, 2, 3, 4].map(t => ({ py: mark(s, t), zh: '', file: A.T[s + t] }))),
  'Từ hai âm tiết': () => WORDS.filter(w => !w.k.startsWith('e_') && !w.k.startsWith('s_')),
  'Uốn lưỡi er': () => WORDS.filter(w => w.k.startsWith('e_')),
  'Chữ đơn': () => SINGLES,
  'Từ bổ sung': () => WORDS_X,
  'Thành ngữ': () => ID.filter(x => x.py.split(' ').length <= 5),
};
game('quay', 'Vòng quay đọc to', 'Quay, học sinh đọc, rồi nghe mẫu so lại', '#FFD9DC', g => {
  let set = 'Từ hai âm tiết', items = [], angle = 0, picked = null, ok = 0, spinning = false;
  const box = el('div', 'wheelbox'), info = el('div', 'stat'), py = el('div', 'flash card');
  const draw = () => info.innerHTML = `<span>Đọc đạt <em>${ok}</em>${I('star', 30)}</span>`;
  const COL = ['#FFB6CC', '#BFD9FF', '#A9E4D2', '#FFD98A', '#C9B8F7', '#FFC4A3', '#CDEB9C', '#F6C6F0'];
  function build() {
    items = shuffle(READ_SETS[set]()).slice(0, 8);
    const arc = (i) => { const a = (i * 45 - 90) * Math.PI / 180; return [240 + 236 * Math.cos(a), 240 + 236 * Math.sin(a)]; };
    box.innerHTML = `<svg class="wheel" viewBox="0 0 480 480">${items.map((it, i) => `<path d="M240 240 L${arc(i)} A236 236 0 0 1 ${arc(i + 1)} Z" fill="${COL[i]}"/><text x="240" y="62" fill="#4A3B63" font-size="${it.py.length > 9 ? 19 : 25}" font-weight="900" text-anchor="middle" transform="rotate(${i * 45 + 22.5} 240 240)">${it.py.length > 11 ? it.py.split(' ').slice(0, 2).join(' ').replace(',', '') + '…' : it.py}</text>`).join('')}<circle cx="240" cy="240" r="36" fill="#fff"/></svg>`;
    angle = 0; picked = null; py.innerHTML = '<div class="py" style="font-size:44px">Bấm “Quay” để chọn</div>';
  }
  const spin = el('button', 'btn c', I('fwd') + ' Quay'), hear = el('button', 'btn', I('speaker') + ' Nghe mẫu'), good = el('button', 'btn w', I('thumb') + ' Đọc đạt');
  spin.onclick = () => {
    if (spinning) return; spinning = true; stopAudio();
    const k = Math.floor(Math.random() * 8), target = 360 - (k * 45 + 22.5);
    angle += 1440 + ((target - angle % 360) + 360) % 360;
    $('.wheel', box).style.transform = `rotate(${angle}deg)`; sfx('tick');
    py.innerHTML = '<div class="py">…</div>';
    later(() => { spinning = false; picked = items[k]; picked.counted = false; py.innerHTML = `<div class="py" ${picked.py.length > 18 ? 'style="font-size:34px"' : picked.py.length > 9 ? 'style="font-size:56px"' : ''}>${colorPy(picked.py)}</div><div class="zh" ${picked.zh.length > 6 ? 'style="font-size:26px"' : picked.py.length > 9 ? 'style="font-size:34px"' : ''}>${picked.zh}</div>`; sfx('ok'); }, 3100);
  };
  hear.onclick = () => picked && play(picked.file, hear);
  good.onclick = () => { if (picked && !picked.counted) { picked.counted = true; ok++; draw(); sfx('win'); } };
  const r = el('div', 'row'); r.append(spin, hear, good);
  const side = el('div', 'side'); side.append(box, py);
  g.append(chips(Object.keys(READ_SETS), set, n => { set = n; build(); }), info, side, r);
  draw(); build();
});

game('chop', 'Đọc chớp nhoáng', 'Đọc trước khi tiếng mẫu vang lên', '#FFF3C4', g => {
  let set = '4 thanh', sec = 3, on = false, run = 0, n = 0;
  const card = el('div', 'flash card', '<div class="py" style="font-size:46px">Đọc to trước khi hết thanh thời gian</div>'), bar = el('div', 'bar', '<i></i>'), info = el('div', 'msg');
  const btn = el('button', 'btn c', I('play') + ' Bắt đầu');
  const wait = ms => new Promise(r => later(r, ms));
  async function loop(my) {
    const list = shuffle(READ_SETS[set]());
    for (const it of list) {
      if (my !== run) return;
      card.innerHTML = `<div class="py" ${it.py.length > 18 ? 'style="font-size:44px"' : it.py.length > 9 ? 'style="font-size:76px"' : ''}>${colorPy(it.py)}</div><div class="zh" ${it.zh.length > 6 ? 'style="font-size:30px"' : ''}>${it.zh}</div>`;
      info.textContent = `Thẻ ${++n} · đến lượt bạn đọc`;
      const i = $('i', bar); i.style.transition = 'none'; i.style.width = '100%'; i.offsetWidth; i.style.transition = `width ${sec}s linear`; i.style.width = '0';
      await wait(sec * 1000); if (my !== run) return;
      info.textContent = 'Nghe mẫu và đọc lại';
      await play(it.file, card); await wait(1100);
    }
  }
  const stop = () => { on = false; run++; stopAudio(); btn.innerHTML = I('play') + ' Bắt đầu'; };
  btn.onclick = () => { if (on) { stop(); info.textContent = 'Đã dừng'; return; } on = true; n = 0; btn.innerHTML = I('stop') + ' Dừng'; loop(++run); };
  cleanup = () => run++;
  const speed = chips(['Chậm 5s', 'Vừa 3s', 'Nhanh 2s'], 'Vừa 3s', v => sec = +v.match(/\d/)[0]);
  g.append(chips(Object.keys(READ_SETS), set, v => { set = v; stop(); }), speed, card, bar, info, btn);
});

const MIN_PAIRS = [['w_jiqi', 'w_juqi'], ['w_xiuxi', 'w_xiuli'], ['w_juxing3', 'w_juxing4'], ['w_xuyao', 'w_xiyao'], ['w_nuli', 'w_lvli'], ['w_quqian', 'w_tiqian'], ['w_jintian', 'w_mingtian'], ['w_jinnian', 'w_mingnian'], ['w_quanxian', 'w_quanmian'], ['w_xinxian', 'w_xinnian'], ['w_dongbian', 'w_xibian'], ['w_qianbian', 'w_houbian'], ['slow_baole', 'slow_paole'], ['slow_leima', 'slow_leile'], ['slow_mangma', 'slow_laima']];
game('tu', 'Nghe ra từ nào', 'Hai từ gần giống nhau, chọn từ vừa nghe', '#DCE6FF', g => {
  let last;
  quiz(g, () => {
    let p; do p = rnd(MIN_PAIRS); while (p === last); last = p;
    const options = p.map(k => { const w = WORDS.find(x => x.k === k); return { label: `${colorPy(w.py)}<small class="zh">${w.zh}</small>`, file: w.file }; });
    return { options, answer: rnd(options) };
  }, stats());
});

const SANDHI = [
  ['你好', 'nǐ hǎo', ['ní hǎo', 'nǐ háo', 'nǐ hǎo']], ['可以', 'kě yǐ', ['ké yǐ', 'kě yí', 'kè yǐ']], ['很好', 'hěn hǎo', ['hén hǎo', 'hěn háo', 'hèn hǎo']], ['水果', 'shuǐ guǒ', ['shuí guǒ', 'shuǐ guó', 'shuì guǒ']],
  ['不是', 'bù shì', ['bú shì', 'bù shí', 'bǔ shì']], ['不对', 'bù duì', ['bú duì', 'bù duí', 'bū duì']], ['不好', 'bù hǎo', ['bù hǎo', 'bú hǎo', 'bǔ hǎo']], ['不忙', 'bù máng', ['bù máng', 'bú máng', 'bū máng']], ['不看', 'bù kàn', ['bú kàn', 'bù kàn', 'bǔ kàn']],
  ['一个', 'yī gè', ['yí gè', 'yì gè', 'yī gè']], ['一天', 'yī tiān', ['yì tiān', 'yí tiān', 'yī tiān']], ['一本', 'yī běn', ['yì běn', 'yí běn', 'yī běn']], ['一定', 'yī dìng', ['yí dìng', 'yì dìng', 'yī dìng']], ['一瓶', 'yī píng', ['yì píng', 'yí píng', 'yī píng']], ['十一', 'shí yī', ['shí yī', 'shí yí', 'shí yì']], ['一件', 'yī jiàn', ['yí jiàn', 'yì jiàn', 'yī jiàn']],
];
game('bien', 'Thử tài biến điệu', 'Chọn cách đọc đúng của 3 + 3, bù (不), yī (一)', '#F6DFF4', g => {
  const st = stats(), top = el('div', 'flash card'), box = el('div', 'choices'), msg = el('div', 'msg'), next = el('button', 'btn', 'Câu tiếp ' + I('next'));
  top.style.height = '220px';
  let deck = [], done, tries;
  function ask() {
    if (!deck.length) deck = shuffle(SANDHI);
    const [zh, wr, ops] = deck.pop(); done = false; tries = 0; msg.textContent = 'Đọc thế nào mới đúng?';
    top.innerHTML = `<div style="font-size:84px;font-weight:900;line-height:1.1">${wr}</div><div class="zh" style="font-size:46px">${zh}</div><div style="font-size:22px;font-weight:800;color:#8a8fa3">phiên âm gốc, chưa biến điệu</div>`;
    box.innerHTML = '';
    shuffle(ops).forEach(o => {
      const b = el('button', '', colorPy(o)); b.style.fontSize = '46px'; b.style.minWidth = '300px';
      b.onclick = () => {
        if (done) return; const good = o === ops[0]; b.classList.add(good ? 'ok' : 'no');
        if (!tries++) st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; msg.textContent = 'Chính xác! Đọc to cả từ nào.'; }
      };
      box.append(b);
    });
  }
  next.onclick = ask; g.append(st, top, box, msg, next); ask();
});

/* ---------- trang kết ---------- */
page('Kết thúc', 'Tạm biệt', s => {
  s.className = 'full';
  s.append(el('div', 'cover', `${coverArt()}<img class="g" src="img/g/cuichao.webp"><div class="ct"><h2 class="cpy">Tóngxuémen, zàijiàn!</h2><h3 class="zh">同学们，再见！</h3><p>Hẹn gặp lại các bạn</p><button class="btn c">Về lộ trình học</button></div><img class="g2" src="img/g/vaytay.webp">`));
  $('.btn', s).onclick = () => go(1);
});

start();
