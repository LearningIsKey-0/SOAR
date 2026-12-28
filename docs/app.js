const TOPICS = [{"id": 1, "title": "Networking Foundations", "description": "TCP/IP model, OSI layers, IP addressing, DNS, DHCP, ports and protocols.", "day": "Monday", "week": 1}, {"id": 2, "title": "Linux Fundamentals", "description": "Filesystem, permissions, processes, services, logs and shell navigation.", "day": "Tuesday", "week": 1}, {"id": 3, "title": "Windows & Active Directory Basics", "description": "Windows event logs, users, groups, authentication and directory concepts.", "day": "Wednesday", "week": 1}, {"id": 4, "title": "Python for Security Automation", "description": "Variables, data structures, functions, files, exceptions and virtual environments.", "day": "Thursday", "week": 1}, {"id": 5, "title": "Python APIs & JSON", "description": "HTTP methods, status codes, headers, JSON parsing and API pagination.", "day": "Friday", "week": 1}, {"id": 6, "title": "Git, GitHub & Development Workflow", "description": "Repositories, commits, branches, pull requests and clean project structure.", "day": "Saturday", "week": 1}, {"id": 7, "title": "Security Operations Fundamentals", "description": "SOC roles, alert lifecycle, triage, escalation and incident severity.", "day": "Monday", "week": 2}, {"id": 8, "title": "SIEM Fundamentals", "description": "Log sources, parsing, normalization, correlation rules and dashboards.", "day": "Tuesday", "week": 2}, {"id": 9, "title": "Log Analysis & Detection Basics", "description": "Authentication events, endpoint telemetry, network indicators and false positives.", "day": "Wednesday", "week": 2}, {"id": 10, "title": "Incident Response Lifecycle", "description": "Preparation, identification, containment, eradication, recovery and lessons learned.", "day": "Thursday", "week": 2}, {"id": 11, "title": "SOAR Architecture & Concepts", "description": "Integrations, connectors, playbooks, cases, artifacts and automation engines.", "day": "Friday", "week": 2}, {"id": 12, "title": "Cortex XSOAR Fundamentals", "description": "Incidents, layouts, indicators, integrations, commands and basic platform navigation.", "day": "Saturday", "week": 2}, {"id": 13, "title": "Playbook Engineering", "description": "Triggers, tasks, conditions, inputs, outputs, loops and error handling.", "day": "Monday", "week": 3}, {"id": 14, "title": "API Integrations & Authentication", "description": "API keys, OAuth concepts, secure secret handling, retries and rate limits.", "day": "Tuesday", "week": 3}, {"id": 15, "title": "Automation Use Cases", "description": "Phishing triage, enrichment, user-reported alerts and repetitive SOC workflows.", "day": "Wednesday", "week": 3}, {"id": 16, "title": "Testing & Troubleshooting Playbooks", "description": "Unit-style checks, test data, debugging, audit trails and safe rollback.", "day": "Thursday", "week": 3}, {"id": 17, "title": "Security, Governance & Production Practices", "description": "Least privilege, approvals, change control, logging and documentation.", "day": "Friday", "week": 3}, {"id": 18, "title": "Capstone: End-to-End SOAR Workflow", "description": "Design a defensive workflow from alert intake through enrichment, decision and documented closure.", "day": "Saturday", "week": 3}];
const $ = s => document.querySelector(s);
const storeKey = "learnsoar_manual_v1";
let data = JSON.parse(localStorage.getItem(storeKey) || '{"notes":{},"completed":{},"activity":{},"lastStudyDate":null}');
let selectedTopic = 1, activeDialog = 1;
const today = new Date();
const dateKey = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const save = () => localStorage.setItem(storeKey, JSON.stringify(data));
const escapeHTML = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const completed = () => Object.keys(data.completed).filter(k=>data.completed[k]).length;
const noteCount = () => Object.values(data.notes).filter(n=>(n.detail||'').trim()||(n.short||'').trim()).length;
function markActivity(){const k=dateKey(today);data.activity[k]=(data.activity[k]||0)+1;data.lastStudyDate=k;save();}
function streak(){let n=0,d=new Date(today);while(data.activity[dateKey(d)]){n++;d.setDate(d.getDate()-1)}return n;}
function nextTopic(){return TOPICS.find(t=>!data.completed[t.id])||TOPICS[TOPICS.length-1]}
function renderStats(){
 const c=completed(),p=Math.round(c/TOPICS.length*100);$('#completedCount').textContent=c;$('#notesCount').textContent=noteCount();$('#streakCount').innerHTML=`${streak()} <em>days</em>`;$('#progressPct').textContent=p+'%';$('#overallBar').style.width=p+'%';$('#donutPct').textContent=p+'%';$('#donut').style.background=`conic-gradient(#9b8cff ${p*3.6}deg,#2a3140 0deg)`;$('#legendDone').textContent=c;$('#legendPending').textContent=TOPICS.length-c;
 $('#aCompletion').textContent=p+'%';$('#aTopics').textContent=c;$('#aNotes').textContent=Math.round(noteCount()/TOPICS.length*100)+'%';
}
function renderWeekly(){
 const names=['M','T','W','T','F','S','S'];let html='';const start=new Date(today);start.setDate(today.getDate()-((today.getDay()+6)%7));
 for(let i=0;i<7;i++){const d=new Date(start);d.setDate(start.getDate()+i);const v=data.activity[dateKey(d)]||0;html+=`<div class="bar-col"><div class="bar" style="height:${Math.min(100,v/3*100)}%"></div><small>${names[i]}</small></div>`}
 $('#weeklyChart').innerHTML=html;
}
function renderNext(){const next=TOPICS.filter(t=>!data.completed[t.id]).slice(0,3);$('#nextList').innerHTML=next.map(t=>`<div class="next-item" data-topic="${t.id}"><small>WEEK ${t.week} · ${t.day.toUpperCase()}</small><b>${escapeHTML(t.title)}</b><span>Open topic →</span></div>`).join('')||'<div class="empty-state">All roadmap topics completed. Great work!</div>';}
function renderRoadmap(){
 let html='';for(let w=1;w<=3;w++){const arr=TOPICS.filter(t=>t.week===w);const done=arr.filter(t=>data.completed[t.id]).length;html+=`<div class="week-block"><div class="week-head"><span>WEEK 0${w} · ${['Foundations','SOC & SIEM','SOAR Engineering'][w-1]}</span><small>${done}/${arr.length} completed</small></div>${arr.map(t=>`<div class="topic-row"><div class="topic-num">${String(t.id).padStart(2,'0')}</div><div class="topic-main"><b>${escapeHTML(t.title)}</b><small>${escapeHTML(t.description)}</small></div><span class="topic-status ${data.completed[t.id]?'done':''}">${data.completed[t.id]?'✓ Completed':(data.notes[t.id]?'Notes saved':'Not started')}</span><button class="small-btn" data-topic="${t.id}">Open</button></div>`).join('')}</div>`}
 $('#roadmapList').innerHTML=html;
}
function renderPicker(){
 $('#notesPicker').innerHTML=TOPICS.map(t=>`<button class="pick-topic ${selectedTopic===t.id?'active':''}" data-pick="${t.id}">${String(t.id).padStart(2,'0')} · ${escapeHTML(t.title)}</button>`).join('');
 const t=TOPICS.find(x=>x.id===selectedTopic),n=data.notes[selectedTopic]||{detail:'',short:''};$('#editorTitle').textContent=t.title;$('#notesInput').value=n.detail;$('#shortInput').value=n.short;updateWords();
}
function updateWords(){const words=$('#notesInput').value.trim().split(/\s+/).filter(Boolean).length;$('#wordCount').textContent=words+' words';}
function openTopic(id){activeDialog=id;const t=TOPICS.find(x=>x.id===id);$('#dialogWeek').textContent=`WEEK 0${t.week} · ${t.day.toUpperCase()}`;$('#dialogTitle').textContent=t.title;$('#dialogDesc').textContent=t.description;$('#dialogObjectives').innerHTML=[`Understand the core concepts of ${t.title.toLowerCase()}.`,'Write down key terms, examples and practical observations.','Record questions or areas that need another review.'].map(x=>`<li>${escapeHTML(x)}</li>`).join('');$('#toggleComplete').textContent=data.completed[id]?'Mark as not completed':'Mark complete';$('#topicDialog').showModal();}
function showView(name){document.querySelectorAll('.view').forEach(v=>v.classList.toggle('active',v.id===name));document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.view===name));const labels={dashboard:'Dashboard',roadmap:'Learning roadmap',notes:'My notes',revision:'Sunday revision',analytics:'Analytics'};$('#pageTitle').textContent=labels[name];$('#sidebar').classList.remove('open');if(name==='notes')renderPicker();if(name==='roadmap')renderRoadmap();if(name==='analytics')renderAnalytics();}
function renderAnalytics(){
 const weeks=[1,2,3];$('#weekBars').innerHTML=weeks.map(w=>{const arr=TOPICS.filter(t=>t.week===w),n=arr.filter(t=>data.completed[t.id]).length,p=Math.round(n/arr.length*100);return `<div class="week-bar-card"><b>Week 0${w}</b><strong>${n}/${arr.length}</strong><div class="progress-track"><i style="width:${p}%"></i></div></div>`}).join('');
 $('#progressRows').innerHTML=TOPICS.map(t=>`<div class="progress-row"><span>${String(t.id).padStart(2,'0')} · ${escapeHTML(t.title)}</span><small>${data.completed[t.id]?'Completed':'Pending'}</small></div>`).join('');
}
function buildRevision(){
 const w=Number($('#weekSelect').value),arr=TOPICS.filter(t=>t.week===w);let html=`<div class="revision-sheet"><div class="eyebrow">LEARN SOAR · WEEK 0${w}</div><h2>Weekly revision sheet</h2><p>Review date: ${today.toLocaleDateString()} · ${arr.filter(t=>data.completed[t.id]).length}/${arr.length} topics completed</p>`;
 arr.forEach(t=>{const n=data.notes[t.id]||{};html+=`<div class="rev-topic"><h3>${String(t.id).padStart(2,'0')} · ${escapeHTML(t.title)}</h3><p><b>Key focus:</b> ${escapeHTML(t.description)}</p><p><b>Your short version:</b><br>${n.short?.trim()?escapeHTML(n.short):'<i>No short version added yet. Add one in My Notes.</i>'}</p></div>`});
 html+='</div>';$('#revisionOutput').innerHTML=html;
}
function renderAll(){renderStats();renderWeekly();renderNext();renderRoadmap();renderAnalytics();const t=nextTopic();$('#todayTopicName').textContent=t.title;$('#todayTopicDesc').textContent=t.description;$('#todayWeek').textContent=`WEEK 0${t.week} · ${t.day.toUpperCase()}`;$('#todayTopicTitle').textContent=t.completed?'Roadmap complete':'Your next topic';$('#todayLabel').textContent=today.toLocaleDateString(undefined,{weekday:'short',day:'numeric',month:'short'});}
document.addEventListener('click',e=>{
 const nav=e.target.closest('[data-view]');if(nav)showView(nav.dataset.view);
 const goto=e.target.closest('[data-goto]');if(goto)showView(goto.dataset.goto);
 const topic=e.target.closest('[data-topic]');if(topic)openTopic(Number(topic.dataset.topic));
 const pick=e.target.closest('[data-pick]');if(pick){selectedTopic=Number(pick.dataset.pick);renderPicker();}
});
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
$('#openToday').onclick=()=>openTopic(nextTopic().id);
$('#closeDialog').onclick=()=>$('#topicDialog').close();
$('#dialogNotes').onclick=()=>{selectedTopic=activeDialog;$('#topicDialog').close();showView('notes');};
$('#toggleComplete').onclick=()=>{data.completed[activeDialog]=!data.completed[activeDialog];if(data.completed[activeDialog])markActivity();else save();$('#topicDialog').close();renderAll();};
$('#notesInput').addEventListener('input',updateWords);
$('#saveNotes').onclick=()=>{data.notes[selectedTopic]={detail:$('#notesInput').value,short:$('#shortInput').value};markActivity();$('#saveState').textContent='Saved just now';renderAll();};
$('#buildRevision').onclick=buildRevision;
$('#printRevision').onclick=()=>{if(!$('#revisionOutput').querySelector('.revision-sheet'))buildRevision();window.print();};
renderAll();if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
