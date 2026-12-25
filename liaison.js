/* Liaison directe entre joueurs (WebRTC), pour la version publique du jeu, sans compte.
   Le service public de PeerJS met seulement les navigateurs en relation ; la partie circule ensuite de l'un à l'autre.
   Même forme que le salon de la page Claude : chacun publie un état { j, s, i } que les autres lisent. */
window.LIAISON=surEtat=>{
const PRE='dieux-dechus-v1-',CLES=['j','s','i'],SILENCE=8000,ESSAI=12000,PLACES=8;
const alea=()=>Array.from(crypto.getRandomValues(new Uint8Array(10)),x=>(x%36).toString(36)).join('');
let pair=null,moi='',hote='',etat={},n=0,liens=new Map(),rappel=0,garde=0,tour=0;
const dit=m=>surEtat(m);
function ferme(){clearTimeout(rappel);clearInterval(garde);tour++;const p=pair,l=[...liens.values()];pair=null;hote='';etat={};liens=new Map();
  if(p)setTimeout(()=>{for(const x of l)try{x.c.close()}catch(e){}p.destroy()},250)}
function envoie1(l,o){const d=l.c.dataChannel;if(!l.c.open||!d)return;
  /* un joueur dont la ligne sature saute des images du combat au lieu de prendre du retard */
  if('s'in o&&o.s&&d.bufferedAmount>24000){o={...o};delete o.s}if(!Object.keys(o).length)return;try{l.c.send({n:++n,o})}catch(e){}}
function branche(c){const t=tour,l={c,vu:performance.now(),d:{},n:{}};liens.set(c.peer,l);
  const fini=()=>{if(t!==tour||liens.get(c.peer)!==l)return;
    /* départ annoncé : on le laisse voir un instant, pour que le jeu réagisse tout de suite */
    if(l.ok&&l.dit&&!l.d.j){setTimeout(()=>{if(t===tour&&liens.get(c.peer)===l)liens.delete(c.peer)},1500);return}
    liens.delete(c.peer);if(c.peer===hote)repasse(1200)};
  c.on('open',()=>{if(t!==tour)return;l.vu=performance.now();l.ok=true;dit('');envoie1(l,{...etat})});
  c.on('data',m=>{if(t!==tour||!m||typeof m!=='object'||!Number.isFinite(m.n)||!m.o||typeof m.o!=='object')return;l.vu=performance.now();
    for(const k of CLES)if(k in m.o&&!(m.n<=l.n[k])){l.n[k]=m.n;const v=m.o[k];if(v===null||typeof v!=='object')delete l.d[k];else{l.d[k]=v;if(k==='j')l.dit=true}}});
  c.on('close',fini);c.on('error',fini);
  setTimeout(()=>{if(t===tour&&liens.get(c.peer)===l&&!l.ok){liens.delete(c.peer);try{c.close()}catch(e){}if(c.peer===hote){dit('La connexion directe avec ton ami n’aboutit pas. Un pare-feu ou un VPN peut la bloquer : essayez un autre réseau, par exemple un partage de connexion.');repasse(3000)}}},ESSAI)}
/* l'invité retente tant qu'il n'est pas relié : son ami n'a peut-être pas encore ouvert la partie */
function repasse(ms){clearTimeout(rappel);const t=tour;rappel=setTimeout(()=>{if(t!==tour||!hote||liens.has(hote)||!pair)return;if(pair.destroyed){const h=hote.slice(PRE.length);api.cherche(h);return}if(pair.disconnected){try{pair.reconnect()}catch(e){}return repasse(2000)}if(!pair.open)return repasse(500);branche(pair.connect(hote,{reliable:false,serialization:'json'}))},ms)}
function ouvre(id){ferme();moi=id;const t=tour,p=pair=new Peer(id,{debug:0,...window.PAIRS});
  p.on('open',()=>{if(t!==tour)return;dit('');if(hote)repasse(0)});
  p.on('connection',c=>{if(t!==tour||hote||liens.size>=PLACES&&!liens.has(c.peer)){c.close();return}const a=liens.get(c.peer);if(a)try{a.c.close()}catch(e){}branche(c)});
  p.on('disconnected',()=>{if(t===tour)setTimeout(()=>{if(t===tour&&!p.destroyed&&p.disconnected)try{p.reconnect()}catch(e){}},2500)});
  p.on('error',e=>{if(t!==tour)return;
    if(e.type==='peer-unavailable'){const l=liens.get(hote);if(l&&!l.ok)liens.delete(hote);dit('');return repasse(2500)}
    if(e.type==='browser-incompatible')return dit('Ce navigateur ne permet pas de jouer en ligne. Essaie avec Chrome, Edge ou Firefox à jour.');
    if(['network','server-error','socket-error','socket-closed','unavailable-id'].includes(e.type)){dit('Le service qui met les joueurs en relation ne répond pas. Vérifie ta connexion, puis réessaie dans un instant.');if(hote)repasse(4000)}});
  garde=setInterval(()=>{const m=performance.now();for(const l of [...liens.values()]){if(l.ok&&m-l.vu>SILENCE){liens.delete(l.c.peer);try{l.c.close()}catch(e){}if(l.c.peer===hote)repasse(500)}else envoie1(l,etat.j?{j:etat.j}:{j:null})}},1000)}
addEventListener('pagehide',()=>{if(pair)pair.destroy()});
const api={direct:true,get moi(){return moi},
  pairs:()=>[...liens.values()].filter(l=>l.ok).map(l=>({id:l.c.peer,d:l.d})),
  envoie(o){for(const k of CLES)if(k in o){if(o[k]===null)delete etat[k];else etat[k]=o[k]}for(const l of liens.values())envoie1(l,o)},
  lie:()=>true,heberge:code=>ouvre(PRE+code),cherche(code){ouvre(PRE+'i-'+alea());hote=PRE+code},relie:()=>!!liens.get(hote)?.ok,quitte:ferme};
return api};
