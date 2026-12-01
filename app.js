import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL = 'https://yioqasfpmqvhmxrlpzyu.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inlpb3Fhc2ZwbXF2aG14cmxwenl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc3MDgwNjAsImV4cCI6MjEwMzI4NDA2MH0.RjBYJJQjhT-LHZhP5CH9rnx81QH4ZLEYdfLPSwWNyjM';
const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const app = document.querySelector('#app');
const pages = {
  dashboard:['Dashboard','Transport operations overview'],
  bookings:['Master Bookings','Requests → Bookings → Sent to Driver → Completed'],
  checks:['Daily Vehicle Checks','Pre-start and post-shift submissions'],
  transfers:['Submitted Transfer Forms','Completed Transport Service Logs'],
  fleet:['Fleet','Vehicle register and compliance'],
  stock:['Stock','Transport stock register'],
  staff:['Staff','Staff directory'],
  astp:['ASTP Staff List','Driver compliance and documents'],
  incidents:['Incident & Hazard Reporting','Open → In Review → Closed'],
  integrations:['Automations','Automated processes running in the background'],
  sil:['SIL & Care Compliance','Orientation, maintenance, first aid and visitor logs'],
  notifications:['Notifications','Full notification history'],
  billing:['Billing','Subscription, card and payment history']
};
const navIcons = {
  dashboard:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
  bookings:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="17" rx="2"/><path d="M8 2v4M16 2v4M3 10h18"/></svg>',
  checks:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  transfers:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3"/></svg>',
  fleet:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6"/><rect x="1" y="13" width="22" height="6" rx="1"/><circle cx="6.5" cy="19.5" r="1.5"/><circle cx="17.5" cy="19.5" r="1.5"/></svg>',
  stock:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8l-9-5-9 5 9 5 9-5z"/><path d="M3 8v8l9 5 9-5V8M12 13v8"/></svg>',
  staff:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  astp:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z"/></svg>',
  incidents:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  sil:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/></svg>',
  billing:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2"/><path d="M1 10h22"/></svg>',
  integrations:'<svg viewBox="0 0 24 24" class="ic" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
};
const CARE_NAV=[['staff','Staff'],['incidents','Incidents'],['sil','SIL & Care'],['billing','Billing']];
const TRANSPORT_NAV=[['dashboard','Dashboard'],['bookings','Master Bookings'],['checks','Daily Vehicle Checks'],['transfers','Transfer Forms'],['fleet','Fleet'],['stock','Stock'],['astp','ASTP Compliance'],['integrations','Automations'],['billing','Billing']];
const MODE_DEFAULT_PAGE = {care:'sil', transport:'dashboard'};
const MODE_LABEL = {care:'DMS Care', transport:'DMS Transport'};

const state = {
  current:'dashboard', appMode:'transport', silActiveTab:'orientation', loading:false, error:'',
  bookings:[], staff:[], vehicles:[], checks:[], transfers:[], incidents:[], stock:[], astp:[],
  orientation:[], silMaintenance:[], firstAid:[], silVisitors:[], notificationSettings:null,
  feedbackSubs:[], medicationChecks:[], maintenanceRegister:[],
  bookingsShowAll:false, expiryAlertExpanded:false,
  session:null, profile:null, authView:'login', authMessage:'', authError:'', profileMenuOpen:false, pendingProfiles:[],
  notifications:[], notifDropdownOpen:false, notifHovering:false,
  billing:null, billingLoading:false, billingError:''
};
const editState = {}; // pageKey -> boolean, tracks per-tab edit mode

const esc = (value='') => String(value ?? '').replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]));
const fmtDate = v => v ? new Intl.DateTimeFormat('en-AU',{day:'2-digit',month:'short',year:'numeric'}).format(new Date(`${v}T00:00:00`)) : '—';
const fmtTime = v => v ? String(v).slice(0,5) : '—';
const badge = s => `<span class="badge ${String(s||'').toLowerCase().replaceAll(' ','-').replaceAll('/','-')}">${esc(s || '—')}</span>`;
const personName = id => state.staff.find(x=>x.id===id)?.name || 'Unassigned';
const vehicleRego = id => state.vehicles.find(x=>x.id===id)?.rego || '—';
const rowStatusClass = s => {
  const v = String(s||'').toLowerCase();
  if(v.includes('complet')||v.includes('closed')||v.includes('active')) return 'row-completed';
  if(v.includes('cancel')) return 'row-cancelled';
  if(v.includes('review')) return 'row-review';
  if(v.includes('pending')||v.includes('open')) return 'row-pending';
  return '';
};

let firstLoad = true;

async function loadData(){
  if(firstLoad){ app.innerHTML = splashScreen(); }
  state.loading=true; state.error=''; if(!firstLoad) render();
  const queries = await Promise.all([
    supabase.from('bookings').select('*').order('booking_date',{ascending:false}).limit(500),
    supabase.from('staff').select('*').order('name'),
    supabase.from('vehicles').select('*').order('rego'),
    supabase.from('vehicle_checks').select('*').order('created_at',{ascending:false}).limit(500),
    supabase.from('transfer_logs').select('*').order('created_at',{ascending:false}).limit(500),
    supabase.from('incidents').select('*').order('created_at',{ascending:false}).limit(500),
    supabase.from('stock_items').select('*').order('name'),
    supabase.from('astp_compliance').select('*').order('created_at',{ascending:false}),
    supabase.from('orientation_checklists').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('sil_maintenance_checks').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('first_aid_checks').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('sil_visitor_checkins').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('feedback_submissions').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('medication_checks').select('*').order('created_at',{ascending:false}).limit(200),
    supabase.from('maintenance_register').select('*').order('created_at',{ascending:false}).limit(200)
  ]);
  const err = queries.find(q=>q.error)?.error;
  if(err) state.error=err.message;
  [state.bookings,state.staff,state.vehicles,state.checks,state.transfers,state.incidents,state.stock,state.astp,state.orientation,state.silMaintenance,state.firstAid,state.silVisitors,state.feedbackSubs,state.medicationChecks,state.maintenanceRegister] = queries.map(q=>q.data||[]);
  const {data:ns} = await supabase.from('notification_settings').select('*').eq('entity_type','vehicle_expiry').maybeSingle();
  state.notificationSettings = ns;
  try{ const {data:sch}=await supabase.from('jotform_form_schemas').select('form_id,questions'); state.formSchemas=Object.fromEntries((sch||[]).map(r=>[r.form_id,r.questions])); }catch{ state.formSchemas={}; }
  state.loading=false; firstLoad=false; state.refreshedAt=Date.now(); render();
  loadBilling();
  setTimeout(()=>{ if(state.current==='dashboard') render(); }, 5000);
}

function splashScreen(){
  return `<div class="splash-screen">
    <div class="splash-ring-wrap">
      <div class="splash-ring"></div>
      <img class="splash-logo" src="https://dmsassistedtransport.com.au/wp-content/uploads/2025/09/favicon-300x300.jpg" alt="DMS" onerror="this.style.display='none'">
    </div>
    <div class="splash-text">Loading DMS Workspace…</div>
  </div>`;
}

async function refreshWithSplash(){
  const overlay = document.createElement('div');
  overlay.innerHTML = splashScreen();
  const el = overlay.firstElementChild;
  document.body.appendChild(el);
  const start = Date.now();
  await loadData();
  const elapsed = Date.now()-start;
  const wait = Math.max(0, 1000-elapsed);
  setTimeout(()=>el.remove(), wait);
}

function shell(body){
  const [title,sub] = pages[state.current];
  const activeNav = state.appMode==='care' ? CARE_NAV : TRANSPORT_NAV;
  return `<div class="bg-blobs"></div><div class="app-shell"><aside class="sidebar">
    <div class="brand"><img class="brand-mark brand-logo" src="https://dmsassistedtransport.com.au/wp-content/uploads/2025/09/favicon-300x300.jpg" alt="DMS" onerror="this.outerHTML='<div class=&quot;brand-mark&quot;>D</div>'">DMS Workspace</div>
    <div class="mode-switcher">
      <button class="mode-tab ${state.appMode==='transport'?'active':''}" data-mode="transport">🚐 DMS Transport</button>
      <button class="mode-tab ${state.appMode==='care'?'active':''}" data-mode="care">🏠 DMS Care</button>
    </div>
    <div class="nav-section">${state.appMode==='care'?'Care':'Operations'}</div>
    ${activeNav.map(([id,n])=>`<div class="nav-item ${id===state.current?'active':''}" data-page="${id}">${navIcons[id]}${n}</div>`).join('')}
  </aside><main class="main"><header class="topbar"><span class="topbar-label">${state.appMode==='care'?'🏠':'🚐'} ${MODE_LABEL[state.appMode]}</span><div class="top-actions">${state.session?bellIcon():''}<button class="btn" id="refreshBtn">↻ Refresh</button>${profileMenu()}</div></header>
  <div class="content">${billingBanner()}<div class="page-title"><div><h1>${title}</h1><p>${sub}</p></div>${state.current==='bookings'?'<button class="btn primary" id="newBookingBtn">+ New booking</button>':''}</div>
  ${state.error?`<div class="error-banner">${esc(state.error)}</div>`:''}${state.loading?'<div class="loading-bar">Loading live data…</div>':''}${body}</div></main></div>`;
}

/* ===================== Generic editable-table system ===================== */

function editToggle(pageKey){
  const on = !!editState[pageKey];
  return `<button class="btn ${on?'editing':''}" data-edit-toggle="${pageKey}">${on?'✓ Done':'✎ Edit'}</button>`;
}

// cell renderers — all carry data-e* attributes read by the single generic handler
function eText(table,stateKey,id,key,value,{type='text',cast='',disabled=false}={}){
  return `<input data-etable="${table}" data-estate="${stateKey}" data-eid="${id}" data-ekey="${key}" data-ecast="${cast}" type="${type}" value="${esc(value??'')}" ${disabled?'disabled':''}>`;
}
function eSelect(table,stateKey,id,key,value,opts,{cast='',disabled=false,blank=true}={}){
  return `<select data-etable="${table}" data-estate="${stateKey}" data-eid="${id}" data-ekey="${key}" data-ecast="${cast}" ${disabled?'disabled':''}>${blank?'<option value=""></option>':''}${opts.map(o=>{
    const val = typeof o==='object'?o.value:o; const lab = typeof o==='object'?o.label:o;
    return `<option value="${esc(val)}" ${String(value??'')===String(val)?'selected':''}>${esc(lab)}</option>`;
  }).join('')}</select>`;
}
function eStaffSelect(table,stateKey,id,key,value,{disabled=false}={}){
  return eSelect(table,stateKey,id,key,value,state.staff.map(s=>({value:s.id,label:s.name})),{disabled,blank:true}).replace('<option value=""></option>','<option value="">Unassigned</option>');
}
function eExtra(table,stateKey,id,extraKey,value,{disabled=false}={}){
  return `<input data-etable="${table}" data-estate="${stateKey}" data-eid="${id}" data-eextra="${extraKey}" value="${esc(value??'')}" ${disabled?'disabled':''}>`;
}
function extraKeysOf(arr){const keys=new Set();arr.forEach(r=>Object.keys(r.extra||{}).forEach(k=>keys.add(k)));return [...keys];}

async function genericFieldChange(el){
  const table = el.dataset.etable, stateKey = el.dataset.estate, id = el.dataset.eid, cast = el.dataset.ecast, extraKey = el.dataset.eextra;
  const td = el.closest('td');
  let patch;
  if(extraKey){
    const row = state[stateKey]?.find(r=>r.id===id);
    const extra = {...(row?.extra||{}), [extraKey]: el.value};
    patch = {extra};
  } else {
    const key = el.dataset.ekey;
    let value = el.value;
    if(cast==='number') value = value===''?null:Number(value);
    else if(cast==='bool-yn') value = value===''?null:value==='YES';
    else if(value==='') value = null;
    patch = {[key]:value};
  }
  const {error} = await supabase.from(table).update(patch).eq('id',id);
  if(error){alert('Could not save: '+error.message);return;}
  const row = state[stateKey]?.find(r=>r.id===id);
  if(row) Object.assign(row, patch);
  if(td){td.classList.remove('cell-saved');void td.offsetWidth;td.classList.add('cell-saved');}
}

async function genericAddRow(table,stateKey,defaults){
  const {data,error} = await supabase.from(table).insert(defaults).select().single();
  if(error){alert('Could not add row: '+error.message);return;}
  state[stateKey].unshift(data); render();
}
async function genericDeleteRow(table,stateKey,id){
  if(!confirm('Delete this row? This cannot be undone.')) return;
  const {error} = await supabase.from(table).delete().eq('id',id);
  if(error){alert('Could not delete: '+error.message);return;}
  state[stateKey] = state[stateKey].filter(r=>r.id!==id); render();
}
async function genericAddField(table,stateKey){
  const name = prompt('New column name (e.g. "Insurance Provider"):');
  if(!name) return;
  const key = name.trim(); if(!key) return;
  for(const row of state[stateKey]){
    if(!(key in (row.extra||{}))){
      const extra = {...(row.extra||{}), [key]:''};
      const {error} = await supabase.from(table).update({extra}).eq('id',row.id);
      if(!error) row.extra = extra;
    }
  }
  render();
}
async function genericDeleteField(table,stateKey,key){
  if(!confirm(`Remove the "${key}" column for every row? This cannot be undone.`)) return;
  for(const row of state[stateKey]){
    if(row.extra && key in row.extra){
      const extra = {...row.extra}; delete extra[key];
      const {error} = await supabase.from(table).update({extra}).eq('id',row.id);
      if(!error) row.extra = extra;
    }
  }
  render();
}

function popOutField(el){
  if(el.tagName==='SELECT') return; // selects open their own dropdown, no need to pop
  const rect = el.getBoundingClientRect();
  el.classList.add('popped-field');
  el.style.left = rect.left+'px'; el.style.top = rect.top+'px';
  // Size to the actual content (not a flat oversized minimum) so narrow columns
  // don't balloon out over neighboring ones — just enough to show full text.
  const contentWidth = (String(el.value||'').length * 7.5) + 34;
  el.style.width = Math.max(rect.width, Math.min(contentWidth, 260))+'px';
}
function unpopField(el){
  el.classList.remove('popped-field');
  el.style.left=''; el.style.top=''; el.style.width='';
}

function zoomControls(key){
  return `<div class="zoom-controls" data-zoom-key="${esc(key)}">
    <button class="zoom-btn" data-zoom-action="out" title="Shrink to fit more">−</button>
    <span class="zoom-pct" data-zoom-display>100%</span>
    <button class="zoom-btn" data-zoom-action="in" title="Enlarge text">+</button>
    <button class="zoom-btn zoom-fit" data-zoom-action="fit" title="Auto-fit width">⤢ Fit</button>
  </div>`;
}
function getZoom(key){
  const saved = localStorage.getItem('zoom:'+key);
  return saved ? parseFloat(saved) : null;
}
function isManualZoom(key){
  return localStorage.getItem('zoomManual:'+key) === '1';
}
function setZoom(key, pct, manual=true){
  pct = Math.max(45, Math.min(150, pct));
  localStorage.setItem('zoom:'+key, pct);
  if(manual) localStorage.setItem('zoomManual:'+key, '1');
  applyZoomToKey(key, pct);
}
function computeFitZoom(wrap){
  const table = wrap.querySelector('table');
  if(!table) return 100;
  const prevZoom = table.style.zoom;
  table.style.zoom = '100%';
  const natural = table.scrollWidth;
  const available = wrap.clientWidth;
  table.style.zoom = prevZoom;
  if(natural<=available || natural===0) return 100;
  return Math.max(45, Math.floor((available/natural)*100));
}
function applyZoomToKey(key, pct){
  document.querySelectorAll(`[data-resize-key="${CSS.escape(key)}"]`).forEach(wrap=>{
    const table = wrap.querySelector('table');
    if(table) table.style.zoom = pct+'%';
  });
  document.querySelectorAll(`.zoom-controls[data-zoom-key="${CSS.escape(key)}"] [data-zoom-display]`).forEach(el=>el.textContent=pct+'%');
}
function restorePanelSizes(){
  document.querySelectorAll('[data-resize-key]').forEach(wrap=>{
    const key = wrap.dataset.resizeKey;
    let pct;
    if(isManualZoom(key)){
      pct = getZoom(key) ?? computeFitZoom(wrap);
    } else {
      pct = computeFitZoom(wrap);
      localStorage.setItem('zoom:'+key, pct);
    }
    applyZoomToKey(key, pct);
  });
  document.querySelectorAll('.zoom-controls').forEach(ctrl=>{
    ctrl.querySelectorAll('[data-zoom-action]').forEach(btn=>{
      btn.onclick=()=>{
        const key = ctrl.dataset.zoomKey;
        const current = getZoom(key) ?? 100;
        const action = btn.dataset.zoomAction;
        if(action==='in') setZoom(key, current+10, true);
        else if(action==='out') setZoom(key, current-10, true);
        else if(action==='fit'){
          const wrap = document.querySelector(`[data-resize-key="${CSS.escape(key)}"]`);
          if(wrap){
            localStorage.removeItem('zoomManual:'+key);
            setZoom(key, computeFitZoom(wrap), false);
          }
        }
      };
    });
  });
}

function wireGenericTable(){
  document.querySelectorAll('[data-etable]').forEach(el=>{
    el.onchange=()=>genericFieldChange(el);
    if(el.tagName==='INPUT' || el.tagName==='SELECT'){
      el.addEventListener('focus',()=>popOutField(el));
      el.addEventListener('blur',()=>unpopField(el));
    }
  });
  document.querySelectorAll('[data-edit-toggle]').forEach(btn=>btn.onclick=()=>{
    const k=btn.dataset.editToggle; editState[k]=!editState[k]; render();
  });
  document.querySelectorAll('[data-add-row]').forEach(btn=>btn.onclick=()=>{
    const [table,stateKey] = btn.dataset.addRow.split('|');
    const defaults = JSON.parse(btn.dataset.addDefaults||'{}');
    genericAddRow(table,stateKey,defaults);
  });
  document.querySelectorAll('[data-add-field]').forEach(btn=>btn.onclick=()=>{
    const [table,stateKey] = btn.dataset.addField.split('|');
    genericAddField(table,stateKey);
  });
  document.querySelectorAll('[data-del-field]').forEach(btn=>btn.onclick=()=>{
    const [table,stateKey,key] = btn.dataset.delField.split('|');
    genericDeleteField(table,stateKey,key);
  });
  document.querySelectorAll('[data-del-row]').forEach(btn=>btn.onclick=()=>{
    const [table,stateKey,id] = btn.dataset.delRow.split('|');
    genericDeleteRow(table,stateKey,id);
  });
}

/* ===================== Dashboard ===================== */

const CHECK_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M4 12l6 6L20 6"/></svg>';
const BELL_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>';
const KEYFOB_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="2" width="10" height="16" rx="4"/><circle cx="12" cy="7" r="1.4" fill="currentColor" stroke="none" class="kf-btn"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><path d="M10 21l2 2 2-2"/></svg>';
const PHONE_ICON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M11 18h2"/></svg>';
const DBLCHECK_ICON1='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M2 12l5 5L18 6"/></svg>';
const DBLCHECK_ICON2='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 12l5 5L24 6"/></svg>';

function cardIcon(kind,extraClass){
  if(kind==='bell') return `<span class="card-anim-ic ${extraClass}"><span class="anim-bell">${BELL_ICON}</span></span>`;
  if(kind==='keyfob') return `<span class="card-anim-ic ${extraClass}"><span class="anim-keyfob">${KEYFOB_ICON}</span><span class="anim-wave"></span></span>`;
  if(kind==='phone') return `<span class="card-anim-ic ${extraClass}"><span class="anim-phone">${PHONE_ICON}</span><span class="anim-badge">${CHECK_ICON}</span></span>`;
  if(kind==='dblcheck') return `<span class="card-anim-ic ${extraClass}"><span class="anim-tick anim-tick1">${DBLCHECK_ICON1}</span><span class="anim-tick anim-tick2">${DBLCHECK_ICON2}</span></span>`;
  return '';
}

function dashboard(){
  const today = new Intl.DateTimeFormat('en-CA',{timeZone:'Australia/Sydney'}).format(new Date());
  const todays = state.bookings.filter(b=>b.booking_date===today);
  const openInc = state.incidents.filter(x=>x.status!=='Closed').length;
  const todayChecks=state.checks.filter(x=>x.check_date===today);
  const daysUntil = d => d ? Math.round((new Date(d)-new Date())/86400000) : null;
  const expiringVehicles = state.vehicles
    .map(v=>{
      const rd=daysUntil(v.rego_expiry), hd=daysUntil(v.hvis_expiry);
      const soonest = [['Registration',v.rego_expiry,rd],['HVIS',v.hvis_expiry,hd]].filter(x=>x[2]!=null && x[2]<=30 && x[2]>=0).sort((a,b)=>a[2]-b[2])[0];
      return soonest ? {rego:v.rego, label:soonest[0], date:soonest[1], days:soonest[2]} : null;
    })
    .filter(Boolean).sort((a,b)=>a.days-b.days).slice(0,5);
  const astpComplete = state.astp.filter(a=>[a.driver_application_url,a.medical_fitness_url,a.wwc_url,a.drivers_licence_url].every(Boolean)).length;
  const showN = state.bookingsShowAll ? state.bookings.length : 3;
  const recentRows = state.bookings.slice(0,showN);
  const remaining = state.bookings.length - recentRows.length;

  const animating = (Date.now()-(state.refreshedAt||0)) < 5000;
  const auto = animating ? 'auto-play' : '';

  return `<div class="cards">
    <div class="card">${cardIcon('phone',auto)}<div class="metric-label">Today's bookings</div><div class="metric-value">${todays.length}</div><div class="metric-sub">Live from Supabase</div></div>
    <div class="card c-blue">${cardIcon('keyfob',auto)}<div class="metric-label">Fleet vehicles</div><div class="metric-value">${state.vehicles.length}</div><div class="metric-sub">${expiringVehicles.length} expiry alert${expiringVehicles.length===1?'':'s'} within 30 days</div></div>
    <div class="card">${cardIcon('dblcheck',auto)}<div class="metric-label">Today's checks</div><div class="metric-value">${todayChecks.length}</div><div class="metric-sub">Pre-start + post-shift</div></div>
    <div class="card c-red">${cardIcon('bell',auto)}<div class="metric-label">Open incidents</div><div class="metric-value">${openInc}</div><div class="metric-sub">Open / In Review</div></div>
  </div>
  <div class="grid-2">
    <div class="panel"><div class="panel-head"><h3>Recent bookings</h3></div>
      ${recentRows.length ? `<div class="table-wrap" data-resize-key="dashboard-bookings"><table class="table"><thead><tr><th>Booking</th><th>Passenger</th><th>Date</th><th>Driver</th><th>Status</th></tr></thead><tbody>${recentRows.map(b=>`<tr data-detail-table="bookings" data-detail-id="${b.id}" class="clickable-check ${rowStatusClass(b.status)}"><td><strong>${esc(b.booking_code)}</strong></td><td>${esc(b.passenger_name||'—')}</td><td>${fmtDate(b.booking_date)}</td><td>${esc(personName(b.driver_id))}</td><td>${badge(b.status)}</td></tr>`).join('')}${remaining>0?`<tr class="show-more-row"><td colspan="5"><button class="link-btn" id="showMoreBookings">Show ${remaining} more →</button></td></tr>`:(state.bookingsShowAll && state.bookings.length>3?`<tr class="show-more-row"><td colspan="5"><button class="link-btn" id="showLessBookings">Show less</button></td></tr>`:'')}</tbody></table></div>` : '<div class="empty">No bookings yet.</div>'}
    </div>
    <div class="panel"><div class="panel-head"><h3>Fleet &amp; Compliance Snapshot</h3></div><div class="panel-body">
      ${expiringVehicles.length ? expiringVehicles.map(v=>`<div class="connection"><strong>${esc(v.rego)}</strong><span class="${v.days<=7?'warn':''}" style="${v.days<=7?'':'color:var(--muted)'}">${esc(v.label)} in ${v.days}d (${fmtDate(v.date)})</span></div>`).join('') : '<div class="connection"><strong>No expiries due soon</strong><span class="ok">All clear</span></div>'}
      <div class="connection"><strong>ASTP document completeness</strong><span class="${astpComplete===state.astp.length?'ok':'warn'}">${astpComplete} / ${state.astp.length} complete</span></div>
      <div class="connection"><strong>Stock items tracked</strong><span>${state.stock.length}</span></div>
    </div></div>
  </div>`;
}

/* ===================== Master Bookings ===================== */

const BOOKING_STATUS_OPTS=['Pending','Booked','Sent to Driver','Completed','Cancelled'];
const FUNDING_OPTS=['NDIS','HCP','Private/Community Transport','Other'];

function bookingsPage(){
  const editing = !!editState.bookings;
  const extraKeys = extraKeysOf(state.bookings);
  if(!state.bookings.length) return `<div class="panel"><div class="panel-head"><h3>Master Bookings</h3><div class="col-actions">${editToggle('bookings')}</div></div><div class="empty">No bookings yet.</div></div>`;
  const cols = ['Booking','Passenger','Date / Time','Pickup','Drop-off','Driver','Vehicle','Funding','Status',...extraKeys];
  return `<div class="panel ${editing?'editing-mode':''}">
    <div class="panel-head"><h3>Master Bookings</h3><div class="col-actions">${zoomControls('bookings')}${editing?`<button class="col-add-btn" data-add-field="bookings|bookings">+ Field</button>`:''}${editToggle('bookings')}</div></div>
    <div class="table-wrap" data-resize-key="bookings"><table class="table"><thead><tr>${cols.map(c=>{
      const isExtra = extraKeys.includes(c);
      return isExtra && editing ? `<th class="col-removable">${esc(c)}<button class="col-del-x" data-del-field="bookings|bookings|${esc(c)}">×</button></th>` : `<th>${esc(c)}</th>`;
    }).join('')}${editing?'<th></th>':''}</tr></thead><tbody>
    ${state.bookings.map(b=>`<tr ${editing?'':`data-detail-table="bookings" data-detail-id="${b.id}"`} class="${editing?'':'clickable-check '}${rowStatusClass(b.status)}">
      <td>${editing?eText('bookings','bookings',b.id,'booking_code',b.booking_code):`<strong>${esc(b.booking_code)}</strong>`}</td>
      <td>${editing?eText('bookings','bookings',b.id,'passenger_name',b.passenger_name):esc(b.passenger_name||'—')}</td>
      <td>${editing?eText('bookings','bookings',b.id,'booking_date',b.booking_date,{type:'date'})+eText('bookings','bookings',b.id,'requested_time',b.requested_time,{type:'time'}):`${fmtDate(b.booking_date)}<br>${fmtTime(b.requested_time)}`}</td>
      <td>${editing?eText('bookings','bookings',b.id,'pickup_location',b.pickup_location):esc(b.pickup_location||'—')}</td>
      <td>${editing?eText('bookings','bookings',b.id,'dropoff_location',b.dropoff_location):esc(b.dropoff_location||'—')}</td>
      <td>${eStaffSelect('bookings','bookings',b.id,'driver_id',b.driver_id,{disabled:false})}</td>
      <td>${editing?eSelect('bookings','bookings',b.id,'vehicle_id',b.vehicle_id,state.vehicles.map(v=>({value:v.id,label:v.rego})),{}):esc(vehicleRego(b.vehicle_id))}</td>
      <td>${editing?eSelect('bookings','bookings',b.id,'funding_type',b.funding_type,FUNDING_OPTS,{}):esc(b.funding_type||'—')}</td>
      <td>${eSelect('bookings','bookings',b.id,'status',b.status,BOOKING_STATUS_OPTS,{blank:false})}</td>
      ${extraKeys.map(k=>`<td>${eExtra('bookings','bookings',b.id,k,(b.extra||{})[k],{disabled:!editing})}</td>`).join('')}
      ${editing?`<td><button class="btn small danger" data-del-row="bookings|bookings|${b.id}">Del</button></td>`:''}
    </tr>`).join('')}
    </tbody></table></div></div>`;
}

function newBookingModal(){
  document.body.insertAdjacentHTML('beforeend',`<div class="modal-backdrop" id="bookingModal"><div class="modal"><div class="modal-head"><h3>New booking</h3><button class="icon-btn" data-close>×</button></div><form id="bookingForm" class="form-grid"><label>Booking ID<input name="booking_code" required placeholder="DMS00136"></label><label>Passenger<input name="passenger_name" required></label><label>Booking date<input name="booking_date" type="date" required></label><label>Time<input name="requested_time" type="time"></label><label class="span-2">Pickup<input name="pickup_location"></label><label class="span-2">Drop-off<input name="dropoff_location"></label><label>Funding<select name="funding_type">${FUNDING_OPTS.map(f=>`<option>${f}</option>`).join('')}</select></label><label>Driver<select name="driver_id"><option value="">Unassigned</option>${state.staff.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label><label>Vehicle<select name="vehicle_id"><option value="">Unassigned</option>${state.vehicles.map(v=>`<option value="${v.id}">${esc(v.rego)}</option>`).join('')}</select></label><label>Status<select name="status">${BOOKING_STATUS_OPTS.map(s=>`<option>${s}</option>`).join('')}</select></label><div class="span-2 modal-actions"><button type="button" class="btn" data-close>Cancel</button><button class="btn primary" type="submit">Create booking</button></div></form></div></div>`);
  document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>document.querySelector('#bookingModal')?.remove());
  document.querySelector('#bookingForm').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));Object.keys(f).forEach(k=>f[k]===''&&(f[k]=null));const {error}=await supabase.from('bookings').insert(f);if(error){alert(error.message);return;}document.querySelector('#bookingModal').remove();await loadData();};
}

/* ===================== Generic simple editable page builder (for Checks/Transfers/Incidents/Stock/Staff/ASTP) ===================== */

function getColumnOrder(key, labels){
  let stored=[]; try{ stored = JSON.parse(localStorage.getItem('colOrder:'+key)||'[]'); }catch{}
  const known = new Set(labels);
  const ordered = stored.filter(l=>known.has(l));
  const missing = labels.filter(l=>!ordered.includes(l));
  return [...ordered, ...missing];
}
function saveColumnOrder(key, labels){
  localStorage.setItem('colOrder:'+key, JSON.stringify(labels));
}
let dragColState = null;
function wireColumnDrag(){
  document.querySelectorAll('th[data-col-label]').forEach(th=>{
    th.ondragstart = e=>{ dragColState = {key: th.dataset.colKey, label: th.dataset.colLabel}; e.dataTransfer.effectAllowed='move'; th.classList.add('col-dragging'); };
    th.ondragend = ()=>th.classList.remove('col-dragging');
    th.ondragover = e=>{ e.preventDefault(); };
    th.ondrop = e=>{
      e.preventDefault();
      if(!dragColState || dragColState.key !== th.dataset.colKey) return;
      const targetLabel = th.dataset.colLabel;
      if(targetLabel===dragColState.label) return;
      const allLabels = [...document.querySelectorAll(`th[data-col-key="${CSS.escape(th.dataset.colKey)}"]`)].map(x=>x.dataset.colLabel);
      const stored = getColumnOrder(th.dataset.colKey, allLabels);
      const fromIdx = stored.indexOf(dragColState.label);
      const toIdx = stored.indexOf(targetLabel);
      if(fromIdx===-1||toIdx===-1) return;
      stored.splice(fromIdx,1);
      stored.splice(toIdx,0,dragColState.label);
      saveColumnOrder(th.dataset.colKey, stored);
      render();
    };
  });
}

function editablePage({pageKey,title,table,stateKey,cols,addDefaults,rowAttrs}){
  const rows = state[stateKey];
  const editing = !!editState[pageKey];
  const extraKeys = extraKeysOf(rows);
  let allCols = [...cols, ...extraKeys.map(k=>({key:'__extra_'+k,label:k,extra:k}))];
  const order = getColumnOrder(stateKey, allCols.map(c=>c.label));
  allCols = order.map(l=>allCols.find(c=>c.label===l)).filter(Boolean);
  return `<div class="panel ${editing?'editing-mode':''}">
    <div class="panel-head"><h3>${title}</h3><div class="col-actions">
      ${zoomControls(stateKey)}
      ${editing?`<button class="col-add-btn" data-add-field="${table}|${stateKey}">+ Field</button>`:''}
      ${editing&&addDefaults!==undefined?`<button class="btn small" data-add-row="${table}|${stateKey}" data-add-defaults='${JSON.stringify(addDefaults)}'>+ Row</button>`:''}
      ${editToggle(pageKey)}
    </div></div>
    ${!rows.length?'<div class="empty">No records yet.</div>':`<div class="table-wrap" data-resize-key="${stateKey}"><table class="table"><thead><tr>${allCols.map(c=>{
      const dragAttrs = `draggable="true" data-col-key="${esc(stateKey)}" data-col-label="${esc(c.label)}"`;
      if(c.extra && editing) return `<th class="col-removable" ${dragAttrs}>${esc(c.label)}<button class="col-del-x" data-del-field="${table}|${stateKey}|${esc(c.extra)}">×</button></th>`;
      return `<th ${dragAttrs}>${esc(c.label)}</th>`;
    }).join('')}${editing?'<th></th>':''}</tr></thead><tbody>
    ${rows.map(r=>{
      const extra = rowAttrs?rowAttrs(r,editing):'';
      const clickable = extra && !editing;
      return `<tr ${extra} class="${clickable?'clickable-check ':''}${c_rowClass(r)}">${allCols.map(c=>{
        if(c.extra) return `<td>${eExtra(table,stateKey,r.id,c.extra,(r.extra||{})[c.extra],{disabled:!editing})}</td>`;
        return `<td>${c.render(r,editing)}</td>`;
      }).join('')}${editing?`<td><button class="btn small danger" data-del-row="${table}|${stateKey}|${r.id}">Del</button></td>`:''}</tr>`;
    }).join('')}
    </tbody></table></div>`}
  </div>`;
}
function c_rowClass(r){ return rowStatusClass(r.status); }

/* Kilometres driven for a post-shift check = its odometer minus the odometer on the matching pre-start
   (same vehicle, most recent pre-start before it, within 48h). */
function matchingPreStart(row){
  if(row.check_type!=='post_shift'||!row.rego) return null;
  const rego=String(row.rego).trim().toLowerCase(); const t=new Date(row.created_at).getTime();
  let best=null;
  for(const c of state.checks){
    if(c.check_type!=='pre_start'||c.odometer==null||!c.rego||String(c.rego).trim().toLowerCase()!==rego) continue;
    const ct=new Date(c.created_at).getTime();
    if(ct>t||t-ct>48*3600*1000) continue;
    if(!best||ct>new Date(best.created_at).getTime()) best=c;
  }
  return best;
}
function kmsDriven(row){
  if(row.check_type!=='post_shift'||row.odometer==null) return null;
  const pre=matchingPreStart(row); if(!pre) return {km:null,reason:'No matching pre-start found'};
  const km=Number(row.odometer)-Number(pre.odometer);
  if(km<0) return {km,start:pre.odometer,reason:'End reading is lower than start — check the odometer entries'};
  if(km>1500) return {km,start:pre.odometer,reason:'Unusually high for one shift — check the odometer entries'};
  return {km,start:pre.odometer};
}
function kmsCell(row){
  if(row.check_type!=='post_shift') return '<span class="muted">—</span>';
  const k=kmsDriven(row); if(!k) return '<span class="muted">—</span>';
  if(k.km==null) return `<span class="muted" title="${esc(k.reason)}">n/a</span>`;
  if(k.reason) return `<span class="badge open" title="${esc(k.reason)}">⚠ ${k.km} km</span>`;
  return `<strong>${k.km.toLocaleString('en-AU')} km</strong>`;
}

function checksPage(){
  return editablePage({
    pageKey:'checks', title:'Daily Vehicle Checks', table:'vehicle_checks', stateKey:'checks',
    addDefaults:{check_type:'pre_start'},
    rowAttrs:(r,editing)=>editing?'':`data-detail-table="checks" data-detail-id="${r.id}"`,
    cols:[
      {label:'Type', render:(r,e)=>e?eSelect('vehicle_checks','checks',r.id,'check_type',r.check_type,[{value:'pre_start',label:'Pre-start'},{value:'post_shift',label:'Post-shift'}],{blank:false}):badge(r.check_type==='pre_start'?'Pre-start':'Post-shift')},
      {label:'Date', render:(r,e)=>e?eText('vehicle_checks','checks',r.id,'check_date',r.check_date,{type:'date'}):fmtDate(r.check_date)},
      {label:'Driver', render:(r,e)=>e?eText('vehicle_checks','checks',r.id,'driver_name',r.driver_name||personName(r.staff_id)):esc(r.driver_name||personName(r.staff_id))},
      {label:'Vehicle', render:(r,e)=>e?eText('vehicle_checks','checks',r.id,'rego',r.rego||vehicleRego(r.vehicle_id)):esc(r.rego||vehicleRego(r.vehicle_id))},
      {label:'Odometer', render:(r,e)=>e?eText('vehicle_checks','checks',r.id,'odometer',r.odometer,{type:'number',cast:'number'}):esc(r.odometer??'—')},
      {label:'KMs Driven', render:(r,e)=>e?'':kmsCell(r)},
      {label:'Compliance', render:(r,e)=>e?'':complianceBadge(r)},
      {label:'Comments', render:(r,e)=>e?eText('vehicle_checks','checks',r.id,'comments',r.comments):esc(truncate(r.comments,60)||'—')},
    ]
  });
}

function transfersPage(){
  return editablePage({
    pageKey:'transfers', title:'Submitted Transfer Forms', table:'transfer_logs', stateKey:'transfers',
    addDefaults:{},
    rowAttrs:(r,editing)=>editing?'':`data-detail-table="transfers" data-detail-id="${r.id}"`,
    cols:[
      {label:'Booking', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'booking_code',r.booking_code):`<strong>${esc(r.booking_code||'—')}</strong>`},
      {label:'Driver', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'driver_name',r.driver_name):esc(r.driver_name||'—')},
      {label:'Vehicle', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'vehicle_used',r.vehicle_used):esc(r.vehicle_used||'—')},
      {label:'Passenger', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'passenger_name',r.passenger_name):esc(r.passenger_name||'—')},
      {label:'Collection', render:(r,e)=>e?(eText('transfer_logs','transfers',r.id,'collection_date',r.collection_date,{type:'date'})+eText('transfer_logs','transfers',r.id,'collection_time',r.collection_time,{type:'time'})):`${fmtDate(r.collection_date)} ${fmtTime(r.collection_time)}`},
      {label:'Pickup', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'pickup_location',r.pickup_location):esc(r.pickup_location||'—')},
      {label:'Drop-off', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'dropoff_location',r.dropoff_location):esc(r.dropoff_location||'—')},
      {label:'Return / Wait', render:(r,e)=>e?eText('transfer_logs','transfers',r.id,'return_booked',r.return_booked):esc([r.return_booked,r.wait_time&&`wait ${r.wait_time}`].filter(Boolean).join(' · ')||'—')},
    ]
  });
}

function incidentPage(){
  return editablePage({
    pageKey:'incidents', title:'Incident & Hazard Reporting', table:'incidents', stateKey:'incidents',
    addDefaults:{status:'Open'},
    rowAttrs:(r,editing)=>editing?'':`data-detail-table="incidents" data-detail-id="${r.id}"`,
    cols:[
      {label:'Status', render:(r,e)=>e?eSelect('incidents','incidents',r.id,'status',r.status,['Open','In Review','Closed'],{blank:false}):badge(r.status)},
      {label:'Date / Time', render:(r,e)=>e?eText('incidents','incidents',r.id,'incident_at',r.incident_at?r.incident_at.slice(0,16):'',{type:'datetime-local'}):(r.incident_at?new Date(r.incident_at).toLocaleString('en-AU'):'—')},
      {label:'Description', render:(r,e)=>e?eText('incidents','incidents',r.id,'description',r.description):esc(r.description||'—')},
      {label:'Location', render:(r,e)=>e?eText('incidents','incidents',r.id,'location',r.location):esc(r.location||'—')},
      {label:'Participant', render:(r,e)=>e?eText('incidents','incidents',r.id,'participant_name',r.participant_name):esc(r.participant_name||'—')},
      {label:'Staff', render:(r,e)=>e?eText('incidents','incidents',r.id,'staff_name',r.staff_name):esc(r.staff_name||'—')},
    ]
  });
}

function stockPage(){
  return editablePage({
    pageKey:'stock', title:'Stock', table:'stock_items', stateKey:'stock',
    addDefaults:{name:'New item'},
    cols:[
      {label:'Item', render:(r,e)=>e?eText('stock_items','stock',r.id,'name',r.name):`<strong>${esc(r.name)}</strong>`},
      {label:'Category', render:(r,e)=>e?eText('stock_items','stock',r.id,'category',r.category):esc(r.category||'—')},
      {label:'Mandatory Qty', render:(r,e)=>e?eText('stock_items','stock',r.id,'mandatory_quantity',r.mandatory_quantity):esc(r.mandatory_quantity||'—')},
      {label:'Expiry', render:(r,e)=>e?eText('stock_items','stock',r.id,'expiry_date',r.expiry_date,{type:'date'}):fmtDate(r.expiry_date)},
      {label:'Notes', render:(r,e)=>e?eText('stock_items','stock',r.id,'notes',r.notes):esc(r.notes||'—')},
    ]
  });
}

function staffPage(){
  return editablePage({
    pageKey:'staff', title:'Staff', table:'staff', stateKey:'staff',
    addDefaults:{name:'New staff member'},
    cols:[
      {label:'Name', render:(r,e)=>e?eText('staff','staff',r.id,'name',r.name):`<strong>${esc(r.name)}</strong>`},
      {label:'Email', render:(r,e)=>e?eText('staff','staff',r.id,'email',r.email,{type:'email'}):esc(r.email||'—')},
      {label:'Phone', render:(r,e)=>e?eText('staff','staff',r.id,'phone',r.phone):esc(r.phone||'—')},
      {label:'Status', render:(r,e)=>e?eText('staff','staff',r.id,'status',r.status):badge(r.status||'Active')},
    ]
  });
}

function astpPage(){
  return editablePage({
    pageKey:'astp', title:'ASTP Staff List', table:'astp_compliance', stateKey:'astp',
    addDefaults:undefined,
    cols:[
      {label:'Staff member', render:(r)=>`<strong>${esc(personName(r.staff_id))}</strong>`},
      {label:'Driver Application', render:(r,e)=>e?eFileUpload('astp_compliance','astp',r.id,'driver_application_url',r.driver_application_url):(r.driver_application_url?fileLinkChip(r.driver_application_url):'—')},
      {label:'Medical Fitness', render:(r,e)=>e?eFileUpload('astp_compliance','astp',r.id,'medical_fitness_url',r.medical_fitness_url):(r.medical_fitness_url?fileLinkChip(r.medical_fitness_url):'—')},
      {label:'WWCC', render:(r,e)=>e?eFileUpload('astp_compliance','astp',r.id,'wwc_url',r.wwc_url):(r.wwc_url?fileLinkChip(r.wwc_url):'—')},
      {label:'Licence', render:(r,e)=>e?eFileUpload('astp_compliance','astp',r.id,'drivers_licence_url',r.drivers_licence_url):(r.drivers_licence_url?fileLinkChip(r.drivers_licence_url):'—')},
      {label:'Notes', render:(r,e)=>e?eText('astp_compliance','astp',r.id,'notes',r.notes):esc(r.notes||'—')},
    ]
  });
}

/* ===================== SIL & Care ===================== */

function silCategoryIcon(key){
  const icons = {
    orientation: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
    silMaintenance: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L2 19l3 3 7.3-7.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-3-3z"/></svg>',
    firstAid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M12 8v8M8 12h8"/></svg>',
    silVisitors: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    feedbackSubs: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    medicationChecks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" transform="rotate(45 12 12)"/><path d="M8 12h8"/></svg>',
    maintenanceRegister: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><path d="M12 9v4M12 17h.01"/></svg>',
  };
  return icons[key] || icons.orientation;
}
function truncate(s, max=44){
  if(!s) return s;
  const str = String(s);
  return str.length>max ? str.slice(0,max)+'…' : str;
}

function silPage(){
  const sub = [
    {key:'orientation', title:'Orientation', table:'orientation_checklists',
     cols:[{label:'Participant',render:(r,e)=>e?eText('orientation_checklists','orientation',r.id,'participant_name',r.participant_name):esc(r.participant_name||'—')},
           {label:'SIL Location',render:(r,e)=>e?eText('orientation_checklists','orientation',r.id,'sil_location',r.sil_location):esc(r.sil_location||'—')},
           {label:'Support Worker',render:(r,e)=>e?eText('orientation_checklists','orientation',r.id,'support_worker_name',r.support_worker_name):esc(r.support_worker_name||'—')},
           {label:'Trainer',render:(r,e)=>e?eText('orientation_checklists','orientation',r.id,'trainer_name',r.trainer_name):esc(r.trainer_name||'—')},
           {label:'Date',render:(r,e)=>e?eText('orientation_checklists','orientation',r.id,'check_date',r.check_date,{type:'date'}):fmtDate(r.check_date)}]},
    {key:'silMaintenance', title:'Maintenance', table:'sil_maintenance_checks',
     cols:[{label:'SIL Location',render:(r,e)=>e?eText('sil_maintenance_checks','silMaintenance',r.id,'sil_location',r.sil_location):esc(r.sil_location||'—')},
           {label:'Support Worker',render:(r,e)=>e?eText('sil_maintenance_checks','silMaintenance',r.id,'support_worker_name',r.support_worker_name):esc(r.support_worker_name||'—')},
           {label:'Date',render:(r,e)=>e?eText('sil_maintenance_checks','silMaintenance',r.id,'check_date',r.check_date,{type:'date'}):fmtDate(r.check_date)},
           {label:'Outside Notes',render:(r,e)=>e?eText('sil_maintenance_checks','silMaintenance',r.id,'outside_notes',r.outside_notes):esc(truncate(r.outside_notes)||'—')},
           {label:'Inside Notes',render:(r,e)=>e?eText('sil_maintenance_checks','silMaintenance',r.id,'inside_notes',r.inside_notes):esc(truncate(r.inside_notes)||'—')},
           {label:'Residents & Pets Notes',render:(r,e)=>e?eText('sil_maintenance_checks','silMaintenance',r.id,'residents_notes',r.residents_notes):esc(truncate(r.residents_notes)||'—')}]},
    {key:'firstAid', title:'First Aid', table:'first_aid_checks',
     cols:[{label:'Staff',render:(r,e)=>e?eText('first_aid_checks','firstAid',r.id,'full_name',r.full_name):esc(r.full_name||'—')},
           {label:'SIL Location',render:(r,e)=>e?eText('first_aid_checks','firstAid',r.id,'sil_location',r.sil_location):esc(r.sil_location||'—')},
           {label:'Items Used',render:(r,e)=>e?eText('first_aid_checks','firstAid',r.id,'items_used',r.items_used):esc(truncate(r.items_used,60)||'—')},
           {label:'Submitted',render:r=>r.created_at?new Date(r.created_at).toLocaleString('en-AU',{dateStyle:'medium',timeStyle:'short'}):'—'}]},
    {key:'silVisitors', title:'Visitors', table:'sil_visitor_checkins',
     cols:[{label:'Visitor',render:(r,e)=>e?eText('sil_visitor_checkins','silVisitors',r.id,'visitor_name',r.visitor_name):esc(r.visitor_name||'—')},
           {label:'SIL Location',render:(r,e)=>e?eText('sil_visitor_checkins','silVisitors',r.id,'sil_location',r.sil_location):esc(r.sil_location||'—')},
           {label:'Reason',render:(r,e)=>e?eText('sil_visitor_checkins','silVisitors',r.id,'reason_for_visit',r.reason_for_visit):esc(truncate(r.reason_for_visit)||'—')},
           {label:'Duration',render:(r,e)=>e?eText('sil_visitor_checkins','silVisitors',r.id,'duration',r.duration):esc(r.duration||'—')},
           {label:'Support Worker',render:(r,e)=>e?eText('sil_visitor_checkins','silVisitors',r.id,'support_worker_name',r.support_worker_name):esc(r.support_worker_name||'—')},
           {label:'Date/Time',render:r=>r.visit_at?new Date(r.visit_at).toLocaleString('en-AU'):'—'}]},
    {key:'feedbackSubs', title:'Feedback & Complaints', table:'feedback_submissions',
     cols:[{label:'Type',render:(r,e)=>e?eText('feedback_submissions','feedbackSubs',r.id,'type',r.type):badge(r.type)},
           {label:'Role',render:(r,e)=>e?eText('feedback_submissions','feedbackSubs',r.id,'respondent_role',r.respondent_role):esc(r.respondent_role||'—')},
           {label:'Name',render:(r,e)=>e?eText('feedback_submissions','feedbackSubs',r.id,'name',r.name):esc(r.name||'—')},
           {label:'Overall Satisfaction',render:(r,e)=>e?eText('feedback_submissions','feedbackSubs',r.id,'overall_satisfaction',r.overall_satisfaction):esc(r.overall_satisfaction||'—')},
           {label:'Date',render:(r,e)=>e?eText('feedback_submissions','feedbackSubs',r.id,'submitted_date',r.submitted_date,{type:'date'}):fmtDate(r.submitted_date||(r.created_at||'').slice(0,10))}]},
    {key:'medicationChecks', title:'Medication Checks (M1)', table:'medication_checks',
     cols:[{label:'Participant',render:(r,e)=>e?eText('medication_checks','medicationChecks',r.id,'participant_name',r.participant_name):esc(r.participant_name||'—')},
           {label:'Medication',render:(r,e)=>e?eText('medication_checks','medicationChecks',r.id,'medication_name',r.medication_name):esc(r.medication_name||'—')},
           {label:'Dose',render:(r,e)=>e?eText('medication_checks','medicationChecks',r.id,'dose',r.dose):esc(truncate(r.dose,50)||'—')},
           {label:'Frequency',render:(r,e)=>e?eText('medication_checks','medicationChecks',r.id,'frequency',r.frequency):esc(truncate(r.frequency,30)||'—')},
           {label:'Correct on Pickup',render:(r,e)=>e?eText('medication_checks','medicationChecks',r.id,'correct_on_pickup',r.correct_on_pickup):(r.correct_on_pickup?badge(r.correct_on_pickup):'—')},
           {label:'Pickup Date',render:(r,e)=>e?eText('medication_checks','medicationChecks',r.id,'pickup_date',r.pickup_date,{type:'date'}):fmtDate(r.pickup_date)}]},
    {key:'maintenanceRegister', title:'Ad Hoc Maintenance', table:'maintenance_register',
     cols:[{label:'Area / Asset',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'area_asset',r.area_asset):esc(r.area_asset||'—')},
           {label:'Issue',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'issue_identified',r.issue_identified):esc(truncate(r.issue_identified)||'—')},
           {label:'Risk',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'risk_level',r.risk_level):badge(r.risk_level)},
           {label:'Responsible',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'responsible_person',r.responsible_person):esc(r.responsible_person||'—')},
           {label:'Date Identified',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'date_identified',r.date_identified,{type:'date'}):fmtDate(r.date_identified)},
           {label:'Action Taken',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'action_taken',r.action_taken):esc(truncate(r.action_taken)||'—')},
           {label:'Date Completed',render:(r,e)=>e?eText('maintenance_register','maintenanceRegister',r.id,'date_completed',r.date_completed,{type:'date'}):fmtDate(r.date_completed)}]},
  ];
  const activeIdx = sub.findIndex(s=>s.key===(state.silActiveTab||'orientation'));
  const activeI = activeIdx===-1?0:activeIdx;
  const active = sub[activeI];
  const activeColor = MONDAY_GROUP_COLORS[activeI % MONDAY_GROUP_COLORS.length];
  const editing = !!editState[active.key];
  const rows = state[active.key];
  return `<div class="sil-tabbar">${sub.map((s,i)=>{
    const color = MONDAY_GROUP_COLORS[i % MONDAY_GROUP_COLORS.length];
    const count = (state[s.key]||[]).length;
    return `<button class="sil-tab ${s.key===active.key?'active':''}" style="--cat-color:${color}" data-sil-tab="${s.key}"><span class="cat-icon">${silCategoryIcon(s.key)}</span>${s.title}<span class="sil-tab-count">${count}</span></button>`;
  }).join('')}</div>
  <div class="panel sil-panel sil-tab-content ${editing?'editing-mode':''}" style="--cat-color:${activeColor}">
    <div class="panel-head"><h3><span class="cat-icon">${silCategoryIcon(active.key)}</span>${active.title}</h3><div class="col-actions">${zoomControls('sil-'+active.key)}${editToggle(active.key)}</div></div>
    ${!rows.length?'<div class="empty">No records yet.</div>':`<div class="table-wrap" data-resize-key="sil-${active.key}"><table class="table"><thead><tr>${active.cols.map(c=>`<th>${esc(c.label)}</th>`).join('')}${editing?'<th></th>':''}</tr></thead><tbody>${rows.map(r=>`<tr ${editing?'':`data-detail-table="${active.key}" data-detail-id="${r.id}"`} class="${editing?'':'clickable-check'}">${active.cols.map(c=>`<td>${c.render(r,editing)}</td>`).join('')}${editing?`<td><button class="btn small danger" data-del-row="${active.table}|${active.key}|${r.id}">Del</button></td>`:''}</tr>`).join('')}</tbody></table></div>`}
  </div>`;
}

/* ===================== Fleet ===================== */

const VEHICLE_STATUS_OPTS=['Pending','Completed','Missing','n/a'];
const VEHICLE_YN_OPTS=['PENDING','YES','NO'];
const VEHICLE_ASTP_OPTS=['RELIEF','PRIMARY','n/a'];
const VEHICLE_GROUP_OPTS=['SUV','Wheelchair Accessible Vehicles','LDV VAN','Hatchback','Other'];
function groupIcon(name){
  const n = String(name||'').toLowerCase();
  if(n.includes('wheelchair')) return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="8" cy="18" r="3"/><path d="M8 18V9a2 2 0 0 1 2-2h1M8 13h6l3 5h3"/><circle cx="17" cy="5" r="1.5"/></svg>';
  if(n.includes('van')) return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 17h2M2 8h13l4 4v5h-2"/><path d="M2 8v9h2"/><rect x="15" y="12" width="6" height="5"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>';
  if(n.includes('hatch')) return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 16l1.5-5.5A2 2 0 0 1 6.4 9h11.2a2 2 0 0 1 1.9 1.5L21 16"/><path d="M3 16h18v3H3z"/><circle cx="7" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/></svg>';
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6"/><rect x="1" y="13" width="22" height="6" rx="1"/><circle cx="6.5" cy="19.5" r="1.5"/><circle cx="17.5" cy="19.5" r="1.5"/></svg>';
}

const MONDAY_GROUP_COLORS = ['#0086C0','#A25DDC','#FF7575','#00C875','#FDAB3D','#579BFC','#BB3354'];
function fleetPage(){
  const editing = !!editState.fleet;
  const extraKeys=extraKeysOf(state.vehicles);
  const groups=[...new Set(state.vehicles.map(v=>v.vehicle_group||'Unassigned'))];
  const cols=['Rego','Group','Status','Make / Model','Year','VIN','Rego Expiry','HVIS Expiry','ASTP Usage','App. Pack','Emergency Equip.','Epi-Pen','Warning Signage','Odometer','Notes',...extraKeys];
  const rowsHtml = groups.map((g,gi)=>{
    const groupColor = MONDAY_GROUP_COLORS[gi % MONDAY_GROUP_COLORS.length];
    const groupRows = state.vehicles.filter(v=>(v.vehicle_group||'Unassigned')===g).map(v=>`<tr>
      <td>${editing?eText('vehicles','vehicles',v.id,'rego',v.rego):`<strong>${esc(v.rego)}</strong>`}</td>
      <td>${editing?eSelect('vehicles','vehicles',v.id,'vehicle_group',v.vehicle_group,VEHICLE_GROUP_OPTS):esc(v.vehicle_group||'—')}</td>
      <td>${editing?eSelect('vehicles','vehicles',v.id,'status',v.status,VEHICLE_STATUS_OPTS):badge(v.status)}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'make_model',v.make_model):esc(v.make_model||'—')}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'year',v.year,{type:'number',cast:'number'}):esc(v.year||'—')}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'vin',v.vin):esc(v.vin||'—')}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'rego_expiry',v.rego_expiry,{type:'date'}):fmtDate(v.rego_expiry)}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'hvis_expiry',v.hvis_expiry,{type:'date'}):fmtDate(v.hvis_expiry)}</td>
      <td>${editing?eSelect('vehicles','vehicles',v.id,'astp_usage',v.astp_usage,VEHICLE_ASTP_OPTS):esc(v.astp_usage||'—')}</td>
      <td>${editing?eFileUpload('vehicles','vehicles',v.id,'application_pack_url',v.application_pack_url):(v.application_pack_url?fileLinkChip(v.application_pack_url):'—')}</td>
      <td>${editing?eSelect('vehicles','vehicles',v.id,'emergency_equipment_label',v.emergency_equipment==null?'':(v.emergency_equipment?'YES':'NO'),VEHICLE_YN_OPTS,{cast:'bool-yn'}):badge(v.emergency_equipment==null?'—':(v.emergency_equipment?'YES':'NO'))}</td>
      <td>${editing?eSelect('vehicles','vehicles',v.id,'epi_pen_label',v.epi_pen==null?'':(v.epi_pen?'YES':'NO'),VEHICLE_YN_OPTS,{cast:'bool-yn'}):badge(v.epi_pen==null?'—':(v.epi_pen?'YES':'NO'))}</td>
      <td>${editing?eSelect('vehicles','vehicles',v.id,'warning_signage_label',v.warning_signage==null?'':(v.warning_signage?'YES':'NO'),VEHICLE_YN_OPTS,{cast:'bool-yn'}):badge(v.warning_signage==null?'—':(v.warning_signage?'YES':'NO'))}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'current_odometer',v.current_odometer,{type:'number',cast:'number'}):esc(v.current_odometer??'—')}</td>
      <td>${editing?eText('vehicles','vehicles',v.id,'notes',v.notes):esc(v.notes||'—')}</td>
      ${extraKeys.map(k=>`<td>${eExtra('vehicles','vehicles',v.id,k,(v.extra||{})[k],{disabled:!editing})}</td>`).join('')}
      ${editing?`<td><button class="btn small danger" data-del-row="vehicles|vehicles|${v.id}">Del</button></td>`:''}
    </tr>`).join('');
    return `<tr class="group-row" style="--gcolor:${groupColor}"><td colspan="${cols.length+(editing?1:0)}" style="background:${groupColor}"><span class="group-title"><span class="group-ic">${groupIcon(g)}</span>${esc(g)} <span class="group-count">${state.vehicles.filter(v=>(v.vehicle_group||'Unassigned')===g).length}</span></span></td></tr>${groupRows}`;
  }).join('');
  return `<div class="panel ${editing?'editing-mode':''}">
    <div class="panel-head"><h3>Fleet — Asset List</h3><div class="col-actions">${zoomControls('fleet')}${editing?`<button class="col-add-btn" data-add-field="vehicles|vehicles">+ Field</button><button class="btn small" data-add-row="vehicles|vehicles" data-add-defaults='{"rego":"NEW VEHICLE","vehicle_group":"Unassigned"}'>+ Vehicle</button>`:''}${editToggle('fleet')}</div></div>
    <div class="table-wrap" data-resize-key="fleet"><table class="table fleet-table"><thead><tr>${cols.map(c=>{
      const isExtra=extraKeys.includes(c);
      return isExtra&&editing?`<th class="col-removable">${esc(c)}<button class="col-del-x" data-del-field="vehicles|vehicles|${esc(c)}">×</button></th>`:`<th>${esc(c)}</th>`;
    }).join('')}${editing?'<th></th>':''}</tr></thead><tbody>${rowsHtml}</tbody></table></div>
  </div>`;
}

/* ===================== Payload display formatting ===================== */

const FIELD_LABELS = {
  q4_typeA:'Vehicle Registration', q5_date:'Date', q40_number:'Odometer', q42_uniqueId:'Unique ID',
  q54_fatigueManagement:'Fatigue Management', q55_emotionalWellbeing:'Emotional Wellbeing',
  q56_tripPlanning:'Trip Planning', q57_medicationAnd:'Medication and Substances',
  q58_emergencyAnd:'Emergency and Safety', q62_brakesAnd:'Brakes and Brake Lights',
  q63_tyreCondition63:'Tyres', q64_headlights64:'Headlights', q65_indicators65:'Indicators',
  q66_headlights66:'Windscreen', q67_headlights67:'Wipers - Front and Back',
  q68_headlights68:'Mirrors - Internal/External', q69_headlights69:'Fuel',
  q71_anyAdditional:'Additional Comments', q85_confirmItems85:'Stock Check',
  q86_driverName:'Driver Name', q87_driverName:'Driver Name', q86_vehicleClean:'Vehicle Clean and in Good Condition',
  q90_uploadA:'Vehicle Log Book Photo', q30_signature:'Signature', q12_driversSignature:'Driver Signature',
  q10_signature:'Signature', q9_vehicleUsed:'Vehicle Used', q38_driverName:'Driver Name',
  q43_typeA:'Passenger Name', q25_typeA25:'Booking ID', q48_typeA48:'Date of Collection',
  q44_pickupLocation:'Pickup Location', q46_dropoffLocation:'Drop-off Location', q49_timeOf:'Time of Collection',
  q50_returnRequired:'Return Booked', q51_waitTime:'Wait Time', q47_anyAdditional:'Additional Notes',
  q28_whatAre:'What Are You Reporting', q42_descriptionOf:'Description', q70_address:'Location',
  q49_staffName:'Staff Name', q69_participantsName:'Participant Name', q34_phoneNumber:'Phone Number',
  q60_typeA:'Full Name', q63_typeA63:'SIL Location', q99_trainer:'Trainer', q67_supportWorker:'Support Worker',
  q122_additionalNotes:'Additional Notes', q57_stock:'First Aid Stock Used',
};
const SYSTEM_KEYS = new Set(['path','slug','event_id','buildDate','submitDate','submitSource','timeToSubmit',
  'uploadServerUrl','newCardFormMobile','jsExecutionTracker','validatedNewRequiredFieldIDs','file','file_server',
  'temp_upload','eventObserver','eventObserverPayment','hiddenPaymentField','payment_version','payment_discount_value',
  'payment_total_checksum','payment_transaction_uuid','paymentSummary','visitedPages']);

function fieldLabel(key){
  return FIELD_LABELS[key] || key.replace(/^q\d+_?/,'').replace(/([A-Z])/g,' $1').replace(/\s+/g,' ').trim().replace(/^./,c=>c.toUpperCase()) || key;
}
function isImageUrl(s){ return typeof s==='string' && (s.startsWith('data:image') || /\.(png|jpe?g|gif|webp)(\?|$)/i.test(s)); }
function isFileUrl(s){ return typeof s==='string' && /^https?:\/\//i.test(s); }
function formatDateObj(v){
  if(v && typeof v==='object' && (v.day||v.month||v.year)){
    const d=v.day?String(v.day).padStart(2,'0'):'', m=v.month?String(v.month).padStart(2,'0'):'', y=v.year||'';
    return [d,m,y].filter(Boolean).join('/');
  }
  return null;
}
function isMatrixShape(v){
  if(!v || typeof v!=='object' || Array.isArray(v)) return false;
  const keys = Object.keys(v).filter(k=>k!=='colIds' && k!=='rowIds');
  return keys.length>0 && keys.every(k=>/^\d+$/.test(k));
}
function extractMatrixCellValues(cell){
  if(Array.isArray(cell)) return cell.filter(Boolean);
  if(cell && typeof cell==='object') return Object.values(cell).filter(Boolean);
  return cell ? [cell] : [];
}
function formatMatrixValue(v){
  const entries = Object.entries(v).filter(([k])=>k!=='colIds' && k!=='rowIds');
  const counts = {};
  let answered = 0;
  entries.forEach(([,cell])=>{
    const vals = extractMatrixCellValues(cell);
    if(vals.length) answered++;
    vals.forEach(x=>{ counts[String(x)] = (counts[String(x)]||0)+1; });
  });
  const total = entries.length;
  const parts = Object.entries(counts).map(([k,c])=>`${esc(k)} (${c})`);
  if(!parts.length) return `<span class="muted">${answered}/${total} answered</span>`;
  return `${parts.join(', ')} <span class="muted">— ${answered}/${total} items</span>`;
}

function renderPayloadValue(key,v){
  if(v==null || v==='') return '<span class="muted">—</span>';
  const dateStr = formatDateObj(v);
  if(dateStr) return esc(dateStr);
  if(isImageUrl(v)) return `<a href="${esc(v)}" target="_blank" rel="noopener"><img src="${esc(v)}" alt="${esc(fieldLabel(key))}" class="payload-thumb"></a>`;
  if(Array.isArray(v)){
    const imgs = v.filter(isImageUrl);
    if(imgs.length) return imgs.map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="${esc(fieldLabel(key))}" class="payload-thumb"></a>`).join(' ');
    return esc(v.filter(Boolean).join(', ')) || '<span class="muted">—</span>';
  }
  if(typeof v==='object'){
    if(isMatrixShape(v)) return formatMatrixValue(v);
    const vals = Object.entries(v).filter(([k])=>k!=='other').map(([,x])=>x);
    const other = v.other;
    const flat = [...vals, other].filter(x=>x!=null && x!=='');
    if(flat.some(isImageUrl)) return flat.filter(isImageUrl).map(u=>`<a href="${esc(u)}" target="_blank" rel="noopener"><img src="${esc(u)}" alt="${esc(fieldLabel(key))}" class="payload-thumb"></a>`).join(' ');
    return esc(flat.map(String).join(', ')) || '<span class="muted">—</span>';
  }
  if(isImageUrl(v)) return `<img src="${esc(v)}" class="payload-thumb">`;
  if(isFileUrl(v)) return fileLinkChip(v);
  return esc(String(v));
}
function fileExtLabel(url){
  const m = String(url).match(/\.([a-z0-9]{2,5})(?:\?|$)/i);
  return m ? m[1].toUpperCase() : 'FILE';
}
function fileLinkChip(url){
  if(isImageUrl(url)) return `<a href="${esc(url)}" target="_blank" rel="noopener"><img src="${esc(url)}" class="payload-thumb payload-thumb-sm" onerror="this.closest('a').outerHTML='<span class=&quot;file-chip file-chip-broken&quot;>Image unavailable (login-protected)</span>'"></a>`;
  if(/\.pdf(\?|$)/i.test(url)) return pdfPreviewHtml(url);
  return `<a class="file-chip" href="${esc(url)}" target="_blank" rel="noopener"><span class="file-chip-ic">${fileExtLabel(url)}</span>Open file ↗</a>`;
}

/* Safe PDF thumbnail: fetches bytes via JS fetch() and renders page 1 to a canvas with pdf.js.
   Never navigates the browser to the raw URL, so it cannot trigger a forced download
   the way <embed>/<iframe> did. Falls back to a plain "Open file" chip if the fetch/CORS/render fails. */
const pdfThumbState = new Map(); // url -> 'pending' | 'done' | 'failed'
let pdfjsLibPromise = null;
function loadPdfJs(){
  if(!pdfjsLibPromise){
    pdfjsLibPromise = import('https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.6.82/pdf.min.mjs').then(lib=>{
      lib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.6.82/pdf.worker.min.mjs';
      return lib;
    });
  }
  return pdfjsLibPromise;
}
function pdfPreviewHtml(url){
  const cid = 'pdfth_'+Math.random().toString(36).slice(2);
  return `<span class="pdf-thumb-wrap" data-pdf-url="${esc(url)}" data-pdf-cid="${cid}">
    <a class="file-chip pdf-chip-fallback" href="${esc(url)}" target="_blank" rel="noopener"><span class="file-chip-ic">PDF</span>Open file ↗</a>
    <a href="${esc(url)}" target="_blank" rel="noopener" class="pdf-canvas-link" hidden><canvas id="${cid}" class="pdf-thumb-canvas"></canvas></a>
  </span>`;
}
async function processPdfThumbs(){
  const wraps = document.querySelectorAll('[data-pdf-url]');
  for(const wrap of wraps){
    const url = wrap.dataset.pdfUrl;
    const cached = pdfThumbState.get(url);
    if(cached==='failed'){ markFailed(wrap); continue; }
    if(cached==='done'){ paintCachedThumb(wrap,url); continue; }
    if(cached==='pending') continue;
    pdfThumbState.set(url,'pending');
    renderOnePdfThumb(wrap,url);
  }
}
function markFailed(wrap){
  // Fallback chip already shows "Open file" — nothing extra to change on failure.
}
const pdfThumbDataUrls = new Map();
function paintCachedThumb(wrap,url){
  const dataUrl = pdfThumbDataUrls.get(url); if(!dataUrl) return;
  const canvasLink = wrap.querySelector('.pdf-canvas-link'); const fallback = wrap.querySelector('.pdf-chip-fallback');
  const img = new Image(); img.className='pdf-thumb-canvas'; img.src=dataUrl;
  canvasLink.innerHTML=''; canvasLink.appendChild(img); canvasLink.hidden=false; fallback.hidden=true;
}
async function renderOnePdfThumb(wrap,url){
  try{
    const lib = await loadPdfJs();
    const res = await fetch(url); if(!res.ok) throw new Error('HTTP '+res.status);
    const buf = await res.arrayBuffer();
    const pdf = await lib.getDocument({data:buf}).promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({scale:1});
    const scale = 130/viewport.width;
    const scaledViewport = page.getViewport({scale});
    const canvas = document.createElement('canvas');
    canvas.width = Math.ceil(scaledViewport.width); canvas.height = Math.ceil(scaledViewport.height);
    const ctx = canvas.getContext('2d');
    await page.render({canvasContext:ctx, viewport:scaledViewport}).promise;
    const dataUrl = canvas.toDataURL('image/png');
    pdfThumbDataUrls.set(url,dataUrl);
    pdfThumbState.set(url,'done');
    document.querySelectorAll(`[data-pdf-url="${CSS.escape(url)}"]`).forEach(w=>paintCachedThumb(w,url));
  }catch(e){
    console.warn('PDF preview failed for', url, '—', e.message||e);
    pdfThumbState.set(url,'failed');
    document.querySelectorAll(`[data-pdf-url="${CSS.escape(url)}"]`).forEach(w=>markFailed(w));
  }
}


/* File upload / replace — uploads to Supabase Storage 'documents' bucket, updates the row's URL column */
function eFileUpload(table,stateKey,id,key,currentUrl){
  const inputId = `upl_${table}_${id}_${key}`.replace(/[^a-zA-Z0-9_]/g,'');
  return `<div class="file-upload-cell">
    ${currentUrl?fileLinkChip(currentUrl):'<span class="muted">No file</span>'}
    <label class="btn small file-upload-btn" for="${inputId}">${currentUrl?'Replace':'Upload'}</label>
    <input type="file" id="${inputId}" class="file-upload-input" accept="application/pdf,image/*"
      data-eupload-table="${table}" data-eupload-state="${stateKey}" data-eupload-id="${id}" data-eupload-key="${key}" data-eupload-old="${esc(currentUrl||'')}">
  </div>`;
}
async function handleFileUpload(input){
  const file = input.files?.[0]; if(!file) return;
  const table = input.dataset.euploadTable, stateKey = input.dataset.euploadState, id = input.dataset.euploadId, key = input.dataset.euploadKey, old = input.dataset.euploadOld;
  const label = input.previousElementSibling;
  const origText = label.textContent; label.textContent='Uploading…';
  const path = `${table}/${id}/${key}-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-]/g,'_')}`;
  const {error:upErr} = await supabase.storage.from('documents').upload(path,file,{upsert:true});
  if(upErr){alert('Upload failed: '+upErr.message); label.textContent=origText; return;}
  const {data:pub} = supabase.storage.from('documents').getPublicUrl(path);
  const newUrl = pub.publicUrl;
  const {error} = await supabase.from(table).update({[key]:newUrl}).eq('id',id);
  if(error){alert('Could not save new file URL: '+error.message); label.textContent=origText; return;}
  const row = state[stateKey]?.find(r=>r.id===id);
  if(row) row[key]=newUrl;
  if(old && old.includes('/documents/')){
    const oldPath = old.split('/documents/')[1];
    if(oldPath) supabase.storage.from('documents').remove([oldPath]).catch(()=>{});
  }
  render();
}




const NEGATIVE = /(missing|not working|fail|failed|fault|broken|damage|damaged|unsafe|defect|issue|problem|low|empty|expired|unavailable|not available|needs? repair)/i;
const EXPECTED_STOCK = ['gloves','surgical masks','sanitiser','cleaning supplies'];
function payloadText(v){
  if(v==null) return '';
  if(Array.isArray(v)) return v.map(payloadText).filter(Boolean).join(', ');
  if(typeof v==='object') return Object.values(v).map(payloadText).filter(Boolean).join(', ');
  return String(v).trim();
}
function checkIssues(row){
  const p=row.payload||{}; if(!Object.keys(p).length) return [];
  const issues=[]; const add=(key,label,msg)=>{if(msg&&!issues.some(x=>x.key===key&&x.message===msg))issues.push({key,label,message:msg});};
  const lower=k=>payloadText(p[k]).toLowerCase();
  if(lower('q54_fatigueManagement') && lower('q54_fatigueManagement')!=='yes') add('q54','Fatigue Management',payloadText(p.q54_fatigueManagement));
  if(lower('q55_emotionalWellbeing') && lower('q55_emotionalWellbeing')!=='yes') add('q55','Emotional Wellbeing',payloadText(p.q55_emotionalWellbeing));
  if(lower('q56_tripPlanning') && lower('q56_tripPlanning')!=='yes') add('q56','Trip Planning',payloadText(p.q56_tripPlanning));
  if(lower('q57_medicationAnd') && lower('q57_medicationAnd')!=='no') add('q57','Medication and Substances',payloadText(p.q57_medicationAnd));
  const passFields={q62_brakesAnd:'Brakes and Brake Lights',q63_tyreCondition63:'Tyres',q64_headlights64:'Headlights',q65_indicators65:'Indicators',q66_headlights66:'Windscreen',q67_headlights67:'Wipers',q68_headlights68:'Mirrors'};
  for(const [key,label] of Object.entries(passFields)){
    const v=p[key]; if(v==null) continue;
    const vals=Array.isArray(v)?v.map(x=>String(x).toLowerCase()):typeof v==='object'?Object.entries(v).filter(([k])=>k!=='other').map(([,x])=>String(x).toLowerCase()):[String(v).toLowerCase()];
    const other=typeof v==='object'&&!Array.isArray(v)?payloadText(v.other):'';
    if(vals.length && !vals.some(x=>['pass','yes','ok','okay'].includes(x))) add(key,label,payloadText(v));
    if(other) add(key,label,other);
  }
  const stock=p.q85_confirmItems85;
  if(stock){
    const selected=(Array.isArray(stock)?stock:Object.entries(stock).filter(([k])=>k!=='other').map(([,v])=>v)).map(x=>String(x).toLowerCase());
    const missing=EXPECTED_STOCK.filter(x=>!selected.includes(x));
    if(missing.length) add('q85','Stock Check',`Missing: ${missing.join(', ')}`);
  }
  return issues;
}
function complianceBadge(row){
  if(!Object.keys(row.payload||{}).length) return '<span class="muted">—</span>';
  const n=checkIssues(row).length;
  return n?`<span class="badge open">⚠ ${n} issue${n===1?'':'s'}</span>`:`<span class="badge completed">✓ Passed</span>`;
}




/* ===================== Submission rendering engine (modal + PDF share this) ===================== */
// Fallback labels for forms whose question layout hasn't been synced from Jotform yet (keyed by form id, then question number).
const FORM_FIELD_LABELS = {
  '260138289199873': {q119:'Date',q63:'SIL / Office Location',q67:'Support Worker Name',q69:'Support Worker Signature',q91:'Outside SIL / Office',q122:'Outside — Additional Notes',q123:'Inside SIL / Office',q125:'Inside — Additional Notes',q127:'Residents and Pets',q128:'Residents and Pets — Additional Notes'},
  '253298991210866': {q60:'Participant Name',q63:'SIL Location',q67:'Support Worker Name',q69:'Support Worker Signature',q76:'Introduction to Colleagues & Participants',q81:'Medication & Handover',q83:'SIL Information & Staff Orientation',q86:'Incident & WHS Policy',q91:'Staff Services & Code of Conduct',q99:'Trainer / Inductor Name',q100:'Trainer / Inductor Signature',q119:'Date',q122:'Additional Notes'},
  '253227624992060': {q60:'Full Name',q63:'SIL Location',q57:'First Aid Stock Used',q66:'Signature'},
  '260138249053858': {q60:'Visitor Full Name',q63:'SIL Location',q66:'Signature',q71:'Reason for Visit',q74:'Estimated Duration of Visit',q75:'Date & Time of Visit',q76:'Name of On-Duty Support Worker'},
  '260628723360052': {q3:'Participant Name',q4:'Participant Date of Birth',q6:'Name of Medication',q7:'Script Received from Doctor',q12:'Script Given to Pharmacy',q13:'Dose',q14:'Frequency',q15:'Correct on Pickup',q16:'Special Instructions from Pharmacist',q18:'Start Date of Pack',q19:'End Date of Pack',q20:'Comments',q21:'Staff Signature',q22:'Pickup Date'},
  '260628687541062': {q4:'Responsible Person',q5:'Date Identified',q6:'Area / Asset',q7:'Issue Identified',q9:'Risk Level',q10:'Temporary Risk Control Taken',q11:'Action Taken',q12:'Date Completed',q14:'Office Address',q16:'Signature'},
  '260618231286052': {q3:'This is a',q4:'I am a',q13:'Overall satisfaction',q15:'Communication & support rating',q25:'Date'},
  '252950383396870': {q80:'Vehicle Requirements',q252:'Quoted Amount ($)',q253:'Passenger Name',q254:'Email Address',q260:'Transport Type',q264:'Payment Method',q265:'Quote Amount ($)',q280:'Quoted Distance (km)',q293:'Terms & Conditions',q297:'Pickup Address',q298:'Drop-off Address',q301:'Contact Number',q302:'Date of Booking',q303:'Collection Time',q304:'Quote Number',q305:'Return Required?',q306:'Wait Time (minutes)',q307:'Wait Time Fee ($)'},
  '253346438293867': {q29:'Date & Time of Booking',q33:'Return trip required?',q80:'Vehicle Type',q253:'Passenger Name',q257:'Mobility Requirements',q260:'Funding Type',q271:'Pickup Address',q273:'Drop-off Address',q286:'Who is completing this form?',q288:'Return trip required?',q293:'Time',q298:'NDIS Participant Full Name',q299:'NDIS Number',q300:'Participant Date of Birth',q301:'NDIS Plan Management Type',q306:'Invoice Recipient Name',q308:'Invoice Email Address',q333:'Terms & Conditions'},
};
function stripHtml(h){return String(h||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&#39;|&rsquo;/g,"'").replace(/\s+/g,' ').trim();}
function qidOf(key){const m=/^q(\d+)_/.exec(key);return m?m[1]:null;}
function prettyKey(key){
  const s=key.replace(/^q\d+_?/,'').replace(/\d+$/,'').replace(/([a-z])([A-Z])/g,'$1 $2').replace(/_/g,' ').trim();
  return s?s.charAt(0).toUpperCase()+s.slice(1):key;
}
function labelOf(formId,key,schema){
  const qid=qidOf(key); const q=qid&&schema?schema[qid]:null;
  if(q&&stripHtml(q.text)) return stripHtml(q.text).replace(/:$/,'');
  if(qid&&FORM_FIELD_LABELS[formId]?.['q'+qid]) return FORM_FIELD_LABELS[formId]['q'+qid];
  if(FIELD_LABELS[key]) return FIELD_LABELS[key];
  return prettyKey(key);
}
function valueToText(v){
  if(v==null) return '';
  if(Array.isArray(v)) return v.map(valueToText).filter(Boolean).join(', ');
  if(typeof v==='object'){
    if(v.year||v.month||v.day){
      const d=formatDateObj(v)||'';
      const t=(v.hour!=null&&v.hour!=='')?` ${v.hour}:${String(v.min??v.minute??'00').padStart(2,'0')} ${v.ampm||''}`.trimEnd():'';
      return d+t;
    }
    if('first' in v||'last' in v) return [v.prefix,v.first,v.middle,v.last,v.suffix].filter(Boolean).join(' ');
    if('addr_line1' in v||'addr_line2' in v||'city' in v) return [v.addr_line1,v.addr_line2,v.city,v.state,v.postal,v.country].filter(Boolean).join(', ');
    if('full' in v) return String(v.full||'');
    if('timeInput' in v) return [v.timeInput,v.ampm].filter(Boolean).join(' ');
    const vals=Object.entries(v).filter(([k])=>k!=='other'&&k!=='datetime').map(([,x])=>valueToText(x)).filter(Boolean);
    if(v.other) vals.push('Other: '+v.other);
    return vals.join(', ');
  }
  return String(v).trim();
}
function collectUrls(v,out=[]){
  if(typeof v==='string'){ if(/^https?:\/\//i.test(v.trim()) && !/\s/.test(v.trim())) out.push(v.trim()); }
  else if(Array.isArray(v)) v.forEach(x=>collectUrls(x,out));
  else if(v&&typeof v==='object') Object.values(v).forEach(x=>collectUrls(x,out));
  return out;
}
function toMatrixRows(v,qs){
  if(Array.isArray(v)&&v.length&&v.every(Array.isArray)) return v;
  if(qs&&qs.type==='control_matrix'&&v&&typeof v==='object'&&!Array.isArray(v)){
    return Object.keys(v).filter(k=>/^\d+$/.test(k)).sort((a,b)=>a-b).map(k=>{const c=v[k]; return Array.isArray(c)?c:(c&&typeof c==='object'?Object.values(c):[c]);});
  }
  return null;
}
const POS_RE=/^(yes|completed|complete|pass|passed|ok|okay|done|compliant|accepted|good|great)$/i;
const NEG_RE=/^(no|fail|failed|not ok|poor|missing)$/i;
function chipClass(a){return POS_RE.test(a)?'yes':NEG_RE.test(a)?'no':'';}
function buildEntries(formId,p,schema){
  const HIDE=new Set(['formID','submissionID']);
  const keys=Object.keys(p||{}).filter(k=>!SYSTEM_KEYS.has(k)&&!HIDE.has(k));
  keys.sort((a,b)=>{
    const qa=qidOf(a), qb=qidOf(b);
    const oa=schema&&qa&&schema[qa]?schema[qa].order:Number(qa)||99999, ob=schema&&qb&&schema[qb]?schema[qb].order:Number(qb)||99999;
    return oa-ob;
  });
  const entries=[];
  for(const k of keys){
    const v=p[k]; if(v==null||v==='') continue;
    const qid=qidOf(k); const qs=qid&&schema?schema[qid]:null;
    const label=labelOf(formId,k,schema);
    const rows=toMatrixRows(v,qs);
    if(rows){
      const labels=qs&&qs.mrows?String(qs.mrows).split('|'):[]; const cols=qs&&qs.mcolumns?String(qs.mcolumns).split('|'):[];
      const out=rows.map((cell,i)=>{
        const cells=(Array.isArray(cell)?cell:[cell]); let answer='',col='';
        for(let j=0;j<cells.length;j++){
          const c=cells[j]; if(c===''||c==null) continue;
          answer=valueToText(c);
          if(cols[j]&&cells.length>1&&cells.length===cols.length&&cols[j].trim().toLowerCase()!==answer.toLowerCase()) col=cols[j].trim();
          break;
        }
        return {label:(labels[i]||'').trim()||`Item ${i+1}`,answer,col};
      });
      const counts={}; out.forEach(r=>{ if(r.answer) counts[r.answer]=(counts[r.answer]||0)+1; });
      const answered=out.filter(r=>r.answer).length;
      const summary=Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([a,n])=>`${n} ${a}`).join(' · ')+(answered<out.length?` · ${out.length-answered} unanswered`:'');
      entries.push({label,kind:'matrix',rows:out,summary});
      continue;
    }
    const urls=collectUrls(v);
    const text=valueToText(v);
    if(urls.length&&(!text||urls.join(', ')===text||urls.every(u=>text.includes(u)))) { entries.push({label,kind:'files',urls}); continue; }
    if(!text) continue;
    entries.push({label,kind:'text',text});
  }
  return entries;
}
function entryValueHtml(e){
  if(e.kind==='matrix') return `<table class="mx">${e.rows.map(r=>`<tr><td class="mx-l">${esc(r.label)}</td><td class="mx-a">${r.answer?`<span class="mx-chip ${chipClass(r.answer)}">${esc(r.answer)}</span>${r.col?` <span class="muted">${esc(r.col)}</span>`:''}`:'<span class="muted">—</span>'}</td></tr>`).join('')}</table>`;
  if(e.kind==='files') return `<div class="file-grid">${e.urls.map(u=>fileLinkChip(u)).join('')}</div>`;
  return `<div class="pre">${esc(e.text)}</div>`;
}
function entriesHtml(entries){
  return entries.map(e=>`<div class="answer-row${e.kind==='matrix'?' matrix':''}"><div class="answer-label">${esc(e.label)}${e.summary?`<div class="mx-summary">${esc(e.summary)}</div>`:''}</div><div class="answer-value">${entryValueHtml(e)}</div></div>`).join('');
}
const HIDDEN_COLUMNS=new Set(['id','extra','payload','created_at','updated_at','source_form_id','source_submission_id','monday_item_id']);
function columnEntries(row){
  return Object.entries(row).filter(([k,v])=>!HIDDEN_COLUMNS.has(k)&&v!=null&&v!=='').map(([k,v])=>{
    const label=k.replace(/_/g,' ').replace(/\burl\b/i,'').replace(/\b\w/g,c=>c.toUpperCase()).trim();
    const t=String(v);
    if(/^https?:\/\//i.test(t)) return {label,kind:'files',urls:[t]};
    if(/_(date|dob)$|^(check_date|booking_date)$/.test(k)&&/^\d{4}-\d{2}-\d{2}$/.test(t)) return {label,kind:'text',text:fmtDate(t)};
    if(/_at$/.test(k)&&/^\d{4}-\d{2}-\d{2}T/.test(t)) return {label,kind:'text',text:new Date(t).toLocaleString('en-AU')};
    return {label,kind:'text',text:t};
  });
}
function submissionEntries(row){
  const p=row.payload||{}; const formId=row.source_form_id||p.formID||'';
  const schema=state.formSchemas?.[formId]||null;
  const e=buildEntries(formId,p,schema);
  return e.length?e:columnEntries(row);
}

/* ===================== PDF export (every submission) ===================== */
const DMS_LOGO_PNG='data:image/png;base64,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';
async function blobToPngOrJpeg(b){
  if(/^image\/(png|jpe?g)$/i.test(b.type)) return await new Promise(res=>{const fr=new FileReader(); fr.onload=()=>res(fr.result); fr.onerror=()=>res(null); fr.readAsDataURL(b);});
  // webp/gif/heic etc: redraw to PNG (the bytes are local, so the canvas is not tainted)
  try{
    const bmp=await createImageBitmap(b); const c=document.createElement('canvas'); c.width=bmp.width; c.height=bmp.height;
    c.getContext('2d').drawImage(bmp,0,0); return c.toDataURL('image/png');
  }catch{ return null; }
}
async function imageToDataUrl(url){
  if(url.startsWith('data:')) return url;
  // 1) direct (works for images with CORS headers, e.g. our own storage)
  try{ const r=await fetch(url); if(r.ok){ const d=await blobToPngOrJpeg(await r.blob()); if(d) return d; } }catch{}
  // 2) through our server proxy (Jotform-hosted signatures and photos)
  try{
    const r=await fetch('/.netlify/functions/image-proxy?url='+encodeURIComponent(url),{headers:{'x-webhook-secret':'29b545104d54fe607afe6f0b6a5f73cd'}});
    if(r.ok){ const d=await blobToPngOrJpeg(await r.blob()); if(d) return d; }
  }catch{}
  return null;
}
async function downloadSubmissionPdf(title,row,entries,issues){
  const {jsPDF}=await import('https://esm.sh/jspdf@2.5.1');
  const doc=new jsPDF({unit:'pt',format:'a4'});
  const W=doc.internal.pageSize.getWidth(), H=doc.internal.pageSize.getHeight(), M=40, CW=W-2*M;
  let y=0;
  let logo=DMS_LOGO_PNG;
  const header=()=>{
    doc.setFillColor(15,23,66); doc.rect(0,0,W,56,'F');
    let tx=M;
    if(logo){ try{ doc.setFillColor(255,255,255); doc.roundedRect(M,6,44,44,6,6,'F'); doc.addImage(logo,'PNG',M+3,9,38,38); tx=M+58; }catch{ logo=null; } }
    if(!logo){ doc.setFillColor(255,255,255); doc.circle(M+20,28,20,'F'); doc.setTextColor(15,23,66); doc.setFont('helvetica','bold'); doc.setFontSize(13); doc.text('DMS',M+20,32,{align:'center'}); tx=M+52; }
    doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(13); doc.text('Disability Mobility and Services',tx,25);
    doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(190,198,230); doc.text('Operations & Compliance Workspace',tx,40);
    y=82;
  };
  const ensure=h=>{ if(y+h>H-M){doc.addPage(); header();} };
  const ascii=s=>String(s).replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[–—]/g,'-').replace(/…/g,'...').replace(/[^\x09\x0A\x0D\x20-\x7E -ÿ]/g,'');
  header();
  doc.setTextColor(15,23,66); doc.setFont('helvetica','bold'); doc.setFontSize(18); doc.text(ascii(title),M,y); y+=20;
  doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(110,118,140);
  const when=row.created_at?new Date(row.created_at).toLocaleString('en-AU'):'';
  doc.text(`Submitted: ${when}   |   Exported: ${new Date().toLocaleString('en-AU')}`,M,y); y+=12;
  if(row.source_submission_id){ doc.text(`Submission ID: ${row.source_submission_id}`,M,y); y+=12; }
  doc.setDrawColor(210,214,225); doc.line(M,y,W-M,y); y+=16;
  if(issues&&issues.length){
    ensure(30); doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.setTextColor(200,40,70); doc.text(`${issues.length} compliance issue(s) found`,M,y); y+=14;
    doc.setFont('helvetica','normal'); doc.setTextColor(60,60,70);
    issues.forEach(i=>{const ls=doc.splitTextToSize(ascii(`- ${i.label}: ${i.message}`),CW); ensure(ls.length*12); doc.text(ls,M,y); y+=ls.length*12;}); y+=8;
  }
  const drawImages=async urls=>{
    for(const u of urls){
      const data=await imageToDataUrl(u); let done=false;
      if(data&&/^data:image\/(png|jpe?g|gif|webp)/i.test(data)){
        try{
          const props=doc.getImageProperties(data); const w=Math.min(220,CW), h=Math.min(120,w*props.height/props.width);
          ensure(h+6); doc.addImage(data,props.fileType||'PNG',M,y,w,h); y+=h+6; done=true;
        }catch{}
      }
      if(!done){ ensure(14); doc.setFontSize(10); doc.setTextColor(40,90,200); doc.textWithLink(/\.(png|jpe?g|gif|webp)(\?|$)/i.test(u)?'[image] open in browser':'[file] open in browser',M,y,{url:u}); y+=14; }
    }
  };
  for(const e of entries){
    ensure(34);
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(110,118,140); doc.text(ascii(e.label).toUpperCase().slice(0,110),M,y);
    if(e.summary){ doc.setFont('helvetica','normal'); doc.text(ascii(e.summary),W-M,y,{align:'right'}); }
    y+=13;
    doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(25,30,50);
    if(e.kind==='matrix'){
      for(const r of e.rows){
        const ls=doc.splitTextToSize(ascii(r.label),CW-110); const h=Math.max(ls.length*13,13);
        ensure(h+2); doc.setTextColor(25,30,50); doc.text(ls,M+8,y);
        if(r.answer){ const c=chipClass(r.answer); doc.setFont('helvetica','bold'); doc.setTextColor(...(c==='yes'?[0,140,80]:c==='no'?[200,40,70]:[60,64,90])); doc.text(ascii(r.answer+(r.col?` (${r.col})`:'')),W-M,y,{align:'right'}); doc.setFont('helvetica','normal'); }
        else { doc.setTextColor(150,155,170); doc.text('-',W-M,y,{align:'right'}); }
        y+=h+2;
      }
    } else if(e.kind==='files'){ await drawImages(e.urls); }
    else { for(const l of doc.splitTextToSize(ascii(e.text),CW)){ ensure(14); doc.text(l,M,y); y+=14; } }
    y+=8;
  }
  if(!entries.length){ doc.setFontSize(10); doc.text('No submission details stored for this record.',M,y); }
  const pages=doc.getNumberOfPages();
  for(let i=1;i<=pages;i++){doc.setPage(i); doc.setFontSize(8); doc.setTextColor(140,146,165); doc.text(`Page ${i} of ${pages}`,W-M,H-18,{align:'right'}); doc.text('Disability Mobility and Services',M,H-18);}
  const safe=title.replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'');
  doc.save(`${safe}-${(row.created_at||new Date().toISOString()).slice(0,10)}.pdf`);
}

const DETAIL_TABLE_MAP = {checks:'vehicle_checks',transfers:'transfer_logs',incidents:'incidents',orientation:'orientation_checklists',silMaintenance:'sil_maintenance_checks',firstAid:'first_aid_checks',silVisitors:'sil_visitor_checkins',bookings:'bookings',feedbackSubs:'feedback_submissions',medicationChecks:'medication_checks',maintenanceRegister:'maintenance_register'};
function genericDetailModal(table,id){
  const source={checks:state.checks,transfers:state.transfers,incidents:state.incidents,orientation:state.orientation,silMaintenance:state.silMaintenance,firstAid:state.firstAid,silVisitors:state.silVisitors,bookings:state.bookings,feedbackSubs:state.feedbackSubs,medicationChecks:state.medicationChecks,maintenanceRegister:state.maintenanceRegister}[table]||[];
  const row=source.find(x=>x.id===id); if(!row)return;
  const titles={checks:row.check_type==='pre_start'?'Pre-start Check':'Post-shift Check',transfers:'Transport Service Log',incidents:'Incident Report',orientation:'Worker Orientation Checklist',silMaintenance:'SIL / Office Maintenance Checklist',firstAid:'First Aid Checklist',silVisitors:'SIL Visitor Check In',bookings:'Booking Submission',feedbackSubs:'Feedback / Complaint',medicationChecks:'M1 Medication Check',maintenanceRegister:'Ad Hoc Maintenance Report'};
  const p=row.payload||{};
  const kmInfo = table==='checks' && row.check_type==='post_shift' ? (()=>{ const k=kmsDriven(row); if(!k) return ''; return k.km==null?`<div class="sub-meta"><span>KMs driven: <b>n/a</b> — ${esc(k.reason)}</span></div>`:`<div class="sub-meta"><span>KMs driven: <b>${k.km.toLocaleString('en-AU')} km</b> (start ${Number(k.start).toLocaleString('en-AU')} → end ${Number(row.odometer).toLocaleString('en-AU')})${k.reason?' — '+esc(k.reason):''}</span></div>`; })() : '';
  const issueSummary = table==='checks' ? (()=>{
    const issues=checkIssues(row);
    return issues.length?`<div class="issue-summary"><strong>⚠ ${issues.length} compliance issue${issues.length===1?'':'s'} found</strong>${issues.map(i=>`<div><b>${esc(i.label)}:</b> ${esc(i.message)}</div>`).join('')}</div>`:(Object.keys(p).length?'<div class="pass-summary"><strong>✓ No compliance issues detected</strong></div>':'');
  })() : '';
  const entries=submissionEntries(row);
  const rows=entries.length?entriesHtml(entries):'<div class="empty">No submission details stored for this record.</div>';
  const when=row.created_at?new Date(row.created_at).toLocaleString('en-AU'):'';
  const meta=`<div class="sub-meta"><span>Submitted <b>${esc(when)}</b></span>${row.source_submission_id?`<span>ID <b>${esc(row.source_submission_id)}</b></span>`:''}</div>`;
  document.body.insertAdjacentHTML('beforeend',`<div class="compliance-modal-backdrop" id="genericDetailModal"><div class="compliance-modal"><div class="compliance-head"><div><h3>${titles[table]||'Submission'}</h3></div><button id="closeGenericDetail">×</button></div><div class="compliance-body">${meta}${kmInfo}${issueSummary}<div class="answers-title">Complete submission</div>${rows}</div><div class="modal-actions" style="padding:14px 22px 20px"><button class="btn primary" id="downloadPdfBtn">⬇ Download PDF</button><button class="btn danger" id="deleteDetailRow">🗑 Delete this record</button></div></div></div>`);
  const close=()=>document.querySelector('#genericDetailModal')?.remove();
  document.querySelector('#closeGenericDetail').onclick=close;
  document.querySelector('#genericDetailModal').onclick=e=>{if(e.target.id==='genericDetailModal')close();};
  document.querySelector('#downloadPdfBtn').onclick=async(e)=>{
    const btn=e.currentTarget; const old=btn.textContent; btn.disabled=true; btn.textContent='Preparing PDF…';
    try{ await downloadSubmissionPdf(titles[table]||'Submission',row,entries,table==='checks'?checkIssues(row):null); }
    catch(err){ alert('Could not create PDF: '+err.message); }
    btn.disabled=false; btn.textContent=old;
  };
  document.querySelector('#deleteDetailRow').onclick=async()=>{
    const realTable = DETAIL_TABLE_MAP[table];
    if(!realTable){alert('Cannot delete: unknown table.');return;}
    if(!confirm('Delete this record? This cannot be undone.')) return;
    const {error} = await supabase.from(realTable).delete().eq('id',id);
    if(error){alert('Could not delete: '+error.message);return;}
    state[table] = state[table].filter(r=>r.id!==id);
    close(); render();
  };
}

/* ===================== Integrations ===================== */

function integrations(){
  const ns = state.notificationSettings || {threshold_days:[30,14]};
  return `<div class="panel"><div class="panel-body">
    <div class="connection"><strong>Jotform Integration</strong><span class="ok">Active</span></div>
    <div class="connection"><strong>Vehicle Expiry Alert</strong><span class="ok">Active</span></div>
    <div class="modal-actions" style="justify-content:flex-start;margin:2px 0 16px">
      <button type="button" class="btn primary" id="sendTestEmailBtn">📧 Send test email</button>
      <button type="button" class="btn" id="backfillBtn">⬇ Import old Jotform submissions</button>
    </div>
    <div id="backfillResult" class="muted" style="margin:-6px 0 14px;font-size:13px;white-space:pre-wrap">${esc(backfillText)}</div>
    <form id="notifSettingsForm" class="form-grid">
      <label class="span-2">Alert Email Interval (days before expiry, comma-separated e.g. 30,14,7)<input name="threshold_days" value="${esc((ns.threshold_days||[]).join(','))}" required></label>
      <div class="span-2 modal-actions"><button class="btn primary" type="submit">Save</button></div>
    </form>
  </div></div>`;
}

async function updateBookingStatus(id,status){
  const {error}=await supabase.from('bookings').update({status}).eq('id',id);
  if(error){state.error=error.message;render();return;}
  const row=state.bookings.find(x=>x.id===id); if(row) row.status=status;
}

async function saveNotificationSettings(e){
  e.preventDefault();
  const f=new FormData(e.target);
  const threshold_days=f.get('threshold_days').split(',').map(s=>parseInt(s.trim(),10)).filter(n=>Number.isFinite(n)&&n>0);
  const {data,error}=await supabase.from('notification_settings').update({threshold_days}).eq('entity_type','vehicle_expiry').select().single();
  if(error){alert('Could not save: '+error.message);return;}
  state.notificationSettings=data;
  alert('Saved.');
}

const BACKFILL_FORMS=[['252788179633068','Pre-start'],['253006995325864','Post Shift'],['252950383396870','Booking'],['253346438293867','Booking NDIS/HCP'],['252861403243047','Transport Service Log'],['252867927039067','Incident'],['253298991210866','Worker Orientation'],['260138289199873','SIL/Office Maintenance'],['253227624992060','First Aid'],['260138249053858','SIL Visitor'],['260618231286052','Feedback/Complaints'],['260628723360052','M1 Medication'],['260628687541062','Ad Hoc Maintenance']];
let backfillText='';
function paintBackfill(t){ backfillText=t; const el=document.getElementById('backfillResult'); if(el) el.textContent=t; }
async function backfillJotform(){
  const out=document.getElementById('backfillResult'), btn=document.getElementById('backfillBtn');
  let apiKey=''; try{apiKey=sessionStorage.getItem('jfKey')||'';}catch{}
  if(!apiKey){ apiKey=(prompt('Paste your Jotform API key (Jotform → Settings → API). It is used only for this import and not saved on the server.')||'').trim(); if(!apiKey) return; try{sessionStorage.setItem('jfKey',apiKey);}catch{} }
  if(btn) btn.disabled=true; const lines=[];
  for(const [id,name] of BACKFILL_FORMS){
    paintBackfill(lines.concat([`Importing ${name}…`]).join('\n'));
    try{
      const res=await fetch('/.netlify/functions/jotform-backfill',{method:'POST',headers:{'content-type':'application/json','x-webhook-secret':'29b545104d54fe607afe6f0b6a5f73cd'},body:JSON.stringify({form:id,apiKey})});
      const j=await res.json().catch(()=>({error:'HTTP '+res.status}));
      lines.push(j.error&&!j.found&&j.found!==0?`✗ ${name}: ${j.error}`:`${j.ok?'✓':'⚠'} ${name}: ${j.routed}/${j.found} imported (${j.source==='jotform-api'?'from Jotform':'from stored copies only'})${typeof j.schema==='number'?`, ${j.schema} questions synced`:(j.schema?` — layout sync ${j.schema}`:'')}${j.errors&&j.errors.length?' — '+j.errors[0]:''}`);
    }catch(e){ lines.push(`✗ ${name}: ${e.message}`); }
  }
  paintBackfill(lines.join('\n')+'\n\nDone.');
  const b2=document.getElementById('backfillBtn'); if(b2) b2.disabled=false;
  try{ await loadData(); render(); }catch{}
}

async function sendTestEmailCheck(){
  try{
    const res=await fetch('/.netlify/functions/expiry-check-test?key=29b545104d54fe607afe6f0b6a5f73cd');
    const text=await res.text();
    let json; try{json=JSON.parse(text);}catch{json=null;}
    if(!json){alert('Unexpected response: '+text.slice(0,300));return;}
    if(!json.ok){alert('Check failed: '+json.error);return;}
    if(json.alertsSent>0){
      alert(`✓ Test email sent.\n\n${(json.details||[]).join('\n')}\n\nCheck your inbox to confirm delivery.`);
    } else {
      alert(`No test email sent.\n\n${(json.details||[]).join('\n')||'No vehicles have any expiry date set to test with.'}`);
    }
  }catch(e){alert('Could not run check: '+e.message);}
}

/* ===================== Render / wiring ===================== */

/* Every form list is shown newest first by the date shown in its Date column (falling back to submission time). */
const SORT_DATE_FIELDS={
  checks:['check_date'], transfers:['collection_date'], incidents:['incident_at'], orientation:['check_date'],
  silMaintenance:['check_date'], firstAid:[], silVisitors:['visit_at'], feedbackSubs:['submitted_date'],
  medicationChecks:['pickup_date'], maintenanceRegister:['date_identified'], bookings:['booking_date']
};
function sortRowsByDate(){
  for(const [key,fields] of Object.entries(SORT_DATE_FIELDS)){
    const rows=state[key]; if(!Array.isArray(rows)||rows.length<2) continue;
    const stamp=r=>{
      for(const f of fields){ const v=r[f]; if(v){ const t=new Date(String(v).length<=10?v+'T00:00:00':v).getTime(); if(!isNaN(t)) return t; } }
      const t=new Date(r.created_at||0).getTime(); return isNaN(t)?0:t;
    };
    const created=r=>{const t=new Date(r.created_at||0).getTime(); return isNaN(t)?0:t;};
    rows.sort((a,b)=>(stamp(b)-stamp(a))||(created(b)-created(a)));
  }
}

/* ===================== Billing (Stripe) ===================== */
async function billingCall(body){
  const token=state.session?.access_token;
  const res=await fetch('/.netlify/functions/billing',{method:'POST',headers:{'content-type':'application/json',authorization:`Bearer ${token}`},body:JSON.stringify(body)});
  const data=await res.json().catch(()=>({}));
  if(!res.ok && !data.error) data.error=`Billing service returned ${res.status}`;
  return data;
}
async function loadBilling(){
  if(!state.session) return;
  state.billingLoading=true; state.billingError='';
  try{
    const d=await billingCall({action:'status'});
    state.billing=d; if(d.error) state.billingError=d.error;
  }catch(e){ state.billingError='Could not reach the billing service: '+e.message; }
  state.billingLoading=false;
  render();
}
async function billingAction(flow){
  if(flow==='refresh') return loadBilling();
  if(flow==='cancel' && !confirm('Open the cancellation page? You will be asked to confirm there. Cancelling stops the service when the current period ends.')) return;
  try{
    const d=await billingCall({action:'portal',flow,returnUrl:location.origin+location.pathname});
    if(d.url) location.href=d.url; else alert('Could not open the billing portal: '+(d.error||'unknown error'));
  }catch(e){ alert('Could not open the billing portal: '+e.message); }
}
const money=(n,c='AUD')=>new Intl.NumberFormat('en-AU',{style:'currency',currency:c}).format(n||0);
const fmtDT=ms=>ms?new Intl.DateTimeFormat('en-AU',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Australia/Sydney'}).format(new Date(ms)):'—';
const fmtD=ms=>ms?new Intl.DateTimeFormat('en-AU',{day:'2-digit',month:'short',year:'numeric',timeZone:'Australia/Sydney'}).format(new Date(ms)):'—';
function billingBanner(){
  const b=state.billing;
  if(!b||!b.failing||state.current==='billing') return '';
  return `<div class="error-banner billing-banner"><strong>Payment failed.</strong> Your subscription payment${b.failingSince?` has been failing since ${fmtD(b.failingSince)}`:' did not go through'}. Update your card to keep working. <button class="btn primary" data-billing="update_card">Update card</button> <button class="btn" data-page="billing">View billing</button></div>`;
}
function billingPage(){
  const b=state.billing;
  if(state.billingLoading&&!b) return '<div class="card">Loading billing…</div>';
  if(b&&b.configured===false) return `<div class="card"><h3>Billing isn't connected yet</h3><p>Add <code>STRIPE_SECRET_KEY</code> to the Netlify environment variables and redeploy. Once set, this page shows the subscription, card and payment history, and lets you update the card, switch plan or cancel.</p></div>`;
  if(!b) return `<div class="card">${state.billingError?`<div class="error-banner">${esc(state.billingError)}</div>`:''}<button class="btn" data-billing="refresh">Retry</button></div>`;
  const sub=b.subscription;
  const per=sub?(sub.intervalCount>1?`every ${sub.intervalCount} ${sub.interval}s`:`per ${sub.interval}`):'';
  const statusLabel=!sub?'No subscription':sub.cancelAtPeriodEnd?'Cancelling':({active:'Active',past_due:'Payment overdue',unpaid:'Unpaid',canceled:'Cancelled',trialing:'Trial',incomplete:'Incomplete'}[sub.status]||sub.status);
  const statusCls=b.failing?'badge cancelled':sub?.status==='active'&&!sub.cancelAtPeriodEnd?'badge completed':'badge pending';
  const chip={paid:'completed',failed:'cancelled',blocked:'cancelled',unpaid:'pending',processing:'pending',cancelled:'cancelled'};
  const label={paid:'Paid',failed:'Failed',blocked:'Blocked',unpaid:'Unpaid',processing:'Processing',cancelled:'Cancelled'};
  const isWeekly=sub?.interval==='week';
  return `${state.billingError?`<div class="error-banner">${esc(state.billingError)}</div>`:''}
  <div class="card billing-summary">
    <div class="billing-head"><div><h3>Subscription</h3><span class="${statusCls}">${esc(statusLabel)}</span></div>
      <button class="btn" data-billing="refresh">↻ Refresh billing</button></div>
    ${sub?`<div class="billing-grid">
      <div><label>Plan</label><strong>${money(sub.amount,sub.currency)} ${per}</strong></div>
      <div><label>Card on file</label><strong>${sub.card?`${esc(sub.card.brand)} •••• ${esc(sub.card.last4)} (exp ${String(sub.card.expMonth).padStart(2,'0')}/${sub.card.expYear})`:'—'}</strong></div>
      <div><label>${sub.cancelAtPeriodEnd?'Ends':'Next payment'}</label><strong>${fmtD(sub.currentPeriodEnd)}</strong></div>
      <div><label>Last successful payment</label><strong>${b.lastPaid?`${fmtD(b.lastPaid.created)} · ${money(b.lastPaid.amount,b.lastPaid.currency)}`:'—'}</strong></div>
    </div>`:'<p>No subscription found for this account.</p>'}
    ${b.failing?`<p class="billing-warn">${b.failedAttempts} payment attempt${b.failedAttempts===1?'':'s'} failed since ${fmtD(b.failingSince)}. Update your card to restore the subscription.</p>`:''}
    <div class="billing-actions">
      <button class="btn primary" data-billing="update_card">${b.failing?'Pay / update card':'Add or update card'}</button>
      ${sub&&isWeekly?'<button class="btn" data-billing="switch_plan">Switch to monthly</button>':sub?'<button class="btn" data-billing="switch_plan">Change plan</button>':''}
      ${sub&&sub.status!=='canceled'&&!sub.cancelAtPeriodEnd?'<button class="btn danger" data-billing="cancel">Cancel subscription</button>':''}
      <button class="btn" data-billing="manage">Manage in Stripe</button>
    </div>
  </div>
  <div class="card"><h3>Payment track</h3>
    <div class="table-wrap"><table><thead><tr><th>Date</th><th>Amount</th><th>Status</th><th>Card</th><th>Detail</th></tr></thead><tbody>
    ${b.payments.length?b.payments.map(p=>`<tr class="${p.status==='paid'?'row-completed':p.status==='failed'||p.status==='blocked'?'row-cancelled':''}"><td>${fmtDT(p.created)}</td><td>${money(p.amount,p.currency)}</td><td><span class="badge ${chip[p.status]||'pending'}">${label[p.status]||esc(p.status)}</span></td><td>${p.card?`${esc(p.card.brand)} •••• ${esc(p.card.last4)}`:'—'}</td><td>${esc(p.reason||p.description)}</td></tr>`).join(''):'<tr><td colspan="5">No payments yet</td></tr>'}
    </tbody></table></div></div>`;
}

function render(){
  // One-time cleanup of any orphaned popped-out fields left behind by a previous
  // buggy build (they'd sit directly under body, outside #app, and never get
  // cleared since app.innerHTML reassignment only touches elements inside #app).
  document.body.querySelectorAll(':scope > .popped-field').forEach(el=>el.remove());
  sortRowsByDate();
  let body='';
  if(state.current==='dashboard') body=dashboard();
  else if(state.current==='bookings') body=bookingsPage();
  else if(state.current==='checks') body=checksPage();
  else if(state.current==='transfers') body=transfersPage();
  else if(state.current==='fleet') body=fleetPage();
  else if(state.current==='stock') body=stockPage();
  else if(state.current==='staff') body=staffPage();
  else if(state.current==='astp') body=astpPage();
  else if(state.current==='incidents') body=incidentPage();
  else if(state.current==='sil') body=silPage();
  else if(state.current==='notifications') body=notificationsPage();
  else if(state.current==='billing') body=billingPage();
  else body=integrations();
  app.innerHTML=shell(body);
  document.querySelectorAll('[data-page]').forEach(x=>x.onclick=()=>{state.current=x.dataset.page;render();if(state.current==='billing')loadBilling();});
  document.querySelectorAll('[data-billing]').forEach(x=>x.onclick=()=>billingAction(x.dataset.billing));
  document.querySelectorAll('[data-mode]').forEach(x=>x.onclick=()=>{
    const m=x.dataset.mode;
    if(m===state.appMode) return;
    state.appMode=m; state.current=MODE_DEFAULT_PAGE[m]; render();
  });
  document.querySelectorAll('[data-sil-tab]').forEach(x=>x.onclick=()=>{state.silActiveTab=x.dataset.silTab;render();});
  document.querySelector('#refreshBtn').onclick=refreshWithSplash;
  document.querySelector('#profileMenuBtn')?.addEventListener('click',(e)=>{e.stopPropagation();state.profileMenuOpen=!state.profileMenuOpen;render();});
  document.querySelector('#notifWrap')?.addEventListener('mouseenter',async()=>{
    if(state.notifHovering) return;
    state.notifHovering=true;
    await markNotificationsRead(); render();
  });
  document.querySelector('#notifWrap')?.addEventListener('mouseleave',()=>{
    if(!state.notifDropdownOpen){ state.notifHovering=false; render(); }
  });
  document.querySelector('#notifBellBtn')?.addEventListener('click',async(e)=>{
    e.stopPropagation();
    state.notifDropdownOpen=!state.notifDropdownOpen;
    if(state.notifDropdownOpen) await markNotificationsRead();
    render();
  });
  if(state.notifDropdownOpen){
    document.addEventListener('click',function closeNotifDropdown(e){
      if(!e.target.closest('#notifWrap')){state.notifDropdownOpen=false;document.removeEventListener('click',closeNotifDropdown);render();}
    });
  }
  document.querySelector('#notifSeeAll')?.addEventListener('click',()=>{state.notifDropdownOpen=false;state.notifHovering=false;state.current='notifications';render();});
  document.querySelector('#notifClearAll')?.addEventListener('click',clearAllNotifications);
  document.querySelectorAll('[data-notif-clear]').forEach(btn=>btn.onclick=()=>clearNotification(btn.dataset.notifClear));
  document.querySelectorAll('[data-notif-decline]').forEach(btn=>btn.onclick=()=>clearNotification(btn.dataset.notifDecline));
  document.querySelectorAll('[data-notif-approve]').forEach(btn=>btn.onclick=()=>{
    const [notifId,userId]=btn.dataset.notifApprove.split('|');
    approveFromNotification(notifId,userId);
  });
  if(state.profileMenuOpen){
    document.addEventListener('click',function closeProfileMenu(e){
      if(!e.target.closest('.profile-menu-wrap')){state.profileMenuOpen=false;document.removeEventListener('click',closeProfileMenu);render();}
    });
  }
  document.querySelector('#avatarUpload')?.addEventListener('change',e=>handleAvatarUpload(e.target.files[0]));
  document.querySelector('#logoutBtn')?.addEventListener('click',async()=>{
    await supabase.auth.signOut();
  });
  document.querySelectorAll('[data-approve-user]').forEach(btn=>btn.onclick=()=>approveUser(btn.dataset.approveUser));
  document.querySelector('#newBookingBtn')?.addEventListener('click',newBookingModal);
  document.querySelectorAll('[data-detail-table]').forEach(tr=>tr.onclick=(e)=>{
    if(['INPUT','SELECT','BUTTON','A','TEXTAREA'].includes(e.target.tagName)) return;
    genericDetailModal(tr.dataset.detailTable,tr.dataset.detailId);
  });
  document.querySelector('#notifSettingsForm')?.addEventListener('submit',saveNotificationSettings);
  document.querySelector('#sendTestEmailBtn')?.addEventListener('click',sendTestEmailCheck);
  document.querySelector('#backfillBtn')?.addEventListener('click',backfillJotform);
  document.querySelector('#showMoreBookings')?.addEventListener('click',()=>{state.bookingsShowAll=true;render();});
  document.querySelector('#showLessBookings')?.addEventListener('click',()=>{state.bookingsShowAll=false;render();});
  document.querySelectorAll('[data-eupload-table]').forEach(el=>el.onchange=()=>handleFileUpload(el));
  wireGenericTable();
  processPdfThumbs();
  restorePanelSizes();
  wireColumnDrag();
}

/* ===================== Authentication ===================== */

function authShell(inner){
  return `<div class="auth-shell"><div class="auth-card">
    <div class="auth-brand"><img class="brand-mark brand-logo" style="width:48px;height:48px" src="https://dmsassistedtransport.com.au/wp-content/uploads/2025/09/favicon-300x300.jpg" alt="DMS" onerror="this.style.display='none'"><div><strong>DMS Workspace</strong><small>Disability Mobility and Services</small></div></div>
    ${inner}
  </div></div>`;
}

function authScreen(){
  if(state.authView==='signup') return authShell(signupForm());
  if(state.authView==='forgot') return authShell(forgotForm());
  if(state.authView==='reset') return authShell(resetForm());
  return authShell(loginForm());
}

function loginForm(){
  return `<h1>Welcome back</h1><p>Log in to your DMS Workspace account.</p>
  ${state.authMessage?`<p class="auth-message">${esc(state.authMessage)}</p>`:''}
  ${state.authError?`<p class="auth-message" style="background:var(--danger-tint);color:var(--danger)">${esc(state.authError)}</p>`:''}
  <form id="loginForm" class="auth-form">
    <label>Email<input type="email" name="email" required autocomplete="email"></label>
    <label>Password<div class="pw-field"><input type="password" name="password" required autocomplete="current-password"><button type="button" class="pw-eye" data-pw-toggle>👁</button></div></label>
    <button class="btn primary full" type="submit">Log in</button>
    <button type="button" class="text-btn" id="gotoForgot">Forgot your password?</button>
  </form>`;
}

function signupForm(){
  return `<h1>Create your account</h1><p>Sign up for DMS Workspace access.</p>
  ${state.authError?`<p class="auth-message" style="background:var(--danger-tint);color:var(--danger)">${esc(state.authError)}</p>`:''}
  <form id="signupForm" class="auth-form">
    <label>First name<input type="text" name="first_name" required autocomplete="given-name"></label>
    <label>Last name<input type="text" name="last_name" required autocomplete="family-name"></label>
    <label>Email<input type="email" name="email" required autocomplete="email"></label>
    <label>Password<div class="pw-field"><input type="password" name="password" required minlength="6" autocomplete="new-password"><button type="button" class="pw-eye" data-pw-toggle>👁</button></div></label>
    <button class="btn primary full" type="submit">Sign up</button>
  </form>
  <div class="auth-foot">Already have an account? <button type="button" class="text-btn" style="padding:0" id="gotoLogin">Log in</button></div>`;
}

function forgotForm(){
  return `<h1>Reset your password</h1><p>We'll email you a link to set a new password.</p>
  ${state.authMessage?`<p class="auth-message">${esc(state.authMessage)}</p>`:''}
  ${state.authError?`<p class="auth-message" style="background:var(--danger-tint);color:var(--danger)">${esc(state.authError)}</p>`:''}
  <form id="forgotForm" class="auth-form">
    <label>Email<input type="email" name="email" required autocomplete="email"></label>
    <button class="btn primary full" type="submit">Send reset link</button>
  </form>
  <div class="auth-foot"><button type="button" class="text-btn" style="padding:0" id="gotoLogin2">Back to log in</button></div>`;
}

function resetForm(){
  return `<h1>Set a new password</h1><p>Choose a new password for your account.</p>
  ${state.authError?`<p class="auth-message" style="background:var(--danger-tint);color:var(--danger)">${esc(state.authError)}</p>`:''}
  <form id="resetForm" class="auth-form">
    <label>New password<div class="pw-field"><input type="password" name="password" required minlength="6" autocomplete="new-password"><button type="button" class="pw-eye" data-pw-toggle>👁</button></div></label>
    <label>Confirm new password<div class="pw-field"><input type="password" name="password2" required minlength="6" autocomplete="new-password"><button type="button" class="pw-eye" data-pw-toggle>👁</button></div></label>
    <button class="btn primary full" type="submit">Set new password</button>
  </form>`;
}

function renderAuth(){
  app.innerHTML = authScreen();
  document.querySelectorAll('[data-pw-toggle]').forEach(btn=>btn.onclick=()=>{
    const input = btn.previousElementSibling;
    input.type = input.type==='password' ? 'text' : 'password';
    btn.textContent = input.type==='password' ? '👁' : '🙈';
  });
  document.querySelector('#gotoSignup')?.addEventListener('click',()=>{state.authView='signup';state.authError='';renderAuth();});
  document.querySelector('#gotoLogin')?.addEventListener('click',()=>{state.authView='login';state.authError='';renderAuth();});
  document.querySelector('#gotoLogin2')?.addEventListener('click',()=>{state.authView='login';state.authError='';state.authMessage='';renderAuth();});
  document.querySelector('#gotoForgot')?.addEventListener('click',()=>{state.authView='forgot';state.authError='';renderAuth();});

  document.querySelector('#loginForm')?.addEventListener('submit',async e=>{
    e.preventDefault(); state.authError='';
    const f=Object.fromEntries(new FormData(e.target));
    const {data,error}=await supabase.auth.signInWithPassword({email:f.email,password:f.password});
    if(error){state.authError=error.message;renderAuth();return;}
    if(data?.session) await enterApp(data.session);
  });

  document.querySelector('#signupForm')?.addEventListener('submit',async e=>{
    e.preventDefault(); state.authError='';
    const f=Object.fromEntries(new FormData(e.target));
    const {data,error}=await supabase.auth.signUp({
      email:f.email, password:f.password,
      options:{data:{first_name:f.first_name,last_name:f.last_name}, emailRedirectTo:window.location.origin}
    });
    if(error){state.authError=error.message;renderAuth();return;}
    // Notify the admin directly (Supabase Database Webhooks aren't available on this project),
    // matching the same payload shape the function expects.
    if(data?.user?.id){
      fetch('/.netlify/functions/notify-signup',{
        method:'POST',
        headers:{'content-type':'application/json','x-webhook-secret':'29b545104d54fe607afe6f0b6a5f73cd'},
        body:JSON.stringify({record:{id:data.user.id, first_name:f.first_name, last_name:f.last_name}})
      }).catch(()=>{});
    }
    state.authView='login'; state.authMessage="Account created! An admin has been notified and will approve your access shortly — you'll be able to log in once approved."; renderAuth();
  });

  document.querySelector('#forgotForm')?.addEventListener('submit',async e=>{
    e.preventDefault(); state.authError='';
    const f=Object.fromEntries(new FormData(e.target));
    const {error}=await supabase.auth.resetPasswordForEmail(f.email,{redirectTo:window.location.origin});
    if(error){state.authError=error.message;renderAuth();return;}
    state.authMessage='Check your email for a password reset link.'; renderAuth();
  });

  document.querySelector('#resetForm')?.addEventListener('submit',async e=>{
    e.preventDefault(); state.authError='';
    const f=Object.fromEntries(new FormData(e.target));
    if(f.password!==f.password2){state.authError='Passwords do not match.';renderAuth();return;}
    const {error}=await supabase.auth.updateUser({password:f.password});
    if(error){state.authError=error.message;renderAuth();return;}
    state.authView='login'; state.authMessage='Password updated. Log in with your new password.'; renderAuth();
  });
}

async function loadProfile(){
  if(!state.session) return;
  const {data,error} = await supabase.from('profiles').select('*').eq('id',state.session.user.id).maybeSingle();
  if(error) console.error('loadProfile error:', error.message, error);
  state.profile = data;
  state.profileLoadError = error?.message || null;
}

async function loadPendingProfiles(){
  if(!state.session || !state.profile?.approved) { state.pendingProfiles=[]; return; }
  const {data} = await supabase.from('profiles').select('*').eq('approved',false).neq('id',state.session.user.id);
  state.pendingProfiles = data||[];
}

async function approveUser(id){
  const target = state.pendingProfiles.find(p=>p.id===id);
  const {error} = await supabase.from('profiles').update({approved:true}).eq('id',id);
  if(error){alert('Could not approve: '+error.message);return;}
  // Same direct-call approach as signup — Database Webhooks aren't available on this project.
  fetch('/.netlify/functions/notify-approved',{
    method:'POST',
    headers:{'content-type':'application/json','x-webhook-secret':'29b545104d54fe607afe6f0b6a5f73cd'},
    body:JSON.stringify({record:{id, first_name:target?.first_name, approved:true}, old_record:{approved:false}})
  }).catch(()=>{});
  await loadPendingProfiles(); render();
}

/* ===================== Notifications ===================== */

async function loadNotifications(){
  if(!state.session) return;
  const {data} = await supabase.from('notifications').select('*').order('created_at',{ascending:false}).limit(200);
  state.notifications = data||[];
}

async function markNotificationsRead(){
  const unread = state.notifications.filter(n=>!n.read_at && !n.cleared);
  if(!unread.length) return;
  const ids = unread.map(n=>n.id);
  const {error} = await supabase.from('notifications').update({read_at:new Date().toISOString()}).in('id',ids);
  if(!error){ const now=new Date().toISOString(); unread.forEach(n=>n.read_at=now); }
}

async function clearNotification(id){
  const {error} = await supabase.from('notifications').update({cleared:true}).eq('id',id);
  if(error){alert('Could not clear: '+error.message);return;}
  const n = state.notifications.find(x=>x.id===id); if(n) n.cleared=true;
  render();
}

async function clearAllNotifications(){
  const ids = state.notifications.filter(n=>!n.cleared).map(n=>n.id);
  if(!ids.length) return;
  const {error} = await supabase.from('notifications').update({cleared:true}).in('id',ids);
  if(error){alert('Could not clear: '+error.message);return;}
  state.notifications.forEach(n=>{ if(ids.includes(n.id)) n.cleared=true; });
  render();
}

async function approveFromNotification(notifId,userId){
  await approveUser(userId);
  await clearNotification(notifId);
}

function timeAgo(iso){
  if(!iso) return '';
  const s = Math.floor((Date.now()-new Date(iso))/1000);
  if(s<60) return 'just now';
  if(s<3600) return Math.floor(s/60)+'m ago';
  if(s<86400) return Math.floor(s/3600)+'h ago';
  return Math.floor(s/86400)+'d ago';
}

function notifRow(n){
  const isSignup = n.type==='new_signup' && !n.cleared;
  return `<div class="notif-row ${n.read_at?'':'unread'}">
    <div class="notif-row-main">
      <strong>${esc(n.title)}</strong>
      ${n.body?`<div class="muted" style="font-size:12px;margin-top:2px">${esc(n.body)}</div>`:''}
      <div class="muted" style="font-size:11px;margin-top:3px">${timeAgo(n.created_at)}</div>
    </div>
    ${isSignup?`<div class="notif-actions">
      <button class="btn small primary" data-notif-approve="${n.id}|${n.related_id}">Yes</button>
      <button class="btn small" data-notif-decline="${n.id}">No</button>
    </div>`:(n.cleared?'':`<button class="link-btn" data-notif-clear="${n.id}" style="font-size:11px;padding:4px 8px">Clear</button>`)}
  </div>`;
}

function bellIcon(){
  const unreadCount = state.notifications.filter(n=>!n.read_at && !n.cleared).length;
  const visible = state.notifDropdownOpen || state.notifHovering;
  const recent = state.notifications.filter(n=>!n.cleared).slice(0,5);
  return `<div class="notif-wrap" id="notifWrap">
    <button class="btn" id="notifBellBtn" title="Notifications" style="position:relative">
      🔔${unreadCount>0?`<span class="pending-badge">${unreadCount}</span>`:''}
    </button>
    ${visible?`<div class="notif-dropdown" id="notifDropdown">
      <div class="answers-title" style="margin:0 0 8px">Notifications</div>
      <div class="notif-list">
      ${recent.length?recent.map(notifRow).join(''):'<div class="empty" style="padding:20px 10px">No notifications</div>'}
      </div>
      <div class="notif-dropdown-foot">
        <button class="link-btn" id="notifSeeAll">See all →</button>
        ${state.notifications.some(n=>!n.cleared)?`<button class="link-btn" id="notifClearAll" style="color:var(--danger)">Clear all</button>`:''}
      </div>
    </div>`:''}
  </div>`;
}

function notificationsPage(){
  const all = state.notifications;
  if(!all.length) return `<div class="panel"><div class="empty">No notifications yet.</div></div>`;
  return `<div class="panel"><div class="panel-body"><div class="notif-list">${all.map(notifRow).join('')}</div></div></div>`;
}

function profileMenu(){
  if(!state.session){
    return `<div class="user-chip"><div class="avatar">D</div><span>DMS Workspace</span></div>`;
  }
  const p = state.profile;
  const emailPrefix = state.session?.user?.email?.split('@')[0] || 'Account';
  const name = p?.first_name ? `${p.first_name} ${p.last_name||''}`.trim() : emailPrefix;
  const initials = (p?.first_name?.[0]||state.session?.user?.email?.[0]||'?').toUpperCase();
  const pending = state.pendingProfiles||[];
  return `<div class="profile-menu-wrap">
    <button class="user-chip" id="profileMenuBtn" style="border:0;background:none;cursor:pointer;position:relative">
      ${p?.avatar_url?`<img src="${esc(p.avatar_url)}" class="avatar" style="object-fit:cover">`:`<div class="avatar">${esc(initials)}</div>`}
      <span>${esc(name)}</span>
      ${pending.length?`<span class="pending-badge">${pending.length}</span>`:''}
    </button>
    ${state.profileMenuOpen?`<div class="profile-dropdown">
      <div class="profile-dropdown-head">
        ${p?.avatar_url?`<img src="${esc(p.avatar_url)}" class="avatar" style="width:44px;height:44px;object-fit:cover">`:`<div class="avatar" style="width:44px;height:44px;font-size:16px">${esc(initials)}</div>`}
        <div><strong>${esc(name)}</strong><br><span class="muted" style="font-size:12px">${esc(state.session?.user?.email||'')}</span></div>
      </div>
      <label class="btn small full" style="cursor:pointer;margin:10px 0 4px" for="avatarUpload">📷 Change photo</label>
      <input type="file" id="avatarUpload" accept="image/*" style="display:none">
      ${pending.length?`<div class="pending-approvals">
        <div class="answers-title" style="margin:14px 0 8px">Pending approvals (${pending.length})</div>
        ${pending.map(u=>`<div class="pending-row"><span>${esc(u.first_name||'')} ${esc(u.last_name||'')}</span><button class="btn small primary" data-approve-user="${u.id}">Approve</button></div>`).join('')}
      </div>`:''}
      <button class="btn small full" id="logoutBtn" style="margin-top:10px;color:var(--danger);border-color:var(--danger-tint)">Log out</button>
    </div>`:''}
  </div>`;
}

async function handleAvatarUpload(file){
  if(!file || !state.session) return;
  const path = `${state.session.user.id}/avatar-${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.\-]/g,'_')}`;
  const {error:upErr} = await supabase.storage.from('avatars').upload(path,file,{upsert:true});
  if(upErr){alert('Upload failed: '+upErr.message);return;}
  const {data:pub} = supabase.storage.from('avatars').getPublicUrl(path);
  const {error} = await supabase.from('profiles').update({avatar_url:pub.publicUrl}).eq('id',state.session.user.id);
  if(error){alert('Could not save photo: '+error.message);return;}
  await loadProfile(); render();
}

function pendingApprovalScreen(){
  return authShell(`<h1>Almost there</h1>
    <p>Your account (${esc(state.session?.user?.email||'')}) is waiting for admin approval.</p>
    ${state.profileLoadError?`<p class="auth-message" style="background:var(--danger-tint);color:var(--danger)">Technical detail: ${esc(state.profileLoadError)}</p>`:''}
    ${state.profile===null && !state.profileLoadError?`<p class="auth-message" style="background:var(--danger-tint);color:var(--danger)">Technical detail: no profile row was found for this account, and no error was returned — likely an access rule is silently blocking the read.</p>`:''}
    <p class="auth-message">You'll be able to log in the moment an admin approves your access. If you know who that is, feel free to give them a nudge.</p>
    <button class="btn full" id="pendingLogoutBtn">Log out</button>`);
}

let enterAppInFlight = null;
async function enterApp(session){
  // Guard against being called twice nearly simultaneously (once from a
  // direct post-login call, once from Supabase's own auth-state-change
  // event, which fires independently and can't be reliably suppressed by
  // comparing tokens — that comparison races against this function's own
  // assignment of state.session). If a call is already running, just wait
  // for it instead of starting a second, overlapping one.
  if(enterAppInFlight) return enterAppInFlight;
  enterAppInFlight = (async () => {
    state.session = session;
    await loadProfile();
    if(!state.profile?.approved){ app.innerHTML=pendingApprovalScreen(); document.querySelector('#pendingLogoutBtn')?.addEventListener('click',()=>supabase.auth.signOut()); return; }
    await loadPendingProfiles();
    await loadNotifications();
    firstLoad=true; loadData();
    startNotificationPolling();
  })();
  try { await enterAppInFlight; } finally { enterAppInFlight = null; }
}

async function bootApp(){
  const {data:{session}} = await supabase.auth.getSession();
  supabase.auth.onAuthStateChange(async (event,newSession)=>{
    if(event==='PASSWORD_RECOVERY'){
      state.session=newSession; state.authView='reset'; renderAuth(); return;
    }
    if(newSession){
      // Supabase re-fires SIGNED_IN / TOKEN_REFRESHED whenever the tab regains focus or the token renews.
      // Those must NOT reload the app: only enter the app when we are not already inside it.
      if(state.session && state.profile){ state.session=newSession; return; }
      await enterApp(newSession);
    } else {
      state.session=null; state.profile=null; state.authView='login'; state.authMessage=''; state.authError=''; renderAuth();
    }
  });
  if(session){
    await enterApp(session);
  } else {
    renderAuth();
  }
}

let notifPollStarted = false;
function startNotificationPolling(){
  if(notifPollStarted) return;
  notifPollStarted = true;
  setInterval(async ()=>{
    if(!state.session) return;
    const before=(state.notifications||[]).filter(n=>!n.read_at&&!n.cleared).length+':'+(state.notifications||[]).length;
    await loadNotifications();
    const after=(state.notifications||[]).filter(n=>!n.read_at&&!n.cleared).length+':'+(state.notifications||[]).length;
    // Only redraw when something actually changed, and never while the user is typing, editing or has a pop-up open.
    const busy = state.notifDropdownOpen || state.notifHovering || Object.values(editState||{}).some(Boolean)
      || document.querySelector('.compliance-modal-backdrop,.modal-backdrop,.popped-field')
      || ['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName);
    if(before!==after && !busy) render();
  }, 60000);
}

bootApp();
