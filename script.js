/* =========================================================
   SRI VARI RICE MANDI – website script (used by every page)
   ---------------------------------------------------------
   ✔ EDIT YOUR PRODUCTS HERE.
   • PRICES: put your daily prices in your Google Sheet (see PRICE_SHEET_URL
     below). Empty price = "Price on WhatsApp".
   • price: (optional) fixed price per kg, used only if the sheet has no price.
   • sizes: bag / packet sizes in kg for that rice, e.g. [5, 10, 26] or [1].
   • cat: daily | tiffin | biryani  (filter buttons)
   • photo: product photo in assets/products/ (vertical 600 × 800 works best)
   • The FIRST product is shown first on the website (put your best seller there).
   ========================================================= */
const WHATSAPP_NUMBER = '918608549877';   // orders arrive on this WhatsApp number
const SHOP = 'Sri Vari Rice Mandi';
const BAG_SIZES = [5, 10, 26];         // default sizes for rice bags
const MAP_START = [13.0020, 80.1110];     // Mangadu – where the order map opens

/* ---------- DAILY PRICES FROM GOOGLE SHEET ----------
   Paste your Google Sheet "Publish to web" CSV link between the quotes.
   Leave it empty ('') to show "Price on WhatsApp" for every rice.          */
const PRICE_SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRIkXPi4RVaVcS2CaaN3SBx5DtYxsn37INmEIbe4zrvP0wVJzNyvItIS5xpNJ6iB_-HEY3t7DsCUB05/pub?gid=2136403618&single=true&output=csv';

const PRODUCTS = [
  { id:'royal-bullet', name:'Royal Bullet Rice', ta:'ராயல் புல்லட் அரிசி', cat:'daily', photo:'royal-bullet', tag:'Best seller',
    desc:'Sortex-cleaned Jeera rice – our best-selling rice for everyday meals.', sizes:BAG_SIZES, price:null },
  { id:'krishna-ponni', name:'Krishna Ponni Boiled Rice', ta:'கிருஷ்ணா பொன்னி புழுங்கல் அரிசி', cat:'daily', photo:'krishna-ponni',
    desc:'No.1 Ponni boiled rice from Mannachanallur. Soft and non-sticky for daily meals.', sizes:BAG_SIZES, price:null },
  { id:'krishna-rajabogam', name:'Krishna Rajabogam Rice', ta:'கிருஷ்ணா ராஜபோகம் அரிசி', cat:'daily', photo:'krishna-rajabogam',
    desc:'Premium quality Rajabogam rice from Arani – a first choice for daily cooking.', sizes:BAG_SIZES, price:null },
  { id:'veera-shivaji-arani', name:'Veera Shivaji Rajabogam Rice', ta:'வீர சிவாஜி ராஜபோகம் – ஆரணி', cat:'daily', photo:'veera-shivaji-arani',
    desc:'Traditional-taste Rajabogam rice from Arani. Stones, broken and black rice removed.', sizes:BAG_SIZES, price:null },
  { id:'thangamayil', name:'Thangamayil Rajabogam Rice', ta:'தங்கமயில் ராஜபோகம் அரிசி', cat:'daily', photo:'thangamayil-rajabogam',
    desc:'VIP special Sortex rice – No.1 premium Rajabogam for feasts and daily meals.', sizes:BAG_SIZES, price:null },
  { id:'rajamurugan', name:'Rajamurugan Rajabogam Rice', ta:'ராஜமுருகன் ராஜபோகம் அரிசி', cat:'daily', photo:'rajamurugan-rajabogam',
    desc:'No.1 Rajabogam rice from Sri Bharath Modern Rice Mill – a trusted choice for daily meals.', sizes:BAG_SIZES, price:null },
  { id:'simmarajha', name:'Simmarajha Rajabogam Old Rice', ta:'சிம்மராஜா ராஜபோகம் பழைய அரிசி', cat:'daily', photo:'simmarajha-rajabogam', tag:'Old rice',
    desc:'Aged Rajabogam rice that cooks separate and fluffy.', sizes:BAG_SIZES, price:null },
  { id:'airlines-vip', name:'Airlines Premier VIP Rice', ta:'ஏர்லைன்ஸ் பிரிமியர் அரிசி', cat:'daily', photo:'airlines-vip',
    desc:'T.P.M No.1 VIP rice – clean white rice for everyday cooking.', sizes:BAG_SIZES, price:null },
  { id:'veera-sivaji-5kg', name:'Veera Sivaji Rajabogam (5 kg bag)', ta:'வீர சிவாஜி ராஜபோகம்', cat:'daily', photo:'veera-sivaji-5kg',
    desc:'Sortex-cleaned No.1 Rajabogam in a handy 5 kg carry bag.', sizes:[5], price:null },
  { id:'malli-idly-dosa', name:'Malli Idly & Dosa Rice', ta:'மல்லி இட்லி & தோசை அரிசி', cat:'tiffin', photo:'idly-dosa-malli', tag:'Soft idli',
    desc:'Special rice for soft idli and crispy dosa batter.', sizes:BAG_SIZES, price:null },
  { id:'india-gate-basmati', name:'India Gate Basmati – Feast Rozzana', ta:'இந்தியா கேட் பாசுமதி அரிசி', cat:'biryani', photo:'india-gate-basmati', tag:'Biryani',
    desc:'Pure basmati in a 1 kg packet – fluffy and non-sticky for biryani, pulao and fried rice.', sizes:[1], price:null },
  { id:'heritage-basmati', name:'Heritage Basmati – Super Dubar', ta:'ஹெரிடேஜ் பாசுமதி அரிசி', cat:'biryani', photo:'heritage-basmati', tag:'Biryani',
    desc:'Classic basmati rice in a 1 kg packet for biryani and pulao.', sizes:[1], price:null }
];

{
document.documentElement.classList.add('js');
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const store = {
  get(k, d){ try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch {} }
};
const waLink = text => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
const imgUrl = p => `assets/products/${p.photo}.webp`;
const imgSmall = p => `assets/products/${p.photo}-360.webp`;   // phone-size copy (fast load)
const sizeOk = i => byId[i.id] && byId[i.id].sizes.includes(i.size);
const rupee = n => '₹' + Number(n).toLocaleString('en-IN');
// price of ONE bag/packet of this size (from the Google Sheet, or the optional per-kg price)
const bagPrice = (p, size) => (p.prices && p.prices[size]) || (p.price ? p.price * size : null);
const priceHTML = (p, size) => { const v = bagPrice(p, size); return v ? `${rupee(v)} <small>per ${size} kg ${size === 1 ? 'packet' : 'bag'}</small>` : 'Price on WhatsApp'; };
const cleanPhone = v => { let d = String(v).replace(/\D/g, ''); if (d.length === 12 && d.startsWith('91')) d = d.slice(2); if (d.length === 11 && d.startsWith('0')) d = d.slice(1); return d; };
const validPhone = v => /^[6-9]\d{9}$/.test(cleanPhone(v));

/* ---------- cart (shared by all pages) ---------- */
let cart = store.get('svrm-cart', []).filter(sizeOk);
// Order already opened in WhatsApp and the page is loaded again (refresh) → start with an empty cart.
// The order is kept for the "Order again" button.
if (cart.length && store.get('svrm-sent', null) === JSON.stringify(cart)){
  cart = []; store.set('svrm-cart', []); store.set('svrm-sent', null);
}
const saveCart = () => { store.set('svrm-cart', cart); updateCount(); };
function updateCount(){
  const n = cart.reduce((a, i) => a + i.qty, 0), kg = cart.reduce((a, i) => a + i.size * i.qty, 0);
  $$('.cart-count').forEach(b => b.textContent = n);
  $$('.cart-sum-text').forEach(b => b.textContent = n ? `${n} item${n > 1 ? 's' : ''} • ${kg} kg` : 'No rice added yet');
  document.body.classList.toggle('has-items', n > 0);
}
function totals(){
  const kg = cart.reduce((a, i) => a + i.size * i.qty, 0);
  const bags = cart.reduce((a, i) => a + i.qty, 0);
  const amt = cart.length && cart.every(i => bagPrice(byId[i.id], i.size)) ? cart.reduce((a, i) => a + bagPrice(byId[i.id], i.size) * i.qty, 0) : null;
  return { kg, bags, amt };
}

/* ---------- toast ---------- */
let tt;
function toast(text, action, href){
  const t = $('#toast'); if (!t) return;
  t.textContent = text;
  if (action){ const a = document.createElement('a'); a.href = href; a.textContent = action; a.className = 'toast-link'; t.append(a); }
  t.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('show'), 4200);
}

/* ---------- products grid ---------- */
const grid = $('#productGrid');
if (grid){
  let filter = 'all', query = new URLSearchParams(location.search).get('q') || '';
  $$('.search input').forEach(i => i.value = query);   // desktop (menu bar) and mobile (top) search boxes
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="card" data-id="${p.id}">
      <div class="card-img"><img src="${imgUrl(p)}" srcset="${imgSmall(p)} 360w, ${imgUrl(p)} 600w" sizes="(max-width:600px) 46vw, (max-width:1180px) 30vw, 290px" width="600" height="800" loading="lazy" decoding="async" alt="${esc(p.name)} bag">${p.tag ? `<span class="tag${p.tag === 'Best seller' ? ' best' : ''}">${esc(p.tag)}</span>` : ''}</div>
      <div class="card-body">
        <h3>${esc(p.name)}</h3>
        <div class="tname">${esc(p.ta)}</div>
        <p>${esc(p.desc)}</p>
        <div class="price">${priceHTML(p, p.sizes[p.sizes.length - 1])}</div>
        <div class="opt-label">${p.sizes.length === 1 && p.sizes[0] === 1 ? 'Packet size' : 'Bag size'}</div>
        <div class="sizes">${p.sizes.map(s => { const on = s === p.sizes[p.sizes.length - 1]; return `<button type="button" data-size="${s}" class="${on ? 'on' : ''}" aria-pressed="${on}">${s} kg${s === 1 ? ' packet' : ''}</button>`; }).join('')}</div>
        <div class="buy">
          <div class="qty">
            <button type="button" data-step="-1" aria-label="Fewer bags">−</button>
            <input type="number" min="1" max="999" value="1" aria-label="Number of bags">
            <button type="button" data-step="1" aria-label="More bags">+</button>
          </div>
          <button type="button" class="add">Add to Order</button>
        </div>
      </div>
    </article>`).join('');

  grid.addEventListener('click', e => {
    const card = e.target.closest('.card'); if (!card) return;
    const sz = e.target.closest('[data-size]');
    if (sz){ $$('[data-size]', card).forEach(b => { b.classList.toggle('on', b === sz); b.setAttribute('aria-pressed', b === sz); }); $('.price', card).innerHTML = priceHTML(byId[card.dataset.id], +sz.dataset.size); return; }
    const st = e.target.closest('[data-step]');
    if (st){ const inp = $('input', card); inp.value = Math.min(999, Math.max(1, (+inp.value || 1) + +st.dataset.step)); return; }
    const add = e.target.closest('.add'); if (!add) return;
    const id = card.dataset.id, size = +$('[data-size].on', card).dataset.size, qty = Math.max(1, Math.min(999, parseInt($('input', card).value) || 1));
    const ex = cart.find(i => i.id === id && i.size === size);
    ex ? ex.qty += qty : cart.push({ id, size, qty });
    saveCart();
    add.textContent = '✓ Added'; add.classList.add('done');
    setTimeout(() => { add.textContent = 'Add to Order'; add.classList.remove('done'); }, 1400);
    $('input', card).value = 1;
    toast(`${byId[id].name} ${size} kg × ${qty} added`, 'View order', 'order.html');
    $$('.cart-btn,.mnav-order').forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  });

  // Searched rice is shown FIRST (highlighted); the other rice stays below it.
  const applyFilter = () => {
    const q = query.trim().toLowerCase(); let found = 0;
    $$('.card', grid).forEach(c => {
      const p = byId[c.dataset.id];
      const match = !!q && `${p.name} ${p.ta} ${p.desc} ${p.cat} ${p.tag || ''} ${p.sizes.join(' kg ')} kg`.toLowerCase().includes(q);
      c.hidden = !(filter === 'all' || p.cat === filter || match);
      c.classList.toggle('match', match);
      c.style.order = match ? -1 : '';
      if (match) found++;
    });
    const note = $('#searchNote');
    if (note){ note.hidden = !q || !found; note.textContent = `${found} rice found for “${query.trim()}” – shown first.`; }
    $('#emptyMsg').hidden = !q || found > 0;
    $('#emptyQ').textContent = query;
    $('#emptyWa').href = waLink(`Hello ${SHOP}, do you have "${query}"? Please share price and availability.`);
  };
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    $$('.chip').forEach(c => c.classList.toggle('on', c === b)); filter = b.dataset.f; applyFilter();
  });
  $$('.search input').forEach(inp => inp.addEventListener('input', e => { query = e.target.value; $$('.search input').forEach(o => { if (o !== inp) o.value = query; }); filter = 'all'; $$('.chip').forEach(c => c.classList.toggle('on', c.dataset.f === 'all')); applyFilter(); }));
  $$('.search').forEach(fm => fm.addEventListener('submit', e => { e.preventDefault(); document.activeElement?.blur(); applyFilter(); $('#products').scrollIntoView({ behavior: 'smooth' }); }));
  applyFilter();
  if (query) setTimeout(() => $('#products').scrollIntoView(), 300);
}

/* ---------- quick enquiry form ---------- */
if ($('#quickForm')){
  const q = { name:$('#qName'), phone:$('#qPhone'), msg:$('#qMsg') };
  const text = () => `*ENQUIRY – ${SHOP.toUpperCase()}*\nName: ${q.name.value.trim()}\nMobile: ${cleanPhone(q.phone.value)}\n\n${q.msg.value.trim()}`;
  $('#quickForm').addEventListener('input', () => { $('#qErr').hidden = true; $$('#quickForm .invalid').forEach(x => x.classList.remove('invalid')); $('#qSend').href = waLink(text()); });
  $('#quickForm').addEventListener('submit', e => e.preventDefault());
  $('#qSend').addEventListener('click', e => {
    const bad = !q.name.value.trim() ? [q.name, 'Please enter your name.'] : !validPhone(q.phone.value) ? [q.phone, 'Please enter a valid 10-digit mobile number.'] : !q.msg.value.trim() ? [q.msg, 'Please tell us what you need.'] : null;
    if (bad){ e.preventDefault(); bad[0].classList.add('invalid'); bad[0].focus(); $('#qErr').textContent = bad[1]; $('#qErr').hidden = false; return; }
    $('#qSend').href = waLink(text());
    toast('Your enquiry is ready in WhatsApp – please tap Send there.');
  });
  $('#qClear')?.addEventListener('click', () => {
    q.name.value = ''; q.phone.value = ''; q.msg.value = '';
    $('#qErr').hidden = true; $$('#quickForm .invalid').forEach(x => x.classList.remove('invalid'));
    $('#qSend').href = waLink(text()); q.name.focus();
  });
  $('#qSend').href = waLink(text());
}

/* ---------- ORDER PAGE ---------- */
if (document.body.dataset.page === 'order'){
  const f = { name:$('#oName'), phone:$('#oPhone'), addr:$('#oAddr'), when:$('#oWhen'), note:$('#oNote') };
  const saved = store.get('svrm-details', {});
  Object.keys(f).forEach(k => { if (saved[k]) f[k].value = saved[k]; });
  if (saved.type) { const r = $(`input[name=oType][value="${saved.type}"]`); if (r) r.checked = true; }
  let loc = null;            // {lat, lng, how, acc, place}
  let warnedNoPin = false;
  const orderType = () => $('input[name=oType]:checked').value;
  const isDelivery = () => orderType() === 'Delivery';

  function renderItems(){
    $('#cartEmpty').hidden = cart.length > 0;
    $('#clearCart').hidden = !cart.length;
    if (!cart.length) $('#clearConfirm').hidden = true;
    if (typeof renderAgain === 'function') renderAgain();
    if (typeof showSent === 'function') showSent();
    $('#cartItems').innerHTML = cart.map((i, k) => {
      const p = byId[i.id];
      return `<div class="ci">
        <div class="ci-img" style="background-image:url('${imgSmall(p)}')"></div>
        <div><b>${esc(p.name)}</b><small>${i.size} kg ${i.size === 1 ? 'packet' : 'bag'}${bagPrice(p, i.size) ? ' • ' + rupee(bagPrice(p, i.size)) + ' each' : ''}</small></div>
        <div class="ci-ctl"><button type="button" data-k="${k}" data-d="-1" aria-label="One bag less">−</button><output>${i.qty}</output><button type="button" data-k="${k}" data-d="1" aria-label="One bag more">+</button><button type="button" class="rm" data-k="${k}" data-d="x">Remove</button></div>
      </div>`;
    }).join('');
    const t = totals();
    $('#sumLines').innerHTML = cart.length ? cart.map(i => `<div><span>${esc(byId[i.id].name)} ${i.size} kg × ${i.qty}</span><span>${bagPrice(byId[i.id], i.size) ? rupee(bagPrice(byId[i.id], i.size) * i.qty) : i.size * i.qty + ' kg'}</span></div>`).join('') : '<div class="muted">No rice added yet</div>';
    $('#sumTotal').innerHTML = cart.length ? `<span>${t.bags} bag${t.bags > 1 ? 's' : ''} • ${t.kg} kg</span><span>${t.amt ? 'Total ' + rupee(t.amt) : 'Price on WhatsApp'}</span>` : '';
    refreshSend();
  }
  window.svrmRefreshOrder = renderItems;   // re-draw when new prices arrive

  $('#cartItems').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return;
    const k = +b.dataset.k;
    if (b.dataset.d === 'x') cart.splice(k, 1);
    else { cart[k].qty += +b.dataset.d; if (cart[k].qty < 1) cart.splice(k, 1); }
    saveCart(); renderItems();
  });
  /* Clear Cart – only after the customer confirms */
  const sentKey = () => JSON.stringify(cart);            // cart snapshot when WhatsApp was opened
  function showSent(){ $('#orderSent').hidden = !(cart.length && store.get('svrm-sent', null) === sentKey()); }
  function askClear(){ $('#clearConfirm').hidden = false; $('#clearConfirm').scrollIntoView({ behavior:'smooth', block:'center' }); $('#clearYes').focus({ preventScroll:true }); }
  $('#clearCart').addEventListener('click', askClear);
  $('#sentClearBtn').addEventListener('click', askClear);
  $('#clearNo').addEventListener('click', () => { $('#clearConfirm').hidden = true; });
  $('#clearYes').addEventListener('click', () => {
    cart = []; saveCart(); store.set('svrm-sent', null); warnedNoPin = false;
    $('#clearConfirm').hidden = true; $('#oErr').hidden = true;
    renderItems();
    toast('Cart cleared.');
  });

  function syncType(){
    $('#locSection').hidden = !isDelivery();
    $('#pickupNote').hidden = isDelivery();
    if (isDelivery() && map) setTimeout(() => map.invalidateSize(), 50);
  }

  /* ---- map (Leaflet + OpenStreetMap, no API key needed) ---- */
  let map = null, marker = null, accCircle = null;
  const pinIcon = window.L && L.divIcon({ className:'pin-icon', iconSize:[38,48], iconAnchor:[19,46],
    html:'<svg viewBox="0 0 24 30"><path d="M12 0C5.4 0 0 5.2 0 11.6 0 20.3 12 30 12 30s12-9.7 12-18.4C24 5.2 18.6 0 12 0z" fill="#4e0b1e"/><circle cx="12" cy="11.5" r="4.6" fill="#e2c46a"/></svg>' });
  try {
    if (!window.L) throw new Error('no leaflet');
    map = L.map('map', { scrollWheelZoom:false, attributionControl:false }).setView(MAP_START, 14);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom:19 }).addTo(map);
    map.on('click', e => setLoc(e.latlng.lat, e.latlng.lng, 'Pinned on map'));
  } catch {
    $('#map').hidden = true; $('.map-hint').hidden = true; $('#mapOff').hidden = false;
  }

  function setLoc(lat, lng, how, acc){
    loc = { lat:+lat.toFixed(6), lng:+lng.toFixed(6), how, acc: acc ? Math.round(acc) : null, place:'' };
    warnedNoPin = false;
    if (map){
      if (!marker){
        marker = L.marker([lat, lng], { draggable:true, icon:pinIcon }).addTo(map);
        marker.on('dragend', () => { const p = marker.getLatLng(); setLoc(p.lat, p.lng, 'Pinned on map'); });
      } else marker.setLatLng([lat, lng]);
      if (accCircle){ map.removeLayer(accCircle); accCircle = null; }
      if (acc && acc < 2000) accCircle = L.circle([lat, lng], { radius:acc, color:'#234a2e', weight:1, fillOpacity:.08, interactive:false }).addTo(map);
      map.setView([lat, lng], Math.max(map.getZoom(), 17));
    }
    showLoc();
    reverseGeocode(loc);
  }
  function mapsUrl(){ return `https://www.google.com/maps?q=${loc.lat},${loc.lng}`; }
  function showLoc(){
    const s = $('#locStatus');
    s.className = 'loc-status' + (loc ? ' ok' : '');
    if (!loc){ s.innerHTML = '<svg><use href="#i-pin"/></svg><div><b>No location pinned yet</b><small>Use live location, search, or tap the map.</small></div>'; return; }
    s.innerHTML = `<svg><use href="#i-pin"/></svg><div><b>Location added ✓ <span style="font-weight:500">(${esc(loc.how)}${loc.acc ? `, about ±${loc.acc} m` : ''})</span></b>
      <small>${loc.place ? esc(loc.place) : `${loc.lat}, ${loc.lng}`}</small>
      <a href="${mapsUrl()}" target="_blank" rel="noopener">Check on Google Maps →</a></div>`;
    refreshSend();
  }
  async function reverseGeocode(l){
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&addressdetails=0&lat=${l.lat}&lon=${l.lng}`, { headers:{ 'Accept-Language':'en' } });
      const j = await r.json();
      if (loc === l && j.display_name){
        l.place = j.display_name.split(', ').slice(0, 5).join(', ');
        showLoc();
        if (!f.addr.value.trim()) { f.addr.value = l.place; saveDetails(); refreshSend(); }
      }
    } catch {}
  }

  /* live GPS */
  $('#gpsBtn').addEventListener('click', () => {
    const btn = $('#gpsBtn');
    if (!navigator.geolocation){ toast('Live location is not supported on this phone. Please search or tap the map.'); return; }
    btn.classList.add('busy'); btn.lastChild.textContent = 'Finding you…';
    navigator.geolocation.getCurrentPosition(p => {
      btn.classList.remove('busy'); btn.lastChild.textContent = 'Update live location';
      setLoc(p.coords.latitude, p.coords.longitude, 'Live location', p.coords.accuracy);
      toast('Live location added. Drag the pin if it is not exactly at your house.');
    }, err => {
      btn.classList.remove('busy'); btn.lastChild.textContent = 'Use my live location';
      toast(err.code === 1 ? 'Location permission denied. Please allow location, or search / tap the map.' : 'Could not get your location. Please turn on GPS, or search / tap the map.');
    }, { enableHighAccuracy:true, timeout:15000, maximumAge:0 });
  });

  /* search (manual location) */
  $('#locSearch').addEventListener('submit', async e => {
    e.preventDefault();
    const q = $('#locQuery').value.trim(); if (!q) return;
    const list = $('#locResults'), btn = $('#locSearch .btn');
    btn.classList.add('busy'); btn.textContent = 'Finding…';
    try {
      const r = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&countrycodes=in&viewbox=79.95,13.25,80.35,12.80&q=${encodeURIComponent(q)}`, { headers:{ 'Accept-Language':'en' } });
      const res = await r.json();
      list.innerHTML = res.length ? res.map((x, i) => `<li><button type="button" data-i="${i}">${esc(x.display_name)}</button></li>`).join('') : '<li class="none">No place found. Try a nearby landmark, or tap the map.</li>';
      list.hidden = false;
      list.onclick = ev => {
        const b = ev.target.closest('[data-i]'); if (!b) return;
        const x = res[+b.dataset.i]; list.hidden = true;
        setLoc(+x.lat, +x.lon, 'Searched place');
        toast('Area found. Now drag the pin to your exact house.');
      };
    } catch {
      list.innerHTML = '<li class="none">Search is not working right now. Please use live location or tap the map.</li>'; list.hidden = false;
    }
    btn.classList.remove('busy'); btn.textContent = 'Find';
  });

  /* ---- WhatsApp message ---- */
  function buildOrder(){
    const t = totals(), d = new Date();
    const id = 'SV' + String(d.getDate()).padStart(2, '0') + String(d.getMonth() + 1).padStart(2, '0') + '-' + (Math.floor(Math.random() * 900) + 100);
    const lines = cart.map((i, k) => { const p = byId[i.id]; const unit = i.size === 1 ? 'packet' : 'bag'; return `${k + 1}. ${p.name} – ${i.size} kg × ${i.qty} ${unit}${i.qty > 1 ? 's' : ''}` + (bagPrice(p, i.size) ? ` (${rupee(bagPrice(p, i.size) * i.qty)})` : ''); });
    const out = [
      `*NEW ORDER – ${SHOP.toUpperCase()}*`, `Order No: ${id}`,
      `Date: ${d.toLocaleDateString('en-IN')} ${d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' })}`,
      '', '*Items*', ...lines,
      `Total: ${t.bags} bag${t.bags > 1 ? 's' : ''} / ${t.kg} kg` + (t.amt ? ` – ${rupee(t.amt)}` : ''),
      '', '*Customer*', `Name: ${f.name.value.trim()}`, `Mobile: ${cleanPhone(f.phone.value)}`, `Order type: ${orderType()}`
    ];
    if (isDelivery()){
      out.push(`Address: ${f.addr.value.trim()}`);
      if (loc) out.push('', '*Delivery location*', `${mapsUrl()}`, `(${loc.how}${loc.acc ? `, ±${loc.acc} m` : ''})`);
      else out.push('Location pin: not shared');
    }
    if (f.when.value.trim()) out.push(`Preferred time: ${f.when.value.trim()}`);
    if (f.note.value.trim()) out.push(`Notes: ${f.note.value.trim()}`);
    out.push('', 'Please confirm the price and availability. Thank you!');
    return out.join('\n');
  }
  function orderError(){
    if (!cart.length) return ['Please add at least one rice item.', null];
    if (!f.name.value.trim()) return ['Please enter your name.', f.name];
    if (!validPhone(f.phone.value)) return ['Please enter a valid 10-digit mobile number.', f.phone];
    if (isDelivery() && f.addr.value.trim().length < 8) return ['Please enter your house address.', f.addr];
    return [null, null];
  }
  function refreshSend(){ $('#sendOrder').href = waLink(buildOrder()); $('#sendOrder').classList.toggle('disabled', !!orderError()[0]); }
  function saveDetails(){ store.set('svrm-details', { name:f.name.value, phone:f.phone.value, addr:f.addr.value, when:f.when.value, note:f.note.value, type:orderType() }); }
  const onInput = () => { $$('.invalid').forEach(x => x.classList.remove('invalid')); $('#oErr').hidden = true; syncType(); saveDetails(); refreshSend(); };
  $('#orderForm').addEventListener('input', onInput);
  $('#orderForm').addEventListener('change', onInput);
  f.addr.addEventListener('input', onInput);
  $('#orderForm').addEventListener('submit', e => e.preventDefault());

  $('#sendOrder').addEventListener('click', e => {
    const [msg, field] = orderError(), err = $('#oErr');
    if (msg){
      e.preventDefault(); err.textContent = msg; err.hidden = false;
      if (field){ field.classList.add('invalid'); field.scrollIntoView({ block:'center' }); field.focus({ preventScroll:true }); }
      return;
    }
    if (isDelivery() && !loc && !warnedNoPin){
      e.preventDefault(); warnedNoPin = true;
      err.textContent = 'You have not pinned your location. Pin it for faster delivery, or tap Send again to continue without it.';
      err.hidden = false; $('#locStatus').classList.add('warn'); $('#locSection').scrollIntoView({ behavior:'smooth', block:'start' });
      return;
    }
    $('#sendOrder').href = waLink(buildOrder());
    // WhatsApp is only OPENED here – the customer still has to tap Send.
    // Keep the cart and details; remember the order for "Order again".
    store.set('svrm-last', cart.map(i => ({ ...i })));
    store.set('svrm-sent', sentKey());
    showSent();
    toast('Your order is ready in WhatsApp – please tap Send there.');
  });

  /* order again (same items as the last order) */
  function renderAgain(){
    const last = store.get('svrm-last', []).filter(sizeOk);
    const box = $('#orderAgain');
    box.hidden = !last.length || cart.length > 0;
    if (last.length) $('#againList').textContent = last.map(i => `${byId[i.id].name} ${i.size} kg × ${i.qty}`).join(', ');
    return last;
  }
  $('#againBtn').addEventListener('click', () => {
    cart = renderAgain().map(i => ({ ...i })); saveCart();
    renderItems();
    toast('Last order added. Check your details and send.');
  });

  syncType(); renderItems(); showLoc();
}

/* ---------- nav, page transitions, reveal ---------- */
const menuBtn = $('#menuBtn'), links = $('#navLinks');
// mobile: the Menu button opens a slide-in side menu (laptop/desktop never shows this button)
const side = $('#sideNav'), scrim = $('#sideScrim'), isMobile = () => matchMedia('(max-width:900px)').matches;
function openSide(){ if (!side) return; scrim.hidden = false; requestAnimationFrame(() => { side.classList.add('open'); scrim.classList.add('show'); });
  side.setAttribute('aria-hidden', 'false'); menuBtn.setAttribute('aria-expanded', 'true'); document.body.classList.add('side-open'); setTimeout(() => $('#sideClose')?.focus(), 250); }
function closeSide(){ if (!side?.classList.contains('open')) return; side.classList.remove('open'); scrim.classList.remove('show');
  side.setAttribute('aria-hidden', 'true'); menuBtn.setAttribute('aria-expanded', 'false'); document.body.classList.remove('side-open'); setTimeout(() => { scrim.hidden = true; }, 280); }
menuBtn?.addEventListener('click', () => {
  if (isMobile() && side) { side.classList.contains('open') ? closeSide() : openSide(); return; }
  const o = links.classList.toggle('open'); menuBtn.setAttribute('aria-expanded', o);
});
$('.menu-label')?.addEventListener('click', e => { e.stopPropagation(); menuBtn.click(); });
// mobile: menu button at the left of the top search bar opens the same side menu
$('#mMenuBtn')?.addEventListener('click', e => { e.stopPropagation(); side?.classList.contains('open') ? closeSide() : openSide(); $('#mMenuBtn').setAttribute('aria-expanded', side?.classList.contains('open')); });
$('#sideClose')?.addEventListener('click', closeSide);
scrim?.addEventListener('click', closeSide);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSide(); });
$$('.sn-links a').forEach(a => a.addEventListener('click', closeSide));
addEventListener('resize', () => { if (!isMobile()) closeSide(); });
// swipe left on the side menu to close it
let sx = null;
side?.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive:true });
side?.addEventListener('touchend', e => { if (sx !== null && sx - e.changedTouches[0].clientX > 60) closeSide(); sx = null; }, { passive:true });
// mobile: hide the bottom bar while the on-screen keyboard is open, so it never covers a form field
document.addEventListener('focusin', e => { if (e.target.matches('input:not([type=radio]),textarea')) document.body.classList.add('typing'); });
document.addEventListener('focusout', () => setTimeout(() => { if (!document.activeElement?.matches?.('input:not([type=radio]),textarea')) document.body.classList.remove('typing'); }, 50));
// close the phone menu when tapping anywhere outside it
document.addEventListener('click', e => {
  if (links?.classList.contains('open') && !e.target.closest('#navLinks,#menuBtn')){ links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
});

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const nativeVT = 'onpagereveal' in window && CSS.supports?.('view-transition-name', 'none');
document.addEventListener('click', e => {
  const a = e.target.closest('a[href]');
  if (!a || reduce || nativeVT || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
  const href = a.getAttribute('href');
  if (!/^[\w-]+\.html(\?|#|$)/.test(href) || href.split('#')[0] === location.pathname.split('/').pop()) return;
  e.preventDefault(); document.body.classList.add('leaving');
  setTimeout(() => { location.href = href; }, 200);
});
window.addEventListener('pageshow', () => document.body.classList.remove('leaving'));

const revealObs = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting){ en.target.classList.add('in'); revealObs.unobserve(en.target); }
}), { threshold:.18, rootMargin:'0px 0px -40px 0px' }) : null;
$$('.reveal').forEach(el => revealObs ? revealObs.observe(el) : el.classList.add('in'));

/* blog: timeline fills as you scroll */
const fill = $('#trackFill');
if (fill){
  const journey = $('.journey .wrap');
  const onScroll = () => {
    const r = journey.getBoundingClientRect(), vh = innerHeight;
    const pct = Math.min(1, Math.max(0, (vh * .55 - r.top) / r.height));
    fill.style.height = (pct * 100) + '%';
  };
  addEventListener('scroll', onScroll, { passive:true }); addEventListener('resize', onScroll); onScroll();
}

/* ---------- daily prices from the Google Sheet ---------- */
function applyPrices(map){
  if (!map) return;
  PRODUCTS.forEach(p => { p.prices = map[p.id] || null; });
  $$('.card').forEach(c => { const p = byId[c.dataset.id], on = $('[data-size].on', c); if (p && on) $('.price', c).innerHTML = priceHTML(p, +on.dataset.size); });
  window.svrmRefreshOrder?.(); updateCount();
}
function parseCSV(text){
  const rows = []; let row = [], cell = '', q = false;
  for (let k = 0; k < text.length; k++){
    const ch = text[k];
    if (q){ if (ch === '"' && text[k + 1] === '"'){ cell += '"'; k++; } else if (ch === '"') q = false; else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ','){ row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r'){ if (ch === '\r' && text[k + 1] === '\n') k++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length){ row.push(cell); rows.push(row); }
  return rows;
}
function sheetToPrices(text){
  const rows = parseCSV(text).filter(r => r.some(c => c.trim()));
  if (rows.length < 2) return null;
  const head = rows[0].map(h => h.trim().toLowerCase());
  const idCol = head.findIndex(h => h === 'id' || h === 'code');
  if (idCol < 0) return null;
  const sizeCols = {};
  head.forEach((h, k) => { const m = h.match(/^(\d+)\s*kg/); if (m) sizeCols[k] = +m[1]; });
  const map = {};
  rows.slice(1).forEach(r => {
    const id = (r[idCol] || '').trim(); if (!byId[id]) return;
    const pr = {};
    for (const k in sizeCols){ const v = parseFloat(String(r[k] || '').replace(/[^0-9.]/g, '')); if (v > 0) pr[sizeCols[k]] = v; }
    if (Object.keys(pr).length) map[id] = pr;
  });
  return map;
}
applyPrices(store.get('svrm-prices', null));          // last known prices show instantly
if (PRICE_SHEET_URL){
  fetch(PRICE_SHEET_URL + (PRICE_SHEET_URL.includes('?') ? '&' : '?') + 't=' + Date.now(), { cache:'no-store' })
    .then(r => r.ok ? r.text() : Promise.reject())
    .then(t => { const m = sheetToPrices(t); if (m){ store.set('svrm-prices', m); applyPrices(m); } })
    .catch(() => {});                                   // sheet not reachable: keep last prices / "Price on WhatsApp"
} else { store.set('svrm-prices', null); applyPrices({}); }

$('#year').textContent = new Date().getFullYear();
updateCount();
}
