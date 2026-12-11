'use strict';
const $=id=>document.getElementById(id), D=window.TRIP, names={B:'Křivoklátsko'};
const get=(k,f)=>{try{return localStorage.getItem(k)||f}catch{return f}},save=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const variant='B';let tab='home';
const stamp=t=>t?Date.parse('2026-12-12T'+t+':00+01:00'):null;
const now=()=>Date.now();
const duration=n=>{let m=Math.max(0,Math.ceil(n/60000));return (m>=60?Math.floor(m/60)+' h ':'')+m%60+' min'};
const plan=()=>D.common.concat(D.B);
const route=e=>e[3]+(e[4]?' → '+e[4]:'');
const time=t=>t||'—';
function status(e,n){let s=stamp(e[0]),f=stamp(e[1]);return s===null?'':n<s?'future':f!==null&&n>=f?'past':'current'}
function home(){let n=now();if(n<stamp('09:05')){$('home').innerHTML=preview();return;}if(n>=Date.parse('2026-12-13T00:00:00+01:00')){$('home').innerHTML='<h2>Výlet skončil</h2>'+preview();return;}let p=plan(),e=p.find(x=>status(x,n)==='current')||p.find(x=>status(x,n)==='future'),next=e?p.slice(p.indexOf(e)+1).find(x=>x[0]||x[2]==='Pěšky'):null;
let s=e&&stamp(e[0]),f=e&&stamp(e[1]),active=e&&status(e,n)==='current',pct=active&&f?Math.min(100,Math.max(0,(n-s)/(f-s)*100)):0;
$('home').innerHTML=(e?'<article class="panel hero"><div class="row"><span class="eyebrow">'+(active?'Právě probíhá':'Následuje')+'</span><span class="service">'+e[2]+'</span></div><div class="times"><div><div class="time">'+time(e[0])+'</div><strong>'+e[3]+'</strong></div><span>→</span><div><div class="time">'+time(e[1])+'</div><strong>'+ (e[4]||e[3])+'</strong></div></div><div class="progress"><i style="width:'+pct+'%"></i></div><h2>'+ (active?(f?'Do konce '+duration(f-n):'Bez pevného času'):'Za '+duration(s-n))+'</h2><small>'+ (e[5]||'Podle plánovaného jízdního řádu')+'</small></article>':'<article class="panel hero"><h1>Plánované spoje dokončeny</h1><p>Celý itinerář zůstává dostupný.</p></article>')+

(next?'<article class="panel"><div class="eyebrow">Následuje</div><h2>'+time(next[0])+' · '+next[2]+'</h2><small>'+route(next)+'</small></article>':'')}
const trains={"R 770":["R16","Berounka","České dráhy",null,"0-6","4-13","Praha hl. n.|10:05|P\nPraha-Smíchov|10:13/10:15|0\nBeroun|10:50/10:52|4\nZdice|10:59/11:00|5\nHořovice|11:07/11:08|6,035\nKařez|11:15/11:16|7,048\nRokycany|11:26/11:27|9,042\nPlzeň hl. n.|11:37/11:40|001\nPlzeň zast.|11:42/11:43|001\nDobřany|11:54/11:55|081\nChlumčany u Dobřan|11:59/12:00|081,082\nPřeštice|12:05/12:06|082\nŠvihov u Klatov|12:17/12:18|083\nKlatovy|12:27|084"],"Os 8911":["P1","","ARRIVA vlaky",null,"","0-15","Plzeň-Jižní Předměstí|12:03|001\nPlzeň hl. n.|12:05/12:09|001\nPlzeň-Slovany|12:11/12:12|001,061\nStarý Plzenec|12:19/12:20|061\nŠťáhlavy|12:23/12:24|061\nNezvěstice|12:27/12:28|061,062\nZdemyslice|12:32|062\nBlovice|12:35/12:36|062\nŽdírec u Plzně|12:40/12:41|062,063\nSrby|12:44|063,977\nNepomuk|12:47/12:48|063,977\nMileč|12:51|051,063,977\nNekvasovy|12:54|051,975\nKovčín|12:56|051,975\nPačejov|12:59|051,975\nHoražďovice předm.|13:08|038,052,973"],"Os 27869":["P21","","České dráhy",14,"","0-6","Nezvěstice|12:33|061,062\nŠťáhlavice|12:38|061,065\nKornatice rybník|12:42|065\nKornatice|12:45|065\nLipnice|12:48|065\nMešno|12:51|043,065\nPříkosice|12:56|043"],"Os 27815":["P21","","České dráhy",null,"","0-8","Příkosice|13:02|043\nPříkosice zast.|13:04|043\nMirošov město|13:07|043\nMirošov|13:09/13:10|043\nHrádek u Rokycan|13:12|042,043\nNová Huť|13:14|042\nKamenný Újezd u Rokycan|13:16|042\nRokycany předm.|13:19|042\nRokycany|13:23|9,042"],"R 768":["R16","Berounka","České dráhy",null,"0-6","4-24","Praha hl. n.|12:05|P\nPraha-Smíchov|12:13/12:15|0\nBeroun|12:50/12:52|4\nZdice|12:59/13:00|5\nHořovice|13:07/13:08|6,035\nKařez|13:15/13:16|7,048\nRokycany|13:26/13:27|9,042\nPlzeň hl. n.|13:37/13:40|001\nPlzeň zast.|13:42/13:43|001\nDobřany|13:54/13:55|081\nChlumčany u Dobřan|13:59/14:00|081,082\nPřeštice|14:05/14:06|082\nŠvihov u Klatov|14:17/14:18|083\nKlatovy|14:27/14:37|084\nBezděkov u Klatov|14:41|084,090\nJanovice n. Úhlavou|14:45/14:46|090\nNýrsko|14:53/14:54|090\nDešenice|14:59|090,092\nZelená Lhota|15:07/15:08|092\nHamry-Hojsova Stráž|15:15/15:16|092\nHojsova Stráž-Brčálník|15:21/15:22|091,092\nŠpičák|15:27/15:29|091\nŽelezná Ruda město|15:33|091\nŽelezná Ruda centrum|15:35/15:36|091\nŽelezná Ruda-Alžbětín|15:41|091"],"Os 7476":["P3","","České dráhy",null,"","0-17","Plzeň hl. n.|14:20|001\nPlzeň-Jižní Předměstí|14:22|001\nPlzeň-Skvrňany|14:24/14:25|001,101\nVejprnice|14:29/14:30|101\nTlučná|14:33|101\nNýřany|14:36/14:38|101\nZbůch|14:42|101,103\nChotěšov u Stoda|14:45/14:46|103\nStod|14:49/14:50|103\nHradec u Stoda|14:53|103,104\nHolýšov|14:58/15:00|104\nDolní Kamenice|15:02|104\nStaňkov|15:06/15:07|104\nOsvračín|15:11|104,105\nBlížejov|15:14/15:15|105\nMilavče|15:18|105,106\nDomažlice|15:25/15:26|106\nDomažlice město|15:28|106"],"Os 7481":["P3","","České dráhy",26,"","0-17","Domažlice město|14:30|106\nDomažlice|14:32/14:35|106\nMilavče|14:41|105,106\nBlížejov|14:45|105\nOsvračín|14:49|104,105\nStaňkov|14:52/14:53|104\nDolní Kamenice|14:56|104\nHolýšov|14:58/15:00|104\nHradec u Stoda|15:05|103,104\nStod|15:07/15:08|103\nChotěšov u Stoda|15:12|103\nZbůch|15:16|101,103\nNýřany|15:20/15:22|101\nTlučná|15:24/15:25|101\nVejprnice|15:28/15:29|101\nPlzeň-Skvrňany|15:33/15:34|001,101\nPlzeň-Jižní Předměstí|15:36|001\nPlzeň hl. n.|15:39|001"],"R 771":["R16","Berounka","České dráhy",null,"7-13","0-9","Klatovy|15:30|084\nŠvihov u Klatov|15:39/15:40|083\nPřeštice|15:50/15:52|082\nChlumčany u Dobřan|15:58/15:59|081,082\nDobřany|16:04/16:05|081\nPlzeň zast.|16:16/16:17|001\nPlzeň hl. n.|16:19/16:22|001\nRokycany|16:32/16:33|9,042\nKařez|16:43/16:44|7,048\nHořovice|16:51/16:52|6,035\nZdice|16:59/17:00|5\nBeroun|17:08/17:10|4\nPraha-Smíchov|17:43|0\nPraha hl. n.|17:53|P"],"Os 7721":["S75","","České dráhy",null,"0-14","","Beroun|18:12|4\nBeroun-Závodí|18:14/18:15|4\nHýskov|18:19/18:20|4\nNižbor|18:24|4\nŽloukovice|18:28|4\nRačice n. Berounkou|18:32|5\nZbečno|18:35/18:36|5\nÚjezd n. Zbečnem|18:39|5\nRoztoky u Křivoklátu|18:45/18:46|6\nKřivoklát|18:48|6\nMěstečko u Křivoklátu|18:51|6\nPustověty|18:55|7\nLašovice|18:58/18:59|7\nChlum u Rakovníka|19:02|7\nRakovník|19:07|7,034"]};
function trainRoute(e,d){if(!d)return '<p>Jízdní řád zatím nedoplněn.</p>';const rows=d[6].split('\n').map(x=>x.split('|')),a=rows.findIndex(x=>x[0]===e[3]),b=rows.findIndex(x=>x[0]===e[4]);return '<div class="tarifflegend"><span>PID</span><span>IDPK</span></div>'+rows.map(([name,t,z],i)=>{const pair=t.split('/'),arr=pair.length>1?pair[0]:i===0?'':pair[0],dep=pair.length>1?pair[1]:i===0?pair[0]:'',active=i>=a&&i<=b,zones=z.split(',').filter(Boolean),pid=zones.some(x=>!/^\d{3}$/.test(x)),idpk=zones.some(x=>/^\d{3}$/.test(x));return '<div class="stoprow '+(active?'':'outside')+' '+(i===a||i===b?'endpoint':'')+'"><i class="pid '+(pid?'valid':'')+'"></i><i class="idpk '+(idpk?'valid':'')+'"></i><small class="stopzones">'+zones.join(', ')+'</small><i class="journey '+(i>a&&i<=b?'topactive ':'')+(i>=a&&i<b?'bottomactive ':'')+(i===0?'first ':'')+(i===rows.length-1?'last':'')+'"><em></em></i><span>'+name+'</span><span class="stoptime">'+(arr?'<span class="arrival '+(i===b?'important':'')+'">'+arr+'</span>':'')+(dep?'<span class="departure '+(i===a?'important':'')+(i===b?' subdued':'')+'">'+dep+'</span>':'')+'</span></div>'}).join('')}
const vehicleTypes={"R 770":"193 Vectron","Os 8911":"650 RegioPanter","Os 27869":"814 Regionova","Os 27815":"847 RegioFox","R 768":"193 Vectron","Os 7476":"844 RegioShark","Os 7481":"844 RegioShark","R 771":"193 Vectron","Os 7721":"847 RegioFox"};
const vehicleImages={"Os 7476":"844-a (2).png","Os 7481":"844-a (2).png","R 770":"193-cd2-b.png","R 768":"193-cd2-b.png","R 771":"193-cd2-b.png","Os 8911":"650-0-idpk-b.png","Os 27869":"814-idpk-a.png","Os 27815":"847-idpk-b.png","Os 7721":"847-pid2-b.png"};
function vehiclePicture(e){const src=vehicleImages[e[2]];return src?'<figure style="margin:12px 0 16px;text-align:center"><img src="'+src+'" alt="'+vehicleTypes[e[2]]+'" style="max-width:100%;height:auto;max-height:65px;object-fit:contain"><figcaption style="font-size:11px;opacity:.65"><a href="https://www.vagonweb.cz/" target="_blank" rel="noopener" style="color:inherit">Ilustrace: VagonWEB</a></figcaption></figure>':'';}

const levels=new Map(JSON.parse(get('zs26-levels','[]')));
function railCard(e,i,st,d,dur){
const level=levels.get(e[2])||0,src=vehicleImages[e[2]],dest=d?d[6].split('\n').at(-1).split('|')[0]:'—';
return `<article data-i="${i}" data-rail="${e[2]}" class="tripcard railcard ${st} level${level}"><div class="railhead"><span class="linebadge">${d?d[0]:'—'}</span><div class="railname"><b>${e[2]}</b>${d&&d[1]?'<small>'+d[1]+'</small>':''}</div><div class="railimage">${src?'<img src="'+src+'" alt="'+vehicleTypes[e[2]]+'">':''}</div></div><div class="railbody"><div class="railroute">${level===2?'<div class="railmetrics">'+dur+' · '+(d&&d[3]!=null?d[3]+' km':'vzdálenost nedoplněna')+'</div>'+trainRoute(e,d):'<div class="stationpair"><div><b>'+time(e[0])+'</b><strong>'+e[3]+'</strong></div><div><b>'+time(e[1])+'</b><strong>'+e[4]+'</strong></div></div>'}</div><div class="railmore"><div class="railmoreinner"><div class="metarow">Dopravce <span>${d?d[2]:'—'}</span></div><div class="metarow">Plánované vozidlo <span>${vehicleTypes[e[2]]||'—'}</span></div>${src?'<a class="railcredit" href="https://www.vagonweb.cz/" target="_blank" rel="noopener">Ilustrace: VagonWEB</a>':''}</div></div></div></article>`;
}
function changeRail(card,collapse){const key=card.dataset.rail,old=levels.get(key)||0,next=old?0:2;if(next===old)return;const i=Number(card.dataset.i),e=plan()[i],d=trains[key],dur=duration(stamp(e[1])-stamp(e[0])),height=card.offsetHeight;levels.set(key,next);save('zs26-levels',JSON.stringify([...levels]));const tmp=document.createElement('div');tmp.innerHTML=railCard(e,i,status(e,now()),d,dur);const fresh=tmp.firstElementChild;card.className=fresh.className;if(old===2||next===2)card.querySelector('.railroute').innerHTML=fresh.querySelector('.railroute').innerHTML;if(!matchMedia('(prefers-reduced-motion: reduce)').matches){card.animate([{height:height+'px'},{height:card.offsetHeight+'px'}],{duration:280,easing:'ease-in-out'});}}
$('timeline').addEventListener('click',ev=>{const card=ev.target.closest('.railcard');if(card&&!ev.target.closest('a'))changeRail(card);});

const pubs={
'Klub Malých Pivovarů':{sub:'Plzeň · Nádražní 16',walk:4,distance:'266 m jedním směrem',hours:'11:00–24:00',beers:[['Ležáky malých pivovarů','','50–70 Kč'],['IPA, APA a speciály','','65–100 Kč']],note:'10 střídajících se piv na čepu. Ceny jsou pouze orientační odhady za 0,5 l.',web:'https://www.klubmalychpivovaru.cz/',map:'https://mapy.com/zakladni?x=13.386731&y=49.745378&z=19',next:'Os 7476'},
'Restaurace U Nádraží':{sub:'Stod · Nádražní 477',walk:2,distance:'107 m jedním směrem',hours:'12:00–23:00',beers:[['Konkrétní piva nezjištěna','','40–60 Kč']],note:'Pouze odhad ceny za 0,5 l. Platba kartou i hotově.',web:'https://unadrazistod.cz/',map:'https://mapy.com/zakladni?x=13.156520&y=49.640134&z=19',next:'Os 7481'},

'Zastávka by Pivstro':{sub:'Plzeň hl. n. · 5. kolej, sektor C',walk:2,distance:'47 m · dle koleje',hours:'cca 10:00–20:00',beers:[['Nefiltr 11°','Elektrárna','cca 55 Kč'],['Bolevák 11°','Elektrárna','cca 55 Kč']],note:'Orientační nabídka a poslední zaznamenané ceny za 0,5 l dle Pivního deníčku. Dostupnost Boleváku není ověřena.',web:'https://zastavkaby.pivstro.cz/',map:'https://mapy.com/zakladni?x=13.388616&y=49.743572&z=19',next:'Os 8911'},
'Restaurace Český Dvůr':{sub:'Beroun · Husovo náměstí 86/14',walk:10,distance:'840 m jedním směrem',hours:'09:00–23:00',beers:[['Radegast 10°','','45–60 Kč'],['Rotující speciály','','65–95 Kč']],note:'Dříve také Matuška a Eště1. Orientační nabídka a odhadované ceny za 0,5 l; skutečný sortiment a ceny se mohou lišit.',web:'https://www.restauraceceskydvur.cz/',map:'https://mapy.com/zakladni?x=14.072935&y=49.963413&z=19',next:'Os 7721'}};
const beerIcon='<svg viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8v12a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8M17 10h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3M9 12v5m4-5v5M5 8a3 3 0 0 1 1-6 4 4 0 0 1 6 1 3 3 0 0 1 5 5H5Z"/></svg>';
const clock=t=>new Date(t+3600000).toISOString().slice(11,16);
function pubCard(e,i,st,dur,opened){const p=pubs[e[4]],a=stamp(e[0]),b=stamp(e[1]),total=(b-a)/60000;let detail='<p class="muted">Podrobnosti podniku čekají na doplnění.</p>';if(p){const lengths=[5,p.walk,total-7-2*p.walk,p.walk,2],labels=['Rezerva na zpoždění','Přesun do hospody','Pobyt v hospodě','Přesun k vlaku','Rezerva před odjezdem'];let t=a;const rows=lengths.map((m,j)=>{const start=t;t+=m*60000;return '<div class="pubmilestone '+(j===3?'key':'')+'"><time>'+clock(start)+'</time><i class="pubseg p'+j+'"></i><span>'+labels[j]+'</span><small>'+m+' min</small></div>'}).join('');const deadline=b-(p.walk+2)*60000;detail='<div class="pubinfo" data-start="'+a+'" data-end="'+b+'" data-deadline="'+deadline+'"><div class="pubtimes">'+e[0]+'–'+e[1]+' · '+dur+'</div><div class="pubmetrics"><div><small>Čas v hospodě</small><b>'+lengths[2]+' min</b></div><div><small>Odchod k vlaku</small><b>'+clock(deadline)+'</b></div></div><div class="pubbar">'+lengths.map((m,j)=>'<i class="pubseg p'+j+'" style="flex:'+m+'"></i>').join('')+'<b class="pubcursor" hidden></b></div>'+rows+'<div class="pubmilestone key"><time>'+e[1]+'</time><i class="pubseg train"></i><span>Odjezd '+p.next+'</span></div><div class="pubremaining" role="status"></div><div class="pubsection"><div class="metarow">Sobota <span>'+p.hours+'</span></div><div class="metarow">Vzdálenost <span>'+p.distance+'</span></div></div><div class="pubsection"><h3>Pivní nabídka</h3>'+p.beers.map(x=>'<div class="pubbeer"><div>'+x[0]+(x[1]?'<small>'+x[1]+'</small>':'')+'</div><b>'+x[2]+'</b></div>').join('')+'<p class="pubnote">'+p.note+' Aktuální nabídka a ceny se mohou lišit.</p></div><div class="publinks"><a href="'+p.map+'" target="_blank" rel="noopener">Mapa ↗</a><a href="'+p.web+'" target="_blank" rel="noopener">Web podniku ↗</a></div></div>'}return '<details data-i="'+i+'" class="tripcard pubcard '+st+'" '+(opened?'open':'')+'><summary><div class="railhead"><span class="linebadge">'+beerIcon+'</span><div class="railname"><b>'+e[4]+'</b><small>'+(p?p.sub:e[3])+'</small></div><div class="pubtimebox"><time>'+(p?clock(a+(5+p.walk)*60000):e[0])+'</time><time>'+(p?clock(b-(p.walk+2)*60000):e[1])+'</time></div></div></summary><div class="detail">'+detail+'</div></details>'}
function updatePub(){const n=now();document.querySelectorAll('.pubinfo').forEach(el=>{const a=Number(el.dataset.start),b=Number(el.dataset.end),deadline=Number(el.dataset.deadline),c=el.querySelector('.pubcursor'),t=el.querySelector('.pubremaining');c.hidden=n<a||n>=b;c.style.left=Math.max(0,Math.min(100,(n-a)/(b-a)*100))+'%';t.textContent=n>=a&&n<b?(n<deadline?'Do odchodu '+Math.ceil((deadline-n)/60000)+' min':'Čas vyrazit na nádraží'):'';t.classList.toggle('urgent',n>=deadline-120000&&n<b)})}
function timeline(){const n=now(),p=plan(),open=new Set(JSON.parse(get('zs26-open','[]')));$('timeline').innerHTML='<div class="timeline">'+p.map((e,i)=>{const st=status(e,n),mins=e[0]&&e[1]?(stamp(e[1])-stamp(e[0]))/60000:null,dur=mins===null?'Bez pevného času':duration(mins*60000);if(e[2]==='Přestup')return '<div data-i="'+i+'" class="transferline '+st+'"><span></span><b>'+mins+' min · přestup</b><span></span></div>';const rail=/^(R |Os |rj )/.test(e[2]),d=trains[e[2]];if(rail)return railCard(e,i,st,d,dur);if(e[2]==='Pauza'||e[2]==='Občerstvení')return pubCard(e,i,st,dur,open.has(String(i)));return '<details data-i="'+i+'" class="tripcard '+st+'" '+(open.has(String(i))?'open':'')+'><summary><div class="triphead"><b class="tripservice">'+(rail?'<span class="linebadge">'+(d?d[0]:'—')+'</span> '+e[2]+(d&&d[1]?' '+d[1]:''):e[2]==='Pěšky'?'Pěšky':'Pauza')+'</b><small>'+(rail?'':dur)+'</small></div>'+(rail?'<div class="stationpair"><div><b>'+time(e[0])+'</b><strong>'+e[3]+'</strong></div><div><b>'+time(e[1])+'</b><strong>'+e[4]+'</strong></div></div><div class="trainmeta">'+dur+' · '+(d&&d[3]!=null?d[3]:'—')+' km</div><div class="trainmeta">Směr: '+(d?d[6].split('\n').at(-1).split('|')[0]:'—')+'</div>':'<div class="pausebody"><strong>'+(e[4]||e[3])+'</strong><small>'+time(e[0])+' – '+time(e[1])+' · '+e[3]+'</small></div>')+'</summary><div class="detail">'+(rail?'<div class="metarow">Dopravce <span>'+(d?d[2]:'—')+'</span></div><div class="metarow">Plánované vozidlo <span>'+(vehicleTypes[e[2]]||'—')+'</span></div>'+vehiclePicture(e)+'<details class="fullroute"><summary>Celá trasa vlaku</summary>'+trainRoute(e,d)+'</details>':e[2]==='Pěšky'?(e[5]||'—'):'<div class="metarow">Od nádraží <span>— m / — min</span></div><div class="metarow">Čas v podniku <span>— min</span></div><div class="metarow">Nejpozdější odchod <span>—</span></div><div class="metarow">Piva <span>Čeká na doplnění</span></div>')+'</div></details>'}).join('')+'</div>'}
const pubAnimations=new WeakMap();
$('timeline').addEventListener('click',ev=>{const summary=ev.target.closest('.pubcard summary');if(!summary)return;ev.preventDefault();const card=summary.parentElement,old=pubAnimations.get(card),start=card.getBoundingClientRect().height,opening=old?!old.opening:!card.open;if(old)old.anim.cancel();card.open=true;const end=opening?card.scrollHeight:summary.offsetHeight;const finish=()=>{card.open=opening;card.style.height='';card.style.overflow='';pubAnimations.delete(card);save('zs26-open',JSON.stringify([...$('timeline').querySelectorAll('details[open]')].map(x=>x.dataset.i)))};if(matchMedia('(prefers-reduced-motion: reduce)').matches){finish();return}card.style.overflow='hidden';const anim=card.animate([{height:start+'px'},{height:end+'px'}],{duration:320,easing:'cubic-bezier(.22,.75,.25,1)',fill:'both'});pubAnimations.set(card,{anim,opening});anim.onfinish=()=>{finish();anim.cancel()};});
function preview(){const end=['20:16','Nezabudice'];return '<article class="intro"><div class="times"><div><div class="time">10:05</div><strong>Praha hl. n.</strong></div><span>→</span><div><div class="time">'+end[0]+'</div><strong>'+end[1]+'</strong></div></div></article><article class="program">'+[['10:05','Praha hl. n.'],['11:37','Zastávka by Pivstro'],['12:09','Železniční okruh'],['13:37','Klub Malých Pivovarů'],['14:49','Stod'],[end[0],end[1]]].map(e=>'<div class="programrow"><b>'+e[0]+'</b><span>'+e[1]+'</span></div>').join('')+'<button data-go="timeline">Itinerář →</button></article>'}
let map;
const sheet=$('mapsheet'), sheetbody=$('sheetbody');
function closeSheet(){sheet.classList.remove('visible','expanded');sheet.setAttribute('aria-hidden','true')}
function selectMap(i){const e=plan()[i],dur=duration(stamp(e[1])-stamp(e[0]));sheet.classList.remove('expanded');sheetbody.innerHTML=pubs[e[4]]?pubCard(e,i,'',dur,true):railCard(e,i,'',trains[e[2]],dur);const card=sheetbody.firstElementChild;if(card.tagName==='DETAILS')card.open=true;sheet.classList.add('visible');sheet.setAttribute('aria-hidden','false');sheetbody.scrollTop=0;updatePub()}
sheetbody.addEventListener('click',e=>{if(e.target.closest('a'))return;if(e.target.closest('summary,.railhead')){e.preventDefault();sheet.classList.toggle('expanded');if(!sheet.classList.contains('expanded'))sheetbody.scrollTop=0}});
$('sheetclose').onclick=closeSheet;
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
"use strict";

// Zastávkobraní: jen úprava vrstev oficiálního stylu Liberty.
// Zdroj vektorových dat, fonty a ostatní technické parametry ponechává OpenFreeMap.
const MAP_COLORS = Object.freeze({
  background:"#181a1c",water:"#303a3e",park:"#252c29",
  street:"#41464b",mainRoad:"#51565a",path:"#303539",
  railway:"#a0a4a8",tram:"#969a9c",text:"#aeb0b2"
});

function applyGameMapStyle(map) {
  const layers = map.getStyle()?.layers || [];
  if (!layers.length) throw new Error("OpenFreeMap neobsahuje vrstvy.");
  let modified = 0;
  const set = (id, key, value) => map.setPaintProperty(id,key,value);
  const hide = id => map.setLayoutProperty(id,"visibility","none");
  for (const layer of layers) {
    const id=layer.id;
    const name=id.toLowerCase();
    const source=(layer["source-layer"] || "").toLowerCase();
    const category=name+" "+source;
    const paint=layer.paint || {};
    // Šrafování ve stylu Liberty bývá fill-pattern / line-pattern.
    // Původní plochy schováme, ať nezakrývají vlastní herní mapu.
    if (paint["fill-pattern"] !== undefined || paint["line-pattern"] !== undefined ||
        paint["background-pattern"] !== undefined || /hatch|pattern/.test(name)) {
      hide(id); modified++; continue;
    }
    if (/boundary|protected|national_park|nature_reserve|landcover|wood|forest|grass|cemetery|mountain_peak|housenumber|poi|aeroway|airport|transit_stop/.test(category)) {
      hide(id); modified++; continue;
    }
    if (layer.type==="background") {
      set(id,"background-color",MAP_COLORS.background);modified++;
    } else if (layer.type==="fill") {
      if (/water/.test(category)) set(id,"fill-color",MAP_COLORS.water);
      else if (/residential|industrial|commercial|retail|building/.test(name)) set(id,"fill-color","#24272a");
      else if (/park|landuse/.test(category)) {hide(id);modified++;continue;}
      else {hide(id);modified++;continue;}
      modified++;
    } else if (layer.type==="line") {
      // Tunely jsou jen slabou orientační stopou. Metro ponecháváme čitelnější.
      // Liberty má vlastní "tunnel_*" vrstvy; neovlivníme povrchové silnice.
      if (name.startsWith("tunnel_") || name.includes("_tunnel")) {
        const transit=/transit|subway|metro/.test(name);
        const rail=/rail/.test(name);
        // Tunelová obrysová linka jen zbytečně zvětšuje optickou šířku.
        if (/casing|outline|hatching|dash/.test(name)) {
          hide(id); modified++; continue;
        }
        set(id,"line-color", transit ? MAP_COLORS.railway
          : rail ? MAP_COLORS.railway : MAP_COLORS.street);
        set(id,"line-opacity",transit ? .45 : rail ? .13 : .09);
        modified++; continue;
      }
      if (!/road|street|motorway|trunk|primary|secondary|tertiary|highway|path|foot|cycle|pedestrian|service|rail|tram|subway|transit|water|bridge|transportation/.test(category)) {hide(id);modified++;continue;}
      const c=/tram/.test(name)?MAP_COLORS.tram
        :/rail|subway|transit/.test(name)?MAP_COLORS.railway
        :/water/.test(category)?MAP_COLORS.water
        :/motorway|trunk|primary|secondary|highway/.test(name)?MAP_COLORS.mainRoad
        :/path|foot|cycle|pedestrian|service/.test(name)?MAP_COLORS.path
        :MAP_COLORS.street;
      set(id,"line-color",c);
      // Koleje zachovat čitelné, silnice a cesty posunout do pozadí.
      set(id,"line-opacity", /tram/.test(name) ? .95 : /rail|subway|transit/.test(name) ? 1 : /path|foot|cycle|pedestrian|service/.test(name) ? .5 : .58);
      modified++;
    } else if (layer.type==="symbol") {
      if (/place|city|town|suburb|neighbourhood|street|road|transportation_name/.test(category)
          && !/poi|stop|housenumber/.test(name)) {
        if(layer.layout?.["icon-image"]) map.setLayoutProperty(id,"icon-image","");
        if(layer.paint?.["text-color"]!==undefined) set(id,"text-color",MAP_COLORS.text);
        if(layer.paint?.["text-halo-color"]!==undefined) set(id,"text-halo-color",MAP_COLORS.background);
      } else hide(id);
      modified++;
    } else if(layer.type==="fill-extrusion") {
      hide(id);modified++;
    }
  }
  if (!modified) throw new Error("Žádná vrstva nebyla upravena.");
  return {total:layers.length,modified};
}

function initMap(){if(!window.maplibregl)return;if(!map){map=new maplibregl.Map({container:'map',style:'https://tiles.openfreemap.org/styles/liberty',center:[13.65,49.85],zoom:8,attributionControl:true});map.on('load',()=>{try{applyGameMapStyle(map)}catch(err){console.warn(err)}const bounds=new maplibregl.LngLatBounds();plan().forEach((e,i)=>{const p=pubs[e[4]];if(!p)return;const u=new URL(p.map),ll=[Number(u.searchParams.get('x')),Number(u.searchParams.get('y'))];const el=document.createElement('button');el.className='pubpin';el.innerHTML=beerIcon;el.title=e[4];el.setAttribute('aria-label',e[4]);el.addEventListener('click',ev=>{ev.stopPropagation();selectMap(i)});new maplibregl.Marker({element:el}).setLngLat(ll).addTo(map);bounds.extend(ll)});if(!bounds.isEmpty())map.fitBounds(bounds,{padding:35,maxZoom:12,duration:0});fetch('map-routes.json').then(r=>r.ok?r.json():[]).then(routes=>routes.forEach((r,j)=>{const id='trip-route-'+j,i=plan().findIndex(e=>e[4]===r.name||e[2]===r.name);map.addSource(id,{type:'geojson',data:{type:'Feature',properties:{},geometry:{type:'LineString',coordinates:r.points.map(p=>[p[1],p[0]])}}});map.addLayer({id,type:'line',source:id,paint:{'line-color':r.kind==='rail'?'#ff3636':'#28c7c7','line-width':4,...(r.kind==='rail'?{}:{'line-dasharray':[2,1.5]})}});map.on('click',id,()=>{if(i>=0)selectMap(i)})})).catch(()=>{})});map.on('click',ev=>{if(!map.loaded())return;const layers=map.getStyle().layers.filter(l=>l.id.startsWith('trip-route-')).map(l=>l.id);if(!layers.length||!map.queryRenderedFeatures(ev.point,{layers}).length)closeSheet()})}requestAnimationFrame(()=>map.resize())}
function show(t){tab=t;save('zs26-tab',t);document.body.classList.toggle('mapmode',t==='route');if(t!=='route')closeSheet();for(const k of ['home','timeline','route'])$(k).hidden=k!==t;document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-current',String(b.dataset.tab===t)));window.scrollTo(0,0);if(t==='route')initMap()}

document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&(b.dataset.tab||b.dataset.go))show(b.dataset.tab||b.dataset.go)});
home();timeline();show(['home','timeline','route'].includes(get('zs26-tab','home'))?get('zs26-tab','home'):'home');if(tab==='timeline')requestAnimationFrame(()=>window.scrollTo(0,Number(get('zs26-scroll','0'))));window.addEventListener('scroll',()=>{if(tab==='timeline')save('zs26-scroll',String(window.scrollY))},{passive:true});setInterval(()=>{updatePub();if(tab==='home')home();if(tab==='timeline')$('timeline').querySelectorAll('[data-i]').forEach(el=>{el.classList.remove('past','current','future');const st=status(plan()[Number(el.dataset.i)],now());if(st)el.classList.add(st)})},1000);
