// Biblioteca de ejercicios: animaciones dibujadas con código y cuerpo 3D que se gira y se toca.
(() => {
const rad = Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
/* ---------- Figura animada ---------- */
const ik = (A, B, l1, l2, s) => { let dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || .01; const m = Math.min(d, l1 + l2 - .2), k = m / d; dx *= k; dy *= k; const a = (l1 * l1 - l2 * l2 + m * m) / (2 * m), h = Math.sqrt(Math.max(0, l1 * l1 - a * a)), ux = dx / m, uy = dy / m;
  return [[A[0] + ux * a + uy * h * s, A[1] + uy * a - ux * h * s], [A[0] + dx, A[1] + dy]]; };
const f1 = n => Math.round(n * 10) / 10;
const ln = (a, b, w, c) => `<line x1="${f1(a[0])}" y1="${f1(a[1])}" x2="${f1(b[0])}" y2="${f1(b[1])}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const ci = (p, r, c, x = '') => `<circle cx="${f1(p[0])}" cy="${f1(p[1])}" r="${r}" fill="${c}" ${x}/>`;
const re = (x, y, w, h, c, r = 2, g = 0) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${c}" ${g ? `transform="rotate(${g} ${f1(x)} ${f1(y)})"` : ''}/>`;
const PIEL = '#8b9cab', LEJOS = '#566675', MAQ = '#3c4c5c', MAQ2 = '#5a6d80', PESO = '#dbe4ec', ON = 'var(--mus,#ff3d55)', ON2 = 'var(--mus2,#a8475a)';
// músculo como óvalo pegado a un lado del hueso; lado 1 = frente
const mu = (a, b, lado, off, w, c, i = .5, k = .74) => { const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return `<ellipse cx="${f1(a[0] + dx * i + dy / L * off * lado)}" cy="${f1(a[1] + dy * i - dx / L * off * lado)}" rx="${f1(L * k / 2)}" ry="${w}" transform="rotate(${f1(Math.atan2(dy, dx) / rad)} ${f1(a[0] + dx * i + dy / L * off * lado)} ${f1(a[1] + dy * i - dx / L * off * lado)})" fill="${c}"/>`; };
const col = (on, m) => on[0] === m ? ON : on.includes(m) ? ON2 : null;
// De lado: [caderaX, caderaY, inclinación, pieX, pieY, manoX, manoY, pie2X, pie2Y, mano2X, mano2Y]
function lado(p, on, P, t) {
  const H = [p[0], p[1]], a = p[2] * rad, S = [H[0] + 45 * Math.sin(a), H[1] - 45 * Math.cos(a)], n = a + (P.n || 0) * rad * (P.nt ? t : 1), C = [S[0] + 17 * Math.sin(n), S[1] - 17 * Math.cos(n)];
  const kb = P.kb ?? 1, eb = P.eb ?? -1, [K, F] = ik(H, [p[3], p[4]], 34, 33.5, kb), [E, M] = ik(S, [p[5], p[6]], 24, 23, eb);
  const lej = p[7] !== undefined && p[7] !== null, [K2, F2] = lej ? ik(H, [p[7], p[8]], 34, 33.5, P.kb2 ?? kb) : [K, F], [E2, M2] = p[9] !== undefined ? ik(S, [p[9], p[10]], 24, 23, P.eb2 ?? eb) : [E, M];
  const J = { H, S, C, K, F, E, M, K2, F2, E2, M2, t }, q = P.eq ? P.eq(J) : ['', ''], pie = (f, k, c) => { const g = P.pie ? P.pie(J) : 0; return ln(f, [f[0] + 11 * Math.cos(g * rad), f[1] + 2 + 11 * Math.sin(g * rad)], 7, c); };
  const T = (m, s) => { const c = col(on, m); return c ? s(c) : ''; };
  return q[0] + (p[9] !== undefined ? ln(S, E2, 9, LEJOS) + ln(E2, M2, 7, LEJOS) : '') + (lej ? ln(H, K2, 14, LEJOS) + ln(K2, F2, 10, LEJOS) + pie(F2, K2, LEJOS) : '')
    + ln(H, K, 15, PIEL) + ln(K, F, 11, PIEL) + pie(F, K, PIEL) + T('cuadriceps', c => mu(H, K, 1, 3.4, 4.6, c)) + T('femoral', c => mu(H, K, -1, 3.6, 4.3, c)) + T('aductor', c => mu(H, K, -1, 1, 3, c, .35, .5)) + T('pantorrilla', c => mu(K, F, -1, 2.7, 3.7, c, .36, .55))
    + ln(H, S, 21, PIEL) + ci(H, 9.5, PIEL) + T('gluteo', c => mu(H, S, 1, 5.5, 6, c, -.02, .36)) + T('espalda', c => mu(S, H, -1, 5.4, 5, c, .36, .62)) + T('lumbar', c => mu(S, H, -1, 6, 3.6, c, .8, .36)) + T('pecho', c => mu(S, H, 1, 5.6, 5, c, .24, .36)) + T('abdomen', c => mu(S, H, 1, 6.6, 3.5, c, .66, .5)) + T('oblicuos', c => mu(S, H, 1, 1, 4, c, .68, .42)) + T('trapecio', c => mu(S, C, -1, 4, 4, c, .15, .7))
    + ln(S, C, 9, PIEL) + T('cuello', c => ln(S, C, 7, c)) + ci(C, 9, PIEL) + (q[2] || '')
    + ln(S, E, 10.5, PIEL) + ln(E, M, 8, PIEL) + ci(S, 6.5, col(on, 'hombros') || PIEL) + T('biceps', c => mu(S, E, 1, 2, 3.4, c, .56, .66)) + T('triceps', c => mu(S, E, -1, 2.2, 3.4, c, .54, .7)) + T('antebrazo', c => ln(mz(E, M, .12), mz(E, M, .75), 6, c)) + ci(M, 4.2, PIEL) + q[1];
}
const mz = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
// De frente o espalda: [caderaY, manoX, manoY, pieX, pieY, subeHombros, inclina, manoX2, manoY2]
function frente(p, on, P, t) {
  const cx = 100 + (p[6] || 0), hy = p[0], sy = hy - 46 - (p[5] || 0), at = P.v === 'b', T = (m, s) => { const c = col(on, m); return c ? s(c) : ''; }, G = [];
  const J = { hy, sy, cx, t, M: [], E: [], F: [], K: [] };
  for (const s of [-1, 1]) { const S = [cx + s * 20, sy + 4], H = [cx + s * 8.5, hy], izq = s < 0 && p[7] !== undefined; const [E, M] = ik(S, [cx + s * (izq ? p[7] : p[1]), izq ? p[8] : p[2]], 24, 23, (P.eb ?? 1) * s), [K, F] = ik(H, [cx + s * (s < 0 && P.pieL ? P.pieL(t)[0] : p[3]), s < 0 && P.pieL ? P.pieL(t)[1] : p[4]], 33.2, 33.1, (P.kb ?? 1) * s); J.M.push(M); J.E.push(E); J.F.push(F); J.K.push(K); G.push([s, S, H, E, M, K, F]); }
  const q = P.eq ? P.eq(J) : ['', ''];
  const pier = G.map(([s, S, H, E, M, K, F]) => ln(H, K, 15, PIEL) + ln(K, F, 10.5, PIEL) + ln(F, [F[0] + s * 4, F[1] + 3], 7, PIEL) + (at ? T('femoral', c => ln(mz(H, K, .28), mz(H, K, .8), 9, c)) + T('pantorrilla', c => ln(mz(K, F, .15), mz(K, F, .5), 8, c)) : T('cuadriceps', c => ln(mz(H, K, .2), mz(H, K, .82), 9.5, c))) + T('aductor', c => mu(H, K, s, 4, 2.6, c, .4, .6))).join('');
  const tor = `<path d="M${cx - 22} ${f1(sy + 1)}Q${cx} ${f1(sy - 5)} ${cx + 22} ${f1(sy + 1)}C${cx + 20} ${f1(sy + 18)} ${cx + 17} ${f1(hy - 16)} ${cx + 16.5} ${f1(hy + 3)}Q${cx} ${f1(hy + 11)} ${cx - 16.5} ${f1(hy + 3)}C${cx - 17} ${f1(hy - 16)} ${cx - 20} ${f1(sy + 18)} ${cx - 22} ${f1(sy + 1)}Z" fill="${PIEL}"/>`;
  const el = (x, y, a, b, c, g = 0) => `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${a}" ry="${b}" fill="${c}" transform="rotate(${g} ${f1(x)} ${f1(y)})"/>`, d2 = (fn) => fn(-1) + fn(1);
  const mt = at ? T('espalda', c => d2(s => el(cx + s * 9, sy + 20, 7, 14, c, s * 10))) + T('trapecio', c => `<path d="M${cx} ${sy - 9}L${cx + 17} ${sy + 2}L${cx} ${sy + 24}L${cx - 17} ${sy + 2}Z" fill="${c}"/>`) + T('lumbar', c => d2(s => el(cx + s * 4, hy - 10, 3, 8, c))) + T('gluteo', c => d2(s => el(cx + s * 7.5, hy + 2, 7, 7, c)))
    : T('pecho', c => d2(s => el(cx + s * 9, sy + 12, 9, 7, c, s * 8))) + T('abdomen', c => [22, 29, 36].map(y => d2(s => el(cx + s * 3.8, sy + y, 3.2, 2.9, c))).join('')) + T('oblicuos', c => d2(s => el(cx + s * 11, sy + 29, 3, 9, c, s * -8))) + T('trapecio', c => d2(s => el(cx + s * 9, sy - 1, 8, 3.4, c, s * 18)));
  const br = G.map(([s, S, H, E, M]) => ln(S, E, 10.5, PIEL) + ln(E, M, 8, PIEL) + ci(S, 7, col(on, 'hombros') || PIEL) + T(at ? 'triceps' : 'biceps', c => ln(mz(S, E, .35), mz(S, E, .8), 7, c)) + T(at ? 'biceps' : 'triceps', c => mu(S, E, s, 3, 2, c, .6, .5)) + T('antebrazo', c => ln(mz(E, M, .12), mz(E, M, .7), 6, c)) + ci(M, 4.2, PIEL)).join('');
  return q[0] + (P.arriba ? '' : pier) + tor + (P.arriba ? pier : '') + mt + ln([cx, sy], [cx, sy - 10], 9, PIEL) + T('cuello', c => ln([cx, sy - 1], [cx, sy - 9], 7, c)) + ci([cx, sy - 18 + (p[5] || 0) * .8], 9, PIEL) + br + q[1];
}
/* aparatos */
const disco = p => ci(p, 13, MAQ) + ci(p, 13, 'none', `stroke="${PESO}" stroke-width="2.5"`) + ci(p, 3, PESO);
const manc = p => re(p[0] - 9, p[1] - 4.5, 5, 9, PESO, 1.5) + re(p[0] + 4, p[1] - 4.5, 5, 9, PESO, 1.5) + ln([p[0] - 4, p[1]], [p[0] + 4, p[1]], 2.5, PESO);
const mancL = p => ci(p, 6.5, PESO) + ci(p, 2.5, MAQ);
const cable = (a, b) => ln(a, b, 1.6, '#c4d0da'), torre = (x, y0 = 12) => re(x - 5, y0, 10, 140 - y0 + 12, MAQ, 2) + re(x - 11, 146, 22, 6, MAQ2, 2);
const polea = (x, y) => ci([x, y], 5, MAQ2) + ci([x, y], 2, PESO);
const banco = (x, y, w, g = 0) => re(x, y, w, 7, MAQ2, 3, g), pata = (x, y) => re(x, y, 5, 152 - y, MAQ);
const tubo = y => ln([30, y], [170, y], 4, MAQ2);
/* patrones: [vista, pose inicial, pose final, opciones, segundos] */
const SENTADO = [82, 104, -8], PAT = {
sentadilla: ['s', [100, 80, 4, 98, 146, 106, 40], [80, 118, 34, 98, 146, 108, 85], { eq: j => ['', disco([j.S[0] - 5, j.S[1] - 1])] }],
hack: ['s', [98, 78, -14, 116, 146, 92, 36], [86, 114, -14, 116, 146, 80, 72], { eq: j => [re(48, 8, 8, 146, MAQ, 3, -14) + re(j.S[0] - 14, j.S[1] - 6, 7, 58, MAQ2, 3, -14) + re(108, 150, 26, 5, MAQ2), re(j.S[0] - 6, j.S[1] - 11, 18, 6, MAQ2, 3)] }],
prensa: ['s', [66, 122, -52, 128, 74, 58, 128], [66, 122, -52, 106, 94, 58, 128], { pie: () => -58, eq: j => [banco(24, 90, 52, 38) + banco(52, 131, 34) + re(20, 146, 150, 6, MAQ) + ln([92, 146], [168, 60], 5, MAQ), re(j.F[0] + 4, j.F[1] - 24, 6, 44, PESO, 2, 32) + `<g transform="translate(${f1(j.F[0] + 22)} ${f1(j.F[1] - 12)})">${disco([0, 0])}</g>`] }],
extension: ['s', [78, 104, -10, 113, 140, 78, 108], [78, 104, -10, 147, 102, 78, 108], { eq: j => [banco(56, 114, 50) + banco(54, 60, 50, 80) + pata(66, 118) + pata(94, 118), ci([j.F[0] + 1, j.F[1] - 6], 5.5, MAQ2)] }],
curlsentado: ['s', [78, 104, -10, 147, 104, 78, 108], [78, 104, -10, 106, 139, 78, 108], { eq: j => [banco(56, 114, 50) + banco(54, 60, 50, 80) + pata(66, 118) + pata(94, 118), ci([j.F[0] - 3, j.F[1] + 6], 5.5, MAQ2) + re(96, 88, 22, 6, MAQ2, 3)] }],
curlacostado: ['s', [92, 102, 88, 24, 104, 152, 120], [92, 102, 88, 46, 66, 152, 120], { n: 0, pie: () => 180, eq: j => [banco(52, 112, 96) + pata(66, 116) + pata(130, 116), ci([j.F[0] + 1, j.F[1] - 7], 5.5, MAQ2)] }],
curldepie: ['s', [92, 79, 12, 92, 146, 128, 72, 90, 146], [92, 79, 12, 62, 116, 128, 72, 90, 146], { eq: j => [torre(134, 60) + polea(134, 140) + cable([134, 140], j.F), ''] }],
zancada: ['s', [96, 79, 2, 100, 146, 98, 84, 92, 146], [94, 108, 4, 122, 146, 96, 112, 56, 142], { eq: j => ['', mancL([j.M[0], j.M[1] + 3])] }],
bulgara: ['s', [96, 84, 6, 110, 146, 100, 88, 46, 118], [92, 110, 14, 110, 146, 102, 114, 46, 118], { eq: j => [banco(28, 122, 34) + pata(34, 126) + pata(52, 126), mancL([j.M[0], j.M[1] + 3])] }],
rumano: ['s', [98, 80, 6, 100, 146, 106, 84], [80, 86, 74, 100, 146, 110, 116], { eq: j => ['', disco([j.M[0], j.M[1] + 1])] }],
hipthrust: ['s', [94, 128, -52, 134, 146, 92, 118], [98, 97, -88, 134, 146, 96, 87], { n: 16, eq: j => [banco(28, 98, 36) + pata(36, 102) + pata(52, 102), disco([j.H[0], j.H[1] - 14])] }],
subida: ['s', [82, 80, 4, 84, 146, 86, 84, 110, 116], [108, 48, 4, 110, 116, 112, 52, 106, 116], { eq: j => [re(96, 122, 52, 30, MAQ, 3) + re(96, 122, 52, 5, MAQ2, 2), mancL([j.M[0], j.M[1] + 3])] }],
stepdown: ['s', [86, 46, 4, 80, 114, 112, 66, 88, 114], [84, 72, 16, 80, 114, 122, 88, 112, 142], { eq: () => [re(48, 120, 50, 32, MAQ, 3) + re(48, 120, 50, 5, MAQ2, 2), ''] }],
gemelos: ['s', [98, 79, 0, 94, 143, 102, 82], [98, 67, 0, 94, 131, 102, 70], { pie: j => mix(4, 48, j.t), eq: j => [re(94, 145, 26, 7, MAQ2, 2), mancL([j.M[0], j.M[1] + 3])] }],
gemelosprensa: ['s', [66, 122, -52, 124, 82, 58, 128], [66, 122, -52, 130, 76, 58, 128], { pie: j => mix(-92, -34, j.t), eq: j => [banco(24, 90, 52, 38) + banco(52, 131, 34) + re(20, 146, 150, 6, MAQ), re(j.F[0] + 6, j.F[1] - 28, 6, 40, PESO, 2, 32)] }],
gemelosentado: ['s', [78, 104, 0, 112, 140, 104, 92], [78, 104, 0, 112, 130, 104, 82], { pie: j => mix(6, 46, j.t), eq: j => [banco(56, 114, 38) + pata(72, 118) + re(112, 144, 24, 8, MAQ2), re(j.K[0] - 14, j.K[1] - 15, 24, 7, PESO, 3)] }],
abductor: ['f', [104, 24, 104, 8, 142], [104, 24, 104, 40, 138], { arriba: 1, eq: j => [re(70, 40, 60, 72, MAQ, 6) + re(66, 110, 68, 9, MAQ2, 3), j.K.map((k, i) => ci([k[0] + (i ? 8 : -8), k[1]], 5, PESO)).join('')] }],
lateralpierna: ['f', [80, 10, 58, 10, 146], [102, 10, 82, 42, 146, 0, 14], { eq: j => ['', mancL([j.cx, j.sy + 18])], pieL: t => [mix(10, 44, t), 146] }],
pressinclinado: ['s', [78, 116, -56, 116, 146, 44, 44], [78, 116, -56, 116, 146, 47, 72], { eb: 1, eq: j => [banco(24, 92, 62, 34) + banco(70, 126, 28) + pata(50, 112) + pata(88, 130), mancL(j.M)] }],
pressplano: ['s', [92, 112, -88, 126, 146, 49, 64], [92, 112, -88, 126, 146, 58, 94], { eb: 1, n: -4, eq: j => [banco(24, 121, 82) + pata(36, 125) + pata(92, 125), disco(j.M)] }],
fondos: ['s', [98, 84, 16, 78, 128, 112, 88], [92, 106, 34, 68, 142, 114, 88], { eq: () => [re(78, 91, 66, 5, PESO, 2) + pata(136, 94) + pata(80, 94), ''] }],
flexion: ['s', [88, 116, 72, 24, 143, 134, 146], [90, 132, 82, 24, 143, 134, 146], { pie: () => 70, eq: () => ['', ''] }],
cruce: ['f', [82, 58, 26, 10, 146], [82, 5, 84, 10, 146], { eb: 1, eq: j => [torre(12) + torre(188) + polea(16, 20) + polea(184, 20) + cable([16, 20], j.M[0]) + cable([184, 20], j.M[1]), ''] }],
crucebajo: ['f', [82, 54, 80, 10, 146], [82, 5, 44, 10, 146], { eb: 1, eq: j => [torre(12) + torre(188) + polea(16, 138) + polea(184, 138) + cable([16, 138], j.M[0]) + cable([184, 138], j.M[1]), ''] }],
pecfly: ['f', [104, 62, 52, 16, 142], [104, 6, 58, 16, 142], { arriba: 1, eq: j => [re(72, 34, 56, 78, MAQ, 6) + re(66, 110, 68, 9, MAQ2, 3) + ln([60, 24], [140, 24], 5, MAQ), j.M.map(m => re(m[0] - 4, m[1] - 14, 8, 28, PESO, 3)).join('')] }],
aperturas: ['f', [92, 62, 56, 16, 146], [92, 8, 50, 16, 146], { eq: j => [re(84, 22, 32, 90, MAQ2, 5), j.M.map(m => manc(m)).join('')] }],
curl: ['s', [98, 79, 0, 98, 146, 106, 80], [98, 79, -3, 98, 146, 116, 42], { eq: j => ['', disco(j.M)] }],
curlmanc: ['s', [98, 79, 0, 98, 146, 104, 81], [98, 79, 0, 98, 146, 116, 44], { eq: j => ['', mancL(j.M)] }],
curlpolea: ['s', [88, 79, 0, 88, 146, 100, 80], [88, 79, -3, 88, 146, 106, 42], { eq: j => [torre(150) + polea(144, 140) + cable([144, 140], j.M), ci(j.M, 4, PESO)] }],
predicador: ['s', [76, 108, 18, 104, 146, 128, 90], [76, 108, 18, 104, 146, 106, 48], { eq: j => [banco(56, 118, 34) + pata(70, 122) + re(92, 70, 38, 8, MAQ2, 3, 40) + pata(112, 90), disco(j.M)] }],
curlinclinado: ['s', [84, 112, -40, 116, 146, 62, 122], [84, 112, -40, 116, 146, 78, 74], { eq: j => [banco(36, 66, 60, 48) + banco(74, 121, 28) + pata(88, 125), mancL(j.M)] }],
muneca: ['s', [70, 106, 22, 100, 146, 122, 104], [70, 106, 22, 100, 146, 122, 96], { eq: j => [banco(50, 116, 34) + pata(64, 120), `<g transform="rotate(${mix(25, -45, j.t)} ${j.M[0]} ${j.M[1]})">${mancL([j.M[0] + 9, j.M[1]])}</g>`] }],
farmer: ['c', t => { const a = Math.sin(t * 6.283), b = Math.cos(t * 6.283); return [98, 80 - Math.abs(b), 3, 98 + 20 * a, 146 - Math.max(0, b) * 8, 100, 84, 98 - 20 * a, 146 - Math.max(0, -b) * 8]; }, 0, { eq: j => ['', mancL([j.M[0], j.M[1] + 4]) + ln([j.M[0] - 12, j.M[1] + 4], [j.M[0] + 12, j.M[1] + 4], 6, PESO)] }, 1.5],
caminadora: ['c', t => { const a = Math.sin(t * 6.283), b = Math.cos(t * 6.283); return [94, 72 - Math.abs(b), 9, 96 + 20 * a, 140 - 4 * a - Math.max(0, b) * 9, 116 - 10 * a, 66, 96 - 20 * a, 140 + 4 * a - Math.max(0, -b) * 9, 100 + 14 * a, 72]; }, 0, { eq: () => [re(40, 152, 120, 6, MAQ2, 3, -11) + ln([152, 128], [160, 60], 5, MAQ) + re(150, 56, 20, 8, MAQ2, 3), ''] }, 1.4],
escaladora: ['c', t => { const a = Math.sin(t * 6.283); return [92, 72, 10, 108, 122 + 16 * a, 126, 66, 104, 122 - 16 * a]; }, 0, { eq: j => [ln([144, 150], [150, 50], 6, MAQ) + re(136, 58, 20, 6, MAQ2, 3) + re(96, j.F[1] + 6, 44, 5, PESO) + re(92, j.F2[1] + 6, 44, 5, MAQ2) + re(70, 150, 90, 5, MAQ), ''] }, 2],
bici: ['c', t => { const a = t * 6.283; return [80, 82, 24, 104 + 13 * Math.cos(a), 128 + 13 * Math.sin(a), 126, 66, 104 - 13 * Math.cos(a), 128 - 13 * Math.sin(a)]; }, 0, { eq: j => [ci([146, 128], 20, 'none', `stroke="${MAQ2}" stroke-width="4"`) + ln([80, 92], [100, 128], 5, MAQ) + ln([104, 128], [146, 128], 5, MAQ) + ln([146, 128], [130, 68], 5, MAQ) + re(68, 88, 24, 6, MAQ2, 3) + ci([104, 128], 13, 'none', `stroke="${MAQ}" stroke-width="3"`) + re(60, 150, 104, 5, MAQ), ''] }, 1.4],
remoerg: ['s', [70, 124, 24, 132, 128, 132, 98], [50, 124, -22, 114, 128, 64, 96], { eq: j => [re(20, 136, 150, 6, MAQ2, 3) + ci([160, 112], 18, MAQ) + ci([160, 112], 18, 'none', `stroke="${MAQ2}" stroke-width="3"`) + cable([156, 102], j.M) + re(j.H[0] - 13, 131, 26, 6, PESO, 3) + re(126 - 14 * 0, 116, 6, 24, MAQ2, 2), ln([j.M[0], j.M[1] - 5], [j.M[0], j.M[1] + 5], 4, PESO)] }, 3],
piernascolgado: ['s', [98, 88, 0, 100, 158, 100, 6], [94, 86, -10, 156, 74, 100, 6], { eq: () => [tubo(4), ''] }],
colgado: ['s', [98, 88, 0, 96, 157, 100, 6], [99, 88, 1, 99, 157, 100, 6], { eq: () => [tubo(4), ''] }],
plancha: ['s', [86, 128, 80, 20, 145, 148, 146], [86, 125, 82, 20, 145, 148, 146], { pie: () => 70 }],
pallof: ['s', [96, 82, 0, 108, 146, 112, 52, 84, 146], [96, 82, 0, 108, 146, 141, 48, 84, 146], { eq: j => [torre(28) + polea(32, 52) + cable([32, 52], j.M), ci(j.M, 4, PESO)] }],
rueda: ['s', [74, 112, 40, 40, 146, 122, 142], [94, 122, 80, 40, 146, 172, 142], { pie: () => 170, eq: j => ['', ci([j.M[0], 142], 10, 'none', `stroke="${PESO}" stroke-width="4"`)] }],
crunchpolea: ['s', [78, 112, 8, 44, 146, 106, 44], [76, 114, 62, 44, 146, 124, 88], { n: 14, pie: () => 170, eq: j => [torre(160) + polea(130, 14) + ln([130, 14], [160, 14], 5, MAQ) + cable([130, 18], j.M), ''] }],
dominada: ['f', [100, 34, 8, 6, 164], [68, 34, 8, 8, 132], { v: 'b', eb: 1, eq: () => [ln([44, 8], [156, 8], 5, MAQ2) + re(40, 4, 5, 150, MAQ) + re(155, 4, 5, 150, MAQ), ''] }],
jalon: ['f', [112, 34, 20, 16, 146], [112, 28, 62, 16, 146], { v: 'b', eb: 1, eq: j => [re(95, 0, 10, 14, MAQ) + cable([100, 12], [100, j.M[0][1]]) + re(74, 120, 52, 7, MAQ2, 3) + re(96, 124, 8, 28, MAQ), ln([j.M[0][0] - 8, j.M[0][1]], [j.M[1][0] + 8, j.M[1][1]], 4, PESO)] }],
pullover: ['s', [82, 80, 24, 82, 146, 142, 26], [82, 80, 14, 82, 146, 108, 80], { eq: j => [torre(168) + polea(160, 16) + cable([160, 18], j.M), ci(j.M, 4, PESO)] }],
remomanc: ['s', [72, 84, 74, 72, 146, 114, 122, 50, 146, 128, 104], [72, 84, 74, 72, 146, 90, 84, 50, 146, 128, 104], { eq: j => [banco(98, 110, 60) + pata(108, 114) + pata(146, 114), mancL(j.M)] }],
remobarra: ['s', [76, 88, 62, 92, 146, 118, 114], [76, 88, 62, 92, 146, 94, 90], { eq: j => ['', disco(j.M)] }],
remoapoyado: ['s', [72, 106, 48, 54, 146, 120, 122], [72, 106, 48, 54, 146, 92, 96], { eq: j => [re(74, 116, 62, 7, MAQ2, 3, -42) + pata(94, 104), mancL(j.M)] }],
remopolea: ['s', [70, 124, 18, 132, 128, 130, 92], [70, 124, -6, 132, 128, 84, 98], { eq: j => [torre(168) + polea(160, 98) + cable([160, 98], j.M) + banco(48, 134, 44) + re(132, 112, 6, 30, MAQ2, 2), ln([j.M[0], j.M[1] - 5], [j.M[0], j.M[1] + 5], 4, PESO)] }],
militar: ['f', [112, 26, 48, 16, 146], [112, 12, 20, 16, 146], { arriba: 1, eq: j => [re(76, 50, 48, 66, MAQ, 6) + re(66, 118, 68, 8, MAQ2, 3), j.M.map(manc).join('')] }],
laterales: ['f', [80, 24, 84, 10, 146], [80, 64, 36, 10, 146], { eb: 1, eq: j => ['', j.M.map(manc).join('')] }],
frontales: ['s', [98, 79, 0, 98, 146, 106, 80], [98, 79, 0, 98, 146, 144, 36], { eq: j => ['', mancL(j.M)] }],
pajaros: ['f', [84, 6, 80, 10, 146], [84, 58, 50, 10, 146], { v: 'b', eq: j => ['', j.M.map(manc).join('')] }],
facepull: ['s', [82, 80, -4, 96, 146, 124, 28, 70, 146], [82, 80, -6, 96, 146, 92, 22, 70, 146], { eb: -1, eq: j => [torre(168) + polea(162, 26) + cable([162, 26], j.M), ''] }],
frances: ['s', [92, 112, -88, 126, 146, 44, 66], [92, 112, -88, 126, 146, 24, 98], { eb: 1, n: -4, eq: j => [banco(24, 121, 82) + pata(36, 125) + pata(92, 125), disco(j.M)] }],
nuca: ['s', [96, 80, 0, 98, 146, 98, 6], [96, 80, 0, 98, 146, 78, 30], { eb: -1, eq: j => ['', mancL([j.M[0], j.M[1] - 2])] }],
triceps: ['s', [84, 80, 12, 88, 146, 112, 48], [84, 80, 12, 88, 146, 104, 82], { eq: j => [torre(150) + polea(118, 10) + ln([118, 10], [150, 10], 5, MAQ) + cable([118, 14], j.M), ci(j.M, 4, PESO)] }],
cerrado: ['s', [92, 112, -88, 126, 146, 49, 64], [92, 112, -88, 126, 146, 66, 98], { eb: 1, n: -4, eq: j => [banco(24, 121, 82) + pata(36, 125) + pata(92, 125), disco(j.M)] }],
encoge: ['f', [80, 24, 84, 10, 146, 0], [80, 24, 77, 10, 146, 7], { v: 'b', eq: j => ['', j.M.map(manc).join('')] }],
cuello: ['s', [96, 80, 0, 98, 146, 100, 84], [96, 80, 0, 98, 146, 100, 84], { n: 38, nt: 1 }],
cajon: ['c', t => { const s = t < .25 ? t / .25 : 1, v = t < .25 ? 0 : t < .6 ? (t - .25) / .35 : 1, z = t > .85 ? (t - .85) / .15 : 0, sal = Math.sin(v * Math.PI) * 26, X = mix(56, 126, v), Y = 146 - 32 * v - sal, ag = (t < .25 ? s : v < 1 ? 1 - Math.sin(v * Math.PI) * .7 : 1 - z * .9) * 26; return [X - ag * .4, Y - 67 + ag, 6 + ag, X, Y, X + 14 + 18 * Math.sin(v * 3.14), Y - 78 + ag * .5 - 28 * Math.sin(v * 3.14)]; }, 0, { eq: () => [re(104, 120, 62, 32, MAQ, 3) + re(104, 120, 62, 5, MAQ2, 2), ''] }, 2.4],
nado: ['c', t => { const a = t * 6.283, k = Math.sin(a * 3) * 5; return [92, 82, 88, 22, 82 + k, 137 + 42 * Math.cos(a), 80 + 26 * Math.sin(a), 22, 82 - k, 137 - 42 * Math.cos(a), 80 - 26 * Math.sin(a)]; }, 0, { pie: () => 180, eq: () => ['', `<path d="M0 88q12 -6 25 0t25 0t25 0t25 0t25 0t25 0t25 0t25 0V158H0Z" fill="#2f86d8" opacity=".38"/>`] }, 2],
escalada: ['f', [92, 26, 34, 22, 138, 0, 0, 22, 14], [80, 22, 8, 16, 142, 0, 0, 26, 30], { v: 'b', pieL: t => [mix(26, 20, t), mix(146, 118, t)], eq: () => [re(30, 0, 140, 158, '#1d2834', 4) + [[74, 14], [126, 34], [122, 8], [74, 32], [76, 148], [120, 142], [80, 122], [52, 70], [150, 90], [146, 20]].map((p, i) => ci(p, 5, i % 2 ? '#c9803f' : '#5a8fc4')).join(''), ''] }, 3],
};
PAT.caminata = ['c', PAT.farmer[1], 0, {}, 1.4];
const fig = (pat, on, t) => { const P = PAT[pat]; if (!P) return ''; let p, k; if (P[0] === 'c') { k = t; p = P[1](t); return lado(p, on, P[3], t); } k = (1 - Math.cos(t * 6.283)) / 2; p = P[1].map((v, i) => v === null ? null : mix(v, P[2][i] ?? v, k)); return (P[0] === 'f' ? frente : lado)(p, on, P[3] || {}, k); };
const BAJO = ['prensa', 'curlacostado', 'hipthrust', 'gemelosprensa', 'pressinclinado', 'pressplano', 'flexion', 'plancha', 'rueda', 'remoerg', 'frances', 'cerrado', 'nado', 'gemelosentado', 'extension', 'curlsentado', 'remobarra', 'remomanc', 'remoapoyado', 'predicador', 'curlinclinado', 'muneca'];
const svg = (pat, on, t = .3, cls = '') => `<svg class="fig ${cls}" viewBox="${BAJO.includes(pat) ? '10 34 180 126' : '4 -24 192 184'}" aria-hidden="true">${ln([10, 155], [190, 155], 2, '#33424f')}${fig(pat, on, t)}</svg>`;

/* ---------- Ejercicios: nombre | dibujo | músculos (el primero manda) | aparato | cómo | cuidado | foco ---------- */
const TXT = `Press inclinado con mancuernas|pressinclinado|pecho hombros triceps|Banco a 30° y mancuernas|Junta y baja los omóplatos.Baja hasta sentir que estira el pecho.Sube sin chocar las mancuernas.|Con más de 45° trabaja más el hombro que el pecho.|Levanta la parte alta
Fondos en paralelas|fondos|pecho triceps hombros|Barras paralelas|Inclina el cuerpo hacia adelante.Baja hasta que el codo llegue a 90°.Empuja sin encoger los hombros.|Si te molesta el hombro, baja menos o usa la máquina asistida.|Marca el borde de abajo
Cruce en polea|cruce|pecho|Poleas altas|Da un paso al frente y dobla un poco los codos.Junta las manos abajo, frente a la cadera.Aprieta 1 segundo.|No lo conviertas en press: el codo casi no cambia.|Marca el borde de abajo y el centro
Cruce de abajo hacia arriba|crucebajo|pecho hombros|Poleas bajas|Empieza con las manos abajo y abiertas.Sube en arco hasta la altura de la cara.Aprieta arriba 1 segundo.|No arquees la espalda para subir.|Levanta la parte alta
Pec fly en máquina|pecfly|pecho|Máquina peck deck|Ajusta el asiento: manos a la altura del pecho.Abre hasta sentir el estiramiento.Cierra abrazando un árbol.|No despegues los hombros del respaldo.|Redondea la orilla de afuera
Aperturas inclinadas|aperturas|pecho hombros|Banco inclinado y mancuernas (vista desde arriba)|Codos un poco doblados y fijos.Abre lento, 3 segundos.Cierra apretando el pecho.|Usa poco peso: el estiramiento es lo que cuenta.|Redondea la orilla de afuera
Press plano con barra|pressplano|pecho triceps hombros|Banco plano y barra|Pies firmes y omóplatos juntos.Baja la barra a la mitad del pecho.Empuja en línea recta.|Pide que te cuiden o usa seguros en el rack.|Da volumen general
Flexiones|flexion|pecho triceps abdomen|Sin equipo|Cuerpo recto de cabeza a talón.Baja el pecho casi al piso.Codos a 45° del cuerpo.|No dejes caer la cadera.
Flexiones extra|flexion|pecho triceps abdomen|Sin equipo|Cuerpo recto de cabeza a talón.Baja el pecho casi al piso.Para 2 antes del fallo.|No dejes caer la cadera.
Sentadilla|sentadilla|cuadriceps gluteo aductor|Rack y barra|Pies al ancho de los hombros.Baja como si te sentaras, al menos a paralelo.Empuja el piso con todo el pie.|Rodillas en la dirección de los pies; no las metas.|Base de pierna grande
Sentadilla hack|hack|cuadriceps gluteo|Máquina hack|Espalda pegada al respaldo.Baja profundo y controlado.Sube sin trabar las rodillas.|Si sube el talón, adelanta los pies.|Cuádriceps grande y seguro
Prensa inclinada|prensa|cuadriceps gluteo|Prensa a 45°|Pies a media plataforma.Baja hasta que la cadera quiera despegarse.Empuja sin trabar las rodillas.|No despegues la cadera del asiento.|Mucho volumen sin cansar la espalda
Extensión de pierna|extension|cuadriceps|Máquina de extensiones|Rodilla alineada con el eje de la máquina.Sube y aprieta 1 segundo.Baja en 3 segundos.|No avientes el peso.|Marca la gota junto a la rodilla
Extensión a una pierna|extension|cuadriceps|Máquina de extensiones|Una pierna a la vez, empieza con la débil.Aprieta arriba 1 segundo.Mismas reps con la otra.|Iguala el peso a la pierna débil.|Empareja las piernas
Sentadilla búlgara|bulgara|cuadriceps gluteo|Banco y mancuernas|Pie de atrás sobre el banco.Baja recto hasta que el muslo quede paralelo.Empuja con el talón de adelante.|Si pierdes el equilibrio, separa más los pies a lo ancho.|Empareja y agranda
Desplantes|zancada|cuadriceps gluteo aductor|Mancuernas|Paso largo al frente.La rodilla de atrás casi toca el piso.Regresa empujando con el talón.|No dejes que la rodilla se vaya hacia adentro.
Desplante hacia atrás|zancada|cuadriceps gluteo|Mancuernas|Da el paso hacia atrás.Baja recto.Vuelve empujando con la pierna de adelante.|Más amable con la rodilla que el normal.
Desplante caminando|zancada|gluteo cuadriceps femoral|Mancuernas y pasillo|Pasos largos y lentos.Torso derecho.Cuenta los pasos, no las prisas.|Baja el peso si te tambaleas.
Desplante lateral|lateralpierna|aductor cuadriceps gluteo|Mancuerna|Paso largo a un lado.Siéntate sobre esa pierna.La otra queda estirada.|Pie completo en el piso.
Subida al cajón con mancuernas|subida|cuadriceps gluteo|Cajón y mancuernas|Pie completo sobre el cajón.Sube con esa pierna, sin impulso.Baja lento.|No rebotes con la pierna de abajo.
Step-ups con mochila|subida|cuadriceps gluteo pantorrilla|Cajón y mochila|Mochila ajustada a la cadera.Sube con el pie completo.Baja en control.|Empieza ligero; la mochila cambia tu equilibrio.
Step-down lento|stepdown|cuadriceps gluteo|Cajón de 30–40 cm|Parado en el cajón con una pierna.Baja la otra en 3 segundos.Toca el piso y sube.|Es lo que te cuida la rodilla en las bajadas del cerro.
Curl de pierna individual|curldepie|femoral|Máquina o polea baja|Cadera quieta.Lleva el talón al glúteo.Baja en 3 segundos.|No arquees la espalda.
Curl femoral de pie|curldepie|femoral|Máquina o polea baja|Cadera quieta.Lleva el talón al glúteo.Baja en 3 segundos.|No arquees la espalda.
Curl femoral sentado|curlsentado|femoral|Máquina de curl sentado|Ajusta el cojín arriba de la rodilla.Lleva los talones hacia abajo y atrás.Regresa lento.|No te levantes del asiento.|Llena la pierna por atrás
Curl femoral acostado|curlacostado|femoral pantorrilla|Máquina de curl acostado|Cadera pegada al banco.Sube los talones al glúteo.Baja en 3 segundos.|Si levantas la cadera, quita peso.
Peso muerto rumano|rumano|femoral gluteo lumbar|Barra|Rodillas apenas dobladas.Lleva la cadera hacia atrás, barra pegada.Sube apretando glúteo.|Espalda recta siempre; baja solo hasta donde la mantengas.|Llena la pierna por atrás
Hip thrust|hipthrust|gluteo femoral|Banco y barra|Espalda alta en el banco.Sube la cadera hasta quedar plano.Aprieta 1 segundo arriba.|Barbilla al pecho, no arquees la espalda.
Extensión de cadera en banca|hipthrust|gluteo femoral|Banco|Espalda alta en el banco.Sube la cadera y aprieta.Baja sin tocar el piso.|No empujes con la espalda baja.
Abductores y aductores|abductor|aductor gluteo|Máquina de abducción|Espalda pegada al respaldo.Abre o cierra sin impulso.Regresa lento.|Haz las dos máquinas: abrir y cerrar.
Gemelos en prensa|gemelosprensa|pantorrilla|Prensa|Solo la punta del pie en la orilla.Baja el talón hasta estirar.Sube todo y aprieta.|No trabes las rodillas.
Gemelos sentado|gemelosentado|pantorrilla|Máquina de gemelo sentado|Punta del pie en la orilla.Baja bien el talón.Pausa 1 segundo arriba.|Recorrido completo antes que peso.
Gemelos a una pierna|gemelos|pantorrilla|Escalón y mancuerna|Una pierna a la vez.Baja el talón del escalón.Sube lo más alto que puedas.|Agárrate de algo para el equilibrio.
Pantorrilla de pie|gemelos|pantorrilla|Máquina o escalón|Rodilla casi recta.Baja el talón hasta estirar.Pausa arriba.|Sin rebotes.|Pierna completa
Saltos al cajón|cajon|cuadriceps gluteo pantorrilla|Cajón|Toma impulso con los brazos.Cae suave y con las rodillas dobladas.Baja caminando.|Usa un cajón bajo cuando estés cansado.
Dominadas|dominada|espalda biceps antebrazo|Barra fija|Empieza colgado y con los hombros activos.Lleva el pecho a la barra.Baja completo.|Sin columpiarte.|Espalda ancha
Remo con mancuerna|remomanc|espalda biceps|Banco y mancuerna|Mano y espalda firmes.Lleva el codo a la cadera.Estira abajo.|No gires el tronco para subir.
Remo en polea sentado|remopolea|espalda biceps|Polea baja|Pecho arriba.Jala al ombligo y junta omóplatos.Estira sin redondear.|No te eches para atrás.
Remo con pecho apoyado|remoapoyado|espalda trapecio|Banco inclinado y mancuernas|Pecho pegado al banco.Codos hacia atrás.Aprieta 1 segundo.|El banco te quita la trampa: aprovéchalo.
Remo con barra|remobarra|espalda lumbar biceps|Barra|Tronco inclinado y espalda recta.Barra al ombligo.Baja controlado.|Si se redondea la espalda, quita peso.
Jalón cerrado|jalon|espalda biceps|Polea alta, agarre cerrado|Muslos bien sujetos.Lleva la barra al pecho alto.Sube lento.|No jales detrás de la nuca.
Jalón abierto|jalon|espalda biceps|Polea alta, barra ancha|Muslos bien sujetos.Codos hacia abajo y afuera.Sube lento.|No jales detrás de la nuca.|Espalda ancha
Pullover en polea|pullover|espalda triceps|Polea alta|Brazos casi rectos.Baja la barra en arco a los muslos.Sube hasta estirar.|El codo no se dobla.
Press militar con mancuernas|militar|hombros triceps|Banco con respaldo|Mancuernas a la altura de las orejas.Sube sin chocarlas.Abdomen apretado.|No arquees la espalda.|Hombros anchos
Elevaciones laterales|laterales|hombros|Mancuernas|Sube con los codos, no con las manos.Llega a la altura del hombro.Baja en 3 segundos.|Si te balanceas, baja el peso.|Hombros anchos
Elevación frontal|frontales|hombros|Mancuernas|Sube hasta la altura de los ojos.Brazos casi rectos.Baja lento.|Tu hombro de enfrente ya trabaja en los press.
Pájaros|pajaros|hombros espalda|Mancuernas|Inclina el tronco.Abre los brazos con codos suaves.Aprieta atrás.|Poco peso y sin tirones.
Face pulls|facepull|hombros trapecio|Polea a la altura de la cara|Jala la cuerda hacia los ojos.Codos altos.Aprieta atrás 1 segundo.|Cuida tus hombros: no lo saltes.
Curl con barra Z|curl|biceps antebrazo|Barra Z|Codos pegados al cuerpo.Sube sin mover los hombros.Baja en 3 segundos.|No te columpies.
Curl martillo|curlmanc|biceps antebrazo|Mancuernas|Pulgares hacia arriba.Codos quietos.Baja completo.|No subas el hombro.
Curl martillo cruzado|curlmanc|biceps antebrazo|Mancuernas|Sube cruzando hacia el otro hombro.Codo quieto.Alterna los brazos.|No gires el tronco.
Curl inclinado|curlinclinado|biceps|Banco inclinado y mancuernas|Brazos colgando detrás del cuerpo.Sube sin adelantar el codo.Estira abajo.|Usa menos peso que de pie.
Curl en polea|curlpolea|biceps antebrazo|Polea baja|Un paso atrás de la polea.Codos quietos.Aprieta arriba.|No jales con la espalda.
Curl predicador|predicador|biceps|Banco predicador|Axilas pegadas al cojín.Baja casi completo.Sube sin despegar el brazo.|No rebotes abajo.
Curl de muñeca|muneca|antebrazo|Banco y mancuerna|Antebrazo apoyado, palma arriba.Baja hasta los dedos.Sube cerrando la mano.|Poco peso y muchas reps.
Curl inverso|curl|antebrazo biceps|Barra Z, palmas abajo|Palmas hacia abajo.Muñecas rectas.Baja lento.|Va con mucho menos peso que el curl normal.
Farmer walk|farmer|antebrazo trapecio abdomen|Mancuernas pesadas|Hombros atrás.Pasos cortos.Aprieta fuerte.|Suelta antes de que se redondee la espalda.
Colgado en barra|colgado|antebrazo espalda|Barra fija|Agarre completo.Hombros activos, no sueltos.Respira.|Baja antes de resbalarte.
Press francés|frances|triceps|Banco y barra Z|Codos apuntando al techo.Baja la barra a la frente.Estira sin mover el codo.|Si duele el codo, usa cuerda.
Extensión con cuerda|triceps|triceps|Polea alta y cuerda|Codos pegados al cuerpo.Abre la cuerda abajo.Sube hasta 90°.|No uses los hombros.
Extensión a una mano|triceps|triceps|Polea alta|Codo pegado.Estira completo.Mismas reps por lado.|No gires el cuerpo.
Extensión sobre la cabeza|nuca|triceps|Mancuerna o polea|Codos hacia arriba y cerrados.Baja detrás de la cabeza.Estira completo.|Abdomen apretado para no arquear.
Press cerrado|cerrado|triceps pecho|Banco y barra|Manos al ancho de los hombros.Codos cerca del cuerpo.Baja al pecho bajo.|No juntes demasiado las manos.
Encogimientos|encoge|trapecio|Mancuernas|Hombros hacia las orejas.Pausa 1 segundo.Baja completo.|No los gires en círculos.
Cuello, flexión y extensión|cuello|cuello|Banco y disco ligero|Movimiento lento y corto.Toalla entre el disco y la cabeza.Respira.|Nunca al fallo. Si hay mareo u hormigueo, para.
Cuello lateral isométrico|cuello|cuello|Tu mano|Empuja la cabeza contra la mano.Sin que se mueva.Mitad de fuerza.|Nunca al fallo. Si hay mareo u hormigueo, para.
Elevación de piernas colgado|piernascolgado|abdomen oblicuos antebrazo|Barra fija|Cuelga quieto.Sube las piernas enrollando la cadera.Baja sin columpio.|Dobla las rodillas si se te hace difícil.|Core fuerte
Plancha RKC|plancha|abdomen oblicuos gluteo|Sin equipo|Codos bajo los hombros.Aprieta glúteo y abdomen al máximo.Jala los codos hacia los pies.|20 segundos bien hechos valen más que 2 minutos flojos.
Pallof press|pallof|oblicuos abdomen|Polea a la altura del pecho|De lado a la polea.Empuja al frente sin girar.Aguanta 2 segundos.|La cadera no se mueve.|Core ancho
Rueda abdominal|rueda|abdomen espalda|Rueda (en tu casa)|De rodillas y espalda redonda.Rueda hasta donde controles.Regresa con el abdomen.|En tu gym no lo permiten: hazlo en casa.
Crunch en polea|crunchpolea|abdomen|Polea alta y cuerda|De rodillas, cuerda junto a la cabeza.Enrolla el tronco.Regresa lento.|La cadera se queda quieta.
Calentamiento|caminata||Libre|Camina o trota suave.Mueve hombros, cadera y tobillos.Haz una serie ligera del primer ejercicio.|No estires fuerte en frío.
Escaladora|escaladora|cuadriceps gluteo pantorrilla|Escaladora|Sin apoyarte en los barandales.Ritmo en el que puedas hablar.Pie completo.|Agrega chaleco solo cuando se vuelva fácil.
Caminadora inclinada|caminadora|gluteo pantorrilla cuadriceps|Caminadora a 12–15 %|Entre 5 y 5.5 km/h.Pasos largos.Brazos sueltos.|No te cuelgues del barandal.
Bici suave|bici|cuadriceps pantorrilla|Bici estática|Rodilla casi recta abajo.Ritmo suave.Respira por la nariz.|Es para soltar, no para cansarte.
Remo zona 2|remoerg|espalda cuadriceps gluteo|Remo ergómetro|Empuja con las piernas.Luego espalda y al final brazos.18 a 22 paladas por minuto.|Agarre relajado.
Nado suave|nado|espalda hombros|Alberca|Cuerpo largo y plano.Respira cada 3 brazadas.Ritmo cómodo.|Si te duele el hombro, cambia de estilo.
Clase de escalada|escalada|antebrazo espalda pantorrilla|Muro|Empuja con las piernas.Brazos estirados cuando puedas.Cadera pegada al muro.|Revisa nudo y arnés antes de subir.
Caminata|caminata|cuadriceps pantorrilla|Libre|Paso parejo.Hidrátate.Abrígate por capas.|En hielo, usa crampones ligeros.
Cindy|flexion|pecho espalda cuadriceps|Barra fija y piso|5 dominadas.10 flexiones.15 sentadillas; repite por 20 minutos.|Cuida la técnica cuando llegue el cansancio.`;
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
const EJ = TXT.split('\n').map(l => { const [n, p, m, eq, como, ojo, foco] = l.split('|'); return { n, p, m: m.split(' ').filter(Boolean), eq, como: como.split(/\.(?=[A-ZÁÉÍÓÚÑ0-9]|$)/).map(s => s.trim()).filter(Boolean), ojo, foco }; });
const IDX = Object.fromEntries(EJ.map(e => [norm(e.n), e]));
const busca = n => { const x = norm(n); return IDX[x] || EJ.find(e => norm(e.n).startsWith(x) || x.startsWith(norm(e.n))) || null; };
const CARD = ['caminata', 'escaladora', 'caminadora', 'bici', 'remoerg', 'nado', 'escalada'];
const deMusculo = m => EJ.filter(e => e.m[0] === m && !CARD.includes(e.p) && e.n !== 'Flexiones extra' && e.n !== 'Cindy').concat(EJ.filter(e => e.m[1] === m && !CARD.includes(e.p) && e.n !== 'Cindy')).sort((a, b) => (b.m[0] === m && !!b.foco) - (a.m[0] === m && !!a.foco));
const variantes = n => { const e = busca(n); if (!e || !e.m[0]) return []; return EJ.filter(x => x !== e && x.m[0] === e.m[0] && x.n !== 'Cindy' && x.n !== 'Flexiones extra' && CARD.includes(x.p) === CARD.includes(e.p)).sort((a, b) => !!b.foco - !!a.foco); };

/* ---------- Cuerpo 3D: volúmenes simples; el mismo listado sirve para dibujar y para saber qué tocaste ---------- */
const MK = ['', 'pecho', 'hombros', 'biceps', 'triceps', 'antebrazo', 'abdomen', 'oblicuos', 'cuello', 'trapecio', 'espalda', 'lumbar', 'gluteo', 'cuadriceps', 'femoral', 'aductor', 'pantorrilla'];
// e: [músculo, x,y,z, rx,ry,rz, giro] elipsoide · c: [músculo, x1,y1,z1, x2,y2,z2, r1, r2] cono
const EL = [['', 0, 1.665, .012, .07, .105, .088, 0], ['', 0, 1.29, -.012, .158, .2, .088, 0], ['', 0, 1.09, -.004, .142, .24, .082, 0], ['', 0, .95, -.004, .168, .115, .1, 0], ['', .347, .815, .035, .024, .066, .036, .1], ['', .122, .5, .018, .047, .062, .052, 0], ['', .128, .036, .07, .046, .036, .12, 0],
['pecho', .087, 1.322, .068, .1, .07, .052, -.2], ['pecho', .095, 1.385, .052, .095, .045, .04, -.12], ['hombros', .198, 1.405, .004, .064, .082, .072, .3], ['hombros', .205, 1.375, -.02, .055, .085, .055, .2], ['biceps', .243, 1.245, .022, .036, .105, .038, .16], ['triceps', .25, 1.25, -.028, .039, .12, .04, .16],
['abdomen', .036, 1.215, .078, .037, .033, .026, 0], ['abdomen', .036, 1.148, .08, .037, .033, .026, 0], ['abdomen', .035, 1.082, .077, .036, .033, .026, 0], ['abdomen', .034, .985, .066, .036, .07, .028, 0], ['oblicuos', .102, 1.135, .018, .058, .12, .066, .1], ['oblicuos', .115, 1.01, .014, .05, .085, .07, -.12],
['espalda', .118, 1.255, -.045, .086, .165, .058, .24], ['trapecio', .042, 1.4, -.075, .066, .12, .032, .25], ['lumbar', .038, 1.09, -.068, .042, .15, .034, 0], ['gluteo', .08, .93, -.05, .084, .1, .068, .14], ['gluteo', .142, .965, -.018, .04, .085, .062, .12],
['cuadriceps', .152, .755, .02, .054, .215, .064, -.06], ['cuadriceps', .108, .76, .052, .05, .215, .048, -.06], ['cuadriceps', .084, .59, .04, .036, .075, .045, .15], ['aductor', .062, .81, .005, .05, .14, .058, .12], ['femoral', .145, .7, -.042, .042, .185, .046, -.02], ['femoral', .098, .7, -.045, .04, .18, .045, .04], ['pantorrilla', .147, .375, -.026, .037, .125, .046, -.03], ['pantorrilla', .108, .365, -.026, .036, .13, .046, .03]];
const CO = [['', 0, 1.48, -.01, 0, 1.6, .005, .066, .054], ['cuello', .03, 1.475, .03, .048, 1.585, .002, .026, .023], ['trapecio', .03, 1.54, -.02, .16, 1.455, -.012, .036, .04], ['antebrazo', .27, 1.1, 0, .322, .925, .02, .043, .025], ['', .262, 1.15, -.004, .272, 1.09, 0, .036, .036], ['', .318, .94, .02, .34, .86, .03, .022, .02], ['', .13, .47, .018, .127, .07, .0, .04, .029], ['', .105, .92, 0, .122, .52, .01, .07, .044], ['pantorrilla', .138, .44, .012, .134, .24, .008, .03, .022]];
const PR = [...EL.map(e => ['e', MK.indexOf(e[0]), ...e.slice(1)]), ...CO.map(e => ['c', MK.indexOf(e[0]), ...e.slice(1)])];
const dE = (x, y, z, p) => { const c = Math.cos(p[8]), s = Math.sin(p[8]), dx = x - p[2], dy = y - p[3], a = c * dx - s * dy, b = s * dx + c * dy, d = z - p[4]; const k0 = Math.hypot(a / p[5], b / p[6], d / p[7]), k1 = Math.hypot(a / p[5] ** 2, b / p[6] ** 2, d / p[7] ** 2) || 1e-6; return k0 * (k0 - 1) / k1; };
const dC = (x, y, z, p) => { const bx = p[5] - p[2], by = p[6] - p[3], bz = p[7] - p[4], ax = x - p[2], ay = y - p[3], az = z - p[4], h = Math.max(0, Math.min(1, (ax * bx + ay * by + az * bz) / (bx * bx + by * by + bz * bz))); return Math.hypot(ax - bx * h, ay - by * h, az - bz * h) - mix(p[8], p[9], h); };
const mapa = (x, y, z) => { x = Math.abs(x); let m = 9, id = 0; for (const p of PR) { const d = p[0] === 'e' ? dE(x, y, z, p) : dC(x, y, z, p); if (d < m) { m = d; id = p[1]; } } return [m, id]; };
const n5 = v => { const s = (+v).toFixed(4); return s; };
const FS = `#version 300 es
precision highp float;uniform vec2 R;uniform float Y,U;uniform vec4 C[17];out vec4 O;
float E(vec3 p,vec3 c,vec3 r,float g){vec3 d=p-c;float k=cos(g),s=sin(g);d.xy=vec2(k*d.x-s*d.y,s*d.x+k*d.y);float a=length(d/r),b=length(d/(r*r));return a*(a-1.)/max(b,1e-5);}
float K(vec3 p,vec3 a,vec3 b,float r,float q){vec3 e=b-a,w=p-a;float h=clamp(dot(w,e)/dot(e,e),0.,1.);return length(w-e*h)-mix(r,q,h);}
vec4 M(vec3 p){p.x=abs(p.x);vec4 m=vec4(9.,0.,9.,9.);float d,q;
#define T(i) q=max(.03-abs(m.w-d),0.);m.w=min(m.w,d)-q*q*8.33;if(d<m.x){m=vec4(d,i,(m.y!=i||i==6.)?m.x:m.z,m.w);}else if(m.y!=i||i==6.)m.z=min(m.z,d);
${PR.map(p => (p[0] === 'e' ? `d=E(p,vec3(${p.slice(2, 5).map(n5)}),vec3(${p.slice(5, 8).map(n5)}),${n5(p[8])});` : `d=K(p,vec3(${p.slice(2, 5).map(n5)}),vec3(${p.slice(5, 8).map(n5)}),${n5(p[8])},${n5(p[9])});`) + `T(${p[1]}.)`).join('\n')}
return m;}
void main(){vec2 u=(gl_FragCoord.xy-.5*R)/R.y*1.92;float c=cos(Y),s=sin(Y),cu=cos(U),su=sin(U);mat3 Q=mat3(c,0,-s,0,1,0,s,0,c);vec3 f=Q*vec3(0,-su,-cu),up=Q*vec3(0,cu,-su),rt=Q*vec3(1,0,0),o=vec3(0,.915,0)+rt*u.x+up*u.y-f*1.2;float t=.6,px=1.92/R.y,cer=9.;vec4 h;bool ok=false;
for(int i=0;i<80;i++){h=M(o+f*t);cer=min(cer,h.w);if(h.w<.0008){ok=true;break;}t+=h.w*.86;if(t>1.9)break;}
float al=ok?1.:1.-smoothstep(0.,px*1.4,cer);if(al<=0.){O=vec4(0);return;}
if(!ok){O=vec4(vec3(.545,.612,.671)*al,al);return;}
vec3 p=o+f*t;vec2 e=vec2(.004,0);vec4 a1=M(p+e.xyy),a2=M(p-e.xyy),b1=M(p+e.yxy),b2=M(p-e.yxy),c1=M(p+e.yyx),c2=M(p-e.yyx);vec3 n=normalize(vec3(a1.w-a2.w,b1.w-b2.w,c1.w-c2.w));
#define V(m) (m.y==h.y?m.z-m.x:m.x-m.z)
vec3 G=vec3(V(a1)-V(a2),V(b1)-V(b2),V(c1)-V(c2))/.008;G-=n*dot(G,n);float an=(h.z-h.x)/max(length(G),.3);
vec3 L=normalize(Q*vec3(-.5,.45,.75));float so=smoothstep(.02,.1,dot(n,L));int id=int(h.y+.5);vec4 k=C[id];
float g=smoothstep(.0022,.0022+px*1.3,an);if(id==1||id==6||id==12)g*=smoothstep(.0025,.0025+px*1.3,abs(p.x));
vec3 col=k.rgb*mix(.8,1.,so);col=mix(col*.36,col,g);O=vec4(col,1);}`;
let cv, gl, un, yaw = .45, pit = .06, colores = null, cbSel = null, anim = 0;
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
function arma() { if (cv) return gl; cv = document.createElement('canvas'); cv.className = 'c3d'; cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', 'Cuerpo en 3D. Arrastra para girarlo y toca un músculo.'); try { gl = cv.getContext('webgl2', { premultipliedAlpha: true, antialias: false, alpha: true, preserveDrawingBuffer: true }); } catch (e) {} if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o)); return o; };
  try { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(p,0,1);}')); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw Error('link'); gl.useProgram(p); un = { R: gl.getUniformLocation(p, 'R'), Y: gl.getUniformLocation(p, 'Y'), U: gl.getUniformLocation(p, 'U'), C: gl.getUniformLocation(p, 'C') }; } catch (e) { console.warn('3D', e.message); gl = null; return null; }
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); cv.remove(); cv = gl = null; });
  let x0, y0, xa, mov, vel = 0, id = null;
  cv.addEventListener('pointerdown', e => { cancelAnimationFrame(anim); id = e.pointerId; x0 = xa = e.clientX; y0 = e.clientY; mov = false; vel = 0; try { cv.setPointerCapture(id); } catch (_) {} });
  cv.addEventListener('pointermove', e => { if (id !== e.pointerId) return; const d = e.clientX - xa; if (Math.abs(e.clientX - x0) > 6) mov = true; if (mov) { yaw -= d * .011; vel = -d * .011; xa = e.clientX; pide(); } });
  const suelta = e => { if (id !== e.pointerId) return; id = null; if (!mov && e.type === 'pointerup' && Math.abs(e.clientY - y0) < 8) { const m = toca(e.clientX, e.clientY); if (m && cbSel) cbSel(m); } else { const sigue = () => { vel *= .93; if (Math.abs(vel) > .002) { yaw += vel; pinta(); anim = requestAnimationFrame(sigue); } }; sigue(); } };
  cv.addEventListener('pointerup', suelta); cv.addEventListener('pointercancel', suelta); return gl; }
let pend = 0; const pide = () => { if (!pend) pend = requestAnimationFrame(() => { pend = 0; pinta(); }); };
function pinta() { if (!gl || !cv.isConnected) return; const z = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * z), h = Math.round(cv.clientHeight * z); if (!w) return; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); gl.uniform2f(un.R, w, h); gl.uniform1f(un.Y, yaw); gl.uniform1f(un.U, pit); gl.uniform4fv(un.C, colores); gl.drawArrays(gl.TRIANGLES, 0, 3); }
function toca(cx, cy) { const r = cv.getBoundingClientRect(), prueba = (px, py) => { const u = (px - r.left - r.width / 2) / r.height * 1.92, v = -(py - r.top - r.height / 2) / r.height * 1.92, c = Math.cos(yaw), s = Math.sin(yaw), cu = Math.cos(pit), su = Math.sin(pit), Q = (x, y, z) => [c * x + s * z, y, -s * x + c * z], f = Q(0, -su, -cu), up = Q(0, cu, -su), rt = Q(1, 0, 0); let o = [0, .915, 0].map((q, i) => q + rt[i] * u + up[i] * v - f[i] * 1.2), t = .6; for (let i = 0; i < 90; i++) { const [d, id] = mapa(o[0] + f[0] * t, o[1] + f[1] * t, o[2] + f[2] * t); if (d < .005) return MK[id]; t += d * .86; if (t > 1.9) break; } return ''; };
  for (const [a, b] of [[0, 0], [9, 0], [-9, 0], [0, 9], [0, -9], [7, 7], [-7, -7], [7, -7], [-7, 7]]) { const m = prueba(cx + a, cy + b); if (m) return m; } return ''; }
const gira = a => { cancelAnimationFrame(anim); const de = yaw; let d = (a - de) % 6.2832; if (d > 3.1416) d -= 6.2832; if (d < -3.1416) d += 6.2832; if (matchMedia('(prefers-reduced-motion:reduce)').matches) { yaw = de + d; pinta(); return; } const t0 = performance.now(); const p = n => { const k = Math.min(1, (n - t0) / 450), e = 1 - (1 - k) ** 3; yaw = de + d * e; pinta(); if (k < 1) anim = requestAnimationFrame(p); }; anim = requestAnimationFrame(p); };
const ATRAS = ['triceps', 'espalda', 'trapecio', 'lumbar', 'gluteo', 'femoral', 'pantorrilla'];
function cuerpo3d(donde, calor, sel, tono, cb) { if (!arma()) return false; cbSel = cb; const c = new Float32Array(68); MK.forEach((m, i) => { const base = i ? hex('#8b9cab') : hex('#76879a'), v = Math.min(1, calor[m] || 0), az = hex(tono.dato), r = m && m === sel ? hex(tono.sel) : base.map((b, j) => mix(b, az[j], v * .8)); c.set([...r, m && m === sel ? 1 : 0], i * 4); }); colores = c; donde.append(cv); pinta(); return true; }
window.EJER = { EJ, PAT, svg, fig, busca, deMusculo, variantes, cuerpo3d, gira, ATRAS, toca: (x, y) => toca(x, y), seg: p => PAT[p]?.[4] || 2.8, get yaw() { return yaw; }, set yaw(v) { yaw = v; pinta(); } };
})();
