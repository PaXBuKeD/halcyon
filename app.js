// หน้ารวมเว็บของ The Halcyon Chronicles ล็อกอินร่วมกับทุกเว็บ (hd_token) ผ่าน Worker ของ halcyon-desk
import { GROUPS, DESK } from './links.js?v=2';
import { ICON } from './icons.js?v=2';
const API = 'https://halcyon-desk.momlalalove.workers.dev', $ = s => document.querySelector(s);
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const get = (s, k) => { try { return s.getItem(k); } catch { return null; } }, set = (s, k, v) => { try { v == null ? s.removeItem(k) : s.setItem(k, v); } catch { /* เบราว์เซอร์ไม่ให้เก็บ */ } };
const icon = n => `<span class="ic"><svg viewBox="0 0 512 512" aria-hidden="true"><path fill="currentColor" d="${ICON[n]}"/></svg></span>`;
let me = null, count = 0, note = '', wait = false;

async function call(path) {
  const r = await fetch(API + path, { headers: { Authorization: 'Bearer ' + get(localStorage, 'hd_token') } }), j = await r.json(); if (!r.ok) throw new Error(j.error); return j;
}
{ // Discord พากลับมาพร้อม #token=…&n=…
  const h = new URLSearchParams(location.hash.slice(1)), token = h.get('token'), err = h.get('err');
  if (token || err) {
    const n = get(sessionStorage, 'hub_n'); set(sessionStorage, 'hub_n', null); history.replaceState(null, '', location.pathname);
    if (token && n && h.get('n') === n) set(localStorage, 'hd_token', token); else note = { not_member: 'บัญชี Discord นี้ยังไม่ได้อยู่ในเซิร์ฟเวอร์ Halcyon', cancel: 'ยกเลิกการเข้าสู่ระบบแล้ว' }[err] || 'เข้าสู่ระบบไม่สำเร็จ ลองอีกครั้ง';
  }
}
function login() { const n = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''); set(sessionStorage, 'hub_n', n); location.href = `${API}/auth/login?n=${n}&to=hub`; }

function drawWho() {
  $('#who').innerHTML = me ? `${/^https:/.test(me.avatar || '') ? `<img src="${esc(me.avatar)}" alt="">` : ''}<span>${esc(me.name)}</span><button id="out">ออก</button>` : wait ? '<span>กำลังโหลดบัญชี…</span>' : `${note ? `<span role="alert">${esc(note)}</span>` : ''}<button id="in">เข้าสู่ระบบด้วย Discord</button>`;
  $('#in')?.addEventListener('click', login); $('#out')?.addEventListener('click', () => { set(localStorage, 'hd_token', null); location.reload(); });
}
function draw() {
  const q = $('#q').value.trim().toLowerCase(), hit = (...t) => !q || q.split(/\s+/).every(w => t.join(' ').toLowerCase().includes(w));
  const out = GROUPS.filter(g => !g.dm || me?.dm).map(g => {
    if (g.cols) { const c = g.cols.map(([t, l]) => [t, l.filter(x => hit(t, ...x.filter((_, i) => i !== 2)))]).filter(x => x[1].length); if (!c.length) return '';
      return `<section class="g ${g.id}"><header><h2>${g.name}</h2><a href="${g.home[1]}" target="_blank" rel="noopener">${g.home[0]}</a></header><div class="cols">${c.map(([t, l]) => `<div><h3>${t}</h3><ul>${l.map(([code, n, u]) => `<li><a href="${u}" target="_blank" rel="noopener"><small>${code}</small>${esc(n)}</a></li>`).join('')}</ul></div>`).join('')}</div></section>`; }
    const l = g.items.filter(x => hit(x[0], x[1], x[4])), m = (g.more || []).filter(x => hit(x[0])); if (!l.length && !m.length) return '';
    return `<section class="g ${g.id}"><header><h2>${g.name}</h2></header>${l.length ? `<div class="tiles">${l.map(([n, d, u, i, , badge]) => `<a class="tl" href="${u}">${icon(i)}<span><b>${esc(n)}${badge && count ? ` <i>${count} รอตรวจ</i>` : ''}</b><small>${esc(d)}</small></span></a>`).join('')}</div>` : ''}${m.length ? `<p class="more">${m.map(([n, u]) => `<a href="${u}"${u.includes('notion') ? ' target="_blank" rel="noopener"' : ''}>${esc(n)}</a>`).join('')}</p>` : ''}</section>`;
  }).join('');
  $('#list').innerHTML = out || `<p>ไม่พบ "${esc($('#q').value.trim())}"</p>`;
}
function drawMine(list) {
  const l = list.filter(c => c.mine && c.thread && !/retire/i.test(c.status || '')), box = $('#mine'); box.hidden = false;
  box.innerHTML = `<h2>ตัวละครของฉัน</h2>${l.length ? `<div class="chars">${l.map(c => `<a href="${DESK}#/c/${esc(c.thread)}">${/^https:/.test(c.img || '') ? `<img src="${esc(c.img)}" alt="" referrerpolicy="no-referrer">` : ''}<span><b>${esc(c.name)}</b><small>${esc(c.cls || '')}</small></span></a>`).join('')}</div>` : '<p>ยังไม่มีตัวละครที่ผูกกับบัญชี Discord นี้ เริ่มได้ที่ Character Builder</p>'}`;
  box.querySelectorAll('img').forEach(i => i.addEventListener('error', () => i.remove()));
}
// ฐานของฉัน: ระบบของ Halcyon Bastion แยกจากเว็บอื่น จึงหาจาก ID ของตัวละครที่เป็นของบัญชีนี้ (ฐานเก่าไม่มี ID ใช้ชื่อแทน)
const HB = 'https://halcyon-bastion.momlalalove.workers.dev', BASTION = 'https://paxbuked.github.io/halcyon-bastion/';
async function drawBases(list) {
  const own = list.filter(c => c.mine && c.thread), ids = new Set(own.map(c => String(c.thread))), names = new Set(own.map(c => c.name)); if (!ids.size) return;
  let all; try { const r = await fetch(HB + '/bastions'), j = await r.json(); if (!r.ok || !Array.isArray(j.list)) return; all = j.list; } catch { return; }
  const l = all.map(b => [b, (b.members || []).filter(m => (m.cid ? ids.has(String(m.cid)) : names.has(m.char)))]).filter(x => x[1].length), box = $('#bases'); if (!l.length) return;
  box.hidden = false; box.innerHTML = `<h2>ฐานของฉัน</h2><div class="chars">${l.map(([b, m]) => `<a href="${BASTION}#/b/${encodeURIComponent(b.id)}">${icon('castle')}<span><b>${esc(b.name)}</b><small>${esc(m.map(x => x.char).join(', '))}${b.location ? ' · ' + esc(String(b.location).split(' (')[0]) : ''}</small></span></a>`).join('')}</div>`;
}
$('#q').addEventListener('input', draw);
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.value.trim()) $('#list a.tl, #list li a, #list .more a')?.click(); });
wait = !!get(localStorage, 'hd_token'); drawWho(); draw();
if (wait) (async () => {
  try { me = (await call('/me')).user; } catch { wait = false; note = 'เชื่อมต่อระบบไม่ได้ ลองโหลดหน้าใหม่'; return drawWho(); }
  wait = false;
  if (!me) { set(localStorage, 'hd_token', null); return drawWho(); }
  drawWho(); draw(); call('/chars').then(j => { drawMine(j.list); drawBases(j.list); }).catch(() => {});
  if (me.dm) call('/rebuilds').then(j => { count = j.list.length; draw(); }).catch(() => {});
})();
