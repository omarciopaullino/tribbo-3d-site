// Produz somente páginas públicas a partir das entradas aprovadas.
export function futuros({read,slug,esc,page,article,hero,block,bt,toForm,links,h}){
 const lista=JSON.parse(read('conteudo.json'))
 const dir=[],agenda=[]
 const campo=(v)=>{if(typeof v!=='string'||!v.trim())throw Error('Preencha todos os campos em conteudo.json');return v.trim()}
 const chave=v=>{const key=slug(campo(v));if(!key)throw Error('Identificador vazio em conteudo.json');return key}
 for(const [nome,arr] of Object.entries(lista)){
  if(!['profissionais','servicos','eventos'].includes(nome)||!Array.isArray(arr))throw Error('Formato de conteudo.json inválido')
  for(const row of arr){
   const evento=nome==='eventos',pro=nome==='profissionais'
   const title=campo(row.titulo),desc=campo(row.descricao),detalhes=campo(row.detalhes)
   const p=evento?'/agenda/'+chave(row.slug)+'/':pro?'/profissionais/'+chave(row.slug)+'/':'/negocios/servicos/'+chave(row.servico)+'/'+chave(row.cidade)+'/'
   const tema=evento?'Agenda':pro?'Profissional':'Atendimento local'
   const acao=evento?bt('/entrar/','Consultar acesso')+bt('/agenda/','Ver agenda',true):bt(toForm(title),'Preparar orçamento')+bt('/negocios/profissionais/','Voltar ao diretório',true)
   page(p,title,desc,hero(tema,esc(title),esc(desc),acao)+block(article([[evento?'Quando e como participar':'Sobre o atendimento',esc(detalhes)]]),'tight'),evento?'Agenda':'Serviços')
   const group=evento?agenda:dir
   group.push([title,desc,p])
  }
 }
 return {dir:dir.length?h('Profissionais e serviços locais')+links(dir):'<p class="note">O diretório ainda não tem perfis públicos. Nenhum profissional recebe dados até você compartilhar a solicitação.</p>',agenda:agenda.length?links(agenda):''}
}
