import {futuros} from './futuros.mjs'
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {site,cursos,grupos,guias,ajuda} from './dados.mjs'
process.chdir(path.dirname(fileURLToPath(import.meta.url)))
const read=p=>fs.readFileSync(p,'utf8')
const put=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)}
// Copia somente recursos públicos. O site é publicado a partir de dist/.
const arquivos={
  "site.css": "dist/assets/css/site.css",
  "OFL-DM-Sans.txt": "dist/assets/fonts/OFL-DM-Sans.txt",
  "OFL-Space-Grotesk.txt": "dist/assets/fonts/OFL-Space-Grotesk.txt",
  "bold.ttf": "dist/assets/fonts/bold.ttf",
  "display.ttf": "dist/assets/fonts/display.ttf",
  "text.ttf": "dist/assets/fonts/text.ttf",
  "Car_Parts_320x480.png": "dist/assets/grupos/Car_Parts_320x480.png",
  "Comunidade_320x480.png": "dist/assets/grupos/Comunidade_320x480.png",
  "Geek_320x480.png": "dist/assets/grupos/Geek_320x480.png",
  "Impressao_3D_320x480.png": "dist/assets/grupos/Impressao_3D_320x480.png",
  "Modelagem_3D_320x480.png": "dist/assets/grupos/Modelagem_3D_320x480.png",
  "Modelismo_320x480.png": "dist/assets/grupos/Modelismo_320x480.png",
  "Mulheres_320x480.png": "dist/assets/grupos/Mulheres_320x480.png",
  "Negocios_320x480.png": "dist/assets/grupos/Negocios_320x480.png",
  "Networking_320x480.png": "dist/assets/grupos/Networking_320x480.png",
  "Scanner_3D_320x480.png": "dist/assets/grupos/Scanner_3D_320x480.png",
  "Tech_320x480.png": "dist/assets/grupos/Tech_320x480.png",
  "Toys_320x480.png": "dist/assets/grupos/Toys_320x480.png",
  "favicon.png": "dist/assets/img/favicon.png",
  "formacoes.png": "dist/assets/img/formacoes.png",
  "marca.svg": "dist/assets/img/marca.svg",
  "pantera.png": "dist/assets/img/pantera.png",
  "share.png": "dist/assets/img/share.png",
  "config.js": "dist/assets/js/config.js",
  "site.js": "dist/assets/js/site.js"
}
for(const [de,para] of Object.entries(arquivos)){
 fs.mkdirSync(path.dirname(para),{recursive:true})
 fs.copyFileSync(de,para)
}
put('dist/.nojekyll','')
const car=read('Tribbo_3D_Car_Parts.html'),keys=read('Tribbo_3D_Chaveiros.html')
const db=JSON.parse(car.match(/id="source">([\s\S]*?)<\/script>/)[1])
const cats=JSON.parse(keys.match(/const groups=(.+?), items=/)[1]), modelos=JSON.parse(keys.match(/, items=(\[null,.*?\]);/)[1])
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
const money=n=>'R$ '+n.toLocaleString('pt-BR')
const route=o=>'/cursos/'+o.slug+'/'
const pages=[],aliases=[]
const url=(href,label,cls='')=>'<a class="'+cls+'" href="'+esc(href)+'">'+label+'</a>'
const ico=(s='↗')=>'<span class="arrow" aria-hidden="true">'+s+'</span>'
const bt=(link,title,sec=false,arr='↗')=>url(link,title+(arr?ico(arr):''),'btn'+(sec?' outline':''))
const tag=t=>'<span class="eyebrow">'+t+'</span>'
const h=(txt,more)=>'<div class="section-title"><h2>'+txt+'</h2>'+(more||'')+'</div>'
const block=(s,cls='')=>'<section class="block '+cls+'"><div class="wrap">'+s+'</div></section>'
const header=p=>`<a href="#main" class="skip">Ir para o conteúdo</a><header class="top"><div class="wrap bar">${url('/','<img src="/assets/img/marca.svg" alt="Tribbo 3D" width="152" height="42">','logo')}<nav id="menu" aria-label="Menu principal">${[['/','Início'],['/clube/','O clube'],['/cursos/','Cursos'],['/catalogo/','Catálogo'],['/negocios/','Serviços'],['/aprender/','Aprender']].map(([r,t])=>url(r,t,(r=='/'?r===p:p.startsWith(r))?'active':'')).join('')}</nav><div class="actions">${url('/entrar/','<i class="person" aria-hidden="true"></i>Entrar','enter')}${bt('/planos/','Ver planos')}<button class="burger" aria-label="Menu" aria-controls="menu" aria-expanded="false"><i></i><i></i></button></div></div></header>`
const footer=()=>`<footer><div class="wrap"><div class="footgrid"><div><a class="logo" href="/"><img src="/assets/img/marca.svg" alt="Tribbo 3D" width="152" height="42"></a><p>Clube de negócios para quem modela e imprime em 3D.</p></div>${[['Tribbo 3D',['O clube','/clube/'],['Comunidade','/clube/grupos/'],['Planos','/planos/'],['Loja','/loja/'],['Área do aluno','/entrar/']],['Cursos',...cursos.map(o=>[o.nome,route(o)])],['Explore',['Catálogo','/catalogo/'],['Chaveiros','/chaveiros/'],['Car Parts','/car-parts/'],['Calculadora','/ferramentas/precificacao/']],['Atendimento',['Central de ajuda','/ajuda/'],['Contato','/contato/'],['Cancelamento','/cancelamento/'],['Mapa do site','/mapa/']]].map(([title,...arr])=>'<div><strong>'+title+'</strong>'+arr.map(([t,r])=>url(r,t)).join('')+'</div>').join('')}</div><div class="copy"><span>© Tribbo 3D<span data-business></span></span><div>${url('/termos/','Termos')}${url('/privacidade/','Privacidade')}${url('/licencas/','Licenças')}${url('/regras/','Regras')}</div></div></div></footer><dialog id="checkout"><button class="close" aria-label="Fechar" data-close>×</button>${tag('Tribbo 3D')}<h2 id="offer"></h2><p id="notice"></p><div class="row">${bt('/contato/','Consultar atendimento')}${bt('/cursos/','Ver cursos',true,'')}</div></dialog>`
const meta=(p,name,desc,index)=>`<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(name)} · Tribbo 3D</title><meta name="description" content="${esc(desc)}"><meta name="theme-color" content="#0c0e10"><meta name="robots" content="${index?'index,follow':'noindex,follow'}"><link rel="canonical" href="${site+p}"><link rel="icon" href="/assets/img/favicon.png"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Tribbo 3D"><meta property="og:title" content="${esc(name)} · Tribbo 3D"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${site+p}"><meta property="og:image" content="${site}/assets/img/share.png">`
function fix(html,p){
 const root=p=='/404.html'?'/':'../'.repeat(p.split('/').filter(Boolean).length)||'./'
 return html.replace(/(href|src)="\/(?!\/)([^"]*)"/g,(_,attr,v)=>attr+'="'+root+v+'"')
}
function page(p,name,desc,body,sec='Geral',index=true,more=''){
 let file=p.endsWith('.html')?p:p+'index.html'
 if(pages.some(x=>x.rota===p))throw Error('Duplicada '+p)
 pages.push({rota:p,titulo:name,secao:sec,indexar:index})
 const html=`<!doctype html><html lang="pt-BR"><head>${meta(p,name,desc,index)}<link rel="stylesheet" href="/assets/css/site.css"><script defer src="/assets/js/local.js"></script><script defer src="/assets/js/config.js"></script><script defer src="/assets/js/site.js"></script>${more}</head><body data-rota="${p}">${header(p)}<main id="main">${body}</main>${footer()}</body></html>`
 put('dist'+file,fix(html,p))
}
const photo=o=>`<div class="shot"><img class="tile ${o.id}" src="/assets/img/formacoes.png" alt="${o.alt}" width="1254" height="1254"></div>`
const buy=(key,title,price,btn='Comprar agora')=>`<button class="btn" data-buy="${key}" data-title="${title}" data-amount="${money(price)}">${btn}${ico()}</button>`
const courseCards=(cs=cursos)=>'<div class="cards">'+cs.map(o=>url(route(o),photo(o)+'<div class="cardbody"><h3>'+o.nome+'</h3><p>'+o.descricao+'</p><div class="pricebar"><b>'+money(o.preco)+'</b>'+ico()+'</div></div>','course')).join('')+'</div>'
const links=(arr,cls='')=>'<div class="tiles '+cls+'">'+arr.map(([n,d,r])=>url(r,'<div><h3>'+esc(n)+'</h3><p>'+esc(d)+'</p></div>'+ico(),'linkcard')).join('')+'</div>'
const hero=(label,name,desc,cta='',t='')=>`<div class="intro ${t}"><div class="wrap">${tag(label)}<h1>${name}</h1><p>${desc}</p>${cta?'<div class="row">'+cta+'</div>':''}</div></div>`
const faq=items=>'<div class="questions">'+items.map(([a,b])=>'<details><summary>'+esc(a)+'</summary><p>'+b+'</p></details>').join('')+'</div>'
const faqSec=items=>block('<div class="split"><h2>Perguntas frequentes</h2>'+faq(items)+'</div>')
const guideLinks=()=>links(guias.map(([n,d],i)=>[n,d,'/aprender/guias/'+cursos[i].guia+'/']))
const cardsGroups=()=>'<div class="groupGrid">'+grupos.map(([n,f,k])=>url('/membros/grupos/'+k+'/','<img loading="lazy" src="/assets/grupos/'+f+'_320x480.png" alt="'+n+'" width="320" height="480">')).join('')+'</div>'
const ctasClub=()=>block('<div class="banner"><div>'+tag('Tribbo 3D')+'<h2>Quer os quatro cursos?</h2><p>Entre no clube para estudar, trocar experiências e encontrar parceiros.</p></div>'+bt('/clube/','Conhecer o clube')+'</div>')
const clubFAQ=[['O que está incluído no clube?','As quatro formações avulsas, a comunidade e o acesso aos materiais e oportunidades disponibilizados pelo clube.'],['Como funciona o acesso anual?','O plano de R$ 997 dá acesso por um ano. Verifique no checkout as condições de renovação antes da compra.'],['Qual a diferença do vitalício?','Por R$ 1.997, você escolhe a modalidade vitalícia em vez do período de um ano. Confira o escopo e as condições da oferta na Kiwify.'],['O clube garante encomendas?','A comunidade aproxima pessoas e facilita a apresentação de projetos. A disponibilidade de pedidos e o fechamento de cada trabalho dependem dos participantes.']]
const prices=()=>`<div class="prices">${[['anual','Anual',997,'Um ano de acesso'],['vitalicio','Vitalício',1997,'Acesso vitalício']].map(([k,n,v,t])=>`<article class="plan"><h3>${n}</h3><div class="value">${money(v)}</div><p>${t}</p><ul><li>As quatro formações</li><li>Comunidade e grupos temáticos</li><li>Biblioteca e materiais de apoio</li><li>Rede de parceiros e oportunidades</li></ul>${buy(k,'Tribbo 3D • '+n,v,'Escolher '+n.toLowerCase())}<p class="small">${url('/planos/'+k+'/','Conhecer o plano '+n.toLowerCase()+' →','textlink')}</p></article>`).join('')}</div>`
const ben=()=>links([['Quatro cursos','Da criação com IA ao planejamento da venda de um lote.','/cursos/'],['12 grupos temáticos','Conheça quem trabalha com a mesma técnica ou atende outro nicho.','/clube/grupos/'],['Oportunidades','Apresente seus serviços e avalie demandas compatíveis com sua oficina.','/negocios/prestadores/']])
function cover(club=false){
return `<section class="cover"><div class="mainphoto"></div><div class="wrap coverBody">${tag(club?'Clube Tribbo 3D':'Clube de negócios em 3D')}<h1>${club?'Quatro cursos.<br><em>Uma só Tribbo.</em>':'Impressão 3D<br><em>para empreender.</em>'}</h1><p>${club?'Aprenda a modelar, planeje a produção e encontre parceiros para atender novos pedidos. Escolha um ano de acesso ou o plano vitalício.':'Aprenda a modelar, descubra o que produzir e conecte-se a quem vive da impressão 3D.'}</p><div class="row">${club?bt('#planos','Escolher meu plano')+bt('/clube/grupos/','Ver comunidade',true,''):bt('/clube/','Conhecer o clube')+bt('#cursos','Explorar cursos',true,'↓')}</div></div></section>`
}
page('/','Clube de negócios em impressão 3D','Cursos, projetos e uma comunidade para quem trabalha com modelagem e impressão 3D.',cover()+block('<div id="cursos">'+h('Cursos avulsos',url('/cursos/','Ver todos os cursos '+ico('→'),'textlink'))+courseCards()+'</div>')+block(h('Na prática')+links([['Explorar o catálogo','Veja 508 modelos de chaveiros e porta-chaves e consulte referências automotivas.','/catalogo/'],['Pedir um orçamento','Prepare uma solicitação de modelagem, impressão ou produção em lote.','/negocios/solicitar/'],['Calcular meu preço','Estime o custo de cada peça e o valor de venda de um pedido.','/ferramentas/precificacao/']]),'tinted')+block(h('Dentro da Tribbo',url('/clube/grupos/','Conhecer os grupos '+ico('→'),'textlink'))+ben())+block(h('Planos do clube')+prices())+faqSec(clubFAQ),'Clube')
page('/clube/','O clube Tribbo 3D','Cursos de modelagem e impressão, grupos temáticos e networking em um único clube.',cover(true)+block(h('O que você encontra no clube')+ben())+block(h('Formações incluídas')+courseCards())+block('<div id="planos">'+h('Escolha seu acesso')+prices()+'</div>')+faqSec(clubFAQ),'Clube')
page('/planos/','Planos e valores','Compare o acesso anual de R$ 997 e o vitalício de R$ 1.997 e veja os cursos vendidos separadamente.',hero('Tribbo 3D','Escolha seu acesso.','Os dois planos incluem as quatro formações e a comunidade. Você escolhe a duração.')+block(prices()+'<p class="note">Os quatro cursos avulsos somam R$ 1.188. O clube anual custa R$ 191 a menos e tem validade de um ano. Confira a duração de cada oferta avulsa antes de comprar.</p>','tight')+block(h('Prefere um curso avulso?')+courseCards())+faqSec(clubFAQ),'Clube')
page('/cursos/','Cursos avulsos','Compare os quatro cursos da Tribbo 3D e escolha uma especialidade.',hero('Formações','Cursos avulsos','Escolha uma habilidade para desenvolver ou entre para o clube e tenha acesso às quatro formações.')+block(courseCards(),'tight')+ctasClub(),'Cursos')
for(const o of cursos){
const title=o.nome
const m=`<section class="product"><div class="wrap productGrid"><div>${tag('Curso avulso')}<h1>${title}</h1><h2>${o.frase}</h2><p>${o.descricao}</p><strong class="value">${money(o.preco)}</strong><div class="row">${buy(o.id,title,o.preco,'Comprar curso')}${bt('#programa','Ver programa',true,'↓')}</div><p class="small">Também incluído nos ${url('/planos/','planos do clube')}.</p></div>${photo(o)}</div></section>`
page(route(o),title+' — curso avulso',o.descricao,m+block('<div class="split"><div>'+tag('Para quem é')+'<h2>'+o.para+'</h2></div><div>'+tag('Projeto prático')+'<h2>'+o.projeto+'</h2></div></div>','tinted fit')+block('<div id="programa" class="split"><div><h2>O que você vai aprender</h2><p>'+url('/aprender/guias/'+o.guia+'/','Ler guia gratuito '+ico(),'textlink')+'</p></div>'+faq(o.modulos)+'</div>')+block('<div class="banner"><div>'+tag('Curso avulso')+'<h2>'+title+' · '+money(o.preco)+'</h2></div>'+buy(o.id,title,o.preco,'Comprar pela Kiwify')+'</div>','tight')+faqSec([o.duvida,['Preciso ser membro para comprar?','Você pode comprar apenas este curso. Para estudar as quatro formações e participar da comunidade, consulte os <a href="/planos/">planos do clube</a>.'],['Onde acesso as aulas?','Após a aprovação da compra, use o e-mail cadastrado para entrar na <a href="/entrar/">área do aluno</a>. A duração do acesso avulso é a indicada na oferta da Kiwify.']]),'Cursos',true,'<script type="application/ld+json">'+JSON.stringify({'@context':'https://schema.org','@type':'Course',name:title,description:o.descricao,provider:{'@type':'Organization',name:'Tribbo 3D',url:site},url:site+route(o),inLanguage:'pt-BR'})+'</script>')
}
const article=(arr)=>'<article class="prose">'+arr.map(([t,b])=>'<h2>'+esc(t)+'</h2><p>'+b+'</p>').join('')+'</article>'
const simple=(p,title,sub,cont,sec='Atendimento',index=true,cta='')=>page(p,title,sub,hero(sec,title,sub,cta)+block(cont,'tight'),sec,index)
const findbox=(t)=>'<div class="searchbox"><label class="field">'+t+'<input type="search" id="filtro" autocomplete="off" placeholder="Digite para filtrar…"></label><p id="vazio" class="empty" hidden>Nenhum resultado. Tente uma busca mais curta.</p></div>'
const directory=arr=>'<div class="directory">'+arr.map(([t,z,u,q=''])=>'<a data-index="'+esc(q)+'" href="'+esc(u)+'">'+esc(t)+'<small>'+esc(z)+'</small></a>').join('')+'</div>'
const bigindex=(arr)=>findbox('Buscar nesta lista')+directory(arr)
const modelLink=i=>'/modelos/'+slug(modelos[i][0]).slice(0,60)+'-'+i+'/'
const partLink=x=>'/car-parts/pecas/'+x.code.toLowerCase()+'/'
const catPath=n=>'/catalogo/categorias/'+slug(n)+'/'
const toForm=s=>'/negocios/solicitar/?ref='+encodeURIComponent(s)
const registry=[['Chaveiros e porta-chaves','500 chaveiros, 8 porta-chaves e 16 categorias para explorar em 3D.','/chaveiros/'],['Car Parts','Busque acabamentos por veículo, ano ou código de referência.','/car-parts/'],['Comparar veículos','Veja códigos que aparecem na aplicação de dois veículos.','/car-parts/comparar/']]
simple('/catalogo/','Catálogo 3D','Explore os modelos em 3D ou encontre a referência de um acabamento automotivo.',links(registry)+block(h('Navegar por fichas')+links([['Modelos','Dimensões e ficha de cada chaveiro.','/modelos/'],['Peças por código','Referências e aplicações da base automotiva.','/car-parts/pecas/'],['Coleções','Seleções por tema para consultar e compartilhar.','/catalogo/colecoes/']]))+h('Categorias de chaveiros')+directory(cats.map(([n,,ids])=>[n,ids.length+' modelos',catPath(n)])),'Catálogo')
simple('/catalogo/categorias/','Categorias de chaveiros','Explore os 16 temas do catálogo.',directory(cats.map(([n,,ids])=>[n,ids.length+' modelos',catPath(n)])),'Catálogo')
const modelosEm=ids=>ids.map(i=>[modelos[i][0],modelos[i][2].join(' × ')+' mm',modelLink(i),modelos[i][1]])
const appHead=(dest,label)=>`<div class="t3-return" style="display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 5%;background:#0d1012;color:#f6fafc;font:600 14px/1.4 system-ui"><a style="color:inherit" href="../catalogo/">← Catálogo Tribbo 3D</a><a href="${dest}" style="color:#acef0a">${label} ↗</a></div>`
function app(p,title,s,app,bar,extra){
 pages.push({rota:p,titulo:title,secao:'Catálogo',indexar:true})
 const html=app.replace('</head>','<link rel="canonical" href="'+site+p+'"><meta name="description" content="'+esc(s)+'"></head>').replace('</header>','</header>'+bar).replace('</body>',extra+'<script src="../assets/js/local.js"></script></body>')
 put('dist'+p+'index.html',html)
}
const keyapp=keys.replace('<div class="stepper">','<div style="display:flex;justify-content:center;gap:18px;padding:9px 6px;font:600 14px system-ui;background:#192024"><a id="kinfo" style="color:white">Ver ficha</a><a id="kquote" style="color:#acef0a">Pedir orçamento ↗</a></div><div class="stepper">')
.replace('let id=list[cur],it=items[id];',`let id=list[cur],it=items[id];document.querySelector('#kinfo').href='../modelos/'+it[0].normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,60)+'-'+id+'/';document.querySelector('#kquote').href='../negocios/solicitar/?ref='+encodeURIComponent('Chaveiros • '+it[0]+' #'+id);`)
.replace('render();\n\n</script>',`render();
{ const params=new URLSearchParams(location.search), i=Number(params.get('modelo')), c=Number(params.get('categoria'));
if(params.get('favoritos')==='1')document.querySelector('#fav').click();
if(params.has('categoria')&&Number.isInteger(c)&&c>=0&&c<groups.length)choose(c);
if(i>0&&list.includes(i)){cur=list.indexOf(i);modal.showModal();show()} }
</script>`)
app('/chaveiros/','Chaveiros em 3D','Visualização interativa de chaveiros e porta-chaves.',keyapp,appHead('../modelos/','Fichas e medidas'),'')
const carApp=car.replace("link(p.url,'Consultar fonte','pop')",`link(p.url,'Consultar fonte','pop')+'<a class="linkbtn" href="pecas/'+encodeURIComponent(p.code.toLowerCase())+'/">Ficha e orçamento ↗</a>'`).replace('document.fonts.ready.then(arrows);',`document.fonts.ready.then(arrows);
{const searchParams=new URLSearchParams(location.search),codigo=searchParams.get('codigo');if(searchParams.get('comparar')==='1')setMode('compare');else if(codigo&&byCode.has(codigo)){$('q').value=codigo;refresh();select(codigo,true)}}`)
app('/car-parts/','Car Parts · Consulta de peças','Compare aplicações, códigos e veículos da base de acabamentos.',carApp,appHead('../cursos/car-parts/','Curso Car Parts'),'')
simple('/car-parts/comparar/','Comparar veículos','Encontre os códigos de acabamento que aparecem em dois veículos da base.',article([['Selecione dois veículos','Abra o comparador, informe as marcas e os modelos. Informe o ano quando houver versões diferentes.'],['Confirme antes de produzir','Códigos coincidentes ajudam na pesquisa. Confira as medidas e os pontos de fixação no exemplar físico antes de fabricar.']]),'Catálogo',false,bt('/car-parts/?comparar=1','Abrir comparador'))
simple('/car-parts/pecas/','Referências automotivas','Pesquise pelo nome da peça, marca, veículo ou código. As referências não incluem o arquivo de impressão.',bigindex(db.map(x=>[x.code+' · '+x.name,x.group,partLink(x),x.apps.map(a=>a.slice(1,4).join(' ')).join(' ')])),'Catálogo')
simple('/modelos/','Fichas de modelos','Escolha um modelo para consultar as dimensões e abrir a prévia 3D.',bigindex(modelosEm(modelos.map((_,i)=>i).slice(1))),'Catálogo')
for(const [j,[n,,ids]] of cats.entries()){
 simple(catPath(n),n,'Chaveiros e porta-chaves da categoria '+n+'. Selecione um modelo para ver medidas, opções e prévia.',bigindex(modelosEm(ids)),'Categorias',true,bt('/chaveiros/?categoria='+j,'Visualizar em 3D'))
 for(const i of ids){
 const [nome,original,tam]=modelos[i]
 page(modelLink(i),nome+' • '+i,'Ficha de referência do catálogo de chaveiros Tribbo 3D.',hero(n,esc(nome),'Referência '+i+' · '+tam.map(v=>String(v).replace('.',',')).join(' × ')+' mm',bt('/chaveiros/?modelo='+i,'Ver modelo 3D')+bt(toForm('Chaveiros • '+nome+' #'+i),'Pedir orçamento',true))+block(article([['Medidas e uso','As dimensões indicadas são as da prévia. Verifique o tamanho desejado e a autorização de uso antes de solicitar a produção. Esta ficha não inclui arquivo para download nem licença comercial.']])+ '<div class="row">'+bt(catPath(n),'Voltar à categoria',true,'←')+'</div>'),'Fichas de modelos',false)
 }
}
for(const x of db){
 const applications=[...new Set(x.apps.map(a=>a.slice(1,4).filter(Boolean).join(' ')+(a[4]?' · '+(a[5]&&a[5]!=a[4]?a[4]+'–'+a[5]:a[4]):'')+(a[6]?' · '+a[6]:'')+(a[7]?' · '+a[7]:'')))]
 page(partLink(x),x.code+' · '+x.name,'Referência '+x.code+' da base Car Parts.',hero('Car Parts  /  '+esc(x.code),esc(x.name),esc([x.group,x.maker,x.detail,x.ref].filter(Boolean).join(' · ')),bt(toForm('Car Parts • '+x.code+' • '+x.name),'Solicitar modelagem')+bt('/car-parts/?codigo='+encodeURIComponent(x.code),'Ver no catálogo',true))+block('<article class="prose"><h2>Aplicações registradas</h2><ul class="list">'+applications.map(a=>'<li>'+esc(a)+'</li>').join('')+'</ul><h2>Antes de produzir</h2><p>Confirme o código, as medidas e o encaixe no veículo. A inclusão nesta base não comprova ajuste físico e não significa que exista um STL pronto. '+(/^https:\/\//.test(x.url)?url(x.url,'Consultar a referência original'):'')+'</p></article>','tight'),'Fichas de peças',false)
}
const collections=[['Personalização de fim de ano','Natal','Comece pelos formatos de Natal e confira o espaço disponível para acabamento.'],['Coleção automotiva','Carros','Modelos inspirados em carros para consultar por tema.'],['Para organizar a entrada','Porta-chaves','Peças para guardar e expor chaves.']]
simple('/catalogo/colecoes/','Coleções','Seleções de peças por tema e aplicação.',links(collections.map(([n,c,d])=>[n,d,'/catalogo/colecoes/'+slug(c)+'/'])),'Catálogo')
for(const [n,c,d] of collections)simple('/catalogo/colecoes/'+slug(c)+'/',n,d,directory(modelosEm(cats.find(x=>x[0]===c)[2])),'Catálogo')
simple('/catalogo/lancamentos/','Novidades do catálogo','As primeiras coleções disponíveis para consulta.',links(registry),'Catálogo')
simple('/clube/grupos/','Comunidade Tribbo 3D','Explore os 12 espaços temáticos. As conversas e os canais de participação ficam reservados aos membros.',cardsGroups(),'Clube',true,bt('/planos/','Participar do clube')+bt('/entrar/','Já sou membro',true))
simple('/clube/parceiros/','Parcerias','Apresente sua empresa, oficina ou proposta de benefício para a comunidade.',article([['O que apresentar','Descreva sua atuação, a região atendida e a proposta para os membros. Para oficinas, inclua os materiais e o volume habitual de produção.']]),'Clube',true,bt('/contato/','Preparar uma proposta'))
simple('/negocios/','Serviços 3D','Precisa produzir uma peça ou quer oferecer o trabalho da sua oficina?',links([['Solicitar orçamento','Monte um pedido com referência, quantidade e prazo.','/negocios/solicitar/'],['Prestar serviços','Veja como apresentar sua especialidade no clube.','/negocios/prestadores/'],['Encontrar profissionais','Defina qual especialidade atende à sua necessidade.','/negocios/profissionais/']])+block(h('Para quem vende impressão 3D')+links([['Curso Negócios','Da precificação à entrega.','/cursos/negocios/'],['Calculadora','Faça uma estimativa para seu lote.','/ferramentas/precificacao/'],['Comunidade','Conheça os grupos do clube.','/clube/grupos/']])),'Serviços')
simple('/negocios/prestadores/','Ofereça seus serviços','Oriente os clientes sobre sua capacidade de produção e as técnicas que você domina.',article([['Monte uma apresentação','Informe região, materiais, equipamentos, volume por semana e tipos de projeto. Use apenas imagens de trabalhos que você possa divulgar.'],['Participe dos grupos','Escolha um nicho e troque experiências. Quando surgir uma demanda, confira escopo e prazo antes de enviar sua proposta.'],['Combine as condições','Negocie valores, aprovações e entrega diretamente com o contratante. A participação no clube não garante pedidos.']]),'Serviços',true,bt('/clube/','Conhecer o clube')+bt('/membros/perfil/','Preparar perfil',true))
const futurosPublicos=futuros({read,slug,esc,page,article,hero,block,bt,toForm,links,h})
simple('/negocios/profissionais/','Encontrar profissionais','Escolha a especialidade e prepare uma solicitação para compartilhar com um profissional.',links([['Modelagem','Criação de modelo digital a partir de medidas e referências.',toForm('Modelagem personalizada')],['Impressão','Produção de uma peça ou lote a partir de arquivo autorizado.',toForm('Produção em 3D')],['Acabamentos','Identificação de peças e protótipos para restauração.',toForm('Acabamento automotivo')]])+futurosPublicos.dir,'Serviços',!futurosPublicos.dir.startsWith('<p'))
const canais='<a class="btn" data-whats hidden target="_blank" rel="noopener noreferrer">Abrir WhatsApp ↗</a><a class="btn" data-mail hidden>Abrir e-mail ↗</a>'
function brief(tipo){
 const pedido=tipo==='Orçamento',perfil=tipo==='Apresentação profissional'
 return `<div class="formgrid"><form id="brief" class="box" data-tipo="${tipo}"><h2>${pedido?'Descreva o pedido':perfil?'Seu perfil':'Sua mensagem'}</h2><div class="fields"><label class="wide">${pedido?'Tipo de serviço':perfil?'Especialidade':'Assunto'}<select data-campo="Assunto">${(pedido?['Impressão 3D','Modelagem 3D','Peças automotivas','Personalização em lote','Outro']:perfil?['Impressão 3D','Modelagem 3D','Ambos']:['Atendimento','Parceria','Formações','Compra','Acesso','Privacidade','Outro']).map(v=>'<option>'+v+'</option>').join('')}</select></label><label class="wide">${pedido?'Modelo ou referência':perfil?'Nome profissional':'Produto ou tema'}<input name="projeto" data-campo="${pedido?'Referência':perfil?'Profissional':'Tema'}" maxlength="120"></label>${pedido?'<label>Quantidade<input data-campo="Quantidade" type="number" min="1" max="999999" value="1" required></label><label>Prazo desejado<input data-campo="Prazo" type="date"></label>':''}${pedido||perfil?'<label class="wide">Cidade e estado<input data-campo="Local" maxlength="90" placeholder="Cidade / UF"></label>':''}<label class="wide">${pedido?'Medidas, material e acabamento':perfil?'Equipamentos, região e capacidade':'Mensagem'}<textarea required data-campo="Detalhes" maxlength="800" placeholder="Escreva os detalhes aqui"></textarea></label><small class="wide">Não inclua senhas, documentos ou dados bancários.</small></div><div class="row"><button type="submit" class="btn">Gerar resumo ${ico('→')}</button></div></form><div><div id="draft" class="box" hidden><h2>Confira antes de enviar</h2><div id="resumo" class="result" aria-live="polite"></div><div class="row">${canais}<button type="button" id="copy" class="btn outline">Copiar resumo</button><button type="button" id="save" class="btn outline">Salvar em TXT</button></div><p class="small">Nenhuma mensagem foi enviada automaticamente. Revise o texto no canal escolhido antes de confirmar.</p></div><div class="box"><h2>Como funciona</h2><p>O formulário prepara um texto no seu dispositivo. Você pode copiar ou baixar o resumo para compartilhar pelo canal de sua preferência.</p><p data-offline>O envio direto à Tribbo está indisponível no momento.</p><p>${pedido?url('/negocios/recebido/','Próximos passos'):url('/ajuda/','Central de ajuda')}</p></div></div></div>`
}
simple('/negocios/solicitar/','Solicitar orçamento','Prepare um resumo com as informações necessárias para estimar a produção.',brief('Orçamento'),'Serviços')
simple('/negocios/recebido/','Depois de enviar','Confira se a mensagem saiu do seu e-mail ou aplicativo. Esta página não confirma o recebimento do pedido.',article([['Acompanhe a conversa','Combine o retorno pelo mesmo canal de envio. Antes de aprovar a produção, confirme o preço, o prazo, o material e a necessidade de uma amostra física.']]),'Serviços',false,bt('/negocios/solicitar/','Criar outro resumo'))
simple('/contato/','Fale com a Tribbo','Organize sua dúvida ou proposta e escolha como compartilhar a mensagem.',brief('Contato'),'Atendimento')
simple('/aprender/','Aprender na prática','Comece por um guia gratuito e aprofunde a técnica na formação correspondente.',guideLinks()+block(h('Outras formas de aprender')+links([['Trilhas','Encontre uma formação pelo seu objetivo.','/aprender/trilhas/'],['Ferramentas','Calcule custos e confira modelos.','/ferramentas/'],['Agenda','Veja a programação da comunidade.','/agenda/']])),'Aprender')
simple('/aprender/trilhas/','Trilhas de estudo','Escolha um resultado para orientar seu estudo.',links(cursos.map(o=>[o.nome,o.projeto,'/aprender/trilhas/'+o.slug+'/']),'two'),'Aprender')
for(const [i,[title,desc,steps]] of guias.entries()){
 const o=cursos[i]
 simple('/aprender/guias/'+o.guia+'/',title,desc,article(steps)+block(links([[o.nome,o.frase,route(o)],['Todos os guias','Voltar ao material gratuito.','/aprender/']],'two')),'Guias')
 simple('/aprender/trilhas/'+o.slug+'/',o.nome,o.projeto,article(o.modulos)+block(links([[title,'Ler o guia gratuito.','/aprender/guias/'+o.guia+'/'],['Curso completo','Veja a oferta e o programa.',route(o)]],'two')),'Trilhas',false)
}
simple('/agenda/','Agenda da comunidade',futurosPublicos.agenda?'Veja os próximos encontros da Tribbo 3D.':'Nenhum encontro com data pública confirmada no momento.',futurosPublicos.agenda+links([['Estudar agora','Acesse os guias gratuitos.','/aprender/'],['Conhecer os grupos','Encontre o tema da sua próxima conversa.','/clube/grupos/']],'two'),'Clube',Boolean(futurosPublicos.agenda))
simple('/ferramentas/','Ferramentas','Utilitários para o dia a dia de quem trabalha com impressão 3D.',links([['Calculadora de preço','Custo, margem e preço por peça.','/ferramentas/precificacao/'],['Assistente de escolha','Encontre o curso ou serviço que combina com seu objetivo.','/ferramentas/assistente/'],['Visualização 3D','Explore modelos, gire e aproxime a câmera.','/ferramentas/visualizador/'],registry[2]]),'Ferramentas')
const fields=[['qtd','Peças no lote',100],['gramas','Material total (g)',800],['kg','Filamento (R$/kg)',90],['horas','Horas de máquina',10],['maquina','Máquina (R$/h)',4],['outros','Outros custos (R$)',38],['taxas','Taxas sobre a venda (%)',0],['margem','Margem desejada (%)',25]]
simple('/ferramentas/precificacao/','Calculadora de preço','Ajuste o exemplo de 100 peças com os valores do seu lote. Os resultados são estimativas.',`<div class="formgrid"><form class="box" id="calc"><div class="fields">${fields.map(([k,n,v])=>'<label>'+n+'<input type="number" name="'+k+'" min="'+(k==='qtd'?1:0)+'" max="100000000" step="'+(k==='qtd'?1:'any')+'" required value="'+v+'"></label>').join('')}</div><div class="row"><button type="reset" class="btn outline">Restaurar exemplo</button></div></form><div class="box results" aria-live="polite"><p id="err" hidden>Revise os valores. Use ao menos uma peça, custos não negativos e uma soma de taxas e margem inferior a 100%.</p><div id="valores">${tag('Preço do lote')}<output class="value" id="total"></output><hr><p>Por unidade <b id="peca"></b></p><p>Custo do lote <b id="custo"></b></p><p>Margem estimada em reais <b id="margemValor"></b></p></div><hr><p>Inclua em outros custos o trabalho manual, as perdas e a embalagem. O preço é o custo dividido pela fração da receita que sobra após as taxas e a margem.</p><p>${url('/aprender/guias/preco-de-um-lote/','Entenda o exemplo')}</p></div></div>`,'Ferramentas')
simple('/ferramentas/visualizador/','Visualização 3D','Inspecione uma peça antes de escolher a referência para seu pedido.',article([['Abrir uma prévia','No catálogo de chaveiros, escolha um modelo. Arraste para girar, use a roda do mouse ou o gesto de pinça para aproximar.'],['Comparar modelos','Use os botões de anterior e próximo. Confira as medidas na ficha e marque o coração para reencontrar o item neste navegador.']]),'Ferramentas',true,bt('/chaveiros/','Explorar em 3D'))
const aluno=(t='Acessar a Kiwify')=>'<a class="btn" href="https://dashboard.kiwify.com.br/courses" data-aluno>'+t+ico()+'</a>'
simple('/entrar/','Área do aluno','Use o e-mail da compra para entrar na Kiwify. Você encontrará os produtos liberados para a sua conta.',links([['Primeiro acesso','Veja como localizar o e-mail de aprovação.','/ajuda/acesso/'],['Central do membro','Navegue pelas opções de acesso e suporte.','/membros/']],'two'),'Acesso',false,aluno())
simple('/boas-vindas/','Boas-vindas à Tribbo','Confirme a aprovação no e-mail da compra. Esta página não comprova o pagamento.',article([['Pagamento em análise','Confira o status no canal de compra antes de fazer uma nova tentativa.'],['Acesso liberado','Use o link do e-mail de aprovação para cadastrar sua senha ou abra a área do aluno com o mesmo e-mail.']]),'Acesso',false,bt('/entrar/','Acessar a área do aluno'))
const acesso={
 'comecar':['Primeiros passos','Localize suas aulas na Kiwify. Escolha uma formação e encontre o grupo ligado ao seu projeto.','/clube/grupos/','Conhecer grupos'],
 'perfil':['Perfil profissional','Prepare uma apresentação para compartilhar nos canais autorizados da comunidade.','/negocios/prestadores/','Orientações para prestadores'],
 'grupos':['Meus grupos','Escolha o tema e consulte no clube os canais disponíveis para o seu acesso.','/clube/grupos/','Grupos do clube'],
 'oportunidades':['Oportunidades','Consulte as demandas divulgadas nos canais da comunidade. Combine escopo e disponibilidade antes de enviar uma proposta.','/negocios/prestadores/','Como participar'],
 'biblioteca':['Minha biblioteca','Os materiais de apoio disponíveis ficam nas aulas das formações que você adquiriu.','/licencas/','Licenças de arquivos'],
 'aulas':['Minhas aulas','Abra o curso adquirido na área do aluno para retomar o estudo.','/aprender/','Guias gratuitos'],
 'conta':['Minha conta','Use o painel da Kiwify para visualizar os produtos vinculados ao e-mail da compra.','/membros/conta/assinatura/','Assinatura'],
 'conta/assinatura':['Assinatura','Confira o período contratado e as condições da sua compra no comprovante e no painel do aluno.','/cancelamento/','Cancelamento e reembolso'],
 'favoritos':['Favoritos','Os favoritos dos chaveiros ficam salvos neste navegador. Abra o catálogo e selecione Favoritos.','/chaveiros/?favoritos=1','Abrir favoritos'],
 'orcamentos':['Meus orçamentos','Os resumos são salvos no seu dispositivo quando você escolhe Salvar em TXT. Consulte negociações no canal que utilizou para enviá-las.','/negocios/solicitar/','Preparar um orçamento'],
 'beneficios':['Meus benefícios','Confira no espaço do clube as condições vigentes de cada parceria.','/clube/parceiros/','Propor uma parceria'],
 'notificacoes':['Notificações','Para ajustar alertas de um grupo, use as preferências do canal correspondente.','/ajuda/','Consultar ajuda'],
 'producao':['Planejar produção','Organize a quantidade, os custos e o tempo de máquina antes de confirmar a encomenda.','/ferramentas/precificacao/','Calcular o lote']
}
simple('/membros/','Central do membro','Atalhos para suas aulas, materiais e comunidade. A autenticação acontece no ambiente da Kiwify.',links(Object.entries(acesso).map(([k,[n,d]])=>[n,d,'/membros/'+k+'/'])),'Acesso',false,aluno())
for(const [k,[n,d,u,cta]] of Object.entries(acesso)){
 const body=k==='grupos'?cardsGroups():k==='perfil'?brief('Apresentação profissional'):k==='biblioteca'?links(cursos.map(o=>[o.nome,'Consultar os materiais do curso.','/membros/biblioteca/'+o.slug+'/']),'two'):links([['Central do membro','Voltar às opções da sua conta.','/membros/'],['Suporte','Tire dúvidas sobre o seu acesso.','/ajuda/']],'two')
 simple('/membros/'+k+'/',n,d,body,'Área do membro',false,bt(u,cta)+aluno())
}
for(const [n,f,k,d] of grupos)simple('/membros/grupos/'+k+'/',n,d,'<div class="split"><div style="max-width:210px"><img src="/assets/grupos/'+f+'_320x480.png" alt="'+n+'"></div>'+article([['Como entrar','Consulte na área do clube o canal deste grupo e as condições de participação.'],['Antes de compartilhar','Respeite a autoria dos arquivos e as informações de clientes. '+url('/regras/','Leia as regras da comunidade')+'.']])+'</div>','Comunidade',false,aluno('Abrir área do clube')+bt('/clube/grupos/','Todos os grupos',true))
for(const o of cursos)simple('/membros/biblioteca/'+o.slug+'/',o.nome,'Abra a formação na Kiwify para consultar os materiais vinculados às aulas liberadas.',article([['Uso de arquivos','As condições de uso dependem da licença de cada projeto. Consulte as instruções do material antes de iniciar a produção.']]),'Área do membro',false,aluno('Consultar materiais')+bt('/membros/biblioteca/','Minha biblioteca',true))
simple('/ajuda/','Central de ajuda','Encontre orientações de acesso, pagamentos, licenças e uso do catálogo.',bigindex(ajuda.map(([k,n,d])=>[n,'Ver orientação','/ajuda/'+k+'/',d])),'Atendimento',true,bt('/contato/','Preparar mensagem'))
for(const [k,n,d,u,b] of ajuda)simple('/ajuda/'+k+'/',n,d,links([['Mais respostas','Voltar à central de ajuda.','/ajuda/'],['Atendimento','Organize uma mensagem com sua dúvida.','/contato/']],'two'),'Ajuda',true,bt(u,b))
const policies=[
 ['licencas','Licenças e arquivos','Antes de produzir, confira o que a licença de cada projeto permite.',[['Prévias públicas','As vitrines destinam-se à consulta. Uma prévia não concede permissão para extrair o arquivo, distribuir cópias ou vender a peça.'],['Projetos de aula','Observe a licença anexada ao projeto e a autorização para alterações, uso comercial e divulgação de imagens. Se a permissão não estiver clara, consulte o titular.'],['Conteúdo de terceiros','Marcas, desenhos e personagens podem pertencer a terceiros. A oferta de um curso não transfere os direitos sobre esses elementos.']]],
 ['regras','Regras da comunidade','Use os canais para trocar conhecimento e construir relações profissionais.',[['Convivência','Respeite os participantes. Não publique spam, assédio ou mensagens discriminatórias. Use o espaço adequado para propostas comerciais.'],['Projetos e clientes','Obtenha permissão para divulgar trabalhos, referências ou imagens. Preserve os dados do cliente e não compartilhe arquivos pagos ou acessos de terceiros.'],['Negociações','Defina por escrito escopo, prazo, preço, protótipo e entrega. Relate problemas pelo canal de atendimento.']]],
 ['termos','Termos de uso','Condições de navegação e funcionamento das ofertas da Tribbo 3D.',[['Oferta escolhida','Há quatro cursos avulsos e duas modalidades de acesso ao clube. Revise preço, prazo de acesso, conteúdo incluído e condições de renovação no checkout antes do pagamento.'],['Acesso e materiais','Use sua própria conta na Kiwify. A disponibilidade de materiais depende da compra e das permissões de cada projeto. Ferramentas externas podem ter custo separado.'],['Catálogos e serviços','Medidas e aplicações devem ser verificadas antes da fabricação. O formulário gera um resumo. A negociação, o pagamento e a entrega de serviços são combinados entre quem solicita e quem produz.'],['Suporte','Em caso de divergência na oferta, consulte o atendimento antes de prosseguir.']]],
 ['privacidade','Privacidade','Como as informações são usadas ao navegar neste site.',[['No seu dispositivo','A calculadora e os formulários funcionam no navegador. As marcações de favoritos são mantidas no armazenamento local e podem ser apagadas nos dados do site.'],['Ao compartilhar','O resumo é enviado ao canal externo somente quando você o abre e confirma a mensagem. Verifique o destinatário. Evite inserir senhas ou documentos.'],['Serviços externos','A hospedagem pode registrar dados técnicos de acesso. A Kiwify administra login, compras e conteúdo restrito. Ao abrir fotos, referências ou serviços externos, consulte as respectivas políticas.'],['Solicitações','Use o canal de contato para dúvidas ou solicitações referentes aos seus dados.']]],
 ['cancelamento','Cancelamento e reembolso','Identifique a oferta e o e-mail usados na compra antes de solicitar atendimento.',[['Localize o comprovante','Confira produto, data de aprovação e modalidade de acesso no e-mail de confirmação. Verifique se a compra foi avulsa ou se há cobrança recorrente.'],['Escolha a solicitação','Para interromper uma renovação ou consultar reembolso de um pagamento, siga as opções da sua compra e as orientações da Kiwify. Guarde o protocolo.'],['Precisa de ajuda?',url('https://ajuda.kiwify.com.br/pt-br/','Consultar a central da Kiwify')+' ou preparar uma mensagem para o atendimento da Tribbo. Não envie números de cartão ou senhas.']]]
]
for(const [k,t,d,s] of policies)simple('/'+k+'/',t,d,article(s)+'<div class="row" style="margin-top:32px">'+bt('/contato/','Contato')+'</div>','Informações',true)
simple('/criadores/','Criadores','Apresente projetos de sua autoria para conversar sobre uma parceria.',article([['O que incluir','Envie uma descrição do projeto e um link público para seu portfólio. Indique a autoria, os formatos, os testes realizados e as condições que deseja negociar. Não envie arquivos de produção no primeiro contato.']]),'Clube',true,bt('/contato/','Apresentar portfólio'))
simple('/404.html','Página não encontrada','O endereço pode ter mudado. Use o mapa para encontrar a página certa.',links([['Cursos','Veja as quatro formações.','/cursos/'],['Catálogos','Consulte peças e modelos.','/catalogo/'],['Suporte','Resolva dúvidas sobre o acesso.','/ajuda/']]),'Tribbo 3D',false,bt('/','Início')+bt('/mapa/','Mapa do site',true))

const planos=[['anual','Anual',997,'Um ano de acesso','Escolha um projeto para os próximos 12 meses. Aprenda a modelar, prepare a produção e calcule o valor de uma encomenda.'],['vitalicio','Vitalício',1997,'Acesso vitalício','Volte às aulas conforme chegam novos projetos. Alterne entre modelagem, peças automotivas, miniaturas e gestão do seu negócio.']]
for(const [k,n,v,d,intro] of planos){
 const title='Tribbo 3D • '+n
 const act=buy(k,title,v,'Escolher o '+n.toLowerCase())
 page('/planos/'+k+'/',title,d+' ao clube, às quatro formações e à comunidade por '+money(v)+'.',hero('Plano '+n+' · '+money(v),d,intro,act+bt('/planos/','Comparar planos',true))+block(h('As quatro formações do clube')+courseCards(),'tight')+block(h('Além das aulas')+ben(),'tinted')+faqSec(clubFAQ)+block('<div class="banner"><div>'+tag(d)+'<h2>'+title+' · '+money(v)+'</h2></div>'+act+'</div>','tight'),'Clube')
}
page('/loja/','Loja Tribbo 3D','Veja as seis opções de compra. Escolha uma formação avulsa ou o acesso anual ou vitalício ao clube.',hero('Loja','O que você quer aprender?','Compre um curso específico ou entre no clube para ter as quatro formações e participar da comunidade.',bt('/ferramentas/assistente/','Me ajude a escolher',true))+block(h('Cursos avulsos')+courseCards(),'tight')+block(h('Clube Tribbo 3D')+prices(),'tinted')+faqSec(clubFAQ),'Cursos')
const goals=[['Criar um modelo a partir de imagens',0],['Reproduzir uma peça de acabamento automotivo',1],['Fazer miniaturas em escala',2],['Vender e organizar a produção',3]].map(([q,i])=>[q,cursos[i].nome,route(cursos[i])])
simple('/ferramentas/assistente/','Qual é o seu objetivo?','Escolha o que pretende fazer agora para encontrar um curso, serviço ou ferramenta.',links([...goals,['Estudar vários temas e participar dos grupos','Compare os planos do clube.','/planos/'],['Encomendar uma peça','Prepare um pedido de orçamento.','/negocios/solicitar/'],['Precificar um lote','Calcule custos e margem.','/ferramentas/precificacao/'],['Escolher uma referência','Explore os catálogos.','/catalogo/']]),'Ferramentas')

const offers=[...planos.map(([id,nome,preco])=>({id,nome:'Tribbo 3D '+nome,preco,rota:'/planos/'+id+'/'})),...cursos.map(o=>({id:o.id,nome:o.nome,preco:o.preco,rota:route(o)}))]
const jump=(dest,mode='interno')=>{
 const abs=dest.startsWith('https:'),rel=abs?dest:'../'.repeat(mode)+dest.slice(1)
 const keep=mode==='espelho'?'u.pathname=location.pathname;':''
 return '<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>Tribbo 3D</title><link rel="canonical" href="'+(abs?dest:site+dest)+'"><style>body{background:#0d1012;color:white;font:18px/1.6 system-ui;margin:10vw}a{color:#b0ec10}</style></head><body><p>Abrindo a Tribbo 3D…</p><a id="go" href="'+rel+'">Continuar para o site →</a><script>const a=document.getElementById("go"),u=new URL(a.href);'+keep+'if(u.protocol==="file:"&&u.pathname.endsWith("/"))u.pathname+="index.html";u.search=location.search;u.hash=location.hash;a.href=u.href;if(location.href!==u.href)location.replace(u.href)</script></body></html>'
}
const alias=(origem,destino)=>{
 if(!pages.some(p=>p.rota===destino))throw Error(destino)
 aliases.push({origem,destino})
 put('dist'+origem+'index.html',jump(destino,origem.split('/').filter(Boolean).length))
}
for(const ofr of offers){
 const k=ofr.rota.split('/').at(-2)
 alias('/loja/produtos/'+k+'/',ofr.rota)
 alias('/campanhas/'+k+'/',ofr.rota)
}
alias('/campanhas/clube/','/clube/')
alias('/loja/produtos/clube/','/clube/')
alias('/campanhas/','/loja/')
alias('/loja/produtos/','/loja/')
alias('/aprender/guias/','/aprender/')
const principal=pages.filter(p=>!/^\/(modelos|car-parts\/pecas)\/.+/.test(p.rota)&&p.rota!='/404.html')
const grouped=Object.groupBy(principal,p=>p.secao)
simple('/mapa/','Mapa do site','Pesquise páginas, formações e serviços. As listas de modelos e de peças reúnem as 1.235 fichas dos catálogos.',findbox('Buscar no mapa')+Object.entries(grouped).map(([key,list])=>'<section class="mapsection"><h2>'+esc(key)+'</h2>'+directory(list.map(x=>[x.titulo,x.rota,x.rota,x.secao]))+'</section>').join(''),'Tribbo 3D')
const canonical=new URL(site).hostname
const doms=[['www.'+canonical,'/','espelho'],['tribbo3d.com.br','/','espelho'],['www.tribbo3d.com.br','/','espelho'],...[['clube','/clube/'],['planos','/planos/'],['cursos','/cursos/'],['loja','/loja/'],['ia',offers[2].rota],['carparts',offers[3].rota],['modelismo',offers[4].rota],['negocios',offers[5].rota],['servicos','/negocios/'],['catalogo','/catalogo/'],['chaveiros','/chaveiros/'],['pecas','/car-parts/'],['comunidade','/clube/grupos/'],['membros','/entrar/'],['ajuda','/ajuda/'],['aprender','/aprender/'],['ferramentas','/ferramentas/'],['agenda','/agenda/']].map(([s,p])=>[s+'.'+canonical,p,'atalho'])]
for(const [host,p,mode] of doms){
 if(!pages.some(x=>x.rota===p))throw Error(host+' destino inválido')
 
}
put('dist/CNAME',canonical+'\n')
put('dist/assets/js/local.js',`/* Arquivo gerado. Alias HTTPS e navegação local. */
(()=>{
const aliases=${JSON.stringify(Object.fromEntries(doms.map(([host,p,mode])=>[host,mode==='espelho'?'*':p])),null,2)};
const alvo=Object.hasOwn(aliases,location.hostname)&&aliases[location.hostname];
if(alvo){
 const u=new URL('${site}');u.pathname=alvo==='*'?location.pathname:alvo;
 u.search=location.search;u.hash=location.hash;location.replace(u.href);return;
}
if(location.protocol==='file:'){
 const fix=a=>{if(!a?.getAttribute('href'))return;const u=new URL(a.href);if(u.protocol==='file:'&&u.pathname.endsWith('/')){u.pathname+='index.html';a.href=u.href}};
 document.querySelectorAll('a[href]').forEach(fix);
 document.addEventListener('click',e=>fix(e.target.closest('a[href]')),true);
}
})();
`)
const indexable=pages.filter(x=>x.indexar)
put('dist/sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+indexable.map(x=>'  <url><loc>'+site+esc(x.rota)+'</loc></url>').join('\n')+'\n</urlset>\n')
put('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+site+'/sitemap.xml\n')

for(const {rota} of pages){
 const arquivo='dist'+rota+(rota.endsWith('/')?'index.html':'')
 if(!fs.existsSync(arquivo))throw Error('Página ausente '+arquivo)
}
for(const {id,rota} of offers){
 if(!read('dist'+rota+'index.html').includes('data-buy="'+id+'"'))throw Error('Verifique a oferta '+rota)
}
console.log('Páginas:',pages.length,'• ofertas:',offers.length,'• indexáveis:',indexable.length)
