/* handoff — first working version. No backend, no keys, localStorage only. */
const KEY = 'handoff.v1';
const DAY = 86400000;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const view = $('#view');
const inr = n => '₹' + new Intl.NumberFormat('en-IN').format(n);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const REPLY = {
  books: "Hi! Yes it's still available. I'm near the library block most days after 2, you can flip through it before you decide.",
  electronics: "Hey, yes it's available. Test it properly before you pay, I'm fine with that. Free after 4 near the canteen.",
  hostel: "Hi, still there. I'm in the hostel, block C. Come see it any evening this week.",
  lab: "Yes, available. I'll bring it to the lab block, tell me which day suits you.",
  cycles: "Hey, it's available. Take a test ride around the parking, no problem at all."
};

let store = load();
let ui = { q: '', cat: 'all', sort: 0 };

function load() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { s = null; }
  if (!s || !Array.isArray(s.listings) || !s.listings.length) {
    const now = Date.now();
    const seed = SEED.map((l, i) => ({
      ...l, id: 's' + i, own: false, status: 'live',
      expiresAt: now + l.daysLeft * DAY, createdAt: now - (14 - l.daysLeft) * DAY
    }));
    const mine = MINE.map((l, i) => ({
      ...l, id: 'm' + i, own: true, status: 'live', seller: { name: 'You', branch: 'CSE', year: 'final yr' },
      expiresAt: now + l.daysLeft * DAY, createdAt: now - (14 - l.daysLeft) * DAY
    }));
    s = { listings: seed.concat(mine), threads: {} };
  }
  return s;
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

const live = () => store.listings.filter(l => l.status === 'live');
const find = id => store.listings.find(l => l.id === id);
const daysLeft = l => Math.max(0, Math.ceil((l.expiresAt - Date.now()) / DAY));
const expLabel = l => { const d = daysLeft(l); return d <= 0 ? 'Expires today' : d === 1 ? '1 day left' : d + ' days left'; };
const condClass = c => c === 'Like new' ? 'new' : c === 'Good' ? 'good' : '';
const catLabel = id => (CATS.find(c => c.id === id) || { label: 'Other' }).label;
const svg = (g, cls = '') => `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true">${G[g] || G.books}</svg>`;

/* ---------- toast ---------- */
let toastT;
function toast(msg, action) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button type="button" id="toastAct">${esc(action.label)}</button>` : ''}`;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), action ? 6000 : 2600);
  if (action) $('#toastAct').onclick = () => { t.classList.remove('show'); action.fn(); };
}

/* ---------- sheet ---------- */
function openSheet(title, html) {
  $('#sheetTitle').textContent = title;
  $('#sheetBody').innerHTML = html;
  $('#sheetWrap').hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeSheet() {
  $('#sheetWrap').hidden = true;
  document.body.style.overflow = '';
}
$('#sheetClose').onclick = closeSheet;
$('#scrim').onclick = closeSheet;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheetWrap').hidden) closeSheet(); });

/* ---------- header ---------- */
function paintChrome(route) {
  const key = route === 'detail' ? 'home' : route;
  $('#homesearch').style.display = route === 'home' ? '' : 'none';
  $$('.tab').forEach(t => t.classList.toggle('is-on', t.dataset.tab === key));
  $$('#desknav a').forEach(a => a.classList.toggle('on', a.dataset.nav === key));
}

/* ---------- chips ---------- */
function paintChips() {
  $('#chips').innerHTML = CATS.map(c =>
    `<button class="chip${ui.cat === c.id ? ' on' : ''}" type="button" data-cat="${c.id}">
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">${c.icon}</svg>${c.label}
    </button>`).join('');
  $$('#chips .chip').forEach(b => b.onclick = () => {
    ui.cat = b.dataset.cat;
    paintChips();
    if (location.hash.replace(/^#/, '') !== '/' && location.hash !== '') { location.hash = '#/'; return; }
    renderGrid();
  });
}

/* ---------- home ---------- */
function match(l) {
  const q = ui.q.trim().toLowerCase();
  if (ui.cat !== 'all' && l.cat !== ui.cat) return false;
  if (!q) return true;
  return [l.title, l.desc, l.seller.name, l.seller.branch, catLabel(l.cat)].join(' ').toLowerCase().includes(q);
}
function sorted(list) {
  const a = list.slice();
  if (ui.sort === 1) a.sort((x, y) => x.price - y.price);
  else if (ui.sort === 2) a.sort((x, y) => x.expiresAt - y.expiresAt);
  else a.sort((x, y) => y.createdAt - x.createdAt);
  return a;
}
function card(l) {
  const d = daysLeft(l);
  return `<a class="card" href="#/l/${l.id}">
    <div class="tile ${l.tint}">${svg(l.glyph)}${d <= 3 ? `<span class="badge hot">${expLabel(l)}</span>` : ''}</div>
    <div class="card-b">
      <div class="price"><small>₹</small>${new Intl.NumberFormat('en-IN').format(l.price)}</div>
      <div class="card-title">${esc(l.title)}</div>
      <div class="card-meta"><span class="cond ${condClass(l.cond)}">${esc(l.cond)}</span><span class="expiry${d <= 3 ? ' soon' : ''}">${expLabel(l)}</span></div>
      <div class="card-foot">
        <svg class="v" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="m7.6 12.5 2.9 2.9 5.9-6.4" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        <span class="nm">${l.own ? 'You' : esc(l.seller.name) + ' · ' + esc(l.seller.branch)}</span>
        <span class="asked">${l.asked ? l.asked + ' asked' : 'New'}</span>
      </div>
    </div>
  </a>`;
}
function renderGrid() {
  const list = sorted(live().filter(match));
  const grid = $('#grid');
  if (!grid) return;
  grid.innerHTML = list.length ? list.map(card).join('') : `<div class="empty"><b>Nothing here yet</b><p>No live listing matches that. Try another word, or post it if you are the one selling.</p></div>`;
  $('#cnt').textContent = list.length + (list.length === 1 ? ' listing' : ' listings');
}
function homeView() {
  view.innerHTML = `
    <div class="wrap">
      <div class="trust">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 5 6v6c0 4.4 3 7.7 7 9 4-1.3 7-4.6 7-9V6l-7-3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m9 12 2 2 4-4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <p><b>Students only.</b> Verified with your enrollment number. Chat happens here, numbers stay hidden.</p>
      </div>
      <div class="section-head"><h2>Fresh near you</h2><span class="count" id="cnt"></span></div>
    </div>
    <div class="wrap"><div class="grid" id="grid"></div></div>`;
  renderGrid();
}

/* ---------- listing ---------- */
function detailView(id) {
  const l = find(id);
  if (!l) { view.innerHTML = `<div class="wrap"><div class="empty" style="margin-top:40px"><b>Listing is gone</b><p>It was marked sold or expired. <a href="#/" style="color:var(--accent);font-weight:700">Back to browsing</a></p></div></div>`; return; }
  const d = daysLeft(l);
  view.innerHTML = `
  <div class="detail">
    <div class="hero ${l.tint}">
      <a class="back" href="#/" aria-label="Back"><svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <span class="hero-badge">${esc(l.cond)}</span>
      ${svg(l.glyph)}
    </div>
    <div class="dbody">
      <div class="row1">
        <div>
          <div class="dprice"><small>₹</small>${new Intl.NumberFormat('en-IN').format(l.price)}</div>
          <h1 class="dtitle">${esc(l.title)}</h1>
        </div>
      </div>
      <div class="dtags">
        <span class="dtag">${catLabel(l.cat)}</span>
        <span class="dtag exp">${expLabel(l)}</span>
        <span class="dtag">${l.asked ? l.asked + ' people asked' : 'No one asked yet'}</span>
      </div>
      ${l.desc ? `<div class="dsec"><h3>About this item</h3><p>${esc(l.desc)}</p></div>` : ''}
      <div class="dsec"><h3>Seller</h3>
        <div class="seller">
          <div class="av">${esc((l.own ? 'AT' : l.seller.name.slice(0, 2)).toUpperCase())}</div>
          <div class="who">
            <b>${l.own ? 'You' : esc(l.seller.name)}
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 2.5 4.5 6v6.2c0 4.6 3.2 8 7.5 9.3 4.3-1.3 7.5-4.7 7.5-9.3V6L12 2.5Z" fill="currentColor" opacity=".16"/><path d="M12 2.5 4.5 6v6.2c0 4.6 3.2 8 7.5 9.3 4.3-1.3 7.5-4.7 7.5-9.3V6L12 2.5Z" stroke="currentColor" stroke-width="1.6"/><path d="m8.8 12.2 2.2 2.2 4.2-4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </b>
            <span>${esc(l.seller.branch)} · ${esc(l.seller.year)} · MAIT</span>
          </div>
          <div class="asked"><b>${l.asked}</b><span>asked</span></div>
        </div>
      </div>
      <div class="dsec"><h3>How this works</h3>
        <ul class="notes">
          <li><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5 9 17.5 20 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Tap I'm interested and a chat opens with ${l.own ? 'the buyer' : esc(l.seller.name)}. No numbers are shared either way.</span></li>
          <li><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5 9 17.5 20 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>Meet on campus, check the item, pay cash or UPI when you have it in hand.</span></li>
          <li><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5 9 17.5 20 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><span>The listing disappears on its own after 14 days, so nothing here is stale.</span></li>
        </ul>
      </div>
    </div>
    <div class="actionbar">
      <div class="ab-price"><b>${inr(l.price)}</b><span>${l.own ? 'Your listing' : 'Cash or UPI on campus'}</span></div>
      <button class="btn btn-primary" type="button" id="interest">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 12.5c0 3.6-3.6 6.5-8 6.5-1 0-2-.1-2.9-.4L5 20l1.1-3.3C4.8 15.5 4 14.1 4 12.5 4 8.9 7.6 6 12 6s8 2.9 8 6.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>
        ${l.own ? 'See the chat' : "I'm interested"}
      </button>
    </div>
  </div>`;
  $('#interest').onclick = () => openThread(l.id);
  if (d <= 0) toast('This listing expires today');
}

/* ---------- chat thread ---------- */
function openThread(id) {
  const l = find(id);
  if (!l) return;
  let th = store.threads[id];
  if (!th) {
    th = store.threads[id] = { msgs: [], replied: false, unread: 0 };
    if (!l.own) { l.asked += 1; }
    save();
  }
  const who = l.own ? 'the buyer' : l.seller.name;
  openSheet('Chat · ' + (l.own ? 'your listing' : who), `
    <div class="chat" id="chat"></div>
    <div class="composer">
      <textarea id="msg" rows="1" placeholder="Ask if it's still available…" aria-label="Message"></textarea>
      <button class="send" type="button" id="sendBtn" aria-label="Send"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12 20 4l-3.5 16-4.5-6-8-2Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg></button>
    </div>
    <p class="hint">Kept inside handoff. Phone numbers are never shown, so nobody gets spammed after they sell.</p>`);
  paintChat(id);
  const ta = $('#msg');
  ta.focus({ preventScroll: true });
  ta.oninput = () => { ta.style.height = 'auto'; ta.style.height = Math.min(110, ta.scrollHeight) + 'px'; };
  ta.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMsg(id); } };
  $('#sendBtn').onclick = () => sendMsg(id);
}
function paintChat(id) {
  const l = find(id), th = store.threads[id];
  const box = $('#chat');
  if (!box) return;
  const bubbles = th.msgs.map(m =>
    `<div class="bubble ${m.from === 'me' ? 'me' : 'them'}">${esc(m.text)}<span class="t">${new Date(m.ts).toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' })}</span></div>`).join('');
  box.innerHTML = `<p class="chat-note">About ${esc(l.title)} · ${inr(l.price)}</p>${bubbles}${th.msgs.length ? '' : `<p class="chat-note">Say hello. ${esc(l.own ? 'Buyers see this.' : 'Sellers usually reply within a day.')}</p>`}`;
  box.scrollTop = box.scrollHeight;
}
function sendMsg(id) {
  const ta = $('#msg');
  const text = ta.value.trim();
  if (!text) return;
  const th = store.threads[id];
  th.msgs.push({ from: 'me', text, ts: Date.now() });
  ta.value = ''; ta.style.height = 'auto';
  save(); paintChat(id);
  if (!th.replied) {
    th.replied = true;
    const l = find(id);
    setTimeout(() => {
      th.msgs.push({ from: 'them', text: REPLY[l.cat] || REPLY.books, ts: Date.now() });
      save();
      if (!$('#sheetWrap').hidden && $('#chat')) paintChat(id);
    }, 1100);
  }
}

/* ---------- post ---------- */
const PICKER = [
  { glyph: 'books', cat: 'books', tint: 't-sand' }, { glyph: 'notes', cat: 'books', tint: 't-mint' },
  { glyph: 'calculator', cat: 'electronics', tint: 't-sky' }, { glyph: 'monitor', cat: 'electronics', tint: 't-stone' },
  { glyph: 'headphones', cat: 'electronics', tint: 't-lilac' }, { glyph: 'drafting', cat: 'lab', tint: 't-lilac' },
  { glyph: 'labcoat', cat: 'lab', tint: 't-mint' }, { glyph: 'kettle', cat: 'hostel', tint: 't-rose' },
  { glyph: 'fan', cat: 'hostel', tint: 't-stone' }, { glyph: 'chair', cat: 'hostel', tint: 't-sand' },
  { glyph: 'cycle', cat: 'cycles', tint: 't-peach' }, { glyph: 'racket', cat: 'cycles', tint: 't-rose' }
];
let draft = { pick: -1, cond: 'Good' };
function postView() {
  draft = { pick: -1, cond: 'Good' };
  view.innerHTML = `
    <div class="pagehead">
      <a class="backlink" href="#/" aria-label="Back"><svg viewBox="0 0 24 24" fill="none"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      <div><h1>Sell something</h1><p>Free, students only, live for 14 days</p></div>
    </div>
    <div class="form">
      <div class="field">
        <label>Photo</label>
        <button class="photopick" type="button" id="photoSlot">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1L9 4h6l1.5 2h1A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12.5" r="3.2" stroke="currentColor" stroke-width="1.7"/></svg>
          <b>Add a photo</b><span>Tap the camera, or pick a picture below</span>
        </button>
        <div class="picker" id="picker"></div>
      </div>
      <div class="field">
        <label for="f-title">What is it</label>
        <input class="input" id="f-title" maxlength="60" placeholder="Casio FX-991EX calculator" autocomplete="off">
      </div>
      <div class="field">
        <label for="f-price">Your price</label>
        <div class="affix"><span class="rupee">₹</span><input class="input" id="f-price" inputmode="numeric" maxlength="6" placeholder="450" autocomplete="off"></div>
      </div>
      <div class="field">
        <label>Condition</label>
        <div class="seg" id="f-cond">
          ${['Like new', 'Good', 'Fair'].map(c => `<button type="button" data-cond="${c}" class="${c === 'Good' ? 'on' : ''}">${c}</button>`).join('')}
        </div>
      </div>
      <div class="formfoot">
        <button class="btn btn-primary btn-block" type="button" id="publish">Publish listing</button>
        <p class="hint">Goes live immediately. You can mark it sold any time from My listings.</p>
      </div>
    </div>`;
  paintPicker();
  $('#photoSlot').onclick = () => { $('#picker').scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Pick the picture that looks most like it'); };
  $$('#f-cond button').forEach(b => b.onclick = () => { draft.cond = b.dataset.cond; $$('#f-cond button').forEach(x => x.classList.toggle('on', x === b)); });
  $('#f-price').oninput = e => { e.target.value = e.target.value.replace(/[^\d]/g, ''); };
  $('#publish').onclick = publish;
}
function paintPicker() {
  const slot = $('#photoSlot');
  $('#picker').innerHTML = PICKER.map((o, i) =>
    `<button type="button" data-i="${i}" class="${i === draft.pick ? 'on' : ''}" aria-label="${catLabel(o.cat)} picture"><div class="tile ${o.tint}">${svg(o.glyph)}</div></button>`).join('');
  $$('#picker button').forEach(b => b.onclick = () => { draft.pick = +b.dataset.i; paintPicker(); });
  if (draft.pick < 0) {
    slot.classList.remove('filled');
    slot.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1L9 4h6l1.5 2h1A2.5 2.5 0 0 1 20 8.5v8A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-8Z" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12.5" r="3.2" stroke="currentColor" stroke-width="1.7"/></svg>
      <b>Add a photo</b><span>Tap the camera, or pick a picture below</span>`;
    return;
  }
  const p = PICKER[draft.pick];
  slot.classList.add('filled');
  slot.innerHTML = `<div class="tile ${p.tint}">${svg(p.glyph)}</div><span class="re">Change</span>`;
}
function publish() {
  const title = $('#f-title').value.trim();
  const price = parseInt($('#f-price').value, 10);
  if (title.length < 3) { $('#f-title').focus(); toast('Give it a name buyers will recognise'); return; }
  if (!price || price <= 0) { $('#f-price').focus(); toast('Add a price in rupees'); return; }
  if (price > 50000) { toast('Above ₹50,000? Message the cell instead, this is for campus stuff'); return; }
  if (draft.pick < 0) { $('#picker').scrollIntoView({ behavior: 'smooth', block: 'center' }); toast('Pick a picture for it first'); return; }
  const p = PICKER[draft.pick];
  const l = {
    id: 'u' + Date.now(), title, price, cond: draft.cond, cat: p.cat, glyph: p.glyph, tint: p.tint,
    seller: { name: 'You', branch: 'CSE', year: 'final yr' }, own: true, status: 'live',
    asked: 0, desc: '', createdAt: Date.now(), expiresAt: Date.now() + 14 * DAY
  };
  store.listings.unshift(l);
  save();
  ui.cat = 'all'; ui.q = ''; $('#q').value = '';
  paintChips();
  location.hash = '#/';
  setTimeout(() => toast('Your listing is live for 14 days'), 60);
}

/* ---------- my listings ---------- */
function mineView() {
  const mine = store.listings.filter(l => l.own);
  const liveOnes = mine.filter(l => l.status === 'live');
  const soldOnes = mine.filter(l => l.status === 'sold');
  const row = l => `
    <div class="rowitem${l.status === 'sold' ? ' sold' : ''}">
      <div class="tile ${l.tint}">${svg(l.glyph)}</div>
      <div class="ri-b">
        <div class="price"><small>₹</small>${new Intl.NumberFormat('en-IN').format(l.price)}</div>
        <div class="card-title">${esc(l.title)}</div>
        <div class="card-meta">${l.status === 'sold' ? '<span class="soldtag">Sold</span>' : `<span class="cond ${condClass(l.cond)}">${esc(l.cond)}</span><span class="expiry${daysLeft(l) <= 3 ? ' soon' : ''}">${expLabel(l)}</span>`}<span class="asked" style="margin-left:auto">${l.asked} asked</span></div>
      </div>
      ${l.status === 'live' ? `<button class="markbtn" type="button" data-sold="${l.id}"><svg viewBox="0 0 24 24" fill="none"><path d="M4 12.5 9 17.5 20 6.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>Sold</button>` : ''}
    </div>`;
  view.innerHTML = `
    <div class="pagehead">
      <div><h1>My listings</h1><p>${liveOnes.length} live · ${soldOnes.length} sold</p></div>
      <button class="btn btn-primary" type="button" id="newBtn" style="margin-left:auto;height:40px;padding:0 14px;font-size:13px;flex:none">Sell</button>
    </div>
    <div class="mine">
      ${liveOnes.length ? liveOnes.map(row).join('') : `<div class="empty" style="margin-top:14px"><b>Nothing live</b><p>Post something and it shows up here, first in the grid.</p></div>`}
      ${soldOnes.length ? `<div class="section-head"><h2 style="font-size:14px">Sold</h2><span class="count">${soldOnes.length}</span></div>${soldOnes.map(row).join('')}` : ''}
      <p class="hint" style="text-align:left;margin-top:18px">Live listings drop off on their own after 14 days. Tap Sold the moment it goes, so nobody messages you for something that is gone.</p>
    </div>`;
  $$('[data-sold]').forEach(b => b.onclick = () => markSold(b.dataset.sold));
  $('#newBtn').onclick = () => { location.hash = '#/post'; };
}
function markSold(id) {
  const l = find(id);
  l.status = 'sold';
  save();
  mineView();
  toast('Marked sold. It is off the grid.', { label: 'Undo', fn: () => { l.status = 'live'; save(); mineView(); toast('Back on the grid'); } });
}

/* ---------- threads list ---------- */
function threadsView() {
  const rows = Object.keys(store.threads).map(id => ({ l: find(id), th: store.threads[id] })).filter(x => x.l);
  view.innerHTML = `
    <div class="pagehead"><div><h1>Chats</h1><p>${rows.length ? rows.length + ' conversation' + (rows.length > 1 ? 's' : '') : 'Nothing yet'}</p></div></div>
    <div class="mine">
      ${rows.length ? rows.map(({ l, th }) => {
        const last = th.msgs[th.msgs.length - 1];
        return `<button class="thread-row" type="button" data-th="${l.id}" style="width:100%;text-align:left">
          <div class="av">${esc((l.own ? 'BU' : l.seller.name.slice(0, 2)).toUpperCase())}</div>
          <div class="tb">
            <b>${l.own ? 'Buyer' : esc(l.seller.name)}
              <svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5 4.5 6v6.2c0 4.6 3.2 8 7.5 9.3 4.3-1.3 7.5-4.7 7.5-9.3V6L12 2.5Z" fill="currentColor" opacity=".16"/><path d="m8.8 12.2 2.2 2.2 4.2-4.4" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </b>
            <p>${last ? esc(last.text) : 'No messages yet'}</p>
            <span class="item">${esc(l.title)}</span>
          </div>
        </button>`;
      }).join('') : `<div class="empty" style="margin-top:14px"><b>No chats yet</b><p>Tap I'm interested on a listing and the conversation starts here.</p></div>`}
    </div>`;
  $$('[data-th]').forEach(b => b.onclick = () => openThread(b.dataset.th));
}

/* ---------- router ---------- */
function route() {
  const h = location.hash.replace(/^#/, '') || '/';
  const p = h.split('/').filter(Boolean);
  closeSheet();
  if (p[0] === 'l' && p[1]) { paintChrome('detail'); detailView(p[1]); }
  else if (p[0] === 'post') { paintChrome('post'); postView(); }
  else if (p[0] === 'mine') { paintChrome('mine'); mineView(); }
  else if (p[0] === 'threads') { paintChrome('threads'); threadsView(); }
  else { paintChrome('home'); homeView(); }
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* ---------- chrome handlers ---------- */
$('#q').oninput = e => {
  ui.q = e.target.value;
  $('#searchWrap').classList.toggle('has-val', !!ui.q);
  if (!location.hash || location.hash === '#/') renderGrid();
};
$('#qClear').onclick = e => { e.preventDefault(); $('#q').value = ''; ui.q = ''; $('#searchWrap').classList.remove('has-val'); renderGrid(); $('#q').focus(); };
$('#filterBtn').onclick = () => {
  ui.sort = (ui.sort + 1) % 3;
  const names = ['Newest first', 'Price: low to high', 'Ending soonest'];
  toast(names[ui.sort]);
  if (!location.hash || location.hash === '#/') renderGrid();
};
$('#sellBtn').onclick = () => { location.hash = '#/post'; };
$('#deskSell').onclick = () => { location.hash = '#/post'; };
$('#locBtn').onclick = () => toast('MAIT for now. Other IPU colleges come after this one works');
$('#avatarBtn').onclick = () => toast('Adhiraj · CSE, final year · verified');

/* ---------- boot ---------- */
paintChips();
if (!location.hash) location.hash = '#/';
route();
