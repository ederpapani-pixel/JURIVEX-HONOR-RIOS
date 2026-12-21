'use strict';
const rows=[
['1.1','Consultivo e contratos','Consulta jurídica',539.25,0],
['1.1(a)','Consultivo e contratos','Consulta com análise excepcional de documentos',1155.52,0],
['1.2','Consultivo e contratos','Hora intelectual',868.96,0],
['1.3','Consultivo e contratos','Acompanhamento / exame em órgão público',1216.54,10],
['1.4','Consultivo e contratos','Acompanhamento de notificações e perícias',868.96,0],
['1.6','Consultivo e contratos','Cobrança amigável',1216.54,10],
['1.7','Consultivo e contratos','Consignação extrajudicial',2085.52,10],
['1.10','Consultivo e contratos','Notificação extrajudicial',868.96,0],
['1.11','Consultivo e contratos','Elaboração de contrato ou distrato',4930.26,3],
['1.12','Consultivo e contratos','Parecer jurídico / memorial',3475.84,0],
['1.14','Consultivo e contratos','Requerimentos e petições',1216.54,0],
['1.15','Consultivo e contratos','Análise de processo',770.35,0],
['1.16','Consultivo e contratos','Intervenção para solução amigável',3081.42,10],
['Indicativo d','Empresarial','Advocacia de partido (mensal)',3081.42,0],
['1.8','Empresarial','Exame e visto de constituição de sociedade',2085.52,0],
['4.37','Empresarial','Dissolução societária',6951.68,20],
['5.1','Empresarial','Pedido de falência, até a decretação',5213.74,20],
['5.5','Empresarial','Habilitação ou divergência de crédito',4344.80,20],
['2.1','Administrativo','Defesa em sindicância / processo administrativo',3128.26,10],
['2.2','Administrativo','Recurso em processo administrativo',6082.72,5],
['2.3','Administrativo','Ação ou defesa administrativa',10427.52,20],
['3.1','Juizados especiais','Inicial ou contestação e audiência',1390.33,20],
['3.2','Juizados especiais','Atuação na segunda instância',1042.75,10],
['3.3','Juizados especiais','Sustentação oral',1042.75,10],
['4.1','Cível','Procedimento comum — ação ou defesa',6256.51,20],
['4.3','Cível','Cumprimento de sentença',3475.84,20],
['4.4','Cível','Impugnação de cumprimento de sentença',3475.84,20],
['4.5','Cível','Execução de título extrajudicial',3475.84,20],
['4.6','Cível','Embargos à execução',3475.84,20],
['4.10','Cível','Consignação em pagamento judicial',4344.80,20],
['4.13','Cível','Prestação de contas',10427.52,0],
['4.24','Cível','Ação monitória',3081.41,10],
['4.28','Cível','Retificação de registro público',4344.80,0],
['4.29','Cível','Alvará judicial',3081.41,20],
['4.31','Cível','Mandado de segurança',6951.68,20],
['4.38','Cível','Cancelamento de protesto',4344.80,15],
['4.15','Imobiliário e locações','Ação possessória de imóvel',6082.72,20],
['4.17','Imobiliário e locações','Usucapião',6082.72,20],
['4.18','Imobiliário e locações','Divisão e demarcação',5392.48,10],
['4.19','Imobiliário e locações','Embargos de terceiro',6082.72,10],
['4.32','Imobiliário e locações','Ação de despejo',5392.48,20],
['4.33','Imobiliário e locações','Ação renovatória de locação',5392.48,20],
['4.34','Imobiliário e locações','Ação revisional de aluguel',5392.48,20],
['4.35','Imobiliário e locações','Consignação de aluguel',4344.80,20],
['4.36','Imobiliário e locações','Acompanhamento de despejo ou reintegração',3475.84,0],
['4.45','Imobiliário e locações','Registro de loteamento (grupo de dez lotes)',4344.80,10],
['6.1(a)','Família','Divórcio judicial consensual',7820.64,0],
['6.1(b)','Família','Divórcio consensual com alimentos / bens',7820.64,6,'add'],
['6.1(c)','Família','Divórcio judicial litigioso',12165.42,0],
['6.1(d)','Família','Divórcio litigioso com alimentos / bens',12165.42,10,'add'],
['6.4','Família','Divórcio extrajudicial',4344.80,6,'add'],
['6.5(a)','Família','Dissolução consensual de união estável',7820.64,0],
['6.5(c)','Família','Dissolução litigiosa de união estável',12165.42,0],
['6.20','Família','Alteração de guarda',6082.72,0],
['6.23(a)','Sucessões','Inventário judicial sem litígio',6082.72,8],
['6.23(b)','Sucessões','Inventário judicial litigioso',6082.72,10],
['6.24','Sucessões','Inventário negativo',4344.80,0],
['6.25(a)','Sucessões','Inventário em cartório',4344.80,6],
['6.27','Sucessões','Remoção de inventariante',10427.52,0],
['7.1.9','Previdenciário','Planejamento previdenciário',3475.84,0],
['7.1.17','Previdenciário','Ação de concessão / restabelecimento de benefício',3503.16,20,'max','20% a 30%'],
['7.1.20','Previdenciário','Ação de revisão de benefício',3503.16,20,'max','20% a 30%'],
['Livre','Personalizado','Outro serviço — valor livre',0,0]
].map(([id,area,name,min,pct,method='max',pctText])=>({id,area,name,min,pct,method,pctText:pctText||(pct?pct+'%':'—')}));
const $=id=>document.getElementById(id), num=id=>{const v=$(id).value;return v===''?0:Number(v)}, brl=x=>Number(x).toLocaleString('pt-BR',{style:'currency',currency:'BRL'}), pct=x=>Number(x).toLocaleString('pt-BR',{maximumFractionDigits:4})+'%';
const dataIds=['area','service','economic','pct','desired','cost','extra','regime','rbt','cbs','ibs','iss','das','other','entry','installments'];
let selected=rows.find(r=>r.id==='1.11'), current=null, timer;
function showToast(s){$('toast').textContent=s;$('toast').classList.add('show');clearTimeout(timer);timer=setTimeout(()=>$('toast').classList.remove('show'),2400)}
function makeOption(v,t){const o=document.createElement('option');o.value=v;o.textContent=t;return o}
function setText(id,t){$(id).textContent=t}
function getSaved(){try{return JSON.parse(localStorage.getItem('jurivex-hist-v1')||'[]')}catch{return []}}
function getValues(){return Object.fromEntries(dataIds.map(k=>[k,$(k).value]))}
function persistDraft(){try{localStorage.setItem('jurivex-draft-v1',JSON.stringify(getValues()))}catch{}}
const areas=[...new Set(rows.map(r=>r.area))];areas.forEach(a=>$('area').append(makeOption(a,a)));
function updateServices(id){
 const list=rows.filter(r=>r.area===$('area').value);
 $('service').replaceChildren(...list.map(r=>makeOption(r.id,r.name)));
 if(list.some(r=>r.id===id))$('service').value=id;
 updateService(false);
}
function refAmount(){
 if(!selected.min)return 0;
 const econ=Math.max(0,num('economic')),rate=Math.max(0,num('pct'))/100;
 return selected.method==='add'?selected.min+econ*rate:Math.max(selected.min,econ*rate);
}
function updateService(reset=true){
 selected=rows.find(r=>r.id===$('service').value)||rows.at(-1);
 $('reference').hidden=selected.id==='Livre';
 $('economicWrap').hidden=!selected.pct;
 setText('oabMin',selected.min?brl(selected.min):'Livre');
 setText('oabPct',selected.pctText);
 $('useRef').disabled=!selected.min;
 $('pct').value=selected.pct;
 if(reset){$('economic').value=0;$('desired').value=selected.min||0}
 update();
}
function updateReference(){
 const ref=refAmount();
 let txt=selected.min?'Referência estimada: '+brl(ref)+'.':'Informe livremente os honorários. Consulte a tabela para verificar o mínimo aplicável.';
 if(selected.pct)txt+=' '+(selected.method==='add'?'Mínimo acrescido do percentual.':'Maior entre o mínimo e o percentual escolhido.')+(num('economic')<=0?' Informe a base econômica para completar a referência.':'');
 if(selected.id==='1.16')txt+=' O percentual pressupõe interesse econômico.';
 setText('refHint',txt);
 const below=selected.min&&num('desired')<ref;
 $('minWarn').className=below?'warn':'';
 setText('minWarn',below?'Meta líquida abaixo da referência de '+brl(ref)+'. Confira o valor contratual e as regras da OAB antes de fechar a proposta.':'');
}
function updateRegime(reset=true){
 const r=$('regime').value,simple=r==='simples',regular=r==='regular';
 $('simplesFields').hidden=!simple;$('outsideFields').hidden=simple;$('issWrap').hidden=simple;$('dasWrap').hidden=regular;
 if(reset){
  if(regular){$('cbs').value=7.28;$('ibs').value=.07;$('das').value=0;$('iss').value=0;$('other').value=0}
  if(simple){$('cbs').value=0;$('ibs').value=0;$('iss').value=0;$('other').value=0}
  if(r==='personal'){$('cbs').value=0;$('ibs').value=0;$('iss').value=0;$('das').value=0;$('other').value=0}
 }
 if(simple){
  const d=dasRate(num('rbt'));
  if(d!==null){$('das').value=d.toFixed(4);$('das').readOnly=true;setText('fascia','Alíquota efetiva estimada do DAS: '+pct(d)+'. RBT12 conforme Anexo IV (2027–2028).')}
  else{$('das').readOnly=false;setText('fascia','RBT12 acima de R$ 3,6 milhões ou inválida. Informe manualmente a alíquota efetiva e eventuais tributos fora do DAS.')}
  setText('regimeNote','DAS integral: CBS, IBS e ISS não são somados separadamente. CPP e outras obrigações fora do DAS devem ser consideradas na reserva, se aplicáveis.');
 }else{
  $('das').readOnly=false;
  setText('regimeNote',regular?'CBS 7,28% e IBS 0,07% (redução de 30%, em 2027). ISS e demais encargos começam em zero apenas como hipótese — informe a carga do seu caso.':'Configure somente tributos efetivamente devidos; não conte novamente o IBS/CBS já incluído em eventual DAS. Para híbrido, informe o DAS residual e os tributos por fora.');
 }
}
function appendAmount(label,val){
 const div=document.createElement('div');div.className='amount-row';const a=document.createElement('span'),b=document.createElement('b');a.textContent=label;b.textContent=brl(val);div.append(a,b);$('breakdown').append(div);
}
function update(){
 updateReference();
 const regime=$('regime').value;
 const input={desired:num('desired'),cost:num('cost'),extra:num('extra'),cbs:regime==='simples'?0:num('cbs'),ibs:regime==='simples'?0:num('ibs'),iss:regime==='simples'?0:num('iss'),das:regime==='regular'?0:num('das'),other:num('other')};
 try{
  if(num('pct')<0||num('pct')>100||num('economic')<0)throw new Error('Verifique o valor econômico e percentual aplicado.');
  if(regime==='simples'&&num('rbt')<0)throw new Error('RBT12 não pode ser negativa.');
  current=quote(input);
  setText('gross',brl(current.gross));setText('net',brl(current.net));setText('costOut',brl(input.cost));setText('taxOut',brl(current.tax));setText('extraOut',brl(input.extra));setText('totalOut',brl(current.total));
  setText('absorb',brl(current.absorb)+' líquidos');setText('loss','Redução estimada de '+brl(current.loss)+' em relação à meta.');
  const denom=current.gross||1;
  $('netBar').style.width=Math.max(0,current.net/denom*100)+'%';$('costBar').style.width=input.cost/denom*100+'%';$('taxBar').style.width=current.tax/denom*100+'%';
  $('breakdown').replaceChildren();appendAmount('Base antes de IBS/CBS',current.base);
  if(input.cbs||regime==='regular')appendAmount('CBS · '+pct(input.cbs),current.cbsTax);
  if(input.ibs||regime==='regular')appendAmount('IBS · '+pct(input.ibs),current.ibsTax);
  if(input.iss)appendAmount('ISS · '+pct(input.iss),current.issTax);
  if(input.das||regime==='simples')appendAmount('DAS · '+pct(input.das),current.dasTax);
  if(input.other)appendAmount('Outras reservas · '+pct(input.other),current.otherTax);
  const ep=Math.min(100,Math.max(0,num('entry'))),n=Math.max(1,Math.min(60,Math.floor(num('installments')||1)));
  const entry=Math.round(current.gross*ep)/100,saldo=Math.round((current.gross-entry)*100),each=Math.floor(saldo/n),last=saldo-each*(n-1);
  setText('entryOut',brl(entry));setText('parcelLabel',n+' parcela'+(n===1?'':'s')+' do saldo');setText('parcelOut',brl(each/100));
  setText('roundHint',last!==each?'Última parcela: '+brl(last/100)+' (ajuste de centavos). Despesas separadas não incluídas.':'Sem juros. Despesas separadas não incluídas.');
  setText('error','');$('save').disabled=false;$('copy').disabled=false;$('print').disabled=false;
 }catch(e){
  current=null;['gross','net','costOut','taxOut','extraOut','totalOut','absorb','loss','entryOut','parcelOut','roundHint'].forEach(id=>setText(id,'—'));$('breakdown').replaceChildren();['netBar','costBar','taxBar'].forEach(id=>$(id).style.width='0');setText('error',e.message);$('save').disabled=true;$('copy').disabled=true;$('print').disabled=true;
 }
 persistDraft();
}
function openPage(id){
 const names={calc:['Calculadora de honorários','Precifique seu trabalho e preserve sua remuneração líquida.'],catalog:['Tabela de honorários','Consulte valores e parâmetros para cada serviço.'],history:['Simulações salvas','Reabra os cálculos de precificação feitos neste dispositivo.']};
 document.querySelectorAll('.page').forEach(e=>e.hidden=e.id!==id);document.querySelectorAll('nav button').forEach(e=>{e.classList.toggle('active',e.dataset.page===id);e.setAttribute('aria-current',e.dataset.page===id?'page':'false')});setText('pageTitle',names[id][0]);setText('pageDesc',names[id][1]);
 if(id==='history')renderHistory();
 if(id==='catalog')renderCatalog();
 window.scrollTo({top:0,behavior:'instant'});
}
function selectRow(row){
 $('area').value=row.area;updateServices(row.id);updateService(true);openPage('calc');showToast('Serviço selecionado');
}
function normalized(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function renderCatalog(){
 const q=normalized($('search').value), list=rows.filter(r=>r.min&&normalized(r.id+' '+r.area+' '+r.name).includes(q)),dest=$('catalogList');dest.replaceChildren();
 if(!list.length){const p=document.createElement('p');p.className='empty';p.textContent='Nenhum serviço encontrado. Consulte a tabela completa ou use o valor livre.';dest.append(p);return}
 list.forEach(r=>{
  const row=document.createElement('div');row.className='catalog-row';const info=document.createElement('div'),name=document.createElement('strong'),meta=document.createElement('small');name.textContent=r.name;meta.textContent=r.area+' · Item '+r.id;info.append(name,meta);
  const val=document.createElement('div'),amount=document.createElement('strong'),ref=document.createElement('small');val.className='catalog-value';amount.textContent=brl(r.min);ref.textContent=r.pctText+(r.method==='add'?' adicional':'');val.append(amount,ref);
  const btn=document.createElement('button');btn.className='soft';btn.textContent='Calcular';btn.onclick=()=>selectRow(r);row.append(info,val,btn);dest.append(row);
 })
}
function restore(v){
 if(!v||!areas.includes(v.area))return;
 $('area').value=v.area;updateServices(v.service);
 for(const id of dataIds)if(id!=='area'&&id!=='service'&&v[id]!=null)$(id).value=v[id];
 updateRegime(false);update();
}
function renderHistory(){
 const dest=$('historyList');dest.replaceChildren();const list=getSaved();
 if(!list.length){const p=document.createElement('p');p.className='empty';p.textContent='Nenhuma simulação salva. Calcule o preço e toque em Salvar simulação.';dest.append(p);return}
 for(const item of list){
  const row=document.createElement('div');row.className='history-row';const info=document.createElement('div'),strong=document.createElement('strong'),small=document.createElement('small');strong.textContent=item.name;small.textContent=new Date(item.date).toLocaleString('pt-BR');info.append(strong,small);
  const val=document.createElement('strong');val.textContent=brl(item.gross);const actions=document.createElement('div');actions.className='history-actions';
  const open=document.createElement('button');open.className='soft';open.textContent='Reabrir';open.onclick=()=>{restore(item.values);openPage('calc')};
  const del=document.createElement('button');del.className='delete-btn';del.textContent='Excluir';del.onclick=()=>{try{localStorage.setItem('jurivex-hist-v1',JSON.stringify(getSaved().filter(i=>i.id!==item.id)));renderHistory()}catch{showToast('Não foi possível excluir.')}};
  actions.append(open,del);row.append(info,val,actions);dest.append(row);
 }
}
$('save').onclick=()=>{if(!current)return;try{const list=getSaved();list.unshift({id:Date.now()+'-'+Math.random().toString(36).slice(2),date:new Date().toISOString(),name:selected.name,gross:current.gross,values:getValues()});localStorage.setItem('jurivex-hist-v1',JSON.stringify(list.slice(0,100)));showToast('Simulação salva neste dispositivo.')}catch{showToast('O navegador não permitiu salvar.')}};
$('copy').onclick=async()=>{if(!current)return;const lines=['PAPANI ADVOCACIA — SIMULAÇÃO DE HONORÁRIOS',selected.name,'Referência OAB/SP 2026: '+(selected.min?brl(refAmount()):'valor livre'),'Regime: '+$('regime').selectedOptions[0].textContent,'Honorários líquidos estimados: '+brl(current.net),'Custos próprios: '+brl(num('cost')),'Tributos e reservas estimados: '+brl(current.tax),'Preço do serviço: '+brl(current.gross),'Despesas separadas: '+brl(num('extra')),'Total da proposta: '+brl(current.total),'Simulação preliminar; sujeita a confirmação do enquadramento.'];try{await navigator.clipboard.writeText(lines.join('\n'));showToast('Resumo copiado.')}catch{const t=document.createElement('textarea');t.value=lines.join('\n');document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();showToast(ok?'Resumo copiado.':'Não foi possível copiar neste navegador.')}};
$('print').onclick=()=>window.print();
$('clear').onclick=()=>{if(confirm('Excluir todas as simulações deste navegador?')){try{localStorage.removeItem('jurivex-hist-v1');renderHistory()}catch{showToast('Não foi possível limpar.')}}};
$('useRef').onclick=()=>{$('desired').value=refAmount().toFixed(2);update()};
$('area').onchange=()=>{updateServices();updateService(true)};
$('service').onchange=()=>updateService(true);
$('regime').onchange=()=>{updateRegime(true);update()};
$('rbt').oninput=()=>{updateRegime(false);update()};
['economic','pct','desired','cost','extra','cbs','ibs','iss','das','other','entry','installments'].forEach(id=>$(id).addEventListener('input',update));
$('search').oninput=renderCatalog;
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>openPage(b.dataset.page));
$('installBtn').onclick=()=>$('installDialog').showModal();
$('closeDialog').onclick=$('doneDialog').onclick=()=>$('installDialog').close();
let draft=null;try{draft=JSON.parse(localStorage.getItem('jurivex-draft-v1')||'null')}catch{}
$('area').value=selected.area;updateServices(selected.id);updateRegime(false);update();if(draft)restore(draft);
