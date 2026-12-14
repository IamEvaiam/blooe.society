/* =========================================================
   Blooe Society — site (contenus locaux + comptes et inscriptions via Supabase)
   Routes : #home #note #bibliotheque #cabinet #tips #watching #shop #clubs #labo #compte #connexion
   ========================================================= */

// ---------- Rubriques (les « portes ») ----------
const R = {
  note:{label:'Note de saison',desc:'Des réflexions pour mieux vivre, ici et maintenant.',c:'#5c1219',c2:'#7d2530',verb:'Te poser',hint:'un texte, un thé',
    prompt:'Prends un thé, installe-toi. Tu as combien de temps ?'},
  bibliotheque:{label:'La bibliothèque',desc:'Des livres, pour s’évader, comprendre, grandir.',c:'#1e3d2b',c2:'#2d5a3f',verb:'Lire',hint:'ta prochaine lecture',
    prompt:'Choisis ta prochaine lecture selon le temps que tu as.'},
  cabinet:{label:'Le cabinet',desc:'Des conversations qui font du bien.',c:'#3e2260',c2:'#5b3889',verb:'Écouter',hint:'une conversation',
    prompt:'Mets tes écouteurs. Tu as combien de temps ?'},
  tips:{label:'Notes & tips',desc:'Des idées concrètes pour le quotidien.',c:'#4a2e27',c2:'#6d4637',verb:'Apprendre un truc',hint:'une idée concrète',
    prompt:'Un tip à appliquer aujourd’hui ? Choisis ton format.'},
  watching:{label:'La watching room',desc:'Des films, séries et vidéos pour voir le monde autrement.',c:'#4a1a40',c2:'#6c2c5e',verb:'Regarder',hint:'une vidéo, un film',
    prompt:'Lumière tamisée, plaid. Tu as combien de temps ?'},
  shop:{label:'Le shop',desc:'Une sélection de produits pensés pour les esprits curieux.',c:'#34421f',c2:'#4f612d',verb:'Te faire plaisir',hint:'un petit plaisir',
    prompt:'Un petit plaisir ou un cadeau ? On t’aide à choisir.'}
};
const ORDER = Object.keys(R);
const ic = k => `assets/ic-${k}.png`;
const vars = k => `--c:${R[k].c};--c2:${R[k].c2}`;

// ---------- Contenus ----------
// f = format, d = durée (min), a = autrice (G = Gaëlle, C = Celia), n = nouveau
const AUTH = {G:'Gaëlle', C:'Celia'};
const FMT = {article:'Article',video:'Vidéo',podcast:'Podcast',ugc:'UGC',fiche:'Fiche lecture',produit:'Produit'};
const I = [
  ['n1','note','Ralentir sans s’arrêter','article',6,'G',1,'Ce qu’on lit, ce qu’on ressent, ce qu’on garde quand tout va vite.'],
  ['n2','note','L’art de dire non sans culpabiliser','article',9,'C',1,'Trois phrases qu’on s’est appris à dire, et ce qu’elles ont changé.'],
  ['n3','note','Une routine d’automne qui fait du bien','ugc',3,'G',0,'Notre rituel du soir, filmé en vrai, sans filtre.'],
  ['n4','note','Apprendre à se choisir','article',12,'C',0,'Une lettre pour les jours où l’on passe après tout le monde.'],
  ['n5','note','Et si la curiosité était une forme de soin ?','podcast',28,'G',0,'Une conversation au long cours sur l’envie d’apprendre.'],
  ['n6','note','Faire la paix avec son chemin','article',15,'G',0,'Sur les détours, les bifurcations et ce qu’ils nous apprennent.'],
  ['n7','note','Lettre à celle que j’étais en septembre','article',5,'C',1,'Un texte court à lire avec un thé.'],

  ['b1','bibliotheque','5 romans pour romantiser l’automne','article',7,'C',1,'Notre pile cosy, du plus doux au plus bouleversant.'],
  ['b2','bibliotheque','Pachinko, une saga qui reste','fiche',10,'G',0,'Thèmes, ambiance, pourquoi le lire et pour qui.'],
  ['b3','bibliotheque','Homegoing : lire les racines','fiche',12,'C',0,'Deux sœurs, sept générations, et nos questions pour en parler.'],
  ['b4','bibliotheque','Normal People, ou l’art du non-dit','fiche',8,'G',1,'Ce que le roman dit des amours qu’on ne sait pas nommer.'],
  ['b5','bibliotheque','Livre du mois des clubs : Tomorrow, and Tomorrow, and Tomorrow','fiche',30,'C',0,'La fiche complète + 10 questions pour animer ta discussion.'],
  ['b6','bibliotheque','Lire plus sans se forcer : notre méthode','article',6,'G',0,'Pas de défi impossible : juste des habitudes qui tiennent.'],
  ['b7','bibliotheque','Vlog lecture : un dimanche entier à lire','video',35,'C',0,'Du café du matin au dernier chapitre.'],

  ['c1','cabinet','Les amitiés à l’âge adulte','podcast',42,'G',1,'Épisode 12. Comment on se fait (et on garde) des amies après 25 ans.'],
  ['c2','cabinet','Charge mentale : on en parle ?','podcast',38,'C',0,'Ce qu’on porte sans le dire, et comment le poser.'],
  ['c3','cabinet','Créatrices & ambitieuses','podcast',51,'G',0,'Avoir mille projets, et les assumer.'],
  ['c4','cabinet','La spiritualité au quotidien','podcast',33,'C',0,'Rituels, foi, silence : nos façons de nous recentrer.'],
  ['c5','cabinet','After hours : nos questions de 2 h du matin','podcast',26,'G',1,'Celles qu’on n’ose poser qu’à ses meilleures amies.'],
  ['c6','cabinet','Une question, trois minutes : « Tu fais quoi pour toi ? »','ugc',3,'C',0,'On a posé la question à la communauté.'],

  ['t1','tips','Mes 10 apps pour bien m’organiser','article',8,'G',0,'Celles que j’utilise vraiment, et pourquoi.'],
  ['t2','tips','Créer un vision board qui te ressemble','video',14,'C',1,'Pas à pas, avec ce que tu as déjà chez toi.'],
  ['t3','tips','10 habitudes qui ont changé ma vie','article',11,'G',0,'Petites, ennuyeuses, et terriblement efficaces.'],
  ['t4','tips','Planifier sa semaine sans se surcharger','article',6,'C',0,'La méthode des trois priorités, testée pendant un mois.'],
  ['t5','tips','Un coin bureau cosy pour moins de 50 €','ugc',4,'G',1,'Avant / après en 60 secondes.'],
  ['t6','tips','Le reset du dimanche en 30 minutes','video',30,'C',0,'Fais-le avec nous en temps réel.'],

  ['w1','watching','Vlog : un week-end à Paris','video',18,'G',1,'Librairies, cafés et une expo qui nous a marquées.'],
  ['w2','watching','Ma routine du matin (la vraie)','video',9,'C',0,'Sans réveil à 5 h, promis.'],
  ['w3','watching','3 séries pour un dimanche pluvieux','article',5,'G',0,'Plaid obligatoire.'],
  ['w4','watching','Ciné-club : ce film qui nous a retournées','video',45,'C',0,'On en débat pendant 45 minutes, spoilers inclus.'],
  ['w5','watching','Les coulisses de Blooe Society','video',12,'G',1,'Comment on fabrique tout ça, à deux.'],
  ['w6','watching','UGC : on teste le matcha du shop','ugc',2,'C',0,'Verdict honnête en deux minutes.'],

  ['s1','shop','Matcha Signature','produit',0,'G',1,'Notre matcha de cérémonie, doux et sans amertume.','24,00 €',24],
  ['s2','shop','Box lecture de saison','produit',0,'C',0,'Un roman, un thé, une surprise.','39,00 €',39],
  ['s3','shop','Tote bag Blooe','produit',0,'G',0,'Pour tes livres et tout le reste.','18,00 €',18],
  ['s4','shop','Carnet Blooe','produit',0,'C',1,'Pour tes listes, tes idées, tes lectures.','12,00 €',12],
  ['s5','shop','Mug « Bonnes idées »','produit',0,'G',0,'Elles viennent toujours avec un thé.','14,00 €',14],
  ['s6','shop','Sweat Curiosity','produit',0,'C',0,'Le plus doux de nos essentiels.','45,00 €',45],
].map(([id,r,t,f,d,a,n,x,price,p])=>({id,r,t,f,d,a,n:!!n,x,price,p}));
const byId = id => I.find(i=>i.id===id);

const TIME = [['all','Toutes durées',''],['court','☕ 5 minutes','pause café'],['moyen','🫖 20 minutes','une théière'],['long','🌙 Toute la soirée','plaid & lumière douce']];
const BUDGET = [['all','Tout voir',''],['petit','Moins de 20 €','petit plaisir'],['cadeau','Idées cadeaux','à offrir']];
const timeOk = (it,t)=> t==='all' || (t==='court'&&it.d<=7) || (t==='moyen'&&it.d>7&&it.d<=25) || (t==='long'&&it.d>25);
const budgetOk = (it,b)=> b==='all' || (b==='petit'&&it.p<20) || (b==='cadeau'&&it.p>=18);

// ---------- Clubs, événements, Labo (exemples à remplacer) ----------
const CLUBS = [
  {id:'k1',name:'Le club du livre du mois',theme:'Lecture',r:'bibliotheque',where:'En ligne + Paris',members:48,d:'Un livre par mois, une fiche Blooe, une soirée pour en parler.'},
  {id:'k2',name:'Les Matcha Mornings',theme:'Bien-être',r:'note',where:'Lyon',members:31,d:'Journaling et matcha, un samedi sur deux.'},
  {id:'k3',name:'Les Créatrices du dimanche',theme:'Créa',r:'tips',where:'En ligne',members:64,d:'On crée du contenu ensemble : UGC, vlogs, carnets.'},
  {id:'k4',name:'Ambitieuses & Curieuses',theme:'Entrepreneuriat',r:'cabinet',where:'Paris',members:57,d:'Projets, side-business et entraide entre femmes.'},
  {id:'k5',name:'Le ciné-club de la watching room',theme:'Sorties',r:'watching',where:'Montpellier',members:22,d:'Un film, un débat, une fois par mois.'},
  {id:'k6',name:'Run & Talk',theme:'Bien-être',r:'shop',where:'Marseille',members:19,d:'5 km à allure discussion, puis brunch.'},
];
const EVENTS = [
  {id:'e1',day:'08',mon:'JANV',t:'Discussion : Tomorrow, and Tomorrow, and Tomorrow',club:'k1',where:'En ligne · 19 h',cap:20},
  {id:'e2',day:'10',mon:'JANV',t:'Atelier vision board 2027',club:'k3',where:'En ligne · 10 h',cap:15},
  {id:'e3',day:'17',mon:'JANV',t:'Matcha & journaling',club:'k2',where:'Lyon · 9 h 30',cap:10},
  {id:'e4',day:'29',mon:'JANV',t:'Soirée ciné + débat',club:'k5',where:'Montpellier · 20 h',cap:25},
];
const LABO = [
  {id:'l1',t:'La box de saison',s:'En test',d:'On cherche 20 testeuses pour la toute première box.',kind:'test'},
  {id:'l2',t:'Le Cabinet en vidéo',s:'Bientôt',d:'Nos conversations, filmées. Tu veux voir les premiers épisodes ?',kind:'test'},
  {id:'l3',t:'Un carnet de lecture digital',s:'Idée · vote',d:'Suivre tes lectures et celles de ton club.',kind:'vote',v:37},
  {id:'l4',t:'Les ateliers IRL Blooe',s:'Idée · vote',d:'Des rencontres en vrai, dans plusieurs villes.',kind:'vote',v:52},
];

// ---------- État (mémorisé dans le navigateur si possible) ----------
const store = {
  get(k,d){try{const v=localStorage.getItem('blooe.'+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem('blooe.'+k,JSON.stringify(v))}catch(e){}}
};
const S = {
  visited:store.get('visited',[]), saved:[], clubs:[],
  events:[], tests:[], votes:[], reacts:{},
};
const save = k => store.set(k,S[k]);
const toggleIn = (k,v) => { const a=S[k]; const i=a.indexOf(v); i>-1?a.splice(i,1):a.push(v); if(k==='visited') save(k); return i===-1; };

// ---------- Supabase : comptes, inscriptions, compteurs ----------
const SB_URL='https://winipnsdloipznihnqkn.supabase.co';
const SB_KEY='sb_publishable_VY_gNXBVWPWHX2LEOtlwtw_46Asr75t'; // clé publique (les règles RLS protègent les données)
const sb = window.supabase ? window.supabase.createClient(SB_URL, SB_KEY) : null;
let user=null, profile=null, authMode='login', authMsg='', afterLogin=null;
const COUNTS={};
const cnt=(kind,id)=>COUNTS[kind+':'+id]||0;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadCounts(){
  if(!sb) return; const {data,error}=await sb.rpc('public_counts'); if(error) return;
  for(const k in COUNTS) delete COUNTS[k];
  (data||[]).forEach(r=>{ COUNTS[r.kind+':'+r.item_id]=Number(r.total); });
}
function resetUserState(){ S.saved=[]; S.clubs=[]; S.events=[]; S.tests=[]; S.votes=[]; S.reacts={}; profile=null; }
async function loadUserItems(){
  resetUserState(); if(!sb||!user) return;
  const [{data:items},{data:prof}] = await Promise.all([
    sb.from('user_items').select('kind,item_id'),
    sb.from('profiles').select('first_name').eq('id',user.id).maybeSingle()
  ]);
  profile=prof||null;
  (items||[]).forEach(({kind,item_id})=>{
    if(kind==='saved') S.saved.push(item_id);
    else if(kind==='club') S.clubs.push(item_id);
    else if(kind==='event') S.events.push(item_id);
    else if(kind==='test') S.tests.push(item_id);
    else if(kind==='tip') S.tests.push('tip-'+item_id);
    else if(kind==='vote') S.votes.push(item_id);
    else if(kind==='react'){ const [id,i]=item_id.split(':'); (S.reacts[id]=S.reacts[id]||[]).push(+i); }
    else if(kind==='visit' && !S.visited.includes(item_id)) S.visited.push(item_id);
  });
  save('visited');
  const have=new Set((items||[]).filter(r=>r.kind==='visit').map(r=>r.item_id));
  const missing=S.visited.filter(v=>!have.has(v)).map(v=>({kind:'visit',item_id:v}));
  if(missing.length) sb.from('user_items').insert(missing).then(()=>{});
}
function needAccount(msg){ toast(msg||'Crée ton compte (ou connecte-toi) pour ça 💚'); authMode='signup'; authMsg=''; afterLogin=location.hash.slice(1)||'home'; go('connexion'); }
// Enregistre une action (favori, club, événement…) : l'écran est mis à jour tout de suite, le serveur suit
async function toggleRemote(kind,itemId,isOn){
  COUNTS[kind+':'+itemId]=Math.max(0,cnt(kind,itemId)+(isOn?1:-1));
  const {error} = isOn
    ? await sb.from('user_items').insert({kind,item_id:itemId})
    : await sb.from('user_items').delete().match({user_id:user.id,kind,item_id:itemId});
  if(error && error.code!=='23505'){ toast('Oups, ça n’a pas été enregistré. Réessaie.'); await loadUserItems(); await loadCounts(); rerenderKeepScroll(); return false; }
  return true;
}
async function handleAuth(fd){
  const email=(fd.get('email')||'').trim().toLowerCase(), password=fd.get('password')||'';
  const back=location.origin+location.pathname;
  if(authMode==='reset'){
    const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:back});
    authMsg = error ? 'Impossible d’envoyer le lien pour le moment. Réessaie dans quelques minutes.' : 'Si un compte existe avec cet email, tu vas recevoir un lien pour choisir un nouveau mot de passe.';
    rerenderKeepScroll(); return;
  }
  if(authMode==='signup'){
    if(password.length<8){ authMsg='Ton mot de passe doit faire au moins 8 caractères.'; rerenderKeepScroll(); return; }
    const {data,error}=await sb.auth.signUp({email,password,options:{data:{first_name:(fd.get('first_name')||'').trim()},emailRedirectTo:back}});
    if(error){
      authMsg = /registered|already/i.test(error.message) ? 'Un compte existe déjà avec cet email. Connecte-toi !'
        : /rate|limit|security purposes/i.test(error.message) ? 'Trop de tentatives pour le moment, réessaie dans quelques minutes.'
        : 'Inscription impossible : vérifie ton email et ton mot de passe.';
      rerenderKeepScroll(); return;
    }
    if(!data.session){ authMode='login'; authMsg='Presque fini ! Clique sur le lien reçu par email pour confirmer ton compte, puis connecte-toi.'; rerenderKeepScroll(); }
    return;
  }
  const {error}=await sb.auth.signInWithPassword({email,password});
  if(error){ authMsg = /confirm/i.test(error.message) ? 'Confirme d’abord ton email grâce au lien reçu.' : 'Email ou mot de passe incorrect.'; rerenderKeepScroll(); }
}

let filters = {time:'all', fmt:'all'};
// ---------- Thème (sombre par défaut, clair au choix, mémorisé) ----------
let theme = store.get('theme','dark');
const SUN = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>';
const MOON = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"/></svg>';
function applyTheme(){
  document.documentElement.dataset.theme = theme;
  const m=document.querySelector('meta[name="theme-color"]'); if(m) m.content = theme==='light' ? '#f6f0dc' : '#211519';
}
const themeBtn = () => `<button class="icon-btn theme-btn" data-act="theme" aria-label="${theme==='light'?'Passer en mode sombre':'Passer en mode clair'}" title="${theme==='light'?'Mode sombre':'Mode clair'}">${theme==='light'?MOON:SUN}</button>`;
let mood = {step:1, rubric:null, time:null};
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Utilitaires ----------
const $ = (s,el=document)=>el.querySelector(s);
const season = () => { const m=new Date().getMonth()+1; return m>=3&&m<=5?'Printemps':m>=6&&m<=8?'Été':m>=9&&m<=11?'Automne':'Hiver'; };
const hello = () => { const h=new Date().getHours(); return h<5?'Encore debout':h<18?'Bonjour':'Bonsoir'; };
function toast(msg){const t=$('.toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),2400)}
const ARROW = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const PLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';
const PAUSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4.5" width="4" height="15" rx="1"/><rect x="14" y="4.5" width="4" height="15" rx="1"/></svg>';

// ---------- Gabarits communs ----------
function header(active){
  return `<header class="topbar"><div class="container inner">
    <a class="brand" href="#home" data-go="home" aria-label="Blooe Society — accueil"><img src="assets/wordmark.png" alt="Blooe Society"></a>
    <nav class="nav" aria-label="Rubriques">${ORDER.map(k=>`<a href="#${k}" data-go="${k}" class="${active===k?'active':''}" style="--c:${R[k].c}">${R[k].label}</a>`).join('')}
      <a href="#clubs" data-go="clubs" class="clubs-link ${active==='clubs'?'active':''}">Les clubs</a></nav>
    <div class="tools">
      <div class="search"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="q" type="search" placeholder="Rechercher un article, un sujet…" autocomplete="off" aria-label="Rechercher"><div class="results" id="results"></div></div>
      ${themeBtn()}
      <button class="icon-btn" data-go="compte" aria-label="Mon espace"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg></button>
      ${user?`<button class="join" data-go="compte">Mon espace ${ARROW}</button>`:`<button class="join" data-go="connexion">Rejoindre la communauté ${ARROW}</button>`}
      <button class="icon-btn burger" data-act="menu" aria-label="Menu"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg></button>
    </div></div></header>`;
}
function footer(){
  return `<footer class="container footer"><span class="brand"><img src="assets/wordmark.png" alt="Blooe Society"></span>
    <div class="links"><button data-go="clubs">Les clubs</button><button data-go="labo">Le Labo</button><button data-act="letter">La Lettre</button><button data-act="soon">Nous contacter</button><button data-act="soon">Mentions légales</button></div>
    <div class="socials">${[['IG','#5c1219'],['TT','#1e3d2b'],['YT','#4a1a40'],['P','#3e2260'],['SP','#34421f']].map(([t,c])=>`<span style="background:${c};border:1px solid rgba(245,239,198,.15)">${t}</span>`).join('')}</div></footer>`;
}
function card(it,i=0){
  const k=it.r, prod=it.f==='produit';
  const pos=`--x1:${-60+((i*37)%80)}px;--y1:${-80+((i*23)%50)}px;--x2:${-50+((i*41)%60)}px;--y2:${-70+((i*29)%50)}px`;
  return `<article class="card" style="${vars(k)};--i:${i}">
    <button data-item="${it.id}" style="text-align:left;display:flex;flex-direction:column;flex:1;width:100%">
    <div class="thumb" style="${pos};width:100%"><span class="fmt">${FMT[it.f]}</span>${it.d?`<span class="dur">${it.d} min</span>`:''}
      <img src="${ic(k)}" alt="">${['video','podcast','ugc'].includes(it.f)?`<span class="play">${PLAY}</span>`:''}</div>
    <div class="body"><div class="meta">${it.n?'<span class="new">NOUVEAU</span>':''}<span>${R[k].label}</span>${prod?'':`· <span class="who">${it.a}</span>${AUTH[it.a]}`}</div>
      <h3>${it.t}</h3><p>${it.x}</p>${prod?`<div class="price">${it.price}</div>`:''}</div></button>
    ${prod?`<div style="padding:0 16px 16px"><button class="buy" style="width:100%" data-act="cart" data-id="${it.id}">Ajouter au panier</button></div>`:''}
  </article>`;
}
function eventRow(e,light){
  const on=S.events.includes(e.id), c=CLUBS.find(c=>c.id===e.club), left=Math.max(0,e.cap-cnt('event',e.id)), full=!on&&left===0;
  return `<div class="event"><div class="date"><b>${e.day}</b><small>${e.mon}</small></div>
    <div><h4>${e.t}</h4><p>${c.name} · ${e.where} · ${left} place${left>1?'s':''} restante${left>1?'s':''}</p></div>
    <button class="reg ${on?'on':''}" data-act="event" data-id="${e.id}" ${full?'disabled':''}>${on?'Inscrite ✓':full?'Complet':'Je m’inscris'}</button></div>`;
}

// ---------- Accueil ----------
function doors(){
  return `<div class="doors">${ORDER.map(k=>{
    const items=I.filter(i=>i.r===k), fresh=items.filter(i=>i.n), top=fresh[0]||items[0], seen=S.visited.includes(k);
    return `<a class="door" href="#${k}" data-go="${k}" style="${vars(k)}">
      ${!seen&&fresh.length?`<span class="badge"><i></i>${fresh.length} nouveau${fresh.length>1?'x':''}</span>`:''}${seen?'<span class="seen" title="Porte déjà poussée">✓</span>':''}
      <img class="ic" src="${ic(k)}" alt=""><h3>${R[k].label}</h3>
      <span class="arrow">${ARROW}<span>Entrer</span></span>
      <div class="swap"><div class="desc">${R[k].desc}</div><div class="peek">À la une<b>${top.t}</b></div></div></a>`}).join('')}</div>
    <div class="passport"><span class="stamps">${ORDER.map(k=>`<i class="${S.visited.includes(k)?'on':''}" style="--c:${R[k].c}"></i>`).join('')}</span>
      <span>${S.visited.length===6?'Tu as poussé toutes les portes de la maison 💚':`Tu as poussé <b>${S.visited.length}</b> porte${S.visited.length>1?'s':''} sur 6`}</span></div>`;
}
function moodBlock(){
  let bubble, body;
  if(mood.step===1){
    bubble=`${hello()} ! Tu es venue chercher quoi aujourd’hui ?`;
    body=`<div class="mood-options mood-step">${ORDER.map(k=>`<button class="mood-opt" style="${vars(k)}" data-act="mood-r" data-k="${k}"><img src="${ic(k)}" alt=""><span>${R[k].verb}<small>${R[k].hint}</small></span></button>`).join('')}</div>`;
  } else if(mood.step===2){
    const r=R[mood.rubric], opts=mood.rubric==='shop'?BUDGET.slice(1):TIME.slice(1);
    bubble=mood.rubric==='shop'?'Plutôt pour toi, ou pour offrir ?':`${r.verb}, très bon choix. Et tu as combien de temps ?`;
    body=`<div class="mood-options mood-step">${opts.map(([v,l,s])=>`<button class="mood-opt" style="${vars(mood.rubric)}" data-act="mood-t" data-v="${v}"><span>${l}<small>${s}</small></span></button>`).join('')}</div>
      <button class="mood-back" data-act="mood-back">← Changer d’humeur</button>`;
  } else {
    const k=mood.rubric, ok=it=>k==='shop'?budgetOk(it,mood.time):timeOk(it,mood.time);
    let picks=I.filter(i=>i.r===k&&ok(i)).slice(0,2);
    if(picks.length<2) picks=picks.concat(I.filter(i=>i.r===k&&!picks.includes(i)).slice(0,2-picks.length));
    const other=I.filter(i=>i.r!==k&&i.r!=='shop'&&(k==='shop'||timeOk(i,mood.time)));
    const extra=other[(new Date().getDate()+ORDER.indexOf(k))%other.length];
    bubble='Voilà ce que je te propose. La dernière, c’est pour sortir de ta zone de confort 😉';
    body=`<div class="mood-results mood-step">${[...picks,extra].map(card).join('')}</div>
      <div class="mood-cta"><button class="primary" data-go="${k}" data-preset="${mood.time}" style="background:${R[k].c}">Entrer dans ${R[k].label} ${ARROW}</button><button class="mood-back" data-act="mood-reset">Recommencer</button></div>`;
  }
  return `<div class="bubble">${bubble}</div>${body}`;
}
function home(){
  const feed=I.filter(i=>filters.fmt==='all'||i.f===filters.fmt).sort((a,b)=>b.n-a.n).slice(0,8);
  return `${header('home')}<main>
  <section class="container hero"><div class="window"><img src="assets/logo.png" alt="Blooe Society — l’ourson vert endormi sur le logo"></div></section>
  <section class="container">${doors()}</section>
  <section class="container"><div class="mood" id="mood"><img class="bear" src="assets/bear.png" alt="">
    <div><div class="eyebrow" style="margin-bottom:8px">Entrée libre</div><div id="mood-body">${moodBlock()}</div></div></div></section>
  <section class="container section"><div class="section-head"><div><div class="eyebrow">La sélection du moment</div><h2>En ce moment chez Blooe</h2><p class="lede">Des articles, des vidéos, des conversations et un peu de nous deux.</p></div>
    <div class="chips">${[['all','Tout'],['article','Articles'],['video','Vidéos'],['podcast','Podcasts'],['ugc','UGC']].map(([v,l])=>`<button class="chip ${filters.fmt===v?'on':''}" data-act="feed" data-v="${v}">${l}</button>`).join('')}</div></div>
    <div class="grid" id="feed">${feed.map(card).join('')}</div></section>
  <section class="container"><div class="band"><div><div class="eyebrow" style="color:var(--gold)">Les clubs Blooe</div><h2 class="h2">Lire, créer, se retrouver. Pour de vrai.</h2>
    <p class="lede">Rejoins un club près de chez toi ou en ligne, inscris-toi à ses événements, ou lance le tien. Tu animes déjà un club de femmes ? On a pensé à toi.</p>
    <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap"><button class="primary" data-go="clubs">Découvrir les clubs ${ARROW}</button><button class="ghost" data-go="clubs" data-anchor="partner">Je suis organisatrice</button></div></div>
    <div class="events">${EVENTS.slice(0,3).map(e=>eventRow(e)).join('')}</div></div></section>
  <section class="container duo">${letterPanel()}${laboPanel(3)}</section></main>${footer()}`;
}
function letterPanel(){
  return `<div class="panel pink" id="letter"><div class="eyebrow">La Lettre</div><h2 class="h2">Une lettre d’amie, chaque dimanche.</h2>
    <p class="lede">Nos coups de cœur, les événements des clubs, et en avant-première ce qu’on prépare.</p>
    <form class="email" data-form="letter" id="letter-form"><input type="email" name="email" placeholder="Ton email" required aria-label="Ton email" autocomplete="email"><button>Je m’inscris</button></form>
    <label class="check"><input type="checkbox" name="labo" form="letter-form" checked> Je veux aussi tester les nouveautés en avant-première (Le Labo)</label></div>`;
}
function laboPanel(n){
  return `<div class="panel"><div class="eyebrow">Le Labo · avant-premières</div><h2 class="h2">Teste avant tout le monde.</h2>
    <p class="lede" style="margin-bottom:8px">Ce qu’on lance, tu l’essaies en premier. Ton avis décide de la suite.</p>
    ${LABO.slice(0,n).map(laboRow).join('')}${n<LABO.length?`<button class="link" data-go="labo" style="margin-top:12px">Voir tout le Labo →</button>`:''}</div>`;
}
function laboRow(l){
  const on=l.kind==='vote'?S.votes.includes(l.id):S.tests.includes(l.id);
  return `<div class="test"><div><span class="status">${l.s}</span><br><b>${l.t}</b><small>${l.d}</small></div>
    <button class="mini ${on?'on':''}" data-act="${l.kind}" data-id="${l.id}">${l.kind==='vote'?`${on?'♥':'♡'} ${cnt('vote',l.id)}`:(on?'Inscrite ✓':'Je veux tester')}</button></div>`;
}

// ---------- Page rubrique ----------
function spotlight(k){
  const items=I.filter(i=>i.r===k);
  if(k==='note') return `<div class="spot"><div><div class="eyebrow">${season()} ${new Date().getFullYear()} · la note en cours</div>
      <p class="quote">« Cette saison, on apprend à ralentir sans s’arrêter. »</p><p class="lede">Chaque saison, une lettre qui donne le ton de tout ce qu’on publie.</p>
      <button class="primary" style="margin-top:16px;background:${R.note.c}" data-item="n1">Lire la note de saison ${ARROW}</button></div>
    <div class="grid" style="grid-template-columns:1fr 1fr">${items.slice(1,3).map(card).join('')}</div></div>`;
  if(k==='bibliotheque'){
    const sp=[['Pachinko','#7d2530','b2'],['Homegoing','#2d5a3f','b3'],['Normal People','#5b3889','b4'],['Tomorrow, and Tomorrow…','#6d4637','b5'],['5 romans d’automne','#6c2c5e','b1'],['Notre méthode','#4f612d','b6']];
    return `<div class="spot"><div><div class="eyebrow">L’étagère</div><p class="quote">Tire un livre de l’étagère.</p>
      <p class="lede">Chaque fiche : thèmes, ambiance, pour qui, et des questions prêtes pour ton club lecture.</p>
      <button class="ghost" style="margin-top:16px" data-go="clubs">Le livre du mois des clubs →</button></div>
      <div class="shelf">${sp.map(([t,c,id],i)=>`<button class="spine" style="background:${c};height:${150+((i*37)%70)}px" data-item="${id}">${t}</button>`).join('')}</div></div>`;
  }
  if(k==='cabinet') return `<div class="spot"><div><div class="eyebrow">En écoute</div><p class="quote">Lance un épisode, continue ta visite.</p>
      <p class="lede">Le lecteur te suit pendant que tu explores les autres pièces de la maison.</p></div>
    <div>${items.filter(i=>i.f==='podcast').slice(0,3).map(e=>`<button class="ep" style="${vars('cabinet')}" data-act="play" data-id="${e.id}"><span class="pbtn">${PLAY}</span><span><b>${e.t}</b><small>${e.d} min · ${AUTH[e.a]}</small></span></button>`).join('')}</div></div>`;
  if(k==='tips'){ const t=items[(new Date().getDate())%items.length], on=S.tests.includes('tip-'+t.id);
    return `<div class="spot"><div><div class="eyebrow">Le tip du jour</div><p class="quote">Un seul tip. Aujourd’hui. C’est tout.</p><p class="lede">Coche-le quand tu l’as essayé : on garde la trace dans ton espace.</p></div>
      <div class="tipday"><div class="meta">${FMT[t.f]} · ${t.d} min</div><h3 class="serif" style="font-size:26px;margin:8px 0">${t.t}</h3><p class="lede">${t.x}</p>
      <button class="try ${on?'on':''}" data-act="try" data-id="${t.id}">${on?'Essayé ✓':'Je l’essaie aujourd’hui'}</button></div></div>`;}
  if(k==='watching') return `<div class="spot" style="grid-template-columns:1.3fr 1fr"><button class="screen" data-item="w1"><span class="pbig">${PLAY}</span><span class="cap">Vlog : un week-end à Paris</span></button>
    <div><div class="eyebrow">À l’affiche</div><p class="quote">Ce soir, on regarde quoi ?</p><p class="lede">Nos vidéos, nos UGC, et le film du ciné-club du mois.</p><button class="ghost" style="margin-top:16px" data-go="clubs">Le ciné-club →</button></div></div>`;
  if(k==='shop') return `<div class="spot"><div><div class="eyebrow">Drop en avant-première</div><p class="quote">La box de saison arrive.</p>
    <p class="lede">Les membres du Labo la reçoivent avant tout le monde et nous aident à la peaufiner.</p>
    <button class="primary" style="margin-top:16px" data-go="labo">Je veux la tester ${ARROW}</button></div>
    <div class="grid" style="grid-template-columns:1fr 1fr">${items.filter(i=>i.n).map(card).join('')}</div></div>`;
  return '';
}
function rubric(k){
  const r=R[k], shop=k==='shop', entry=shop?BUDGET:TIME, cur=filters.time;
  const fmts=['all',...new Set(I.filter(i=>i.r===k).map(i=>i.f))];
  const list=I.filter(i=>i.r===k&&(shop?budgetOk(i,cur):timeOk(i,cur))&&(filters.fmt==='all'||i.f===filters.fmt));
  const next=ORDER[(ORDER.indexOf(k)+1)%ORDER.length];
  return `${header(k)}<main>
  <section class="r-hero ${r.fg?'dark-fg':''}" style="${vars(k)}"><div class="halo"></div><div class="container inner">
    <div class="anim"><div class="crumb"><a href="#home" data-go="home">Blooe Society</a> / ${r.label}</div>
      <h1>${r.label}</h1><p class="d">${r.desc}</p><p class="prompt">${r.prompt}</p>
      <div class="entry-label">${shop?'Je cherche…':'J’ai…'}</div>
      <div class="entry">${entry.map(([v,l,s])=>`<button class="${cur===v?'on':''}" data-act="time" data-v="${v}">${l}${s?`<small>${s}</small>`:''}</button>`).join('')}</div></div>
    <img class="big-ic" src="${ic(k)}" alt=""></div></section>
  <div class="container"><div class="switcher" aria-label="Changer de pièce">${ORDER.map(o=>`<button class="${o===k?'cur':''}" style="${vars(o)}" data-go="${o}"><img src="${ic(o)}" alt="">${R[o].label}</button>`).join('')}
    <button data-go="clubs" style="--c:var(--bg-3)"><span style="padding-left:8px">Les clubs</span></button></div>
  <div style="height:26px"></div>${spotlight(k)}
  <div class="toolbar"><div class="chips">${fmts.map(f=>`<button class="chip ${filters.fmt===f?'on':''}" data-act="fmt" data-v="${f}">${f==='all'?'Tous les formats':FMT[f]}</button>`).join('')}</div>
    <span class="count">${list.length} contenu${list.length>1?'s':''}${cur!=='all'?` · ${entry.find(e=>e[0]===cur)[1]}`:''}</span></div>
  <div class="grid">${list.length?list.map(card).join(''):`</div><div class="empty-state">Rien pour ce créneau… pour l’instant. <button class="link" data-act="time" data-v="all">Voir toutes les durées</button>`}</div>
  <button class="next" style="${vars(next)}" data-go="${next}"><img src="${ic(next)}" alt=""><div><div class="eyebrow">Porte suivante</div><h3>${R[next].label}</h3><div>${R[next].desc}</div></div><span class="go">→</span></button>
  </div></main>${footer()}`;
}

// ---------- Clubs ----------
function clubs(){
  return `${header('clubs')}<main>
  <section class="green-hero"><div class="container page-hero hero-split"><div class="anim"><div class="eyebrow" style="color:var(--gold)">Les clubs Blooe</div>
    <h1>Lire, créer, se retrouver.</h1><p>Des clubs de femmes curieuses, en ligne ou près de chez toi. Rejoins-en un, inscris-toi à leurs événements, ou lance le tien.</p>
    <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="primary" href="#clublist" data-act="scroll" data-to="clublist">Trouver mon club ${ARROW}</a><button class="ghost" data-act="create">Créer un club</button></div></div>
    <div class="collage">${['bibliotheque','note','tips','watching'].map((k,i)=>`<img src="${ic(k)}" alt="" style="--c:${R[k].c};left:${[10,45,5,50][i]}%;top:${[5,22,58,68][i]}%;animation-delay:${i*.7}s">`).join('')}</div></div></section>
  <section class="container section"><div class="how">
    <div><b>1</b><h4>Choisis ton club</h4><p>Lecture, créa, bien-être, entrepreneuriat, sorties : en ligne ou dans ta ville.</p></div>
    <div><b>2</b><h4>Inscris-toi aux événements</h4><p>En un clic depuis ton espace. Tu reçois le rappel et le contenu Blooe pour préparer.</p></div>
    <div><b>3</b><h4>Partage et crée</h4><p>Tes avis, tes photos, tes UGC alimentent le blog. Les meilleures contributions sont mises en avant.</p></div></div></section>
  <section class="container section" id="clublist" style="padding-top:0"><div class="section-head"><div><div class="eyebrow">Clubs</div><h2>Trouve ta tribu</h2><p class="lede">Clubs d’exemple pour le prototype, à remplacer par vos vrais clubs partenaires.</p></div>
    <div class="chips" id="club-chips">${['Tous','Lecture','Créa','Bien-être','Entrepreneuriat','Sorties'].map((t,i)=>`<button class="chip ${i?'':'on'}" data-act="club-f" data-v="${t}">${t}</button>`).join('')}</div></div>
    <div class="clubs" id="club-grid">${clubCards('Tous')}</div></section>
  <section class="container section light" style="padding-top:0"><div class="section-head"><div><div class="eyebrow">Agenda</div><h2>Les prochains rendez-vous</h2><p class="lede">Événements d’exemple, à remplacer par ceux de vos clubs.</p></div></div>
    <div class="events">${EVENTS.map(e=>eventRow(e,true)).join('')}</div></section>
  <section class="container" id="partner"><div class="band" style="grid-template-columns:1.1fr .9fr"><div>
    <div class="eyebrow" style="color:var(--gold)">Vous animez déjà un club de femmes ?</div><h2 class="h2">Vous animez. On fournit la matière et la vitrine.</h2>
    <p class="pitch">Votre club garde son identité. Blooe Society devient sa maison en ligne : la page où l’on s’inscrit à vos événements, et la source de contenus pour les animer.</p>
    <div class="offer">
      <div><h4>Une page club, clé en main</h4><p>Présentation, agenda, inscriptions en un clic, liste des membres. Plus de formulaires éparpillés.</p></div>
      <div><h4>Le kit d’animation du mois</h4><p>Le livre du mois et ses questions (La bibliothèque), un sujet de débat (Le cabinet), un atelier pratique (Notes &amp; tips).</p></div>
      <div><h4>De la visibilité</h4><p>Vos événements dans La Lettre, sur l’accueil et dans nos contenus.</p></div>
      <div><h4>L’avant-première pour vos membres</h4><p>Accès prioritaire au Labo, aux box et aux drops du shop.</p></div></div></div>
    <form class="form" data-form="partner" style="background:rgba(255,255,255,.06);padding:22px;border-radius:24px;align-self:start">
      <h3 class="serif" style="margin:0 0 4px;font-size:26px">Devenir club partenaire</h3><p class="note-small" style="margin:0 0 6px">Gratuit pendant la phase de lancement.</p>
      <input class="field" name="club_name" placeholder="Nom du club" maxlength="120" required><div class="two"><input class="field" name="city" placeholder="Ville ou « en ligne »" maxlength="120" required><input class="field" name="members" placeholder="Nombre de membres" inputmode="numeric"></div>
      <select class="field" name="club_type"><option>Type de club</option><option>Lecture</option><option>Entrepreneuriat / réseau</option><option>Bien-être / sport</option><option>Créatif</option><option>Sorties / culture</option><option>Autre</option></select>
      <input class="field" type="email" name="email" placeholder="Email de l’organisatrice" autocomplete="email" required>
      <button class="primary" style="justify-content:center">Envoyer ma demande ${ARROW}</button>
      <p class="note-small" style="margin:0">On revient vers toi par email.</p></form></div></section>
  </main>${footer()}`;
}
function clubCards(f){
  return CLUBS.filter(c=>f==='Tous'||c.theme===f).map((c,i)=>{const on=S.clubs.includes(c.id);
    return `<article class="club" style="${vars(c.r)};--i:${i}"><div class="top"><span class="tag">${c.theme}</span><img src="${ic(c.r)}" alt=""></div>
    <div class="b"><h3>${c.name}</h3><p>${c.where}</p><p>${c.d}</p>
    <div class="row"><span style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--muted)">${cnt('club',c.id)?`<span class="faces">${'<i></i>'.repeat(Math.min(4,cnt('club',c.id)))}</span>`:''}${cnt('club',c.id)?`${cnt('club',c.id)} membre${cnt('club',c.id)>1?'s':''}`:'Sois la première !'}</span>
    <button class="mini ${on?'on':''}" data-act="club" data-id="${c.id}">${on?'Membre ✓':'Rejoindre'}</button></div></div></article>`}).join('') || '<div class="empty-state">Pas encore de club ici. <button class="link" data-act="create">Lance le premier</button></div>';
}

// ---------- Labo ----------
function labo(){
  return `${header('labo')}<main><section class="container page-hero hero-split"><div class="anim"><div class="eyebrow">Le Labo</div><h1>Teste avant tout le monde.</h1>
    <p>Box, formats, outils : ce qu’on lance, les membres du Labo l’essaient en premier. Vote pour les idées que tu veux voir naître.</p></div>
    <img src="assets/bear.png" alt="" style="width:340px;justify-self:center;animation:float 6s ease-in-out infinite"></section>
  <section class="container duo">${laboPanel(LABO.length)}${letterPanel()}</section></main>${footer()}`;
}

// ---------- Mon espace ----------
let spaceTab='passeport';
function compte(){
  if(!user){ if(!authMsg) authMsg='Connecte-toi pour retrouver ton espace.'; return connexion(); }
  const savedItems=S.saved.map(byId).filter(Boolean), myClubs=CLUBS.filter(c=>S.clubs.includes(c.id)), myEv=EVENTS.filter(e=>S.events.includes(e.id));
  const tabs=[['passeport','Mon passeport'],['saved',`Mes favoris (${savedItems.length})`],['clubs',`Mes clubs (${myClubs.length})`],['events',`Mes événements (${myEv.length})`],['labo','Mes tests']];
  let body='';
  if(spaceTab==='passeport') body=`<div class="eyebrow">Mon passeport Blooe</div><h2 class="h2" style="margin-bottom:6px">${S.visited.length}/6 portes poussées</h2><p class="lede" style="margin-bottom:18px">Chaque pièce visitée ajoute un tampon. Toutes les portes ? Une surprise t’attend au shop.</p>
    <div class="stamps-big">${ORDER.map(k=>`<button class="stamp ${S.visited.includes(k)?'on':''}" style="${vars(k)}" data-go="${k}"><img src="${ic(k)}" alt="">${R[k].label}</button>`).join('')}</div>`;
  if(spaceTab==='saved') body=savedItems.length?`<div class="grid three">${savedItems.map(card).join('')}</div>`:`<div class="empty-state">Aucun favori pour l’instant. Ouvre un contenu et touche ♡ pour le garder ici.</div>`;
  if(spaceTab==='clubs') body=myClubs.length?`<div class="clubs">${clubCards('Tous').split('</article>').filter(h=>myClubs.some(c=>h.includes(`data-id="${c.id}"`))).map(h=>h+'</article>').join('')}</div>`:`<div class="empty-state">Tu n’as pas encore rejoint de club. <button class="link" data-go="clubs">Découvrir les clubs</button></div>`;
  if(spaceTab==='events') body=myEv.length?`<div class="events light">${myEv.map(e=>eventRow(e,true)).join('')}</div>`:`<div class="empty-state">Aucun événement. <button class="link" data-go="clubs">Voir l’agenda</button></div>`;
  if(spaceTab==='labo') body=`<div class="panel">${LABO.map(laboRow).join('')}</div>`;
  return `${header('compte')}<main class="container space"><aside class="side">${tabs.map(([v,l])=>`<button class="${spaceTab===v?'on':''}" data-act="tab" data-v="${v}">${l}</button>`).join('')}<button data-act="logout">Se déconnecter</button></aside>
    <section class="anim"><div style="display:flex;gap:16px;align-items:center;margin-bottom:26px"><img src="assets/bear.png" alt="" style="width:110px;height:auto"><div><div class="eyebrow">Bienvenue chez toi${profile?.first_name?', '+esc(profile.first_name):''}</div><h1 class="serif" style="margin:4px 0;font-weight:500;font-size:40px">Mon espace</h1><p class="note-small" style="margin:0">${esc(user.email)}</p></div></div>${body}</section></main>${footer()}`;
}
function connexion(){
  if(user) return compte();
  const m=authMode;
  const title = m==='signup'?'Rejoins la communauté.': m==='reset'?'Mot de passe oublié ?':'Bon retour à la maison.';
  const lede = m==='signup'?'Crée ton compte pour garder tes favoris, rejoindre des clubs, t’inscrire aux événements et tester en avant-première.'
    : m==='reset'?'Indique ton email : on t’envoie un lien pour choisir un nouveau mot de passe.'
    : 'Tes favoris, tes clubs, tes événements et tes avant-premières au même endroit.';
  return `${header()}<main class="container"><form class="login anim" data-form="auth">
    <div class="window sm"><img src="assets/logo.png" alt="Blooe Society"></div>
    ${m!=='reset'?`<div class="auth-tabs"><button type="button" class="${m==='login'?'on':''}" data-act="authmode" data-v="login">Se connecter</button><button type="button" class="${m==='signup'?'on':''}" data-act="authmode" data-v="signup">Créer un compte</button></div>`:''}
    <h1>${title}</h1><p class="lede" style="margin:0 auto 16px">${lede}</p>
    ${authMsg?`<p class="auth-msg" role="status">${esc(authMsg)}</p>`:''}
    ${m==='signup'?`<input class="field" name="first_name" placeholder="Ton prénom" autocomplete="given-name" maxlength="60" required>`:''}
    <input class="field" type="email" name="email" placeholder="Email" autocomplete="email" required>
    ${m!=='reset'?`<input class="field" type="password" name="password" placeholder="Mot de passe${m==='signup'?' (8 caractères minimum)':''}" autocomplete="${m==='signup'?'new-password':'current-password'}" ${m==='signup'?'minlength="8"':''} required>`:''}
    <button class="primary">${m==='signup'?'Créer mon compte':m==='reset'?'Recevoir le lien':'Entrer dans la maison'} ${ARROW}</button>
    ${m==='login'?`<button type="button" class="link" style="margin-top:16px" data-act="authmode" data-v="reset">Mot de passe oublié ?</button>`:''}
    ${m==='reset'?`<button type="button" class="link" style="margin-top:16px" data-act="authmode" data-v="login">← Retour à la connexion</button>`:''}
    ${m==='signup'?`<p class="note-small" style="margin:14px 0 0">On conserve ton prénom et ton email uniquement pour faire fonctionner ton espace.</p>`:''}
  </form></main>${footer()}`;
}

// ---------- Fiche contenu ----------
function openSheet(id){
  const it=byId(id); if(!it) return; const k=it.r, on=S.saved.includes(id), mine=S.reacts[id]||[];
  const rel=I.filter(i=>i.r===k&&i.id!==id).slice(0,2);
  $('.sheet').setAttribute('style',vars(k));
  $('.sheet').innerHTML=`<div class="head"><button class="x" data-act="close" aria-label="Fermer">×</button><div class="eyebrow">${R[k].label} · ${FMT[it.f]}${it.d?` · ${it.d} min`:''}</div>
    <img src="${ic(k)}" alt=""><h2>${it.t}</h2></div>
    <div class="content"><div class="meta">${it.f==='produit'?`<b style="font-size:18px;color:var(--ink)">${it.price}</b>`:`<span class="who">${it.a}</span> Signé ${AUTH[it.a]}`}</div>
    <p style="font-family:var(--serif);font-size:19px">${it.x}</p>
    <p class="lede">Ici viendra le contenu complet (texte, lecteur vidéo YouTube, épisode Spotify ou fiche produit). Le prototype montre la structure : lecture, réactions, partage au club.</p>
    <div class="reacts">${['☕','💚','✨'].map((e,i)=>`<button class="react ${mine.includes(i)?'on':''}" data-act="react" data-id="${id}" data-i="${i}">${e} ${cnt('react',id+':'+i)}</button>`).join('')}</div>
    <div class="actions">${it.f==='produit'?`<button class="primary" data-act="cart" data-id="${id}">Ajouter au panier</button>`:''}
      <button class="${on?'primary':'ghost'}" data-act="save" data-id="${id}">${on?'♥ Sauvegardé':'♡ Sauvegarder'}</button><button class="ghost" data-act="share">Proposer à mon club</button></div>
    <p class="note-small" style="margin-top:18px">Les commentaires arrivent bientôt. En attendant, réagis avec un emoji !</p>
    ${rel.length?`<h4 class="serif" style="font-size:20px;margin:28px 0 12px">Dans la même veine</h4><div class="grid" style="grid-template-columns:1fr 1fr">${rel.map(card).join('')}</div>`:''}</div>`;
  $('.sheet').scrollTop=0; $('.sheet').classList.add('open'); $('.scrim').classList.add('open');
}
function closeAll(){ $('.sheet').classList.remove('open'); $('.modal').classList.remove('open'); $('.mmenu').classList.remove('open'); $('.scrim').classList.remove('open'); }

// ---------- Transition « pousser la porte » ----------
function portal(el,k){
  return new Promise(res=>{
    if(reduce||!el) return res(false);
    const b=el.getBoundingClientRect(), r=R[k];
    const p=document.createElement('div'); p.className='portal';
    p.style.cssText=`left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px;border-radius:20px;background:radial-gradient(90% 120% at 20% 0%,${r.c2},${r.c} 60%)`;
    p.innerHTML=`<img src="${ic(k)}" alt="">`; document.body.appendChild(p);
    p.querySelector('img').animate([{transform:'scale(1)'},{transform:'scale(2.4) translateY(-6px)'}],{duration:620,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'});
    p.animate([{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px',borderRadius:'20px'},
               {left:'0px',top:'0px',width:innerWidth+'px',height:innerHeight+'px',borderRadius:'0px'}],
              {duration:620,easing:'cubic-bezier(.76,0,.24,1)',fill:'forwards'}).onfinish=()=>res(p);
  });
}
async function go(route,el,preset){
  closeAll();
  filters={time:preset||'all',fmt:'all'};
  const p = R[route] ? await portal(el,route) : null;
  if(location.hash==='#'+route) render(); else location.hash=route;
  if(p){ setTimeout(()=>{ p.animate([{opacity:1},{opacity:0}],{duration:420,fill:'forwards'}).onfinish=()=>p.remove(); },80); }
}

// ---------- Rendu ----------
function render(){
  const route=location.hash.slice(1)||'home';
  const page = R[route]?rubric(route): route==='clubs'?clubs(): route==='labo'?labo(): route==='compte'?compte(): route==='connexion'?connexion(): home();
  if(R[route]&&!S.visited.includes(route)){ S.visited.push(route); save('visited'); if(user&&sb) sb.from('user_items').insert({kind:'visit',item_id:route}).then(()=>{}); }
  $('#app').innerHTML=page;
  window.scrollTo({top:0,behavior:'instant'});
  bindSearch();
  if(route==='clubs'&&pendingAnchor){ const t=document.getElementById(pendingAnchor); pendingAnchor=null; if(t) setTimeout(()=>t.scrollIntoView({behavior:reduce?'auto':'smooth'}),120); }
}
let pendingAnchor=null;
function rerenderKeepScroll(){ const y=scrollY; const route=location.hash.slice(1)||'home'; render(); window.scrollTo({top:y,behavior:'instant'}); }

// ---------- Recherche instantanée ----------
function bindSearch(){
  const q=$('#q'), box=$('#results'); if(!q) return; let hl=0, hits=[];
  const draw=()=>{
    const v=q.value.trim().toLowerCase(); if(!v){box.classList.remove('open');return}
    const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
    const nv=norm(v);
    const rub=ORDER.filter(k=>norm(R[k].label+' '+R[k].desc).includes(nv)).map(k=>({type:'r',k}));
    const its=I.filter(i=>norm(i.t+' '+i.x+' '+FMT[i.f]).includes(nv)).slice(0,6).map(i=>({type:'i',i}));
    const cl=CLUBS.filter(c=>norm(c.name+' '+c.theme+' '+c.where).includes(nv)).slice(0,2).map(c=>({type:'c',c}));
    hits=[...rub,...its,...cl]; hl=Math.min(hl,Math.max(hits.length-1,0));
    box.innerHTML=hits.length?hits.map((h,n)=>h.type==='r'?`<button class="${n===hl?'hl':''}" data-go="${h.k}"><span class="dot" style="background:${R[h.k].c}"></span><span><b>${R[h.k].label}</b><small>Rubrique</small></span></button>`
      : h.type==='c'?`<button class="${n===hl?'hl':''}" data-go="clubs"><span class="dot" style="background:${R[h.c.r].c}"></span><span>${h.c.name}<small>Club · ${h.c.where}</small></span></button>`
      : `<button class="${n===hl?'hl':''}" data-item="${h.i.id}"><span class="dot" style="background:${R[h.i.r].c}"></span><span>${h.i.t}<small>${R[h.i.r].label} · ${FMT[h.i.f]}</small></span></button>`).join('')
      :`<div class="empty">Rien trouvé pour « ${q.value} ». Essaie « lecture », « matcha » ou « club ».</div>`;
    box.classList.add('open');
  };
  q.addEventListener('input',()=>{hl=0;draw()});
  q.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){hl=Math.min(hl+1,hits.length-1);draw();e.preventDefault()}
    if(e.key==='ArrowUp'){hl=Math.max(hl-1,0);draw();e.preventDefault()}
    if(e.key==='Enter'){const b=box.querySelectorAll('button')[hl]; if(b) b.click()}
    if(e.key==='Escape'){q.value='';draw();q.blur()}
  });
  q.addEventListener('blur',()=>setTimeout(()=>box.classList.remove('open'),180));
}

// ---------- Actions ----------
let playing=null, prog=0, tick=null;
const ACT = {
  menu(){ $('.mmenu').innerHTML=`<div class="row"><span class="brand"><img src="assets/wordmark.png" alt="Blooe Society"></span><span style="display:flex;gap:8px">${themeBtn()}<button class="icon-btn" data-act="close" aria-label="Fermer">×</button></span></div>
      ${ORDER.map(k=>`<button class="mdoor" style="${vars(k)}" data-go="${k}"><img src="${ic(k)}" alt="">${R[k].label}</button>`).join('')}
      <button class="mdoor" style="--c:var(--bg-3)" data-go="clubs">Les clubs</button><button class="primary" data-go="${user?'compte':'connexion'}" style="justify-content:center;margin-top:6px">${user?'Mon espace':'Rejoindre la communauté'}</button>`;
    $('.mmenu').classList.add('open'); },
  close: closeAll,
  feed(b){ filters.fmt=b.dataset.v; const feed=I.filter(i=>filters.fmt==='all'||i.f===filters.fmt).sort((a,c)=>c.n-a.n).slice(0,8);
    $('#feed').innerHTML=feed.map(card).join(''); b.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b)); },
  time(b){ filters.time=b.dataset.v; rerenderKeepScroll(); },
  fmt(b){ filters.fmt=b.dataset.v; rerenderKeepScroll(); },
  'mood-r'(b){ mood={step:2,rubric:b.dataset.k,time:null}; $('#mood-body').innerHTML=moodBlock(); },
  'mood-t'(b){ mood.step=3; mood.time=b.dataset.v; $('#mood-body').innerHTML=moodBlock(); },
  'mood-back'(){ mood={step:1}; $('#mood-body').innerHTML=moodBlock(); },
  'mood-reset'(){ mood={step:1}; $('#mood-body').innerHTML=moodBlock(); },
  save(b){ if(!user){ closeAll(); return needAccount('Connecte-toi pour garder tes favoris ♥'); } const on=toggleIn('saved',b.dataset.id); toggleRemote('saved',b.dataset.id,on); toast(on?'Ajouté à tes favoris ♥':'Retiré de tes favoris'); openSheet(b.dataset.id); },
  react(b){ if(!user){ closeAll(); return needAccount('Connecte-toi pour réagir 💚'); } const id=b.dataset.id,i=+b.dataset.i; const a=S.reacts[id]||[]; const j=a.indexOf(i); j>-1?a.splice(j,1):a.push(i); S.reacts[id]=a; toggleRemote('react',id+':'+i,j===-1); openSheet(id); },
  share(){ toast(S.clubs.length?'Proposé à ton club 💚':'Rejoins un club pour lui proposer ce contenu'); },
  cart(){ toast('Le shop ouvre bientôt ✨ On te prévient dans La Lettre.'); },
  event(b){ if(!user) return needAccount('Connecte-toi pour t’inscrire à cet événement 💌'); const on=toggleIn('events',b.dataset.id); toggleRemote('event',b.dataset.id,on); toast(on?'Inscription confirmée 💌':'Inscription annulée'); rerenderKeepScroll(); },
  club(b){ if(!user) return needAccount('Connecte-toi pour rejoindre ce club 💚'); const on=toggleIn('clubs',b.dataset.id); toggleRemote('club',b.dataset.id,on); toast(on?'Bienvenue dans le club !':'Tu as quitté le club'); rerenderKeepScroll(); },
  'club-f'(b){ $('#club-grid').innerHTML=clubCards(b.dataset.v); b.parentNode.querySelectorAll('.chip').forEach(c=>c.classList.toggle('on',c===b)); },
  test(b){ if(!user) return needAccount('Connecte-toi pour devenir testeuse 🧪'); const on=toggleIn('tests',b.dataset.id); toggleRemote('test',b.dataset.id,on); toast(on?'Tu es sur la liste des testeuses 🧪':'Retirée de la liste'); rerenderKeepScroll(); },
  vote(b){ if(!user) return needAccount('Connecte-toi pour voter 💚'); const on=toggleIn('votes',b.dataset.id); toggleRemote('vote',b.dataset.id,on); rerenderKeepScroll(); },
  try(b){ if(!user) return needAccount('Connecte-toi pour garder la trace de tes tips ✓'); const on=toggleIn('tests','tip-'+b.dataset.id); toggleRemote('tip',b.dataset.id,on); toast(on?'Bravo ! On le note dans ton espace ✓':'Décoché'); rerenderKeepScroll(); },
  tab(b){ spaceTab=b.dataset.v; rerenderKeepScroll(); },
  play(b){
    const it=byId(b.dataset.id); const pl=$('.player');
    if(playing===it.id){ ACT.pp(); return; }
    playing=it.id; prog=0; pl.innerHTML=`<button class="pp" data-act="pp">${PAUSE}</button><div style="flex:1;min-width:0"><b class="serif" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${it.t}</b><small style="opacity:.7">Le cabinet · ${it.d} min</small><div class="bar"><i></i></div></div><button data-act="stop" style="color:var(--ink);font-size:20px" aria-label="Fermer le lecteur">×</button>`;
    pl.classList.add('show'); $('.toast').classList.add('up'); clearInterval(tick); tick=setInterval(()=>{prog=Math.min(100,prog+1.5); const i=$('.player .bar i'); if(i) i.style.width=prog+'%'},900);
  },
  pp(){ const btn=$('.player .pp'); if(tick){clearInterval(tick);tick=null;btn.innerHTML=PLAY}else{tick=setInterval(()=>{prog=Math.min(100,prog+1.5);$('.player .bar i').style.width=prog+'%'},900);btn.innerHTML=PAUSE} },
  stop(){ clearInterval(tick); tick=null; playing=null; $('.player').classList.remove('show'); $('.toast').classList.remove('up'); },
  create(){ $('.modal').innerHTML=`<h3>Lance ton club</h3><p class="lede" style="margin-bottom:14px">On t’accompagne : page club, kit d’animation et visibilité dans La Lettre.</p>
      <form class="form" data-form="club"><input class="field" name="name" placeholder="Nom de ton club" maxlength="120" required><select class="field" name="theme"><option>Lecture</option><option>Créa</option><option>Bien-être</option><option>Entrepreneuriat</option><option>Sorties</option></select>
      <div class="two"><input class="field" name="city" placeholder="Ville ou « en ligne »" maxlength="120" required><select class="field" name="frequency"><option>1 fois par mois</option><option>2 fois par mois</option><option>Chaque semaine</option></select></div>
      <textarea class="field" name="description" rows="3" maxlength="800" placeholder="En deux phrases, c’est quoi l’esprit du club ?"></textarea>
      <div style="display:flex;gap:10px"><button class="primary">Créer mon club ${ARROW}</button><button type="button" class="ghost" data-act="close">Annuler</button></div></form>`;
    $('.modal').classList.add('open'); $('.scrim').classList.add('open'); },
  letter(){ go('home').then(()=>setTimeout(()=>document.getElementById('letter')?.scrollIntoView({behavior:'smooth'}),100)); },
  scroll(b){ document.getElementById(b.dataset.to)?.scrollIntoView({behavior:reduce?'auto':'smooth'}); },
  soon(){ toast('Bientôt disponible'); },
  async logout(){ if(sb) await sb.auth.signOut(); toast('À bientôt 💚'); },
  authmode(b){ authMode=b.dataset.v; authMsg=''; rerenderKeepScroll(); },
  newpw(){ $('.modal').innerHTML=`<h3>Nouveau mot de passe</h3><p class="lede" style="margin-bottom:14px">Choisis ton nouveau mot de passe (8 caractères minimum).</p>
      <form class="form" data-form="newpw"><input class="field" type="password" name="password" minlength="8" autocomplete="new-password" placeholder="Nouveau mot de passe" required><button class="primary">Enregistrer ${ARROW}</button></form>`;
    $('.modal').classList.add('open'); $('.scrim').classList.add('open'); },
  theme(b){
    const swap=()=>{ theme = theme==='light'?'dark':'light'; store.set('theme',theme); applyTheme(); rerenderKeepScroll(); if($('.mmenu').classList.contains('open')) ACT.menu(); };
    if(reduce||!document.startViewTransition){ swap(); return; }
    const r=b.getBoundingClientRect(), x=r.left+r.width/2, y=r.top+r.height/2, rad=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    document.startViewTransition(swap).ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${rad}px at ${x}px ${y}px)`]},{duration:650,easing:'cubic-bezier(.76,0,.24,1)',pseudoElement:'::view-transition-new(root)'}));
  },
};

// ---------- Écouteurs globaux ----------
document.addEventListener('click',e=>{
  const g=e.target.closest('[data-go]');
  if(g){ e.preventDefault(); if(g.dataset.anchor) pendingAnchor=g.dataset.anchor; go(g.dataset.go,g,g.dataset.preset); return; }
  const it=e.target.closest('[data-item]'); if(it){ e.preventDefault(); openSheet(it.dataset.item); return; }
  const a=e.target.closest('[data-act]'); if(a&&ACT[a.dataset.act]){ e.preventDefault(); ACT[a.dataset.act](a,e); }
});
document.addEventListener('submit',async e=>{
  e.preventDefault();
  const form=e.target, f=form.dataset.form, fd=new FormData(form), btn=form.querySelector('button:not([type=button])');
  if(!sb){ toast('Connexion au serveur impossible pour le moment. Réessaie plus tard.'); return; }
  if(btn){ btn.disabled=true; btn.style.opacity=.6; }
  try{
    if(f==='letter'){
      const {error}=await sb.from('newsletter_subscribers').insert({email:(fd.get('email')||'').trim().toLowerCase(), wants_labo:fd.get('labo')==='on'});
      if(error&&error.code==='23505') toast('Tu es déjà inscrite à La Lettre 💌');
      else if(error) toast('Cet email ne semble pas valide.');
      else { toast('Bienvenue ! Ta première Lettre arrive dimanche 💌'); form.reset(); }
    }
    if(f==='partner'){
      const n=parseInt(fd.get('members'),10), type=fd.get('club_type');
      const {error}=await sb.from('partner_requests').insert({club_name:(fd.get('club_name')||'').trim(), city:(fd.get('city')||'').trim(),
        members:Number.isFinite(n)?n:null, club_type:type&&type!=='Type de club'?type:null, email:(fd.get('email')||'').trim().toLowerCase()});
      if(error) toast('Vérifie les champs (l’email surtout) et réessaie.'); else { toast('Merci ! On revient vers toi très vite 💚'); form.reset(); }
    }
    if(f==='club'){
      if(!user){ closeAll(); needAccount('Connecte-toi pour proposer ton club ✨'); return; }
      const {error}=await sb.from('club_proposals').insert({name:(fd.get('name')||'').trim(), theme:fd.get('theme'), city:(fd.get('city')||'').trim(),
        frequency:fd.get('frequency'), description:(fd.get('description')||'').trim()||null});
      if(error) toast('Oups, ta proposition n’est pas partie. Réessaie.'); else { closeAll(); toast('Merci ! On regarde ta proposition et on te recontacte ✨'); }
    }
    if(f==='auth') await handleAuth(fd);
    if(f==='newpw'){
      const {error}=await sb.auth.updateUser({password:fd.get('password')});
      if(error) toast('Choisis un mot de passe d’au moins 8 caractères.'); else { closeAll(); toast('Nouveau mot de passe enregistré ✓'); }
    }
  } finally { if(btn&&btn.isConnected){ btn.disabled=false; btn.style.opacity=''; } }
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') closeAll();
  if(e.key==='/'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){ const q=$('#q'); if(q&&q.offsetParent){e.preventDefault();q.focus()} }
});
document.addEventListener('scroll',()=>{ const t=$('.topbar'); if(t) t.classList.toggle('scrolled',scrollY>8); },{passive:true});
$('.scrim').addEventListener('click',closeAll);
window.addEventListener('hashchange',render);
applyTheme();
render();
if(sb){
  sb.auth.onAuthStateChange((event,session)=>{
    const prev=user?user.id:null; user=session?session.user:null;
    if(event==='PASSWORD_RECOVERY') setTimeout(()=>ACT.newpw(),300);
    if((user?user.id:null)!==prev){
      setTimeout(async()=>{
        await loadUserItems(); authMsg='';
        const route=location.hash.slice(1)||'home';
        if(user&&route==='connexion'){ const dest=afterLogin||'compte'; afterLogin=null; toast(`Bienvenue${profile&&profile.first_name?', '+profile.first_name:''} 💚`); go(dest); }
        else if(!user&&route==='compte') go('home');
        else rerenderKeepScroll();
      },0);
    }
  });
  loadCounts().then(()=>rerenderKeepScroll());
}
