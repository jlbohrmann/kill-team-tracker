# v17 patch, part 1: main tracker (both language branches). Applied by apply.py.
# Every replacement asserts how often the old text occurs (2 = shared code in both branches).

DOORFIX = r"""
/* v17: door openings in ruin walls widened to 1.75" (a 40mm base fits), 1-2 cell slits in wall lines closed,
   hatchway / breach clusters found for labels. rects: [x0,y0,x1,y1,type,piece] in inches on a 0.25" grid. */
function doorFix(rects,widen){const Q=4,C=new Map(),key=(i,j)=>i+','+j,doors=[];let id=null;
 {const H=rects.filter(r=>r[4]==='D'||r[4]==='B'),grp=[];H.forEach(r=>{const g=grp.find(G=>G.t===r[4]&&G.r.some(q=>r[0]<=q[2]+.05&&q[0]<=r[2]+.05&&r[1]<=q[3]+.05&&q[1]<=r[3]+.05));if(g)g.r.push(r);else grp.push({t:r[4],r:[r]});});
  grp.forEach(G=>{const x0=Math.min(...G.r.map(r=>r[0])),y0=Math.min(...G.r.map(r=>r[1])),x1=Math.max(...G.r.map(r=>r[2])),y1=Math.max(...G.r.map(r=>r[3]));doors.push({x:(x0+x1)/2,y:(y0+y1)/2,k:G.t==='D'?'h':'b',w:Math.max(x1-x0,y1-y0)});});}
 if(!rects.length||rects.some(r=>[0,1,2,3].some(k=>Math.abs(r[k]*Q-Math.round(r[k]*Q))>1e-6)))return {r:rects,d:doors};
 rects.forEach(r=>{id=r[5];for(let i=Math.round(r[0]*Q);i<Math.round(r[2]*Q);i++)for(let j=Math.round(r[1]*Q);j<Math.round(r[3]*Q);j++)C.set(key(i,j),r[4]);});
 if(!widen)return {r:rects,d:doors};
 let ch=false;
 for(const vert of [0,1]){const A=(u,v)=>vert?C.get(key(v,u)):C.get(key(u,v)),Wv=(u,v)=>A(u,v)==='W';
  const set=(u,v,t)=>{const k=vert?key(v,u):key(u,v);if(t)C.set(k,t);else C.delete(k);ch=true;};
  let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;C.forEach((t,k)=>{const[i,j]=k.split(',').map(Number);const u=vert?j:i,v=vert?i:j;if(u<u0)u0=u;if(u>u1)u1=u;if(v<v0)v0=v;if(v>v1)v1=v;});
  for(let v=v0;v<=v1;v++)for(let u=u0+1;u<=u1;u++){if(!Wv(u-1,v)||Wv(u,v))continue;let e=u;while(e<=u1&&!Wv(e,v)&&e-u<5)e++;if(e>u1||!Wv(e,v))continue;const n=e-u;if(n>4)continue;
   if(!(Wv(u-2,v)||Wv(e+1,v)))continue;let ok=true;for(let w=u;w<e;w++)if(Wv(w,v-1)||Wv(w,v+1))ok=false;if(!ok)continue;
   const T=[];for(let w=u;w<e;w++)T.push(A(w,v));
   if(T.every(t=>t==null)){const take=c=>Wv(c,v)&&!Wv(c,v-1)&&!Wv(c,v+1);let cl=0,cr=0;for(let w=u-1;take(w)&&Wv(w-1,v);w--)cl++;for(let w=e;take(w)&&Wv(w+1,v);w++)cr++;
    const need=Math.max(0,7-n);let l=Math.min(Math.floor(need/2),cl),r=Math.min(need-l,cr);l=Math.min(need-r,cl);
    for(let w=1;w<=l;w++)set(u-w,v,null);for(let w=0;w<r;w++)set(e+w,v,null);const a=u-l,b=e+r,uc=(a+b)/2/Q,vc=(v+.5)/Q;
    doors.push({x:vert?vc:uc,y:vert?uc:vc,k:'d',w:(b-a)/Q,vert});u=b;}
   else if(n<=2&&T.every(t=>t==='T'||t==='V')){for(let w=u;w<e;w++)set(w,v,'W');}}}
 if(!ch)return {r:rects,d:doors};
 const out=[],rows=new Map(),runs=[],ix=new Set(),used=new Set();C.forEach((t,k)=>{const[i,j]=k.split(',').map(Number);if(!rows.has(j))rows.set(j,[]);rows.get(j).push([i,t]);});
 rows.forEach((L,j)=>{L.sort((p,q)=>p[0]-q[0]);let s=null;const fl=()=>{if(s){runs.push([s.i,s.e,s.t,j]);ix.add(s.i+','+s.e+','+s.t+','+j);}};L.forEach(([i,t])=>{if(s&&s.t===t&&s.e===i)s.e++;else{fl();s={i,e:i+1,t};}});fl();});
 runs.sort((a,b)=>a[3]-b[3]||a[0]-b[0]);runs.forEach(([i,e,t,j])=>{const k0=i+','+e+','+t+',';if(used.has(k0+j))return;let k=j+1;while(ix.has(k0+k)&&!used.has(k0+k)){used.add(k0+k);k++;}out.push([i/Q,j/Q,e/Q,k/Q,t,id]);});
 return {r:out,d:doors};}
"""

DSORT = r"""
/* v17: back-to-front order per object (box) instead of per face: objects separated along an axis are ordered by
   which side the eye is on, so faces no longer swap order (flicker) while rotating. Faces carry ob={a:[x0,y0,z0,x1,y1,z1]}. */
function dSort(F,E){const obs=[],idx=new Map();
 for(const f of F){const o=f.ob||f;let q=idx.get(o);if(q===undefined){q=obs.length;idx.set(o,q);obs.push({a:f.ob?f.ob.a:null,f:[],r:[1e9,1e9,-1e9,-1e9],d:-1e9});}
  const O=obs[q];O.f.push(f);if(f.d>O.d)O.d=f.d;for(const p of f.P){if(p[0]<O.r[0])O.r[0]=p[0];if(p[1]<O.r[1])O.r[1]=p[1];if(p[0]>O.r[2])O.r[2]=p[0];if(p[1]>O.r[3])O.r[3]=p[1];}}
 const n=obs.length,ind=new Int32Array(n),nx=obs.map(()=>[]),ep=1e-3;
 const rel=(A,B)=>{if(!A||!B)return 0;for(let k=0;k<3;k++){if(A[k+3]<=B[k]+ep){if(E[k]>=B[k]-ep)return 1;if(E[k]<=A[k+3]+ep)return -1;}if(B[k+3]<=A[k]+ep){if(E[k]>=A[k]-ep)return -1;if(E[k]<=B[k+3]+ep)return 1;}}return 0;};
 for(let i=0;i<n;i++){const ri=obs[i].r;for(let j=i+1;j<n;j++){const rj=obs[j].r;if(ri[2]<rj[0]||rj[2]<ri[0]||ri[3]<rj[1]||rj[3]<ri[1])continue;const r=rel(obs[i].a,obs[j].a);if(r===1){nx[i].push(j);ind[j]++;}else if(r===-1){nx[j].push(i);ind[i]++;}}}
 const done=new Uint8Array(n),out=[];
 for(let c=0;c<n;c++){let b=-1;for(let i=0;i<n;i++)if(!done[i]&&!ind[i]&&(b<0||obs[i].d>obs[b].d))b=i;
  if(b<0)for(let i=0;i<n;i++)if(!done[i]&&(b<0||obs[i].d>obs[b].d))b=i;
  done[b]=1;nx[b].forEach(j=>ind[j]--);const O=obs[b];if(O.f.length>1)O.f.sort((p,q)=>q.d-p.d);for(const f of O.f)out.push(f);}
 return out;}
const obTag=(F,n0,a)=>{const o={a};for(let k=n0;k<F.length;k++)F[k].ob=o;};
"""

# marker states during real games (VP tab and marker info), territory tint, marker labels
MKS = r"""
/* v17: objective marker states during a real game (secured, looted …), owned by a player; stored in the game */
const MKSL=KT_LANG==='en'?{ctl:'controlled',con:'contested',sec:'secured',loot:'looted',tx:'transmitting',up:'upload points',intel:'intel',srch:'searched',ext:'extraction marker',cl:'cleared'}:{ctl:'kontrolliert',con:'umkämpft',sec:'gesichert',loot:'geplündert',tx:'sendet',up:'Upload-Punkte',intel:'Intel',srch:'durchsucht',ext:'Extraktionsmarker',cl:'geräumt'};
const MKSC={Secure:['sec'],Loot:['loot'],Transmission:['tx'],Upload:['up'],Intel:['intel'],Extraction:['srch','ext']};
function mksList(){const f=(MKSC[S.cfg&&S.cfg.crit]||[]);return f.concat(['ctl','con'],Object.keys(MKSL).filter(k=>!f.includes(k)&&k!=='ctl'&&k!=='con'));}
function mksGet(i){const G=g();return G&&G.mks&&G.mks[i]||null;}
function mksTxt(i){const m=mksGet(i);if(!m||(!m.st&&m.o==null))return '';return (m.st?MKSL[m.st]||m.st:'')+(m.o!=null?(m.st?' · ':'')+pname(m.o):'');}
function mksRow(i){const m=mksGet(i)||{},en=KT_LANG==='en';return `<div class="row mksr" style="margin:4px 0;gap:6px;align-items:center"><b class="sm" style="min-width:34px">${en?'Obj.':'Ziel'} ${i+1}</b><select data-mks="o" data-i="${i}" aria-label="${en?'Player':'Spieler'}" style="width:auto"><option value="">${en?'no player':'kein Spieler'}</option>${[0,1].filter(s=>!(s==1&&pve()&&false)).map(s=>`<option value="${s}" ${m.o===s?'selected':''}>${esc(pname(s))}</option>`).join('')}</select><select data-mks="st" data-i="${i}" aria-label="${en?'State':'Zustand'}" style="width:auto"><option value="">${en?'no state':'kein Zustand'}</option>${mksList().map(k=>`<option value="${k}" ${m.st===k?'selected':''}>${esc(MKSL[k])}</option>`).join('')}</select></div>`;}
function mksBox(){const G=g();if(!G)return '';const L=curLay();if(!L||!L.mk||!L.mk.length)return '';const en=KT_LANG==='en';
 return `<div class="box"><h3>${en?'Objective markers':'Ziel-Marker'}</h3><p class="hint">${en?'Set who holds each marker and its Crit Op state (secured, looted …). The 3D map colours the marker in that player\'s colour and labels it.':'Lege fest, wer welchen Marker hält und seinen Crit-Op-Zustand (gesichert, geplündert …). Die 3D-Karte färbt den Marker in der Farbe des Spielers und beschriftet ihn.'}</p>${L.mk.map((m,i)=>mksRow(i)).join('')}</div>`;}
document.addEventListener('change',e=>{const t=e.target;if(!t||!t.dataset||!t.dataset.mks)return;const G=g();if(!G)return;G.mks=G.mks||{};const i=+t.dataset.i;const m=G.mks[i]=G.mks[i]||{};
 if(t.dataset.mks==='o')m.o=t.value===''?null:+t.value;else m.st=t.value||null;save();try{K.redraw();K.info();}catch(er){}try{if(!$('p-vp').hidden)renderVP();}catch(er){}});
"""

def main_patches(R):
    # ---------- items 1 & 3: Chapter Tactics as keywords and expandable boxes ----------
    R("['=nr|xdef','Extra Defence','Extra Defence','','',''],",
      "['=nr|xdef','Extra Defence','Extra Defence','','',''],['=ctx|Aggressive','Aggressive','Aggressive','','',''],['=ctx|Dueller','Dueller','Dueller','','',''],['=ctx|Resolute','Resolute','Resolute','','',''],['=ctx|Stealthy','Stealthy','Stealthy','','',''],['=ctx|Mobile','Mobile','Mobile','','',''],['=ctx|Hardy','Hardy','Hardy','','',''],['=ctx|Sharpshooter','Sharpshooter','Sharpshooter','','',''],['=ctx|Siege Specialist','Siege Specialist','Siege Specialist','','',''],", 2)
    # Engage / Conceal keywords coloured
    R("sp.className='kw';sp.dataset.a", "sp.className='kw'+(e[0]==='eng'?' kwE':e[0]==='con'?' kwC':'');sp.dataset.a", 2)
    # info popup for a single Chapter Tactic
    R(" if(ty==='kw')return kwInfo(r[1]);",
      " if(ty==='kw')return kwInfo(r[1]);\n if(ty==='ctx'){const v=r.slice(1).join('|');if(!CTX[v])return null;return {t:v,s:'Chapter Tactic · Angels of Death',h:`<p>${esc(CTX[v])}</p><p class=\"hint\">${KT_LANG==='en'?'Each Angels of Death kill team selects a primary and a secondary Chapter Tactic; all its operatives have both. A Sergeant with Chapter Veteran has one more.':'Jedes Angels-of-Death-Team wählt eine primäre und eine sekundäre Chapter Tactic; alle seine Operatoren haben beide. Ein Sergeant mit Chapter Veteran hat eine weitere.'}</p>${srcLinks('angel-of-death')}`};}", 2)
    # helper: expandable boxes
    R("/* ================= FACTION RULES & OPERATIVE ABILITIES (switchable in the setup) ================= */",
      "function ctDet(list){list=(list&&list.length?list:Object.keys(CTX)).filter(k=>CTX[k]);return `<div class=\"ctds\">${list.map(k=>`<details class=\"ctd\"><summary>${esc(k)}</summary><p>${esc(CTX[k])}</p></details>`).join('')}</div>`;}\n/* ================= FACTION RULES & OPERATIVE ABILITIES (switchable in the setup) ================= */", 2)
    # German branch has its own heading text for that comment? handled in apply.py fallback
    R("<dl class=\"idl\">${Object.entries(CTX).map(([k,v])=>`<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>${srcLinks('angel-of-death')}",
      "${ctDet()}${srcLinks('angel-of-death')}", 2)
    # in-game Chapter Tactics box: boxes for the active tactics
    R("h+=`<div class=\"box\"><h3 style=\"color:${col(s)}\">${esc(pname(s))}: Chapter Tactics</h3><p class=\"sm\">",
      "h+=`<div class=\"box\"><h3 style=\"color:${col(s)}\">${esc(pname(s))}: Chapter Tactics</h3>${ctDet(cur)}<p class=\"sm\">", 2)
    # faction rule lists (rules tab and faction-rules pop-up)
    R("${f[0]==='Chapter Tactics'?esc(frCtTxt(s)):''}</li>`).join('')}</ul><p class=\"sm\">${GWPDF",
      "${f[0]==='Chapter Tactics'?esc(frCtTxt(s))+ctDet(ctAct(s)):''}</li>`).join('')}</ul><p class=\"sm\">${GWPDF", 2)
    R("${f[0]==='Chapter Tactics'?esc(frCtTxt(s)):''}</li>`).join('')}</ul>`;",
      "${f[0]==='Chapter Tactics'?esc(frCtTxt(s))+ctDet(ctAct(s)):''}</li>`).join('')}</ul>`;", 2)

    # ---------- item 6: Engage / Conceal colour on operative cards ----------
    R("<span class=\"chip\">${o.order==='E'?'Engage':'Conceal'}</span>",
      "<span class=\"chip ord${o.order==='E'?'E':'C'}\">${o.order==='E'?'Engage':'Conceal'}</span>", 2)

    # ---------- item 12: marker states ----------
    R("function renderVP(){const G=g();", MKS + "function renderVP(){const G=g();", 2)
    R(" h+=killTable();el.innerHTML=h;}", " h+=mksBox();h+=killTable();el.innerHTML=h;}", 2)

    # ---------- item 15: official map instead of the Volkus placeholder ----------
    R("function curLay(){const id=effLay();const L=id&&(LAYS[id]||offLay(id));if(L)return L;return S.cfg.kz==='volkus'?DEFLAY:emptyLay();}",
      "function defLayId(){const kz=S.cfg&&S.cfg.kz;if(!kz)return '';const pk=S.cfg.pack;const c=[pk+'-'+kz+'-1','ao25-'+kz+'-1','ao26-'+kz+'-1','ao24-'+kz+'-1'];return c.find(id=>OFFX(id)&&!isPre(id)&&offLay(id)&&offLay(id).p.length)||'';}\nfunction curLay(){const id=effLay();const L=id&&(LAYS[id]||offLay(id));if(L)return L;const d=defLayId();return d?offLay(d):emptyLay();}", 2)

    # ---------- 3D killzone (K) ----------
    R("\n/* ================= 3D KILLZONE (canvas, no library) ================= */\nconst K=(()=>{",
      "\n/* ================= 3D KILLZONE (canvas, no library) ================= */" + DOORFIX + DSORT + "const K=(()=>{", 2)
    R("let dims=true,meas=false,mA=null,mB=null,ED=null,dragE=null,",
      "let PN=[0,0],tPN=[0,0],panM=false,pm=null,dTags=[],mTags=[];let dims=true,meas=false,mA=null,mB=null,ED=null,dragE=null,", 2)
    R("function rinst(q,G){const z=RZ[q.t]||{},dz=q.z||0,mine=G.filter(r=>r[5]===q.id),key=new Set()",
      "function rinst(q,G){const z=RZ[q.t]||{},dz=q.z||0,DF=doorFix(G.filter(r=>r[5]===q.id),/^(stronghold|strongholdB|large|small|aruinL|aruinS|bunker|mruin)$/.test(q.t)),mine=DF.r,key=new Set()", 2)
    R("return{id:q.id,type:q.t,lb:q.lb!=null?q.lb:q.id,cx:q.x,cy:q.y,r:q.r||0,ras:1,boxes,",
      "return{id:q.id,type:q.t,lb:q.lb!=null?q.lb:q.id,cx:q.x,cy:q.y,r:q.r||0,ras:1,boxes,doors:DF.d,", 2)
    R("function cam(){const T=[BW()/2,BH()/2,0];", "function cam(){const T=[BW()/2+PN[0],BH()/2+PN[1],0];", 2)
    R("if(Math.abs(dy)+Math.abs(dp)+Math.abs(dd)>1e-4){yaw+=dy*k;pitch+=dp*k;dist+=dd*k;dirty=true;}",
      "if(Math.abs(dy)+Math.abs(dp)+Math.abs(dd)>1e-4){yaw+=dy*k;pitch+=dp*k;dist+=dd*k;dirty=true;}if(Math.abs(tPN[0]-PN[0])+Math.abs(tPN[1]-PN[1])>1e-3){PN[0]+=(tPN[0]-PN[0])*k;PN[1]+=(tPN[1]-PN[1])*k;dirty=true;}", 2)
    # territory tint (light) under the drop zones
    R("poly([[0,0,0],[bw,0,0],[bw,bh,0],[0,bh,0]].map(proj),'#4a4637','#2b281f');\n  if(L.zn)",
      "poly([[0,0,0],[bw,0,0],[bw,bh,0],[0,bh,0]].map(proj),'#4a4637','#2b281f');\n  if(!L.zn&&!L.empty){const ta=ca.replace('.28','.09'),tb=cb.replace('.28','.09');if(dz.ax==='y'){poly([[0,0,.005],[bw,0,.005],[bw,bh/2,.005],[0,bh/2,.005]].map(proj),ta);poly([[0,bh/2,.005],[bw,bh/2,.005],[bw,bh,.005],[0,bh,.005]].map(proj),tb);}else{poly([[0,0,.005],[bw/2,0,.005],[bw/2,bh,.005],[0,bh,.005]].map(proj),ta);poly([[bw/2,0,.005],[bw,0,.005],[bw,bh,.005],[bw/2,bh,.005]].map(proj),tb);}}\n  if(L.zn)", 2)
    # faces per object + depth order
    R("faces=[];pieces.forEach(p=>p.boxes.forEach(bx=>boxFaces(bx,p.id,sel===p.id)));",
      "faces=[];pieces.forEach(p=>p.boxes.forEach(bx=>{const n0=faces.length;boxFaces(bx,p.id,sel===p.id);const xs=bx.C.map(c=>c[0]),ys=bx.C.map(c=>c[1]);obTag(faces,n0,[Math.min(...xs),Math.min(...ys),bx.z0,Math.max(...xs),Math.max(...ys),bx.z1]);}));", 2)
    # markers: 40 mm, pickable, owner colour
    R("if(mk||ED)L.mk.forEach(({x,y,o})=>{const r=0.6,bc=MKC[o]||[233,215,122];",
      "if(mk||ED)L.mk.forEach(({x,y,o},mi)=>{const r=0.79,bc=MKC[o]||[233,215,122],n0=faces.length,ms=!ED&&mksGet(mi);if(ms&&ms.o!=null)ring(x,y,r+0.28,ms.o?'rgba(65,169,201,.95)':'rgba(224,72,62,.95)',4,ms.st==='con'?[6,4]:null);else ring(x,y,r+0.22,'rgba(255,248,220,.75)',2);", 2)
    R("pid:'m',sc:o==='k'?'rgba(230,226,214,.8)':'rgba(20,18,14,.6)'});});",
      "pid:'m',sc:o==='k'?'rgba(230,226,214,.8)':'rgba(20,18,14,.6)'});for(let k=n0;k<faces.length;k++)faces[k].pid='mk:'+mi;obTag(faces,n0,[x-r,y-r,0,x+r,y+r,0.3]);});", 2)
    R("  faces.sort((p,q)=>q.d-p.d);\n  faces.forEach(f=>poly(f.P,f.col,f.sc||(f.ns?f.col:'rgba(20,18,14,.55)')));",
      "  faces=dSort(faces,ortho?[BW()/2,BH()/2,1e6]:C0.e);\n  faces.forEach(f=>poly(f.P,f.col,f.sc||(f.ns?f.col:'rgba(20,18,14,.55)')));", 2)
    # door and marker labels (tappable)
    R("  if(L.ov)ovTop(L.ov);\n  if(lbl){",
      "  if(L.ov)ovTop(L.ov);\n  dTags=[];mTags=[];if(lbl&&!ED){const en=KT_LANG==='en';pieces.forEach(p=>(p.doors||[]).forEach((d,i)=>{const s=d.k==='h'?(en?'Hatch':'Luke'):d.k==='b'?(en?'Breach':'Bresche'):(en?'Door':'Tür');const q=proj([d.x,d.y,d.k==='d'?2.3:2.9]);cx.font='600 11px Barlow,sans-serif';cx.textAlign='center';const w=cx.measureText(s).width+8,on=sel==='door:'+p.id+':'+i;cx.fillStyle=on?'rgba(150,40,34,.95)':'rgba(70,58,46,.92)';cx.fillRect(q[0]-w/2,q[1]-8,w,15);cx.strokeStyle='#d9b77a';cx.lineWidth=1;cx.strokeRect(q[0]-w/2+.5,q[1]-7.5,w-1,14);cx.fillStyle='#f3e6c8';cx.fillText(s,q[0],q[1]+3);dTags.push([q[0]-w/2,q[1]-8,w,15,'door:'+p.id+':'+i]);}));}\n  if((lbl||sel)&&!ED&&(mk||ED))L.mk.forEach((m,i)=>{const en=KT_LANG==='en',st=mksTxt(i);const s=(en?'Objective ':'Ziel ')+(i+1)+(st?' · '+st:'');const q=proj([m.x,m.y,0.95]);cx.font='700 11.5px Barlow,sans-serif';cx.textAlign='center';const w=cx.measureText(s).width+10,ms=mksGet(i),on=sel==='mk:'+i;cx.fillStyle=ms&&ms.o!=null?(ms.o?'rgba(40,130,165,.95)':'rgba(190,56,46,.95)'):on?'rgba(150,40,34,.95)':'rgba(233,215,122,.95)';cx.fillRect(q[0]-w/2,q[1]-9,w,17);cx.fillStyle=ms&&ms.o!=null||on?'#fff':'#1a1c19';cx.fillText(s,q[0],q[1]+4);mTags.push([q[0]-w/2,q[1]-9,w,17,'mk:'+i]);});\n  if(lbl){", 2)
    R("function pick(x,y){for(let i=faces.length-1;i>=0;i--){if(faces[i].pid!=='m'&&inPoly(x,y,faces[i].P))return faces[i].pid;}return null;}",
      "function pick(x,y){for(const t of dTags.concat(mTags))if(x>=t[0]&&x<=t[0]+t[2]&&y>=t[1]&&y<=t[1]+t[3])return t[4];for(let i=faces.length-1;i>=0;i--){if(faces[i].pid!=='m'&&inPoly(x,y,faces[i].P))return faces[i].pid;}return null;}", 2)
    # pan: two fingers, shift / right drag or pan mode
    R("if(pts.size===2){const[a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&!ortho){tDist=Math.max(18,Math.min(70,tDist*pinch/d));}pinch=d;if(drag)drag.mv=99;dragE=null;return;}",
      "if(pts.size===2){const[a,b]=[...pts.values()];const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch&&!ortho){tDist=Math.max(18,Math.min(70,tDist*pinch/d));}pinch=d;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;if(pm&&!ortho)panBy(mx-pm[0],my-pm[1]);pm=[mx,my];if(drag)drag.mv=99;dragE=null;return;}", 2)
    R("  if(ortho)return;tYaw-=dx*0.008;tPitch=Math.max(0.18,Math.min(1.5,tPitch+dy*0.006));});",
      "  if(ortho)return;if(panM||e.shiftKey||(e.buttons&6)){panBy(dx,dy);return;}tYaw-=dx*0.008;tPitch=Math.max(0.18,Math.min(1.5,tPitch+dy*0.006));});\n function panBy(dx,dy){const C=cam(),s=dist/FOC(),l=Math.hypot(C.f[0],C.f[1])||1,fx=C.f[0]/l,fy=C.f[1]/l,bw=BW(),bh=BH();tPN[0]=clamp(tPN[0]-C.r[0]*dx*s+fx*dy*s,-bw/2,bw/2);tPN[1]=clamp(tPN[1]-C.r[1]*dx*s+fy*dy*s,-bh/2,bh/2);idle=0;}\n cv.addEventListener('contextmenu',e=>e.preventDefault());", 2)
    R("cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);drag=null;dragE=null;});",
      "cv.addEventListener('pointerup',e=>{pm=null;up(e);});cv.addEventListener('pointercancel',e=>{pm=null;pts.delete(e.pointerId);drag=null;dragE=null;});", 2)
    R("if(c==='iso'){ortho=false;tPitch=0.72;tDist=40;",
      "if(c==='ctr'){tPN=[0,0];if(!ortho){tPitch=0.72;tDist=40;tYaw=Math.round(tYaw/(2*Math.PI))*2*Math.PI;}dirty=true;}\n  if(c==='pan'){if(ortho)return;panM=!panM;btn();}\n  if(c==='iso'){ortho=false;tPN=[0,0];tPitch=0.72;tDist=40;", 2)
    R("$('kzspin').disabled=ortho;};",
      "$('kzspin').disabled=ortho;const pb=$('kzpan');if(pb){pb.textContent=KT_LANG==='en'?'Move: '+(panM?'on':'off'):'Verschieben: '+(panM?'an':'aus');pb.classList.toggle('on',panM&&!ortho);pb.disabled=ortho;}const cb2=$('kzctr');if(cb2)cb2.textContent=KT_LANG==='en'?'Recenter':'Zentrieren';};", 2)
    R("<button data-kz=\"edit\" id=\"kzedit\">Layout bearbeiten</button>",
      "<button data-kz=\"edit\" id=\"kzedit\">Layout bearbeiten</button>\n      <button data-kz=\"pan\" id=\"kzpan\" title=\"Ein Finger verschiebt die Ansicht statt sie zu drehen\">Verschieben: aus</button>\n      <button data-kz=\"ctr\" id=\"kzctr\">Zentrieren</button>", 1)
    # door / marker info in the killzone panel
    R("  const p=pieces.find(x=>x.id===sel);\n  if(!p){el.innerHTML=",
      "  if(typeof sel==='string'&&/^(door|mk):/.test(sel)){el.innerHTML=kzSelInfo(sel);return;}\n  const p=pieces.find(x=>x.id===sel);\n  if(!p){el.innerHTML=", 2)
    R(" function info(){const el=$('kzinfo');",
      r""" function kzSelInfo(id){const en=KT_LANG==='en',a=id.split(':');const back=`<p class="sm"><button data-kz="desel" style="min-height:36px">${en?'Close':'Schließen'}</button></p>`;
  if(a[0]==='mk'){const i=+a[1],m=lay().mk[i];if(!m)return back;const G=g(),st=mksTxt(i);const MKN={or:en?'orange':'orange',g:en?'grey':'grau',k:en?'black':'schwarz',wh:en?'white':'weiß'};
   return `<h3>${en?'Objective marker':'Ziel-Marker'} ${i+1}${m.o&&MKN[m.o]?' ('+MKN[m.o]+')':''}</h3><p class="sm">X ${f1(m.x)} · Y ${f1(m.y)} · ${en?'40 mm marker (radius about 0.8")':'40-mm-Marker (Radius etwa 0,8")'}${st?' · <b>'+esc(st)+'</b>':''}</p><ul class="sm"><li>${en?'An operative contests a marker if the marker is within its control range (1").':'Ein Operator bestreitet einen Marker, wenn der Marker in seiner Kontrollreichweite (1") liegt.'}</li><li>${en?'A player controls it if the total APL of their operatives contesting it is greater than the opponent\'s.':'Ein Spieler kontrolliert ihn, wenn die APL-Summe seiner Operatoren, die ihn bestreiten, größer ist als die des Gegners.'}</li><li>${en?'Crit Op':'Crit Op'}: ${esc(S.cfg.crit||'—')}${S.cfg.crit?' – '+(en?'see the scoring tab for its rules.':'die Regeln stehen im Wertungs-Tab.'):''}</li></ul>${G?mksRow(i)+`<p class="hint">${en?'Change who holds it and its state; the map shows the player\'s colour.':'Ändere, wer ihn hält und seinen Zustand; die Karte zeigt die Farbe des Spielers.'}</p>`:`<p class="hint">${en?'During a game you can set here who holds the marker and its state (secured, looted …).':'Während eines Spiels kannst du hier festlegen, wer den Marker hält und seinen Zustand (gesichert, geplündert …).'}</p>`}${back}`;}
  const p=pieces.find(x=>x.id===a[1]),d=p&&p.doors&&p.doors[+a[2]];if(!d)return back;
  if(d.k==='h'||d.k==='b'){const D=DESC[d.k==='h'?'ghatch':'gbreach'];return `<h3>${esc(D[0])}</h3><ul class="sm">${D[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>${back}`;}
  return `<h3>${en?'Door':'Tür'} · ${esc(p.lb?p.lb+' · ':'')}${esc((DESC[p.type]||['?'])[0])}</h3><p class="sm">${en?'Opening about':'Öffnung etwa'} ${f1(d.w||1.75)} ${en?'wide in the model, so 32 mm and 40 mm bases fit through.':'breit im Modell, damit 32-mm- und 40-mm-Bases hindurchpassen.'}</p><ul class="sm"><li>${en?'Doors in Volkus ruins and strongholds are Accessible: operatives move through them normally.':'Türen in Volkus-Ruinen und Strongholds sind Accessible: Operatoren bewegen sich normal hindurch.'}</li><li>${en?'The door frame itself is Heavy terrain.':'Der Türrahmen selbst ist Heavy-Gelände.'}</li>${S.cfg.kz==='volkus'?`<li>${en?'Door Fight (Volkus, 1AP): fight an enemy on the other side of the door within 2" as if it were in control range.':'Door Fight (Volkus, 1AP): Nahkampf gegen einen Gegner auf der anderen Seite der Tür bis 2", als wäre er in Kontrollreichweite.'}</li>`:''}</ul>${back}`;}
 function info(){const el=$('kzinfo');""", 2)
    # map hint text
    R("Drag to rotate, mouse wheel or two fingers to zoom.'}",
      "Drag to rotate, mouse wheel or two fingers to zoom. Two fingers, Shift-drag, right-drag or “Move” shift the view; “Recenter” brings it back.'}", 1)
    # remove 'Load example setup' editor button (placeholder no longer used)
    R("${S.cfg.kz==='volkus'?'<button data-kz=\"ed-def\">Load example setup</button>':''}", "", 1)
    R("${S.cfg.kz==='volkus'?'<button data-kz=\"ed-def\">Beispiel-Aufbau laden</button>':''}", "", 1)
    R("function layName(id){if(!id)return S.cfg.kz==='volkus'?'Example setup':'No map';",
      "function layName(id){if(!id){const d=defLayId();return d?layName(d)+' (default)':'No map';}", 1)
    R("function layName(id){if(!id)return S.cfg.kz==='volkus'?'Beispiel-Aufbau':'Keine Karte';",
      "function layName(id){if(!id){const d=defLayId();return d?layName(d)+' (Standard)':'Keine Karte';}", 1)
    R("<option value=\"\">${C.kz==='volkus'?'Example setup':'No map'}</option>",
      "<option value=\"\">${defLayId()?'Default: '+layName(defLayId()):'No map'}</option>", 1)
    R("<option value=\"\">${C.kz==='volkus'?'Beispiel-Aufbau':'Keine Karte'}</option>",
      "<option value=\"\">${defLayId()?'Standard: '+layName(defLayId()):'Keine Karte'}</option>", 1)
    # translation table for the static buttons
    R("'Kartenansicht':'Map view','3D-Ansicht':'3D view',",
      "'Kartenansicht':'Map view','3D-Ansicht':'3D view','Verschieben: aus':'Move: off','Zentrieren':'Recenter','Ein Finger verschiebt die Ansicht statt sie zu drehen':'One finger moves the view instead of rotating it',", 1)

def test_hook(R):
    R(" new ResizeObserver(resize).observe(cv);\n requestAnimationFrame(loop);",
      " window.KTK={setSel:v=>{sel=v;dirty=true;info();},doors:()=>pieces.map(p=>[p.id,p.type,(p.doors||[]).map(d=>d.k+(d.w?d.w:'')).join(' ')]),cmd:c=>cmd(c)};\n new ResizeObserver(resize).observe(cv);\n requestAnimationFrame(loop);", 2)
