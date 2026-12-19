// Ustaz sahib ki kitab «Siraji — Tamaam Sawalaat» ke masail: app ke jawab kitab se milana.  node kitab-check.js
const E=require('./engine.js');
const M=require('./kitab-masail.json');
const g=(a,b)=>b?g(b,a%b):a;
const fr=s=>{s=String(s);const[p,q]=s.split('/');return [Number(p),Number(q||1)]};
const eq=(a,b)=>a[0]*b[1]===b[0]*a[1];
const out=[];
for(const m of M){
  const o={...m};
  if(m.heirs.amm){o.status='unsupported';o.why='چچا (عم) ابھی ایپ میں نہیں';out.push(o);continue;}
  const H={...m.heirs};let jn=H.jadda_umm||0;o.jaddaN=jn;
  if(jn===2&&!H.ab&&!H.jadda_ab){delete H.jadda_umm;H.jadda_ab=1;H.jadda_umm=1;o.jmap='دادی + نانی'}
  else if(jn===3&&!H.ab){delete H.jadda_umm;H.jadda_jadd=1;H.jadda_umm_ab=1;H.jadda_umm_umm=1;o.jmap='پردادی، دادی کی ماں، پرنانی'}
  else if(jn>3||(jn>1)){o.jmanyz=true;H.jadda_umm=1}
  o.input=H;
  let r;try{r=E.solve(H);}catch(e){o.status='error';o.why=String(e);out.push(o);continue;}
  if(r.status&&r.status!=='ok'&&!r.groups){o.status='error';o.why=r.status;out.push(o);continue}
  const app={};for(const gr of r.groups){const v=gr.blocked?0:(gr.inTasheeh||0);const k=(gr.key.startsWith('jadda_')&&m.heirs.jadda_umm)?'jadda_umm':gr.key;app[k]=(app[k]||0)+v;}
  o.app=app;o.appBase=r.tasheeh;o.flags=r.flags;o.asl=r.aslMasla;o.awl=r.awlBase;
  let ok=true;const diff=[];
  for(const k of Object.keys(m.heirs)){
    const b=[m.book[k]||0,m.base], a=[app[k]||0,r.tasheeh];
    if(!eq(a,b)){ok=false;diff.push(k)}
  }
  o.match=ok;o.diff=diff;o.sameBase=(r.tasheeh===m.base);
  if(m.tarka!=null){const T=fr(m.tarka);o.money={};
    for(const k in app){const n=T[0]*app[k],d=T[1]*r.tasheeh,G=g(n,d);o.money[k]=(n/G)+(d/G>1?'/'+(d/G):'')}
    if(m.bt){o.moneyOk=Object.keys(m.bt).every(k=>{const per=fr(m.bt[k]);const c=m.heirs[k];const tot=[T[0]*app[k],T[1]*r.tasheeh];return eq([per[0]*c,per[1]],tot)||eq(per,tot)})}
  }
  if(m.cat==='qaul'){ // Ibn Mas'ud: mahroom beta hajb-e-nuqsan — app ka chhupa button
    const r2=E.solve(H,{mChild:true}); o.ibnMasud=Object.keys(m.heirs).every(k=>{const g2=r2.groups.find(x=>x.key===k);return eq([g2?g2.inTasheeh:0,r2.tasheeh],[m.book[k]||0,m.base])}); if(o.ibnMasud){ok=true;o.diff=[];}
  }
  o.status=ok?'ok':'diff';out.push(o);
}

const c={};out.forEach(o=>{const k=o.cat+':'+o.status;c[k]=(c[k]||0)+1});console.log(c);
out.filter(o=>o.status!=='ok'&&o.status!=='unsupported').forEach(o=>console.log(o.id,o.cat,o.status,JSON.stringify(o.heirs),'book',o.base,JSON.stringify(o.book),'app',o.appBase,JSON.stringify(o.app),o.why||''));
out.filter(o=>o.money).forEach(o=>console.log('$',o.id,o.moneyOk,JSON.stringify(o.money)));
