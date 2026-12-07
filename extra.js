/* Phần Luyện tập: tư liệu bổ sung (chữ đơn, từ, thành ngữ, đoạn văn 幸福) và các dạng bài */
const XG = 'Luyện tập';
const L_ = str => str.trim().split('\n').map(l => l.trim().split('|'));

/* [chữ, pinyin, nghĩa, khoá âm] — khoá không có trong A.X thì tìm file a/them/<chữ>.mp3 */
const item = ([zh, py, vi, key]) => {
  const k = key || zh.replace(/[，。]/g, '');
  return { zh, py, vi, has: !!A.X[k], file: A.X[k] || `them/${k}.mp3` };
};
const S1 = L_(`去|qù|đi|qu4
许|xǔ|cho phép|xu3
具|jù|đồ dùng|ju4
月|yuè|trăng, tháng|yue4
裙|qún|váy|qun2
全|quán|toàn bộ|quan2
家|jiā|nhà|jia1
写|xiě|viết|xie3
叫|jiào|gọi, tên là|jiao4
钱|qián|tiền|qian2
想|xiǎng|muốn, nhớ|xiang3
今|jīn|nay|jin1
青|qīng|xanh|qing1
酒|jiǔ|rượu|jiu3
用|yòng|dùng|yong4
熊|xióng|con gấu|xiong2
姐|jiě|chị|jie3
眼|yǎn|mắt|yan3`).map(item);
const S2 = L_(`好|hǎo|tốt|hao3
不|bù|không|bu4
女|nǚ|nữ|nv3
那|nà|kia|na4
个|gè|cái|ge4
每|měi|mỗi|mei3
买|mǎi|mua|mai3
弟|dì|em trai|di4
老|lǎo|già|lao3
本|běn|quyển|ben3
帮|bāng|giúp|bang1
胖|pàng|béo|pang4
爸|bà|bố|ba4
课|kè|tiết học|ke4
看|kàn|nhìn, xem|kan4
读|dú|đọc|du2
奶|nǎi|sữa|nai3
工|gōng|công việc|gong1
龙|lóng|con rồng|long2
兔|tù|con thỏ|tu4
考|kǎo|thi|kao3`).map(item);
const W1 = L_(`眼睛|yǎn jing|mắt
家具|jiā jù|đồ nội thất
月亮|yuè liang|mặt trăng
全部|quán bù|toàn bộ
金钱|jīn qián|tiền bạc
喝酒|hē jiǔ|uống rượu
熊猫|xióng māo|gấu trúc
想念|xiǎng niàn|nhớ nhung
用力|yòng lì|dùng sức`).map(item);
const W2 = L_(`门口|mén kǒu|cửa ra vào
美丽|měi lì|xinh đẹp
很棒|hěn bàng|rất giỏi
不同|bù tóng|khác nhau
能力|néng lì|năng lực
米饭|mǐ fàn|cơm
大雨|dà yǔ|mưa to
大鱼|dà yú|cá lớn
抬头|tái tóu|ngẩng đầu
很难|hěn nán|rất khó
南方|nán fāng|miền nam
白马|bái mǎ|ngựa trắng`).map(item);
const W3 = L_(`很浪费|hěn làng fèi|rất lãng phí
汉语难吗|hàn yǔ nán ma|tiếng Hán khó không
看黑板|kàn hēi bǎn|nhìn bảng đen
喝咖啡|hē kā fēi|uống cà phê
很丰富|hěn fēng fù|rất phong phú
大公寓|dà gōng yù|căn hộ lớn`).map(item);
const ID = L_(`爱屋及乌|ài wū jí wū|yêu ai yêu cả đường đi
百闻不如一见|bǎi wén bù rú yí jiàn|trăm nghe không bằng một thấy
国泰民安|guó tài mín ān|quốc thái dân an
马到成功|mǎ dào chéng gōng|mã đáo thành công
力不从心|lì bù cóng xīn|lực bất tòng tâm
入乡随俗|rù xiāng suí sú|nhập gia tuỳ tục
万事开头难|wàn shì kāi tóu nán|vạn sự khởi đầu nan
在家靠父母，出门靠朋友|zài jiā kào fù mǔ, chū mén kào péng you|ở nhà nhờ cha mẹ, ra ngoài nhờ bạn
江山易改，本性难移|jiāng shān yì gǎi, běn xìng nán yí|giang sơn dễ đổi, bản tính khó dời
有福同享，有难同当|yǒu fú tóng xiǎng, yǒu nàn tóng dāng|có phúc cùng hưởng, có hoạ cùng chịu`).map(item);

const SINGLES = [...S1, ...S2];
const WORDS_X = [...W1, ...W2, ...W3];
const pyc = s => colorPy(s.replace(/,/g, ' ,')).replace(/> <span class="t0">,<\/span>/g, '>,');

function toast(text) {
  let t = $('#toast'); if (!t) { t = el('div'); t.id = 'toast'; $('#stage').append(t); }
  t.textContent = text; t.classList.add('on'); clearTimeout(t._k); t._k = setTimeout(() => t.classList.remove('on'), 3500);
}
async function say(it, node) {
  const p = play(it.file, node), my = token;
  if (await p === false && my === token) { if (node) node.classList.remove('playing'); toast(`Chưa có file nghe. Đặt file vào: a/${it.file}`); }
}
const stopBtn = () => { const b = el('button', 'btn w', I('stop') + ' Dừng'); b.onclick = stopAudio; return b; };

/* lưới đọc */
function readGrid(items, cols, w, h, cls = '') {
  return s => {
    const g = el('div', 'xg ' + cls); g.style.gridTemplateColumns = `repeat(${cols},${w}px)`; g.style.gridAutoRows = h + 'px';
    for (const it of items) {
      const b = el('button', it.has ? '' : 'noau', `<span class="py">${it.py.split(', ').map((p, i, a) => pyc(p + (i < a.length - 1 ? ',' : ''))).join('<br>')}</span><span class="zh">${it.zh}</span><span class="vi">${it.vi}</span>`);
      b.onclick = () => say(it, b); g.append(b);
    }
    s.append(g);
    const r = el('div', 'row'), all = el('button', 'btn', I('play') + ' Đọc lần lượt'), hp = el('button', 'btn w', 'Ẩn / hiện pinyin'), hv = el('button', 'btn w', 'Ẩn / hiện nghĩa');
    all.onclick = () => playSeq($$('button', g).map((b, i) => [items[i], b]).filter(x => x[0].has).map(x => [x[0].file, x[1]]));
    hp.onclick = () => g.classList.toggle('nopy'); hv.onclick = () => g.classList.toggle('novi');
    if (items.some(x => x.has)) r.append(all, stopBtn());
    r.append(hp); if (items.some(x => x.vi)) r.append(hv); s.append(r);
    if (items.some(x => !x.has)) s.append(el('div', 'hint', 'Thẻ viền chấm: chưa có file nghe, học sinh tự đọc.'));
  };
}

/* ghi âm rồi nghe lại */
let rec = null, mic = null;
const stopMic = () => { if (rec && rec.state === 'recording') rec.stop(); if (mic) mic.getTracks().forEach(t => t.stop()); mic = null; };
function recorder() {
  const r = el('div', 'row recbar'), a = el('button', 'btn c', 'Ghi âm giọng đọc'), b = el('button', 'btn w', I('play') + ' Nghe lại giọng mình'), m = el('span', 'hint');
  let url = null; const me = new Audio(); b.disabled = true;
  a.onclick = async () => {
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try { mic = await navigator.mediaDevices.getUserMedia({ audio: true }); }
    catch (e) { m.textContent = 'Không mở được micro: hãy cho phép trình duyệt dùng micro (nên dùng Chrome).'; return; }
    stopAudio(); const parts = []; rec = new MediaRecorder(mic);
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => { url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); b.disabled = false; a.textContent = 'Ghi âm lại'; m.textContent = 'Đã ghi xong.'; mic && mic.getTracks().forEach(t => t.stop()); mic = null; };
    rec.start(); a.textContent = 'Dừng ghi'; m.textContent = 'Đang ghi…';
  };
  b.onclick = () => { if (url) { stopAudio(); me.src = url; me.play(); } };
  r.append(a, b, m); return r;
}

/* ---------- trang ---------- */
const XPAGES = [];
const xpage = (title, desc, color, render, sub = desc) => { XPAGES.push({ title, desc, color }); page(XG, title, render, sub, XG); };

page(XG, 'Luyện tập tổng hợp', s => s.append(el('div', 'sec', `<img src="img/g/quyettam.webp"><div><h2>Luyện tập tổng hợp</h2><div class="py">${colorPy('liàn xí')}</div><div class="zh">练习</div><ul>${['Chữ đơn', 'Từ và cụm từ', 'Thành ngữ', 'Truyện', '8 dạng bài'].map(x => `<li>${x}</li>`).join('')}</ul></div>`)));
page(XG, 'Góc luyện tập', s => {
  const h = el('div', 'xhub');
  for (const x of XPAGES) {
    const b = el('button', '', `<b>${x.title}</b><span>${x.desc}</span>`); b.style.background = x.color;
    b.onclick = () => go(PAGES.findIndex(p => x.group ? p.group === x.group : p.group === XG && p.title === x.title)); h.append(b);
  }
  s.append(h);
}, 'Bấm vào bài muốn luyện', XG);

const C = ['#FFDCE8', '#D3F2E7', '#E8DFFF', '#FFE5CC', '#D9EBFF', '#FFF0BF', '#E3F4D4'];
xpage('Chữ đơn: j q x và ü', '18 chữ, bấm để nghe', C[0], readGrid(S1, 6, 220, 164, 'big'));
xpage('Chữ đơn: ôn thanh mẫu', '21 chữ, bấm để nghe', C[1], readGrid(S2, 7, 196, 164, 'big'));
xpage('Từ hai âm tiết (1)', '9 từ', C[2], readGrid(W1, 3, 370, 170));
xpage('Từ hai âm tiết (2)', '12 từ', C[3], readGrid(W2, 4, 320, 170));
xpage('Cụm ba, bốn âm tiết', 'Đọc liền hơi', C[4], readGrid(W3, 3, 420, 210));
xpage('Thành ngữ (1)', 'Đọc và ghi âm', C[5], s => { readGrid(ID.slice(0, 6), 3, 440, 170)(s); s.append(recorder()); }, 'Đọc theo phiên âm, ghi âm rồi nghe lại');
xpage('Tục ngữ (2)', 'Câu dài, ghi âm', C[6], s => { readGrid(ID.slice(6), 2, 660, 200, 'long')(s); s.append(recorder()); }, 'Đọc theo phiên âm, ghi âm rồi nghe lại');


/* khung chấm: dòng điểm + nút câu tiếp */
function frame(g) {
  const st = stats(), msg = el('div', 'msg'), next = el('button', 'btn', 'Câu tiếp ' + I('next'));
  const body = el('div', 'xbody'); g.append(st, body, msg);
  return { st, msg, next, body };
}
const plain = s => s.normalize('NFD').replace(/[̀́̄̌]/g, '').normalize('NFC');
const withAudio = list => list.filter(x => x.has);

/* 1. nghe chọn chữ */
const xgame = (title, desc, color, sub, render) => xpage(title, desc, color, s => { const g = el('div', 'game'); s.append(g); render(g); }, sub);
xgame('Nghe và chọn phiên âm', 'Nghe 1 âm, chọn trong 4', C[2], 'Bấm loa rồi chọn phiên âm vừa nghe', g => {
  let last;
  quiz(g, () => {
    let a; do a = rnd(SINGLES); while (a === last); last = a;
    const near = SINGLES.filter(x => x !== a && plain(x.py) !== plain(a.py));
    const same = near.filter(x => x.py[0] === a.py[0]);
    const others = shuffle([...shuffle(same).slice(0, 2), ...shuffle(near.filter(x => !same.includes(x))).slice(0, 3)]).slice(0, 3);
    const options = shuffle([a, ...others]).map(x => ({ label: `<span class="py">${x.py}</span><span class="zh">${x.zh}</span>`, file: x.file, x }));
    return { options, answer: options.find(o => o.x === a) };
  }, stats());
});

/* 2. chọn phiên âm đúng */
const SWAP = [[/^zh/, 'z'], [/^z(?!h)/, 'zh'], [/^ch/, 'c'], [/^c(?!h)/, 'ch'], [/^sh/, 's'], [/^s(?!h)/, 'sh'], [/^j/, 'q'], [/^q/, 'x'], [/^x/, 'j'], [/^b/, 'p'], [/^p/, 'b'], [/^d/, 't'], [/^t/, 'd'], [/^g/, 'k'], [/^k/, 'g'], [/^n/, 'l'], [/^l/, 'n'], [/ng$/, 'n'], [/n$/, 'ng']];
function wrongPy(py) {
  const out = new Set(); let guard = 0;
  while (out.size < 3 && guard++ < 200) {
    const p = py.split(' '), i = Math.floor(Math.random() * p.length), t = toneOf(p[i]);
    if (t && Math.random() < .55) p[i] = mark(plain(p[i]), rnd([1, 2, 3, 4].filter(x => x !== t)));
    else { const sw = rnd(SWAP.filter(([re]) => re.test(plain(p[i])))); if (!sw) continue; const base = plain(p[i]).replace(sw[0], sw[1]); p[i] = t ? mark(base, t) : base; }
    if (p.join(' ') !== py) out.add(p.join(' '));
  }
  return [...out];
}
xgame('Chọn phiên âm đúng', 'Nhìn chữ, nghe, chọn pinyin', C[3], 'Chọn phiên âm đúng của từ', g => {
  const f = frame(g); let deck = [], q, done, tries;
  const top = el('button', 'xtop card'), box = el('div', 'choices xc');
  f.body.append(top, box);
  function ask() {
    if (!deck.length) deck = shuffle(withAudio(WORDS_X));
    q = deck.pop(); done = false; tries = 0; f.msg.textContent = 'Bấm vào chữ để nghe lại';
    top.innerHTML = `<span class="zh">${q.zh}</span> ${I('speaker', 40)}`; box.innerHTML = '';
    shuffle([q.py, ...wrongPy(q.py)]).forEach(o => {
      const b = el('button', '', colorPy(o));
      b.onclick = () => {
        if (done) return; const good = o === q.py; b.classList.add(good ? 'ok' : 'no');
        if (!tries++) f.st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; f.msg.textContent = `Chính xác! ${q.vi}`; say(q); }
      };
      box.append(b);
    });
  }
  top.onclick = () => say(q); f.next.onclick = () => { ask(); say(q); }; g.append(f.next); ask();
});

/* 3. nghe và đánh thanh điệu cho từ */
xgame('Nghe đánh thanh điệu', 'Chọn thanh cho từng âm', C[4], 'Nghe từ rồi chọn thanh cho từng âm tiết · 0 là thanh nhẹ', g => {
  const f = frame(g); let deck = [], q, pick, done;
  const ear = el('button', 'ear sm', I('speaker', 48)), cols = el('div', 'tpick'), chk = el('button', 'btn c', I('check') + ' Kiểm tra');
  f.body.append(ear, cols);
  function ask() {
    if (!deck.length) deck = shuffle(withAudio(WORDS_X));
    q = deck.pop(); done = false; const p = q.py.split(' '); pick = p.map(() => null); cols.innerHTML = ''; f.msg.textContent = '';
    p.forEach((sy, i) => {
      const c = el('div', 'card', `<b>${plain(sy)}</b><span class="zh">${q.zh[i]}</span><div></div>`);
      [1, 2, 3, 4, 0].forEach(t => {
        const b = el('button', '', t ? `${t} ${' ˉˊˇˋ'[t]}` : '0');
        b.onclick = () => { if (done) return; pick[i] = t; $$('button', c).forEach(x => x.classList.toggle('sel', x === b)); };
        $('div', c).append(b);
      });
      cols.append(c);
    });
  }
  chk.onclick = () => {
    if (done) return;
    if (pick.includes(null)) { f.msg.textContent = 'Chọn đủ thanh cho từng âm nhé.'; return; }
    done = true; const good = q.py.split(' ').every((sy, i) => toneOf(sy) === pick[i]); f.st.add(good);
    f.msg.innerHTML = `${good ? 'Chính xác!' : 'Đáp án:'} ${colorPy(q.py)}${q.vi ? ' · ' + q.vi : ''}`;
  };
  ear.onclick = () => say(q, ear); f.next.onclick = () => { ask(); say(q, ear); };
  const r = el('div', 'row'); r.append(chk, f.next); g.append(r); ask();
});

/* 4. điền thanh mẫu còn thiếu */
const splitPy = py => { const m = py.match(/^(zh|ch|sh|[bpmfdtnlgkhjqxrzcsyw])?(.*)$/); return [m[1] || '', m[2]]; };
xgame('Điền thanh mẫu', 'Nghe, điền âm đầu còn thiếu', C[5], 'Nghe rồi chọn âm đầu cho chỗ ______', g => {
  const f = frame(g); let deck = [], q, done, tries;
  const top = el('button', 'xtop card'), box = el('div', 'choices xc');
  f.body.append(top, box);
  const GR = [['j', 'q', 'x', 'y'], ['b', 'p', 'd', 't'], ['g', 'k', 'h', 'j'], ['n', 'l', 'm', 'r']];
  function ask() {
    if (!deck.length) deck = shuffle(SINGLES);
    q = deck.pop(); const [ini_, rest] = splitPy(q.py); done = false; tries = 0; f.msg.textContent = q.vi;
    top.innerHTML = `<span class="py">______${rest}</span> ${I('speaker', 40)}`; box.innerHTML = '';
    const grp = (GR.find(x => x.includes(ini_)) || ['b', 'd', 'g', 'n']).filter(x => x !== ini_);
    shuffle([ini_, ...shuffle(grp).slice(0, 3)]).forEach(o => {
      const b = el('button', '', o);
      b.onclick = () => {
        if (done) return; const good = o === ini_; b.classList.add(good ? 'ok' : 'no');
        if (!tries++) f.st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; top.innerHTML = `<span class="py">${colorPy(q.py)}</span> ${I('speaker', 40)}`; say(q); }
      };
      box.append(b);
    });
  }
  top.onclick = () => say(q); f.next.onclick = () => { ask(); say(q); }; g.append(f.next); ask();
});

/* 5. nghe và bấm theo thứ tự */
xgame('Nghe và xếp thứ tự', 'Nghe 4 từ, bấm đúng thứ tự', C[6], 'Nghe cả 4 từ rồi bấm theo đúng thứ tự đã nghe', g => {
  const f = frame(g); let seq, pos, miss;
  const ear = el('button', 'ear sm', I('speaker', 48)), box = el('div', 'choices xc');
  f.body.append(ear, box);
  const pool = () => withAudio([...WORDS_X, ...SINGLES]);
  const hear = () => playSeq(seq.map(x => [x.file, ear]));
  function ask() {
    seq = shuffle(pool()).slice(0, 4); pos = 0; miss = false; box.innerHTML = ''; f.msg.textContent = 'Bấm loa để nghe';
    shuffle(seq).forEach(x => {
      const b = el('button', '', `<span class="py">${colorPy(x.py)}</span><span class="zh">${x.zh}</span>`);
      b.onclick = () => {
        if (b.classList.contains('ok') || pos >= 4) return;
        if (x === seq[pos]) { b.classList.remove('no'); b.classList.add('ok'); b.dataset.n = ++pos; sfx('ok'); if (pos === 4) { f.st.add(!miss); f.msg.textContent = miss ? 'Xong rồi, thử câu tiếp nhé.' : 'Đúng cả 4 ngay lần đầu!'; } }
        else { miss = true; b.classList.add('no'); sfx('no'); later(() => b.classList.remove('no'), 600); }
      };
      box.append(b);
    });
  }
  ear.onclick = () => { hear(); f.msg.textContent = 'Bấm các ô theo thứ tự nghe được'; }; f.next.onclick = () => { ask(); hear(); }; g.append(f.next); ask();
});

/* 6. nối chữ với pinyin */
xgame('Nối chữ và phiên âm', 'Ghép 6 cặp', C[0], 'Bấm một chữ Hán rồi bấm phiên âm của nó', g => {
  const start = () => {
    g.innerHTML = '';
    const six = shuffle([...WORDS_X, ...SINGLES]).slice(0, 6); let sel = null, ok = 0, wrong = 0;
    const msg = el('div', 'msg'), box = el('div', 'match'), top = el('div', 'mrow'), bot = el('div', 'mrow');
    six.forEach(x => { const b = el('button', 'zh', x.zh); b.onclick = () => { if (b.classList.contains('ok')) { say(x); return; } sel = { x, b }; $$('button', top).forEach(y => y.classList.toggle('sel', y === b)); say(x); }; top.append(b); });
    shuffle(six).forEach(x => {
      const b = el('button', '', colorPy(x.py));
      b.onclick = () => {
        if (b.classList.contains('ok')) return;
        if (!sel) { msg.textContent = 'Chọn chữ Hán ở hàng trên trước.'; return; }
        if (sel.x === x) { sel.b.className = 'zh ok'; b.className = 'ok'; sel.b.dataset.n = b.dataset.n = ++ok; sel = null; sfx('ok'); msg.textContent = x.vi; if (ok === 6) later(() => win(g, `Nối đủ 6 cặp · sai ${wrong} lần`).onclick = start, 900); }
        else { wrong++; b.classList.add('no'); sfx('no'); later(() => b.classList.remove('no'), 600); }
      };
      bot.append(b);
    });
    box.append(top, bot); g.append(box, msg);
  };
  start();
});

/* 7. phân loại cặp thanh điệu (dùng được cả từ chưa có tiếng) */
xgame('Nghe: thanh mấy + mấy?', 'Nhận cặp thanh điệu', C[1], 'Nghe từ rồi chọn đúng cặp thanh điệu', g => {
  const f = frame(g), two = withAudio(WORDS_X).filter(x => x.py.split(' ').length === 2); let deck = [], q, done, tries;
  const top = el('button', 'xtop card'), box = el('div', 'choices xc');
  f.body.append(top, box);
  const lab = p => p.map(t => t ? 'thanh ' + t : 'nhẹ').join(' + ');
  function ask() {
    if (!deck.length) deck = shuffle(two);
    q = deck.pop(); done = false; tries = 0; box.innerHTML = ''; f.msg.textContent = 'Bấm vào ô trên để nghe';
    top.innerHTML = `<span class="py">${plain(q.py)}</span> ${I('speaker', 40)}`;
    const ans = q.py.split(' ').map(toneOf), set = new Set([lab(ans)]);
    while (set.size < 4) set.add(lab([rnd([1, 2, 3, 4]), rnd([1, 2, 3, 4])]));
    shuffle([...set]).forEach(o => {
      const b = el('button', '', o);
      b.onclick = () => {
        if (done) return; const good = o === lab(ans); b.classList.add(good ? 'ok' : 'no');
        if (!tries++) f.st.add(good); else sfx(good ? 'ok' : 'no');
        if (good) { done = true; top.innerHTML = `<span class="py">${colorPy(q.py)}</span> <span class="zh sm">${q.zh}</span>`; f.msg.textContent = q.vi; say(q); }
      };
      box.append(b);
    });
  }
  top.onclick = () => say(q); f.next.onclick = () => { ask(); say(q); }; g.append(f.next); ask();
});

/* 8. chuỗi thanh điệu */
xgame('Chuỗi thanh điệu', 'Nghe 3 âm, bấm 3 thanh', C[2], 'Nghe liền 3 âm rồi bấm lần lượt 3 thanh điệu', g => {
  const f = frame(g); let seq, got;
  const ear = el('button', 'ear sm', I('speaker', 48)), slots = el('div', 'slots'), box = el('div', 'choices'), clr = el('button', 'btn w', 'Chọn lại');
  f.body.append(ear, slots, box);
  const hear = () => playSeq(seq.map(x => [x.file, ear]));
  const draw = show => slots.innerHTML = [0, 1, 2].map(i => `<span class="${got[i] ? 't' + got[i] : ''}">${show ? mark(seq[i].sy, seq[i].t) : got[i] ? 'thanh ' + got[i] : '______'}</span>`).join('');
  function ask() { seq = [0, 1, 2].map(() => { const sy = rnd(TONES), t = rnd([1, 2, 3, 4]); return { sy, t, file: A.T[sy + t] }; }); got = []; draw(); f.msg.textContent = 'Bấm loa để nghe'; }
  [1, 2, 3, 4].forEach(t => {
    const b = el('button', '', `${toneSvg(t)}<small class="t${t}">thanh ${t}</small>`);
    b.onclick = () => {
      if (got.length >= 3) return; got.push(t); draw(); sfx('tick');
      if (got.length === 3) { const good = seq.every((x, i) => x.t === got[i]); f.st.add(good); draw(true); f.msg.textContent = good ? 'Chính xác cả 3!' : 'Đáp án: ' + seq.map(x => 'thanh ' + x.t).join(' · '); }
    };
    box.append(b);
  });
  clr.onclick = () => { if (got.length < 3) { got = []; draw(); } };
  ear.onclick = () => { hear(); f.msg.textContent = ''; }; f.next.onclick = () => { ask(); hear(); };
  const r = el('div', 'row'); r.append(clr, f.next); g.append(r); ask();
});

/* ---------- truyện 诚实比什么都重要 (bìa + 14 trang) ---------- */
const PU = '，。、；？！：“”‘’';
const rubyL = line => {
  const [zh, py] = line.split('|'), p = py.split(' '); let i = 0;
  return [...zh].map(c => PU.includes(c) ? `<i class="pu"><b></b><span class="zh">${c}</span></i>` : (() => { const y = p[i++]; return `<i><b class="t${toneOf(y)}">${y}</b><span class="zh">${c}</span></i>`; })()).join('');
};
const STORY = [
 [
  "01",
  [
   "森林里住着一只可爱的|sēn lín li zhù zhe yì zhī kě ài de",
   "小熊，他叫豆豆。|xiǎo xióng tā jiào dòu dou",
   "豆豆活泼又聪明，可做错|dòu dou huó po yòu cōng ming kě zuò cuò",
   "事情时，他总怕被批评。|shì qing shí tā zǒng pà bèi pī píng"
  ],
  "Trong rừng có một chú gấu con đáng yêu, tên là Đậu Đậu. Đậu Đậu hoạt bát lại thông minh, nhưng mỗi khi làm sai chuyện gì, cậu luôn sợ bị phê bình."
 ],
 [
  "02",
  [
   "一天早上，豆豆在|yì tiān zǎo shang dòu dou zài",
   "客厅里玩皮球。|kè tīng li wán pí qiú",
   "妈妈提醒：“屋里不能|mā ma tí xǐng wū li bù néng",
   "踢球，容易碰坏东西。”|tī qiú róng yì pèng huài dōng xi"
  ],
  "Một buổi sáng, Đậu Đậu chơi bóng trong phòng khách. Mẹ nhắc: “Trong nhà không được đá bóng, dễ làm hỏng đồ đấy.”"
 ],
 [
  "03",
  [
   "豆豆嘴上答应了，却趁妈妈|dòu dou zuǐ shang dā ying le què chèn mā ma",
   "不注意，又轻轻踢了一脚。|bú zhù yì yòu qīng qīng tī le yì jiǎo",
   "皮球一下子飞向桌子。|pí qiú yí xià zi fēi xiàng zhuō zi"
  ],
  "Đậu Đậu miệng thì vâng dạ, nhưng nhân lúc mẹ không để ý lại khẽ đá thêm một cái. Quả bóng bay vụt về phía cái bàn."
 ],
 [
  "04",
  [
   "“啪”的一声，桌上的|pā de yì shēng zhuō shang de",
   "花瓶掉在地上，摔碎了。|huā píng diào zài dì shang shuāi suì le",
   "豆豆吓了一跳，|dòu dou xià le yí tiào",
   "不知道该怎么办。|bù zhī dào gāi zěn me bàn"
  ],
  "“Bốp!” một tiếng, bình hoa trên bàn rơi xuống đất, vỡ tan. Đậu Đậu giật mình, không biết phải làm sao."
 ],
 [
  "05",
  [
   "他赶紧把皮球藏起来，|tā gǎn jǐn bǎ pí qiú cáng qǐ lai",
   "又用小垫子盖住碎片。|yòu yòng xiǎo diàn zi gài zhù suì piàn",
   "豆豆心想：“只要我|dòu dou xīn xiǎng zhǐ yào wǒ",
   "不说，妈妈就不会知道。”|bù shuō mā ma jiù bú huì zhī dào"
  ],
  "Cậu vội giấu quả bóng đi, lại lấy chiếc đệm nhỏ che mảnh vỡ. Đậu Đậu nghĩ: “Chỉ cần mình không nói, mẹ sẽ không biết.”"
 ],
 [
  "06",
  [
   "妈妈走过来，看见了|mā ma zǒu guò lai kàn jiàn le",
   "地上的碎片。|dì shang de suì piàn",
   "她着急地问：“豆豆，|tā zháo jí de wèn dòu dou",
   "是你打碎花瓶了吗？”|shì nǐ dǎ suì huā píng le ma"
  ],
  "Mẹ đi tới, nhìn thấy những mảnh vỡ dưới đất. Mẹ sốt ruột hỏi: “Đậu Đậu, con làm vỡ bình hoa phải không?”"
 ],
 [
  "07",
  [
   "豆豆低着头，小声说：|dòu dou dī zhe tóu xiǎo shēng shuō",
   "“不是我，是小猫碰倒的。”|bú shì wǒ shì xiǎo māo pèng dǎo de",
   "小猫听见后，|xiǎo māo tīng jiàn hòu",
   "委屈地躲到了门后。|wěi qu de duǒ dào le mén hòu"
  ],
  "Đậu Đậu cúi đầu, nhỏ giọng nói: “Không phải con, là mèo con làm đổ.” Mèo con nghe thấy, tủi thân trốn ra sau cánh cửa."
 ],
 [
  "08",
  [
   "妈妈没有生气，只是认真地|mā ma méi yǒu shēng qì zhǐ shì rèn zhēn de",
   "说：“做错事情并不可怕，|shuō zuò cuò shì qing bìng bù kě pà",
   "说谎还会让别人受到委屈。”|shuō huǎng hái huì ràng bié rén shòu dào wěi qu",
   "豆豆的脸一下子红了。|dòu dou de liǎn yí xià zi hóng le"
  ],
  "Mẹ không giận, chỉ nghiêm túc nói: “Làm sai chuyện không đáng sợ, nhưng nói dối còn làm người khác bị oan ức.” Mặt Đậu Đậu bỗng đỏ bừng."
 ],
 [
  "09",
  [
   "他想起无辜的小猫，|tā xiǎng qǐ wú gū de xiǎo māo",
   "心里越来越难受。|xīn li yuè lái yuè nán shòu",
   "豆豆鼓起勇气说：“妈妈，|dòu dou gǔ qǐ yǒng qì shuō mā ma",
   "对不起，是我踢球打碎了花瓶。”|duì bu qǐ shì wǒ tī qiú dǎ suì le huā píng"
  ],
  "Cậu nhớ đến chú mèo vô tội, trong lòng càng lúc càng khó chịu. Đậu Đậu lấy hết can đảm nói: “Mẹ ơi, con xin lỗi, là con đá bóng làm vỡ bình hoa.”"
 ],
 [
  "10",
  [
   "豆豆又走到小猫|dòu dou yòu zǒu dào xiǎo māo",
   "身边，轻轻摸了摸它。|shēn biān qīng qīng mō le mō tā",
   "“对不起，我不该把错误推给你。”|duì bu qǐ wǒ bù gāi bǎ cuò wù tuī gěi nǐ"
  ],
  "Đậu Đậu lại đi đến bên mèo con, nhẹ nhàng vuốt ve nó. “Xin lỗi, tớ không nên đổ lỗi cho cậu.”"
 ],
 [
  "11",
  [
   "妈妈抱了抱豆豆：“谢谢你|mā ma bào le bào dòu dou xiè xie nǐ",
   "愿意说实话。诚实面对|yuàn yì shuō shí huà chéng shí miàn duì",
   "错误，才是真正的勇敢。”|cuò wù cái shì zhēn zhèng de yǒng gǎn",
   "豆豆点了点头。|dòu dou diǎn le diǎn tóu"
  ],
  "Mẹ ôm Đậu Đậu: “Cảm ơn con đã chịu nói thật. Thành thật đối mặt với lỗi lầm mới là dũng cảm thật sự.” Đậu Đậu gật đầu."
 ],
 [
  "12",
  [
   "妈妈把碎片扫干净，|mā ma bǎ suì piàn sǎo gān jìng",
   "豆豆也主动收起皮球。|dòu dou yě zhǔ dòng shōu qǐ pí qiú",
   "他说：“以后我不在屋里踢球了，|tā shuō yǐ hòu wǒ bú zài wū li tī qiú le",
   "做错事情也会诚实告诉你。”|zuò cuò shì qing yě huì chéng shí gào su nǐ"
  ],
  "Mẹ quét sạch mảnh vỡ, Đậu Đậu cũng chủ động cất bóng đi. Cậu nói: “Sau này con không đá bóng trong nhà nữa, làm sai chuyện gì con cũng sẽ nói thật với mẹ.”"
 ],
 [
  "13",
  [
   "从此，豆豆明白了：东西|cóng cǐ dòu dou míng bai le dōng xi",
   "坏了可以想办法处理，|huài le kě yǐ xiǎng bàn fǎ chǔ lǐ",
   "错误也可以认真改正，但|cuò wù yě kě yǐ rèn zhēn gǎi zhèng dàn",
   "不能用谎话逃避责任。|bù néng yòng huǎng huà táo bì zé rèn"
  ],
  "Từ đó, Đậu Đậu hiểu ra: đồ hỏng có thể tìm cách xử lý, lỗi sai cũng có thể nghiêm túc sửa, nhưng không thể dùng lời nói dối để trốn tránh trách nhiệm."
 ],
 [
  "14",
  [
   "诚实，能让大家彼此|chéng shí néng ràng dà jiā bǐ cǐ",
   "信任，比逃避错误更重要！|xìn rèn bǐ táo bì cuò wù gèng zhòng yào"
  ],
  "Thành thật giúp mọi người tin tưởng nhau, quan trọng hơn việc trốn tránh lỗi lầm!"
 ]
];
const ST_G = 'Truyện';
const stFile = k => A.X['cs_' + k];
function storyCover() {
  return s => {
    const w = el('div', 'story'), pic = el('div', 'spic'), card = el('div', 'stxt card cov');
    pic.innerHTML = '<img src="img/gpt/hs_s00.webp" alt="" draggable="false">';
    card.innerHTML = `<div class="stt"><div class="py">${colorPy('chéng shí bǐ shén me dōu zhòng yào')}</div><div class="zh">诚实比什么都重要</div><div class="vi">Thành thật quan trọng hơn mọi thứ</div></div><div class="cred">Nội dung truyện: 妮妮绘本馆 · tranh minh hoạ vẽ cho bài giảng</div>`;
    const r = el('div', 'row'), b = el('button', 'btn c', I('play') + ' Nghe tên truyện'); b.onclick = () => play(stFile('t'), card);
    r.append(b, stopBtn()); card.append(r);
    w.append(pic, card); s.append(w, playerBar(A.X.cs_full, 'Nghe cả truyện'));
  };
}
function storyPage(i) {
  return s => {
    const [k, lines, vi] = STORY[i], w = el('div', 'story'), pic = el('div', 'spic'), card = el('div', 'stxt card');
    pic.innerHTML = `<img src="img/gpt/hs_s${String(i + 1).padStart(2, '0')}.webp" alt="" draggable="false">`;
    const body = el('div', 'sent', lines.map(l => `<p>${rubyL(l)}</p>`).join('')), tr = el('div', 'vi-line story-vi', vi);
    body.onclick = () => play(stFile(k), body);
    card.append(body, tr);
    const r = el('div', 'row'), hear = el('button', 'btn c', I('play') + ' Nghe trang này'), echo = el('button', 'btn', 'Đọc đuổi'), hp = el('button', 'btn w', 'Ẩn / hiện pinyin'), hv = el('button', 'btn w', 'Ẩn / hiện dịch');
    hear.onclick = () => play(stFile(k), body);
    let run = 0;
    echo.onclick = async () => {
      const my = ++run, t0 = Date.now();
      const ok = play(stFile(k), body), tk = token;
      if (!await ok || tk !== token || my !== run) return;
      body.classList.add('turn');
      await new Promise(res => later(res, Date.now() - t0 + 900));
      body.classList.remove('turn');
    };
    const st = stopBtn(); st.onclick = () => { run++; stopAudio(); body.classList.remove('turn'); };
    hp.onclick = () => card.classList.toggle('nopy'); hv.onclick = () => tr.classList.toggle('hid');
    cleanup = () => run++;
    r.append(hear, echo, st, hp, hv); card.append(r);
    w.append(pic, card); s.append(w, playerBar(A.X.cs_full, 'Nghe cả truyện'));
  };
}
page(ST_G, 'Truyện · bìa', storyCover(), 'Câu chuyện: thành thật quan trọng hơn mọi thứ', ST_G);
STORY.forEach((x, i) => page(ST_G, `Truyện · trang ${i + 1}`, storyPage(i), 'Bấm vào chữ để nghe · “Đọc đuổi” rồi đọc lại theo bạn', ST_G));
XPAGES.splice(XPAGES.findIndex(x => x.title === 'Tục ngữ (2)') + 1, 0, { title: 'Truyện 诚实比什么都重要', desc: '15 trang, nghe và đọc đuổi', color: C[0], group: ST_G });
