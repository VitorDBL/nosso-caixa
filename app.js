/* Nosso Caixa — finanças do casal */
{
const pad=n=>String(n).padStart(2,'0');
const MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const I={
 home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
 list:'<path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 pie:'<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
 menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',
 eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 eyeoff:'<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8M6.6 6.6A17 17 0 0 0 2 12s3.6 7 10 7a10 10 0 0 0 4.4-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
 left:'<path d="M15 18l-6-6 6-6"/>',right:'<path d="M9 18l6-6-6-6"/>',x:'<path d="M18 6L6 18M6 6l12 12"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
 up:'<path d="M12 19V5M5 12l7-7 7 7"/>',down:'<path d="M12 5v14M19 12l-7 7-7-7"/>',
 upload:'<path d="M12 15V3M7 8l5-5 5 5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>',
 piggy:'<path d="M5 11a7 7 0 0 1 7-6h1a7 7 0 0 1 6.6 4.7L21 10v4l-2 .5-1.5 2.5V20h-3v-2h-4v2H7.5v-3A6 6 0 0 1 5 11z"/><path d="M15.5 10h.01M3 9.5c0 1.5 1 2.5 2 2.5"/>',
 card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h3"/>',
 cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
 wallet:'<path d="M20 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6"/><path d="M17 14h.01"/>',
 gauge:'<path d="M12 14l4-4"/><path d="M3.3 17a10 10 0 1 1 17.4 0"/>',
 calc:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
 heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>',
 out:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>',
 bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
 bell:'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
 copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
 check:'<path d="M5 12l5 5L20 7"/>',
 download:'<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4"/>'
};
const CI={
 'Moradia':[330,'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],
 'Contas da casa':[45,'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'],
 'Mercado':[150,'<path d="M3 4h2l2.4 11h11L21 7H6.2"/><circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/>'],
 'Alimentação':[20,'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 0-3 2-3 5s1 4 3 4v9"/>'],
 'Delivery':[5,'<path d="M6 7h12l-1 13H7zM9 7a3 3 0 0 1 6 0"/>'],
 'Transporte':[210,'<path d="M5 17h14M6 17l1.5-6.5h9L18 17M7.5 17v2.5M16.5 17v2.5M4 11h2M18 11h2"/>'],
 'Saúde':[350,'<path d="M12 21s-8-5-8-11a4.5 4.5 0 0 1 8-3 4.5 4.5 0 0 1 8 3c0 6-8 11-8 11z"/>'],
 'Lazer':[275,'<path d="M12 3l2.6 5.6 6 .7-4.5 4 1.2 6L12 16.5 6.7 19.3l1.2-6-4.5-4 6-.7z"/>'],
 'Viagem':[190,'<path d="M10.5 13.5L3 11l18-7-7 18-2.5-7.5z"/>'],
 'Compras':[300,'<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>'],
 'Educação':[230,'<path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM8 7h7"/>'],
 'Assinaturas':[260,'<path d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4"/>'],
 'Pets':[30,'<circle cx="6" cy="10" r="1.8"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="18" cy="10" r="1.8"/><path d="M12 12c-3 0-5 3-5 5.5 0 1.5 1.5 2 5 2s5-.5 5-2C17 15 15 12 12 12z"/>'],
 'Presentes':[340,'<path d="M4 10h16v10H4zM3 7h18v3H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>'],
 'Cuidados pessoais':[315,'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>'],
 'Outros':[0,'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'],
 'Fatura':[260,I.card],'Entrada':[150,'<path d="M12 5v14M19 12l-7 7-7-7"/>']};
const CATS=Object.keys(CI).filter(c=>!['Fatura','Entrada'].includes(c));
const CATR=['Salário','Freela','Reembolso','Rendimentos','Recarga VR','Presente','Venda','Outros'];
const MEIO={banco:'Conta',vr:'VR',credito:'Crédito'};
const REGRAS=[[/ifood|rappi|ze delivery|aiqfome|99food|delivery/,'Delivery'],[/acai|crepe|galeteria|lanche|sorvet|pastel|beer|coxinh|torta|restaur|lanchon|padaria|burger|pizz|cafe|starbucks|mcdonald|bk |outback|sushi|bar |boteco|churras/,'Alimentação'],
[/hirota|nutricar|avicultura|minimercado|mercad|carrefour|pao de acucar|assai|atacad|extra |dia supermerc|sams|hortifrut|oba |sonda|zaffari|st marche/,'Mercado'],[/lavarapido|lava rapido|financ veic|frogway|uber|99 |99app|99pop|posto|shell|ipiranga|br mania|metro|cptm|sptrans|bilhete|estacion|sem parar|veloe|conectcar|combust|onibus/,'Transporte'],
[/netflix|spotify|prime video|amazon prime|disney|hbo|max |globoplay|youtube|apple\.com|icloud|google one|deezer|crunchyroll|chatgpt|claude|game pass|ps plus/,'Assinaturas'],
[/farmac|drogasil|droga raia|\braia\b(?! grande)|pague menos|panvel|clinic|hospital|unimed|amil|sulamerica|odonto|laborat|dentist/,'Saúde'],[/aluguel|condomin|iptu|quinto andar|imobili/,'Moradia'],
[/enel|light |sabesp|comgas|cemig|copel|vivo|claro|tim |internet|energia|luz |agua|gas /,'Contas da casa'],[/cinema|ingresso|sympla|eventim|show|steam|playstation|nintendo|riot|epic games|parque/,'Lazer'],
[/airbnb|booking|hotel|pousada|latam|gol |azul |decolar|123milhas|hurb|cvc/,'Viagem'],[/shopee|mercado livre|mercadolivre|magalu|magazine|americanas|renner|zara|shein|c&a|riachuelo|amazon|aliexpress|kabum|centauro|netshoes/,'Compras'],
[/faculdade|universid|curso|udemy|alura|livrar|escola|coursera/,'Educação'],[/petz|cobasi|pet |veterin/,'Pets'],[/salao|barbearia|cabeleir|estetica|manicure|boticario|natura|sephora/,'Cuidados pessoais']];
const S={user:null,casal:null,membros:[],itens:[],p:{p1:{},p2:{}},cfg:{},cfgId:null,L:[],F:[],K:[],C:[],A:[],T:[],B:[],mes:mesHoje(),q:'',fq:'',cat:'',ready:false};
const $=s=>document.querySelector(s);
const svg=(p,c='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="${c}">${p}</svg>`;
function mesHoje(){const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)}
function hoje(){const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const num=v=>{const n=Number(v);return isFinite(n)?n:0};
const r2=v=>Math.round(num(v)*100)/100;
const R=v=>num(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
const R0=v=>num(v).toLocaleString('pt-BR',{style:'currency',currency:'BRL',maximumFractionDigits:0});
const M=v=>`<span class="v">${R(v)}</span>`,M0=v=>`<span class="v">${R0(v)}</span>`;
const pct=(a,b)=>b>0?Math.round(a/b*100):0;
const parse=s=>{if(typeof s==='number')return s;s=String(s||'').replace(/[^\d,.-]/g,'');if(s.includes(','))s=s.replace(/\./g,'').replace(',','.');return num(parseFloat(s))};
const nome=k=>String(S.p[k]?.nome||'')||(k==='p1'?'Pessoa 1':'Pessoa 2');
const pri=k=>nome(k).split(' ')[0];
const ini=k=>(nome(k).trim().charAt(0)||'?').toUpperCase();
const cor=k=>k==='p1'?'var(--p1)':k==='p2'?'var(--p2)':'var(--mut)';
const av=(k,s=36)=>`<span class="av" style="background:${cor(k)};width:${s}px;height:${s}px;font-size:${Math.round(s/2.4)}px">${esc(ini(k))}</span>`;
function catIc(c,s=42){const[h,p]=CI[c]||(CATR.includes(c)?CI['Entrada']:CI['Outros']);return `<span class="cat" style="width:${s}px;height:${s}px;background:hsl(${h} 85% 95% / var(--ca,1));color:hsl(${h} 55% 42%)">${svg(p)}</span>`}
const catCor=c=>c==='Outros'||!CI[c]?'#b9aab3':`hsl(${CI[c][0]} 62% 58%)`;
function addMes(m,d){let[y,mo]=m.split('-').map(Number);mo+=d;while(mo>12){mo-=12;y++}while(mo<1){mo+=12;y--}return y+'-'+pad(mo)}
const diasNo=m=>{const[y,mo]=m.split('-').map(Number);return new Date(y,mo,0).getDate()};
function addMesData(d,n){const m=addMes(d.slice(0,7),n);return m+'-'+pad(Math.min(+d.slice(8,10)||1,diasNo(m)))}
const mesL=m=>{const[y,mo]=m.split('-');return MESES[+mo-1]+(y==String(new Date().getFullYear())?'':' '+y)};
const mesC=m=>MESES[+m.slice(5,7)-1].slice(0,3);
const dataL=d=>d?d.slice(8,10)+'/'+d.slice(5,7):'';
const mesDe=d=>String(d||'').slice(0,7);
function mesesAte(prazo){if(!prazo)return 0;let a=mesHoje(),n=0;while(a<=prazo&&n<600){n++;a=addMes(a,1)}return Math.max(n,1)}
const meKey=()=>S.membros.find(m=>m.user_id===S.user?.id)?.slot||'p1';
const outro=k=>k==='p1'?'p2':'p1';
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9& ]/g,' ').replace(/\s+/g,' ').trim();
const STOP=new Set(['pix','para','de','do','da','dos','das','compra','no','na','debito','credito','pagamento','pagto','enviado','recebido','devolvido','transferencia','ted','doc','mp','pag','ltda','sa','me','eireli']);
const chave=s=>norm(s).replace(/\d+/g,' ').split(' ').filter(w=>w.length>1&&!STOP.has(w)).slice(0,2).join(' ');
function guess(desc){const n=' '+norm(desc)+' ',k=chave(desc),rg=S.cfg.regras||{};if(k&&rg[k])return rg[k];for(const[re,c]of REGRAS)if(re.test(n))return c;return 'Outros'}
const guessR=d=>{const n=norm(d);return /salario|folha|pagto sal|proventos|bolsa|estagio/.test(n)?'Salário':/rendimento|juros|cdb|resgate/.test(n)?'Rendimentos':/estorno|reembolso|cashback/.test(n)?'Reembolso':'Outros'};
const sum=(a,f=x=>x.valor)=>a.reduce((s,x)=>s+num(f(x)),0);
const now=()=>new Date().toISOString();
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);

/* ---------- cálculos ---------- */
function vencMes(data,c){const[y,m,d]=String(data).split('-').map(Number);let fm=y+'-'+pad(m);if(d>=num(c.fecha||1))fm=addMes(fm,1);return num(c.vence)>num(c.fecha)?fm:addMes(fm,1)}
function fatura(c,m){const it=S.L.filter(l=>l.meio==='credito'&&l.cartao===c.id&&l.tipo!=='fatura'&&vencMes(l.data,c)===m);const total=sum(it,l=>l.tipo==='receita'?-l.valor:l.valor)+(c.inicial&&c.inicialMes===m?num(c.inicial):0);const pago=S.L.find(l=>l.tipo==='fatura'&&l.cartao===c.id&&l.mesFat===m);return{it,total,pago}}
function emAberto(c){const ms=new Set(S.L.filter(l=>l.meio==='credito'&&l.cartao===c.id&&l.tipo!=='fatura').map(l=>vencMes(l.data,c)));if(c.inicial&&c.inicialMes)ms.add(c.inicialMes);let t=0;ms.forEach(m=>{const f=fatura(c,m);if(!f.pago)t+=f.total});return t}
function fatAtual(c){const m=mesHoje();if(new Date().getDate()>num(c.vence)){const f=fatura(c,m);if(f.pago||f.total<=0)return addMes(m,1)}return m}
function creditosAuto(p,campo,t0){const val=num(campo==='banco'?p.renda:p.vrMensal),dia=num(campo==='banco'?p.diaSalario:p.diaVR);if(!val||!dia||p.autoCredito===false)return 0;
 const nw=new Date(),start=t0?new Date(t0):new Date(nw.getFullYear(),nw.getMonth(),1);let m=start.getFullYear()+'-'+pad(start.getMonth()+1),n=0,g=0;
 while(m<=mesHoje()&&g++<60){const[y,mo]=m.split('-').map(Number);const dt=new Date(y,mo-1,Math.min(dia,diasNo(m)),6);if(dt>start&&dt<=nw)n++;m=addMes(m,1)}return n*val}
const contasDe=k=>S.B.filter(b=>b.quem===k);
const principal=k=>{const cs=contasDe(k);return cs.find(c=>c.principal)||cs[0]};
const lancConta=l=>l.conta||principal(l.quem)?.id||'';
function saldoConta(c){const t0=String(c.ajustadoEm||'');let v=num(c.saldo);const isP=principal(c.quem)?.id===c.id;
 for(const l of S.L){if(l.semSaldo||l.meio!=='banco'||l.quem!==c.quem||String(l.criadoEm||'')<=t0||lancConta(l)!==c.id)continue;v+=l.tipo==='receita'?num(l.valor):-num(l.valor)}
 if(isP){for(const a of S.A)if(!a.inicial&&!a.semSaldo&&a.quem===c.quem&&String(a.criadoEm||'')>t0)v-=num(a.valor);for(const t of S.T){if(String(t.criadoEm||'')<=t0)continue;if(t.de===c.quem)v-=num(t.valor);if(t.para===c.quem)v+=num(t.valor)}v+=creditosAuto(S.p[c.quem]||{},'banco',t0)}
 return v}
function saldo(k,campo){if(campo==='banco'&&contasDe(k).length)return contasDe(k).reduce((s,c)=>s+saldoConta(c),0);const p=S.p[k]||{},t0=String(p.ajustadoEm||'');let v=num(p[campo]);
 for(const l of S.L){if(l.semSaldo||l.quem!==k||l.meio!==campo||String(l.criadoEm||'')<=t0)continue;v+=l.tipo==='receita'?num(l.valor):-num(l.valor)}
 if(campo==='banco'){for(const a of S.A)if(!a.inicial&&!a.semSaldo&&a.quem===k&&String(a.criadoEm||'')>t0)v-=num(a.valor);
  for(const t of S.T){if(String(t.criadoEm||'')<=t0)continue;if(t.de===k)v-=num(t.valor);if(t.para===k)v+=num(t.valor)}}
 return v+creditosAuto(p,campo,t0)}
function parte(k){const r1=num(S.p.p1.renda),r2=num(S.p.p2.renda);let s1=.5;if(S.cfg.divisao==='proporcional'&&r1+r2>0)s1=r1/(r1+r2);return k==='p1'?s1:1-s1}
const guard=id=>sum(S.A.filter(a=>a.cx===id));
const contrib=(id,k)=>sum(S.A.filter(a=>a.cx===id&&a.quem===k));
function calc(m){
 const Lm=S.L.filter(l=>mesDe(l.data)===m);
 const desp=Lm.filter(l=>l.tipo==='despesa'),rec=Lm.filter(l=>l.tipo==='receita'&&l.meio!=='credito');
 const pagos={};desp.forEach(l=>{if(l.fixo)pagos[l.fixo]=l});
 const fixosAt=S.F.filter(f=>f.ativo!==false);
 const fixos=sum(fixosAt.filter(f=>f.meio!=='vr'),f=>pagos[f.id]?pagos[f.id].valor:f.valor);
 const varDin=sum(desp.filter(l=>!l.fixo&&l.meio!=='vr'));
 const vrG={p1:0,p2:0};desp.filter(l=>l.meio==='vr').forEach(l=>{if(vrG[l.quem]!=null)vrG[l.quem]+=num(l.valor)});
 const extra=sum(rec.filter(l=>l.meio==='banco'&&!(l.cat==='Salário'&&num(S.p[l.quem]?.renda)>0)));
 const renda=num(S.p.p1.renda)+num(S.p.p2.renda)+extra;
 const aportes=sum(S.A.filter(a=>!a.inicial&&mesDe(a.data)===m));
 const sobra=renda-fixos-varDin-aportes;
 const minha={p1:0,p2:0},deve={p1:0,p2:0};
 for(const l of desp){const v=num(l.valor);if(l.casal){minha.p1+=v*parte('p1');minha.p2+=v*parte('p2');const o=outro(l.quem);deve[o]+=v*parte(o)}else if(minha[l.quem]!=null)minha[l.quem]+=v}
 for(const t of S.T.filter(t=>mesDe(t.data)===m)){if(deve[t.de]!=null)deve[t.de]-=num(t.valor)}
 const cats={};desp.forEach(l=>{const c=l.cat||'Outros';cats[c]=(cats[c]||0)+num(l.valor)});
 return{Lm,desp,rec,pagos,fixos,fixosAt,varDin,vrG,extra,renda,aportes,sobra,minha,deve,cats,total:sum(desp),entradas:renda}}
function mediaCat(m,n=3){const o={};let q=0;for(let i=1;i<=n;i++){const c=calc(addMes(m,-i)).cats;if(!Object.keys(c).length)continue;q++;for(const k in c)o[k]=(o[k]||0)+c[k]}for(const k in o)o[k]/=q;return o}
const ordCx=()=>{const pr={alta:0,media:1,baixa:2};return S.C.slice().sort((a,b)=>(b.reserva?1:0)-(a.reserva?1:0)||(pr[a.prio]??1)-(pr[b.prio]??1)||String(a.prazo||'9').localeCompare(String(b.prazo||'9')))};
function ritmo(id){let t=0;for(let i=0;i<3;i++)t+=sum(S.A.filter(a=>a.cx===id&&!a.inicial&&mesDe(a.data)===addMes(mesHoje(),-i)));return t/3}

/* ---------- sugestões ---------- */
function sugestoes(m,c){const out=[],med=mediaCat(m),ant=calc(addMes(m,-1));const top=Object.entries(c.cats).sort((a,b)=>b[1]-a[1]);
 const topR=top.filter(x=>x[0]!=='Outros');if(topR.length){const[cat,v]=topR[0];out.push({t:`Seu maior gasto foi ${cat}`,d:`${R(v)}, ou ${pct(v,c.total)}% de tudo que saiu em ${mesL(m)}.`})}
 for(const[cat,v]of top){const a=med[cat]||0;if(a>50&&v>a*1.25){out.push({t:`${cat} está acima do normal`,d:`${R(v)} contra uma média de ${R(a)}. São ${pct(v-a,a)}% a mais.`});break}}
 const del=c.cats['Delivery']||0;if(del>150)out.push({t:'Delivery pesou',d:`Foram ${R(del)}. Cortar metade dos pedidos libera uns ${R0(del/2)} por mês para as caixinhas.`});
 const assT=sum(S.F.filter(f=>f.cat==='Assinaturas'&&f.ativo!==false))+sum(c.desp.filter(l=>l.cat==='Assinaturas'&&!l.fixo));if(assT>0)out.push({t:'Assinaturas',d:`Somam ${R(assT)} por mês, ${R0(assT*12)} no ano. Vale ver se os dois usam todas.`});
 if(m===mesHoje()&&c.varDin>0){const d=new Date().getDate();if(d>=5)out.push({t:'Ritmo do mês',d:`Vocês gastam ${R0(c.varDin/d)} por dia fora as contas fixas. Assim o mês fecha com ${R0(c.varDin/d*diasNo(m))} no dia a dia.`})}
 const livre=c.renda-c.fixos-c.varDin,need=S.C.reduce((s,x)=>{const f=Math.max(0,num(x.meta)-guard(x.id)),n=mesesAte(x.prazo);return s+(n?f/n:0)},0);
 if(c.renda>0&&need>0)out.push({t:'Metas no prazo',d:livre>=need?`Guardando ${R0(need)} por mês vocês batem todas as metas no prazo, e ainda sobram ${R0(livre-need)}.`:`As metas pedem ${R0(need)} por mês e sobram ${R0(Math.max(0,livre))}. Priorizem a reserva.`});
 const fut=S.L.filter(l=>l.parcela&&mesDe(l.data)>m);if(fut.length)out.push({t:'Parcelas por vir',d:`Ainda faltam ${R(sum(fut))} em parcelas nos próximos meses.`});
 if(ant.total>0&&c.total>0&&m!==mesHoje()){const dif=c.total-ant.total;out.push({t:dif>0?'Mês mais caro':'Mês mais econômico',d:`${R(Math.abs(dif))} ${dif>0?'a mais':'a menos'} que em ${mesL(addMes(m,-1))}.`})}
 if(!out.length)out.push({t:'Comecem lançando',d:'Com alguns gastos lançados ou um extrato importado, as dicas aparecem aqui.'});
 return out}
function alertas(m,c){const out=[];if(m!==mesHoje())return out;const d=new Date().getDate();
 for(const f of c.fixosAt){if(c.pagos[f.id]||!f.dia||f.meio==='credito')continue;const df=num(f.dia)-d;
  if(df<0)out.push({k:'bad',t:`${f.desc} venceu dia ${f.dia}`,v:f.valor,act:'pagar',id:f.id});else if(df<=5)out.push({k:'warn',t:`${f.desc} vence ${df===0?'hoje':df===1?'amanhã':'em '+df+' dias'}`,v:f.valor,act:'pagar',id:f.id})}
 for(const k of S.K){const fm=fatAtual(k),fa=fatura(k,fm);if(fa.pago||fa.total<=0||fm!==m)continue;const df=num(k.vence)-d;if(df<=5)out.push({k:df<0?'bad':'warn',t:`Fatura ${k.nome} ${df<0?'venceu':'vence dia '+k.vence}`,v:fa.total,act:'pagfat',id:k.id})}
 const orc=S.cfg.orc||{};for(const cat in orc){const lim=num(orc[cat]),g=c.cats[cat]||0;if(lim&&g>lim)out.push({k:'bad',t:`${cat} passou do limite`,v:g-lim})}
 return out}

/* ---------- supabase ---------- */
let sb=null;
function derive(){const by=t=>S.itens.filter(i=>i.tipo===t).map(i=>({...(i.dados||{}),id:i.id}));
 S.L=by('lanc');S.F=by('fixo');S.K=by('cartao');S.C=by('cx');S.A=by('aporte');S.T=by('acerto');S.B=by('conta');
 const ps=S.itens.filter(i=>i.tipo==='pessoa');S.p={p1:{},p2:{}};ps.forEach(i=>{const sl=i.dados?.slot;if(sl==='p1'||sl==='p2')S.p[sl]={...i.dados,_id:i.id}});
 const cf=S.itens.find(i=>i.tipo==='cfg');S.cfg=cf?{...cf.dados}:{};S.cfgId=cf?.id||null}
function local(row,del){const i=S.itens.findIndex(x=>x.id===row.id);if(del){if(i>=0)S.itens.splice(i,1)}else if(i>=0)S.itens[i]=row;else S.itens.push(row);derive();render()}
async function add(tipo,dados){const d={...dados,criadoEm:dados.criadoEm||now(),criadoPor:S.user.id};const{data,error}=await sb.from('itens').insert({casal_id:S.casal.id,tipo,dados:d}).select().single();if(error)throw error;local(data);return data}
async function upd(id,patch){const cur=S.itens.find(x=>x.id===id);const dados={...(cur?.dados||{}),...patch};const{data,error}=await sb.from('itens').update({dados,atualizado_em:now()}).eq('id',id).select().single();if(error)throw error;local(data);return data}
async function del(id){const cur=S.itens.find(x=>x.id===id);const{error}=await sb.from('itens').delete().eq('id',id);if(error)throw error;if(cur)local(cur,true);return cur}
async function restaurar(row){const{data,error}=await sb.from('itens').insert({id:row.id,casal_id:row.casal_id,tipo:row.tipo,dados:row.dados}).select().single();if(error)throw error;local(data)}
async function saveCfg(patch){if(S.cfgId)return upd(S.cfgId,patch);return add('cfg',{...S.cfg,...patch})}
async function savePessoa(k,patch){const p=S.p[k];if(p&&p._id)return upd(p._id,patch);return add('pessoa',{slot:k,...patch})}
async function carregar(){const{data:mb}=await sb.from('membros').select('casal_id,user_id,slot').eq('user_id',S.user.id).limit(1);
 if(!mb||!mb.length){S.casal=null;return false}
 const cid=mb[0].casal_id;const[{data:c},{data:ms},{data:it,error}]=await Promise.all([sb.from('casais').select('*').eq('id',cid).single(),sb.from('membros').select('user_id,slot').eq('casal_id',cid),sb.from('itens').select('*').eq('casal_id',cid).limit(10000)]);
 if(error)throw error;S.casal=c;S.membros=ms||[];S.itens=it||[];derive();
 if(S.chan)sb.removeChannel(S.chan);
 S.chan=sb.channel('casal-'+cid).on('postgres_changes',{event:'*',schema:'public',table:'itens',filter:'casal_id=eq.'+cid},p=>{if(p.eventType==='DELETE')local(p.old,true);else local(p.new)})
  .on('postgres_changes',{event:'*',schema:'public',table:'membros',filter:'casal_id=eq.'+cid},async()=>{const{data}=await sb.from('membros').select('user_id,slot').eq('casal_id',cid);S.membros=data||[];render()}).subscribe();
 return true}

/* ---------- UI base ---------- */
let tT;function toast(msg,undo){const t=$('#toast');t.innerHTML=`<span>${esc(msg)}</span>`+(undo?'<button id="tundo">Desfazer</button>':'');t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),undo?6000:3000);if(undo)$('#tundo').onclick=()=>{t.classList.remove('on');undo()}}
function erro(e){console.error(e);toast(e?.message&&/[a-zà-ú]/i.test(e.message)&&e.message.length<90?e.message:'Não deu certo. Tente de novo.')}
function field(x){const v=x.value??'',w=x.when?' data-w':'';
 if(x.type==='seg')return `<div class="fl" data-k="${x.k}"${w}>${x.label?`<span>${esc(x.label)}</span>`:''}<div class="seg">${x.options.map(([a,b])=>`<label><input type="radio" name="${x.k}" value="${esc(a)}" ${String(a)===String(v)?'checked':''}><span>${esc(b)}</span></label>`).join('')}</div></div>`;
 if(x.type==='select')return `<label class="fl" data-k="${x.k}"${w}><span>${esc(x.label)}</span><select name="${x.k}">${x.options.map(([a,b])=>`<option value="${esc(a)}" ${String(a)===String(v)?'selected':''}>${esc(b)}</option>`).join('')}</select></label>`;
 if(x.type==='check')return `<label class="ck" data-k="${x.k}"${w}><input type="checkbox" name="${x.k}" ${v?'checked':''}><span>${esc(x.label)}</span></label>`;
 if(x.type==='html')return `<div data-k="${x.k}"${w}>${x.html}</div>`;
 const money=x.type==='money',t=money?'text':(x.type||'text');const val=money&&v!==''&&v!=null?num(v).toFixed(2).replace('.',','):v;
 return `<label class="fl ${x.big?'money':''}" data-k="${x.k}"${w}><span>${esc(x.label)}</span><input name="${x.k}" type="${t}" ${money?'inputmode="decimal" placeholder="R$ 0,00"':''} ${x.ph?`placeholder="${esc(x.ph)}"`:''} ${x.min!=null?`min="${x.min}"`:''} ${x.max!=null?`max="${x.max}"`:''} value="${esc(val)}" autocomplete="off"></label>`}
function vals(f,fields){const v={};for(const x of fields){if(x.type==='html')continue;const el=f.elements[x.k];if(!el)continue;v[x.k]=x.type==='check'?el.checked:x.type==='money'?parse(el.value):x.type==='number'?num(el.value):String(el.value||'').trim()}return v}
function closeM(){$('#modal').hidden=true;$('#mform').innerHTML=''}
function form(title,fields,onOk,o={}){const f=$('#mform');f.className='sheet'+(o.wide?' wide':'');
 f.innerHTML=`<div class="hd" style="margin:0"><h2>${esc(title)}</h2><button type="button" class="ic" data-x aria-label="Fechar" style="box-shadow:none;background:var(--soft)">${svg(I.x)}</button></div>${o.intro?`<p class="mut sm">${o.intro}</p>`:''}`+fields.map(field).join('')+
 `<div class="acts">${o.del?`<button type="button" class="btn3 danger" data-del>${esc(o.del.label||'Excluir')}</button>`:''}<span class="sp"></span>${o.noOk?'':`<button class="btn" type="submit" ${o.del?'':'style="flex:1"'}>${esc(o.ok||'Salvar')}</button>`}</div>`;
 const up=()=>{const v=vals(f,fields);for(const x of fields)if(x.when){const el=f.querySelector(`[data-k="${x.k}"]`);if(el)x.when(v)?el.removeAttribute('data-hide'):el.setAttribute('data-hide','')}o.onChange&&o.onChange(v,f)};
 f.oninput=up;f.onchange=up;up();
 f.querySelectorAll('[data-x]').forEach(b=>b.onclick=closeM);
 if(o.del)f.querySelector('[data-del]').onclick=async()=>{closeM();try{await o.del.fn()}catch(e){erro(e)}};
 f.onsubmit=async e=>{e.preventDefault();const v=vals(f,fields);const miss=fields.find(x=>x.req&&(!x.when||x.when(v))&&!v[x.k]);if(miss){toast('Preencha: '+miss.label);return}closeM();try{await onOk(v)}catch(err){erro(err)}};
 $('#modal').hidden=false;o.mount&&o.mount(f);if(matchMedia('(min-width:901px)').matches)setTimeout(()=>{const fi=f.querySelector('input:not([type=radio]):not([type=checkbox])');fi&&fi.focus()},30)}
function confirmar(titulo,texto,botoes){const f=$('#mform');f.className='sheet';f.innerHTML=`<h2>${esc(titulo)}</h2><p class="mut">${esc(texto)}</p><div class="acts"><button type="button" class="btn3" data-x>Cancelar</button><span class="sp"></span>${botoes.map((b,i)=>`<button type="button" class="${b.danger?'btn3 danger':'btn'}" data-b="${i}">${esc(b.label)}</button>`).join('')}</div>`;
 f.querySelector('[data-x]').onclick=closeM;f.querySelectorAll('[data-b]').forEach(b=>b.onclick=async()=>{closeM();try{await botoes[+b.dataset.b].fn()}catch(e){erro(e)}});f.onsubmit=e=>e.preventDefault();$('#modal').hidden=false}

/* ---------- shell ---------- */
const NAV=[['inicio','Início',I.home],['extrato','Extrato',I.list],['analise','Análise',I.pie],['caixinhas','Caixinhas',I.target],['mais','Mais',I.menu]];
function shell(body){const v=S.view;
 return `<div class="app"><aside class="side"><div class="logo"><i>${svg(I.heart)}</i>Nosso Caixa</div>
 ${NAV.map(([k,l,i])=>`<a class="nav ${v===k||(k==='mais'&&SUB.includes(v))?'on':''}" href="#${k}">${svg(i)}${l}</a>`).join('')}
 <div class="sp"></div><button class="btn full" data-act="lanc">${svg(I.plus)} Novo lançamento</button></aside>
 <main class="main">${body}</main>
 <nav class="bnav">${NAV.slice(0,2).map(([k,l,i])=>`<a class="${v===k?'on':''}" href="#${k}">${svg(i)}${l}</a>`).join('')}<button class="fab" data-act="lanc" aria-label="Novo lançamento">${svg(I.plus)}</button>${NAV.slice(2,4).map(([k,l,i])=>`<a class="${v===k?'on':''}" href="#${k}">${svg(i)}${l}</a>`).join('')}</nav></div>`}
const SUB=['contas','orcamento','planejar','perfil','casal','ajuda'];
function topo(t,sub,o={}){return `<div class="top">${o.back?`<a class="ic" href="#mais" aria-label="Voltar">${svg(I.left)}</a>`:''}<div><h1>${t}</h1>${sub?`<p class="mut sm">${sub}</p>`:''}</div><span class="sp"></span>${o.mes!==false?`<div class="mes"><button data-act="mprev" aria-label="Mês anterior">${svg(I.left,'')}</button><span>${esc(mesL(S.mes))}</span><button data-act="mnext" aria-label="Próximo mês">${svg(I.right)}</button></div>`:''}<button class="ic" data-act="eye" aria-label="Esconder valores">${svg(document.body.classList.contains('hide')?I.eyeoff:I.eye)}</button>${o.menu!==false?`<a class="ic hide-d" href="#mais" aria-label="Mais">${svg(I.menu)}</a>`:''}</div>`}
let raf;function render(){cancelAnimationFrame(raf);raf=requestAnimationFrame(draw)}
function draw(){const root=$('#root');
 if(!S.ready){root.innerHTML='<div class="load"><i></i></div>';return}
 if(!S.user){root.innerHTML=telaAuth();afterAuth();return}
 if(!S.casal){root.innerHTML=telaOnboard();afterOnboard();return}
 const h=(location.hash||'#inicio').slice(1);S.view=V[h]?h:'inicio';
 root.innerHTML=shell(V[S.view]());A[S.view]&&A[S.view]()}
const V={},A={};

/* ---------- auth ---------- */
function telaAuth(){const cad=S.modoCad;return `<div class="auth"><div class="art"><div class="logo" style="padding:0;color:#fff"><i style="background:#fff3">${svg(I.heart)}</i>Nosso Caixa</div>
 <div><h1>O dinheiro de vocês dois, num lugar só.</h1><p>Gastos, saldos do banco e do VR, contas do mês e caixinhas para os sonhos do casal. Cada um lança do seu celular e os dois veem tudo.</p></div>
 <div class="mock"><div><span style="opacity:.8;font-size:14px">Saldo do casal</span><b>R$ 7.240,00</b></div><div><span style="opacity:.8;font-size:14px">Caixinha Casamento</span><b>38%</b></div></div><span></span></div>
 <div class="frm"><form id="authf"><div style="display:grid;gap:14px"><h2 style="font-size:24px">${cad?'Criar conta':'Entrar'}</h2><p class="mut sm">${cad?'Cada pessoa do casal cria a sua conta.':'Que bom te ver de novo.'}</p>
 ${cad?field({k:'nome',label:'Seu nome',ph:'Como quer ser chamado'}):''}${field({k:'email',label:'E-mail',type:'email',ph:'voce@email.com'})}${field({k:'senha',label:'Senha',type:'password',ph:cad?'Mínimo de 6 caracteres':''})}
 <button class="btn full" type="submit">${cad?'Criar conta':'Entrar'}</button>
 <p class="sm mut" style="text-align:center">${cad?'Já tem conta?':'Primeira vez aqui?'} <button type="button" class="lnk" data-act="authsw">${cad?'Entrar':'Criar conta'}</button></p></div></form></div></div>`}
function afterAuth(){$('#authf').onsubmit=async e=>{e.preventDefault();const f=e.target,em=f.elements.email.value.trim(),pw=f.elements.senha.value;if(!em||pw.length<6){toast('Informe e-mail e senha de 6+ caracteres');return}
 const b=f.querySelector('[type=submit]');b.disabled=true;b.textContent='Aguarde…';
 try{if(S.modoCad){const{data,error}=await sb.auth.signUp({email:em,password:pw,options:{data:{nome:f.elements.nome.value.trim()}}});if(error)throw error;if(!data.session)toast('Conta criada. Confirme pelo e-mail e entre.')}
  else{const{error}=await sb.auth.signInWithPassword({email:em,password:pw});if(error)throw new Error(/invalid/i.test(error.message)?'E-mail ou senha incorretos':error.message)}}
 catch(err){erro(err)}b.disabled=false;b.textContent=S.modoCad?'Criar conta':'Entrar'}}
function telaOnboard(){const n=S.user?.user_metadata?.nome||'';return `<div class="auth"><div class="art"><div class="logo" style="padding:0;color:#fff"><i style="background:#fff3">${svg(I.heart)}</i>Nosso Caixa</div><div><h1>${n?'Oi, '+esc(n.split(' ')[0])+'!':'Quase lá!'}</h1><p>Um de vocês cria o caixa do casal e manda o código para o outro entrar.</p></div><span></span></div>
 <div class="frm"><div><h2>Criar o caixa do casal</h2><form id="crf" style="display:grid;gap:12px">${field({k:'nome',label:'Seu nome',value:n})}${field({k:'par',label:'Nome do seu par',ph:'Ex.: Letícia'})}<button class="btn full">Criar e pegar o código</button></form>
 <p class="mut sm" style="text-align:center;margin:10px 0">ou</p><h2>Tenho um código</h2><form id="enf" style="display:grid;gap:12px">${field({k:'nome',label:'Seu nome',value:n})}${field({k:'cod',label:'Código de 6 letras',ph:'Ex.: 7F3A9C'})}<button class="btn2" style="width:100%">Entrar no caixa</button></form>
 <button class="lnk" data-act="sair" style="justify-self:center">Sair</button></div></div></div>`}
function afterOnboard(){$('#crf').onsubmit=async e=>{e.preventDefault();const f=e.target,n=f.elements.nome.value.trim(),par=f.elements.par.value.trim();if(!n){toast('Coloque seu nome');return}
 try{const{error}=await sb.rpc('criar_casal',{p_nome:n+(par?' & '+par:'')});if(error)throw error;await carregar();await savePessoa('p1',{nome:n,autoCredito:true});if(par)await savePessoa('p2',{nome:par,autoCredito:true});
  for(const[cn,meta,prio,res]of[['Reserva de emergência',15000,'alta',true],['Viagem',5000,'alta',false],['Casamento',30000,'media',false]])await add('cx',{nome:cn,meta,prio,reserva:res,prazo:''});
  location.hash='#casal';render()}catch(err){erro(err)}};
 $('#enf').onsubmit=async e=>{e.preventDefault();const f=e.target,n=f.elements.nome.value.trim(),cod=f.elements.cod.value.trim();if(!n||!cod){toast('Preencha nome e código');return}
 try{const{error}=await sb.rpc('entrar_casal',{p_codigo:cod});if(error)throw new Error(/não encontrado|nao encontrado/i.test(error.message)?'Código não encontrado':/duas/.test(error.message)?'Este caixa já tem duas pessoas':error.message);await carregar();await savePessoa(meKey(),{nome:n});location.hash='#perfil';render();toast('Bem-vinda ao caixa do casal!')}catch(err){erro(err)}}}

/* ---------- Início ---------- */
function ring(p,size=54,w=6,col='var(--pk)'){const r=(size-w)/2,c=2*Math.PI*r;return `<svg viewBox="0 0 ${size} ${size}"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--pks)" stroke-width="${w}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,Math.max(0,p)))}"/></svg>`}
function itLanc(l){const ent=l.tipo==='receita',cat=l.tipo==='fatura'?'Fatura':ent?'Entrada':l.cat;return `<div class="it" data-act="edit" data-id="${esc(l.id)}">${catIc(cat)}<div class="tx"><b>${esc(l.desc)}</b><span>${esc(l.tipo==='fatura'?'Pagamento de fatura':l.cat)} · ${esc(pri(l.quem))}${l.casal?' · casal':''}${l.meio==='vr'?' · VR':l.meio==='credito'?' · crédito':''}</span></div><div class="vl ${ent?'pos':''}">${ent?'+ ':'− '}${M(l.valor)}${l.parcela?`<small>${esc(l.parcela)}</small>`:''}</div></div>`}
function passos(){const me=meKey(),p=S.p[me]||{},ok={
 contas:contasDe(me).length>0,renda:!!(p.renda||p.vrMensal||p.vr),cartao:S.K.some(k=>k.quem===me)||S.cfg['semCartao_'+me],cx:S.A.some(a=>a.quem===me&&a.inicial)||S.cfg['semCx_'+me],fixo:S.F.length>0,imp:S.L.some(l=>l.importado&&l.quem===me),par:S.membros.length>=2};
 if(S.cfg['passosOk_'+me])return '';const L=[['contas','Cadastre suas contas e o saldo de hoje','Inter, Itaú, Nubank… cada conta com quanto tem agora','conta'],['renda','Salário e VR','Dia que cai o salário, saldo e recarga do VR','perfil'],['cartao','Cartões e fatura atual','Quanto já está na fatura em aberto','cartao'],['cx','O que já está guardado','Quanto já tem em cada caixinha','jaguardado'],['fixo','Contas fixas','Aluguel, financiamento, luz, assinaturas','fixo'],['imp','Importe o extrato do mês','OFX, CSV ou PDF do banco','import'],['par','Convide '+pri(outro(me)),'Mande o código para entrar no mesmo caixa','par']];
 const feitos=L.filter(x=>ok[x[0]]).length;if(feitos===L.length)return '';
 return `<div class="card"><div class="hd"><div style="margin-right:auto"><h3>Primeiros passos</h3><p class="xs mut">${feitos} de ${L.length} prontos · leva uns 5 minutos</p></div><a class="lnk" href="#ajuda">Como usar</a></div><div class="bar" style="margin-bottom:6px"><i style="width:${feitos/L.length*100}%;background:var(--pk)"></i></div>
 ${L.map(([k,t,d,a])=>`<div class="it" data-act="${ok[k]?'':'passo'}" data-k="${a}" style="${ok[k]?'opacity:.55;cursor:default':''}"><span class="cat" style="width:34px;height:34px;border-radius:50%;background:${ok[k]?'color-mix(in srgb,var(--ok) 16%,transparent)':'var(--pks)'};color:${ok[k]?'var(--ok)':'var(--pk2)'}">${ok[k]?svg(I.check):svg(I.right)}</span><div class="tx"><b style="white-space:normal;${ok[k]?'text-decoration:line-through':''}">${esc(t)}</b><span>${esc(d)}</span></div></div>`).join('')}
 <button class="lnk" data-act="passosok" style="margin-top:4px">Já configurei tudo, esconder</button></div>`}
V.ajuda=()=>topo('Como usar','',{back:1,mes:false})+`<div class="card" style="max-width:720px;display:grid;gap:18px">${[
 ['1. Comece pelo dinheiro de hoje','Em Mais › Meu perfil, cadastre cada conta (Inter, Itaú, Nubank…) com o saldo que aparece no app do banco agora. Marque como principal a conta onde cai o salário. Preencha também o salário, o dia que ele cai, o saldo do VR e a recarga mensal. A partir daí o app soma e desconta sozinho.'],
 ['2. Cartões e fatura','Em Mais › Contas e cartões, cadastre cada cartão com o dia de fechamento e vencimento e o valor que já está na fatura aberta. Depois, cada compra no crédito entra na fatura certa.'],
 ['3. Caixinhas','Se já tem dinheiro guardado (cofrinho, CDB, poupança), informe em cada caixinha quanto já tem. Daí para frente, toque em Guardar sempre que separar dinheiro: sai do saldo da conta e entra na caixinha.'],
 ['4. Contas fixas','Aluguel, financiamento do carro, luz, internet, assinaturas. Elas aparecem todo mês sozinhas; é só tocar em ✓ quando pagar.'],
 ['5. Extrato do banco','Em vez de lançar tudo à mão, importe o extrato: Itaú em PDF ou OFX, Inter em CSV ou OFX, Bradesco em OFX, Nubank em CSV ou OFX. O app separa por categoria, ignora transferências entre as suas próprias contas, pagamento de fatura e aplicações, e não lança nada repetido. Importar não mexe no saldo: o saldo vem do próprio extrato.'],
 ['6. No dia a dia','Gastos rápidos pelo botão +. Marque "Dividir com…" quando o gasto for dos dois: o app calcula quem deve quanto e mostra no início. Use VR para mercado e almoço, ele aparece separado do dinheiro. Como Ticket e Alelo não exportam extrato, de vez em quando toque no VR do Início e digite o saldo que o app do cartão mostra: a diferença vira gasto no VR.'],
 ['7. Uma vez por mês','Abram a Análise juntos: veja onde mais gastaram, ajuste o Orçamento e o Plano de guardar em Planejar.']].map(([t,d])=>`<div><h3>${t}</h3><p class="mut" style="margin-top:4px">${d}</p></div>`).join('')}</div>`;
V.inicio=()=>{const m=S.mes,c=calc(m),me=meKey(),tot=['p1','p2'].reduce((s,k)=>s+saldo(k,'banco'),0),vrT=saldo('p1','vr')+saldo('p2','vr'),cxT=S.C.reduce((s,x)=>s+guard(x.id),0),fatT=S.K.reduce((s,k)=>s+emAberto(k),0),al=alertas(m,c),sg=sugestoes(m,c)[0],net=c.deve.p2-c.deve.p1;
 const prox=c.fixosAt.filter(f=>!c.pagos[f.id]&&f.dia).sort((a,b)=>num(a.dia)-num(b.dia)).slice(0,3);const ult=S.L.slice().sort((a,b)=>String(b.criadoEm).localeCompare(String(a.criadoEm))).slice(0,5);
 const h=new Date().getHours(),saud=h<5||h>=18?'Boa noite':h<12?'Bom dia':'Boa tarde';
 return topo(`${saud}, ${esc(pri(me))}`,'')+`<div class="grid g2" style="align-items:start"><div class="col">
 <div class="hero"><p class="lab">Dinheiro do casal nas contas</p><div class="big v">${R(tot)}</div><div class="duo">${['p1','p2'].map(k=>`<div class="pill"><span class="av">${esc(ini(k))}</span>${esc(pri(k))} <span class="v">${R0(saldo(k,'banco'))}</span></div>`).join('')}</div></div>
 <div class="side3"><a href="#" data-act="vrfix"><i>${svg(CI['Alimentação'][1])}</i><span><small>VR · atualizar</small><b class="v">${R0(vrT)}</b></span></a><a href="#caixinhas"><i>${svg(I.piggy)}</i><span><small>Guardado</small><b class="v">${R0(cxT)}</b></span></a><a href="#contas"><i>${svg(I.card)}</i><span><small>Faturas</small><b class="v">${R0(fatT)}</b></span></a></div>
 <div class="qa"><button data-act="lanc">${'<i>'+svg(I.down)+'</i>'}Gasto</button><button data-act="entrada"><i>${svg(I.up)}</i>Entrada</button><button data-act="guardar"><i>${svg(I.piggy)}</i>Guardar</button><button data-act="import"><i>${svg(I.upload)}</i>Importar</button></div>
 ${passos()}
 <div class="card"><div class="hd"><h3>${esc(mesL(m).replace(/^./,x=>x.toUpperCase()))}</h3><a class="lnk" href="#analise">Ver análise</a></div>
  <div class="stats"><div><p>Entrou</p><b class="pos">${M0(c.renda)}</b></div><div><p>Saiu</p><b>${M0(c.total)}</b></div><div><p>Deve sobrar</p><b class="${c.sobra<0?'neg':''}">${M0(c.sobra)}</b></div></div>
  <div class="bar" style="margin-top:14px"><i style="width:${Math.min(100,pct(c.fixos,c.renda))}%;background:var(--pk)"></i><i style="width:${Math.min(100,pct(c.varDin,c.renda))}%;background:#ff9cc0"></i><i style="width:${Math.min(100,pct(c.aportes,c.renda))}%;background:var(--p1)"></i></div>
  <p class="xs mut" style="margin-top:8px">${pct(c.fixos+c.varDin+c.aportes,c.renda)}% da renda já tem destino: contas, dia a dia e caixinhas.</p></div>
 ${al.length?`<div class="col" style="gap:10px">${al.slice(0,3).map(a=>`<div class="alert"><span class="dot" style="background:var(--${a.k})"></span><p><b>${esc(a.t)}</b> · ${M(a.v)}</p>${a.act?`<button class="btn2" style="height:36px" data-act="${a.act}" data-id="${esc(a.id)}">Paguei</button>`:''}</div>`).join('')}</div>`:''}
 ${Math.abs(net)>=1?`<div class="alert">${av(net>0?'p2':'p1',32)}<p><b>${esc(pri(net>0?'p2':'p1'))} deve ${esc(R(Math.abs(net)))}</b> para ${esc(pri(net>0?'p1':'p2'))} pelos gastos do casal</p><button class="btn2" style="height:36px" data-act="acerto">Acertar</button></div>`:''}
 </div><div class="col">
 <div><div class="hd"><h3>Caixinhas</h3><a class="lnk" href="#caixinhas">Ver todas</a></div>${S.C.length?`<div class="hs">${ordCx().map(x=>{const g=guard(x.id),p=num(x.meta)?g/x.meta:0;return `<div class="goal" data-act="cx-ver" data-id="${esc(x.id)}"><div class="gi"><div class="ring">${ring(p)}<span>${Math.round(p*100)}%</span></div><div style="min-width:0"><b style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(x.nome)}</b><span class="xs mut">${M0(g)} de ${M0(x.meta)}</span></div></div></div>`}).join('')}</div>`:`<div class="card empty">Crie a primeira caixinha</div>`}</div>
 ${sg?`<div class="tip"><i>${svg(I.bulb)}</i><div><b>${esc(sg.t)}</b><p class="sm mut">${esc(sg.d)}</p></div></div>`:''}
 ${prox.length?`<div class="card"><div class="hd"><h3>Próximas contas</h3><a class="lnk" href="#contas">Ver contas</a></div>${prox.map(f=>`<div class="it" data-act="pagar" data-id="${esc(f.id)}">${catIc(f.cat)}<div class="tx"><b>${esc(f.desc)}</b><span>dia ${esc(f.dia)} · ${esc(pri(f.quem))}</span></div><div class="vl">${M(f.valor)}</div></div>`).join('')}</div>`:''}
 <div class="card"><div class="hd"><h3>Últimos lançamentos</h3><a class="lnk" href="#extrato">Ver extrato</a></div>${ult.length?ult.map(itLanc).join(''):`<div class="empty">${svg(I.list)}<br>Nada lançado ainda. Toque em Gasto ou importe um extrato.</div>`}</div>
 </div></div>`};

/* ---------- Extrato ---------- */
V.extrato=()=>{const m=S.mes;let it=S.L.filter(l=>mesDe(l.data)===m);const f=S.fq;
 if(f==='p1'||f==='p2')it=it.filter(l=>l.quem===f);else if(f==='casal')it=it.filter(l=>l.casal);else if(f==='entradas')it=it.filter(l=>l.tipo==='receita');else if(f==='outros')it=it.filter(l=>l.tipo==='despesa'&&(l.cat||'Outros')==='Outros');
 if(S.q){const q=norm(S.q);it=it.filter(l=>norm(l.desc+' '+l.cat+' '+(l.nota||'')).includes(q))}
 it.sort((a,b)=>String(b.data).localeCompare(String(a.data))||String(b.criadoEm).localeCompare(String(a.criadoEm)));
 const grp={};it.forEach(l=>(grp[l.data]=grp[l.data]||[]).push(l));const hj=hoje(),on=addMesData(hj,0);const ontem=(()=>{const d=new Date();d.setDate(d.getDate()-1);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())})();
 const dl=d=>d===hj?'Hoje':d===ontem?'Ontem':new Date(d+'T12:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const g=sum(it.filter(l=>l.tipo==='despesa')),e=sum(it.filter(l=>l.tipo==='receita'));
 return topo('Extrato',`${it.length} lançamentos · saíram ${R(g)}${e?` · entraram ${R(e)}`:''}`)+`<div style="max-width:760px">
 <div class="search">${svg(I.search)}<input id="busca" placeholder="Buscar mercado, iFood, aluguel…" value="${esc(S.q)}"></div>
 <div class="chips">${[['','Tudo'],['p1',pri('p1')],['p2',pri('p2')],['casal','Do casal'],['entradas','Entradas'],['outros','Sem categoria']].map(([k,l])=>`<button class="chip ${f===k?'on':''}" data-act="fq" data-k="${k}">${esc(l)}</button>`).join('')}<button class="chip" data-act="import">${svg(I.upload).replace('<svg','<svg style="width:16px;height:16px"')} Importar extrato</button></div>
 <div class="card" style="padding-top:6px">${it.length?Object.keys(grp).map(d=>`<p class="day">${esc(dl(d))}</p>${grp[d].map(itLanc).join('')}`).join(''):`<div class="empty">${svg(I.list)}<br>${S.q||f?'Nada com esse filtro.':'Nenhum lançamento em '+esc(mesL(m))+'.'}</div>`}</div></div>`};
A.extrato=()=>{const b=$('#busca');if(b)b.oninput=()=>{S.q=b.value;clearTimeout(b._t);b._t=setTimeout(()=>{render();setTimeout(()=>{const n=$('#busca');if(n){n.focus();n.setSelectionRange(n.value.length,n.value.length)}},30)},250)}};

/* ---------- Análise ---------- */
function donut(parts,total){const R0_=80,w=26,C=2*Math.PI*R0_;let off=0;return `<svg viewBox="0 0 200 200"><g transform="rotate(-90 100 100)">${total>0?parts.map(([k,v])=>{const l=v/total*C,gap=parts.length>1?3:0;const s=`<circle cx="100" cy="100" r="${R0_}" fill="none" stroke="${catCor(k)}" stroke-width="${w}" stroke-dasharray="${Math.max(0,l-gap)} ${C}" stroke-dashoffset="${-off}"${S.cat&&S.cat!==k?' opacity=".25"':''}/>`;off+=l;return s}).join(''):`<circle cx="100" cy="100" r="${R0_}" fill="none" stroke="var(--pks)" stroke-width="${w}"/>`}</g><text x="100" y="94" text-anchor="middle" font-size="13" fill="var(--mut)" font-family="Manrope,system-ui,sans-serif" font-weight="600">${S.cat?esc(S.cat):'Total'}</text><text x="100" y="118" text-anchor="middle" font-size="21" font-weight="800" fill="var(--ink)" font-family="Manrope,system-ui,sans-serif" class="v">${esc(R0(S.cat?(parts.find(p=>p[0]===S.cat)||[0,0])[1]:total))}</text></svg>`}
V.analise=()=>{const m=S.mes,c=calc(m),ant=calc(addMes(m,-1)),top=Object.entries(c.cats).sort((a,b)=>b[1]-a[1]);const parts=top.slice(0,6);if(top.length>6)parts.push(['Outros',sum(top.slice(6).map(x=>({valor:x[1]})))+(parts.find(p=>p[0]==='Outros')?0:0)]);
 const sc=S.cat;const itens=sc?c.desp.filter(l=>(l.cat||'Outros')===sc):c.desp;const lojas={};itens.forEach(l=>{const k=chave(l.desc)||l.desc;(lojas[k]=lojas[k]||{n:l.desc,v:0,q:0,c:l.cat});lojas[k].v+=num(l.valor);lojas[k].q++});const tl=Object.values(lojas).sort((a,b)=>b.v-a.v).slice(0,6);
 const meses=[...Array(6)].map((_,i)=>addMes(m,i-5)).map(mm=>({mm,v:calc(mm).total}));const mx=Math.max(1,...meses.map(x=>x.v));const dif=c.total-ant.total;
 return topo('Análise',`Para onde foi o dinheiro em ${esc(mesL(m))}`)+`<div class="grid g2" style="align-items:start"><div class="col">
 <div class="card"><div class="donut">${donut(parts,c.total)}<div class="lg">${parts.length?parts.map(([k,v])=>{const a=ant.cats[k]||0,d=a?Math.round((v-a)/a*100):null;return `<button class="${sc===k?'on':''}" data-act="cat" data-c="${esc(k)}"><span class="sw" style="background:${catCor(k)}"></span><span>${esc(k)}<br><span class="xs mut">${pct(v,c.total)}% do total${d!=null&&Math.abs(d)>=10?` · ${d>0?'↑':'↓'}${Math.abs(d)}%`:''}</span></span><b>${M0(v)}</b></button>`}).join(''):'<p class="empty">Sem gastos neste mês.</p>'}</div></div></div>
 ${(c.cats.Outros||0)>c.total*.25?`<div class="tip" data-act="semcat" style="cursor:pointer"><i>${svg(I.bulb)}</i><div><b>${c.desp.filter(l=>(l.cat||'Outros')==='Outros').length} gastos estão sem categoria</b><p class="sm mut">Toque para categorizar. O app aprende e categoriza os próximos sozinho.</p></div></div>`:''}<div class="card"><div class="hd"><h3>${sc?'Onde mais gastaram em '+esc(sc):'Onde mais gastaram'}</h3>${sc?'<button class="lnk" data-act="cat" data-c="">Ver tudo</button>':''}</div>${tl.length?tl.map(t=>`<div class="it">${catIc(t.c||'Outros',38)}<div class="tx"><b>${esc(t.n)}</b><span>${t.q} ${t.q>1?'vezes':'vez'}</span></div><div class="vl">${M(t.v)}</div></div>`).join(''):'<p class="empty">Nada por aqui.</p>'}</div>
 </div><div class="col">
 <div class="card"><div class="hd"><h3>Gastos por mês</h3><span class="xs ${dif>0?'neg':'pos'} b">${ant.total?`${dif>0?'+':'−'}${esc(R0(Math.abs(dif)))} vs ${esc(mesC(addMes(m,-1)))}`:''}</span></div><div class="cols6">${meses.map(x=>`<div title="${esc(mesL(x.mm))}: ${esc(R(x.v))}"><span class="xs b v" style="color:var(--ink)">${x.v?esc(R0(x.v).replace('R$','').trim()):''}</span><i class="${x.mm===m?'cur':''}" style="height:${Math.max(4,x.v/mx*100)}px"></i><span>${esc(mesC(x.mm))}</span></div>`).join('')}</div></div>
 <div class="card"><h3 style="margin-bottom:12px">Quem gastou</h3>${['p1','p2'].map(k=>`<div class="it" style="cursor:default">${av(k)}<div class="tx"><b>${esc(pri(k))}</b><div class="bar" style="margin-top:6px"><i style="width:${pct(c.minha[k],c.total)}%;background:${cor(k)}"></i></div></div><div class="vl">${M0(c.minha[k])}<small>${pct(c.minha[k],c.total)}%</small></div></div>`).join('')}<p class="xs mut" style="margin-top:6px">Conta a parte de cada um nos gastos divididos.</p></div>
 <div class="card"><h3 style="margin-bottom:12px">Dicas do app</h3><div class="col" style="gap:10px">${sugestoes(m,c).slice(0,5).map(s=>`<div class="tip"><i>${svg(I.bulb)}</i><div><b>${esc(s.t)}</b><p class="sm mut">${esc(s.d)}</p></div></div>`).join('')}</div></div>
 </div></div>`};

/* ---------- Caixinhas ---------- */
V.caixinhas=()=>{const tot=S.C.reduce((s,x)=>s+guard(x.id),0),meta=sum(S.C,x=>x.meta);
 return topo('Caixinhas','Os sonhos de vocês, guardados aos poucos',{mes:false})+`<div class="hero" style="margin-bottom:18px"><p class="lab">Guardado no total</p><div class="big v">${R(tot)}</div><div class="duo">${['p1','p2'].map(k=>`<div class="pill"><span class="av">${esc(ini(k))}</span>${esc(pri(k))} <span class="v">${R0(sum(S.A.filter(a=>a.quem===k)))}</span></div>`).join('')}<div class="pill" style="padding-left:14px">${pct(tot,meta)}% de todas as metas</div></div></div>
 <div class="hd"><h2>Suas caixinhas</h2><button class="btn2" data-act="cx">+ Nova</button></div>
 <div class="grid g3">${ordCx().map(x=>{const g=guard(x.id),f=Math.max(0,num(x.meta)-g),n=mesesAte(x.prazo),p=num(x.meta)?g/x.meta:0;return `<div class="goal" data-act="cx-ver" data-id="${esc(x.id)}" style="gap:14px"><div class="gi"><div class="ring" style="width:64px;height:64px">${ring(p,64,7)}<span>${Math.round(p*100)}%</span></div><div style="min-width:0"><b style="font-size:17px">${esc(x.nome)}</b><br><span class="xs mut">${x.prazo?'até '+esc(mesL(x.prazo)):'sem prazo'}${x.reserva?' · reserva':''}</span></div></div>
 <div><span style="font-size:22px;font-weight:800">${M(g)}</span> <span class="sm mut">de ${M0(x.meta)}</span></div>${f>0&&n?`<p class="sm mut">Guardem <b style="color:var(--ink)">${M0(f/n)} por mês</b> para chegar no prazo</p>`:f<=0?'<span class="tag ok">Meta batida</span>':`<p class="sm mut">Faltam ${M0(f)}</p>`}
 <div style="display:flex;gap:8px"><button class="btn" style="height:42px;flex:1" data-act="cx-add" data-id="${esc(x.id)}">Guardar</button><button class="btn3" style="height:42px" data-act="cx-out" data-id="${esc(x.id)}">Resgatar</button></div></div>`}).join('')||'<div class="card empty">Nenhuma caixinha ainda.</div>'}</div>`};
function cxVer(id){const x=S.C.find(c=>c.id===id);if(!x)return;const g=guard(id),f=Math.max(0,num(x.meta)-g),n=mesesAte(x.prazo),rt=ritmo(id);let proj='';if(f<=0)proj='Meta batida!';else if(rt>0){const dt=addMes(mesHoje(),Math.ceil(f/rt));proj=`No ritmo dos últimos meses (${R0(rt)}/mês), vocês chegam em ${mesL(dt)}${x.prazo&&dt>x.prazo?', depois do prazo':''}.`}else proj='Ainda não há depósitos recentes para calcular quando chegam lá.';
 const hist=S.A.filter(a=>a.cx===id).sort((a,b)=>String(b.data).localeCompare(String(a.data))).slice(0,8);
 form(x.nome,[{k:'h',type:'html',html:`<div style="display:flex;gap:16px;align-items:center"><div class="ring" style="width:84px;height:84px">${ring(num(x.meta)?g/x.meta:0,84,9)}<span style="font-size:16px">${pct(g,x.meta)}%</span></div><div><span style="font-size:28px;font-weight:800">${M(g)}</span><br><span class="mut sm">de ${M(x.meta)}${x.prazo?' até '+esc(mesL(x.prazo)):''}</span></div></div>
 ${f>0&&n?`<div class="kv"><span class="mut">Por mês até o prazo</span><b>${M(f/n)}</b></div><div class="kv"><span class="mut">Cada um (${S.cfg.divisao==='proporcional'?'proporcional':'meio a meio'})</span><b>${M0(f/n*parte('p1'))} / ${M0(f/n*parte('p2'))}</b></div>`:''}
 ${['p1','p2'].map(k=>`<div class="kv"><span style="display:flex;gap:8px;align-items:center">${av(k,24)}${esc(pri(k))} já guardou</span><b>${M(contrib(id,k))}</b></div>`).join('')}
 <p class="sm mut" style="margin-top:8px">${esc(proj)}</p>${hist.length?`<p class="day">Movimentações</p>${hist.map(a=>`<div class="kv sm"><span>${esc(dataL(a.data))} · ${esc(pri(a.quem))} ${num(a.valor)>=0?'guardou':'resgatou'}</span><b class="${num(a.valor)>=0?'pos':''}">${num(a.valor)>=0?'+':'−'} ${M(Math.abs(a.valor))}</b></div>`).join('')}`:''}
 <div class="acts" style="margin-top:12px"><button type="button" class="btn" style="flex:1" data-act="cx-add" data-id="${esc(id)}">Guardar</button><button type="button" class="btn3" data-act="cx-out" data-id="${esc(id)}">Resgatar</button><button type="button" class="btn3" data-act="cx" data-id="${esc(id)}">Editar</button></div><button type="button" class="lnk" data-act="cx-fix" data-id="${esc(id)}" style="margin-top:6px">O valor no banco está diferente? Corrigir</button>`}],()=>{},{noOk:1})}
function cxFix(id){const x=S.C.find(c=>c.id===id);if(!x)return;const me=meKey(),atual=contrib(id,me);form('Corrigir '+x.nome,[{k:'valor',label:'Quanto você tem guardado nela hoje',type:'money',value:atual,big:1}],async v=>{const dif=r2(num(v.valor)-atual);if(!dif)return;await add('aporte',{cx:id,quem:me,valor:dif,data:hoje(),inicial:true,nota:'Ajuste de saldo'});toast('Caixinha corrigida')},{intro:'Use para acertar com o valor do cofrinho ou da aplicação no banco. O ajuste não mexe no saldo da conta.',ok:'Corrigir'})}

/* ---------- Mais ---------- */
const MENU=[['contas','Contas fixas e cartões','Aluguel, luz, faturas e limites',I.card,330],['orcamento','Orçamento','Limite de gasto por categoria',I.gauge,150],['planejar','Planejar','Simulador de metas e reserva',I.calc,260],['perfil','Meu perfil','Salário, saldos e VR',I.user,210],['casal','Nós dois','Convite, divisão das contas',I.heart,340]];
V.mais=()=>topo('Mais','',{mes:false,menu:false})+`<div class="card menu" style="max-width:640px">${MENU.map(([h,t,d,ic,hu])=>`<a href="#${h}"><span class="cat" style="background:hsl(${hu} 85% 95%);color:hsl(${hu} 55% 42%)">${svg(ic)}</span><span><span style="display:block">${t}</span><span class="xs mut" style="font-weight:500">${d}</span></span><span class="ch">${svg(I.right).replace('<svg','<svg style="width:18px;height:18px"')}</span></a>`).join('')}
 <button data-act="import"><span class="cat" style="background:hsl(190 85% 95%);color:hsl(190 55% 38%)">${svg(I.upload)}</span><span><span style="display:block">Importar extrato</span><span class="xs mut" style="font-weight:500">OFX ou CSV do Itaú, Inter, Bradesco, Nubank</span></span></button>
 <button data-act="apagarimp"><span class="cat" style="background:var(--soft);color:var(--mut)">${svg(I.x)}</span><span><span style="display:block">Desfazer importações</span><span class="xs mut" style="font-weight:500">Apaga os lançamentos que vieram de extratos</span></span></button>
 <button data-act="backup"><span class="cat" style="background:var(--soft);color:var(--mut)">${svg(I.download)}</span><span><span style="display:block">Copiar meus dados</span><span class="xs mut" style="font-weight:500">Cópia de segurança em JSON</span></span></button>
 <button data-act="sair"><span class="cat" style="background:var(--soft);color:var(--bad)">${svg(I.out)}</span><span class="danger">Sair da conta</span></button></div>`;

/* Contas e cartões */
V.contas=()=>{const m=S.mes,c=calc(m),fx=c.fixosAt.slice().sort((a,b)=>num(a.dia)-num(b.dia)),pg=fx.filter(f=>c.pagos[f.id]).length;
 return topo('Contas e cartões',`${pg} de ${fx.length} contas pagas · ${R(sum(fx))} por mês`,{back:1})+`<div class="grid g2" style="align-items:start"><div class="card"><div class="hd"><h3>Contas fixas</h3><button class="btn2" style="height:38px" data-act="fixo">+ Conta</button></div>
 ${fx.length?fx.map(f=>{const p=c.pagos[f.id];return `<div class="it" data-act="fixo" data-id="${esc(f.id)}">${catIc(f.cat)}<div class="tx"><b>${esc(f.desc)}</b><span>dia ${esc(f.dia||'?')} · ${esc(pri(f.quem))}${f.casal?' · casal':''}</span></div><div class="vl">${M(p?p.valor:f.valor)}<small>${p?'<span class="tag ok">paga</span>':''}</small></div>${p?`<button class="ic" style="box-shadow:none;background:color-mix(in srgb,var(--ok) 15%,transparent);color:var(--ok)" data-act="despagar" data-id="${esc(f.id)}" aria-label="Desmarcar">${svg(I.check)}</button>`:`<button class="ic" style="box-shadow:none;background:var(--soft);color:var(--mut)" data-act="pagar" data-id="${esc(f.id)}" aria-label="Marcar como paga">${svg(I.check)}</button>`}</div>`}).join(''):`<div class="empty">Cadastrem aluguel, luz, internet e assinaturas. Elas aparecem todo mês sozinhas.</div>`}</div>
 <div class="col"><div class="hd" style="margin:0"><h3>Cartões</h3><button class="btn2" style="height:38px" data-act="cartao">+ Cartão</button></div>
 ${S.K.length?S.K.map(k=>{const fm=fatAtual(k),fa=fatura(k,fm),ab=emAberto(k),lim=num(k.limite);return `<div class="card" style="display:grid;gap:14px"><div class="cc ${esc(k.quem)}" data-act="cartao" data-id="${esc(k.id)}" style="cursor:pointer"><div style="display:flex;justify-content:space-between"><b>${esc(k.nome)}</b><span style="opacity:.8">${esc(pri(k.quem))}</span></div><div style="align-self:end"><span style="opacity:.8;font-size:13px">Fatura de ${esc(mesL(fm))}</span><div style="font-size:26px;font-weight:800" class="v">${esc(R(fa.total))}</div><span style="opacity:.8;font-size:13px">vence dia ${esc(k.vence||'?')} · fecha dia ${esc(k.fecha||'?')}</span></div></div>
 ${lim?`<div><div class="bar"><i style="width:${Math.min(100,pct(ab,lim))}%;background:${pct(ab,lim)>=80?'var(--bad)':'var(--pk)'}"></i></div><p class="xs mut" style="margin-top:6px">${M0(ab)} usados · ${M0(lim-ab)} disponíveis</p></div>`:''}
 <div style="display:flex;gap:8px;align-items:center">${fa.pago?`<span class="tag ok">Fatura paga</span><span class="sp" style="flex:1"></span><button class="lnk" data-act="despagfat" data-id="${esc(fa.pago.id)}">Desfazer</button>`:fa.total>0?`<button class="btn" style="height:42px;flex:1" data-act="pagfat" data-id="${esc(k.id)}" data-m="${fm}">Paguei a fatura</button>`:'<span class="tag">Sem compras</span>'}</div></div>`}).join(''):`<div class="card empty">Cadastre os cartões para ver fatura e limite.</div>`}</div></div>`};

/* Orçamento */
V.orcamento=()=>{const m=S.mes,c=calc(m),orc=S.cfg.orc||{},med=mediaCat(m),cats=CATS.filter(x=>orc[x]||c.cats[x]),totO=sum(Object.values(orc).map(v=>({valor:v}))),totG=sum(Object.keys(orc).map(x=>({valor:c.cats[x]||0}))),dl=m===mesHoje()?diasNo(m)-new Date().getDate()+1:diasNo(m);
 return topo('Orçamento','Quanto dá para gastar em cada coisa',{back:1})+`<div class="hero" style="margin-bottom:18px"><p class="lab">Ainda dá para gastar em ${esc(mesL(m))}</p><div class="big v">${R(totO-totG)}</div><div class="duo"><div class="pill" style="padding-left:14px">${M0(Math.max(0,totO-totG)/Math.max(1,dl))} por dia</div><div class="pill" style="padding-left:14px">${pct(totG,totO)}% usado</div></div></div>
 <div class="card" style="max-width:760px"><div class="hd"><h3>Por categoria</h3><button class="btn2" style="height:38px" data-act="orc-sug">Sugerir pela média</button></div>
 ${cats.length?cats.map(x=>{const g=c.cats[x]||0,l=num(orc[x]),p=l?g/l:0;return `<div class="it" style="cursor:default">${catIc(x)}<div class="tx"><b>${esc(x)}</b><div class="bar" style="margin:6px 0 4px"><i style="width:${Math.min(100,p*100)}%;background:${p>1?'var(--bad)':p>.85?'var(--warn)':'var(--pk)'}"></i></div><span>${M(g)} ${l?`de ${M0(l)}${p>1?` · <b class="neg">passou ${esc(R0(g-l))}</b>`:''}`:'· sem limite'}${med[x]?` · média ${M0(med[x])}`:''}</span></div><input class="inp" style="width:104px;height:42px;text-align:right" inputmode="decimal" data-orc="${esc(x)}" value="${l?esc(l.toFixed(0)):''}" placeholder="limite" aria-label="Limite de ${esc(x)}"></div>`}).join(''):'<div class="empty">Coloque limites ou toque em Sugerir quando tiver uns meses de gastos.</div>'}
 <details style="margin-top:10px"><summary class="sm mut b" style="cursor:pointer">Limite para outra categoria</summary><div class="chips" style="flex-wrap:wrap;margin-top:10px">${CATS.filter(x=>!cats.includes(x)).map(x=>`<label class="chip" style="cursor:default">${esc(x)}<input class="inp" style="width:80px;height:30px;font-size:14px" inputmode="decimal" data-orc="${esc(x)}" placeholder="R$"></label>`).join('')}</div></details></div>`};
A.orcamento=()=>document.querySelectorAll('[data-orc]').forEach(i=>i.onchange=async()=>{const o={...(S.cfg.orc||{})},v=parse(i.value);if(v>0)o[i.dataset.orc]=v;else delete o[i.dataset.orc];try{await saveCfg({orc:o});toast('Limite salvo')}catch(e){erro(e)}});

/* Planejar */
V.planejar=()=>{const m=S.mes,c=calc(m),med=mediaCat(m),livre=c.renda-c.fixos-c.varDin;let resto=Math.max(0,livre);
 const plano=ordCx().map(x=>{const f=Math.max(0,num(x.meta)-guard(x.id)),n=mesesAte(x.prazo)||12,need=f/n,s=Math.min(need,resto);resto-=s;return{x,need,s,ja:sum(S.A.filter(a=>a.cx===x.id&&mesDe(a.data)===m))}});
 const custo=c.fixos+(Object.values(med).reduce((a,b)=>a+b,0)||c.varDin),res=S.C.find(x=>x.reserva),R5=[['Essencial',c.fixos,50],['Estilo de vida',c.varDin,30],['Futuro',c.aportes,20]];
 return topo('Planejar','',{back:1})+`<div class="grid g2" style="align-items:start"><div class="col">
 <div class="card"><h3>Plano de guardar de ${esc(mesL(m))}</h3><p class="sm mut" style="margin:4px 0 10px">Depois das contas e do dia a dia sobram <b style="color:var(--ink)">${M(livre)}</b>. A reserva vem primeiro.</p>
 ${plano.map(p=>`<div class="it" style="cursor:default">${'<div class="ring" style="width:42px;height:42px">'+ring(p.s?p.ja/p.s:0,42,5)+'</div>'}<div class="tx"><b>${esc(p.x.nome)}</b><span>${p.ja?`já guardaram ${esc(R0(p.ja))}`:'nada ainda este mês'}</span></div><div class="vl">${M0(p.s)}<small><button class="lnk" style="padding:0;font-size:12px" data-act="cx-add" data-id="${esc(p.x.id)}" data-v="${Math.max(0,p.s-p.ja).toFixed(2)}">guardar</button></small></div></div>`).join('')||'<p class="empty">Crie caixinhas primeiro.</p>'}</div>
 <div class="card"><h3>Regra 50 · 30 · 20</h3><p class="sm mut" style="margin:4px 0 14px">Metade no essencial, até 30% no estilo de vida, 20% para o futuro.</p>${R5.map(([l,v,id])=>{const p=pct(v,c.renda);return `<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between" class="sm"><b>${l}</b><span><b>${p}%</b> <span class="mut">ideal ${id}%</span></span></div><div class="bar" style="margin-top:6px;position:relative;overflow:visible"><i style="width:${Math.min(100,p)}%;background:var(--pk)"></i><span style="position:absolute;left:${id}%;top:-3px;bottom:-3px;width:2px;background:var(--ink);border-radius:2px"></span></div></div>`}).join('')}</div>
 </div><div class="col">
 <div class="card"><h3>Simulador de meta</h3><p class="sm mut" style="margin:4px 0 12px">Quanto guardar por mês, contando o rendimento.</p><div class="f2"><label class="fl"><span>Meta</span><input id="sm_meta" inputmode="decimal" value="30000"></label><label class="fl"><span>Já têm</span><input id="sm_ja" inputmode="decimal" value="0"></label><label class="fl"><span>Em quantos meses</span><input id="sm_n" type="number" min="1" value="24"></label><label class="fl"><span>Rende ao ano (%)</span><input id="sm_tx" inputmode="decimal" value="${esc(String(S.cfg.taxa??10).replace('.',','))}"></label></div><div id="sm_out" style="margin-top:14px"></div></div>
 <div class="card"><h3>Reserva de emergência</h3><p class="sm mut" style="margin:4px 0 12px">O custo de vocês é de uns ${M0(custo)} por mês.</p><div class="stats">${[3,6,12].map(n=>`<div><p>${n} meses</p><b>${M0(custo*n)}</b></div>`).join('')}</div>${res?`<p class="sm" style="margin-top:12px">Hoje a reserva cobre <b>${custo>0?(guard(res.id)/custo).toFixed(1).replace('.',','):'0'} meses</b>.</p>${custo>0?`<button class="btn2" style="margin-top:10px" data-act="res-meta" data-v="${(custo*6).toFixed(2)}">Usar 6 meses como meta</button>`:''}`:''}</div>
 </div></div>`};
A.planejar=()=>{const ids=['sm_meta','sm_ja','sm_n','sm_tx'],run=()=>{const meta=parse($('#sm_meta').value),ja=parse($('#sm_ja').value),n=Math.max(1,num($('#sm_n').value)),a=parse($('#sm_tx').value)/100,i=Math.pow(1+a,1/12)-1,fvJa=ja*Math.pow(1+i,n),falta=Math.max(0,meta-fvJa),pmt=i>0?falta*i/(Math.pow(1+i,n)-1):falta/n,total=pmt*n;
 $('#sm_out').innerHTML=`<div class="tip"><i>${svg(I.piggy)}</i><div><p class="sm mut">Guardem por mês</p><b style="font-size:26px">${M(pmt)}</b><p class="sm mut">${M0(pmt*parte('p1'))} de ${esc(pri('p1'))} e ${M0(pmt*parte('p2'))} de ${esc(pri('p2'))}. O rendimento coloca ${M0(Math.max(0,meta-ja-total))}.</p></div></div>`};ids.forEach(i=>$('#'+i).oninput=run);run()};

/* Perfil */
V.perfil=()=>{const k=meKey(),p=S.p[k]||{};return topo('Meu perfil','Seus saldos e salário ficam visíveis para os dois',{back:1,mes:false})+`<div class="card" style="max-width:620px"><form id="pf" style="display:grid;gap:14px">
 <div style="display:flex;gap:14px;align-items:center">${av(k,56)}<div><b style="font-size:18px">${esc(nome(k))}</b><br><span class="sm mut">${esc(S.user.email)}</span></div></div>
 ${field({k:'nome',label:'Nome',value:p.nome||''})}
 <div><div class="hd" style="margin:6px 0 4px"><h3>Minhas contas</h3><button type="button" class="btn2" style="height:36px" data-act="conta">+ Conta</button></div>${contasDe(k).length?contasDe(k).map(c=>`<div class="it" data-act="conta" data-id="${esc(c.id)}">${bancoIc(c.nome)}<div class="tx"><b>${esc(c.nome)}${c.principal||contasDe(k).length===1?' <span class="tag">recebe o salário</span>':''}</b><span>saldo conferido em ${esc(new Date(c.ajustadoEm||Date.now()).toLocaleDateString('pt-BR'))}</span></div><div class="vl">${M(saldoConta(c))}</div></div>`).join(''):`<p class="sm mut">Nenhuma conta ainda. Adicione cada banco com o saldo de hoje.</p>`}</div>
 <div class="f2">${field({k:'vr',label:'Saldo no VR hoje',type:'money',value:saldo(k,'vr')})}${field({k:'renda',label:'Salário líquido',type:'money',value:p.renda||''})}${field({k:'diaSalario',label:'Dia do salário',type:'number',value:p.diaSalario||'',min:1,max:31})}${field({k:'vrMensal',label:'Recarga do VR',type:'money',value:p.vrMensal||''})}${field({k:'diaVR',label:'Dia da recarga',type:'number',value:p.diaVR||'',min:1,max:31})}</div>
 ${field({k:'autoCredito',label:'Somar salário e VR ao saldo sozinho no dia certo',type:'check',value:p.autoCredito!==false})}<p class="xs mut">Depois de salvar, o app desconta os gastos e soma as entradas a partir destes saldos.</p><button class="btn">Salvar</button></form></div>`};
A.perfil=()=>{$('#pf').onsubmit=async e=>{e.preventDefault();const f=e.target,g=n=>f.elements[n].value;try{await savePessoa(meKey(),{nome:g('nome').trim()||nome(meKey()),banco:r2(saldo(meKey(),'banco')),vr:r2(parse(g('vr'))),renda:r2(parse(g('renda'))),diaSalario:num(g('diaSalario')),vrMensal:r2(parse(g('vrMensal'))),diaVR:num(g('diaVR')),autoCredito:f.elements.autoCredito.checked,ajustadoEm:now()});toast('Perfil salvo');location.hash='#inicio'}catch(err){erro(err)}}};

/* Casal */
V.casal=()=>{const dois=S.membros.length>=2;return topo('Nós dois','',{back:1,mes:false})+`<div class="grid g2" style="align-items:start"><div class="col">${!dois?`<div class="hero"><p class="lab">Código para ${esc(pri('p2'))} entrar</p><div class="big" style="letter-spacing:.12em">${esc(S.casal.codigo)}</div><p style="opacity:.9;position:relative;z-index:1">Mande o link do app e este código. Ela cria a conta, toca em “Tenho um código” e pronto.</p><button class="btn3" style="margin-top:14px;position:relative;z-index:1;color:var(--ink)" data-act="copiar">${svg(I.copy).replace('<svg','<svg style="width:18px;height:18px;vertical-align:-4px"')} Copiar convite</button></div>`:`<div class="card"><h3>Vocês dois já estão aqui</h3><div style="display:flex;gap:10px;margin-top:12px">${['p1','p2'].map(k=>`<div class="pill" style="background:var(--soft)">${av(k,26)}${esc(pri(k))}</div>`).join('')}</div></div>`}
 <div class="card"><h3>Dividir os gastos do casal</h3><p class="sm mut" style="margin:4px 0 12px">Vale para despesas marcadas como do casal e para a sugestão das caixinhas.</p><div class="seg">${[['metade','Meio a meio'],['proporcional','Pela renda']].map(([a,b])=>`<label><input type="radio" name="div" value="${a}" ${(S.cfg.divisao||'metade')===a?'checked':''}><span>${b}</span></label>`).join('')}</div><p class="sm" style="margin-top:12px">${esc(pri('p1'))} paga <b>${Math.round(parte('p1')*100)}%</b> e ${esc(pri('p2'))} paga <b>${100-Math.round(parte('p1')*100)}%</b>.</p></div></div>
 <div class="card"><h3>${esc(pri(outro(meKey())))}</h3><p class="sm mut" style="margin:4px 0 12px">${dois?'Cada um edita o próprio perfil.':'Enquanto ela não entra, você pode deixar o nome e os dados dela prontos.'}</p>${dois?'':`<form id="pf2" style="display:grid;gap:12px">${field({k:'nome',label:'Nome',value:S.p.p2.nome||''})}<div class="f2">${field({k:'renda',label:'Salário líquido',type:'money',value:S.p.p2.renda||''})}${field({k:'diaSalario',label:'Dia do salário',type:'number',value:S.p.p2.diaSalario||''})}</div><button class="btn2">Salvar</button></form>`}</div></div>`};
A.casal=()=>{document.querySelectorAll('[name=div]').forEach(r=>r.onchange=()=>saveCfg({divisao:r.value}).catch(erro));const f=$('#pf2');if(f)f.onsubmit=async e=>{e.preventDefault();try{await savePessoa('p2',{nome:f.elements.nome.value.trim(),renda:r2(parse(f.elements.renda.value)),diaSalario:num(f.elements.diaSalario.value)});toast('Salvo')}catch(err){erro(err)}}};

/* ---------- formulários ---------- */
const optsCartao=()=>S.K.map(k=>[k.id,k.nome+' · '+pri(k.quem)]);
const quemOpts=()=>[['p1',pri('p1')],['p2',pri('p2')]];
function formLanc(l,tipo){const isNew=!l;const b=l?{...l}:{tipo:tipo||'despesa',quem:meKey(),meio:'banco',data:hoje(),cat:'Mercado'};let toc=!isNew;
 const fields=[{k:'tipo',type:'seg',options:[['despesa','Gasto'],['receita','Entrada']],value:b.tipo==='fatura'?'despesa':b.tipo},
 {k:'valor',label:'',type:'money',value:b.valor??'',req:1,big:1},{k:'desc',label:'Descrição',value:b.desc,req:1,ph:'Ex.: Mercado do mês'},
 {k:'cat',label:'Categoria',type:'select',options:CATS.map(c=>[c,c]),value:CATS.includes(b.cat)?b.cat:'Outros',when:v=>v.tipo==='despesa'},
 {k:'catr',label:'Categoria',type:'select',options:CATR.map(c=>[c,c]),value:CATR.includes(b.cat)?b.cat:'Outros',when:v=>v.tipo==='receita'},
 {k:'quem',label:'De quem',type:'seg',options:quemOpts(),value:b.quem},{k:'meio',label:'Como',type:'seg',options:[['banco','Pix / débito'],['vr','VR'],['credito','Crédito']],value:b.meio},
 {k:'cartao',label:'Cartão',type:'select',options:optsCartao().length?optsCartao():[['','Cadastre um cartão em Mais']],value:b.cartao,when:v=>v.meio==='credito'},
 {k:'conta',label:'Conta',type:'select',options:S.B.map(c=>[c.id,c.nome+' · '+pri(c.quem)]),value:b.conta||principal(b.quem)?.id||'',when:v=>v.meio==='banco'&&S.B.length>1},
 {k:'parcelas',label:'Parcelas',type:'number',value:1,min:1,max:48,when:v=>isNew&&v.meio==='credito'&&v.tipo==='despesa'},
 {k:'casal',label:'Dividir com '+pri(outro(b.quem||meKey())),type:'check',value:b.casal,when:v=>v.tipo==='despesa'},
 {k:'data',label:'Data',type:'date',value:b.data},{k:'nota',label:'Observação',value:b.nota,ph:'Opcional'}];
 form(isNew?(b.tipo==='receita'?'Nova entrada':'Novo gasto'):'Editar',fields,async v=>{
  const d={tipo:v.tipo,valor:r2(v.valor),desc:v.desc,cat:v.tipo==='despesa'?v.cat:v.catr,quem:v.quem,meio:v.meio,cartao:v.meio==='credito'?v.cartao:'',conta:v.meio==='banco'?(S.B.find(c=>c.id===v.conta&&c.quem===v.quem)?.id||principal(v.quem)?.id||''):'',casal:v.tipo==='despesa'&&v.casal,data:v.data||hoje(),nota:v.nota};
  if(v.tipo==='despesa'&&d.cat!=='Outros'&&guess(d.desc)!==d.cat){const k=chave(d.desc);if(k)saveCfg({regras:{...(S.cfg.regras||{}),[k]:d.cat}}).catch(()=>{})}
  if(!isNew){await upd(l.id,d);toast('Atualizado');return}
  const n=Math.max(1,Math.min(48,Math.round(num(v.parcelas)||1)));
  if(n>1&&d.meio==='credito'){const g=uid(),pv=r2(d.valor/n);for(let i=0;i<n;i++)await add('lanc',{...d,valor:i===n-1?r2(d.valor-pv*(n-1)):pv,desc:`${d.desc} (${i+1}/${n})`,data:addMesData(d.data,i),parcela:`${i+1}/${n}`,grupo:g});toast(`${n} parcelas lançadas`)}
  else{const r=await add('lanc',d);toast('Lançado',()=>del(r.id))}
 },{del:!isNew&&{fn:()=>apagarLanc(l)},onChange:(v,f)=>{if(!toc&&v.tipo==='despesa'&&v.desc){const g=guess(v.desc);if(g!=='Outros'&&f.elements.cat.value!==g)f.elements.cat.value=g}const cs=f.elements.conta;if(cs&&v.quem){const c=S.B.find(x=>x.id===cs.value);if(!c||c.quem!==v.quem){const pc=principal(v.quem);if(pc)cs.value=pc.id}}const ck=f.querySelector('[data-k=casal] span');if(ck)ck.textContent='Dividir com '+pri(outro(v.quem||meKey()))},mount:f=>f.elements.cat.addEventListener('change',()=>toc=true)})}
async function apagarLanc(l){if(l.grupo){const grp=S.L.filter(x=>x.grupo===l.grupo);confirmar('Excluir parcela','Este lançamento faz parte de um parcelamento.',[{label:'Só esta',danger:1,fn:()=>del(l.id)},{label:`Todas (${grp.length})`,danger:1,fn:async()=>{for(const x of grp)await del(x.id);toast('Parcelamento excluído')}}]);return}
 const row=await del(l.id);toast('Excluído',()=>restaurar(row).catch(erro))}
const BANCOS={'Itaú':'#ec7000','Inter':'#ff7a00','Nubank':'#820ad1','Bradesco':'#cc092f','Santander':'#ec0000','Banco do Brasil':'#f8d117','Caixa':'#005ca9','C6':'#242424','PicPay':'#21c25e','Mercado Pago':'#00b1ea'};
function bancoIc(n){const k=Object.keys(BANCOS).find(b=>norm(n).includes(norm(b)));const c=k?BANCOS[k]:'var(--pk)';return `<span class="cat" style="background:${c};color:#fff;font-weight:800;font-size:15px">${esc((n||'?').trim().charAt(0).toUpperCase())}</span>`}
function formConta(id){const x=S.B.find(b=>b.id===id)||{quem:meKey(),principal:!contasDe(meKey()).length};form(id?'Editar conta':'Nova conta',[
 {k:'nome',label:'Banco',value:x.nome||'',req:1,ph:'Ex.: Inter, Itaú, Nubank'},{k:'h',type:'html',html:`<div class="chips" style="flex-wrap:wrap">${Object.keys(BANCOS).slice(0,6).map(b=>`<button type="button" class="chip" data-bk="${esc(b)}">${esc(b)}</button>`).join('')}</div>`},
 {k:'saldo',label:'Quanto tem nela agora',type:'money',value:id?saldoConta(x):'',big:1},{k:'quem',label:'De quem',type:'seg',options:quemOpts(),value:x.quem},
 {k:'principal',label:'É onde cai o salário',type:'check',value:x.principal}],async v=>{
 const d={nome:v.nome,quem:v.quem,saldo:r2(v.saldo),ajustadoEm:now(),principal:v.principal};
 if(v.principal)for(const c of contasDe(v.quem))if(c.id!==id&&c.principal)await upd(c.id,{principal:false});
 if(id)await upd(id,d);else{await add('conta',d);const p=S.p[v.quem];if(p&&p._id&&!p.ajustadoEm)await savePessoa(v.quem,{ajustadoEm:now()})}toast('Conta salva')},{del:id&&{fn:()=>del(id)},intro:'Coloque o saldo que aparece no app do banco agora. Daqui para frente o app atualiza sozinho com os lançamentos.',mount:f=>f.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>{f.elements.nome.value=b.dataset.bk})})}
function jaGuardado(){if(!S.C.length){formCx();return}const me=meKey();form('O que já está guardado',[...ordCx().map(x=>({k:'c_'+x.id,label:x.nome+(contrib(x.id,me)?` (você já tem ${R0(contrib(x.id,me))})`:''),type:'money',value:''})),{k:'h',type:'html',html:''}],async v=>{
 let n=0;for(const x of S.C){const val=num(v['c_'+x.id]);if(val>0){await add('aporte',{cx:x.id,quem:me,valor:r2(val),data:hoje(),inicial:true,nota:'Saldo inicial'});n++}}
 if(!n)await saveCfg({['semCx_'+me]:true});toast(n?'Valores guardados':'Ok, nada guardado ainda')},{intro:'Quanto <b>você</b> já tem separado para cada objetivo (cofrinho, CDB, poupança). Esse valor não sai do saldo da conta, porque já não está nela. Se você importou extratos com aplicações, elas já entraram: coloque aqui só o que já estava guardado antes do período do extrato.',ok:'Salvar'})}
function vrFix(){const me=meKey(),atual=saldo(me,'vr'),p=S.p[me]||{};form('Atualizar o VR',[
 {k:'cartao',label:'Qual cartão',type:'seg',options:[['Ticket','Ticket'],['Alelo','Alelo'],['VR','VR'],['Outro','Outro']],value:p.vrNome||'Ticket'},
 {k:'valor',label:'Saldo que aparece no app agora',type:'money',value:'',req:1,big:1},
 {k:'cat',label:'Os gastos desde a última vez foram mais de',type:'seg',options:[['Alimentação','Restaurante'],['Mercado','Mercado'],['Delivery','Delivery']],value:p.vrCat||'Alimentação'}],async v=>{
 const novo=r2(v.valor),dif=r2(atual-novo);
 if(Math.abs(dif)>=0.01){const ult=p.vrConferido?new Date(p.vrConferido).toLocaleDateString('pt-BR').slice(0,5):'';
  if(dif>0)await add('lanc',{tipo:'despesa',valor:dif,desc:`Gastos no ${v.cartao}${ult?' desde '+ult:''}`,cat:v.cat,quem:me,meio:'vr',data:hoje(),vrAjuste:true});
  else await add('lanc',{tipo:'receita',valor:-dif,desc:'Recarga '+v.cartao,cat:'Recarga VR',quem:me,meio:'vr',data:hoje(),vrAjuste:true})}
 await savePessoa(me,{vrNome:v.cartao,vrCat:v.cat,vrConferido:now()});toast(dif>0?`${R(dif)} de gastos no ${v.cartao} lançados`:dif<0?'Recarga registrada':'Saldo já estava certo')},
 {intro:`Ticket e Alelo não deixam exportar o extrato. Então é só abrir o app do cartão e digitar o saldo de agora: o app lança a diferença como gasto no VR. Hoje o Nosso Caixa acha que você tem <b>${esc(R(atual))}</b>.`,ok:'Atualizar'})}
function formFixo(id){const x=S.F.find(f=>f.id===id)||{quem:meKey(),meio:'banco',cat:'Moradia',dia:10};form(id?'Editar conta':'Nova conta fixa',[
 {k:'desc',label:'Nome',value:x.desc,req:1,ph:'Ex.: Aluguel'},{k:'valor',label:'Valor por mês',type:'money',value:x.valor??'',req:1},
 {k:'cat',label:'Categoria',type:'select',options:CATS.map(c=>[c,c]),value:x.cat},{k:'dia',label:'Vence dia',type:'number',value:x.dia,min:1,max:31},
 {k:'quem',label:'Quem paga',type:'seg',options:quemOpts(),value:x.quem},{k:'meio',label:'Como',type:'seg',options:[['banco','Conta / boleto'],['credito','Crédito'],['vr','VR']],value:x.meio},
 {k:'cartao',label:'Cartão',type:'select',options:optsCartao().length?optsCartao():[['','Nenhum cartão']],value:x.cartao,when:v=>v.meio==='credito'},
 {k:'casal',label:'Conta do casal (dividir)',type:'check',value:x.casal},{k:'ativo',label:'Ativa',type:'check',value:x.ativo!==false}],async v=>{
 const d={desc:v.desc,valor:r2(v.valor),cat:v.cat,dia:num(v.dia),quem:v.quem,meio:v.meio,cartao:v.meio==='credito'?v.cartao:'',casal:v.casal,ativo:v.ativo};if(id)await upd(id,d);else await add('fixo',d);toast('Conta salva')},{del:id&&{fn:()=>del(id).then(()=>toast('Conta excluída'))}})}
function pagarFixo(id){const f=S.F.find(x=>x.id===id);if(!f)return;const m=S.mes;form('Pagar '+f.desc,[{k:'valor',label:'',type:'money',value:f.valor,req:1,big:1},{k:'data',label:'Data',type:'date',value:m===mesHoje()?hoje():m+'-'+pad(Math.min(num(f.dia)||1,diasNo(m)))}],async v=>{
 await add('lanc',{tipo:'despesa',fixo:f.id,desc:f.desc,valor:r2(v.valor),cat:f.cat,quem:f.quem,meio:f.meio,cartao:f.cartao||'',casal:!!f.casal,data:v.data||hoje()});toast('Conta paga')},{ok:'Confirmar pagamento'})}
function formCartao(id){const x=S.K.find(k=>k.id===id)||{quem:meKey(),fecha:3,vence:10};form(id?'Editar cartão':'Novo cartão',[
 {k:'nome',label:'Nome',value:x.nome,req:1,ph:'Ex.: Nubank'},{k:'quem',label:'De quem',type:'seg',options:quemOpts(),value:x.quem},{k:'limite',label:'Limite',type:'money',value:x.limite??''},
 {k:'fecha',label:'Fecha dia',type:'number',value:x.fecha,min:1,max:31},{k:'vence',label:'Vence dia',type:'number',value:x.vence,min:1,max:31},
 {k:'inicial',label:id?'Fatura que já estava aberta quando começou a usar o app':'Quanto já está na fatura aberta hoje',type:'money',value:x.inicial??''}],async v=>{
 const d={nome:v.nome,quem:v.quem,limite:r2(v.limite),fecha:num(v.fecha),vence:num(v.vence),inicial:r2(v.inicial),inicialMes:x.inicialMes||vencMes(hoje(),{fecha:num(v.fecha),vence:num(v.vence)})};if(id)await upd(id,d);else await add('cartao',d);toast('Cartão salvo')},{del:id&&{fn:()=>del(id)}})}
function pagarFatura(id,mm){const k=S.K.find(x=>x.id===id),m=mm||fatAtual(k),fa=fatura(k,m);form('Pagar fatura '+k.nome,[{k:'valor',label:'',type:'money',value:fa.total,req:1,big:1},{k:'quem',label:'Saiu da conta de',type:'seg',options:quemOpts(),value:k.quem},{k:'data',label:'Data',type:'date',value:hoje()}],async v=>{
 await add('lanc',{tipo:'fatura',cartao:k.id,mesFat:m,desc:'Fatura '+k.nome,valor:r2(v.valor),cat:'Fatura',quem:v.quem,meio:'banco',data:v.data||hoje()});toast('Fatura paga')},{ok:'Confirmar',intro:'As compras já contaram como gasto. O pagamento só desconta do saldo da conta.'})}
function formCx(id){const x=S.C.find(c=>c.id===id)||{prio:'media'};form(id?'Editar caixinha':'Nova caixinha',[
 {k:'nome',label:'Nome',value:x.nome,req:1,ph:'Ex.: Casamento'},{k:'meta',label:'Meta',type:'money',value:x.meta??'',req:1},{k:'prazo',label:'Até quando (opcional)',type:'month',value:x.prazo||''},
 {k:'prio',label:'Prioridade',type:'seg',options:[['alta','Alta'],['media','Média'],['baixa','Baixa']],value:x.prio||'media'},{k:'reserva',label:'É a reserva de emergência',type:'check',value:x.reserva},{k:'ja',label:'Já tem guardado (opcional)',type:'money',value:'',when:()=>!id}],async v=>{
 const d={nome:v.nome,meta:r2(v.meta),prazo:v.prazo,prio:v.prio,reserva:v.reserva};if(id)await upd(id,d);else{const r=await add('cx',d);if(num(v.ja)>0)await add('aporte',{cx:r.id,quem:meKey(),valor:r2(v.ja),data:hoje(),inicial:true,nota:'Saldo inicial'})}toast('Caixinha salva')},
 {del:id&&{fn:()=>confirmar('Excluir caixinha','O histórico de depósitos continua guardado.',[{label:'Excluir',danger:1,fn:()=>del(id)}])}})}
function aporte(id,saida,val){if(!id){if(!S.C.length){formCx();return}form('Guardar dinheiro',[{k:'cx',label:'Em qual caixinha',type:'select',options:ordCx().map(x=>[x.id,x.nome]),value:ordCx()[0].id}],v=>setTimeout(()=>aporte(v.cx),50),{ok:'Continuar'});return}
 const x=S.C.find(c=>c.id===id);if(!x)return;form((saida?'Resgatar de ':'Guardar em ')+x.nome,[{k:'valor',label:'',type:'money',value:val||'',req:1,big:1},{k:'quem',label:'De quem',type:'seg',options:quemOpts(),value:meKey()},{k:'data',label:'Data',type:'date',value:hoje()}],async v=>{
 const r=await add('aporte',{cx:id,quem:v.quem,valor:r2(v.valor)*(saida?-1:1),data:v.data||hoje()});toast(saida?'Resgatado':'Guardado!',()=>del(r.id))},{ok:saida?'Resgatar':'Guardar',intro:saida?'O valor volta para o saldo do banco.':'O valor sai do saldo do banco e vai para a caixinha.'})}
function acerto(){const c=calc(S.mes),net=c.deve.p2-c.deve.p1,de=net>0?'p2':'p1';form('Acertar contas',[{k:'de',label:'Quem paga',type:'seg',options:quemOpts(),value:de},{k:'valor',label:'',type:'money',value:Math.abs(net),req:1,big:1},{k:'data',label:'Data',type:'date',value:hoje()}],async v=>{
 await add('acerto',{de:v.de,para:outro(v.de),valor:r2(v.valor),data:v.data||hoje()});toast('Acerto registrado')},{ok:'Registrar Pix',intro:'Registra a transferência entre vocês dois.'})}

/* ---------- importar ---------- */
function parseOFX(t){const out=[];const bal=(t.match(/<LEDGERBAL>[\s\S]*?<BALAMT>([-\d.,]+)/i)||[])[1];const cc=/<CCSTMTRS>/i.test(t);const get=(b,tag)=>{const m=b.match(new RegExp('<'+tag+'>([^<\\r\\n]*)','i'));return m?m[1].trim():''};
 for(const b of t.split(/<STMTTRN>/i).slice(1)){const d=get(b,'DTPOSTED'),v=parse(get(b,'TRNAMT').replace(',','.'));const desc=get(b,'MEMO')||get(b,'NAME');if(!d)continue;out.push({data:`${d.slice(0,4)}-${d.slice(4,6)}-${d.slice(6,8)}`,desc:bonito(desc),valor:cc?-v:v,ext:get(b,'FITID')||(d.slice(0,8)+v+desc)})}
 const org=norm((t.match(/<ORG>([^<\r\n]*)/i)||[])[1]||'');return{itens:out,saldo:bal!=null?parse(String(bal).replace(',','.')):null,cartao:cc,hint:/itau/.test(org)?'itau':/bradesco/.test(org)?'bradesco':/inter/.test(org)?'inter':/nu ?pagamentos|nubank/.test(org)?'nubank':''}}
function bonito(d){d=String(d||'').replace(/\s+/g,' ').trim();d=d.replace(/^(mp|pg|pag|ec|ifd|dl|ppro|ebn|pp)\s*\*\s*/i,'');const up=d.replace(/[^A-Za-zÀ-ú]/g,''),cap=up.replace(/[^A-ZÀ-Ú]/g,'');if(up.length>3&&cap.length/up.length>.7)d=d.toLowerCase().replace(/(^|[\s\-\/(])([a-zà-ú])/g,(m,a,b)=>a+b.toUpperCase()).replace(/\b(De|Da|Do|Dos|Das|E|Em|Para)\b/g,w=>w.toLowerCase());return d.charAt(0).toUpperCase()+d.slice(1)}
function descInter(h,d){const hn=norm(h),raw=String(d||'');let nm=/\sbra$/i.test(raw.trim())&&raw.length>26?raw.slice(0,22):raw;nm=bonito(nm);
 if(/pix enviado/.test(hn))return 'Pix para '+nm;if(/pix recebido devolvido/.test(hn))return 'Pix devolvido · '+nm;if(/pix recebido/.test(hn))return 'Pix de '+nm;if(/compra|debito|credito/.test(hn))return nm;return bonito(h)+' · '+nm}
function parseCSV(t){let lines=t.replace(/\r/g,'').split('\n').filter(l=>l.trim());if(!lines.length)return{itens:[]};const sl=lines.slice(0,8).find(l=>/^\s*saldo\s*[;,]/i.test(l));const saldoArq=sl?parse(sl.split(/[;,](.*)/s)[1]):null;let hi=lines.slice(0,20).findIndex(l=>{const n=norm(l);return /data|date/.test(n)&&/valor|amount|value/.test(n)});if(hi<0)hi=0;lines=lines.slice(hi);
 const sep=(lines[0].match(/;/g)||[]).length>=(lines[0].match(/,/g)||[]).length?';':',';const split=l=>{const r=[];let cur='',q=false;for(const ch of l){if(ch==='"')q=!q;else if(ch===sep&&!q){r.push(cur);cur=''}else cur+=ch}r.push(cur);return r.map(s=>s.trim())};
 const head=split(lines[0]).map(norm);let start=1;const fd=head.findIndex(h=>/data|date/.test(h)),fv=head.findIndex(h=>/valor|amount|value|quantia/.test(h)),fs=head.findIndex((h,i)=>i!==fd&&/descri|title|historico|lancamento|estabelec|memo|nome/.test(h)),fs2=head.findIndex((h,i)=>i!==fd&&/^descri/.test(h));
 let iD=fd,iV=fv,iS=fs;if(iD<0||iV<0){start=0;const s=split(lines[0]);iD=s.findIndex(x=>/^\d{1,4}[\/-]\d{1,2}[\/-]\d{1,4}/.test(x));iV=s.length-1;iS=s.findIndex((x,i)=>i!==iD&&i!==iV&&/[a-z]/i.test(x))}
 const cartao=head.some(h=>/^title$|^amount$/.test(h));const out=[];
 for(const l of lines.slice(start)){const s=split(l);const dr=s[iD]||'';let d='',m;if(m=dr.match(/^(\d{4})-(\d{2})-(\d{2})/))d=`${m[1]}-${m[2]}-${m[3]}`;else if(m=dr.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/))d=`${m[3].length===2?'20'+m[3]:m[3]}-${pad(m[2])}-${pad(m[1])}`;if(!d)continue;
  const raw=s[iV]||'';let v=/,\d{2}$/.test(raw.replace(/[^\d,.-]/g,''))?parse(raw):num(parseFloat(raw.replace(/[^\d.-]/g,'')));if(cartao)v=-v;
  const rawD=[s[iS]||'',fs2>=0&&fs2!==iS?s[fs2]||'':''].filter(Boolean).join(' · ').replace(/\s+/g,' ');const desc=fs2>=0&&fs2!==iS?descInter(s[iS],s[fs2]):bonito(s[iS]);out.push({data:d,desc,valor:v,ext:d+'|'+v+'|'+norm(rawD)})}
 const hint=head.includes('historico')?'inter':head.includes('identificador')||cartao?'nubank':'';return{itens:out,saldo:saldoArq,cartao,hint}}
async function parsePDF(buf){if(!window.pdfjsLib){await new Promise((ok,no)=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';sc.onload=ok;sc.onerror=no;document.head.appendChild(sc)});pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'}
 const doc=await pdfjsLib.getDocument({data:buf}).promise;const lines=[];
 for(let i=1;i<=doc.numPages;i++){const tc=await(await doc.getPage(i)).getTextContent();const its=tc.items.filter(it=>it.str.trim()).map(it=>({x:it.transform[4],y:it.transform[5],s:it.str})).sort((a,b)=>b.y-a.y||a.x-b.x);const grp=[];its.forEach(it=>{const g=grp[grp.length-1];if(g&&Math.abs(g.y-it.y)<=4)g.it.push(it);else grp.push({y:it.y,it:[it]})});
  grp.forEach(g=>lines.push(g.it.sort((a,b)=>a.x-b.x).map(x=>x.s).join('  ').replace(/\s{2,}/g,'  ').trim()))}
 const txt=lines.join('\n');const sm=txt.match(/saldo (?:em conta|dispon[ií]vel)[^\d-]*(-?[\d.]+,\d{2})/i);const out=[];let last=null;
 for(const l of lines){const m=l.match(/^(\d{2})\/(\d{2})\/(\d{4})\s+(.*?[A-Za-zÀ-ú].*?)\s+(-?[\d.]+,\d{2})(?:\s+-?[\d.]+,\d{2})?$/);
  if(m){const desc=m[4].replace(/\s+/g,' ').trim();if(/^saldo/i.test(desc)){last=null;continue}last={data:`${m[3]}-${m[2]}-${m[1]}`,desc,valor:parse(m[5])};out.push(last);continue}
  if(/^\d{2}\/\d{2}\/\d{4}/.test(l)||/(-?[\d.]+,\d{2})$/.test(l)){last=null;continue}
  if(last&&/^[A-Za-zÀ-ú0-9 .\-\/*]+$/.test(l)&&l.length<40&&!/^data\b|lançamentos|descri/i.test(l))last.desc+=' '+l.replace(/\s+/g,' ')}
 out.forEach((x,i)=>{x.ext=x.data+'|'+x.valor+'|'+norm(x.desc)+'|'+i;x.desc=bonito(x.desc).replace(/^Pix Enviado /,'Pix para ').replace(/^Pix Recebido /,'Pix de ')});const nt=norm(txt.slice(0,3000));return{itens:out,saldo:sm?parse(sm[1]):null,cartao:false,hint:/itau|bolsa auxilio|cofrinhos/.test(nt)?'itau':/bradesco/.test(nt)?'bradesco':/nubank|nu pagamentos/.test(nt)?'nubank':/banco inter/.test(nt)?'inter':''}}
function marcar(x,quem){const n=norm(x.desc),eu=norm(nome(quem)).split(' ')[0],par=norm(nome(outro(quem))).split(' ')[0];
 if(/pagamento (de )?fatura|pgto fatura|pag fatura|pagamento recebido/.test(n))return 'Pagamento de fatura';
 if(/aplicacao|aplic |resgate|cofrinho|poupanca|caixinha|porquinho|\brdb\b|\bcdb\b|guardad/.test(n)&&!/rend pago|rendimento|aplic aut/.test(n))return 'Caixinha';
 if(/\bpix\b|transf|ted\b|doc\b/.test(n)||/^(pix )?(enviado|recebido)/.test(n)){if(eu&&n.includes(eu))return 'Entre suas contas';if(par&&n.includes(par))return 'Pix entre vocês'}
 return ''}
function importar(){const f=$('#mform');f.className='sheet wide';let dados=null;
 const destinos=()=>[...S.B.map(c=>['b:'+c.id,c.nome+' · '+pri(c.quem)]),...S.K.map(k=>['k:'+k.id,'Cartão '+k.nome+' · '+pri(k.quem)]),['v:p1','VR · '+pri('p1')],['v:p2','VR · '+pri('p2')]];
 const alvo=()=>{const[t,id]=dados.dest.split(':');if(t==='b'){const c=S.B.find(x=>x.id===id);return{meio:'banco',quem:c.quem,conta:id,cartao:''}}if(t==='k'){const k=S.K.find(x=>x.id===id);return{meio:'credito',quem:k.quem,cartao:id,conta:''}}return{meio:'vr',quem:id,conta:'',cartao:''}};
 const draw=()=>{const have=new Set([...S.L,...S.A].map(l=>l.ext).filter(Boolean));const nCx=dados?dados.itens.filter(x=>x.auto==='Caixinha').length:0;const cxOpts=sel=>ordCx().map(c=>`<option value="${esc(c.id)}" ${sel===c.id?'selected':''}>${esc(c.nome)}</option>`).join('');
  f.innerHTML=`<div class="hd" style="margin:0"><h2>Importar extrato</h2><button type="button" class="ic" data-x aria-label="Fechar" style="box-shadow:none;background:var(--soft)">${svg(I.x)}</button></div>
  ${!dados?`${S.B.length?'':`<div class="alert"><span class="dot" style="background:var(--warn)"></span><p>Antes, cadastre suas contas com o saldo de hoje. Assim o app sabe de qual conta é cada extrato.</p><button type="button" class="btn2" style="height:36px" data-act="conta">+ Conta</button></div>`}
  <div class="grid g2" style="gap:10px">${[['Itaú','No app ou site: Extrato › Salvar em PDF (ou OFX no internet banking)'],['Inter','App › Extrato › Exportar › CSV ou OFX'],['Bradesco','Extrato › Exportar em OFX (ou PDF)'],['Nubank','Extrato › Exportar, chega por e-mail em OFX e CSV. Fatura do cartão em CSV']].map(([b,d])=>`<div class="tip">${bancoIc(b)}<div><b>${b}</b><p class="xs mut">${d}</p></div></div>`).join('')}</div>
  <label class="drop" id="drop"><input type="file" id="arq" accept=".ofx,.csv,.txt,.qfx,.pdf" hidden>${svg(I.upload).replace('<svg','<svg style="width:36px;height:36px;color:var(--pk)"')}<br><b>Escolher arquivo</b><div class="sm mut">PDF, OFX ou CSV · o arquivo é lido só no seu aparelho</div></label>`:`
  <label class="fl"><span>Este extrato é de</span><select id="idest">${destinos().map(([a,b])=>`<option value="${esc(a)}" ${dados.dest===a?'selected':''}>${esc(b)}</option>`).join('')}</select></label>
  ${nCx&&S.C.length?`<div class="tip" style="align-items:center;flex-wrap:wrap"><i>${svg(I.piggy)}</i><div style="flex:1 1 200px"><b>${nCx} ${nCx>1?'movimentações':'movimentação'} de cofrinho ou aplicação</b><p class="xs mut">Aplicação entra na caixinha, resgate sai dela. Para qual caixinha?</p></div><select class="inp" id="icx" style="height:42px;flex:1 1 180px">${cxOpts(dados.cxDef)}</select></div>`:''}
  <div class="hd" style="margin:0"><span class="sm"><b>${dados.itens.filter(x=>x.on).length}</b> de ${dados.itens.length} serão importados</span><button type="button" class="lnk" id="inv">Inverter sinais</button></div>
  <div class="tbl"><table><tbody>${dados.itens.map((x,i)=>{const dup=have.has(x.ext);return `<tr style="${x.on?'':'opacity:.5'}"><td style="width:28px"><input type="checkbox" data-i="${i}" ${x.on?'checked':''} aria-label="Importar" style="width:18px;height:18px;accent-color:var(--pk)"></td><td style="white-space:nowrap">${esc(dataL(x.data))}</td><td>${esc(x.desc)}${dup?' <span class="tag">já importado</span>':x.auto2?` <span class="tag ok">${esc(x.auto2)}</span>`:x.auto==='Caixinha'&&S.C.length?` <span class="tag ok">${x.valor<0?'guardar':'resgatar'}</span>`:x.auto?` <span class="tag warn">${esc(x.auto)}</span>`:''}</td><td>${x.auto==='Caixinha'&&S.C.length?`<select class="inp" style="height:36px;font-size:14px;padding:0 6px;min-width:110px" data-x="${i}">${cxOpts(x.cx)}</select>`:`<select class="inp" style="height:36px;font-size:14px;padding:0 6px;min-width:110px" data-c="${i}">${(x.valor<0?CATS:CATR).map(c=>`<option ${c===x.cat?'selected':''}>${esc(c)}</option>`).join('')}</select>`}</td><td style="text-align:right;white-space:nowrap" class="${x.valor>0?'pos':''}"><b>${x.valor>0?'+ ':'− '}${M(Math.abs(x.valor))}</b></td></tr>`}).join('')}</tbody></table></div>
  <p class="xs mut">Desmarcados: transferências entre suas contas, Pix entre vocês e pagamento de fatura, porque não são gasto nem renda. Marque se quiser incluir.</p>
  ${dados.saldo!=null&&alvo().meio==='banco'?`<label class="ck"><input type="checkbox" id="isal" checked><span>Atualizar o saldo de ${esc(S.B.find(c=>c.id===alvo().conta)?.nome||'')} para ${esc(R(dados.saldo))} (saldo do extrato)</span></label>`:''}`}
  <div class="acts"><button type="button" class="btn3" data-x>Cancelar</button><span class="sp"></span>${dados?`<button type="submit" class="btn">Importar ${dados.itens.filter(x=>x.on).length}</button>`:''}</div>`;
  f.querySelectorAll('[data-x]').forEach(b=>b.onclick=closeM);
  const arq=f.querySelector('#arq');if(arq){const ler=file=>{const pdf=/\.pdf$/i.test(file.name)||file.type==='application/pdf';const r=new FileReader();
   r.onload=async()=>{try{let p;if(pdf){toast('Lendo o PDF…');p=await parsePDF(new Uint8Array(r.result))}else{const t=String(r.result);p=/<OFX>|<STMTTRN>/i.test(t)?parseOFX(t):parseCSV(t)}
    if(!p.itens.length){toast('Não achei lançamentos nesse arquivo');return}
    const nm=norm(file.name);const guessB=(p.hint&&S.B.find(c=>norm(c.nome).includes(p.hint)))||S.B.find(c=>nm.includes(norm(c.nome).split(' ')[0]))||principal(meKey())||S.B[0];const myK=S.K.find(k=>k.quem===meKey())||S.K[0];
    dados={...p,dest:p.cartao&&myK?'k:'+myK.id:guessB?'b:'+guessB.id:'v:'+meKey()};prep();draw()}catch(e){console.error(e);toast('Não consegui ler esse arquivo')}};
   pdf?r.readAsArrayBuffer(file):r.readAsText(file,/\.ofx$/i.test(file.name)?'latin1':'utf-8')};
   arq.onchange=()=>arq.files[0]&&ler(arq.files[0]);const dr=f.querySelector('#drop');dr.ondragover=e=>e.preventDefault();dr.ondrop=e=>{e.preventDefault();e.dataTransfer.files[0]&&ler(e.dataTransfer.files[0])}}
  if(dados){f.querySelector('#idest').onchange=e=>{dados.dest=e.target.value;prep();draw()};
   f.querySelectorAll('[data-i]').forEach(c=>c.onchange=()=>{dados.itens[+c.dataset.i].on=c.checked;draw()});
   f.querySelectorAll('[data-c]').forEach(s=>s.onchange=()=>{dados.itens[+s.dataset.c].cat=s.value;dados.itens[+s.dataset.c].mexeu=true});
   f.querySelectorAll('[data-x]').forEach(s=>s.onchange=()=>{dados.itens[+s.dataset.x].cx=s.value});
   const icx=f.querySelector('#icx');if(icx)icx.onchange=()=>{dados.cxDef=icx.value;dados.itens.forEach(x=>{if(x.auto==='Caixinha')x.cx=icx.value});draw()};
   f.querySelector('#inv').onclick=()=>{dados.itens.forEach(x=>{x.valor=-x.valor;x.mexeu=false});prep();draw()}}};
 const prep=()=>{const have=new Set([...S.L,...S.A].map(l=>l.ext).filter(Boolean)),q=alvo().quem;if(!dados.cxDef)dados.cxDef=(S.C.find(c=>c.id===S.cfg.cxPadrao)||S.C.find(c=>c.reserva)||ordCx()[0]||{}).id;dados.itens.forEach(x=>{if(!x.mexeu)x.cat=x.valor<0?guess(x.desc):guessR(x.desc);x.auto=marcar(x,q);x.fixo='';if(x.auto==='Caixinha'&&!x.cx)x.cx=dados.cxDef;x.on=!have.has(x.ext)&&(!x.auto||(x.auto==='Caixinha'&&S.C.length>0));
  if(!x.auto&&x.valor<0&&!have.has(x.ext)){const v=-x.valor,m=mesDe(x.data),perto=(a,b)=>Math.abs(a-b)<=Math.max(1,b*.03);
   const man=S.L.find(l=>!l.importado&&l.quem===q&&l.tipo==='despesa'&&perto(num(l.valor),v)&&Math.abs(new Date(l.data)-new Date(x.data))<=3*864e5);
   const fx=S.F.find(f=>f.ativo!==false&&f.quem===q&&perto(num(f.valor),v)&&(norm(f.desc).split(' ').some(w=>w.length>3&&norm(x.desc).includes(w))||Math.abs(num(x.data.slice(8,10))-num(f.dia))<=4));
   if(man){x.on=false;x.auto=man.fixo?'Conta fixa já paga':'Parece já lançado'}
   else if(fx){const pago=S.L.find(l=>l.fixo===fx.id&&mesDe(l.data)===m);if(pago){x.on=false;x.auto='Conta fixa já paga'}else{x.fixo=fx.id;x.auto2='Paga '+fx.desc;if(!x.mexeu)x.cat=fx.cat}}}})};
 f.onsubmit=async e=>{e.preventDefault();if(!dados)return;const a=alvo(),sal=f.querySelector('#isal')?.checked;
  const sel=dados.itens.filter(x=>x.on);const regras={...(S.cfg.regras||{})};let novas=0;closeM();toast(`Importando ${sel.length}…`);
  try{const cxRows=sel.filter(x=>x.auto==='Caixinha'&&x.cx).map(x=>({casal_id:S.casal.id,tipo:'aporte',dados:{cx:x.cx,quem:a.quem,valor:r2(-x.valor),data:x.data,ext:x.ext,importado:true,semSaldo:true,nota:x.desc,criadoEm:now(),criadoPor:S.user.id}}));
   const rows=sel.filter(x=>!(x.auto==='Caixinha'&&x.cx)).map(x=>{const desp=x.valor<0;if(x.mexeu&&desp){const k=chave(x.desc);if(k&&regras[k]!==x.cat){regras[k]=x.cat;novas++}}
    return{casal_id:S.casal.id,tipo:'lanc',dados:{tipo:desp?'despesa':'receita',valor:r2(Math.abs(x.valor)),desc:x.desc||'Sem descrição',cat:x.cat,quem:a.quem,meio:a.meio,cartao:a.cartao,conta:a.conta,casal:x.fixo?!!S.F.find(f=>f.id===x.fixo)?.casal:false,fixo:x.fixo||undefined,data:x.data,ext:x.ext,importado:true,semSaldo:true,criadoEm:now(),criadoPor:S.user.id}}});
   const all=[...rows,...cxRows];for(let i=0;i<all.length;i+=200){const{data,error}=await sb.from('itens').insert(all.slice(i,i+200)).select();if(error)throw error;(data||[]).forEach(r=>{if(!S.itens.find(x=>x.id===r.id))S.itens.push(r)})}
   if(novas||(cxRows.length&&dados.cxDef!==S.cfg.cxPadrao))await saveCfg({regras,...(cxRows.length?{cxPadrao:dados.cxDef}:{})});if(sal&&dados.saldo!=null&&a.conta)await upd(a.conta,{saldo:r2(dados.saldo),ajustadoEm:now()});
   const ult=sel.map(x=>mesDe(x.data)).sort().pop();if(ult)S.mes=ult>mesHoje()?mesHoje():ult;derive();location.hash='#extrato';render();
   toast(cxRows.length?`${rows.length} lançamentos importados e ${cxRows.length} para caixinhas`:`${sel.length} lançamentos importados`)}catch(err){erro(err)}};
 draw();$('#modal').hidden=false}

/* ---------- eventos ---------- */
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const a=t.dataset.act,id=t.dataset.id;e.preventDefault();
 const L=()=>S.L.find(l=>l.id===id);
 const acts={lanc:()=>formLanc(),entrada:()=>formLanc(null,'receita'),guardar:()=>aporte(),
  edit:()=>{const l=L();if(!l)return;if(l.tipo==='fatura')confirmar('Pagamento de fatura','Quer desfazer este pagamento?',[{label:'Desfazer',danger:1,fn:()=>del(l.id)}]);else formLanc(l)},
  fixo:()=>formFixo(id),pagar:()=>pagarFixo(id),despagar:()=>{const p=calc(S.mes).pagos[id];p&&del(p.id).then(()=>toast('Desmarcada')).catch(erro)},
  cartao:()=>formCartao(id),pagfat:()=>pagarFatura(id,t.dataset.m),despagfat:()=>del(id).catch(erro),
  cx:()=>{closeM();setTimeout(()=>formCx(id),10)},'cx-ver':()=>cxVer(id),'cx-fix':()=>{closeM();setTimeout(()=>cxFix(id),10)},'cx-add':()=>{closeM();setTimeout(()=>aporte(id,false,t.dataset.v&&num(t.dataset.v)>0?num(t.dataset.v):''),10)},'cx-out':()=>{closeM();setTimeout(()=>aporte(id,true),10)},
  acerto,import:importar,conta:()=>{closeM();setTimeout(()=>formConta(id),10)},jaguardado:jaGuardado,passo:()=>{const k=t.dataset.k;({conta:()=>formConta(),perfil:()=>{location.hash='#perfil'},cartao:()=>S.K.length?(location.hash='#contas'):formCartao(),jaguardado:jaGuardado,fixo:()=>formFixo(),import:importar,par:()=>{location.hash='#casal'}})[k]?.()},apagarimp:()=>{const mine=[...S.L,...S.A].filter(l=>l.importado);if(!mine.length){toast('Nenhum lançamento importado');return}const ks=[...new Set(mine.map(l=>l.quem))];confirmar('Desfazer importações',`Apagar os ${mine.length} lançamentos que vieram de extratos? Os lançados à mão continuam.`,[{label:'Apagar',danger:1,fn:async()=>{const ids=mine.map(l=>l.id);for(let i=0;i<ids.length;i+=100){const{error}=await sb.from('itens').delete().in('id',ids.slice(i,i+100));if(error)throw error}S.itens=S.itens.filter(x=>!ids.includes(x.id));derive();render();toast('Importações apagadas')}}])},semcat:()=>{S.fq='outros';location.hash='#extrato'},vrfix:vrFix,passosok:()=>saveCfg({['passosOk_'+meKey()]:true}).catch(erro),fq:()=>{S.fq=t.dataset.k;render()},cat:()=>{S.cat=S.cat===t.dataset.c?'':t.dataset.c;render()},
  mprev:()=>{S.mes=addMes(S.mes,-1);render()},mnext:()=>{S.mes=addMes(S.mes,1);render()},
  eye:()=>{const h=document.body.classList.toggle('hide');try{localStorage.setItem('nc_hide',h?'1':'0')}catch(_){}render()},
  authsw:()=>{S.modoCad=!S.modoCad;render()},sair:()=>confirmar('Sair','Quer sair da sua conta neste aparelho?',[{label:'Sair',danger:1,fn:()=>sb.auth.signOut()}]),
  copiar:async()=>{const txt=`Vem organizar nosso dinheiro comigo no Nosso Caixa! Abre ${location.origin+location.pathname}, cria sua conta e usa o código ${S.casal.codigo}`;try{await navigator.clipboard.writeText(txt);toast('Convite copiado')}catch(_){toast('Código: '+S.casal.codigo)}},
  'orc-sug':()=>{const med=mediaCat(S.mes),o={};for(const k in med)if(med[k]>0)o[k]=Math.ceil(med[k]/50)*50;if(!Object.keys(o).length){toast('Ainda não há meses anteriores com gastos');return}confirmar('Sugerir limites','Usar a média dos últimos meses como limite de cada categoria?',[{label:'Aplicar',fn:()=>saveCfg({orc:{...(S.cfg.orc||{}),...o}}).then(()=>toast('Limites aplicados'))}])},
  'res-meta':()=>{const r=S.C.find(x=>x.reserva);r&&upd(r.id,{meta:num(t.dataset.v)}).then(()=>toast('Meta atualizada')).catch(erro)},
  backup:async()=>{const d=JSON.stringify(S.itens,null,1);try{await navigator.clipboard.writeText(d);toast('Dados copiados')}catch(_){toast('Não consegui copiar')}}};
 acts[a]&&acts[a]()});
$('#modal').addEventListener('mousedown',e=>{if(e.target.id==='modal')closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeM()});
window.addEventListener('hashchange',()=>{window.scrollTo(0,0);S.cat='';render()});
try{if(localStorage.getItem('nc_hide')==='1')document.body.classList.add('hide')}catch(_){}
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});

/* ---------- início ---------- */
(async()=>{render();
 if(!window.supabase||!window.NC_CONFIG||!NC_CONFIG.url){$('#root').innerHTML='<div class="load"><p>Configuração do servidor ausente.</p></div>';return}
 sb=window.supabase.createClient(NC_CONFIG.url,NC_CONFIG.key);
 const go=async session=>{S.user=session?.user||null;S.casal=null;if(S.user){try{await carregar()}catch(e){erro(e)}}S.ready=true;render()};
 const{data}=await sb.auth.getSession();await go(data.session);
 sb.auth.onAuthStateChange((ev,session)=>{if(ev==='SIGNED_IN'&&S.user&&session?.user?.id===S.user.id)return;if(ev==='TOKEN_REFRESHED')return;go(session)});
})();
}
