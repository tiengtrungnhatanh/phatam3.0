/* Hình vẽ riêng cho bộ phát âm (không dùng emoji): icon, tranh minh hoạ từ, khẩu hình, cảnh nền */
(() => {
const D = '#4A3B63', PK = '#FF9EBB', Y = '#FFD56B', M = '#8ED9C4', B = '#9CCBFF', L = '#C3B1F5', O = '#FFB38A', R = '#FF7E85', G = '#9BD77E', W = '#fff', SK = '#FFD9BC', BR = '#8B5E4A';
const st = (w = 2.6, c = D) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`;
const svg = (vb, inner, cls = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true">${inner}</svg>`;
const c = (x, y, r, f, s = true) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s ? st() : ''}/>`;
const r = (x, y, w, h, rx, f, s = true) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" ${s ? st() : ''}/>`;
const p = (d, f = 'none', w = 2.6, col = D) => `<path d="${d}" fill="${f}" ${st(w, col)}/>`;
const tx = (x, y, t, s = 20, f = D) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="900" fill="${f}" text-anchor="middle" font-family="Nunito">${t}</text>`;

/* ---------- icon nút bấm (khung 32) ---------- */
const IC = {
  speaker: `<path d="M4 12h6l8-7v22l-8-7H4z" fill="currentColor"/><path d="M22 11q4 5 0 10M25.500 7q7 9 0 18" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>`,
  play: `<path d="M9 6l18 10L9 26z" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`,
  pause: `<rect x="8" y="6" width="6" height="20" rx="2" fill="currentColor"/><rect x="18" y="6" width="6" height="20" rx="2" fill="currentColor"/>`,
  stop: `<rect x="8" y="8" width="16" height="16" rx="4" fill="currentColor"/>`,
  back: `<path d="M8 11a10 10 0 1 1-1 10M7 4v8h8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  fwd: `<path d="M24 11a10 10 0 1 0 1 10M25 4v8h-8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  prev: `<path d="M20 7l-9 9 9 9" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  next: `<path d="M12 7l9 9-9 9" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  menu: `<path d="M6 9h20M6 16h20M6 23h20" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>`,
  pen: `<path d="M6 26l2-7L21 6l5 5-13 13z" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"/>`,
  full: `<path d="M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`,
  check: `<path d="M6 17l7 7 13-15" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  cross: `<path d="M8 8l16 16M24 8L8 24" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`,
  star: `<path d="M16 3l4 8.500 9 1-6.500 6.500 1.800 9.500-8.300-4.800-8.300 4.800 1.800-9.500L3 12.500l9-1z" fill="${Y}" ${st(2)}/>`,
  fire: `<path d="M16 3c2 7 10 9 10 17a10 9 0 0 1-20 0c0-4 2-7 4-8 0 3 1 4 3 5-1-6 1-10 3-14z" fill="${O}" ${st(2)}/><path d="M16 28c-6-1-5-7 0-11 5 4 6 10 0 11z" fill="${Y}"/>`,
  thumb: `<path d="M5 15h5v13H5zM10 26V15l6-11q4 0 3 6l-1 4h8q3 1 2 4l-3 8q-1 2-3 2h-8z" fill="${Y}" ${st(2)}/>`,
  flag: `<path d="M7 29V4" ${st(3)}/><path d="M7 5h19l-4 6 4 6H7z" fill="${PK}" ${st()}/>`,
};
window.I = (n, s = 22) => `<svg class="ic" width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true">${IC[n]}</svg>`;

/* ---------- người ---------- */
function head(x, y, k, o = {}) {
  const hair = o.hair || BR, s = [];
  if (o.long) s.push(`<path d="M${x - 15 * k} ${y + 14 * k}Q${x - 19 * k} ${y - 18 * k} ${x} ${y - 17 * k}Q${x + 19 * k} ${y - 18 * k} ${x + 15 * k} ${y + 14 * k}Z" fill="${hair}" ${st(2)}/>`);
  if (o.bun) s.push(c(x, y - 17 * k, 6 * k, hair));
  if (o.tails) s.push(c(x - 15 * k, y - 4 * k, 6 * k, hair), c(x + 15 * k, y - 4 * k, 6 * k, hair));
  s.push(c(x, y, 13 * k, SK));
  if (!o.bald) s.push(`<path d="M${x - 13 * k} ${y - 2 * k}Q${x - 12 * k} ${y - 16 * k} ${x} ${y - 14 * k}Q${x + 13 * k} ${y - 15 * k} ${x + 13 * k} ${y - 2 * k}Q${x + 4 * k} ${y - 4 * k} ${x - 1 * k} ${y - 9 * k}Q${x - 5 * k} ${y - 3 * k} ${x - 13 * k} ${y - 2 * k}Z" fill="${hair}" ${st(2)}/>`);
  else s.push(p(`M${x - 4 * k} ${y - 13 * k}q${4 * k} ${-6 * k} ${8 * k} ${-1 * k}`));
  s.push(c(x - 4.5 * k, y + 1 * k, 1.6 * k, D, false), c(x + 4.5 * k, y + 1 * k, 1.6 * k, D, false), p(`M${x - 4 * k} ${y + 6 * k}q${4 * k} ${4 * k} ${8 * k} 0`, 'none', 2));
  s.push(c(x - 8 * k, y + 5 * k, 2.4 * k, PK, false), c(x + 8 * k, y + 5 * k, 2.4 * k, PK, false));
  if (o.glasses) s.push(c(x - 5 * k, y + 1 * k, 4.2 * k, 'none'), c(x + 5 * k, y + 1 * k, 4.2 * k, 'none'));
  if (o.mustache) s.push(p(`M${x - 5 * k} ${y + 5 * k}q${5 * k} ${-3 * k} ${10 * k} 0`, 'none', 3));
  return s.join('');
}
const body = (x, y, k, col) => `<path d="M${x - 17 * k} ${y + 28 * k}Q${x - 16 * k} ${y} ${x} ${y}Q${x + 16 * k} ${y} ${x + 17 * k} ${y + 28 * k}Z" fill="${col}" ${st()}/>`;
const person = (x, y, k, col, o) => body(x, y + 11 * k, k, col) + head(x, y, k, o);
const heart = (x, y, k, f = R) => `<path d="M${x} ${y + 8 * k}C${x - 16 * k} ${y - 3 * k} ${x - 5 * k} ${y - 11 * k} ${x} ${y - 3 * k}C${x + 5 * k} ${y - 11 * k} ${x + 16 * k} ${y - 3 * k} ${x} ${y + 8 * k}Z" fill="${f}" ${st(2)}/>`;
const bubble = (x, y, w, h, t, f = W, s = 18) => r(x, y, w, h, 10, f) + p(`M${x + 10} ${y + h}l-3 9 13-9`, f) + tx(x + w / 2, y + h / 2 + s * .36, t, s);
const sun = (x, y, k = 1) => [0, 45, 90, 135, 180, 225, 270, 315].map(a => { const t = a * Math.PI / 180; return p(`M${x + 15 * k * Math.cos(t)} ${y + 15 * k * Math.sin(t)}L${x + 21 * k * Math.cos(t)} ${y + 21 * k * Math.sin(t)}`, 'none', 3, '#F2A93B'); }).join('') + c(x, y, 11 * k, Y);
const flower = (x, y, k, f = R) => [0, 72, 144, 216, 288].map(a => { const t = (a - 90) * Math.PI / 180; return c(x + 9 * k * Math.cos(t), y + 9 * k * Math.sin(t), 7.5 * k, f); }).join('') + c(x, y, 6 * k, Y);
const cal = (t, f, mark) => r(10, 14, 60, 56, 10, W) + `<path d="M10 24q0-10 10-10h40q10 0 10 10v6H10z" fill="${f}" ${st()}/>` + p('M24 8v12M56 8v12', 'none', 4) + tx(40, 59, t, mark || 24);
const compass = dir => c(40, 40, 30, W) + tx(40, 22, 'B', 11) + tx(40, 66, 'N', 11) + tx(18, 44, 'T', 11) + tx(62, 44, 'Đ', 11) + p(dir > 0 ? 'M34 33l22 7-22 7z' : 'M46 33l-22 7 22 7z', R);
const house = (f = O) => p('M14 38L40 16l26 22v32H14z', f) + p('M8 42L40 14l32 28', 'none', 4);
const clock = (x, y, k) => c(x, y, 20 * k, W) + p(`M${x} ${y - 12 * k}V${y}l${9 * k} ${5 * k}`, 'none', 3);

/* ---------- tranh cho từng từ (khung 80) ---------- */
const W_ART = {
  slow_baba: () => person(40, 30, 1.5, B, { mustache: 1, hair: '#5B4636' }),
  slow_mama: () => person(40, 30, 1.5, PK, { long: 1 }),
  slow_gege: () => person(40, 28, 1.5, M, { hair: '#3E3A52' }),
  slow_didi: () => person(40, 38, 1.25, Y, {}),
  slow_meimei: () => person(40, 36, 1.25, L, { tails: 1 }),
  slow_nainai: () => person(40, 30, 1.5, O, { bun: 1, glasses: 1, hair: '#D5D2DE' }),
  slow_tade: () => person(26, 32, 1.15, M, {}) + r(48, 42, 24, 22, 5, Y) + p('M54 42v-5q6-7 12 0v5'),
  slow_tamen: () => person(18, 36, .9, B, {}) + person(62, 36, .9, M, { long: 1 }) + person(40, 32, 1.05, Y, { tails: 1 }),
  slow_hongde: () => p('M40 24c-12-9-28 0-24 20 3 17 14 28 24 22 10 6 21-5 24-22 4-20-12-29-24-20z', R) + p('M40 24q0-12 10-14', 'none', 3.5) + p('M46 14q10-8 17 0-10 8-17 0z', G),
  slow_baide: () => c(26, 46, 15, W) + c(44, 36, 18, W) + c(58, 48, 14, W) + r(18, 46, 48, 15, 7, W, false) + p('M18 61h46', 'none', 2.6),
  slow_heide: () => p('M18 30l6-18 12 12h8l12-12 6 18q8 38-22 38t-22-38z', '#4F4A66') + c(31, 42, 4, Y, false) + c(49, 42, 4, Y, false) + p('M36 52l4 3 4-3', 'none', 2, W),
  slow_nande: () => person(36, 30, 1.4, B, {}) + c(66, 20, 7, B) + p('M71 15l8-8m-7 0h7v7'),
  slow_taidu: () => person(32, 32, 1.35, M, {}) + `<g transform="translate(46 40)">${IC.thumb}</g>`,
  slow_bufen: () => p('M36 40V12a28 28 0 1 0 28 28z', M) + p('M46 32V4a28 28 0 0 1 28 28z', PK),
  slow_daifu: () => person(40, 30, 1.5, W, { glasses: 1 }) + r(46, 54, 16, 16, 4, W) + p('M54 57v10M49 62h10', 'none', 4, R),
  slow_difang: () => p('M8 62l16-8 18 8 18-8 14 8v8l-14-6-18 8-18-8-16 8z', M) + p('M40 56C26 40 22 34 22 26a18 18 0 0 1 36 0c0 8-4 14-18 30z', R) + c(40, 26, 7, W),
  slow_name: () => c(40, 40, 30, Y) + c(30, 34, 3, D, false) + c(50, 34, 3, D, false) + c(40, 52, 7, W) + p('M22 22l12 3M58 22l-12 3'),
  slow_mangma: () => person(40, 26, 1.1, L, { long: 1 }) + r(10, 56, 60, 8, 3, BR) + r(14, 42, 14, 14, 2, W) + r(54, 38, 14, 18, 2, Y),
  slow_laima: () => person(28, 34, 1.2, Y, {}) + p('M50 38q10-14 18-18M66 34l8-2M60 20l-2-9', 'none', 3.5) + c(64, 24, 7, SK),
  slow_haoma: () => bubble(8, 8, 40, 30, '好?', W, 17) + `<g transform="translate(34 36) scale(1.2)">${IC.thumb}</g>`,
  slow_baole: () => person(40, 26, 1.2, O, {}) + c(40, 60, 15, O) + heart(40, 58, .8, W),
  slow_paole: () => c(48, 16, 9, SK) + p('M46 27L36 46M42 34l16 6M42 34l-18-2M36 46l14 10-4 16M36 46L26 60l-14 2', 'none', 6) + p('M6 24h14M4 36h12', 'none', 3, B),
  slow_leima: () => person(38, 34, 1.4, B, {}) + p('M62 14q-9 14 0 17t0-17z', B) + bubble(48, 36, 26, 22, '?', W, 17),
  slow_leile: () => r(8, 46, 64, 20, 8, L) + r(12, 36, 22, 14, 7, W) + head(26, 36, .85, {}) + tx(52, 32, 'Z', 18) + tx(66, 18, 'Z', 13),
  w_jiqi: () => [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<rect x="35" y="6" width="10" height="14" rx="3" fill="${B}" ${st()} transform="rotate(${a} 40 40)"/>`).join('') + c(40, 40, 23, B) + c(40, 40, 9, W),
  w_juqi: () => person(26, 36, 1.15, Y, {}) + p('M52 72V10', 'none', 4) + p('M52 12h24l-6 9 6 9H52z', R),
  w_xiuxi: () => p('M16 34h38v14a19 19 0 0 1-38 0z', M) + p('M54 38h6a8 8 0 0 1 0 16h-6', 'none', 3.5) + p('M10 70h52', 'none', 4) + p('M26 24q-6-7 0-14M40 24q-6-7 0-14'),
  w_xiuli: () => p('M50 10a17 17 0 0 0-6 24L16 60a7 7 0 0 0 10 10l27-28a17 17 0 0 0 20-22l-12 12-10-3-3-10 12-10q-5-2-10 1z', B),
  w_juxing3: () => r(10, 54, 60, 16, 4, O) + person(40, 24, 1.05, PK, { long: 1 }) + flower(14, 20, .6, Y) + flower(66, 20, .6, M) + p('M26 8l3 6M54 8l-3 6', 'none', 3, R),
  w_juxing4: () => r(34, 10, 38, 62, 5, L) + [18, 30, 42, 54].map(y => r(40, y, 9, 7, 2, W) + r(56, y, 9, 7, 2, W)).join('') + person(18, 56, .55, Y, {}),
  w_xuyao: () => p('M40 14v36', 'none', 12, O) + c(40, 64, 7, O),
  w_xiyao: () => `<g transform="rotate(-35 40 40)">${r(14, 28, 52, 24, 12, W)}<path d="M40 28h14a12 12 0 0 1 0 24H40z" fill="${R}" ${st()}/></g>` + c(62, 62, 8, Y),
  w_nuli: () => p('M12 64l18-8q-6-18 4-30l6-12q10-4 12 6l-8 6 2 12q14-8 22 4t-6 22q-22 14-50 0z', SK) + p('M62 14l6-7M68 24l8-3', 'none', 3, R),
  w_lvli: () => r(18, 8, 44, 64, 6, W) + head(40, 24, .6, {}) + p('M27 42h26M27 52h26M27 62h18', 'none', 3, '#9C93B8'),
  w_quqian: () => r(14, 10, 52, 40, 8, B) + r(22, 18, 36, 14, 3, W) + p('M24 40h32', 'none', 4) + r(24, 44, 32, 24, 3, G) + c(40, 56, 6, Y),
  w_tiqian: () => clock(36, 44, 1.35) + p('M54 10a28 28 0 0 1 18 22M72 22v11H62', 'none', 4, R),
  w_jintian: () => cal('今', PK) , w_mingtian: () => cal('明', M),
  w_jinnian: () => cal('2026', PK, 18), w_mingnian: () => cal('2027', M, 18),
  w_quanxian: () => c(26, 32, 17, Y) + c(26, 32, 6, W) + p('M38 42l30 28M54 58l8-8M62 66l7-7', 'none', 6),
  w_quanmian: () => c(40, 40, 30, B) + p('M26 20q14 0 12 12t-18 12q4 14 14 14t10 12M52 16q-2 14 12 16', G, 2.4),
  w_xinxian: () => p('M14 62q-4-48 52-50 6 56-52 50z', G) + p('M14 62q18-26 40-38', 'none', 3),
  w_xinnian: () => p('M40 4v10M30 70h20M40 70v8', 'none', 3) + `<ellipse cx="40" cy="42" rx="28" ry="24" fill="${R}" ${st()}/>` + r(28, 12, 24, 8, 3, Y) + r(28, 62, 24, 8, 3, Y) + tx(40, 51, '福', 24, Y),
  w_dongbian: () => compass(1), w_xibian: () => compass(-1),
  w_qianbian: () => house() + person(40, 54, .75, B, {}),
  w_houbian: () => person(58, 28, .8, B, {}) + `<g transform="translate(-8 8)">${house()}</g>`,
  e_erge: () => p('M30 58V16l32-8v42', 'none', 5) + c(22, 58, 10, PK) + c(54, 50, 10, M),
  e_ersun: () => person(24, 28, 1.15, O, { bun: 1, hair: '#D5D2DE', glasses: 1 }) + person(56, 42, .95, Y, {}),
  e_ertong: () => person(24, 38, 1.05, Y, {}) + person(56, 38, 1.05, PK, { tails: 1 }),
  e_erqie: () => c(40, 40, 30, L) + p('M40 22v36M22 40h36', 'none', 8, W),
  e_erzi: () => person(40, 32, 1.45, B, {}),
  e_erduo: () => p('M24 36C20 6 64 4 62 34c-1 14-14 16-14 28a11 11 0 0 1-22 4', SK, 3) + p('M34 36q0-14 12-12t4 16q-10 4-8 12', 'none', 3),
  e_erbai: () => r(8, 22, 64, 38, 8, G) + tx(40, 50, '200', 25),
  e_nver: () => person(40, 32, 1.45, PK, { tails: 1 }),
  e_yinger: () => `<path d="M18 40q22-14 44 0l-6 28q-16 10-32 0z" fill="${B}" ${st()}/>` + head(40, 28, 1.3, { bald: 1 }) + c(40, 38, 4.5, Y),
  e_jianer: () => person(40, 30, 1.35, R, {}) + p('M4 40h14M62 40h14M6 30v20M74 30v20', 'none', 6),
  e_honghuar: () => p('M40 42v30', 'none', 4, '#5DA85B') + p('M40 62q14-14 24-6-10 12-24 6z', G) + flower(40, 28, 1.5, R),
  e_minger: () => sun(40, 34, 1.15) + p('M6 62q17-20 34 0t34-4v16H6z', M),
  e_haomar: () => r(22, 6, 36, 68, 9, L) + r(27, 16, 26, 20, 4, W) + [46, 56, 66].map(y => [31, 40, 49].map(x => c(x, y, 2.6, D, false)).join('')).join(''),
  e_menkour: () => r(18, 8, 44, 64, 4, O) + r(25, 15, 30, 22, 4, Y) + c(53, 46, 4, W) + p('M8 72h64', 'none', 4),
  e_miantiaor: () => p('M24 36q0-18 8-26M36 36q0-20 8-28M48 36q4-18 14-24', 'none', 3, '#E9A93B') + p('M10 36h60a30 28 0 0 1-60 0z', PK) + p('M20 38q6-10 12 0t12 0 12 0', Y),
  e_qunar: () => p('M12 18l18-8 20 8 18-8v52l-18 8-20-8-18 8z', M) + p('M30 10v52M50 18v52') + tx(40, 50, '?', 30, R),
  e_huahuar: () => c(36, 40, 30, Y) + c(24, 28, 6, R) + c(44, 22, 6, B) + c(52, 40, 6, G) + c(30, 54, 7, W) + p('M52 66l20-30', 'none', 6, BR),
  e_haowanr: () => c(40, 30, 24, PK) + p('M30 14q-8 12 0 26', 'none', 4, W) + p('M40 54q-8 10 4 14t0 10', 'none', 2.5),
  e_yixiar: () => clock(40, 42, 1.4) + p('M12 18l9-9M68 18l-9-9', 'none', 4),
  e_xiaohair: () => person(40, 36, 1.3, M, {}) + c(64, 18, 11, R) + p('M64 29q-4 10-12 12'),
  e_liaotianr: () => bubble(6, 10, 44, 30, '···', M, 22) + bubble(32, 38, 42, 28, '···', PK, 22),
  e_yihuir: () => p('M22 8h36M22 72h36', 'none', 5) + p('M26 10q0 20 14 30-14 10-14 30h28q0-20-14-30 14-10 14-30z', W) + p('M32 22h16l-8 12zM30 68q10-20 20 0z', Y, 1.5),
  e_yikuair: () => person(24, 34, 1.15, B, {}) + person(56, 34, 1.15, PK, { long: 1 }) + heart(40, 14, .9),
  e_yidianr: () => p('M16 24h48l-6 48H22z', W) + p('M21 60h38l-1.500 10h-35z', B) + p('M62 14l-8 22', 'none', 4, R),
  e_youdianr: () => c(40, 40, 30, Y) + p('M26 32l10 2M54 32l-10 2M28 56q12-6 24 0'),
  s_wubai: () => r(8, 22, 64, 38, 8, PK) + tx(40, 50, '500', 25),
  s_fayu: () => p('M34 70L40 10l6 60M28 48h24M22 70l18-24 18 24', 'none', 4) + bubble(46, 8, 30, 22, 'Fr', Y, 14),
  s_fudao: () => person(24, 28, 1.1, M, { glasses: 1 }) + person(58, 42, .9, Y, {}) + r(34, 58, 30, 14, 3, W),
  s_gaohao: () => `<g transform="translate(12 12) scale(1.8)">${IC.thumb}</g>`,
  s_beihai: () => p('M36 40V24q4-16 8 0v16z', W) + p('M30 22h20L40 8z', Y) + p('M6 48q9-10 17 0t17 0 17 0 17 0v24H6z', B),
  s_keyi: () => c(40, 40, 30, G) + p('M24 42l11 11 21-24', 'none', 8, W),
  s_kouyu: () => person(28, 36, 1.2, PK, { long: 1 }) + bubble(44, 8, 32, 26, 'ni', Y, 15),
  s_laoma: () => p('M22 70l4-30 14-8 4-18 8 8 6-10 2 16 14 20-8 8-14-8-6 22z', O) + c(54, 28, 2.4, D, false) + p('M40 32q-8 10-6 24', 'none', 5, '#D5D2DE'),
  s_maimi: () => p('M24 24q-14 26-8 44h48q6-18-8-44z', Y) + p('M26 24l-4-12h36l-4 12z', O) + tx(40, 56, '米', 22),
  s_yufa: () => p('M40 18q-16-10-32-2v50q16-8 32 2 16-10 32-2V16q-16-8-32 2z', W) + p('M40 18v50M16 30h16M16 40h16M48 30h16M48 40h16', 'none', 3, '#9C93B8'),
  s_maibi: () => `<g transform="rotate(40 40 40)">${r(32, 8, 16, 48, 3, Y)}${p('M32 56l8 18 8-18z', SK)}${r(32, 4, 16, 10, 3, PK)}</g>`,
};
window.wordArt = k => W_ART[k] ? svg('0 0 80 80', W_ART[k](), 'wart') : '';

/* ---------- khẩu hình ---------- */
const face = mouth => `<circle cx="60" cy="50" r="46" fill="${SK}" ${st()}/>${c(42, 36, 4, D, false)}${c(78, 36, 4, D, false)}${c(30, 54, 7, PK, false)}${c(90, 54, 7, PK, false)}${mouth}`;
const lips = (rx, ry) => `<ellipse cx="60" cy="68" rx="${rx}" ry="${ry}" fill="#8E3B52" stroke="${R}" stroke-width="6"/>`;
const MOUTH = {
  a: lips(18, 20) + `<ellipse cx="60" cy="78" rx="11" ry="6" fill="${PK}"/>`,
  o: lips(12, 14),
  e: lips(20, 9),
  i: `<path d="M32 64q28 24 56 0z" fill="${W}" stroke="${R}" stroke-width="6" stroke-linejoin="round"/><path d="M36 70h48" stroke="${D}" stroke-width="1.5"/>`,
  u: lips(7, 8) + p('M42 62l-6-4M78 62l6-4', 'none', 2.5),
  'ü': lips(5.500, 5) + p('M44 58q6 10 0 20M76 58q-6 10 0 20', 'none', 2.5),
};
window.mouthArt = k => MOUTH[k] ? svg('0 0 120 100', face(MOUTH[k]), 'mouth') : '';
window.puffArt = () => svg('0 0 80 40', p('M6 12q16-8 28 0t20-4M4 24h40q14 0 8 12M14 34q12 6 22-2', 'none', 4, '#5FB7E8') + c(66, 18, 4, B) + c(70, 32, 3, PK), 'puff');

/* ---------- icon trò chơi (khung 100) ---------- */
const GAME = {
  tai: () => p('M16 58v-8a34 34 0 0 1 68 0v8', 'none', 7) + r(8, 52, 24, 34, 12, PK) + r(68, 52, 24, 34, 12, PK) + heart(50, 52, 1.5),
  thanh: () => p('M38 70V20l42-10v50', 'none', 7) + `<ellipse cx="27" cy="72" rx="14" ry="11" fill="${M}" ${st(3)}/><ellipse cx="69" cy="62" rx="14" ry="11" fill="${Y}" ${st(3)}/>`,
  rap: () => p('M12 24h24c-6-18 22-18 16 0h24v24c18-6 18 22 0 16v24H12V64c18 6 18-22 0-16z', L, 3),
  bong: () => p('M34 66q-6 14 4 28M68 58q8 16-6 34', 'none', 2.5) + `<ellipse cx="34" cy="38" rx="24" ry="29" fill="${PK}" ${st(3)}/><ellipse cx="68" cy="34" rx="22" ry="26" fill="${B}" ${st(3)}/>` + p('M22 28q4-10 12-11', 'none', 5, W),
  lat: () => `<g transform="rotate(-12 34 52)">${r(12, 18, 44, 64, 9, B)}${tx(34, 62, '?', 32, W)}</g><g transform="rotate(10 66 52)">${r(44, 20, 44, 64, 9, W)}${heart(66, 52, 1.6)}</g>`,
  bingo: () => r(8, 8, 84, 84, 14, W) + [0, 1, 2].map(i => [0, 1, 2].map(j => r(17 + j * 23, 17 + i * 23, 20, 20, 6, i === j ? PK : '#EFEAFB', false)).join('')).join('') + p('M18 18l64 64', 'none', 6, R),
  dua: () => p('M18 92V10', 'none', 6) + p('M18 14h66v44H18z', W) + [0, 1, 2, 3].map(i => [0, 1].map(j => r(18 + i * 16.5 + (j % 2 ? 0 : 0), 14 + j * 22 + (i % 2) * 11, 16.5, 11, 0, D, false)).join('')).join(''),
  quay: () => [[0, PK], [60, Y], [120, M], [180, B], [240, L], [300, O]].map(([a, f]) => `<path d="M50 54L50 14A40 40 0 0 1 84.600 34z" fill="${f}" ${st(2.5)} transform="rotate(${a} 50 54)"/>`).join('') + c(50, 54, 9, W) + p('M42 4h16l-8 16z', R),
  chop: () => p('M56 6L18 56h26l-8 38 46-56H54z', Y, 3.5),
  tu: () => c(42, 42, 30, B) + c(42, 42, 19, W) + p('M64 64l24 24', 'none', 11) + tx(42, 51, 'a', 28),
  bien: () => p('M16 36q18-30 56-14M72 8v18H54', 'none', 8, '#E5739E') + p('M84 62q-18 30-56 14M28 92V74h18', 'none', 8, '#3FB598'),
};
window.gameArt = id => svg('0 0 100 100', GAME[id](), 'gart');

/* ---------- cảnh nền ---------- */
const cloud = (x, y, k, f = '#fff') => `<g transform="translate(${x} ${y}) scale(${k})" fill="${f}"><circle cx="30" cy="30" r="22"/><circle cx="62" cy="20" r="28"/><circle cx="94" cy="32" r="20"/><rect x="28" y="30" width="68" height="22" rx="11"/></g>`;
const bloom = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-11" rx="8" ry="11" fill="${f}" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#FFE08A"/></g>`;
const note = (x, y, k, f) => `<g transform="translate(${x} ${y}) scale(${k})" fill="${f}"><ellipse cx="8" cy="40" rx="10" ry="8"/><rect x="14" y="4" width="5" height="36" rx="2"/><path d="M19 4q20 4 16 22-4-12-16-12z"/></g>`;
const balloon = (x, y, k, f, t) => `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 52q-10 24 4 52" fill="none" stroke="#B9AED6" stroke-width="2.500"/><ellipse rx="42" ry="50" fill="${f}"/><path d="M-26-12q4-20 20-27" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7"/><path d="M-6 49h12l-6 10z" fill="${f}"/><text y="14" text-anchor="middle" font-size="44" font-weight="900" fill="#4A3B63" font-family="Nunito">${t || ''}</text></g>`;
window.scenery = () => svg('0 0 1600 900', [
  cloud(70, 96, .9), cloud(1330, 150, .8), cloud(700, 18, .55),
  bloom(26, 330, 1, '#FFC2D6'), bloom(1574, 470, 1.2, '#C9B8F7'), bloom(30, 640, .8, '#A9E4D2'),
  note(1544, 270, .9, '#F7A8C4'), note(14, 460, .8, '#9FC8F5'), note(1552, 620, .7, '#8ED9C4'),
  '<path d="M0 838q200-70 430-26t470-6 420-12 280 10v96H0z" fill="#CDEFE0"/><path d="M0 862q260-46 520-8t560-14 520 8v52H0z" fill="#E2F6D8"/>',
  bloom(90, 816, .75, '#FF9EBB'), bloom(150, 836, .55, '#FFD56B'), bloom(1490, 822, .75, '#FFB38A'), bloom(1430, 842, .55, '#C3B1F5'),
].join(''), 'scene');
window.coverArt = () => svg('0 0 1600 838', [
  '<circle cx="1440" cy="120" r="74" fill="#FFE08A"/><circle cx="1440" cy="120" r="108" fill="#FFE08A" opacity=".35"/>',
  cloud(80, 60, 1.5), cloud(520, 20, .9), cloud(1160, 190, 1.1), cloud(760, 130, .6),
  balloon(120, 270, 1.1, '#FFB6CC', 'ā'), balloon(300, 120, .8, '#BFD9FF', 'b'), balloon(1420, 380, 1.15, '#C9B8F7', 'ü'), balloon(1330, 600, .75, '#A9E4D2', 'zh'), balloon(1530, 250, .65, '#FFD0A8', 'q'),
  note(660, 90, 1.1, '#F7A8C4'), note(1010, 60, .9, '#8ED9C4'), note(420, 150, .8, '#9FC8F5'),
  '<path d="M0 640q230-150 520-56t520-20 560-30v304H0z" fill="#D9F2E6"/><path d="M0 720q330-120 680-30t920-40v188H0z" fill="#C4EBCF"/><path d="M0 790q400-60 800-8t800-26v82H0z" fill="#E6F7D9"/>',
  ...[[60, 760, '#FF9EBB'], [170, 800, '#FFD56B'], [430, 805, '#C3B1F5'], [620, 785, '#FFB38A'], [1080, 800, '#FF9EBB'], [1290, 775, '#9CCBFF'], [1500, 795, '#FFD56B']].map(([x, y, f]) => bloom(x, y, 1.1, f)),
].join(''), 'coverbg');
})();

/* khẩu hình theo chuỗi nguyên âm (ai: a → i) và vị trí lưỡi nhìn nghiêng */
(() => {
const D = '#4A3B63';
const arrow = '<svg class="to" viewBox="0 0 30 20"><path d="M3 10h22M17 3l8 7-8 7" fill="none" stroke="#B49BE8" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
window.mouthSeq = k => {
  const v = [...k].filter(x => 'aoeiuü'.includes(x));
  return v.length ? `<span class="mseq n${v.length}">${v.map(mouthArt).join(arrow)}</span>` : '';
};
const TONGUE = {
  flat: 'M122 82Q104 78 90 66Q70 56 46 58Q34 59 29 55',      // đầu lưỡi sát mặt trong răng
  curl: 'M122 82Q104 78 90 70Q72 70 62 58Q54 46 54 36',      // cong lưỡi lên
  mid: 'M122 82Q100 70 86 44Q68 30 52 46Q42 62 30 66',       // mặt lưỡi áp ngạc cứng
};
window.tongueArt = k => {
  const t = ['z', 'c', 's'].includes(k) ? 'flat' : ['zh', 'ch', 'sh', 'r'].includes(k) ? 'curl' : ['j', 'q', 'x'].includes(k) ? 'mid' : '';
  if (!t) return '';
  return `<svg class="tongue" viewBox="0 0 140 100"><path d="M14 42Q22 22 44 28Q76 6 128 30" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/><path d="M18 88Q60 100 128 90" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/><path d="M24 36l3 16 8-1 1-18zM24 76l4-15 8 1 1 17z" fill="#fff" stroke="${D}" stroke-width="2.4" stroke-linejoin="round"/><path d="M14 42q-6 4-4 10M12 72q0 10 6 16" fill="none" stroke="#FF7E85" stroke-width="6" stroke-linecap="round"/><path d="${TONGUE[t]}" fill="none" stroke="#FF8FAB" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};
window.paperArt = () => `<svg class="paper" viewBox="0 0 120 60"><circle cx="24" cy="30" r="21" fill="#FFD9BC" stroke="${D}" stroke-width="2.5"/><circle cx="18" cy="24" r="2.5" fill="${D}"/><circle cx="32" cy="24" r="2.5" fill="${D}"/><ellipse cx="34" cy="39" rx="5" ry="6" fill="#8E3B52"/><path d="M52 34q8-5 15 0t14 0M54 44q8-4 14 0t12 0" fill="none" stroke="#5FB7E8" stroke-width="3" stroke-linecap="round"/><path d="M88 10l22 3q-2 18 6 32l-22 4q4-20-6-39z" fill="#fff" stroke="${D}" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
})();
;
(() => {
const P = n => `img/gpt/${n}.webp`;
const HAS = new Set(['e_erbai', 'e_erduo', 'e_erge', 'e_erqie', 'e_ersun', 'e_ertong', 'e_erzi', 'e_haomar', 'e_haowanr', 'e_honghuar', 'e_huahuar', 'e_jianer', 'e_liaotianr', 'e_menkour', 'e_miantiaor', 'e_minger', 'e_nver', 'e_qunar', 'e_xiaohair', 'e_yidianr', 'e_yihuir', 'e_yikuair', 'e_yinger', 'e_yixiar', 'e_youdianr', 'slow_baba', 'slow_baide', 'slow_baole', 'slow_bufen', 'slow_daifu', 'slow_didi', 'slow_difang', 'slow_gege', 'slow_haoma', 'slow_heide', 'slow_hongde', 'slow_laima', 'slow_leile', 'slow_leima', 'slow_mama', 'slow_mangma', 'slow_meimei', 'slow_nainai', 'slow_name', 'slow_nande', 'slow_paole', 'slow_tade', 'slow_taidu', 'slow_tamen', 'w_dongbian', 'w_houbian', 'w_jinnian', 'w_jintian', 'w_jiqi', 'w_juqi', 'w_juxing3', 'w_juxing4', 'w_lvli', 'w_mingtian', 'w_nuli', 'w_qianbian', 'w_quanmian', 'w_quanxian', 'w_quqian', 'w_tiqian', 'w_xinnian', 'w_xinxian', 'w_xiuli', 'w_xiuxi', 'w_xiyao', 'w_xuyao', 's_beihai', 's_fayu', 's_fudao', 's_gaohao', 's_keyi', 's_kouyu', 's_laoma', 's_maibi', 's_maimi', 's_wubai', 's_yufa']);
const prevWord = window.wordArt;
window.wordArt = k => HAS.has(k) ? `<svg class="wart" viewBox="0 0 80 80" aria-hidden="true"><image href="${P(k)}" width="80" height="80"/></svg>` : (prevWord ? prevWord(k) : '');
const MO = new Set(['a','o','e','i','u','ü']);
const prevMouth = window.mouthArt;
window.mouthArt = k => MO.has(k) ? `<img class="mouth gm" src="${P('mouth_' + k)}" alt="" draggable="false">` : (prevMouth ? prevMouth(k) : '');
const GM = new Set(['tai','thanh','rap','bong','lat','bingo','dua','quay','chop','tu','bien']);
const prevGame = window.gameArt;
window.gameArt = id => GM.has(id) ? `<img class="gart gimg" src="${P(id)}" alt="" draggable="false">` : prevGame(id);
window.paperArt = () => `<img class="paper pimg" src="${P('paper')}" alt="" draggable="false">`;
window.puffArt = () => `<img class="puff pimg" src="${P('puff')}" alt="" draggable="false">`;
})();
