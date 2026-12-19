import re,sys
src,dst=sys.argv[1],sys.argv[2]
s=open(src).read()
D='/tmp/w/v13/'
def rd(n): return open(D+n).read().rstrip('\n')
def block(head):
    k="h:T('"+head+"'"
    i=s.index(k); a=s.rfind('\nst({',0,i)+1
    m=re.compile(r'\n(st\(\{|chap\(|/\* )').search(s,i)
    return a,m.start()+1
def rep(heads,new):
    global s
    a,_=block(heads[0]); _,b=block(heads[-1])
    s=s[:a]+new+'\n'+s[b:]
rep(['Setting up equipment','Deployment'],rd('steps_setup.js'))
rep(['Sniper: Optics and a shot'],rd('steps_tp1.js'))
rep(['Moving into position'],rd('steps_tp1b.js'))
rep(['Icon Bearer secures the centre'],rd('steps_tp2.js'))
rep(['Plaguecaster climbs the ladder'],rd('steps_tp2b.js'))
rep(['Heavy Gunner finishes the Warrior','Heavy bolter, twice','Taking positions'],rd('steps_tp2c.js'))
rep(['Fighter charges the Gunner','Grenadier plants the banner','Champion against Grenadier','Sergeant: two shots from behind the barricade','Bombardier against the barricade','Heavy Intercessor repositions'],rd('steps_tp3.js'))
rep(['Sniper: Optics again'],rd('steps_tp4.js'))
rep(['Champion clears the centre'],rd('steps_tp4b.js'))
rep(['Sergeant takes the banner'],rd('steps_tp4c.js'))
rep(['The last activation'],rd('steps_tp4d.js'))
def one(a,b):
    global s
    assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
# warrior and mines
one("ring(15.6,12.0,1.45,null,'#ff6a5a')","ring(15.75,11.3,1.37,null,'#ff6a5a')")
one("tx(16.0,14.3,T('Door','Tür'),2.6)","tx(16.25,14.1,T('Door','Tür'),2.6)")
one("he comes within 1\" of the Plague Marines\\' <b>Mines</b>","he comes within 1\" of the Plague Marines\\' <b>Mines</b> at the end of the light rubble")
one("Unterwegs kommt er bis 1\" an die <b>Minen</b> der Plague Marines.","Unterwegs kommt er am Ende der Light Rubble bis 1\" an die <b>Minen</b> der Plague Marines.")
# blight grenade counteract: sergeant now at 17.55,13.35
one("ring(17.75,13.4,2,'Blast 2\"','#a6c25b')","ring(17.55,13.35,2,'Blast 2\"','#a6c25b')")
one("at the Sergeant, 3.4\" away","at the Sergeant, 3.6\" away")
one("auf den 3,4\" entfernten Sergeant","auf den 3,6\" entfernten Sergeant")
one("f:()=>({x:19,y:12.6,z:0,d:15,yaw:0.2,p:0.85})","f:()=>({x:19,y:12.6,z:0,d:15,yaw:0.2,p:0.85})")
open(dst,'w').write(s)
print('ok',s.count('\nst({'))
