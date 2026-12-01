const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
document.documentElement.classList.add('js');
const rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hd=$('#hd');const sc=()=>hd.classList.toggle('s',scrollY>60);addEventListener('scroll',sc,{passive:true});sc();
/* mobile menu */
const mb=$('#mb'),mn=$('#mnav');
function setMenu(o){mb.setAttribute('aria-expanded',o);mn.classList.toggle('open',o);document.body.style.overflow=o?'hidden':''}
mb.addEventListener('click',()=>setMenu(mb.getAttribute('aria-expanded')!=='true'));
$$('#mnav a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
/* scroll zoom */
const zs=$('.zoom');
if(zs){const zb=$('#zbox'),zi=$('#zimg');
 const zoom=()=>{const r=zs.getBoundingClientRect(),h=zs.offsetHeight-innerHeight;let p=Math.min(1,Math.max(0,-r.top/h*1.6));if(rm)p=1;
  const e=1-Math.pow(1-p,3),m=innerWidth<980?8:16;zb.style.setProperty('--ci',(m*(1-e)).toFixed(2)+'%');zi.style.setProperty('--zs',(1.15-.15*e).toFixed(3))};
 addEventListener('scroll',zoom,{passive:true});addEventListener('resize',zoom);zoom()}
/* calculator */
if($('#area')){
 const fmt=n=>Math.round(n).toLocaleString('en-US');let cur=0;
 const calc=()=>{
  const sv=+$('input[name=svc]:checked').value,m=+$('input[name=mat]:checked').value,a=+$('#area').value,tot=sv*m*a;
  $('#areaOut').textContent=a+' م²';const r=$('#area');r.style.setProperty('--p',((a-r.min)/(r.max-r.min)*100)+'%');
  const st=cur,t0=performance.now();
  (function tick(t){const k=rm?1:Math.min(1,(t-t0)/500),e=1-Math.pow(1-k,3);cur=st+(tot-st)*e;$('#price').innerHTML=fmt(cur)+'<em>ج.م</em>';if(k<1)requestAnimationFrame(tick)})(t0);
  $('#range').textContent=`النطاق المتوقع: ${fmt(tot*.9)} إلى ${fmt(tot*1.12)} ج.م`;
  $('#bl').innerHTML=[['مواد',.48],['عمالة',.32],['إشراف هندسي',.1],['إدارة وربح',.1]].map(([n,p])=>`<div><span>${n}</span><b>${fmt(tot*p)}</b></div>`).join('');
  const l1=$('input[name=svc]:checked').dataset.l,l2=$('input[name=mat]:checked').dataset.l;
  $('#calcCta').href='https://wa.me/?text='+encodeURIComponent(`مرحباً، حسبت تكلفة مشروع ${l1} بمستوى ${l2} ومساحة ${a} م². التقدير حوالي ${fmt(tot)} ج.م. أود معاينة وعرض سعر.`)};
 $$('.calc input').forEach(i=>i.addEventListener('input',calc));calc()}
/* form */
const qf=$('#qf');
if(qf)qf.addEventListener('submit',e=>{e.preventDefault();
 const t=`مرحباً، أنا ${$('#nm').value} (${$('#ph').value}). مشروع ${$('#ty').value}${$('#ar').value?` بمساحة ${$('#ar').value} م²`:''}. ${$('#ms').value}`;
 window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')});
/* filter */
$$('.chip').forEach(c=>c.addEventListener('click',()=>{
 $$('.chip').forEach(x=>x.setAttribute('aria-pressed',x===c));
 const f=c.dataset.f;$$('#grid .pc').forEach(p=>{p.hidden=!(f==='all'||p.dataset.cat===f)})}));
/* reveals */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
$$('.rv').forEach(e=>io.observe(e));
const io2=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.querySelectorAll(':scope > .wipe, :scope > .fr.wipe').forEach(w=>w.classList.add('in'));io2.unobserve(x.target)}}),{threshold:.2});
new Set($$('.wipe').map(e=>e.parentElement)).forEach(e=>io2.observe(e));
if(location.hash){const t=$(location.hash);t&&setTimeout(()=>t.scrollIntoView(),50)}
