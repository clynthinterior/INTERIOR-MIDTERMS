// script.js — navigation, modal, teams + merch, cart (localStorage)

// navigation helper
function go(page) {
  window.location.href = page;
}

// header year
document.getElementById && (() => {
  const y = new Date().getFullYear();
  const el1 = document.getElementById('year');
  const el2 = document.getElementById('year2');
  const el3 = document.getElementById('year3');
  if(el1) el1.textContent = y;
  if(el2) el2.textContent = y;
  if(el3) el3.textContent = y;
})();

// Modal (generic)
function openArticle(title, body){
  const modal = document.getElementById('modal');
  if(!modal) return;
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent = body;
  modal.classList.remove('hidden');
}
function closeModal(){ const m=document.getElementById('modal'); if(m) m.classList.add('hidden'); }

function openSubscribe(){
  alert('Subscribe to VCT Hub newsletter — demo popup.');
}
function openPrivacy(){ alert('Privacy policy — demo.'); }
function openTerms(){ alert('Terms — demo.'); }

// ----------------- TEAMS -----------------
const TEAMS = [
  {
    id: 'NRG',
    name: 'NRG',
    region: 'na',
    img: 'nrgesports.jpg',
    roster: [
      { name: 'Mada', role: 'Duelist' },
      { name: 'Brawk', role: 'Initiator' },
      { name: 's0m', role: 'Controller' },
      { name: 'Skuba', role: 'Sentinel' },
      { name: 'Ethan', role: 'Flex' }
    ]
  },
  {
    id: 'Fnatic',
    name: 'Fnatic',
    region: 'eu',
    img: 'fnc.jpg',
    roster: [
      { name: 'Alfajer', role: 'Sentinel' },
      { name: 'Kaajak', role: 'Duelist' },
      { name: 'Boaster', role: 'Controller' },
      { name: 'Crashies', role: 'Initiator' },
      { name: 'Chronicle', role: 'Flex' }
    ]
  },
  {
    id: 'Paper Rex',
    name: 'Paper Rex',
    region: 'apac',
    img: 'paper rex.jpg',
    roster: [
      { name: 'f0rsaken', role: 'Controller' },
      { name: 'something', role: 'Duelist' },
      { name: 'PatMeni', role: 'Initiator' },
      { name: 'd4v4i', role: 'Sentinel' },
      { name: 'Forsaken', role: 'Flex' }
    ]
  }
];

// populate teams page
function populateTeams(){
  const grid = document.getElementById('teamGrid');
  if(!grid) return;
  grid.innerHTML = '';
  TEAMS.forEach(t=>{
    const div = document.createElement('div');
    div.className = 'team-card';
    div.innerHTML = `
      <img src="${t.img}" alt="${t.name}" />
      <h3>${t.name}</h3>
      <p style="color:#666">Region: ${t.region.toUpperCase()}</p>
      <button class="btn btn-primary" onclick="openRoster('${t.id}')">View Roster</button>
    `;
    grid.appendChild(div);
  });
}

// filter teams
function filterTeams(){
  const q = (document.getElementById('searchTeam') || {}).value || '';
  const region = (document.getElementById('regionFilter') || {}).value || 'all';
  const grid = document.getElementById('teamGrid');
  if(!grid) return;
  grid.innerHTML = '';
  const filtered = TEAMS.filter(t=>{
    const matchQ = q.trim()==='' || t.name.toLowerCase().includes(q.toLowerCase()) || t.roster.some(p=>p.name.toLowerCase().includes(q.toLowerCase()));
    const matchRegion = region==='all' || t.region===region;
    return matchQ && matchRegion;
  });
  filtered.forEach(t=>{
    const div = document.createElement('div');
    div.className = 'team-card';
    div.innerHTML = `
      <img src="${t.img}" alt="${t.name}" />
      <h3>${t.name}</h3>
      <p style="color:#666">Region: ${t.region.toUpperCase()}</p>
      <button class="btn btn-primary" onclick="openRoster('${t.id}')">View Roster</button>
    `;
    grid.appendChild(div);
  });
}

function openRoster(teamId){
  const team = TEAMS.find(t=>t.id===teamId);
  if(!team) return;
  const modal = document.getElementById('rosterModal');
  if(!modal) return;
  document.getElementById('rosterTitle').textContent = `${team.name} — Roster`;
  const body = document.getElementById('rosterBody');
  body.innerHTML = '';
  team.roster.forEach(p=>{
    const div = document.createElement('div');
    div.style.padding = '8px 0';
    div.innerHTML = `<strong>${p.name}</strong> — <span style="color:#666">${p.role}</span>`;
    body.appendChild(div);
  });
  modal.classList.remove('hidden');
}
function closeRoster(){ const m=document.getElementById('rosterModal'); if(m) m.classList.add('hidden'); }

// ----------------- MERCH + CART -----------------
const MERCH = [
  { id:'jersey', title:'VALORANT Champions 2025 // Jersey', price:1800, img:'jersey.jpg' },
  { id:'hoodie', title:'VALORANT Champions 2025 // Born to Burn Zip Hoodie', price:2200, img:'hoodie.jpg' },
  { id:'cap', title:'VALORANT Champions 2025 // Born to Burn Hat', price:650, img:'cap.jpg' },
  { id:'mousepad', title:'VALORANT Champions 2025 // Necklace', price:799, img:'necklace.jpg' }
];

function populateMerch(){
  const grid = document.getElementById('merchGrid');
  if(!grid) return;
  grid.innerHTML = '';
  MERCH.forEach(m=>{
    const div = document.createElement('div');
    div.className = 'merch-item';
    div.innerHTML = `
      <img src="${m.img}" alt="${m.title}" />
      <h4>${m.title}</h4>
      <div class="price">₱${m.price}</div>
      <div style="margin-top:8px">
        <button class="btn btn-outline" onclick="viewItem('${m.id}')">View</button>
        <button class="btn btn-primary" onclick="addToCart('${m.id}')">Add to Cart</button>
      </div>
    `;
    grid.appendChild(div);
  });
}

// CART util (persist in localStorage)
const CART_KEY = 'vct_cart_v1';
function getCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)||'[]'); }catch(e){return [];} }
function saveCart(cart){ localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function addToCart(itemId){
  const item = MERCH.find(m=>m.id===itemId); if(!item) return;
  const cart = getCart();
  cart.push(item);
  saveCart(cart);
  updateCartUI();
  flashMessage(`${item.title} added to cart`);
}
function clearCart(){ localStorage.removeItem(CART_KEY); updateCartUI(); flashMessage('Cart cleared'); }
function checkout(){
  const cart = getCart();
  if(cart.length===0){ alert('Cart is empty'); return; }
  const total = cart.reduce((s,i)=>s+i.price,0);
  alert(`Checkout — Total: ₱${total}\n(Thank you! This is a demo.)`);
  clearCart();
}

// cart UI
function updateCartUI(){
  const cart = getCart();
  const count = cart.length;
  const countEls = document.querySelectorAll('#cart-count');
  countEls.forEach(el=>el.textContent = count);
  // merch page panel
  const list = document.getElementById('cartList');
  const totalEl = document.getElementById('cartTotal');
  if(list){
    list.innerHTML = '';
    cart.forEach((it, idx)=>{
      const li = document.createElement('li');
      li.style.marginBottom='8px';
      li.textContent = `${it.title} — ₱${it.price}`;
      list.appendChild(li);
    });
    const total = cart.reduce((s,i)=>s+i.price,0);
    if(totalEl) totalEl.textContent = total;
  }
}

// view item
function viewItem(id){
  const item = MERCH.find(m=>m.id===id);
  if(!item) return;
  openArticle(item.title, `${item.title}\nPrice: ₱${item.price}\nDemo product description.`);
}

// cart panel open
function openCart(){
  const panel = document.getElementById('cartPanel');
  if(!panel) return;
  panel.classList.toggle('hidden');
  updateCartUI();
}
function openCartPanel(){
  const panel = document.getElementById('cartPanel');
  if(panel && panel.classList.contains('hidden')) panel.classList.remove('hidden');
}

// small flash message
function flashMessage(msg){
  const el = document.createElement('div');
  el.textContent = msg;
  el.style.position='fixed';
  el.style.right='20px';
  el.style.bottom='120px';
  el.style.background='var(--red)';
  el.style.color='white';
  el.style.padding='10px 14px';
  el.style.borderRadius='8px';
  el.style.zIndex=9999;
  document.body.appendChild(el);
  setTimeout(()=>{ el.style.opacity=0; setTimeout(()=>el.remove(),300); }, 1500);
}

// ensure cart UI updates across pages
document.addEventListener('DOMContentLoaded', ()=>{ updateCartUI(); });
