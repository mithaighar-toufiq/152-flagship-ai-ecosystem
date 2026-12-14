
'use strict';
/* ================= Embedded catalogue: all 152 projects (number, name, level) ================= */
var PROJECTS=[[1,"Inventory Management","Intermediate"],[2,"HTTP Server","Advanced"],[3,"PDF Merger","Beginner"],[4,"Documentation","Beginner"],[5,"Social Automation Simulator","Intermediate"],[6,"Top Movies","Beginner"],[7,"Real Estate","Intermediate"],[8,"Product Showcase","Beginner"],[9,"Text Adventure","Beginner"],[10,"Password Strength Checker","Beginner"],[11,"Travel Website","Intermediate"],[12,"Handwashing Analysis","Intermediate"],[13,"Number Guessing","Beginner"],[14,"Music Player","Intermediate"],[15,"Debugging Lab","Intermediate"],[16,"NATO Alphabet","Beginner"],[17,"Virtual Bookshelf","Beginner"],[18,"Music Time Machine","Intermediate"],[19,"Android App Store Analysis","Intermediate"],[20,"Habit Tracker","Intermediate"],[21,"Cookie Clicker Bot Simulator","Intermediate"],[22,"Landing Page","Beginner"],[23,"Admin Dashboard","Intermediate"],[24,"Dinosaur Game Bot Simulator","Intermediate"],[25,"Weather App","Intermediate"],[26,"Amazon Price Tracker Demo","Intermediate"],[27,"Distributed Systems Lab","Advanced"],[28,"File Organizer","Intermediate"],[29,"Data Visualization","Intermediate"],[30,"Snake","Intermediate"],[31,"Contact Form","Beginner"],[32,"Real Time Data Engine","Intermediate"],[33,"Hangman","Beginner"],[34,"Coffee Machine","Beginner"],[35,"Music Recommendation","Intermediate"],[36,"Programming Language Analysis","Intermediate"],[37,"Flask WTForms Demo","Intermediate"],[38,"Content Aggregator","Intermediate"],[39,"Email Automation","Intermediate"],[40,"Custom API","Intermediate"],[41,"Space Race Data","Intermediate"],[42,"Game Engine Lab","Advanced"],[43,"Facial Recognition Demo","Intermediate"],[44,"To Do Agenda","Intermediate"],[45,"Web Scraper","Intermediate"],[46,"AI Code Assistant","Intermediate"],[47,"Turtle Race","Beginner"],[48,"Image Compressor","Intermediate"],[49,"Rock Paper Scissors","Beginner"],[50,"Selenium Demo","Intermediate"],[51,"Weather Reporter","Intermediate"],[52,"Breakout","Intermediate"],[53,"Simple Alarm Clock","Beginner"],[54,"Weather API","Intermediate"],[55,"Learning Homepage","Beginner"],[56,"Basic Expense Tracker","Beginner"],[57,"Flight Club","Intermediate"],[58,"Password Generator","Beginner"],[59,"Percentage Calculator","Beginner"],[60,"Pomodoro Timer","Beginner"],[61,"News Website","Intermediate"],[62,"Education Platform","Intermediate"],[63,"GUI Quiz","Beginner"],[64,"Netflix Style UI","Intermediate"],[65,"NumPy Lab","Intermediate"],[66,"Registration Form","Beginner"],[67,"Secret Auction","Beginner"],[68,"NLP Lab","Intermediate"],[69,"House Prices Analysis","Intermediate"],[70,"Coffee WiFi Finder","Beginner"],[71,"Workout Tracker","Intermediate"],[72,"Image Color Extractor","Intermediate"],[73,"Web Automation Lab","Intermediate"],[74,"Robotics Simulator","Intermediate"],[75,"Birthday Wisher Simulator","Intermediate"],[76,"Business Website","Beginner"],[77,"Tic Tac Toe AI","Intermediate"],[78,"Seaborn Regression Plot","Beginner"],[79,"Tip Calculator","Beginner"],[80,"Roadmap","Intermediate"],[81,"Multi Thread Web Crawler","Advanced"],[82,"Financial Paper Trader","Advanced"],[83,"Flask Authentication","Intermediate"],[84,"Functional Contact Form","Intermediate"],[85,"ML Model Deployment","Advanced"],[86,"Ecommerce Product Page","Intermediate"],[87,"Snake Mail Merge","Intermediate"],[88,"Python Decorator Lab","Intermediate"],[89,"Blog Capstone","Intermediate"],[90,"Password Manager","Beginner"],[91,"Calculator","Beginner"],[92,"AI Resume Screener","Intermediate"],[93,"Blockchain Demo","Advanced"],[94,"Portfolio","Intermediate"],[95,"Smart File Organizer","Beginner"],[96,"Rain Notifier","Intermediate"],[97,"Escape the Maze","Beginner"],[98,"Sentiment Analyzer","Intermediate"],[99,"Computer Vision Lab","Intermediate"],[100,"Stock News Alert","Intermediate"],[101,"Google Trends Analysis","Intermediate"],[102,"Quiz","Beginner"],[103,"Restaurant","Intermediate"],[104,"Health Dashboard","Intermediate"],[105,"ISS Overhead Notifier","Intermediate"],[106,"Text to Morse Converter","Beginner"],[107,"Caesar Cipher","Beginner"],[108,"Type Flow","Intermediate"],[109,"Image Classification Lab","Intermediate"],[110,"Login UI","Beginner"],[111,"Resume Page","Beginner"],[112,"Text to Speech","Intermediate"],[113,"Pricing Table","Beginner"],[114,"Virtual Assistant","Intermediate"],[115,"Turtle Crossing","Intermediate"],[116,"Hello World","Beginner"],[117,"Conference Page","Intermediate"],[118,"REST API","Intermediate"],[119,"Reinforcement Learning Lab","Advanced"],[120,"Temperature Converter","Beginner"],[121,"URL Shortener","Intermediate"],[122,"Coffee Machine OOP","Beginner"],[123,"Cybersecurity Defense Simulator","Intermediate"],[124,"Name Card Website","Beginner"],[125,"Flight Deal Finder","Intermediate"],[126,"Counter","Beginner"],[127,"Major Salary Analysis","Intermediate"],[128,"Flash Cards","Beginner"],[129,"Police Data Analysis","Intermediate"],[130,"Online Shop","Intermediate"],[131,"Password Manager Pro","Intermediate"],[132,"Video Player","Intermediate"],[133,"Data Entry Bot Simulator","Intermediate"],[134,"Streaming UI","Intermediate"],[135,"Cloud File Storage Demo","Intermediate"],[136,"Survey Form","Beginner"],[137,"Mile to KM Converter","Beginner"],[138,"Video Downloader Demo","Intermediate"],[139,"Higher Lower","Beginner"],[140,"Basic To Do","Beginner"],[141,"Social Media Scheduler Simulator","Intermediate"],[142,"Canada Web Scraper","Intermediate"],[143,"Image Watermarker","Intermediate"],[144,"Treasure Island","Beginner"],[145,"Vocabulary Trainer","Beginner"],[146,"Pong","Intermediate"],[147,"Hirst Painting","Beginner"],[148,"Speed Tester","Intermediate"],[149,"Brand Name Generator","Beginner"],[150,"US State Game","Beginner"],[151,"Blackjack","Beginner"],[152,"Flagship AI Ecosystem","Advanced"]].map(function(p){return {number:p[0],name:p[1],level:p[2]};});
var AGENTS=[
 ['TOUSI Core','Central orchestrator — routes work between agents'],
 ['Email Agent','Drafts and triages email; never auto-sends'],
 ['LinkedIn Agent','Drafts posts for approval; never auto-publishes'],
 ['WhatsApp Agent','Watches and notifies; acts only on command'],
 ['Research Agent','Web research and source verification'],
 ['Code Agent','Writes, reviews and debugs code'],
 ['Design Agent','UI design, logos and visual identity'],
 ['Finance Agent','Budgets, invoices and expense tracking'],
 ['Calendar Agent','Scheduling, reminders and deadlines'],
 ['Voice Agent','Speech input/output and voice notes'],
 ['Vision Agent','Image understanding and OCR'],
 ['Data Agent','Spreadsheets, analysis and reports'],
 ['Security Agent','Threat monitoring and access alerts'],
 ['Home Agent','Household devices and routines'],
 ['Study Agent','Lessons, revision and exam prep'],
 ['Career Agent','CV, applications and interview prep'],
 ['Client Agent','Client projects and follow-ups'],
 ['Content Agent','Scripts, captions and publishing drafts'],
 ['Translation Agent','Hinglish / English / Telugu translation'],
 ['Memory Agent','Long-term memory and people records'],
 ['Device Agent','Phones, laptop and connected hardware'],
 ['Automation Agent','Scheduled jobs and background workflows'],
 ['Shopping Agent','Product search and price comparison'],
 ['Travel Agent','Trips, tickets and itineraries'],
 ['Health Agent','Fitness, sleep and habit tracking']
];
var SIM_ACTIONS=['heartbeat ok','idle — awaiting task','task completed','syncing memory','scanning inbox','checking schedule','indexing files','waiting for approval','monitoring','standby'];
var LS_TASKS='tousi152-tasks-v1', LS_NOTES='tousi152-notes-v1', LS_CHAT='tousi152-chat-v1';
var startedAt=Date.now();
var tasks=[], notes=[], agentState=[];
var explorer={level:'All',query:''};

function el(id){return document.getElementById(id);}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
function levelCounts(){
  var c={Beginner:0,Intermediate:0,Advanced:0};
  PROJECTS.forEach(function(p){c[p.level]++;});
  return c;
}
function findProjects(query){
  query=String(query||'').trim().toLowerCase();
  if(!query) return [];
  return PROJECTS.filter(function(p){
    return p.name.toLowerCase().indexOf(query)>=0||String(p.number)===query||('#'+p.number)===query;
  });
}

/* ================= Storage ================= */
function loadList(key){
  try{ var v=JSON.parse(localStorage.getItem(key)); return Array.isArray(v)?v:[]; }catch(e){ return []; }
}
function saveAll(){
  try{
    localStorage.setItem(LS_TASKS,JSON.stringify(tasks));
    localStorage.setItem(LS_NOTES,JSON.stringify(notes));
  }catch(e){}
}
function storageBytes(){
  var total=0;
  [LS_TASKS,LS_NOTES,LS_CHAT].forEach(function(k){
    try{ var v=localStorage.getItem(k); if(v) total+=k.length+v.length; }catch(e){}
  });
  return total*2; /* UTF-16 approximation */
}

/* ================= Tasks & notes ================= */
function addTask(text){
  text=String(text||'').trim();
  if(!text) return {ok:false,error:'Task text cannot be empty.'};
  if(text.length>300) return {ok:false,error:'Task is too long (max 300 characters).'};
  tasks.push({text:text,done:false,created:Date.now()});
  saveAll(); renderTasks(); renderSystem();
  return {ok:true,index:tasks.length};
}
function addNote(text){
  text=String(text||'').trim();
  if(!text) return {ok:false,error:'Note text cannot be empty.'};
  if(text.length>1000) return {ok:false,error:'Note is too long (max 1000 characters).'};
  notes.push({text:text,created:Date.now()});
  saveAll(); renderNotes(); renderSystem();
  return {ok:true,index:notes.length};
}
function taskAt(n){
  n=Math.floor(Number(n));
  if(!(n>=1&&n<=tasks.length)) return null;
  return tasks[n-1];
}
function noteAt(n){
  n=Math.floor(Number(n));
  if(!(n>=1&&n<=notes.length)) return null;
  return notes[n-1];
}

/* ================= Safe calculator (recursive descent, no eval) ================= */
function calculate(expr){
  var s=String(expr).replace(/\s+/g,'').replace(/×/g,'*').replace(/÷/g,'/').replace(/,/g,'');
  if(!s||!/^[0-9+\-*/().%^]+$/.test(s)) return {ok:false,error:'I can only calculate numbers with + - * / % ^ and parentheses.'};
  var pos=0;
  function peek(){return s[pos];}
  function parseExpr(){
    var v=parseTerm();
    while(peek()==='+'||peek()==='-'){ var op=s[pos++]; var r=parseTerm(); v=(op==='+')?v+r:v-r; }
    return v;
  }
  function parseTerm(){
    var v=parseFactor();
    while(peek()==='*'||peek()==='/'||peek()==='%'){
      var op=s[pos++]; var r=parseFactor();
      if((op==='/'||op==='%')&&r===0) throw new Error('Division by zero.');
      v=(op==='*')?v*r:(op==='/')?v/r:v%r;
    }
    return v;
  }
  function parseFactor(){
    var v=parseUnary();
    if(peek()==='^'){ pos++; v=Math.pow(v,parseFactor()); }
    return v;
  }
  function parseUnary(){
    if(peek()==='-'){ pos++; return -parseUnary(); }
    if(peek()==='+'){ pos++; return parseUnary(); }
    return parsePrimary();
  }
  function parsePrimary(){
    if(peek()==='('){ pos++; var v=parseExpr(); if(peek()!==')') throw new Error('Missing closing parenthesis.'); pos++; return v; }
    var m=/^\d*\.?\d+/.exec(s.slice(pos));
    if(!m) throw new Error('Expected a number at position '+(pos+1)+'.');
    pos+=m[0].length;
    return parseFloat(m[0]);
  }
  try{
    var result=parseExpr();
    if(pos!==s.length) return {ok:false,error:'Could not parse the full expression.'};
    if(!isFinite(result)) return {ok:false,error:'Result is not a finite number.'};
    return {ok:true,value:Math.round(result*1e10)/1e10};
  }catch(e){ return {ok:false,error:e.message}; }
}

/* ================= Rule-based assistant ================= */
var HELP_TEXT=[
 'Here is what I can actually do (local rule-based engine, no cloud):',
 '• find <word> — search the 152 projects, e.g. "find blockchain"',
 '• project <number> — details of one project, e.g. "project 93"',
 '• how many beginner / intermediate / advanced / projects',
 '• show beginner / intermediate / advanced / all — filter the explorer',
 '• calc <expression> — e.g. "calc (152-54)*3" (or just type the expression)',
 '• add task <text> · list tasks · done <n> · delete task <n> · clear tasks',
 '• note <text> · list notes · delete note <n> · clear notes',
 '• agents — roster summary (statuses are simulated)',
 '• stats — ecosystem and storage figures',
 '• time · date · who built you · help'
].join('\n');

function handleCommand(raw){
  var input=String(raw||'').trim();
  if(!input) return 'Say something, Boss. Type "help" for commands.';
  var lower=input.toLowerCase().replace(/[?.!]+$/,'').trim();
  var m;
  if(/^(help|commands|what can you do)$/.test(lower)) return HELP_TEXT;
  if(/^(hi|hello|hey|assalamu alaikum|salam)$/.test(lower))
    return 'Hello Boss. TOUSI flagship online — 152 projects loaded, '+tasks.filter(function(t){return !t.done;}).length+' open task(s). Type "help" for commands.';
  if(/who (built|made|created) you/.test(lower)||lower==='who are you')
    return 'I am TOUSI, the flagship of the TOUSI Agentic AI Ecosystem. Built by MITHAIGHAR TOUFIQ. This page is project #152 of 152 — the capstone. I run locally as a rule-based command engine, not a cloud LLM.';
  if(lower==='time') return 'Current time: '+new Date().toLocaleTimeString('en-IN')+'.';
  if(lower==='date'||lower==='today') return 'Today is '+new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+'.';
  if((m=/how many (beginner|intermediate|advanced|projects?|agents?|tasks?|notes?)/.exec(lower))){
    var c=levelCounts(), what=m[1];
    if(what==='beginner') return 'There are '+c.Beginner+' Beginner projects in the 152.';
    if(what==='intermediate') return 'There are '+c.Intermediate+' Intermediate projects in the 152.';
    if(what==='advanced') return 'There are '+c.Advanced+' Advanced projects: '+PROJECTS.filter(function(p){return p.level==='Advanced';}).map(function(p){return '#'+p.number+' '+p.name;}).join(', ')+'.';
    if(what.indexOf('agent')===0) return 'The TOUSI roster has 25 agents. Their statuses on this page are simulated.';
    if(what.indexOf('task')===0) return 'You have '+tasks.length+' task(s), '+tasks.filter(function(t){return !t.done;}).length+' still open.';
    if(what.indexOf('note')===0) return 'You have '+notes.length+' note(s) saved.';
    return 'Total: 152 projects — '+c.Beginner+' Beginner, '+c.Intermediate+' Intermediate, '+c.Advanced+' Advanced.';
  }
  if((m=/^(?:show|filter|list) (beginner|intermediate|advanced|all)(?: projects?)?$/.exec(lower))){
    explorer.level=m[1]==='all'?'All':m[1].charAt(0).toUpperCase()+m[1].slice(1);
    explorer.query=''; el('projectSearch').value='';
    syncFilterButtons(); renderProjects();
    return 'Explorer now showing '+(explorer.level==='All'?'all 152 projects':explorer.level+' projects ('+levelCounts()[explorer.level]+')')+'.';
  }
  if((m=/^(?:project|#)\s*#?(\d{1,3})$/.exec(lower))){
    var n=Number(m[1]);
    var p=PROJECTS.filter(function(x){return x.number===n;})[0];
    if(!p) return 'There is no project #'+n+'. Numbers run 1 to 152.';
    return 'Project #'+p.number+': '+p.name+' — '+p.level+' level. Position '+p.number+' of 152 in the TOUSI sequence.';
  }
  if((m=/^(?:find|search|look for)\s+(.+)$/.exec(lower))){
    var q=m[1].trim(), hits=findProjects(q);
    explorer.query=q; el('projectSearch').value=q; renderProjects();
    if(!hits.length) return 'No project matches "'+q+'". Try a shorter word, e.g. "find chat".';
    var shown=hits.slice(0,12).map(function(p){return '#'+p.number+' '+p.name+' ('+p.level+')';}).join('\n');
    return 'Found '+hits.length+' project(s) matching "'+q+'":\n'+shown+(hits.length>12?'\n…and '+(hits.length-12)+' more (see explorer).':'');
  }
  if((m=/^add task\s+(.+)$/i.exec(input))){
    var r=addTask(m[1]);
    return r.ok?'Task '+r.index+' added: "'+m[1].trim()+'"':r.error;
  }
  if(/^(list|show) tasks$/.test(lower)||lower==='tasks'){
    if(!tasks.length) return 'No tasks yet. Add one with "add task …".';
    return 'Your tasks:\n'+tasks.map(function(t,i){return (i+1)+'. ['+(t.done?'done':'open')+'] '+t.text;}).join('\n');
  }
  if((m=/^(?:done|complete|finish)(?: task)?\s+(\d+)$/.exec(lower))){
    var t=taskAt(m[1]);
    if(!t) return 'No task number '+m[1]+'. You have '+tasks.length+' task(s) — "list tasks" to see them.';
    t.done=true; saveAll(); renderTasks(); renderSystem();
    return 'Task '+m[1]+' marked done: "'+t.text+'".';
  }
  if((m=/^delete task\s+(\d+)$/.exec(lower))){
    var dt=taskAt(m[1]);
    if(!dt) return 'No task number '+m[1]+' to delete.';
    tasks.splice(Number(m[1])-1,1); saveAll(); renderTasks(); renderSystem();
    return 'Deleted task: "'+dt.text+'".';
  }
  if(lower==='clear tasks'){ var ct=tasks.length; tasks=[]; saveAll(); renderTasks(); renderSystem(); return 'Cleared '+ct+' task(s).'; }
  if((m=/^(?:add note|note)\s+(.+)$/i.exec(input))){
    var nr=addNote(m[1]);
    return nr.ok?'Note '+nr.index+' saved.':nr.error;
  }
  if(/^(list|show) notes$/.test(lower)||lower==='notes'){
    if(!notes.length) return 'No notes yet. Save one with "note …".';
    return 'Your notes:\n'+notes.map(function(x,i){return (i+1)+'. '+x.text;}).join('\n');
  }
  if((m=/^delete note\s+(\d+)$/.exec(lower))){
    var dn=noteAt(m[1]);
    if(!dn) return 'No note number '+m[1]+' to delete.';
    notes.splice(Number(m[1])-1,1); saveAll(); renderNotes(); renderSystem();
    return 'Deleted note: "'+dn.text+'".';
  }
  if(lower==='clear notes'){ var cn=notes.length; notes=[]; saveAll(); renderNotes(); renderSystem(); return 'Cleared '+cn+' note(s).'; }
  if(lower==='agents'||lower==='list agents'){
    var counts={Active:0,Idle:0,Standby:0};
    agentState.forEach(function(a){counts[a.status]++;});
    return '25 TOUSI agents on the roster. Simulated status right now: '+counts.Active+' active, '+counts.Idle+' idle, '+counts.Standby+' standby. (Simulation only — no agent is connected from this page.)';
  }
  if(lower==='stats'||lower==='system'||lower==='status'){
    var cc=levelCounts();
    return 'TOUSI flagship stats:\n• Projects: 152 ('+cc.Beginner+' Beginner / '+cc.Intermediate+' Intermediate / '+cc.Advanced+' Advanced)\n'
      +'• Agents: 25 (statuses simulated)\n• Tasks: '+tasks.length+' ('+tasks.filter(function(t){return !t.done;}).length+' open)\n'
      +'• Notes: '+notes.length+'\n• Local storage used by this app: ~'+storageBytes()+' bytes\n• Built by MITHAIGHAR TOUFIQ';
  }
  if((m=/^(?:calc|calculate|what is)\s+(.+)$/.exec(lower))){
    var cr=calculate(m[1]);
    return cr.ok?m[1].trim()+' = '+cr.value:'Calculator: '+cr.error;
  }
  if(/^[0-9][0-9\s+\-*/().%^]*$/.test(lower)&&/[+\-*/%^]/.test(lower)){
    var br=calculate(lower);
    return br.ok?lower+' = '+br.value:'Calculator: '+br.error;
  }
  if(/^(thanks|thank you|shukriya)$/.test(lower)) return 'Anytime, Boss.';
  return 'I did not understand "'+input+'". I am a local rule-based engine, so I only act on known commands — type "help" to see them. Try "find blockchain" or "add task …".';
}

/* ================= Rendering ================= */
function renderStrip(){
  var c=levelCounts();
  var items=[
    ['152','Total projects'],[c.Beginner,'Beginner'],[c.Intermediate,'Intermediate'],[c.Advanced,'Advanced'],
    ['25','Agents (simulated)'],[tasks.filter(function(t){return !t.done;}).length,'Open tasks'],[notes.length,'Notes']
  ];
  el('strip').innerHTML=items.map(function(it){
    return '<div class="stat"><div class="v">'+it[0]+'</div><div class="k">'+it[1]+'</div></div>';
  }).join('');
}
function visibleProjects(){
  return PROJECTS.filter(function(p){
    if(explorer.level!=='All'&&p.level!==explorer.level) return false;
    if(explorer.query){
      var q=explorer.query.toLowerCase();
      return p.name.toLowerCase().indexOf(q)>=0||String(p.number)===q;
    }
    return true;
  });
}
function renderProjects(){
  var list=visibleProjects();
  el('projectList').innerHTML=list.length?list.map(function(p){
    return '<div class="proj"><span class="n">#'+p.number+'</span><span class="name">'+esc(p.name)+'</span><span class="pill '+p.level+'">'+p.level+'</span></div>';
  }).join(''):'<div class="empty" style="padding:14px">No projects match. Clear the search or pick another level.</div>';
  el('projectCount').textContent='Showing '+list.length+' of 152 projects · sequence order #1 -> #152';
}
function syncFilterButtons(){
  Array.prototype.forEach.call(el('levelFilters').querySelectorAll('button'),function(b){
    b.classList.toggle('active',b.dataset.level===explorer.level);
  });
}
function renderAgents(){
  el('agentGrid').innerHTML=agentState.map(function(a){
    return '<div class="agent"><div class="top"><span class="aname">'+esc(a.name)+'</span>'
      +'<span style="display:flex;gap:6px;align-items:center"><span class="dot '+a.status+'"></span><span class="status-txt '+a.status+'">'+a.status+'</span></span></div>'
      +'<div class="role">'+esc(a.role)+'</div><div class="last">simulated · '+esc(a.last)+'</div></div>';
  }).join('');
}
function simulateTick(){
  var statuses=['Active','Idle','Standby'];
  agentState.forEach(function(a){
    if(Math.random()<0.45) a.status=statuses[Math.floor(Math.random()*3)];
    if(Math.random()<0.6) a.last=SIM_ACTIONS[Math.floor(Math.random()*SIM_ACTIONS.length)];
  });
  renderAgents();
}
function renderTasks(){
  el('taskList').innerHTML=tasks.length?tasks.map(function(t,i){
    return '<li class="'+(t.done?'done':'')+'"><input type="checkbox" data-task="'+i+'" '+(t.done?'checked':'')+' aria-label="Mark task done">'
      +'<span class="txt">'+(i+1)+'. '+esc(t.text)+'</span>'
      +'<button type="button" class="small danger" data-del-task="'+i+'">Delete</button></li>';
  }).join(''):'<li class="empty">No tasks yet.</li>';
  renderStrip();
}
function renderNotes(){
  el('noteList').innerHTML=notes.length?notes.map(function(n,i){
    return '<li><span class="txt">'+(i+1)+'. '+esc(n.text)+'</span>'
      +'<button type="button" class="small danger" data-del-note="'+i+'">Delete</button></li>';
  }).join(''):'<li class="empty">No notes yet.</li>';
  renderStrip();
}
function renderSystem(){
  var c=levelCounts();
  var rows=[
    ['Projects embedded','152 ('+c.Beginner+' / '+c.Intermediate+' / '+c.Advanced+')'],
    ['Agents on roster','25 (statuses simulated)'],
    ['Tasks',tasks.length+' total · '+tasks.filter(function(t){return !t.done;}).length+' open'],
    ['Notes',String(notes.length)],
    ['App local storage','~'+storageBytes()+' bytes'],
    ['Session uptime',Math.floor((Date.now()-startedAt)/1000)+' s'],
    ['Network','not required — fully offline'],
    ['Assistant engine','local rule-based (no cloud LLM)']
  ];
  el('systemStats').innerHTML=rows.map(function(r){
    return '<div class="kv"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>';
  }).join('');
  renderStrip();
}
function addChat(role,text){
  var div=document.createElement('div');
  div.className='msg '+role; div.textContent=text;
  el('chatLog').appendChild(div);
  el('chatLog').scrollTop=el('chatLog').scrollHeight;
  return div;
}
function speak(text){
  if(!el('speakToggle').checked) return;
  if(!('speechSynthesis' in window)){
    el('voiceStatus').textContent='Speech output is not available in this browser.';
    return;
  }
  try{
    window.speechSynthesis.cancel();
    var u=new SpeechSynthesisUtterance(text.replace(/[•\n]/g,'. '));
    u.rate=0.95;
    window.speechSynthesis.speak(u);
  }catch(e){ el('voiceStatus').textContent='Speech output failed in this browser.'; }
}
function sendChat(text){
  var value=(text===undefined?el('chatInput').value:text).trim();
  if(!value) return '';
  addChat('user',value);
  el('chatInput').value='';
  var reply=handleCommand(value);
  addChat('bot',reply);
  speak(reply);
  renderSystem();
  return reply;
}

/* ================= Voice input ================= */
function setupVoice(){
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  if(!SR){
    el('voiceStatus').textContent='Voice input is not available in this browser (try Chrome). Typing works everywhere.';
    el('micBtn').disabled=true;
    el('micBtn').title='Voice input not supported in this browser';
    return false;
  }
  el('voiceStatus').textContent='Voice input ready — press Mic and speak a command.';
  var rec=new SR();
  rec.lang='en-IN'; rec.interimResults=false; rec.maxAlternatives=1;
  rec.onresult=function(ev){
    var transcript=ev.results[0][0].transcript;
    el('voiceStatus').textContent='Heard: "'+transcript+'"';
    sendChat(transcript);
  };
  rec.onerror=function(ev){
    el('voiceStatus').textContent='Voice input error: '+ev.error+'. You can type the command instead.';
  };
  el('micBtn').addEventListener('click',function(){
    try{ rec.start(); el('voiceStatus').textContent='Listening… speak now.'; }
    catch(e){ el('voiceStatus').textContent='Microphone could not start: '+e.message; }
  });
  return true;
}

/* ================= Wiring ================= */
function wire(){
  el('levelFilters').addEventListener('click',function(ev){
    var btn=ev.target.closest?ev.target.closest('button[data-level]'):null;
    if(!btn) return;
    explorer.level=btn.dataset.level; syncFilterButtons(); renderProjects();
  });
  el('projectSearch').addEventListener('input',function(){
    explorer.query=el('projectSearch').value.trim(); renderProjects();
  });
  el('sendBtn').addEventListener('click',function(){ sendChat(); });
  el('chatInput').addEventListener('keydown',function(ev){ if(ev.key==='Enter') sendChat(); });
  el('chips').addEventListener('click',function(ev){
    var btn=ev.target.closest?ev.target.closest('button'):null;
    if(btn) sendChat(btn.textContent.trim());
  });
  el('tickBtn').addEventListener('click',simulateTick);
  el('addTaskBtn').addEventListener('click',function(){
    var r=addTask(el('taskInput').value);
    el('taskError').textContent=r.ok?'':r.error;
    if(r.ok) el('taskInput').value='';
  });
  el('taskInput').addEventListener('keydown',function(ev){ if(ev.key==='Enter') el('addTaskBtn').click(); });
  el('addNoteBtn').addEventListener('click',function(){
    var r=addNote(el('noteInput').value);
    el('noteError').textContent=r.ok?'':r.error;
    if(r.ok) el('noteInput').value='';
  });
  el('noteInput').addEventListener('keydown',function(ev){ if(ev.key==='Enter') el('addNoteBtn').click(); });
  el('taskList').addEventListener('click',function(ev){
    var del=ev.target.closest?ev.target.closest('button[data-del-task]'):null;
    if(del){ tasks.splice(Number(del.dataset.delTask),1); saveAll(); renderTasks(); renderSystem(); }
  });
  el('taskList').addEventListener('change',function(ev){
    if(ev.target.matches&&ev.target.matches('input[data-task]')){
      tasks[Number(ev.target.dataset.task)].done=ev.target.checked;
      saveAll(); renderTasks(); renderSystem();
    }
  });
  el('noteList').addEventListener('click',function(ev){
    var del=ev.target.closest?ev.target.closest('button[data-del-note]'):null;
    if(del){ notes.splice(Number(del.dataset.delNote),1); saveAll(); renderNotes(); renderSystem(); }
  });
  el('refreshStatsBtn').addEventListener('click',renderSystem);
}

function init(){
  tasks=loadList(LS_TASKS); notes=loadList(LS_NOTES);
  var statuses=['Active','Idle','Standby'];
  agentState=AGENTS.map(function(a,i){
    return {name:a[0],role:a[1],status:statuses[i%3],last:SIM_ACTIONS[i%SIM_ACTIONS.length]};
  });
  wire(); setupVoice();
  renderProjects(); renderAgents(); renderTasks(); renderNotes(); renderSystem();
  addChat('bot','Assalamu Alaikum Boss. TOUSI flagship online — project #152 of 152, built by MITHAIGHAR TOUFIQ.\n'
    +'All 152 projects and 25 agents (simulated statuses) are loaded. I am a local rule-based assistant: type "help" to see the commands I execute for real.');
}

window.TousiApp={
  handleCommand:handleCommand, sendChat:sendChat, calculate:calculate,
  addTask:addTask, addNote:addNote, findProjects:findProjects,
  getState:function(){return JSON.parse(JSON.stringify({projects:PROJECTS.length,counts:levelCounts(),tasks:tasks,notes:notes,agents:agentState,explorer:explorer}));},
  PROJECTS:PROJECTS, AGENTS:AGENTS
};

init();
