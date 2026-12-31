'use strict';
(()=>{
const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],cfg=window.TRIBBO||{};
const valid=u=>{try{return new URL(u).protocol==='https:'}catch{return false}};
const go=u=>{if(valid(u))window.location.assign(u)};
const route=document.body.dataset.rota;
const money=n=>Intl.NumberFormat('pt-BR',{style:'currency',currency:'BRL'}).format(n);
const nav=$('#menu'),toggle=$('.burger');
function menu(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open))}
toggle.addEventListener('click',()=>menu(!nav.classList.contains('open')));
document.addEventListener('keydown',ev=>{if(ev.key==='Escape')menu(false)});
document.addEventListener('click',ev=>{if(!ev.target.closest('.top'))menu(false)});
if(cfg.empresa)$('[data-business]').textContent=' · '+cfg.empresa;
const modal=$('#checkout');
all('[data-buy]').forEach(b=>b.onclick=()=>{
 const dest=cfg.checkout?.[b.dataset.buy];
 if(valid(dest)){
  const u=new URL(dest);const incoming=new URLSearchParams(location.search);
  for(const k of ['utm_source','utm_medium','utm_campaign','utm_content','utm_term','src','sck'])if(incoming.has(k)&&!u.searchParams.has(k))u.searchParams.set(k,incoming.get(k).slice(0,120));
  go(u.href);return;
 }
 $('#offer').textContent=b.dataset.title+' · '+b.dataset.amount;
 $('#notice').textContent='A compra desta opção ainda não está disponível. Você pode consultar o atendimento ou conhecer as outras formações.';
 modal.showModal();
});
$('[data-close]').onclick=()=>modal.close();
all('[data-aluno]').forEach(a=>{let dest=cfg.areas?.[route];if(!valid(dest))dest=cfg.aluno;if(valid(dest))a.href=dest});
const zap=String(cfg.whatsapp||'').replace(/\D/g,'');
const mail=/^[^\s@?]+@[^\s@?]+\.[^\s@?]+$/.test(cfg.email||'')?cfg.email:'';
function canais(t){
 const w=$('[data-whats]'),m=$('[data-mail]');if(!w||!m)return;
 w.hidden=!/^\d{10,15}$/.test(zap);m.hidden=!mail;
 if(!w.hidden)w.href='https://wa.me/'+zap+'?text='+encodeURIComponent(t);
 if(mail)m.href='mailto:'+mail+'?subject='+encodeURIComponent('Tribbo 3D • '+(route.includes('solicitar')?'Orçamento':'Contato'))+'&body='+encodeURIComponent(t);
 if($('[data-offline]'))$('[data-offline]').hidden=!w.hidden||!m.hidden;
}
canais('Olá, Tribbo 3D!');
const form=$('#brief');
if(form){
 const param=new URLSearchParams(location.search);if(param.has('ref'))form.elements.projeto.value=param.get('ref').slice(0,120);
 const out=$('#resumo'),result=$('#draft');
 form.addEventListener('submit',e=>{e.preventDefault();const text=Array.from(form.querySelectorAll('[data-campo]')).map(el=>el.value.trim()?el.dataset.campo+' — '+el.value.trim():'').filter(Boolean).join('\n');out.textContent='Tribbo 3D • '+form.dataset.tipo+'\n'+text;canais(out.textContent);result.hidden=false;result.scrollIntoView({block:'nearest'});$('#copy').textContent='Copiar resumo'});
 form.oninput=()=>result.hidden=true;
 $('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(out.textContent);$('#copy').textContent='Resumo copiado'}catch{let r=document.createRange();r.selectNodeContents(out);let s=getSelection();s.removeAllRanges();s.addRange(r);$('#copy').textContent='Texto selecionado · use Copiar'}};
 $('#save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out.textContent],{type:'text/plain;charset=utf-8'}));a.download='Tribbo_3D_Resumo.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)};
}
const calc=$('#calc');
if(calc){
 const update=()=>{
  const v=Object.fromEntries([...new FormData(calc)].map(([k,n])=>[k,Number(n)]));
  if(!calc.checkValidity()||v.taxas+v.margem>=100){$('#err').hidden=false;$('#valores').hidden=true;return}
  const cost=v.gramas*v.kg/1000+v.horas*v.maquina+v.outros,price=cost/(1-(v.taxas+v.margem)/100);
  $('#err').hidden=true;$('#valores').hidden=false;
  for(const [id,n] of Object.entries({total:price,custo:cost,peca:price/v.qtd,margemValor:price*v.margem/100}))$('#'+id).textContent=money(n);
 };calc.oninput=update;calc.onsubmit=e=>e.preventDefault();calc.onreset=()=>setTimeout(update,0);update();
}
const query=$('#filtro');
if(query){
 const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 query.addEventListener('input',()=>{let count=0;
 all('[data-index]').forEach(x=>{x.hidden=!normalize(x.textContent+' '+x.dataset.index).includes(normalize(query.value));if(!x.hidden)count++});
 all('.mapsection').forEach(x=>x.hidden=!x.querySelector('[data-index]:not([hidden])'));$('#vazio').hidden=count!==0;
 });
}
})();
