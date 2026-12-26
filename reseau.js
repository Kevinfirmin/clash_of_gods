/* Jeu en ligne de Dieux déchus. Chargé après interface.js, dont il partage les variables.
   Un joueur héberge : son ordinateur calcule le combat. Les autres envoient leurs commandes et reçoivent l'état.
   Tout passe par la « présence » de la page : chacun publie son état complet, donc un message perdu ne casse rien. */
{
/* version publique : liaison.js relie les joueurs sans compte ; sinon, c'est le salon de la page Claude */
const PUBLIC=!!window.LIAISON,LIEN=PUBLIC?location.origin+location.pathname:'',V=1;
const now=()=>performance.now(),r2=v=>Math.round(v*100)/100,fini=v=>typeof v==='number'&&isFinite(v),
  N=(v,d=0,a=-1e4,b=1e4)=>fini(v)?clamp(v,a,b):d,T=(v,n=16)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069<>&"]/g,'').trim().slice(0,n):'',L=v=>Array.isArray(v)?v:[],dieuOk=g=>typeof g==='string'&&ORDRE.includes(g),ent=i=>Number.isInteger(i)?ents[i]:undefined;
const lit=(k,d)=>{try{return localStorage.getItem(k)??d}catch(e){return d}},ecrit=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const alea=n=>Array.from({length:n},()=>'abcdefghjkmnpqrstuvwxyz'[Math.floor(Math.random()*23)]).join('');
let jeton;try{jeton=sessionStorage.getItem('dd-jeton')||alea(10);sessionStorage.setItem('dd-jeton',jeton)}catch(e){jeton=alea(10)}

/* ================= liaison ================= */
let net=null,netP=null;
/* rend {moi,pairs(),envoie(champs),lie()} ou null si la page ne peut pas relier les joueurs */
function relie(){if(PUBLIC)return Promise.resolve(net=net||LIAISON(m=>{errS=m;vueS='';majSalon()}));return netP||(netP=(async()=>{const c=window.claude;if(!c||!c.use)return null;const r=await c.use('room');if(!r)return null;
  let mort=false;r.onPeers(()=>{},()=>{mort=true;coupe()});
  await new Promise(ok=>{const t0=now(),w=()=>r.peers().some(p=>p.sameTab)||now()-t0>12000?ok():setTimeout(w,80);w()});
  if(mort||!r.peers().some(p=>p.sameTab))return null;
  return net={get moi(){const p=r.peers().find(p=>p.sameTab);return p?p.peer:''},pairs:()=>r.peers().filter(p=>!p.sameTab&&p.kind==='viewer').map(p=>({id:p.peer,d:p.presence||{}})),envoie:o=>r.presence(o).catch(()=>{}),lie:()=>!mort&&r.connected()}})().catch(()=>null).then(n=>{if(!n)netP=null;return n}))}
function coupe(){net=netP=null;if(role){fermeTout();erreur('La liaison est coupée. Recharge la page pour rejouer en ligne.')}}

/* ================= salon ================= */
/* role : '' hors ligne, 'h' hébergeur, 'g' invité ; et : 'salon', 'charge', 'jeu' */
let role='',et='salon',code='',modeL=1,places=[],mid=0,hote=null,hoteVu=0,voeu=-1,dieu=ch.moi,prets=new Set(),pret_='',t0Charge=0,moiI=0,plein=false;
let nom=T(lit('dd-nom',''))||'';
const camp=(i,m=modeL)=>m===2?(i<2?0:1):i,vide=()=>({n:'',g:'?',p:'',k:'',vu:0});
const cote=document.createElement('section');cote.id='salon';cote.hidden=true;cote.setAttribute('aria-label','Jouer en ligne');document.body.append(cote);
const bEn=el('button','bt enl','Jouer en ligne');bEn.type='button';bEn.id='enl';$('menu').querySelector('header').append(bEn);
let vueS='',errS='';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
function erreur(m){errS=m;vueS='';ouvreSalon()}
function ouvreSalon(){cote.hidden=false;vueS='';majSalon()}
bEn.addEventListener('click',async()=>{errS='';ouvreSalon();await connecte()});
async function connecte(){if(net)return true;vueS='';const p=relie();majSalon();const n=await p;if(!n)errS='Le jeu en ligne marche sur la page Arène test, quand tu es connecté à Claude. Si un ami t’a invité, accepte d’abord l’invitation reçue par e-mail, puis recharge la page.';if(n&&PUBLIC&&codeVoulu&&!role&&cherche!==codeVoulu)n.cherche(cherche=codeVoulu);vueS='';majSalon();return!!n}
const son0=()=>{try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}};
const parties=()=>net?net.pairs().filter(p=>p.d.j&&p.d.j.v===V&&p.d.j.r==='h').map(p=>{const j=p.d.j;return{id:p.id,nom:T(j.n)||'Un joueur',code:T(j.c,8),mode:j.m===2?2:1,et:j.e,libre:L(j.p).filter(q=>!T(q&&q[2],40)).length}}):[];
let codeVoulu=(/^#partie-([a-z]{4,8})$/.exec(location.hash)||[])[1]||'',cherche='';
const codeDe=v=>(/(?:^|#partie-)([a-z]{4,8})$/.exec(String(v).trim().toLowerCase())||[])[1]||'';
function majSalon(){if(cote.hidden)return;const P_=parties();
  const cle=JSON.stringify([role,et,code,modeL,places.map(q=>[q.n,q.g,q.p]),dieu,errS,!!net,!!netP,role?0:P_,plein,moiI,codeVoulu,cherche]);if(cle===vueS)return;vueS=cle;
  const foc=document.activeElement&&cote.contains(document.activeElement)?document.activeElement.dataset.f||document.activeElement.id:'';const val=$('dd-nom')?$('dd-nom').value:nom,valC=$('dd-code')?$('dd-code').value:'';
  let h=`<div class="plq sal"><header><h2>Jouer en ligne</h2><button class="bt" data-a="ferme" data-f="ferme">${role?'Quitter la partie':'Retour'}</button></header>`;
  if(errS)h+=`<p class="err" role="alert">${esc(errS)}</p>`;
  if(!net)h+=netP?'<p class="att">Connexion…</p>':errS?'<button class="bt" data-a="relie" data-f="relie">Réessayer</button>':'';
  else if(!role){h+=`<label class="nom_">Ton nom<input id="dd-nom" maxlength="16" autocomplete="off" placeholder="Ton pseudo"></label>
    <div class="cre"><button class="bt fort" data-a="cree" data-m="1" data-f="c1">Créer un 1 contre 1</button><button class="bt fort" data-a="cree" data-m="2" data-f="c2">Créer un 2 contre 2</button></div>
    ${PUBLIC?`<h3>Rejoindre un ami</h3><div class="inv"><label>Son lien ou le code de sa partie<input id="dd-code" autocomplete="off" autocapitalize="none" spellcheck="false"></label><button class="bt" data-a="cherche" data-f="cherche">Chercher</button></div>`:'<h3>Parties ouvertes</h3>'}${P_.length?'<ul>'+P_.map(p=>`<li class="${p.code===codeVoulu?'vis':''}"><span><b>${esc(p.nom)}</b> ${p.mode===2?'2 contre 2':'1 contre 1'}, ${p.et!=='salon'?'combat en cours':p.libre?p.libre+(p.libre>1?' places libres':' place libre'):'complète'}</span><button class="bt" data-a="joint" data-id="${esc(p.id)}" data-f="j${esc(p.id)}">Rejoindre</button></li>`).join('')+'</ul>':PUBLIC&&!cherche?'':`<p class="att">${PUBLIC?'Recherche de la partie '+esc(cherche)+'… Elle apparaîtra ici dès que ton ami l’aura ouverte.':codeVoulu?'La partie de ton ami n’est pas encore ouverte. Elle apparaîtra ici.':'Aucune pour l’instant. Elles apparaissent ici dès qu’un ami en crée une.'}</p>`}`}
  else if(plein)h+='<p class="att">Cette partie est complète.</p>';
  else{const je=role==='h'?0:moiI;const pl=i=>{const q=places[i],m=i===je,j=!!q.p||i===0;return`<button class="sp ${m?'moi':''} ${camp(i)===camp(Math.max(0,je))?'a':'e'}" data-a="place" data-i="${i}" data-f="p${i}" ${role==='g'&&!j&&et==='salon'?'':'disabled'}>${DIEUX[q.g]?`<img src="${port(q.g)}" alt="">`:'<span class="q">?</span>'}<b>${j?esc(q.n||'Joueur')+(m?' (toi)':''):'Place libre'}</b><i>${j?(DIEUX[q.g]?DIEUX[q.g].court:''):role==='g'?'Prendre cette place':'Joué par l’ordinateur'}</i></button>`};
    const cA=modeL===2?[0,1]:[0],cB=modeL===2?[2,3]:[1];
    h+=`<div class="eqs"><div>${cA.map(pl).join('')}</div><em>contre</em><div>${cB.map(pl).join('')}</div></div>
    <h3>Ton dieu</h3><div class="dix">${ORDRE.map(g=>`<button class="${dieu===g?'on':''}" data-a="dieu" data-g="${g}" data-f="d${g}" aria-pressed="${dieu===g}" style="--c:${DIEUX[g].col}"><img src="${port(g)}" alt=""><b>${DIEUX[g].court}</b><i>${DIEUX[g].role}</i></button>`).join('')}</div>`;
    if(et!=='salon')h+=`<p class="att">${et==='charge'?'Les dieux s’éveillent…':'Combat en cours…'}</p>`;
    else if(role==='h')h+=`<div class="inv"><label>Lien pour tes amis<input id="dd-lien" readonly value="${LIEN}#partie-${code}"></label><button class="bt" data-a="copie" data-f="copie">Copier le lien</button><p class="att">${PUBLIC?`Ton ami ouvre ce lien, sans compte. Il peut aussi taper le code <b>${code}</b>. Garde cette page ouverte.`:'Première fois avec un ami ? Invite-le d’abord : bouton « Share » de la page, son e-mail, puis « Invite ». Sans invitation acceptée, le lien affiche « page introuvable ».'}</p></div><button class="plq go_" data-a="lance" data-f="lance">Lancer le combat</button>`;
    else h+=`<p class="att">${moiI<0?'Connexion à la partie…':'En attente du lancement par '+esc(places[0].n||'ton ami')+'.'}</p>`}
  cote.innerHTML=h+'</div>';const i=$('dd-nom');if(i)i.value=val;if($('dd-code'))$('dd-code').value=valC;if(foc){const f=[...cote.querySelectorAll('[data-f],[id]')].find(e=>(e.dataset.f||e.id)===foc);if(f&&!f.disabled)f.focus()}}
cote.addEventListener('input',e=>{if(e.target.id==='dd-nom'){nom=T(e.target.value);ecrit('dd-nom',nom)}});
cote.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(e.target.id==='dd-lien')e.target.select();if(!b||b.disabled)return;const a=b.dataset.a;son0();
  if(a==='ferme'){errS='';if(role)fermeTout();else if(net&&net.quitte){net.quitte();cherche=''}cote.hidden=true;$('enl').focus()}
  else if(a==='relie'){errS='';connecte()}
  else if(a==='cree')cree_(b.dataset.m==='2'?2:1);
  else if(a==='joint')joint(b.dataset.id);
  else if(a==='cherche'){const c=codeDe($('dd-code').value);errS=c?'':'Ce code n’est pas valable. Il fait cinq lettres, à la fin du lien de ton ami.';if(c)net.cherche(cherche=codeVoulu=c)}
  else if(a==='place'&&role==='g'){voeu=+b.dataset.i;diffuse()}
  else if(a==='dieu'){dieu=b.dataset.g;ch.moi=dieu;if(role==='h')places[0].g=dieu;tone(330,.08,.05);diffuse()}
  else if(a==='copie'){const i=$('dd-lien'),ok=()=>{b.textContent='Lien copié';setTimeout(()=>{if(b.isConnected)b.textContent='Copier le lien'},1800)};const rep=()=>{i.select();try{document.execCommand('copy')&&ok()}catch(_){}};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(i.value).then(ok,rep):rep()}
  else if(a==='lance')prepare();
  majSalon()});
function cree_(m){horloge();errS='';role='h';et='salon';modeL=m;code=codeVoulu='';code=alea(5);cherche='';if(net.heberge)net.heberge(code);places=Array.from({length:m*2},vide);places[0]={n:nom||'Hôte',g:dieu,p:net.moi,k:jeton,vu:now()};moiI=0;diffuse()}
function joint(id){horloge();errS='';role='g';et='salon';hote=id;hoteVu=now();voeu=-1;moiI=-1;plein=false;places=[];pret_='';lisHote();diffuse()}
/* publie ce qui concerne le salon ; l'état du combat part à part, dans « s » (hébergeur) et « i » (invité) */
function diffuse(){if(!net)return;if(role==='h')net.envoie({j:{v:V,r:'h',n:nom||'Hôte',c:code,m:modeL,e:et,k:mid,f:et==='salon'?0:regles(),p:places.map(q=>[q.n,q.g,q.p])}});
  else if(role==='g')net.envoie({j:{v:V,r:'g',h:hote,n:nom||'Invité',g:dieu,w:voeu,k:jeton,o:pret_}});else net.envoie({j:null,s:null,i:null})}
const CR=['pv','deg','speed','view','fin'],regles=()=>CR.map(k=>cfg[k]);
/* l'hébergeur place les invités */
function lisInvites(){const t=now(),ici=net.pairs().filter(p=>p.d.j&&p.d.j.v===V&&p.d.j.r==='g'&&p.d.j.h===net.moi);let ch_=false;
  for(const p of ici){const j=p.d.j,k=T(j.k,12);let i=places.findIndex((q,n)=>n&&q.p===p.id);
    if(i<0&&k&&(i=places.findIndex((q,n)=>n&&q.k===k&&!ici.some(o=>o.id===q.p)))>0){places[i].p=p.id;ch_=true;if(et!=='salon')rends(i)}
    if(i<0&&et==='salon'){const w=N(j.w,-1)|0;i=w>0&&places[w]&&!places[w].p?w:places.findIndex((q,n)=>n&&!q.p);if(modeL===2&&!(w>0)&&!places[2].p)i=2;if(i>0){places[i]={...vide(),p:p.id,k};ch_=true;tone(520,.12,.06)}}
    if(i<0)continue;let q=places[i];q.vu=t;const n=T(j.n)||'Invité',g=dieuOk(j.g)?j.g:'colosse';
    if(et==='salon'){const w=N(j.w,-1)|0;if(w>0&&w!==i&&places[w]&&!places[w].p&&q.w!==w){places[w]={...q,w};places[i]=vide();q=places[w];ch_=true}q.w=w;if(q.g!==g){q.g=g;ch_=true}}
    if(q.n!==n){q.n=n;ch_=true}
    if(et==='charge'&&j.o===String(mid))prets.add(p.id);
    if(et==='jeu'&&ents[i]&&ents[i].net)lisEntree(ents[i].net,p.d.i,t)}
  if(net.lie())places.forEach((q,i)=>{if(!i||!q.p||t-q.vu<(et==='salon'?1500:net.pairs().some(p=>p.id===q.p&&!p.d.j)?900:5000))return;if(et==='salon'){places[i]=vide()}else{if(q.n)annonce(esc(q.n)+' est parti','Le jeu prend sa place',2);q.p='';if(ents[i])ents[i].net=null}ch_=true});else for(const q of places)if(q.p)q.vu=t;
  if(ch_)diffuse()}
/* un invité qui revient retrouve son personnage */
const rends=i=>{if(ents[i]&&et==='jeu')ents[i].net=entree()};
/* l'invité suit l'hébergeur */
function lisHote(){const p=net.pairs().find(p=>p.id===hote),j=p&&p.d.j,t=now();if(!j||j.r!=='h'){if(!net.lie())hoteVu=t;else if(t-hoteVu>(p&&!j?900:et==='jeu'?6000:2500)){fermeTout();erreur('La partie a été fermée.')}return}
  hoteVu=t;modeL=j.m===2?2:1;code=T(j.c,8);places=L(j.p).slice(0,modeL*2).map(q=>({n:T(q&&q[0]),g:dieuOk(q&&q[1])?q[1]:'?',p:T(q&&q[2],40)}));while(places.length<modeL*2)places.push(vide());
  moiI=places.findIndex((q,i)=>i&&q.p===net.moi);const e=['charge','jeu'].includes(j.e)?j.e:'salon';plein=moiI<0&&(e!=='salon'||places.every((q,i)=>!i||q.p));
  if(j.f)regle(j.f);
  if(e==='salon'){if(et!=='salon'){et='salon';pret_='';if(play)quitte();lache();ouvreSalon();diffuse()}}
  else if(moiI>0){const k=N(j.k,0,0,1e9);if(k!==mid||et==='salon'){mid=k;et='charge';pret_='';entre()}if(e==='jeu'&&et==='charge'&&pret_===String(mid))et='jeu'}
  if(et==='jeu')recois(p.d.s)}

/* ================= lancement ================= */
async function charge(){for(const g of new Set(places.map(q=>q.g).filter(g=>DIEUX[g]))){await charge_(g);donnees(g)}await attend()}
async function prepare(){if(role!=='h'||et==='charge')return;for(const[i,q]of places.entries())if(i&&!q.p){const pris=places.filter(o=>o.p).map(o=>o.g),b=ORDRE.filter(g=>!pris.includes(g)&&!places.some(o=>o!==q&&o.g===g));q.g=(b.length?b:ORDRE)[Math.floor(Math.random()*(b.length||ORDRE.length))];q.n=''}
  et='charge';mid=Math.floor(Math.random()*1e6)+1;prets=new Set();t0Charge=now();net.envoie({s:null});diffuse();majSalon();const k=mid;
  try{await charge()}catch(e){if(k===mid){et='salon';diffuse();erreur('Chargement impossible, réessaie.')}return}
  const w=()=>{if(role!=='h'||k!==mid||et!=='charge')return;if(places.some((q,i)=>i&&q.p&&!prets.has(q.p))&&now()-t0Charge<60000)return setTimeout(w,100);demarre()};w()}
const scene=()=>{$('menu').hidden=true;$('fin').hidden=true;cote.hidden=true;document.body.classList.add('jeu');play=true};
const noms=()=>ents.forEach((o,i)=>{const q=places[i];if(o!==P&&q&&q.p&&q.n&&o.dom)o.dom.querySelector('.nom').textContent=q.n});
function demarre(){mode=modeL;et='jeu';tb=now();evs=[];evN=0;idZ=0;numS=0;scene();lance(places[0].g,modeL===2?places[1].g:null,places.slice(modeL===2?2:1).map(q=>q.g));places.forEach((q,i)=>{if(i&&q.p)ents[i].net=entree()});noms();prechauffe();tgt.set(P.x,HUB.y,P.z);horloge();diffuse();C.focus()}
let regle0=null;
function regle(f){f=L(f);if(!regle0)regle0=regles();const B=[[50,300],[40,160],[3,10],[10,40],[10,600]];let d=false;CR.forEach((k,i)=>{const v=N(f[i],DEF[k],...B[i]);if(cfg[k]!==v){cfg[k]=v;d=true}});for(const k of['pv','deg','speed','view'])$('r-'+k).disabled=true;$('niv').disabled=$('rst').disabled=true;if(d){sync();for(const o of ents){o.max=pvDe(o.K);if(o.q)o.q.u.style.backgroundSize=`${1000/o.max}% 100%`}}}
function lache(){if(!regle0)return;CR.forEach((k,i)=>cfg[k]=regle0[i]);regle0=null;for(const k of['pv','deg','speed','view'])$('r-'+k).disabled=false;$('niv').disabled=$('rst').disabled=false;sync();save()}
addEventListener('pagehide',()=>{lache();if(net&&role)net.envoie({j:null,s:null,i:null})});
/* l'invité prépare le même combat, vu de son camp : son équipe est toujours « 0 » chez lui */
async function entre(){const k=mid;if(play)quitte();ouvreSalon();try{await charge()}catch(e){fermeTout();erreur('Chargement impossible, réessaie.');return}if(k!==mid||role!=='g')return;
  const c=camp(moiI);mode=modeL;ents.forEach(oteEnt);ents=places.map((q,i)=>cree(q.g==='?'?'colosse':q.g,camp(i)^c,i===moiI));P=ents[moiI];ents.forEach((o,i)=>{const n=ents.filter(e=>e.eq===o.eq);pret(o,n.indexOf(o),n.length);if(c){o.z=-o.z;o.face+=Math.PI}});ents.forEach(vueEnt);noms();
  terrasses(c);manche=1;scoreM=[0,0];temps=0;tampon=[];der=null;evFait=0;file_=[];moi_={...etatMoi(P)};off=[0,0];hist=[];envois=[];sorts=[];phase='attente';phT=0;ferme=99;clavier=0;for(const i of idol)i.hp=3;for(const c of cols)c.off=false;remetSoins();build();scene();majCadres();prechauffe();tgt.set(P.x,HUB.y,P.z);annonce('En attente des autres','',6);pret_=String(k);diffuse();C.focus()}
const terrasses=c=>hubs.forEach((h,i)=>{const s=(i?-1:1)*(c?-1:1);h.g.position.z=s*HUB.z;h.g.rotation.y=s<0?Math.PI:0});
/* tout arrêter et revenir au menu */
function fermeTout(){const r=role;role='';et='salon';hote=null;mid=0;if(net)diffuse();if(net&&net.quitte)net.quitte();cherche='';if(play)quitte();terrasses(0);lache();if(r)vueS=''}
$('qui').addEventListener('click',()=>{if(role){fermeTout();cote.hidden=true}});
const bilan0=bilan;bilan=()=>{bilan0();if(!role)return;for(const[i,tr]of[...$('fin').querySelectorAll('tbody tr')].entries()){const q=places[i];if(ents[i]!==P&&q&&q.p&&q.n)tr.querySelector('th span').textContent=q.n}
  const r=$('rej'),c=$('cho');if(role==='h'){r.textContent='Revanche';r.onclick=prepare;c.textContent='Retour au salon';c.onclick=()=>{et='salon';places.forEach((q,i)=>{if(i&&!q.p)places[i]=vide()});quitte();net.envoie({s:null});diffuse();ouvreSalon()}}
  else{r.textContent='Revanche : '+(places[0].n||'ton ami')+' décide';r.disabled=true;c.textContent='Quitter la partie';c.onclick=()=>{fermeTout();cote.hidden=true};c.focus()}};

/* ================= hébergeur : commandes reçues ================= */
const entree=()=>({s:0,mx:0,mz:0,f:0,ax:0,az:0,h:0,c:-1,q:0,pr:0,file:null,t:now(),get mv(){return[this.mx,this.mz]},pas:pasInvite});
function lisEntree(n,d,t){d=L(d);const s=N(d[0],0,0,1e9);if(s<=n.s&&n.s-s<1e4||!d.length){if(t-n.t>1200){n.mx=n.mz=n.h=0}return}
  const neuf=!n.s;n.s=s;n.t=t;let x=N(d[1],0,-1,1),z=N(d[2],0,-1,1);const l=hyp(x,z);if(l>1){x/=l;z/=l}n.mx=x;n.mz=z;n.f=N(d[3],n.f,-7,7);n.ax=N(d[4],0,-90,90);n.az=N(d[5],0,-90,90);n.h=d[6]?1:0;
  const c=N(d[7],0,0,1e9);if(c!==n.c){if(!neuf)n.pr=.05;n.c=c}
  for(const q of L(d[8])){const id=N(q&&q[0],0,0,1e9);if(id<=n.q)continue;n.q=id;const i=N(q[1],0)|0;if(i>0&&i<5)n.file={i,x:N(q[2],0,-90,90),z:N(q[3],0,-90,90),t:temps}}}
/* mêmes règles que le joueur local, avec les commandes venues du réseau */
function pasInvite(o,dt){if(!libre(o))return[0,0];if(!o.dash)o.face=this.f;const s0=o.K.s[0],ok=phase==='combat'&&o.dedans&&!o.dash&&!o.cast,h=this.h||this.pr>0;this.pr-=dt;
  if(s0.hold){if(h&&ok&&o.cd[0]<=0)o.charge=o.charge<0?0:Math.min(s0.hold,o.charge+dt);else if(o.charge>=0){if(!h&&ok){const k=o.charge/s0.hold;o.cd[0]=s0.cd;part(o,s0,0,o.face,this.ax,this.az,k)}o.charge=-1}}else if(h&&ok&&o.cd[0]<=0)essaie(o,0,this.ax,this.az);
  const q=this.file;if(q&&temps-q.t>=.35)this.file=null;else if(q&&ok&&essaie(o,q.i,q.x,q.z))this.file=null;return[this.mx,this.mz]}

/* ================= hébergeur : effets à rejouer ================= */
let evs=[],evN=0,muet=0,tb=0,idZ=0,numS=0;
const heb=()=>role==='h'&&et==='jeu',ref=o=>ents.indexOf(o);
const code_=a=>{if(a===undefined||a===null)return 0;if(typeof a==='number')return r2(a);if(typeof a==='boolean')return a?1:0;if(typeof a!=='object')return String(a);let i=ref(a);if(i>=0)return['e',i,r2(a.x),r2(a.z)];if(a.pv&&a.id)return['k',a.id];
  if(a.own)return['z',r2(a.x),r2(a.z),r2(a.r||0),r2(a.w||0),a.k,ref(a.own)];const o={};for(const k in a)if(fini(a[k]))o[k]=r2(a[k]);return o};
const note=(n,a)=>evs.push([++evN,Math.round(now()-tb),n,...a.map(code_)]);
const FX={};/* nom -> fonction d'origine */
const suis=(n,f)=>{FX[n]=f;return(...a)=>{if(heb()&&!muet)note(n,a);muet++;try{return f(...a)}finally{muet--}}},tais=f=>(...a)=>{muet++;try{return f(...a)}finally{muet--}};
[fxElan,fxEclat,fxImpact,fxFrappe,fxGlas,fxCloche,fxGeyser,fxFauche,fxRecolte,fxAspire,fxDisparait,fxTrait,fxRavivee,fxBouclier,fxBris,fxPare,fxSoin,fxMort,fxPierre,fxZenith,fxCanon,fxRicochet,fxTemps]=Object.entries({fxElan,fxEclat,fxImpact,fxFrappe,fxGlas,fxCloche,fxGeyser,fxFauche,fxRecolte,fxAspire,fxDisparait,fxTrait,fxRavivee,fxBouclier,fxBris,fxPare,fxSoin,fxMort,fxPierre,fxZenith,fxCanon,fxRicochet,fxTemps}).map(([n,f])=>suis(n,f));
fxDos=suis('fxDos',fxDos);gerbe=suis('gerbe',gerbe);fxFin=suis('fxFin',fxFin);shards=suis('shards',shards);sonPrep=suis('sonPrep',sonPrep);sonSort=suis('sonSort',sonSort);num=suis('num',num);annonceMort=suis('annonceMort',annonceMort);
vueZone=tais(vueZone);oteZone=tais(oteZone);vueTir=tais(vueTir);oteTir=tais(oteTir);nouvelleManche=tais(nouvelleManche);finManche=tais(finManche);draw=tais(draw);
const chip0=chip;chip=(c,n)=>{if(heb()&&!muet&&c&&c.frag!==undefined&&!c.off)note('chip',[c.a[0],c.a[1]]);return tais(chip0)(c,n)};
const hurt0=hurt;hurt=(src,o,d,q={})=>{const a=o&&o.hp,r=hurt0(src,o,d,q);if(heb()&&r>0)note('H',[ref(src),ref(o),r,q.gros?1:0,q.dot?1:0,q.dx||0,q.dz||0]);return r};

/* ================= hébergeur : état envoyé ================= */
const vueDe=(o,i,c)=>{const v=o.eq===c||o.vu[c];if(!v)return[i,(o.dead?2:0)|(o.dedans?4:0),r2(o.hp)];const s={};const p=(k,x)=>{if(x>.005)s[k]=r2(x)};
  p('st',o.stun);p('sl',o.slow);p('rv',o.rev);p('iv',o.inv);p('li',o.lie);p('tr',o.trempe);p('pa',o.pasT);if(o.sh>0)s.sh=[r2(o.sh),r2(o.shT)];if(o.charge>=0)s.ch=r2(o.charge);
  if(o.cast){const q=o.cast;s.ca=[q.i,r2(q.t),r2(q.a),r2(q.ax),r2(q.az)]}if(o.dash){const q=o.dash;s.da=[r2(q.x),r2(q.z),r2(q.t),r2(q.v),q.over?1:0,q.garde?1:0]}if(o.saut){const q=o.saut;s.sa=[r2(q.x0),r2(q.z0),r2(q.x1),r2(q.z1),r2(q.t),q.T]}
  if(o.bleed)s.bl=[o.bleed.n,r2(o.bleed.t)];if(o.dead)s.mo=r2(o.morT);if(o.tire)s.ti=ref(o.tire.o);if(o.piste)s.pi=ref(o.piste);p('ro',o.K.id==='dandy'?o.balles:o.route);
  if(o.eq===c){if(o.cd.some(x=>x>0))s.cd=o.cd.map(r2);if(Math.abs(o.kx)+Math.abs(o.kz)>.1)s.k=[r2(o.kx),r2(o.kz)]}
  return[i,1|(o.dead?2:0)|(o.dedans?4:0),r2(o.hp),r2(o.x),r2(o.z),r2(o.vx),r2(o.vz),r2(dA(o.face,0)),o.geste||'',Math.min(9,r2(o.gT)),s]};
const PH=['prep','combat','fin','bilan'];
function envoieEtat(){const t=now(),v=[0,0];for(const c of[0,1])if(ents.some(o=>o.net&&o.eq===c))v[c]=ents.map((o,i)=>vueDe(o,i,c));
  while(evs.length&&t-tb-evs[0][1]>500)evs.shift();
  const S={n:++numS,t:Math.round(t-tb),k:mid,p:[PH.indexOf(phase),r2(phT),manche,scoreM[0],scoreM[1],r2(tMatch)],v,a:ents.map(o=>o.net?[o.net.s,Math.round(t-o.net.t)]:0),
    z:zones.map(z=>{const q=[z.nid||(z.nid=++idZ),z.k,ref(z.own),r2(z.x),r2(z.z),r2(z.r),r2(z.t),z.T];if(z.k==='cloche')q.push(z.n);else if(z.k==='double')q.push(r2(z.face));else if(z.k==='eau')q.push(z.lent?1:0);return q}),
    b:shots.map(s=>[s.nid||(s.nid=++idZ),s.k,ref(s.own),r2(s.a),r2(s.x),r2(s.z),r2(s.left),s.sp,r2(s.w),s.k==='onde'?r2(s.kf||0):s.k==='clou'||s.k==='balle'?(s.long?1:0):(s.vif?1:0)]),
    o:idol.reduce((m,q,i)=>m|(cols.some(c=>c.frag===i&&c.off)?1<<i:0),0),h:soins.map(s=>r2(s.t)),e:evs};
  if(phase==='bilan')S.x=ents.map(o=>['deg','soin','pris','kill'].map(k=>Math.round(o.st[k])));
  /* 4 Ko au plus par joueur : les effets les plus anciens partent d'abord */
  const T_=s=>{const u=JSON.stringify(s);let n=u.length;for(let i=0;i<u.length;i++)if(u.charCodeAt(i)>127)n+=2;return n};let n=T_(S);if(n>3400){S.e=evs.slice();while(S.e.length&&n>3400)n-=T_(S.e.shift())+1}taille=n;net.envoie({s:S})}
let taille=0;

/* ================= invité : réception ================= */
let tampon=[],der=null,evFait=0,file_=[],moi_=null,off=[0,0],hist=[],envois=[],sorts=[],seq=0,clics=0,idS=0,dec=1e12,retard=90,tardif=0,tR=0,tEnv=0,cleE='',clavier=0,recuA=0;
const etatMoi=o=>({K:o.K,eq:o.eq,x:o.x,z:o.z,vx:o.vx,vz:o.vz,kx:0,kz:0,dedans:o.dedans,dash:null,saut:null,stun:0,slow:0,mvc:1,piste:0,dead:0});
const vis_=(o,i)=>o&&(o.eq===0||o.vu[0]);
function lisArg(a){if(fini(a))return a;if(typeof a==='string')return T(a,16);if(Array.isArray(a)){if(a[0]==='e'){const o=ent(a[1]);if(!o)return null;return vis_(o)?o:Object.assign(Object.create(o),{x:N(a[2]),z:N(a[3])})}if(a[0]==='k')return dieuOk(a[1])?DIEUX[a[1]]:null;
    if(a[0]==='z'){const own=ent(a[6]);return own?{x:N(a[1]),z:N(a[2]),r:N(a[3],1,0,12),w:N(a[4],1,0,3),k:T(a[5],10),own}:null}return null}
  if(a&&typeof a==='object'){const o={};for(const k of['a','o','g','f','q','h','r','ry','fum','x','z'])if(fini(a[k]))o[k]=a[k];if(o.x!==undefined)o.K={h:1};return o}return null}
const CL=['gros','moi','deg','bou','dot','soin','etat'];
function joue(e){const n=e[2];
  if(n==='H'){const s=ent(e[3]),o=ent(e[4]);if(!o)return;const d=N(e[5],0,0,200);if(e[7])return;const x=N(e[8],0,-1,1),z=N(e[9],0,-1,1),S=Math.sin(o.face),c=Math.cos(o.face),k=e[6]?1.5:1;o.flash=.13;o.choc=1;o.cf=(x||z?-(x*S+z*c):.6)*k;o.cl=(x*c-z*S)*k;sonCoup(o===P,d);if(o===P||s===P)shake=Math.max(shake,o===P?.3:.16);return}
  if(n==='chip'){const x=N(e[3]),z=N(e[4]);tone(320,.12,.06,'square');FX.shards(x,z,5);return}
  if(!Object.hasOwn(FX,n))return;const a=e.slice(3,12).map(lisArg);if(a[0]===null)return;
  if(n==='num'){const s=String(a[1]);if(!/^[+]?[\wÀ-ÿ ’']{1,18}$/.test(s)||!CL.includes(a[2]))return;if(a[2]==='moi'||a[2]==='deg')a[2]=a[0]===P?'moi':'deg';a[1]=s}
  if(n==='annonceMort'){if(a[0]===0||!a[0].K)a[0]=null;if(!a[1]||!a[1].K)return}
  if(n==='gerbe'||n==='shards')a[n==='gerbe'?3:2]=Math.min(60,a[n==='gerbe'?3:2]);
  try{FX[n](...a)}catch(_){}}
const aMoi=e=>e[2]==='H'?e[3]===moiI||e[4]===moiI:e.slice(3).some(a=>Array.isArray(a)&&(a[0]==='e'&&a[1]===moiI||a[0]==='z'&&a[6]===moiI));
function recois(S){if(!S||!fini(S.n)||S.k!==mid||der&&S.n<=der.n)return;const t=now();recuA=t;const c=camp(moiI);S.p=L(S.p);S.E=L(L(S.v)[c]);S.t=N(S.t,0,0,1e9);if(!S.E.length)return;der=S;
  /* horloge : le trajet le plus court donne le décalage, la gigue donne la marge */
  const d=t-S.t;if(d<dec)dec=d;else dec+=(d-dec)*.002;tardif=Math.max(d-dec,tardif*.985);retard+=(clamp(48+tardif,60,280)-retard)*.08;
  for(const e of L(S.e))if(Array.isArray(e)&&fini(e[0])&&e[0]>evFait){evFait=e[0];if(!clavier)continue;if(aMoi(e))joue(e);else file_.push(e)}clavier=1;
  L(S.h).forEach((t,i)=>{if(soins[i])soins[i].t=N(t,0,0,120)});phases(S);tampon.push(S);if(tampon.length>40)tampon.shift();zonesTirs(S,true);monEtat(S,t)}
/* déroulé de la manche */
function phases(S){const[p,ph,m,a,b,tm]=S.p.map(x=>N(x)),n=PH[p]||'prep',c=camp(moiI),sc=c?[b,a]:[a,b],ch_=sc[0]!==scoreM[0]||sc[1]!==scoreM[1]||m!==manche;
  if(n==='prep'&&(phase!=='prep'||m!==manche)){for(const s of shots)oteTir(s);shots=[];for(const z of[...zones])finZone(z);manche=m;scoreM=sc;ferme=99;ferme_();tampon=[];annonce('Manche '+m,'Prépare-toi, la herse s’ouvre bientôt',2.6);majCadres()}
  else if(ch_){manche=m;scoreM=sc}
  if(n==='combat'&&phase!=='combat')ouvre();
  if(n==='fin'&&phase!=='fin'){const g=S.p.g??(sc[0]>av[0]?0:sc[1]>av[1]?1:-1);annonce(g===0?'Manche gagnée':g===1?'Manche perdue':'Égalité',sc[0]+' – '+sc[1],2.8,g);tone(g===0?392:147,1.2,.12);majCadres()}
  av=sc;const avant=phase;phase=n;phT=ph;tMatch=tm;if(n==='bilan'&&avant!=='bilan'){L(S.x).forEach((x,i)=>{if(ents[i])['deg','soin','pris','kill'].forEach((k,j)=>ents[i].st[k]=N(L(x)[j],0,0,1e5))});bilan()}
  let mod=false;for(const c of cols)if(c.frag!==undefined){const o=!!(S.o>>c.frag&1);if(!!c.off!==o){c.off=o;mod=true}}if(mod)build()}
let av=[0,0];
const etat=(o,E,s,moi)=>{o.stun=N(s.st);if(o.stun>0&&!(o.stunM>=o.stun))o.stunM=o.stun;if(!o.stun)o.stunM=0;o.slow=N(s.sl);o.slowM=o.slow?Math.max(o.slowM||0,o.slow):0;o.rev=N(s.rv);o.inv=N(s.iv);o.lie=N(s.li);o.trempe=N(s.tr);o.pasT=N(s.pa);
  const sh=L(s.sh);o.sh=N(sh[0]);o.shT=N(sh[1]);o.shM=o.sh?Math.max(o.shM||0,o.sh):0;o.charge=fini(s.ch)?s.ch:-1;o.bleed=s.bl?{n:clamp(N(s.bl[0],1)|0,1,3),t:N(s.bl[1]),k:0,src:null}:null;o.route=N(s.ro);if(o.K.id==='dandy')o.balles=clamp(Math.round(N(s.ro,6)),1,6);o.piste=ent(s.pi)||null;o.tire=ent(s.ti)?{o:ent(s.ti),t:1}:null;
  const q=L(s.ca);o.cast=q.length&&o.K.s[q[0]]?{i:q[0],s:o.K.s[q[0]],t:N(q[1]),T:o.K.s[q[0]].w||.1,a:N(q[2]),ax:N(q[3]),az:N(q[4])}:null;const d=L(s.da);o.dash=d.length?{x:N(d[0]),z:N(d[1]),t:N(d[2]),v:N(d[3]),over:d[4],garde:d[5]}:null;
  const j=L(s.sa);o.saut=j.length?{x0:N(j[0]),z0:N(j[1]),x1:N(j[2]),z1:N(j[3]),t:N(j[4]),T:N(j[5],.46,.1,2)}:null;const g=T(E[8],10),gt=N(E[9],9);if(g!==o.geste||Math.abs(gt-o.gT)>.12&&(gt<2||o.gT<2)){o.geste=g;o.gT=gt}
  if(o.eq===0){const cd=L(s.cd);for(let i=0;i<5;i++)o.cd[i]=N(cd[i],0,0,60)}};
function commun(o,E){const f=N(E[1]);o.hp=N(E[2],o.hp,0,o.max);o.dedans=!!(f&4);const d=f&2?1:0;if(d&&!o.dead){o.morT=0;o.cast=o.dash=o.saut=null;o.charge=-1;o.bleed=null}o.dead=d;if(o.eq)o.vu[0]=!!(f&1);return!!(f&1)}
/* ce qui est à moi s'applique tout de suite */
function monEtat(S,t){const E=L(S.E.find(e=>L(e)[0]===moiI));if(E.length<11)return;const s=E[10]||{};commun(P,E);etat(P,E,s);const m=moi_,k=L(s.k);
  const vx=N(E[5]),vz=N(E[6]);Object.assign(m,{x:N(E[3]),z:N(E[4]),vx,vz,kx:N(k[0]),kz:N(k[1]),dedans:P.dedans,dash:P.dash&&{...P.dash},saut:P.saut&&{...P.saut},stun:P.stun,slow:P.slow,mvc:P.cast?P.cast.i===0&&presse(P)?1:P.cast.s.mv??.5:1,ch:P.charge>=0,piste:P.piste?1:0,dead:P.dead});
  /* rejoue mes commandes que l'hébergeur n'avait pas encore reçues */
  const a=L(L(S.a)[moiI]),e=envois.find(q=>q.s===a[0]);let tq=e?e.t+N(a[1],0,0,2000):t-120;tq=Math.max(tq,t-450);while(hist.length&&hist[0].t<=tq)hist.shift();for(const h of hist)bouge_(m,h.x,h.z,h.d);
  const dx=P.x-m.x,dz=P.z-m.z;off=hyp(dx,dz)>(P.g==='chemins'?2.6:6)?[0,0]:[dx,dz];if(!m.dash)P.dash=null;if(!m.saut)P.saut=null}
/* un pas de déplacement, mêmes formules que step() dans index.html */
function bouge_(o,mx,mz,dt){if(o.dead)return;let sp=cfg.speed*o.mvc;if(o.ch)sp*=.5;if(o.slow>0)sp*=.6;if(o.piste)sp*=1.17;if(!o.dedans)sp*=.95;if(o.stun>0||o.saut)mx=mz=0;o.stun-=dt;o.slow-=dt;
  if(o.saut){const s=o.saut;s.t+=dt;const k=Math.min(1,s.t/s.T);o.x=s.x0+(s.x1-s.x0)*k;o.z=s.z0+(s.z1-s.z0)*k;o.vx=o.vz=0;if(k>=1)o.saut=null;return}
  if(o.dash){const s=o.dash;s.t-=dt;o.vx=s.x*s.v;o.vz=s.z*s.v;if(s.t<=0){o.dash=null;o.vx=mx*sp;o.vz=mz*sp}}else{const e=1-Math.exp(-dt*14);o.vx+=(mx*sp-o.vx)*e;o.vz+=(mz*sp-o.vz)*e}
  o.x+=(o.vx+o.kx)*dt;o.z+=(o.vz+o.kz)*dt;const f=Math.exp(-dt*7);o.kx*=f;o.kz*=f;solve(o,o.dash&&o.dash.over)}
/* zones et tirs : les miens dès réception, ceux des autres à l'heure de l'affichage */
const ZK=['eau','foyer','cloche','borne','ble','double','rayon','eclipse','temps'],SK=['onde','chaine','lance','vague','ronce','clou','tison','rayon','rappel','balle','plomb','verdict'];
function zonesTirs(S,moi){const a=o=>(o===P)===moi,vus=new Set();
  for(const q of L(S.z).slice(0,60)){const own=ent(L(q)[2]);if(!own||!a(own)||!ZK.includes(q[1]))continue;vus.add(q[0]);let z=zones.find(z=>z.nid===q[0]);if(!z){const e=q[1]==='cloche'?{n:3,hp:2,im:0,va:1}:q[1]==='borne'?{hp:1}:q[1]==='double'?{face:N(q[8]),hp:1}:q[1]==='eau'?{lent:q[8]}:{};z=zone(own,q[1],N(q[3]),N(q[4]),N(q[5],1,.1,8),N(q[6]),e);z.nid=q[0];z.T=N(q[7],5,.1,60)}z.t=N(q[6]);if((z.k==='eclipse'||z.k==='temps')&&!vis_(own)){z.x=N(q[3]);z.z=N(q[4])}if(z.k==='cloche'&&z.n!==q[8]){z.n=N(q[8],3,0,3);z.va=1.6}}
  for(const z of[...zones])if(a(z.own)&&!vus.has(z.nid))finZone(z);
  vus.clear();for(const q of L(S.b).slice(0,40)){const own=ent(L(q)[2]);if(!own||!a(own)||!SK.includes(q[1]))continue;vus.add(q[0]);let s=shots.find(s=>s.nid===q[0]);if(!s){s={own,k:q[1],nid:q[0],a:N(q[3]),sp:N(q[7],15,1,60),w:N(q[8],.4,.05,3),dmg:0,touche:new Set(),t:0,kf:N(q[9]),long:(q[1]==='clou'||q[1]==='balle')&&!!q[9]};shots.push(s);vueTir(s)}s.x=N(q[4]);s.z=N(q[5]);s.left=N(q[6]);if(s.k==='tison')s.vif=q[9]}
  for(let i=shots.length;i--;){const s=shots[i];if(a(s.own)&&!vus.has(s.nid)){oteTir(s);shots.splice(i,1)}}}
/* les autres personnages, un peu dans le passé pour rester fluides */
let fait=null;
function autres(){const t=now()-dec-retard;while(file_.length&&file_[0][1]<=t)joue(file_.shift());
  let A=null,B=null;for(const S of tampon){if(S.t<=t)A=S;else{B=S;break}}if(!A){A=tampon[0];B=null}if(!A)return;while(tampon.length&&tampon[0].t<A.t)tampon.shift();
  const neuf=fait!==A;if(neuf){fait=A;zonesTirs(A,false)}
  const k=B?clamp((t-A.t)/Math.max(1,B.t-A.t),0,1):0,ex=B?0:clamp((t-A.t)/1000,0,.12);
  for(const E of A.E){const o=ent(L(E)[0]);if(!o||o===P)continue;if(neuf&&commun(o,E))etat(o,E,E[10]||{});if(!(E[1]&1)||E.length<11)continue;let x=N(E[3]),z=N(E[4]);const vx=N(E[5]),vz=N(E[6]);let f=N(E[7]);const F=B&&L(B.E.find(e=>e[0]===E[0]));
    if(F&&F.length>10){const X=N(F[3]),Z=N(F[4]);if(hyp(X-x,Z-z)<2.6){x+=(X-x)*k;z+=(Z-z)*k}f+=dA(N(F[7]),f)*k;o.vx=vx+(N(F[5])-vx)*k;o.vz=vz+(N(F[6])-vz)*k}else{x+=vx*ex;z+=vz*ex;o.vx=vx;o.vz=vz}
    o.x=x;o.z=z;o.face=f}}
/* pas de l'invité : aucune règle, seulement mon déplacement et les minuteries */
function pasLocal(dt){temps+=dt;tick++;if(phase==='prep')phT-=dt;if(phase==='combat')tMatch+=dt;ferme=tMatch<cfg.fin||phase!=='combat'&&phase!=='fin'?99:Math.max(5.5,RA-(tMatch-cfg.fin)*.42);
  for(const o of ents){for(const k of['stun','flash','rev','inv','lie','slow','trempe','pasT','shT'])o[k]-=dt;o.gT+=dt;o.choc=Math.max(0,o.choc-dt*4.5);for(let i=0;i<5;i++)o.cd[i]=Math.max(0,o.cd[i]-dt);if(o.dead)o.morT+=dt;if(o.cast)o.cast.t=Math.max(.001,o.cast.t-dt);if(o.saut&&o!==P)o.saut.t=Math.min(o.saut.T,o.saut.t+dt);if(o.bleed)o.bleed.t-=dt;if(o.charge>=0)o.charge=Math.min(.7,o.charge+dt)}
  for(const z of zones){z.t=Math.max(.01,z.t-dt)}for(const s of shots){const v=s.sp*dt;s.t+=dt;if(s.left>0){s.x+=Math.sin(s.a)*v;s.z+=Math.cos(s.a)*v;s.left-=v}}
  if(P.dead||!moi_)return;let mx=0,mz=0;if(libre(P)){[mx,mz]=mv();if(!P.dash){if(look.on)P.face=ang(look.x,look.y);else if(mouse)P.face=ang(aim.x-P.x,aim.z-P.z);else if(mx||mz)P.face=ang(mx,mz)}}
  if(P.cast){const[ax,az]=visee();P.cast.ax=ax;P.cast.az=az;P.cast.a=P.face}
  hist.push({t:now(),x:mx,z:mz,d:dt});if(hist.length>120)hist.shift();bouge_(moi_,mx,mz,dt);const f=Math.exp(-dt*11);off[0]*=f;off[1]*=f;P.x=moi_.x+off[0];P.z=moi_.z+off[1];P.vx=moi_.vx;P.vz=moi_.vz;P.dash=moi_.dash;P.saut=moi_.saut}
function envoieEntree(force){const t=now();const[mx,mz]=libre(P)||true?mv():[0,0],[ax,az]=visee();while(sorts.length&&t-sorts[0].t>600)sorts.shift();const d=[r2(mx),r2(mz),r2(dA(P.face,0)),r2(ax),r2(az),hold?1:0,clics,sorts.map(q=>[q.id,q.i,r2(q.x),r2(q.z)])],k=JSON.stringify([d[0],d[1],d[5],d[6],d[7]]);
  if(!force&&t-tEnv<(k!==cleE?14:33))return;cleE=k;tEnv=t;envois.push({s:++seq,t});if(envois.length>90)envois.shift();net.envoie({i:[seq,...d]})}
const inv=()=>role==='g'&&play&&P&&(et==='jeu'||et==='charge');
const demande0=demande;demande=i=>{if(!inv())return demande0(i);if(P.dead||et!=='jeu')return;if(i===0){clics++;hold=true;setTimeout(()=>hold=false,120);return}const s=P.K.s[i],m=s.peut&&s.peut(P);if(m){if(temps-(P.msg||0)>1){P.msg=temps;num(P,m,'etat')}return}const[ax,az]=visee();sorts.push({id:++idS,i,x:ax,z:az,t:now()});envoieEntree(true)};
C.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&e.button===0&&inv())clics++});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&inv()&&net)envoieEntree(true)});

/* ================= boucle ================= */
const step0=step;step=dt=>{if(role==='g'){pasLocal(dt);return}step0(dt);if(role)gel=0};
let tS=0,tL=0;
function reseau(){if(!net||!role){if(!cote.hidden&&net&&now()-tL>300){tL=now();const p=codeVoulu&&!errS&&parties().find(p=>p.code===codeVoulu&&p.et==='salon'&&p.libre);if(p&&nom){codeVoulu='';joint(p.id)}majSalon()}return}
  const t=now();if(role==='h'){if(t-tL>(et==='jeu'?0:120)){tL=t;lisInvites();majSalon()}if(et==='jeu'){const f=JSON.stringify(regles());if(f!==cleR){cleR=f;diffuse()}if(t-tS>=38&&ents.some(o=>o.net)){tS=t;envoieEtat()}}}
  else{lisHote();if(role!=='g')return;majSalon();if(et==='jeu'&&play&&der&&tampon.length){autres();envoieEntree(false)}}}
let cleR='';
const draw0=draw;draw=dt=>{tI=now();try{reseau()}catch(e){console.warn('réseau',e)}draw0(dt)};
/* onglet derrière un autre : l'affichage s'arrête, mais le salon accueille toujours les amis et l'hébergeur calcule encore le combat */
let ouvrier=null,tO=0,tI=0;function horloge(){if(ouvrier)return;try{ouvrier=new Worker(URL.createObjectURL(new Blob(['setInterval(()=>postMessage(0),30)'],{type:'text/javascript'})));ouvrier.onmessage=()=>{const t=now(),d=Math.min(.12,(t-tO)/1000);tO=t;if(!role||t-tI<200||role==='g'&&et==='jeu')return;if(role==='h'&&play&&et==='jeu'){apres(d);for(let i=Math.round(d*120);i--;)step(1/120)}try{reseau()}catch(e){}}}catch(e){}}
if(codeVoulu){ouvreSalon();connecte()}
addEventListener('hashchange',()=>{const c=(/^#partie-([a-z]{4,8})$/.exec(location.hash)||[])[1];if(c&&!role){codeVoulu=c;ouvreSalon();connecte()}});
window.enLigne={get role(){return role},get et(){return et},get net(){return net},get retard(){return retard},get taille(){return taille},get places(){return places},get off(){return off},get der(){return der},get code(){return code},cree:cree_,joint,parties,prepare,set nom(v){nom=v},set dieu(v){dieu=v;ch.moi=v;if(role==='h')places[0].g=v;diffuse()}};
}
