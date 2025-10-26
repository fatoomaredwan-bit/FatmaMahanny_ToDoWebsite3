// Helpers
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

// Data
const TASKS = [
  {id:'t1', title:'Design new landing page',       cat:'Work',     due:'Oct 6',    important:true,  done:false},
  {id:'t2', title:'Review pull requests',          cat:'Work',     due:'Oct 8',    important:false, done:false},
  {id:'t3', title:'Update documentation',          cat:'Work',     due:'Oct 12',   important:false, done:false},
  {id:'t4', title:'Fix critical bug in production',cat:'Work',     due:'Oct 6',    important:true,  done:false},
  {id:'t5', title:'Setup CI/CD pipeline',          cat:'Work',     due:'Oct 5',    important:false, done:true },
  {id:'t6', title:'Client meeting preparation',    cat:'Work',     due:'Today',    important:false, done:false},
  {id:'t7', title:'Read monthly reports',          cat:'Work',     due:'Oct 6',    important:false, done:true },
  {id:'t8', title:'Front End Campus',              cat:'Work',     due:'Today',    important:false, done:false},
  {id:'t9',  title:'Buy groceries',                cat:'Personal', due:'Oct 6',    important:true,  done:false},
  {id:'t10', title:'Schedule dentist appointment', cat:'Personal', due:'Oct 9',    important:false, done:false},
  {id:'t11', title:'Plan weekend trip',            cat:'Personal', due:'Oct 10',   important:true,  done:false},
];

const VIEW_ICON = {
  myday:'icons/Container (1).png',
  important:'icons/Container (2).png',
  planned:'icons/Container (3).png',
  all:'icons/Container (4).png',
};

let currentView='myday', allFilter='all';

function clearMain(){
  $('#groupList').innerHTML='';
  $('#progressCard').hidden=true;
  $('#allTabs').hidden=true;
}
function setHeader(view, title, sub){
  $('#pageTitle').textContent=title;
  $('#pageIcon').src=VIEW_ICON[view];
  $('#pageSub').textContent=sub||'';
}
function makeCard(t){
  const el=document.createElement('div');
  el.className='task'+(t.done?' done':'')+(t.important?' important':'');
  el.dataset.id=t.id;

  const chk=document.createElement('div');
  chk.className='chk';
  const tick=document.createElement('img');
  tick.src='icons/Primitive.button.png'; // FIX per instruction
  tick.alt='done';
  chk.appendChild(tick);

  const tc=document.createElement('div');
  tc.className='title-col2';
  const tt=document.createElement('div');
  tt.className='title-text';
  tt.textContent=t.title;
  const meta=document.createElement('div');
  meta.className='meta';
  const cat=document.createElement('span'); cat.textContent=t.cat;
  const due=document.createElement('span'); due.className='due';
  const cal=document.createElement('img'); cal.src='icons/Icon (5).png'; cal.alt='calendar';
  const dtx=document.createElement('span'); dtx.textContent=t.due;
  due.append(cal,dtx); meta.append(cat,due);
  tc.append(tt,meta);

  const star=document.createElement('div');
  star.className='star';
  const simg=document.createElement('img'); simg.src='icons/Button.png'; simg.alt='star';
  star.appendChild(simg);

  el.append(chk,tc,star);

  chk.addEventListener('click',()=>{
    t.done=!t.done;
    el.classList.toggle('done',t.done);
    updateProgress();
  });
  star.addEventListener('click',()=>{
    t.important=!t.important;
    el.classList.toggle('important',t.important);
    if(currentView==='important' && !t.important){ el.remove(); updateProgress(); }
  });

  return el;
}
function addHead(title, cls, count){
  const wrap=document.createElement('div');
  wrap.className='section-head '+cls;
  const name=document.createElement('div'); name.className='name'; name.textContent=title;
  const badge=document.createElement('div'); badge.className='count'; badge.textContent=String(count);
  wrap.append(name, badge);
  $('#groupList').appendChild(wrap);
}
function addGroup(title,list,cls='section-default'){
  if(!list.length) return;
  addHead(title, cls, list.length);
  list.forEach(t=>$('#groupList').appendChild(makeCard(t)));
}
function progress(list,label){
  const done=list.filter(x=>x.done).length, total=list.length;
  if(total===0) return;
  $('#progressCard').hidden=false;
  $('#progressLabel').textContent=label;
  $('#progressText').textContent=`${done} of ${total} completed`;
  $('#barFill').style.width=(total?(done*100/total):0)+'%';
}

// Views
function renderMyDay(){
  setHeader('myday','My Day','Tuesday, October 7');
  clearMain();
  const list=TASKS.filter(t=>['Client meeting preparation','Front End Campus'].includes(t.title));
  list.forEach(t=>$('#groupList').appendChild(makeCard(t)));
  progress(list,"Today's Progress");
}
function renderImportant(){
  setHeader('important','Important','5 tasks starred');
  clearMain();
  const list=TASKS.filter(t=>t.important);
  list.forEach(t=>$('#groupList').appendChild(makeCard(t)));
  progress(list,"Progress");
}
function renderPlanned(){
  setHeader('planned','Planned','9 tasks scheduled');
  clearMain();
  const overdue = TASKS.filter(t=>['Design new landing page','Fix critical bug in production','Buy groceries'].includes(t.title));
  const today   = TASKS.filter(t=>['Client meeting preparation','Front End Campus'].includes(t.title));
  const tmw     = TASKS.filter(t=>['Review pull requests'].includes(t.title));
  const week    = TASKS.filter(t=>['Update documentation','Schedule dentist appointment','Plan weekend trip'].includes(t.title));
  addGroup('Overdue',overdue,'section-overdue');
  addGroup('Today',today,'section-today');
  addGroup('Tomorrow',tmw,'section-default');
  addGroup('This Week',week,'section-default');
}
function renderAll(){
  setHeader('all','All Tasks','11 total • 2 completed');
  clearMain();
  $('#allTabs').hidden=false;
  $$('.tab').forEach(b=>b.classList.toggle('active', b.dataset.filter===allFilter));
  const list = TASKS.filter(t=> allFilter==='all' ? true : t.cat===allFilter);
  if(allFilter==='all'){
    addGroup('Work', list.filter(t=>t.cat==='Work'),'section-default');
    addGroup('Personal', list.filter(t=>t.cat==='Personal'),'section-default');
  } else {
    list.forEach(t=>$('#groupList').appendChild(makeCard(t)));
  }
}
function updateProgress(){
  if(currentView==='myday'){
    const list=TASKS.filter(t=>['Client meeting preparation','Front End Campus'].includes(t.title));
    progress(list,"Today's Progress");
  }else if(currentView==='important'){
    const list=TASKS.filter(t=>t.important);
    progress(list,"Progress");
  }
}

// Navigation
$('#navMyDay').onclick = ()=>{ currentView='myday'; render(); };
$('#navImportant').onclick = ()=>{ currentView='important'; render(); };
$('#navPlanned').onclick = ()=>{ currentView='planned'; render(); };
$('#navAll').onclick = ()=>{ currentView='all'; allFilter='all'; render(); };

// Tabs
$('#tabAll').onclick = ()=>{ allFilter='all'; render(); };
$('#tabWork').onclick = ()=>{ allFilter='Work'; render(); };
$('#tabPersonal').onclick = ()=>{ allFilter='Personal'; render(); };

// Modal
const modal=$('#modalBackdrop'), openBtn=$('#openAddModal'), closeBtn=$('#modalClose'), cancelBtn=$('#cancelAdd'), form=$('#taskForm');
function openModal(){ modal.hidden=false; form.reset(); currentTags=[]; renderTags(); $$('.prio').forEach(p=>p.classList.toggle('active', p.dataset.prio==='Medium')); }
function closeModal(){ modal.hidden=true; }
openBtn.addEventListener('click', openModal);
closeBtn.addEventListener('click', closeModal);
cancelBtn.addEventListener('click', closeModal);
modal.addEventListener('click', e=>{ if(e.target===modal) closeModal(); });
$('#modalBox')?.addEventListener('click', e=>e.stopPropagation());

// Priority
let chosenPrio='Medium';
$$('.prio').forEach(btn=>btn.addEventListener('click',()=>{
  chosenPrio=btn.dataset.prio; $$('.prio').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
}));

// Tags
let currentTags=[];
const tagListEl=$('#tagList');
$('#fTags').addEventListener('keydown',e=>{
  if(e.key==='Enter'){ e.preventDefault(); const v=e.target.value.trim(); if(!v || currentTags.length>=6) return; currentTags.push(v); e.target.value=''; renderTags(); }
});
function renderTags(){
  tagListEl.innerHTML='';
  currentTags.forEach((t,i)=>{
    const el=document.createElement('div'); el.className='tag'; el.textContent=t; tagListEl.appendChild(el);
  });
}

// Add Task
form.addEventListener('submit', e=>{
  e.preventDefault();
  const title = $('#fTitle').value.trim();
  if(!title) return;
  const cat = $('#fCategory').value;
  const due = $('#fDue').value ? new Date($('#fDue').value) : null;
  const dueTxt = due ? due.toLocaleString('en-US',{month:'short',day:'numeric'}) : 'Today';
  TASKS.push({id:'t'+(TASKS.length+1), title, cat, due:dueTxt, important:false, done:false});
  closeModal();
  render(currentView);
});

function render(){
  $$('.nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.view===currentView));
  $('#pageIcon').src = VIEW_ICON[currentView];
  if(currentView==='myday') renderMyDay();
  else if(currentView==='important') renderImportant();
  else if(currentView==='planned') renderPlanned();
  else renderAll();
}
render();
