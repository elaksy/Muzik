'use strict';
/* =====================================================================
   Benim Müziğim: kişisel YouTube müzik çalar (Android'e kurulabilir PWA)
   Bölümler: türler · durum · analiz · YouTube API · oynatıcı · arayüz
   ===================================================================== */

/* ---------- Simgeler ---------- */
const P = {
  home:'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  search:'M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z',
  lib:'M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z',
  gear:'M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.488.488 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.484.484 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  play:'M8 5v14l11-7z', pause:'M6 5h4v14H6zM14 5h4v14h-4z',
  next:'M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z', prev:'M6 6h2v12H6zm3.5 6 8.5 6V6z',
  shuffle:'M10.59 9.17 5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z',
  repeat:'M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z',
  heart:'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
  more:'M12 8a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm0 2a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm0 6a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  plus:'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z',
  down:'M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z', up:'M7.41 15.41 12 10.83l4.59 4.58L18 14l-6-6-6 6z',
  queue:'M15 6H3v2h12V6zm0 4H3v2h12v-2zM3 16h8v-2H3v2zM17 6v8.18c-.31-.11-.65-.18-1-.18-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3V8h3V6h-5z',
  moon:'M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z',
  radio:'M3.24 6.15C2.51 6.43 2 7.17 2 8v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V8c0-1.11-.89-2-2-2H8.3l8.26-3.34L15.88 1 3.24 6.15zM7 20c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3zm13-8h-2v-2h-2v2H4V8h16v4z',
  share:'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7c.05-.23.09-.46.09-.7s-.04-.47-.09-.7l7.05-4.11c.54.5 1.25.81 2.04.81 1.66 0 3-1.34 3-3s-1.34-3-3-3-3 1.34-3 3c0 .24.04.47.09.7L8.04 9.81C7.5 9.31 6.79 9 6 9c-1.66 0-3 1.34-3 3s1.34 3 3 3c.79 0 1.5-.31 2.04-.81l7.12 4.16c-.05.21-.08.43-.08.65 0 1.61 1.31 2.92 2.92 2.92s2.92-1.31 2.92-2.92-1.31-2.92-2.92-2.92z',
  x:'M19 6.41 17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
  tag:'M21.41 11.58l-9-9A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z',
  snooze:'M7.88 3.39 6.6 1.86 2 5.71l1.29 1.53 4.59-3.85zM22 5.72l-4.6-3.86-1.29 1.53 4.6 3.86L22 5.72zM12 4c-4.97 0-9 4.03-9 9s4.02 9 9 9c4.97 0 9-4.03 9-9s-4.03-9-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7zm-3-9h3.63L9 15.2V17h6v-2h-3.63L15 10.8V9H9v2z',
  trash:'M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z',
  list:'M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z',
  lyrics:'M14 2H6c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  speed:'M20.38 8.57l-1.23 1.85a8 8 0 0 1-.22 7.58H5.07A8 8 0 0 1 15.58 6.85l1.85-1.23A10 10 0 0 0 3.35 19a2 2 0 0 0 1.72 1h13.85a2 2 0 0 0 1.74-1 10 10 0 0 0-.27-10.44zm-9.79 6.84a2 2 0 0 0 2.83 0l5.66-8.49-8.49 5.66a2 2 0 0 0 0 2.83z',
  folder:'M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z',
  bolt:'M7 2v11h3v9l7-12h-4l4-8z'
};
const ico = n => '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + P[n] + '"/></svg>';

/* ---------- Türler ve tür tespiti ---------- */
const fold = s => String(s || '').toLocaleLowerCase('tr').replace(/ı/g,'i').replace(/ş/g,'s').replace(/ç/g,'c').replace(/ğ/g,'g').replace(/ö/g,'o').replace(/ü/g,'u').replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u');
const GENRES = {
  arabesk:{ n:'Arabesk', c:['#8c2234','#2b1020'], q:['arabesk şarkılar','en iyi arabesk şarkılar','nostaljik arabesk','arabesk slow şarkılar'],
    w:['arabesk'], a:['muslum gurses','ferdi tayfur','orhan gencebay','ibrahim tatlises','azer bulbul','cengiz kurtoglu','kibariye','bergen','hakan altun','selami sahin','emrah','sibel can','ahmet kaya'] },
  pop:{ n:'Pop', c:['#c2417d','#3a1c6b'], q:['türkçe pop hit şarkılar','en çok dinlenen türkçe pop','türkçe pop 2000ler','yeni türkçe pop'],
    w:['pop','turkce pop','pop muzik'], a:['sezen aksu','tarkan','sertab erener','hadise','gulsen','kenan dogulu','demet akalin','hande yener','murat boz','simge','ajda pekkan','nilufer','mustafa sandal','gokhan ozen','mabel matiz','edis','irem derici','aleyna tilki','zeynep bastik','buray'] },
  rap:{ n:'Rap', c:['#b88a2b','#1d2230'], q:['türkçe rap şarkılar','en iyi türkçe rap','türkçe hip hop','türkçe trap'],
    w:['rap','hip hop','hiphop','trap'], a:['ceza','sagopa kajmer','ezhel','norm ender','hayki','lvbel c5','muti','allame','sanisher','gazapizm','contra','sefo','murda','uzi','reynmen','blok3','killa hakan'] },
  rock:{ n:'Rock', c:['#a3302a','#1a1a1f'], q:['türkçe rock şarkılar','anadolu rock','türk rock en iyiler','alternatif rock türkçe'],
    w:['rock','metal','anadolu rock'], a:['duman','mor ve otesi','teoman','manga','pentagram','haluk levent','baris manco','sebnem ferah','athena','mfo','yuksek sadakat','kurban','gripin','cem karaca','erkin koray','mogollar'] },
  halk:{ n:'Halk müziği', c:['#4f7d3a','#2c2412'], q:['türkü halk müziği','en güzel türküler','bozlak uzun hava','sözlü türküler'],
    w:['turku','halk muzigi','bozlak','uzun hava','baglama'], a:['neset ertas','musa eroglu','selda bagcan','zulfu livaneli','ibrahim erkal','mahzuni serif','asik veysel'] },
  sanat:{ n:'Sanat müziği', c:['#1f7f86','#14243a'], q:['türk sanat müziği','klasik türk sanat müziği','fasıl şarkıları','sanat müziği en güzel'],
    w:['sanat muzigi','klasik turk','fasil','gazel','tsm'], a:['zeki muren','bulent ersoy','muzeyyen senar','hamiyet yuceses','safiye ayla','muazzez ersoy'] },
  slow:{ n:'Slow / Fantezi', c:['#3f5fbf','#1b1d44'], q:['slow türkçe şarkılar','fantezi şarkılar','duygusal türkçe şarkılar','akustik türkçe şarkılar'],
    w:['slow','fantezi','damar','akustik','acoustic'], a:[] },
  elektronik:{ n:'Elektronik', c:['#1fb6c9','#6a2bb8'], q:['türkçe remix 2020','deep house remix','club mix','elektronik müzik'],
    w:['edm','electronic','elektronik','deep house','techno','club mix'], a:['remix'] },
  diger:{ n:'Diğer', c:['#4a5470','#1a1f2e'], q:['müzik hit şarkılar'], w:[], a:[] }
};
const GKEYS = Object.keys(GENRES).filter(k => k !== 'diger');
const rxOf = k => new RegExp('(^|[^a-z0-9])' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)');
for (const g of Object.values(GENRES)) g.rx = [...g.w.map(k => ({ r:rxOf(k), s:4 })), ...g.a.map(k => ({ r:rxOf(k), s:2 }))];
const TOPIC = { Pop_music:'pop', Hip_hop_music:'rap', Rock_music:'rock', Electronic_music:'elektronik', Folk_music:'halk' };

function detectGenre(x) {
  const hay = fold([x.title, (x.tags || []).join(' '), x.channel, String(x.desc || '').slice(0, 300)].join(' | '));
  const sc = {};
  for (const [k, g] of Object.entries(GENRES)) { let s = 0; for (const r of g.rx) if (r.r.test(hay)) s += r.s; sc[k] = s; }
  for (const u of x.topics || []) { const m = TOPIC[String(u).split('/').pop()]; if (m) sc[m] = (sc[m] || 0) + 3; }
  let best = 'diger', bs = 1.9;
  for (const k in sc) if (sc[k] > bs) { bs = sc[k]; best = k; }
  return best;
}

/* ---------- Durum ve kayıt ---------- */
const LS = 'bm-v2';
const S = { key:'', liked:[], lists:[], hist:[], seed:[], snooze:{}, gov:{}, searches:[], vol:80, shuffle:false, repeat:0, autoplay:true, reco:null, libTab:'liked', speed:1, accent:'amber', amoled:false, last:null, lyrOff:{} };
try {
  const raw = JSON.parse(localStorage.getItem(LS) || 'null');
  if (raw) Object.assign(S, raw);
  else { const old = JSON.parse(localStorage.getItem('benim-muzigim-v1') || 'null'); if (old) { S.key = old.key || ''; S.liked = old.liked || []; S.lists = old.playlists || []; } }
} catch (e) {}
let saveT = 0;
const save = () => { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(LS, JSON.stringify(S)); } catch (e) {} }, 250); };

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const decode = s => { const t = document.createElement('textarea'); t.innerHTML = s; return t.value; };
const fmt = s => { s = Math.max(0, Math.floor(s || 0)); const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const thumb = id => 'https://i.ytimg.com/vi/' + id + '/mqdefault.jpg';
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffled = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const clean = t => ({ id:t.id, title:t.title, channel:t.channel, dur:t.dur || 0, genre:gOf(t) });
const gOf = t => S.gov[t.id] || t.genre || (t.genre = detectGenre(t));
const artistOf = t => String(t.channel || '').replace(/\s*-\s*Topic$/i, '').replace(/VEVO$/i, '').replace(/\s*(official|resmi)\b.*$/i, '').trim() || 'Bilinmeyen';
const isLiked = id => S.liked.some(t => t.id === id);
const snoozed = id => (S.snooze[id] || 0) > Date.now();
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove('show'), 2600); }

/* ---------- Zevk analizi ---------- */
const bucketOf = h => h >= 5 && h < 11 ? 'Sabahları' : h >= 11 && h < 17 ? 'Öğleden sonra' : h >= 17 && h < 22 ? 'Akşamları' : 'Geceleri';
function profile({ days = 0, decay = true } = {}) {
  const now = Date.now(), G = {}, A = {}, T = {}, B = {};
  let total = 0, sec = 0;
  const add = (g, a, w) => { G[g] = (G[g] || 0) + w; A[a] = (A[a] || 0) + w; total += w; };
  for (const h of S.hist) {
    const age = (now - h.ts) / 864e5;
    if (days && age > days) continue;
    const w = (h.sec || 0) * (decay ? Math.pow(.5, age / 30) : 1);
    if (w <= 0) continue;
    add(gOf(h), artistOf(h), w); sec += h.sec || 0;
    const k = h.id; T[k] = T[k] || { t:h, w:0 }; T[k].w += h.sec || 0;
    const b = bucketOf(new Date(h.ts).getHours()); B[b] = B[b] || {}; B[b][gOf(h)] = (B[b][gOf(h)] || 0) + (h.sec || 0);
  }
  if (decay) {
    for (const t of S.liked) add(gOf(t), artistOf(t), 180);
    for (const l of S.lists) for (const t of l.tracks) add(gOf(t), artistOf(t), 60);
    for (const g of S.seed) { G[g] = (G[g] || 0) + 600; total += 600; }
  }
  const srt = o => Object.entries(o).sort((a, b) => b[1] - a[1]);
  return { genres:srt(G), artists:srt(A), tracks:Object.values(T).sort((a, b) => b.w - a.w), buckets:B, total, sec };
}

/* ---------- YouTube Data API ---------- */
const QC = new Map();
const parseDur = iso => { const m = /PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/.exec(iso || ''); return m ? (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0; };
const extractId = s => { const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || (/^[\w-]{11}$/.test(s.trim()) ? [0, s.trim()] : null); return m ? m[1] : null; };
async function api(path, params) {
  const u = new URL('https://www.googleapis.com/youtube/v3/' + path);
  Object.entries({ ...params, key:S.key }).forEach(([k, v]) => u.searchParams.set(k, v));
  const r = await fetch(u), j = await r.json();
  if (j.error) {
    const reason = j.error.errors && j.error.errors[0] && j.error.errors[0].reason;
    const e = new Error(reason === 'quotaExceeded' ? 'Günlük YouTube kotası doldu. Yarın tekrar dene.' : /keyInvalid|badRequest/.test(reason || '') ? 'API anahtarı geçersiz görünüyor. Ayarlar bölümünden kontrol et.' : 'YouTube hatası: ' + j.error.message);
    e.quota = reason === 'quotaExceeded'; throw e;
  }
  return j;
}
async function apiVideos(ids) {
  if (!ids.length) return [];
  const j = await api('videos', { part:'snippet,contentDetails,topicDetails', id:ids.join(',') });
  const m = {}; (j.items || []).forEach(v => m[v.id] = v);
  return ids.filter(id => m[id]).map(id => {
    const v = m[id], s = v.snippet;
    const t = { id, title:decode(s.title), channel:decode(s.channelTitle), dur:parseDur(v.contentDetails && v.contentDetails.duration) };
    t.genre = detectGenre({ title:t.title, channel:t.channel, tags:s.tags, desc:s.description, topics:v.topicDetails && v.topicDetails.topicCategories });
    return t;
  });
}
async function apiSearch(q, n = 20, maxDur = 0) {
  const ck = q + '|' + n, c = QC.get(ck);
  let items;
  if (c && Date.now() - c.ts < 18e5) items = c.items;
  else {
    const j = await api('search', { part:'snippet', type:'video', videoCategoryId:'10', videoEmbeddable:'true', maxResults:n, q, regionCode:'TR' });
    items = await apiVideos((j.items || []).map(i => i.id.videoId).filter(Boolean));
    QC.set(ck, { ts:Date.now(), items });
  }
  return maxDur ? items.filter(t => !t.dur || t.dur <= maxDur) : items;
}

/* ---------- Öneri motoru ---------- */
const heard = new Set();
const refreshHeard = () => { heard.clear(); S.hist.forEach(h => { if ((h.sec || 0) >= 90) heard.add(h.id); }); };
const okRec = t => !snoozed(t.id) && !heard.has(t.id);

async function buildReco(force) {
  if (!S.key) return;
  if (!force && S.reco && Date.now() - S.reco.ts < 8 * 36e5) return;
  refreshHeard();
  const p = profile(), gs = p.genres.filter(x => x[0] !== 'diger').slice(0, 3).map(x => x[0]), as = p.artists.filter(x => x[0] !== 'Bilinmeyen').slice(0, 2).map(x => x[0]);
  if (!gs.length && !as.length) return;
  const focus = S.focus && gs.includes(S.focus) ? [S.focus] : gs.slice(0, 2);
  const jobs = [];
  as.forEach(a => jobs.push({ title:a + ' sevenlere', sub:'En çok dinlediğin sanatçıya göre', q:a + ' şarkıları' }));
  focus.forEach(g => jobs.push({ title:GENRES[g].n + ' karışımı', sub:'Dinleme alışkanlıklarına göre', q:pick(GENRES[g].q), g }));
  const res = await Promise.allSettled(jobs.map(j => apiSearch(j.q, 20, 720)));
  const seen = new Set(), sections = []; let err = '';
  res.forEach((r, i) => {
    if (r.status !== 'fulfilled') { err = r.reason.message; return; }
    const items = r.value.filter(t => okRec(t) && !seen.has(t.id)).slice(0, 12);
    items.forEach(t => seen.add(t.id));
    if (items.length) sections.push({ title:jobs[i].title, sub:jobs[i].sub, g:jobs[i].g, items:items.map(clean) });
  });
  S.reco = { ts:Date.now(), sections, err }; save();
}

/* ---------- Oynatıcı ---------- */
let queue = [], qi = -1, playing = false, ready = false, pendingId = null, player = null, curEntry = null, sheetOpen = false, radioBusy = false, sleep = { at:0, end:false }, errRun = 0, resumeInfo = null;
const cur = () => queue[qi];
const tag = document.createElement('script'); tag.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(tag);
setTimeout(() => { if (!ready) toast('YouTube oynatıcısı yüklenemedi. İnternet bağlantını kontrol et.'); }, 9000);
window.onYouTubeIframeAPIReady = () => {
  player = new YT.Player('yt', {
    width:'100%', height:'100%',
    playerVars:{ playsinline:1, controls:0, rel:0, modestbranding:1, fs:0, origin:location.origin },
    events:{
      onReady:() => { ready = true; player.setVolume(S.vol); if (pendingId) { player.loadVideoById(pendingId); pendingId = null; } else if (resumeInfo) { player.cueVideoById({ videoId:resumeInfo.id, startSeconds:resumeInfo.pos }); resumeInfo = null; } },
      onStateChange:onState,
      onError:e => { errRun++; if (errRun > 4) { errRun = 0; return toast('Üst üste çok video açılamadı, durdum.'); } toast(e.data === 101 || e.data === 150 ? 'Bu video gömülü oynatmaya izin vermiyor, sonrakine geçiliyor.' : 'Video oynatılamadı, sonrakine geçiliyor.'); setTimeout(() => next(true), 900); }
    }
  });
};
function onState(e) {
  playing = e.data === YT.PlayerState.PLAYING;
  paintPlay();
  if (playing) { errRun = 0; if (cur() && (!curEntry || curEntry.id !== cur().id)) startEntry(cur()); if (player.getPlaybackRate && player.getPlaybackRate() !== S.speed) player.setPlaybackRate(S.speed); }
  const c = cur();
  if ((e.data === YT.PlayerState.PLAYING) && c && c.loading) {
    const d = player.getVideoData && player.getVideoData();
    if (d && d.video_id === c.id && d.title) { c.title = d.title; c.channel = d.author || ''; c.genre = detectGenre(c); c.loading = false; if (curEntry) Object.assign(curEntry, { title:c.title, channel:c.channel, genre:c.genre }); paintNow(); save(); }
  }
  if (e.data === YT.PlayerState.ENDED) {
    if (sleep.end) { sleep = { at:0, end:false }; paintSleep(); toast('Uyku zamanlayıcısı: müzik durdu.'); return; }
    next(true);
  }
  if ('mediaSession' in navigator) navigator.mediaSession.playbackState = playing ? 'playing' : 'paused';
  bridge(); if (!playing) saveLast();
}
function paintPlay() {
  const h = ico(playing ? 'pause' : 'play');
  $('#mPlay').innerHTML = h; $('#sPlay').innerHTML = h;
}
async function playList(list, i) { queue = list.map(t => ({ ...t })); await playIndex(i); }
async function playIndex(i) {
  if (i < 0 || i >= queue.length) return;
  qi = i; const t = cur();
  if (ready) player.loadVideoById(t.id); else pendingId = t.id;
  startEntry(t);
  $('#mini').classList.remove('hidden'); $('#vbox').classList.remove('off');
  paintNow(); placeVbox();
  if ('mediaSession' in navigator) navigator.mediaSession.metadata = new MediaMetadata({ title:t.title, artist:t.channel, artwork:[{ src:thumb(t.id), sizes:'320x180', type:'image/jpeg' }] });
  if (S.autoplay && queue.length - qi - 1 < 2) ensureAutos();
  if ($('#qpanel').classList.contains('open')) renderQueue();
  if ($('#lpanel').classList.contains('open')) openLyrics();
}
function next(auto) {
  if (!queue.length) return;
  if (auto && S.repeat === 2) { player.seekTo(0); player.playVideo(); return; }
  if (S.shuffle && queue.length > 2) { let n; do { n = Math.floor(Math.random() * queue.length); } while (n === qi); return playIndex(n); }
  if (qi + 1 < queue.length) return playIndex(qi + 1);
  if (S.repeat === 1 || !auto) return playIndex(0);
  if (S.autoplay) return ensureAutos().then(() => { if (qi + 1 < queue.length) playIndex(qi + 1); else { playing = false; paintPlay(); } });
  playing = false; paintPlay();
}
function prev() {
  if (!queue.length) return;
  if (ready && player.getCurrentTime() > 4) return player.seekTo(0);
  playIndex(qi > 0 ? qi - 1 : queue.length - 1);
}
function toggle() { if (!ready || qi < 0) return; playing ? player.pauseVideo() : player.playVideo(); }

/* Sıra bitince öneri akışı (radyo): türe ve sanatçıya göre */
async function radioItems(t, n = 15) {
  const g = gOf(t), a = artistOf(t);
  const inQ = new Set(queue.map(x => x.id)); refreshHeard();
  let out = [];
  if (S.key) {
    try {
      const qs = [a + ' ' + (g !== 'diger' ? GENRES[g].n : 'şarkıları')];
      if (g !== 'diger') qs.push(pick(GENRES[g].q));
      const res = await Promise.allSettled(qs.map(q => apiSearch(q, 20, 720)));
      res.forEach(r => { if (r.status === 'fulfilled') out.push(...r.value); });
    } catch (e) {}
  }
  if (out.length < 4) out.push(...similarLocal(t));
  const seen = new Set();
  return shuffled(out).filter(x => !inQ.has(x.id) && !snoozed(x.id) && !seen.has(x.id) && (seen.add(x.id), true)).slice(0, n).map(x => ({ ...clean(x), auto:true }));
}
function similarLocal(t) {
  const g = gOf(t), a = artistOf(t), m = new Map();
  [...S.liked, ...S.hist].forEach(x => { if (x.id !== t.id && (gOf(x) === g || artistOf(x) === a)) m.set(x.id, x); });
  return [...m.values()];
}
async function ensureAutos() {
  if (radioBusy || !cur()) return;
  if (queue.slice(qi + 1).some(x => x.auto)) return;
  radioBusy = true;
  try { const items = await radioItems(cur()); queue.push(...items); if ($('#qpanel').classList.contains('open')) renderQueue(); } finally { radioBusy = false; }
}
async function startRadio(t) {
  toast('Radyo hazırlanıyor…');
  const items = await radioItems(t, 25);
  if (!items.length) return toast('Benzer şarkı bulunamadı. API anahtarı ekleyip biraz daha dinle.');
  queue = [{ ...clean(t) }, ...items]; await playIndex(0); toast('Radyo başladı: ' + (gOf(t) !== 'diger' ? GENRES[gOf(t)].n : artistOf(t)));
}
function qInsertNext(t) { if (qi < 0) return playList([t], 0); queue.splice(qi + 1, 0, { ...clean(t) }); toast('Sıradaki şarkı olarak eklendi.'); }
function qAdd(t) {
  if (qi < 0) return playList([t], 0);
  let i = queue.findIndex((x, k) => k > qi && x.auto); if (i < 0) i = queue.length;
  queue.splice(i, 0, { ...clean(t) }); toast('Kuyruğa eklendi.');
}

/* Uyku zamanlayıcısı */
function paintSleep() {
  const on = sleep.at || sleep.end;
  $('#bSleep').classList.toggle('on', !!on);
  $('#sleepLbl').textContent = sleep.end ? 'Şarkı sonu' : sleep.at ? Math.max(1, Math.ceil((sleep.at - Date.now()) / 6e4)) + ' dk' : 'Uyku';
}
function sleepDialog() {
  openDlg('<h3>Uyku zamanlayıcısı</h3><p class="note" style="margin-bottom:6px">Süre dolunca müzik durur.</p>' +
    [15, 30, 45, 60].map(m => `<button class="opt" data-a="sleep-set" data-m="${m}">${m} dakika sonra</button>`).join('') +
    '<button class="opt" data-a="sleep-set" data-m="end">Bu şarkı bitince</button>' + (sleep.at || sleep.end ? '<button class="opt" data-a="sleep-set" data-m="off" style="color:var(--danger)">Zamanlayıcıyı kapat</button>' : ''));
}

/* Saniyelik iş: ilerleme, dinleme süresi, uyku */
let acc = 0;
setInterval(() => {
  if (sleep.at && Date.now() >= sleep.at) { sleep = { at:0, end:false }; if (ready && playing) player.pauseVideo(); paintSleep(); toast('Uyku zamanlayıcısı: iyi geceler!'); }
  if (sleep.at) paintSleep();
  if (!ready || !player.getDuration) return;
  const d = player.getDuration() || 0, t = player.getCurrentTime() || 0;
  if (playing && curEntry) { curEntry.sec += .5; acc += .5; if (acc >= 15) { acc = 0; save(); } }
  const v = d ? t / d : 0;
  $('#mprog').style.width = (v * 100) + '%';
  tickLyrics(t); if (playing && (lastSaveAt += .5) >= 10) { lastSaveAt = 0; saveLast(t); }
  if (sheetOpen) { $('#tc').textContent = fmt(t); $('#td').textContent = fmt(d); if (!seekDrag) $('#seek').value = Math.round(v * 1000); }
  if ('mediaSession' in navigator && d && navigator.mediaSession.setPositionState) { try { navigator.mediaSession.setPositionState({ duration:d, position:Math.min(t, d), playbackRate:1 }); } catch (e) {} }
}, 500);
let seekDrag = false;

/* ---------- Dinamik arka plan ---------- */
const hsl = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); };
const hexHue = hex => { const r = parseInt(hex.slice(1, 3), 16) / 255, g = parseInt(hex.slice(3, 5), 16) / 255, b = parseInt(hex.slice(5, 7), 16) / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn; if (!d) return 0; const h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; return (h * 60 + 360) % 360; };
function setTheme(c1, c2) { const r = document.documentElement.style; r.setProperty('--c1', c1); r.setProperty('--c2', c2); $('meta[name=theme-color]').content = '#0c0e13'; }
function genreTheme(g, id) {
  const [a, b] = GENRES[g].c; let sh = 0;
  if (id) { let h = 0; for (const ch of id) h = (h * 31 + ch.charCodeAt(0)) >>> 0; sh = (h % 25) - 12; }
  setTheme(hsl((hexHue(a) + sh + 360) % 360, 58, 30), hsl((hexHue(b) + sh + 360) % 360, 48, 17));
}
function extractColor(id) {
  return new Promise(res => {
    const im = new Image(); im.crossOrigin = 'anonymous';
    im.onload = () => {
      try {
        const c = document.createElement('canvas'); c.width = 16; c.height = 9;
        const x = c.getContext('2d'); x.drawImage(im, 0, 0, 16, 9);
        const d = x.getImageData(0, 0, 16, 9).data; let sx = 0, sy = 0, sw = 0, ss = 0;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, s = mx === mn ? 0 : (mx - mn) / (1 - Math.abs(2 * l - 1));
          const w = s * (1 - Math.abs(l - .5) * 1.7); if (w <= 0) continue;
          const h = mx === mn ? 0 : (mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4) * 60;
          sx += Math.cos(h * Math.PI / 180) * w; sy += Math.sin(h * Math.PI / 180) * w; sw += w; ss += s * w;
        }
        if (sw < .5) return res(null);
        res({ h:(Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360, s:Math.min(80, Math.max(45, ss / sw * 100)) });
      } catch (e) { res(null); }
    };
    im.onerror = () => res(null); im.src = thumb(id);
  });
}
async function themeFor(t) {
  const id = t && t.id, g = t ? gOf(t) : topGenre();
  genreTheme(g, id);
  if (!t) return;
  const col = await extractColor(id);
  if (col && cur() && cur().id === id) setTheme(hsl(col.h, col.s, 30), hsl((col.h + 35) % 360, col.s * .8, 17));
}
const topGenre = () => { const p = profile(); const g = p.genres.find(x => x[0] !== 'diger'); return g ? g[0] : 'diger'; };

/* ---------- Ekranı boyama ---------- */
function paintNow() {
  const t = cur(); if (!t) return;
  const g = gOf(t);
  $('#mT').textContent = t.title; $('#mC').textContent = t.channel;
  $('#sT').textContent = t.title; $('#sC').textContent = t.channel;
  $('#sGenre').innerHTML = `<span class="dot" style="background:${GENRES[g].c[0]}"></span>${GENRES[g].n}`;
  $('#sbgImg').src = thumb(t.id);
  const lk = isLiked(t.id);
  ['#mLike', '#sLike'].forEach(s => { $(s).classList.toggle('liked', lk); $(s).innerHTML = ico('heart'); });
  $('#bShuf').classList.toggle('on', S.shuffle); $('#bRep').classList.toggle('on', S.repeat > 0);
  document.title = t.title + ' · Benim Müziğim';
  paintSpeed(); bridge();
  themeFor(t);
}
function placeVbox() {
  const v = $('#vbox'), slot = $(sheetOpen ? '#sheetSlot' : '#miniSlot'); if (!slot) return;
  const r = slot.getBoundingClientRect();
  Object.assign(v.style, { left:r.left + 'px', top:r.top + 'px', width:r.width + 'px', height:r.height + 'px' });
  v.classList.toggle('sheet', sheetOpen);
}
addEventListener('resize', placeVbox);
function openSheet() {
  if (!cur()) return; sheetOpen = true; $('#sheet').classList.add('open'); history.pushState({ sheet:1 }, ''); paintNow();
  requestAnimationFrame(() => requestAnimationFrame(placeVbox));
}
function hideSheet() { sheetOpen = false; $('#sheet').classList.remove('open'); $('#qpanel').classList.remove('open'); $('#lpanel').classList.remove('open'); placeVbox(); }
function closeSheet() { if (history.state && history.state.sheet) history.back(); else hideSheet(); }
addEventListener('popstate', () => { if (sheetOpen) hideSheet(); });

/* ---------- Pencere ---------- */
function openDlg(html) { const d = $('#dlg'); d.innerHTML = html; if (!d.open) d.showModal(); return d; }
$('#dlg').addEventListener('click', e => { if (e.target === $('#dlg')) $('#dlg').close(); });
function askName(title, val, cb, allowEmpty) {
  const d = openDlg(`<h3>${esc(title)}</h3><form id="nf" class="field" style="margin-top:12px"><input id="nm" value="${esc(val || '')}" aria-label="Ad" autocomplete="off"><button class="btn">Tamam</button></form>`);
  $('#nm').focus(); $('#nm').select();
  $('#nf').onsubmit = e => { e.preventDefault(); const v = $('#nm').value.trim(); if (v || allowEmpty) { d.close(); cb(v); } };
}

/* ---------- Liste yardımcıları ---------- */
let L = {};
const tracksOf = l => L[l] || [];
function row(t, l, i, o = {}) {
  const c = cur(), g = gOf(t);
  return `<div class="row ${c && c.id === t.id && l !== 'queue' ? 'now' : ''}">
    <button class="go" data-a="play" data-l="${l}" data-i="${i}"><img class="cov" src="${thumb(t.id)}" alt="" loading="lazy"><span class="tx"><span class="t" style="display:block">${esc(t.title)}</span><span class="c" style="display:block"><span class="dot" style="background:${GENRES[g].c[0]}"></span>${esc(t.channel)}${t.dur ? ' · ' + fmt(t.dur) : ''}</span></span></button>
    <button class="ic ${isLiked(t.id) ? 'liked' : ''}" data-a="like" data-l="${l}" data-i="${i}" aria-label="Beğen">${ico('heart')}</button>
    <button class="ic" data-a="menu" data-l="${l}" data-i="${i}" aria-label="Daha fazla">${ico('more')}</button></div>`;
}
const rows = (list, l, empty) => { L[l] = list; return list.length ? list.map((t, i) => row(t, l, i)).join('') : `<div class="empty">${empty || 'Burada henüz bir şey yok.'}</div>`; };
function cards(list, l) {
  L[l] = list;
  return '<div class="hs">' + list.map((t, i) => `<button class="card" data-a="play" data-l="${l}" data-i="${i}"><img src="${thumb(t.id)}" alt="" loading="lazy"><div class="t">${esc(t.title)}</div><div class="c">${esc(t.channel)}</div></button>`).join('') + '</div>';
}

/* ---------- Görünümler ---------- */
let view = 'home', viewArg = null, searchRes = [], searchErr = '', lastQ = '', searching = false, recoBusy = false;

function greet() { const h = new Date().getHours(); return h < 5 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar'; }
function vHome() {
  refreshHeard();
  const p = profile(), uniq = []; const seen = new Set();
  S.hist.forEach(h => { if (!seen.has(h.id) && (h.sec || 0) >= 20) { seen.add(h.id); uniq.push(h); } });
  let h = `<h1>${greet()}</h1><div class="sub">${new Date().toLocaleDateString('tr-TR', { weekday:'long', day:'numeric', month:'long' })}</div>`;
  if (!S.hist.length && !S.seed.length) {
    h += `<div class="glass" style="margin-top:18px"><h2 style="margin-top:0">Hangi türleri seversin?</h2><div class="note" style="margin-bottom:12px">Önerileri ilk günden kişiselleştirmek için birkaç tür seç. Sonra dinledikçe kendi öğrenir.</div><div class="chips" id="seedchips">${GKEYS.map(k => `<button class="chip ${S.seedTmp && S.seedTmp.includes(k) ? 'on' : ''}" data-a="seed" data-g="${k}">${GENRES[k].n}</button>`).join('')}</div><div class="btns"><button class="btn" data-a="seedgo">Başla</button></div></div>`;
  }
  const qa = [{ b:ico('heart'), n:'Beğendiklerim', a:'lib', t:'liked' }, ...S.lists.slice(0, 5).map(l => ({ b:esc((l.name || '?')[0].toUpperCase()), n:esc(l.name), a:'pl', id:l.id }))];
  if (S.liked.length || S.lists.length) h += '<div class="grid2" style="margin-top:18px">' + qa.map(q => `<button class="quick" data-a="${q.a === 'lib' ? 'tabgo' : 'pl-open'}" data-t="${q.t || ''}" data-id="${q.id || ''}"><b>${q.b}</b><span>${q.n}</span></button>`).join('') + '</div>';
  if (uniq.length) h += `<div class="secH"><h2>Tekrar dinle</h2></div>` + cards(uniq.slice(0, 12), 'recent');
  const gs = p.genres.filter(x => x[0] !== 'diger').slice(0, 4), tot = gs.reduce((a, x) => a + x[1], 0) || 1;
  if (gs.length) h += `<div class="glass" style="margin-top:22px"><div class="secH" style="margin:0 0 6px"><div><b>Zevk haritan</b><div class="sub">Dinlediklerine, beğendiklerine ve listelerine göre</div></div><button class="link" data-a="tabgo" data-t="stats">Ayrıntı</button></div>` +
    gs.map(([k, v]) => `<div class="brow"><div class="l"><span><span class="dot" style="background:${GENRES[k].c[0]}"></span>${GENRES[k].n}</span><span>%${Math.round(v / tot * 100)}</span></div><div class="bar"><i style="width:${Math.round(v / tot * 100)}%;background:${GENRES[k].c[0]}"></i></div></div>`).join('') + '</div>';
  if (gs.length) h += `<div class="secH"><h2>Bu türe odaklan</h2></div><div class="chips"><button class="chip ${!S.focus ? 'on' : ''}" data-a="focus" data-g="">Hepsi</button>${gs.map(([k]) => `<button class="chip ${S.focus === k ? 'on' : ''}" data-a="focus" data-g="${k}">${GENRES[k].n}</button>`).join('')}</div>`;
  if (S.key && (gs.length || S.reco)) {
    h += `<div class="secH"><h2>Sana özel</h2><button class="link" data-a="reco-refresh">${recoBusy ? 'Yükleniyor…' : 'Yenile'}</button></div>`;
    if (S.reco && S.reco.sections.length) S.reco.sections.forEach((s, k) => { h += `<div class="secH" style="margin:14px 0 6px"><div><b>${esc(s.title)}</b><div class="sub">${esc(s.sub)}</div></div></div>` + cards(s.items.filter(t => !snoozed(t.id)), 'reco' + k); });
    else if (recoBusy) h += '<div class="empty">Öneriler hazırlanıyor…</div>';
    else if (S.reco && S.reco.err) h += `<div class="err">${esc(S.reco.err)}</div>`;
    else h += '<div class="empty">Biraz müzik dinle, öneriler burada belirsin.</div>';
  } else if (!S.key) {
    const loc = similarPool(p);
    if (loc.length) h += '<div class="secH"><h2>Sevdiğin türlerden</h2></div>' + cards(loc, 'loc');
    h += `<div class="glass" style="margin-top:22px"><b>Arama ve yeni öneriler için API anahtarı ekle</b><div class="note" style="margin:4px 0 10px">Anahtar yokken sadece kendi kaydettiklerin ve YouTube bağlantısıyla çalabilirsin.</div><button class="btn sm" data-a="nav" data-v="settings">Ayarlara git</button></div>`;
  }
  return h;
}
function similarPool(p) {
  const top = p.genres.filter(x => x[0] !== 'diger').slice(0, 2).map(x => x[0]); if (!top.length) return [];
  const m = new Map(); [...S.liked, ...S.lists.flatMap(l => l.tracks)].forEach(t => { if (top.includes(gOf(t))) m.set(t.id, t); });
  return shuffled([...m.values()]).slice(0, 12);
}
function vSearch() {
  let h = `<h1>Keşfet</h1><form id="sf" class="field" style="margin-top:14px"><input id="q" type="search" placeholder="Şarkı, sanatçı ya da YouTube bağlantısı" value="${esc(lastQ)}" autocomplete="off" aria-label="Ara"><button class="btn">Ara</button></form><form id="mf" class="field" style="margin-top:10px"><input id="mood" placeholder="Ya da ruh halini yaz: yağmurlu gece slow arabesk" autocomplete="off" aria-label="Ruh halini yaz"><button class="btn ghost">Seçki</button></form>`;
  if (!S.key) h += '<div class="err">Aramak için Ayarlar bölümüne YouTube API anahtarı ekle. Bağlantı yapıştırarak çalmak anahtarsız da olur.</div>';
  if (searchErr) h += `<div class="err">${esc(searchErr)}</div>`;
  if (searching) return h + '<div class="empty">Aranıyor…</div>';
  if (searchRes.length) return h + `<div class="secH"><h2>Sonuçlar</h2><button class="link" data-a="save-search">Liste yap</button></div>` + rows(searchRes, 'search');
  h += `<h2>Ne dinlemek istersin?</h2><div class="note" style="margin-top:6px">Ruh halini ya da isteğini yaz. Birkaç aramayı birleştirip sana özel bir seçki çıkarırım (yaklaşık 300 kota birimi). Beğenirsen “Liste yap” ile kaydedersin.</div>`;
  if (S.searches.length) h += '<h2>Son aramalar</h2><div class="chips">' + S.searches.slice(0, 8).map(q => `<button class="chip" data-a="re-search" data-q="${esc(q)}">${esc(q)}</button>`).join('') + '</div>';
  h += '<h2>Türlere göz at</h2><div class="grid2">' + GKEYS.map(k => `<button class="tile" data-a="browse" data-g="${k}" style="background:linear-gradient(135deg,${GENRES[k].c[0]},${GENRES[k].c[1]})">${GENRES[k].n}</button>`).join('') + '</div>';
  return h;
}
function vLib() {
  const tabs = [['liked', 'Beğendiklerim'], ['lists', 'Listeler'], ['hist', 'Geçmiş'], ['stats', 'Zevk analizi']];
  let h = `<h1>Kitaplık</h1><div class="tabs">${tabs.map(([k, n]) => `<button class="chip ${S.libTab === k ? 'on' : ''}" data-a="tabgo" data-t="${k}">${n}</button>`).join('')}</div>`;
  if (S.libTab === 'liked') h += (S.liked.length ? '<div class="btns"><button class="btn sm" data-a="playall" data-l="liked">Hepsini çal</button><button class="btn sm ghost" data-a="shufall" data-l="liked">Karıştır</button></div>' : '') + rows(S.liked, 'liked', 'Kalp simgesiyle beğendiğin şarkılar burada toplanır.');
  if (S.libTab === 'lists') h += vLists();
  if (S.libTab === 'hist') { const seen = new Set(), u = []; S.hist.forEach(x => { if (!seen.has(x.id)) { seen.add(x.id); u.push(x); } }); h += rows(u.slice(0, 80), 'hist', 'Dinlediğin şarkılar burada görünür.'); }
  if (S.libTab === 'stats') h += vStats();
  return h;
}
function vStats() {
  const p = profile({ days:28, decay:false });
  if (p.sec < 60) return '<div class="empty">Henüz yeterli veri yok. Biraz müzik dinledikçe burada zevk analizin oluşur.</div>';
  const gt = p.genres.reduce((a, x) => a + x[1], 0) || 1, mins = Math.round(p.sec / 60);
  let h = `<div class="sub" style="margin-bottom:10px">Son 4 haftanın dinleme etkinliği</div><div class="stat3"><div class="glass"><div class="num">${mins >= 120 ? Math.round(mins / 6) / 10 : mins}</div><div class="sub">${mins >= 120 ? 'saat' : 'dakika'}</div></div><div class="glass"><div class="num">${new Set(S.hist.filter(x => Date.now() - x.ts < 28 * 864e5 && x.sec >= 20).map(x => x.id)).size}</div><div class="sub">farklı şarkı</div></div><div class="glass"><div class="num">${p.artists.length}</div><div class="sub">sanatçı</div></div></div>`;
  h += '<h2>Türlere göre</h2>' + p.genres.slice(0, 6).map(([k, v]) => `<div class="brow"><div class="l"><span><span class="dot" style="background:${GENRES[k].c[0]}"></span>${GENRES[k].n}</span><span>${Math.round(v / 60)} dk · %${Math.round(v / gt * 100)}</span></div><div class="bar"><i style="width:${Math.round(v / gt * 100)}%;background:${GENRES[k].c[0]}"></i></div></div>`).join('');
  h += '<h2>En çok dinlediğin sanatçılar</h2>' + p.artists.slice(0, 5).map(([a, v], i) => `<div class="row"><b style="width:22px;color:var(--muted)">${i + 1}</b><span class="tx"><span class="t" style="display:block">${esc(a)}</span><span class="c" style="display:block">${Math.round(v / 60)} dk</span></span></div>`).join('');
  const ins = ['Sabahları', 'Öğleden sonra', 'Akşamları', 'Geceleri'].map(b => { const o = p.buckets[b]; if (!o) return ''; const top = Object.entries(o).sort((x, y) => y[1] - x[1])[0]; return top && top[1] > 60 ? `<div class="row" style="padding:5px 0"><span><b>${b}</b> çoğunlukla <span class="dot" style="background:${GENRES[top[0]].c[0]}"></span>${GENRES[top[0]].n} dinliyorsun.</span></div>` : ''; }).join('');
  if (ins) h += '<h2>Günün saatlerine göre</h2><div class="glass">' + ins + '</div>';
  L.tops = p.tracks.slice(0, 10).map(x => x.t);
  h += '<h2>En çok dinlediğin şarkılar</h2>' + L.tops.map((t, i) => row(t, 'tops', i)).join('');
  return h;
}
function vPlaylist() {
  const p = S.lists.find(x => x.id === viewArg); if (!p) { view = 'lib'; return vLib(); }
  const sort = p.sort || '';
  const list = sort === 'az' ? [...p.tracks].sort((a, b) => a.title.localeCompare(b.title, 'tr')) : sort === 'genre' ? [...p.tracks].sort((a, b) => gOf(a).localeCompare(gOf(b))) : p.tracks;
  L.pl = list;
  return `<button class="link" data-a="nav" data-v="lib">‹ Kitaplık</button><h1 style="margin-top:6px">${esc(p.name)}</h1><div class="sub">${p.tracks.length} şarkı</div>
  <div class="btns">${p.tracks.length ? '<button class="btn sm" data-a="playall" data-l="pl">Hepsini çal</button><button class="btn sm ghost" data-a="shufall" data-l="pl">Karıştır</button>' : ''}<button class="btn sm ghost" data-a="pl-sort">Sırala</button><button class="btn sm ghost" data-a="pl-rename">Ad</button><button class="btn sm ghost" data-a="pl-folder">Klasör</button><button class="btn sm ghost" data-a="pl-del">Sil</button></div>` +
    (list.length ? list.map((t, i) => row(t, 'pl', i)).join('') : '<div class="empty">Liste boş. Bir şarkının ⋮ menüsünden buraya ekleyebilirsin.</div>');
}
function vSettings() {
  return `<h1>Ayarlar</h1>
  <h2>YouTube API anahtarı</h2><div class="note">Arama ve öneriler için gerekli. Ücretsiz kota günde yaklaşık 100 aramadır; öneriler önbelleğe alınır.</div>
  <ol class="note" style="padding-left:20px;margin:8px 0"><li><a style="color:var(--accent)" href="https://console.cloud.google.com/apis/library/youtube.googleapis.com" target="_blank" rel="noopener">Google Cloud</a>’da proje aç, “YouTube Data API v3”ü etkinleştir.</li><li>Kimlik bilgilerinden API anahtarı oluştur.</li><li>Buraya yapıştır.</li></ol>
  <div class="field"><input id="key" type="password" placeholder="AIza..." value="${esc(S.key)}" aria-label="API anahtarı"><button class="btn" data-a="savekey">Kaydet</button></div>
  <div class="note" style="margin-top:6px">Güvenlik için anahtarı Google Cloud'da yalnızca “YouTube Data API v3” ve bu sitenin adresiyle sınırlamanı öneririm.</div>
  <h2>Görünüm</h2>
  <div class="note">Vurgu rengi</div><div class="swrow">${Object.keys(ACCENTS).map(k => `<button class="swatch ${S.accent === k ? 'on' : ''}" data-a="accent" data-k="${k}" style="background:${ACCENTS[k][0]}" aria-label="${k}"></button>`).join('')}</div>
  <div class="tog"><div><b>Saf siyah (AMOLED)</b><div class="note">Arka planı koyulaştırır, pil tasarrufu sağlar.</div></div><button class="sw ${S.amoled ? 'on' : ''}" data-a="amoled" role="switch" aria-checked="${!!S.amoled}" aria-label="Saf siyah tema"></button></div>
  <h2>Çalma</h2>
  <div class="tog"><div><b>Otomatik öneri akışı</b><div class="note">Sıra bitince benzer şarkılar kendiliğinden çalar.</div></div><button class="sw ${S.autoplay ? 'on' : ''}" data-a="autoplay" role="switch" aria-checked="${S.autoplay}" aria-label="Otomatik öneri akışı"></button></div>
  <h2>Veri</h2><div class="btns"><button class="btn ghost sm" data-a="export">Yedeği kopyala</button><button class="btn ghost sm" data-a="import">Yedekten yükle</button></div>
  <div class="btns"><button class="btn ghost sm" data-a="reset-taste">Zevk verisini sıfırla</button><button class="btn ghost sm" data-a="clear-snooze">Gizlenenleri geri getir</button></div>
  <div class="note">Her şey bu cihazdaki tarayıcıda saklanır. API anahtarın yedeğe girmez.</div>
  <h2>Kurulum</h2><div class="note">Chrome menüsünden “Ana ekrana ekle” ya da “Uygulamayı yükle” ile uygulama gibi açabilirsin.</div>`;
}
function render(keepFocus) {
  L = {}; $$('#nav button').forEach(b => b.classList.toggle('on', b.dataset.v === (view === 'pl' || view === 'sm' ? 'lib' : view)));
  const html = view === 'home' ? vHome() : view === 'search' ? vSearch() : view === 'lib' ? vLib() : view === 'pl' ? vPlaylist() : view === 'sm' ? vSmart() : vSettings();
  const sy = scrollY; $('#main').innerHTML = html; if (keepFocus) scrollTo(0, sy);
}
function go(v, arg) { view = v; viewArg = arg || null; render(); scrollTo(0, 0); if (v === 'home') homeLoad(); }
async function homeLoad() {
  if (!S.key || recoBusy) return;
  if (S.reco && Date.now() - S.reco.ts < 8 * 36e5) return;
  recoBusy = true; await buildReco(); recoBusy = false; if (view === 'home') render(true);
}

/* ---------- Arama ---------- */
async function doSearch(q) {
  q = q.trim(); if (!q) return;
  const lid = (q.match(/[?&]list=([\w-]{10,})/) || [])[1];
  if (lid && (/\/playlist/.test(q) || !extractId(q))) {
    if (!S.key) { lastQ = q; searchErr = 'YouTube listesini içe aktarmak için API anahtarı gerekli.'; return render(); }
    return importPlaylist(lid);
  }
  const id = extractId(q);
  if (id) {
    if (S.key) { try { const t = (await apiVideos([id]))[0]; if (t) return playList([t], 0); } catch (e) {} }
    return playList([{ id, title:'Yükleniyor…', channel:'', dur:0, loading:true }], 0);
  }
  lastQ = q; searchErr = ''; searchRes = [];
  if (!S.key) { searchErr = 'Aramak için önce Ayarlar bölümüne API anahtarını gir.'; return render(); }
  S.searches = [q, ...S.searches.filter(x => x !== q)].slice(0, 10); save();
  searching = true; render();
  try { searchRes = await apiSearch(q, 25); if (!searchRes.length) searchErr = 'Sonuç bulunamadı.'; } catch (e) { searchErr = e.message; }
  searching = false; render();
}

/* ---------- Dinleme kaydı, kaldığın yerden devam, Android köprüsü ---------- */
let lastSaveAt = 0;
function startEntry(t) {
  curEntry = { id:t.id, title:t.title, channel:t.channel, dur:t.dur || 0, genre:gOf(t), ts:Date.now(), sec:0 };
  S.hist.unshift(curEntry); if (S.hist.length > 1000) S.hist.length = 1000; save();
}
function bridge() {
  try { const t = cur(); if (window.AndroidBridge && t) window.AndroidBridge.nowPlaying(String(t.title || ''), String(t.channel || ''), !!playing); } catch (e) {}
}
window.__ctl = c => { if (c === 'toggle') toggle(); else if (c === 'play' && !playing) toggle(); else if (c === 'pause' && playing) toggle(); else if (c === 'next') next(); else if (c === 'prev') prev(); };
function saveLast(pos) {
  if (!cur()) return;
  const st = Math.max(0, qi - 3), q = queue.slice(st, st + 40).map(t => ({ id:t.id, title:t.title, channel:t.channel, dur:t.dur || 0, genre:gOf(t), auto:!!t.auto }));
  S.last = { q, i:qi - st, pos:Math.floor(pos != null ? pos : (ready && player.getCurrentTime ? player.getCurrentTime() : 0)) }; save();
}
function restoreLast() {
  const l = S.last; if (!l || !l.q || !l.q.length) return;
  queue = l.q.map(t => ({ ...t })); qi = Math.min(Math.max(l.i, 0), queue.length - 1);
  resumeInfo = { id:cur().id, pos:l.pos || 0 };
  $('#mini').classList.remove('hidden'); $('#vbox').classList.remove('off');
  paintNow();
}
function paintSpeed() { const e = $('#speedLbl'); if (e) e.textContent = S.speed + 'x'; const b = $('#bSpeed'); if (b) b.classList.toggle('on', S.speed !== 1); }

/* ---------- Görünüm ---------- */
const ACCENTS = { amber:['#f5a524', '#1a1204'], coral:['#ff6b4a', '#1f0a05'], green:['#3ddc84', '#04180c'], blue:['#4aa3ff', '#04121f'], pink:['#ff5fa2', '#1f0510'] };
function applyLook() {
  const a = ACCENTS[S.accent] || ACCENTS.amber, r = document.documentElement.style;
  r.setProperty('--accent', a[0]); r.setProperty('--accent-ink', a[1]);
  document.body.classList.toggle('amoled', !!S.amoled);
}

/* ---------- Şarkı sözleri (LRCLIB topluluk verisi, eşzamanlı) ---------- */
const LY = new Map(); let lyr = null, lyrIdx = -1, lyrToken = 0;
function guessArtistTitle(t) {
  let title = String(t.title || ''), artist = artistOf(t);
  const m = title.split(/\s[-–—|]\s/);
  if (m.length >= 2) { artist = m[0]; title = m.slice(1).join(' '); }
  title = title.replace(/\([^)]*\)|\[[^\]]*\]/g, ' ').replace(/\b(official|resmi|video|klip|lyrics?|lyric video|audio|hd|4k|remastered|music video)\b/gi, ' ').replace(/\s+/g, ' ').trim();
  return { title, artist:artist.replace(/\s*-\s*topic$/i, '').trim() };
}
function parseLrc(s) {
  const out = [];
  for (const ln of String(s || '').split('\n')) {
    const tags = ln.match(/\[\d+:\d+(?:\.\d+)?\]/g); if (!tags) continue;
    const text = ln.replace(/\[[^\]]*\]/g, '').trim();
    tags.forEach(tg => { const m = /\[(\d+):(\d+(?:\.\d+)?)\]/.exec(tg); out.push({ t:+m[1] * 60 + parseFloat(m[2]), s:text }); });
  }
  return out.sort((a, b) => a.t - b.t);
}
async function lrcSearch(q, dur) {
  const r = await fetch('https://lrclib.net/api/search?q=' + encodeURIComponent(q));
  if (!r.ok) throw new Error('lrc');
  const arr = (await r.json()) || [];
  const c = arr.filter(x => x.syncedLyrics || x.plainLyrics).filter(x => !dur || !x.duration || Math.abs(x.duration - dur) <= 20);
  c.sort((a, b) => ((a.syncedLyrics ? 0 : 1000) + Math.abs((a.duration || 0) - dur)) - ((b.syncedLyrics ? 0 : 1000) + Math.abs((b.duration || 0) - dur)));
  return c[0] || null;
}
async function fetchLyrics(t) {
  if (LY.has(t.id)) return LY.get(t.id);
  const { title, artist } = guessArtistTitle(t), res = { lines:[], plain:'', found:false };
  let best = await lrcSearch((artist + ' ' + title).trim(), t.dur || 0);
  if (!best && artist) best = await lrcSearch(title, t.dur || 0);
  if (best) { res.lines = parseLrc(best.syncedLyrics); res.plain = best.plainLyrics || ''; res.found = true; }
  LY.set(t.id, res); return res;
}
const lyricsShell = (body, t) => `<div class="qh"><h3>Sözler</h3><div style="display:flex;align-items:center;gap:2px"><button class="ic qb" data-a="loff" data-d="-0.5" aria-label="Sözleri öne al">−</button><span class="note" id="loffv">${(S.lyrOff[t.id] || 0).toFixed(1)}s</span><button class="ic qb" data-a="loff" data-d="0.5" aria-label="Sözleri geciktir">+</button><button class="ic" data-a="lclose" aria-label="Kapat">${ico('down')}</button></div></div><div class="ly">${body}</div>`;
function fitPanel(p) { const r = $('#sheetSlot').getBoundingClientRect(); p.style.top = Math.round(r.bottom + 10) + 'px'; p.style.height = 'auto'; }
async function openLyrics() {
  const t = cur(); if (!t) return;
  $('#qpanel').classList.remove('open');
  const p = $('#lpanel'); fitPanel(p); p.classList.add('open');
  const my = ++lyrToken; lyr = null; lyrIdx = -1;
  p.innerHTML = lyricsShell('<p class="note">Sözler aranıyor…</p>', t);
  try {
    const r = await fetchLyrics(t); if (my !== lyrToken) return;
    lyr = r;
    const body = !r.found ? '<p class="note">Bu şarkı için söz bulunamadı. Sözler topluluk verisinden (LRCLIB) gelir, her şarkı için olmayabilir.</p>'
      : r.lines.length ? r.lines.map((l, i) => `<p data-a="lseek" data-i="${i}">${esc(l.s || '♪')}</p>`).join('')
      : '<p class="plain">' + esc(r.plain).replace(/\n/g, '<br>') + '</p>';
    p.innerHTML = lyricsShell(body, t);
  } catch (e) { if (my === lyrToken) p.innerHTML = lyricsShell('<p class="note">Sözler yüklenemedi. İnternet bağlantını kontrol et.</p>', t); }
}
function tickLyrics(t) {
  if (!lyr || !lyr.lines.length || !$('#lpanel').classList.contains('open')) return;
  const tt = t - (S.lyrOff[cur() && cur().id] || 0) + .3;
  let idx = -1; for (let i = 0; i < lyr.lines.length; i++) { if (lyr.lines[i].t <= tt) idx = i; else break; }
  if (idx === lyrIdx) return; lyrIdx = idx;
  const ps = $$('#lpanel .ly p'); ps.forEach((p, i) => p.classList.toggle('on', i === idx));
  if (ps[idx]) ps[idx].scrollIntoView({ block:'center', behavior:'smooth' });
}

/* ---------- Yazdığın isteğe göre seçki (YouTube Music / Spotify "AI liste" benzeri) ---------- */
const MOODS = [[/yagmur/, 'yağmurlu gece sakin'], [/gece/, 'gece şarkıları'], [/huzun|aci|kirik|ayrilik/, 'hüzünlü duygusal'], [/spor|kosu|antrenman|fitness/, 'tempolu enerjik'], [/yol|araba|yolculuk|surus/, 'yol şarkıları'], [/ders|calis|odak/, 'odaklanma sakin enstrümantal'], [/ask|romantik|sevgili/, 'aşk şarkıları'], [/neseli|parti|dans|eglen/, 'eğlenceli dans'], [/sakin|huzur|dinlen|uyku/, 'sakin akustik'], [/nostalji|eski/, 'nostaljik eski']];
async function doPrompt(text) {
  text = String(text || '').trim(); if (!text) return;
  lastQ = text; searchErr = ''; searchRes = [];
  if (!S.key) { searchErr = 'Bu özellik için önce Ayarlar bölümüne API anahtarını gir.'; return render(); }
  const f = fold(text), g = detectGenre({ title:text }), mood = MOODS.filter(m => m[0].test(f)).map(m => m[1]), qs = [text];
  if (g !== 'diger') { qs.push((GENRES[g].n + ' ' + (mood[0] || '')).trim()); qs.push(pick(GENRES[g].q)); }
  else if (mood.length) { qs.push(mood.join(' ') + ' türkçe şarkılar'); if (mood[1]) qs.push(mood[1] + ' türkçe şarkılar'); }
  searching = true; render();
  const res = await Promise.allSettled([...new Set(qs.map(q => q.trim()))].slice(0, 3).map(q => apiSearch(q, 20, 720)));
  const seen = new Set(), lists = res.filter(r => r.status === 'fulfilled').map(r => r.value), out = [];
  for (let i = 0; i < 20; i++) lists.forEach(l => { const t = l[i]; if (t && !seen.has(t.id) && !snoozed(t.id)) { seen.add(t.id); out.push(t); } });
  searchRes = out.slice(0, 30);
  const bad = res.find(r => r.status === 'rejected');
  if (!searchRes.length) searchErr = bad ? bad.reason.message : 'Uygun şarkı bulunamadı.';
  searching = false; render();
}

/* ---------- YouTube çalma listesini içe aktar (Spotify'ın liste aktarma aracı gibi) ---------- */
async function importPlaylist(lid) {
  searchErr = ''; searchRes = []; searching = true; render();
  try {
    const meta = await api('playlists', { part:'snippet', id:lid });
    const name = (meta.items && meta.items[0] && decode(meta.items[0].snippet.title)) || 'İçe aktarılan liste';
    const ids = []; let tok = '';
    for (let k = 0; k < 4; k++) {
      const j = await api('playlistItems', tok ? { part:'contentDetails', playlistId:lid, maxResults:50, pageToken:tok } : { part:'contentDetails', playlistId:lid, maxResults:50 });
      (j.items || []).forEach(i => ids.push(i.contentDetails.videoId)); tok = j.nextPageToken; if (!tok) break;
    }
    const out = []; for (let i = 0; i < ids.length; i += 50) out.push(...await apiVideos(ids.slice(i, i + 50)));
    searchRes = out; lastQ = name; if (!out.length) searchErr = 'Liste boş ya da gizli.';
  } catch (e) { searchErr = e.message; }
  searching = false; render();
}

/* ---------- Klasörlü listeler ve akıllı listeler ---------- */
function listRow(l) {
  return `<div class="row"><button class="go" data-a="pl-open" data-id="${l.id}"><span class="cov" style="display:grid;place-items:center;font:700 20px var(--display);background:${l.tracks[0] ? 'url(' + thumb(l.tracks[0].id) + ') center/cover' : 'var(--glass2)'}">${l.tracks[0] ? '' : esc((l.name || '?')[0].toUpperCase())}</span><span class="tx"><span class="t" style="display:block">${esc(l.name)}</span><span class="c" style="display:block">${l.tracks.length} şarkı</span></span></button></div>`;
}
function smartLists() {
  const p = profile({ decay:false }), out = [], seen = new Set();
  const top = p.tracks.slice(0, 25).map(x => clean(x.t)); if (top.length >= 3) out.push({ id:'top', name:'En çok dinlediklerim', tracks:top });
  const wk = []; S.hist.forEach(h => { if (Date.now() - h.ts < 7 * 864e5 && h.sec >= 20 && !seen.has(h.id)) { seen.add(h.id); wk.push(clean(h)); } });
  if (wk.length >= 3) out.push({ id:'week', name:'Bu haftanın şarkıları', tracks:wk.slice(0, 40) });
  seen.clear(); const night = []; S.hist.forEach(h => { const hr = new Date(h.ts).getHours(); if ((hr >= 22 || hr < 5) && h.sec >= 20 && !seen.has(h.id)) { seen.add(h.id); night.push(clean(h)); } });
  if (night.length >= 3) out.push({ id:'night', name:'Gece listem', tracks:night.slice(0, 40) });
  const pool = new Map(); [...S.liked, ...S.hist, ...S.lists.flatMap(l => l.tracks)].forEach(t => pool.set(t.id, t));
  profile().genres.filter(x => x[0] !== 'diger').slice(0, 3).forEach(([g]) => { const ts = [...pool.values()].filter(t => gOf(t) === g).slice(0, 40).map(clean); if (ts.length >= 3) out.push({ id:'g-' + g, name:GENRES[g].n + ' seçkim', tracks:ts }); });
  return out;
}
function vLists() {
  let h = '<div class="btns"><button class="btn sm" data-a="pl-new">+ Yeni liste</button></div>';
  const sm = smartLists();
  if (sm.length) h += '<div class="qlab">Akıllı listeler</div>' + sm.map(x => `<div class="row"><button class="go" data-a="sm-open" data-id="${x.id}"><span class="cov" style="display:grid;place-items:center;background:var(--glass2);color:var(--accent)">${ico('bolt')}</span><span class="tx"><span class="t" style="display:block">${esc(x.name)}</span><span class="c" style="display:block">${x.tracks.length} şarkı · kendiliğinden güncellenir</span></span></button></div>`).join('');
  if (!S.lists.length) return h + '<div class="empty">Henüz liste yok.</div>';
  const folders = [...new Set(S.lists.map(l => l.folder || ''))].sort((a, b) => a === '' ? 1 : b === '' ? -1 : a.localeCompare(b, 'tr'));
  folders.forEach(f => { h += `<div class="qlab">${f ? esc(f) : 'Listeler'}</div>` + S.lists.filter(l => (l.folder || '') === f).map(listRow).join(''); });
  return h;
}
function vSmart() {
  const s = smartLists().find(x => x.id === viewArg); if (!s) { view = 'lib'; return vLib(); }
  L.sm = s.tracks;
  return `<button class="link" data-a="tabgo" data-t="lists">‹ Listeler</button><h1 style="margin-top:6px">${esc(s.name)}</h1><div class="sub">${s.tracks.length} şarkı · dinledikçe kendiliğinden güncellenir</div><div class="btns"><button class="btn sm" data-a="playall" data-l="sm">Hepsini çal</button><button class="btn sm ghost" data-a="shufall" data-l="sm">Karıştır</button><button class="btn sm ghost" data-a="sm-save">Liste olarak kaydet</button></div>` + s.tracks.map((t, i) => row(t, 'sm', i)).join('');
}

/* ---------- Menüler ---------- */
function trackMenu(t, l, i) {
  const rem = l === 'pl' ? '<button class="opt" data-a="m-remove">' + ico('trash') + 'Listeden çıkar</button>' : '';
  openDlg(`<h3 style="margin-bottom:2px">${esc(t.title)}</h3><div class="note" style="margin-bottom:8px">${esc(t.channel)}</div>
    <button class="opt" data-a="m-next">${ico('play')}Sıradaki olarak çal</button>
    <button class="opt" data-a="m-queue">${ico('queue')}Kuyruğa ekle</button>
    <button class="opt" data-a="m-list">${ico('plus')}Listeye ekle</button>
    <button class="opt" data-a="m-radio">${ico('radio')}Radyo başlat</button>
    <button class="opt" data-a="m-genre">${ico('tag')}Türü düzelt (${GENRES[gOf(t)].n})</button>
    <button class="opt" data-a="m-share">${ico('share')}Paylaş</button>
    <button class="opt" data-a="m-snooze">${ico('snooze')}İlgilenmiyorum (30 gün gizle)</button>${rem}`);
  menuCtx = { t, l, i };
}
let menuCtx = null;
function pickList(t) {
  openDlg('<h3>Listeye ekle</h3>' + S.lists.map(p => `<button class="opt" data-a="pick-list" data-id="${p.id}">${esc(p.name)} <span class="note">· ${p.tracks.length}</span></button>`).join('') + '<button class="opt" data-a="pick-list" data-id="new" style="color:var(--accent)">+ Yeni liste</button>');
  menuCtx = { t };
}
function addToList(p, t) { if (p.tracks.some(x => x.id === t.id)) return toast('Zaten listede.'); p.tracks.push(clean(t)); save(); toast('“' + p.name + '” listesine eklendi.'); }
function genreDialog(t) {
  openDlg('<h3>Tür</h3><div class="note" style="margin-bottom:6px">Önerilerin daha doğru olması için bu şarkının türünü seç.</div>' + Object.keys(GENRES).map(k => `<button class="opt ${gOf(t) === k ? 'cur' : ''}" data-a="set-genre" data-g="${k}"><span class="dot" style="background:${GENRES[k].c[0]};width:12px;height:12px"></span>${GENRES[k].n}</button>`).join(''));
  menuCtx = { t };
}
function renderQueue() {
  const upc = queue.slice(qi + 1), manual = [], autos = [];
  upc.forEach((t, k) => (t.auto ? autos : manual).push([t, qi + 1 + k]));
  const qrow = ([t, i], first, last) => `<div class="row"><button class="go" data-a="qplay" data-i="${i}"><img class="cov" style="width:44px;height:44px" src="${thumb(t.id)}" alt=""><span class="tx"><span class="t" style="display:block">${esc(t.title)}</span><span class="c" style="display:block">${esc(t.channel)}</span></span></button>` +
    (t.auto ? `<button class="ic qb" data-a="qkeep" data-i="${i}" aria-label="Sıraya sabitle">${ico('plus')}</button>` : `<button class="ic qb" data-a="qup" data-i="${i}" aria-label="Yukarı">${ico('up')}</button><button class="ic qb" data-a="qdn" data-i="${i}" aria-label="Aşağı">${ico('down')}</button>`) +
    `<button class="ic qb" data-a="qrm" data-i="${i}" aria-label="Çıkar">${ico('x')}</button></div>`;
  const c = cur();
  $('#qpanel').innerHTML = `<div class="qh"><h3>Sırada</h3><button class="ic" data-a="qclose" aria-label="Kapat">${ico('down')}</button></div>
    ${c ? `<div class="qlab">Şimdi çalıyor</div><div class="row now"><img class="cov" style="width:44px;height:44px" src="${thumb(c.id)}" alt=""><span class="tx"><span class="t" style="display:block">${esc(c.title)}</span><span class="c" style="display:block">${esc(c.channel)}</span></span></div>` : ''}
    <div class="qlab">Sıradakiler</div>${manual.length ? manual.map(x => qrow(x)).join('') : '<div class="note">Sıra boş.</div>'}
    <div class="qlab">Önerilenler${S.autoplay ? '' : ' (kapalı)'}</div>${autos.length ? autos.map(x => qrow(x)).join('') : '<div class="note">' + (S.autoplay ? (radioBusy ? 'Öneriler hazırlanıyor…' : 'Sıra bitince benzer şarkılar çalacak.') : 'Ayarlardan otomatik öneri akışını açabilirsin.') + '</div>'}`;
}

/* ---------- Olaylar ---------- */
document.addEventListener('click', async e => {
  const el = e.target.closest('[data-a]'); if (!el) return;
  const a = el.dataset.a, d = el.dataset, T = () => tracksOf(d.l)[+d.i];
  const dlgClose = () => { const x = $('#dlg'); if (x.open) x.close(); };
  switch (a) {
    case 'nav': return go(d.v);
    case 'tabgo': if (d.t) S.libTab = d.t; view = 'lib'; save(); render(); return scrollTo(0, 0);
    case 'play': { const t = T(); if (!t) return; if (d.l === 'queue') return playIndex(+d.i); return playList(tracksOf(d.l), +d.i); }
    case 'qplay': return playIndex(+d.i);
    case 'playall': return playList(tracksOf(d.l), 0);
    case 'shufall': S.shuffle = true; save(); return playList(shuffled(tracksOf(d.l)), 0);
    case 'like': { const t = d.l ? T() : cur(); if (!t) return; if (isLiked(t.id)) S.liked = S.liked.filter(x => x.id !== t.id); else { S.liked.unshift(clean(t)); toast('Beğendiklerine eklendi.'); } save(); paintNow(); return render(true); }
    case 'menu': return trackMenu(T(), d.l, +d.i);
    case 'menu-cur': return cur() && trackMenu(cur(), 'cur', 0);
    case 'open-sheet': return openSheet();
    case 'close-sheet': return closeSheet();
    case 'toggle': return toggle();
    case 'next': return next();
    case 'prev': return prev();
    case 'shuf': S.shuffle = !S.shuffle; save(); paintNow(); return toast(S.shuffle ? 'Karışık çalma açık' : 'Karışık çalma kapalı');
    case 'rep': S.repeat = (S.repeat + 1) % 3; save(); paintNow(); return toast(['Tekrar kapalı', 'Liste tekrarlanıyor', 'Şarkı tekrarlanıyor'][S.repeat]);
    case 'sleep': return sleepDialog();
    case 'sleep-set': { dlgClose(); const m = d.m; sleep = m === 'off' ? { at:0, end:false } : m === 'end' ? { at:0, end:true } : { at:Date.now() + (+m) * 6e4, end:false }; paintSleep(); return toast(m === 'off' ? 'Zamanlayıcı kapatıldı.' : 'Uyku zamanlayıcısı ayarlandı.'); }
    case 'queue': $('#lpanel').classList.remove('open'); renderQueue(); fitPanel($('#qpanel')); return $('#qpanel').classList.add('open');
    case 'qclose': return $('#qpanel').classList.remove('open');
    case 'qrm': { const i = +d.i; if (i === qi) return; queue.splice(i, 1); if (i < qi) qi--; return renderQueue(); }
    case 'qkeep': queue[+d.i].auto = false; return renderQueue();
    case 'qup': { const i = +d.i; if (i - 1 > qi && !queue[i - 1].auto) { [queue[i - 1], queue[i]] = [queue[i], queue[i - 1]]; } return renderQueue(); }
    case 'qdn': { const i = +d.i; if (i + 1 < queue.length && !queue[i + 1].auto) { [queue[i + 1], queue[i]] = [queue[i], queue[i + 1]]; } return renderQueue(); }
    case 'radio-cur': return cur() && startRadio(cur());
    case 'share-cur': return cur() && shareTrack(cur());
    case 'genre-cur': return cur() && genreDialog(cur());
    case 'm-next': dlgClose(); return qInsertNext(menuCtx.t);
    case 'm-queue': dlgClose(); return qAdd(menuCtx.t);
    case 'm-list': return pickList(menuCtx.t);
    case 'm-radio': dlgClose(); return startRadio(menuCtx.t);
    case 'm-genre': return genreDialog(menuCtx.t);
    case 'm-share': dlgClose(); return shareTrack(menuCtx.t);
    case 'm-snooze': dlgClose(); S.snooze[menuCtx.t.id] = Date.now() + 30 * 864e5; save(); toast('Bu şarkı 30 gün önerilmeyecek.'); return render(true);
    case 'm-remove': { dlgClose(); const p = S.lists.find(x => x.id === viewArg); p.tracks = p.tracks.filter(x => x.id !== menuCtx.t.id); save(); return render(true); }
    case 'set-genre': { dlgClose(); const t = menuCtx.t; S.gov[t.id] = d.g; t.genre = d.g; [...S.liked, ...S.hist, ...S.lists.flatMap(l => l.tracks)].forEach(x => { if (x.id === t.id) x.genre = d.g; }); if (S.reco) S.reco.ts = 0; save(); paintNow(); render(true); return toast('Tür güncellendi: ' + GENRES[d.g].n); }
    case 'pick-list': { const t = menuCtx.t; dlgClose(); if (d.id === 'new') return askName('Yeni liste', '', n => { const p = { id:'p' + Date.now(), name:n, tracks:[] }; S.lists.push(p); addToList(p, t); }); return addToList(S.lists.find(p => p.id === d.id), t); }
    case 'pl-new': return askName('Yeni liste', '', n => { S.lists.push({ id:'p' + Date.now(), name:n, tracks:[] }); save(); render(); });
    case 'pl-open': return go('pl', d.id);
    case 'pl-rename': { const p = S.lists.find(x => x.id === viewArg); return askName('Listenin adı', p.name, n => { p.name = n; save(); render(true); }); }
    case 'pl-sort': { const p = S.lists.find(x => x.id === viewArg); p.sort = { '':'az', az:'genre', genre:'' }[p.sort || '']; save(); render(true); return toast(p.sort === 'az' ? 'A-Z sıralı' : p.sort === 'genre' ? 'Türe göre sıralı' : 'Eklenme sırası'); }
    case 'pl-del': { const p = S.lists.find(x => x.id === viewArg); openDlg(`<h3>“${esc(p.name)}” silinsin mi?</h3><div class="btns"><button class="btn ghost" data-a="dlg-close">Vazgeç</button><button class="btn" data-a="pl-del-yes">Sil</button></div>`); return; }
    case 'pl-del-yes': dlgClose(); S.lists = S.lists.filter(x => x.id !== viewArg); save(); return go('lib');
    case 'speed': { const R = [.75, 1, 1.25, 1.5, 2]; S.speed = R[(R.indexOf(S.speed) + 1) % R.length]; if (ready && player.setPlaybackRate) player.setPlaybackRate(S.speed); save(); paintSpeed(); return toast('Hız: ' + S.speed + 'x'); }
    case 'lyrics': return openLyrics();
    case 'lclose': return $('#lpanel').classList.remove('open');
    case 'lseek': { if (!lyr || !ready) return; const t = cur(); return player.seekTo(lyr.lines[+d.i].t + (S.lyrOff[t.id] || 0), true); }
    case 'loff': { const t = cur(); if (!t) return; S.lyrOff[t.id] = Math.round(((S.lyrOff[t.id] || 0) + parseFloat(d.d)) * 10) / 10; save(); $('#loffv').textContent = S.lyrOff[t.id].toFixed(1) + 's'; lyrIdx = -1; return; }
    case 'pl-folder': { const p = S.lists.find(x => x.id === viewArg); return askName('Klasör adı (boş bırak: klasörsüz)', p.folder || '', n => { p.folder = n; save(); render(true); }, true); }
    case 'sm-open': return go('sm', d.id);
    case 'sm-save': { const sl = smartLists().find(x => x.id === viewArg); if (!sl) return; return askName('Liste adı', sl.name, n => { S.lists.push({ id:'p' + Date.now(), name:n, tracks:sl.tracks.map(clean) }); save(); toast('Liste kaydedildi.'); }); }
    case 'accent': S.accent = d.k; save(); applyLook(); return render(true);
    case 'amoled': S.amoled = !S.amoled; save(); applyLook(); el.classList.toggle('on', S.amoled); return el.setAttribute('aria-checked', S.amoled);
    case 'dlg-close': return dlgClose();
    case 'seed': { S.seedTmp = S.seedTmp || []; const k = d.g; S.seedTmp = S.seedTmp.includes(k) ? S.seedTmp.filter(x => x !== k) : [...S.seedTmp, k]; el.classList.toggle('on'); return; }
    case 'seedgo': { if (!(S.seedTmp || []).length) return toast('En az bir tür seç.'); S.seed = S.seedTmp; delete S.seedTmp; save(); themeFor(null); render(); homeLoad(); return; }
    case 'focus': S.focus = d.g || ''; if (S.reco) S.reco.ts = 0; save(); render(true); return homeLoad();
    case 'reco-refresh': if (recoBusy) return; recoBusy = true; render(true); await buildReco(true); recoBusy = false; return render(true);
    case 'browse': { const g = GENRES[d.g]; lastQ = pick(g.q); return doSearch(lastQ); }
    case 're-search': return doSearch(d.q);
    case 'save-search': { const q = lastQ; return askName('Liste adı', q, n => { S.lists.push({ id:'p' + Date.now(), name:n, tracks:searchRes.map(clean) }); save(); toast('Liste kaydedildi.'); }); }
    case 'savekey': S.key = $('#key').value.trim(); save(); return toast('Anahtar kaydedildi.');
    case 'autoplay': S.autoplay = !S.autoplay; save(); el.classList.toggle('on', S.autoplay); return el.setAttribute('aria-checked', S.autoplay);
    case 'export': { const s = JSON.stringify({ liked:S.liked, lists:S.lists, hist:S.hist.slice(0, 500), seed:S.seed, gov:S.gov }); try { await navigator.clipboard.writeText(s); toast('Yedek panoya kopyalandı.'); } catch (x) { openDlg('<h3>Yedek</h3><textarea class="inp" style="width:100%;height:160px">' + esc(s) + '</textarea>'); } return; }
    case 'import': { openDlg('<h3>Yedekten yükle</h3><textarea id="impt" class="inp" style="width:100%;height:140px" placeholder="Yedeği buraya yapıştır"></textarea><div class="btns"><button class="btn" data-a="import-go">Yükle</button></div>'); return; }
    case 'import-go': try { const j = JSON.parse($('#impt').value); ['liked', 'lists', 'hist', 'seed'].forEach(k => { if (Array.isArray(j[k])) S[k] = j[k]; }); if (j.gov) S.gov = j.gov; S.reco = null; save(); dlgClose(); render(); toast('Yedek yüklendi.'); } catch (x) { toast('Yedek okunamadı.'); } return;
    case 'reset-taste': S.hist = []; S.seed = []; S.reco = null; S.gov = {}; save(); render(); return toast('Zevk verisi sıfırlandı.');
    case 'clear-snooze': S.snooze = {}; save(); return toast('Gizlenen şarkılar geri getirildi.');
  }
});
document.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'sf') doSearch($('#q').value);
  if (e.target.id === 'mf') doPrompt($('#mood').value);
});
document.addEventListener('keydown', e => { if (e.code === 'Space' && !/input|textarea|button/i.test(e.target.tagName)) { e.preventDefault(); toggle(); } });
const seekEl = $('#seek');
seekEl.addEventListener('input', () => { seekDrag = true; });
seekEl.addEventListener('change', () => { seekDrag = false; if (ready) player.seekTo(player.getDuration() * seekEl.value / 1000, true); });
async function shareTrack(t) {
  const url = 'https://youtu.be/' + t.id;
  try { if (navigator.share) return await navigator.share({ title:t.title, text:t.title + ' · ' + t.channel, url }); await navigator.clipboard.writeText(url); toast('Bağlantı kopyalandı.'); } catch (e) {}
}
if ('mediaSession' in navigator) {
  const ms = navigator.mediaSession, h = (n, f) => { try { ms.setActionHandler(n, f); } catch (e) {} };
  h('play', toggle); h('pause', toggle); h('nexttrack', () => next()); h('previoustrack', prev);
  h('seekto', d => { if (ready && d.seekTime != null) player.seekTo(d.seekTime, true); });
  h('seekbackward', () => ready && player.seekTo(player.getCurrentTime() - 10, true)); h('seekforward', () => ready && player.seekTo(player.getCurrentTime() + 10, true));
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js').catch(() => {});

/* ---------- Başlangıç ---------- */
$$('[data-i]').forEach(el => { el.innerHTML = ico(el.dataset.i); });
paintPlay(); $('#mLike').innerHTML = ico('heart'); $('#mNext').innerHTML = ico('next'); $('#sLike').innerHTML = ico('heart');
applyLook(); themeFor(null); restoreLast(); paintSpeed(); render(); placeVbox(); homeLoad();
addEventListener('offline', () => toast('İnternet yok. Arama ve müzik çalışmaz.'));
