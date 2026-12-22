/* ===== Setup split: General settings · Player 1 · Player 2, with secret selection when both players share one device ===== */
const SSL=__SSL__;
let SS_OPEN=null;
const modeDef=m=>MODES[m==null?S.cfg.mode:m]||{};
function ssSecret(){return !!modeDef().secret&&S.cfg.secret!==false;}
function ssOk(i){const o=S.cfg.ok;return !!(o&&o[i]);}
function ssHuman(i){return !(i===1&&pve());}
function ssTab(){const t=S.stab;return t==='p0'||t==='p1'?t:'gen';}
function ssEqProblem(){for(const i of [0,1]){if(!ssHuman(i))continue;const p=S.cfg.p[i];const n=eqCount(p.equip||{});if(n>4)return SSL.eqMax(pname(i),n);}return '';}
function ssWarn(i){const p=S.cfg.p[i],td=TD[p.team],w=[];
 if(!pve()&&!nem()&&PK().tac&&!p.tac)w.push(SSL.noTac);
 if(td&&td.size&&p.roster.length&&p.roster.length!==td.size&&!nem())w.push(SSL.size(p.roster.length,td.size));
 if(td&&p.roster.length&&!nem()){const ld=p.roster.filter(r=>{const o=td.ops.find(x=>x.k===r.tpl);return o&&o.lead;}).length;if(ld!==1)w.push(SSL.lead(ld));}
 return w.join(' ');}
function ssPost(){if(!ssSecret()||lateSel())return '';for(const i of [0,1])if(ssHuman(i)&&!ssOk(i))return SSL.confirm(pname(i),i+2);return '';}
function ssApply(){const root=$('setup');if(!root)return;const secs=[...root.querySelectorAll('[data-ss]')];if(secs.length<3)return;
 const tab=ssTab(),sec=ssSecret(),md=modeDef();
 const lab=k=>{const el=root.querySelector('[data-ss='+k+'] h2');return el?el.textContent:k;};
 if(sec)root.querySelectorAll('select[data-nf=nst]').forEach(sl=>{const s=+sl.dataset.s,l=sl.closest('label'),tg=root.querySelector('[data-ss=p'+s+'] h2');if(l&&tg){const b=document.createElement('div');b.className='fg';b.appendChild(l);tg.after(b);}});
 const badge=k=>{if(k==='gen')return '';const i=+k[1];if(!sec||!ssHuman(i))return '';return ssOk(i)?'✓':'🔒';};
 const bar=document.createElement('div');bar.className='sstabs';bar.setAttribute('role','tablist');bar.setAttribute('aria-label',SSL.tabs);
 bar.innerHTML=['gen','p0','p1'].map((k,n)=>`<button type="button" role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-a="ss-tab" data-v="${k}" style="--c:${k==='gen'?'var(--mut)':col(+k[1])}"><span class="ssn">${n+1}</span><span class="ssl">${esc(k==='gen'?SSL.gen:lab(k))}</span>${badge(k)?`<span class="sst">${badge(k)}</span>`:''}</button>`).join('');
 root.insertBefore(bar,root.firstChild);
 secs.forEach(x=>x.hidden=x.dataset.ss!==tab);
 const gsec=root.querySelector('[data-ss=gen]');
 {const pk=root.querySelector('select[data-f=pack]');if(md.pack&&pk&&pk.closest('label'))pk.closest('label').hidden=true;}
 if(md.secret){const d=document.createElement('div');d.className='box';d.innerHTML=`<label class="ckl"><input type="checkbox" data-ssk="secret" ${sec?'checked':''}> <b>${SSL.secret}</b></label><p class="hint">${sec?SSL.secOn(md.secretItems||[]):SSL.secOff}</p>${sec?`<p class="sm">${[0,1].map(i=>`<span class="chip" style="border-color:${col(i)}">${esc(pname(i))}: ${ssOk(i)?SSL.stOk:SSL.stOpen}</span>`).join(' ')}</p>`:''}`;gsec.appendChild(d);}
 const nb=(k,t,c)=>`<button type="button" class="${c||''}" data-a="ss-tab" data-v="${k}">${t}</button>`;
 if(tab==='gen'){gsec.insertAdjacentHTML('beforeend',`<div class="row ssnext">${nb('p0',SSL.next(esc(lab('p0'))),'pri')}</div>`);return;}
 const i=+tab[1],ps=root.querySelector('[data-ss='+tab+']');
 if(sec&&ssHuman(i)&&SS_OPEN!==i){ps.hidden=true;const cv=document.createElement('div');cv.className='sscover';cv.style.setProperty('--c',col(i));
  cv.innerHTML=`<div class="sslock" aria-hidden="true">🔒</div><h2>${esc(lab(tab))}</h2><p>${SSL.handTo(esc(pname(i)))}</p>${ssOk(i)?`<p class="sm">${SSL.done}</p>`:''}<button class="pri" type="button" data-a="ss-open" data-v="${i}">${SSL.open(esc(pname(i)))}</button>`;ps.after(cv);return;}
 if(lateSel()&&!g())ps.querySelector('h2').insertAdjacentHTML('afterend',`<p class="hint">${SSL.later}</p>`);
 if(sec&&ssHuman(i)){ps.querySelector('h2').insertAdjacentHTML('afterend',`<p class="sshint">${SSL.priv(esc(pname(1-i)))}</p>`);const w=ssWarn(i);
  ps.insertAdjacentHTML('beforeend',`<div class="sslockbar">${w?`<p class="hint" style="color:#ffb4ab">${esc(w)}</p>`:''}<button type="button" class="pri" data-a="ss-done" data-v="${i}">${i===0&&ssHuman(1)?SSL.doneNext(esc(pname(1))):SSL.doneEnd}</button></div>`);}
 else{const w=ssHuman(i)?ssWarn(i):'';ps.insertAdjacentHTML('beforeend',`${w?`<p class="hint" style="color:#ffb4ab">${esc(w)}</p>`:''}<div class="row ssnext">${i===0?nb('p1',SSL.next(esc(lab('p1'))),'pri'):nb('gen',SSL.back)}</div>`);}}
function ssDirty(t){if(!t||!t.closest)return;const x=t.closest('[data-ss^="p"]');if(!x)return;const i=+x.dataset.ss[1];if(S.cfg.ok&&S.cfg.ok[i])S.cfg.ok[i]=false;}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;
 if(!a.startsWith('ss-')){if(!/^(info|info-x|info-back|ss-)/.test(a))ssDirty(t);if(a==='tosetup'||a==='back'||a==='start')SS_OPEN=null;if(a==='start'&&ssSecret()&&!lateSel()&&!setupProblem())setTimeout(()=>toast(SSL.revealed),50);if(a==='newgame'){S.cfg.ok=[false,false];S.stab='gen';}return;}
 e.stopPropagation();const v=t.dataset.v;
 if(a==='ss-tab'){S.stab=v;SS_OPEN=null;}
 else if(a==='ss-open')SS_OPEN=+v;
 else if(a==='ss-done'){const i=+v;S.cfg.ok=Array.isArray(S.cfg.ok)?S.cfg.ok:[false,false];S.cfg.ok[i]=true;SS_OPEN=null;S.stab=i===0&&ssHuman(1)&&!ssOk(1)?'p1':'gen';const G=g();if(G&&G.step==='pre-select'&&lateSel()){const o=1-i;if(!ssOk(o)){S.stab='p'+o;}else S.view='game';}toast(SSL.hidden(pname(i)));}
 toTop();render();},true);
document.addEventListener('input',e=>ssDirty(e.target),true);
document.addEventListener('change',e=>{const t=e.target;if(t.dataset&&t.dataset.ssk==='secret'){S.cfg.secret=t.checked;SS_OPEN=null;render();e.stopPropagation();return;}ssDirty(t);},true);
/* critical checks before the next step (kept to rule-relevant decisions only) */
function ssAdv(){const G=g();if(!G||pve()||nem())return '';const P=PK();
 if(G.step==='pre-setup'&&P.crit&&P.crit.length&&!S.cfg.crit)return SSL.needCrit;
 if(G.step==='pre-setup'&&G.setupWin!=null&&G.dzo==null)return SSL.needDz(pname(G.setupWin));
 if(G.step==='pre-select'&&lateSel()){const w=ssSelAdv();if(w)return w;}
 if(G.step==='pre-select'&&P.tac){const m=[0,1].filter(x=>!tacName(x));if(m.length)return SSL.needTac(m.map(pname).join(' & '));}
 return '';}
function ssCritPick(){const C=S.cfg,P=PK();if(C.crit||!P.crit||!P.crit.length)return '';return `<div class="box"><label class="f">${SSL.critLab}<select data-f="crit"><option value="">${SSL.critSel}</option>${P.crit.map(c=>`<option>${esc(c[0])}</option>`).join('')}</select></label></div>`;}
/* ===== Operatives after drop zones (Approved Ops / Core Book order): in player vs player the game starts with the battle setup; operatives, equipment and Tac Op are selected afterwards, in secret ===== */
const lateSel=()=>ML(S.cfg.mode)==='pvp'&&!nem();
const dzOn=()=>!pve()&&!nem();
function dzFl(){const G=g();return !!(G&&dzOn()&&G.dzo===1);}
function dzLeg(dz){const G=g();if(G&&dzOn()&&G.dzo!=null)return ' · '+SSL.legR+': '+pname(0)+' · '+SSL.legB+': '+pname(1)+' · '+SSL.dzOr+': '+pname(G.dzo);
 if(dzOn())return ' · '+SSL.dzTbd;
 return ' · '+SSL.legR+': '+pname(dz.sw?1:0)+' · '+SSL.legG+': '+pname(dz.sw?0:1);}
function ssLoad(){if(!lateSel())return;const old=S.g,h=S.hist,v=S.view;startGame();const n=S.g;old.ops=n.ops;old.eq=n.eq;old.start=n.start;S.g=old;S.hist=h;S.view=v;
 log(SSL.logRev);if(ssSecret())setTimeout(()=>toast(SSL.revealed),60);}
function ssSelAdv(){const P=PK();for(const s of [0,1]){const p=S.cfg.p[s];
  if(!p.roster.length)return SSL.needOps(pname(s));
  {const n=eqCount(p.equip||{});if(n>4)return SSL.eqMax(pname(s),n);}
  if(P.tac&&!tacName(s))return SSL.needTac(pname(s));
  if(ssSecret()&&!ssOk(s))return SSL.confirm(pname(s),s+2);}
 return '';}
function ssStepApply(){const G=g(),el=$('step');if(!G||!el)return;const nav=el.querySelector('.nav');if(!nav)return;let h='';
 if(G.step==='pre-setup'&&dzOn()&&G.setupWin!=null){const w=G.setupWin,o=G.dzo;
  h=`<div class="box"><h3>${SSL.dzT}</h3><p class="sm">${SSL.dzP(esc(pname(w)),esc(pname(1-w)))}</p><div class="seg">${[['o',SSL.dzO],['g',SSL.dzG]].map(([k,l])=>`<button type="button" data-a="ss-dz" data-v="${k}" class="${o!=null&&((k==='o')===(o===w))?'on':''}">${l}</button>`).join('')}</div>${o!=null?`<p class="sm" style="margin-top:6px">${SSL.dzRes(esc(pname(o)),esc(pname(1-o)))}</p>`:''}<p class="hint">${SSL.dzH}</p></div>`;}
 if(G.step==='pre-select'&&lateSel()){const sec=ssSecret();
  h=`<div class="box"><h3>${SSL.selT}</h3><p class="sm">${sec?SSL.selS:SSL.selO}</p>${[0,1].map(s=>{const p=S.cfg.p[s],n=p.roster.length;const st=sec?(ssOk(s)?SSL.stOk:SSL.stOpen):(n?SSL.nOps(n):SSL.stOpen);
   return `<div class="row" style="margin:6px 0"><b style="color:${col(s)};min-width:110px">${esc(pname(s))}</b><span class="chip">${st}</span><button type="button" data-a="ss-go" data-v="${s}">${sec?'🔒 '+SSL.selBtn:SSL.selEd}</button></div>`;}).join('')}</div>`;}
 if(h)nav.insertAdjacentHTML('beforebegin',h);}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a,G=g();
 if(a==='setupwin'&&G)delete G.dzo;
 if(a==='ss-dz'&&G){e.stopPropagation();push();const w=G.setupWin;G.dzo=t.dataset.v==='o'?w:1-w;log(SSL.dzLog(pname(w),t.dataset.v==='o'?SSL.dzO:SSL.dzG));render();}
 if(a==='ss-go'){e.stopPropagation();S.view='setup';S.stab='p'+t.dataset.v;SS_OPEN=null;tutS().on=false;toTop();render();}},true);
/* ===== In-game reference: faction rules pop-up, datacards with abilities, ploys used this Turning Point ===== */
function ssInfo(k){const a=String(k).split('|');const ty=a[0];
 if(ty==='xdc'||ty==='xab'){const G=g();if(!G)return null;const s=+a[1],o=(G.ops[s]||[]).find(x=>String(x.id)===a[2]);if(!o)return null;const t=tplOf(s,o);
  if(ty==='xab'){const ab=t&&t.ab&&t.ab[+a[3]];if(!ab)return null;return {t:ab[0],s:esc(o.name)+' · '+SSL.abil,h:`<p>${esc(ab[1])}</p><p><button type="button" data-a="info" data-k="xdc|${s}|${esc(o.id)}">📇 ${SSL.dcFull}</button></p>`};}
  const ab=t&&t.ab||[];
  const h=t?`<p class="sm">APL ${t.apl} · ${SSL.mv} ${t.mv}" · ${SSL.sv} ${t.sv}+ · ${t.w} W</p>${t.wp&&t.wp.length?wpTable(t):''}${t.opt?`<p class="hint">${esc(t.opt)}</p>`:''}<h3 style="font-size:20px;margin-top:10px">${SSL.abil}</h3>${ab.length?`<ul class="rl">${ab.map(x=>`<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul>`:`<p class="sm mut">${SSL.noAb}</p>`}<p class="hint">${abOn()?SSL.abOnT:SSL.abOffT}</p>`
   :`<p class="sm">APL ${o.apl} · ${o.mw} W</p><p class="hint">${SSL.noTpl}</p>`;
  return {t:o.name,s:esc(tname(s))+' · '+SSL.dc+' · '+o.w+'/'+o.mw+' W',h};}
 if(ty==='xfr'){const s=+a[1],p=S.cfg.p[s];if(!p)return null;const t=TD[p.team];let h='';
  if(t&&t.fac&&t.fac.length)h+=`<ul class="rl">${t.fac.map(f=>`<li><b>${esc(f[0])}:</b> ${esc(f[1])}${f[0]==='Chapter Tactics'?esc(frCtTxt(s)):''}</li>`).join('')}</ul>`;
  else h+=`<p class="sm mut">${SSL.noFac}</p>`;
  const pl=p.ploys||[];
  [['S',SSL.sPl],['F',SSL.fPl]].forEach(([ty2,lab])=>{const l=pl.filter(x=>x.t===ty2&&x.n);if(!l.length)return;h+=`<h3 style="font-size:20px;margin-top:10px">${lab}</h3><ul class="rl">${l.map(x=>{const X=plx(s,x.n);return `<li><b>${esc(x.n)}</b> (${esc(x.c)}CP)${X?` <button type="button" class="ib" data-a="info" data-k="p|${s}|${esc(x.n)}" aria-label="${esc(x.n)}">i</button>`:''}${!X&&x.d?': '+esc(x.d):''}</li>`;}).join('')}</ul>`;});
  h+=`<p class="hint">${frOn()?SSL.frOnT:SSL.frOffT}</p><p class="sm">${GWPDF[p.team]?xlnk(GWPDF[p.team],SSL.pdf)+' · ':''}${p.team&&p.team!=='custom'&&TEAM[p.team]?lnk('kill-teams/'+p.team,SSL.wah):''}</p>`;
  return {t:SSL.frT+': '+tname(s),s:esc(pname(s)),h};}
 return null;}
function ssDcRow(s,o,t){if(!t)return '';return `<div class="ssdc"><button type="button" class="tk" data-a="info" data-k="xdc|${s}|${esc(o.id)}">📇 ${SSL.dc}</button>${(t.ab||[]).map((x,i)=>`<button type="button" class="tk" data-a="info" data-k="xab|${s}|${esc(o.id)}|${i}">${esc(x[0])}</button>`).join('')}</div>`;}
function ssScoreApply(){const G=g(),el=$('score');if(!G||!el||el.hidden)return;const pls=el.querySelectorAll('.pl');
 [0,1].forEach(s=>{const box=pls[s];if(!box||(s===1&&pve()))return;const p=S.cfg.p[s];if(!p)return;
  const u=G.used&&G.used[s]||{};const names=Object.keys(u).filter(id=>id!=='cr'&&u[id]).map(id=>(p.ploys.find(x=>String(x.id)===id)||{}).n).filter(Boolean);
  let h='';if(p.team)h+=`<button type="button" class="tk" data-a="info" data-k="xfr|${s}">📜 ${SSL.frBtn}</button>`;
  if(names.length)h+=`<span class="sm mut">${SSL.active}:</span>`+names.map(n=>plx(s,n)?`<button type="button" class="tk on" data-a="info" data-k="p|${s}|${esc(n)}">${esc(n)}</button>`:`<span class="chip">${esc(n)}</span>`).join('');
  if(h)box.insertAdjacentHTML('beforeend',`<div class="ssx">${h}</div>`);});}
function ssActApply(){const G=g(),el=$('step');if(!G||!el||G.step!=='fire'||!G.act||G.act.s>1)return;const o=(G.ops[G.act.s]||[]).find(x=>x.id==G.act.id);if(!o)return;const t=tplOf(G.act.s,o);if(!t)return;
 const nav=el.querySelector('.nav');if(nav)nav.insertAdjacentHTML('beforebegin',`<div class="box"><h3 style="font-size:18px">${esc(o.name)}</h3>${ssDcRow(G.act.s,o,t)}</div>`);}
