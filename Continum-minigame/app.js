(() => {
'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const STORE='continum-game-v1', PDF_DB='continum-game-files';
const coverColors=['#6f463b','#425b64','#59664a','#74494e','#a36d3d','#475477','#765f87','#3f6659','#9a583f','#4d5264'];
const demoTexts=[
['Naquela manhã, Lia encontrou uma chave pequena entre as páginas de um livro antigo. O metal tinha o desenho de uma estrela e estava frio como água de inverno.','A chave abriu uma porta que não aparecia na parede no dia anterior. Do outro lado, havia um jardim silencioso e um bilhete: “Toda história começa quando alguém presta atenção”.','Lia guardou o bilhete no bolso. Antes de voltar, ouviu um sino distante e viu uma luz acender no alto da torre. A aventura tinha acabado de começar.'],
['O trem partiu às seis, levando poucas malas e muitas perguntas. Miguel escolheu o assento junto à janela para acompanhar as montanhas.','Na estação seguinte, uma senhora deixou cair um caderno azul. Miguel correu para devolvê-lo. Na capa, havia uma lista de lugares que ainda não existiam no mapa.','A senhora sorriu como quem reconhece um segredo. “Você encontrou o caminho”, disse. Então o trem tomou uma estrada que não estava nos trilhos.'],
['A biblioteca da cidade fechava sempre ao pôr do sol, mas naquela terça-feira uma janela continuava iluminada. Clara entrou para devolver um livro de capa verde.','Sobre a mesa havia um mapa, um lápis e uma xícara de chá ainda quente. O mapa mostrava a biblioteca vista de cima e marcava uma sala escondida atrás da estante de poesia.','Uma fileira de livros se moveu devagar. Clara respirou fundo e seguiu a luz dourada que vinha do corredor novo.'],
['Quando o mar recuou, deixou na areia uma garrafa transparente. Dentro dela, um papel dobrado trazia somente duas palavras: “olhe longe”.','Ravi subiu ao farol antes da chuva. Do alto, avistou um barco parado e três sinais de luz. Pegou o velho binóculo do avô e tentou decifrar a mensagem.','As luzes piscavam em ritmo constante. Ravi respondeu com o lampião do farol. Ao amanhecer, o barco estava mais perto e uma bandeira amarela tremulava no mastro.'],
['A cidade inteira dormia quando as estrelas começaram a mudar de lugar. Nara anotou cada movimento no caderno que carregava desde criança.','No observatório, ela encontrou um telescópio coberto por um pano bordado. Ao retirar o tecido, viu que as lentes refletiam não o céu, mas uma paisagem desconhecida.','Nara escreveu a data na primeira página livre. A constelação nova parecia formar uma seta apontando para além do horizonte.'],
['Às 00h17, o elevador antigo parou num andar que não existia no painel. A porta se abriu para um corredor coberto de retratos virados para a parede.','Mara apertou o botão do térreo. O elevador não se moveu. Atrás de uma moldura, ouviu três batidas — e uma voz respondeu do outro lado: “Você demorou”.','Quando a porta finalmente fechou, o relógio marcava 00h17 outra vez. No espelho do elevador, havia um retrato novo: o dela, olhando para trás.'],
['O arquivo municipal estava fechado havia anos, mas alguém deixava uma lâmpada acesa no último corredor. Theo voltou para conferir o livro de registros que encontrara na praça.','As páginas listavam nomes e datas futuras. A última linha trazia seu nome e o horário exato. O telefone vibrou: uma mensagem sem remetente dizia “não olhe para a janela”.','Do lado de fora, a rua estava vazia. Theo fechou o livro. No vidro escuro, porém, uma silhueta continuava lendo por cima do seu ombro.'],
['A neblina cobriu a estação enquanto o último trem atrasava. Na plataforma, Lia encontrou um bilhete dobrado sob o banco: “Não embarque no vagão sem janelas”.','As luzes piscaram. O trem chegou em silêncio, e uma porta se abriu no segundo vagão. Lá dentro, todos os assentos estavam vazios — exceto um, onde o bilhete já estava aberto.','O apito soou atrás dela. Lia se virou para o relógio: os ponteiros andavam para trás. Quando olhou de novo, o vagão sem janelas estava esperando.']
];
const starterBooks=[
{id:'b01',title:'A Chave das Estrelas',author:'Lia Monteiro',genre:'Fantasia',pages:3,reads:124,rating:4.8,desc:'Uma chave antiga abre um jardim que não aparecia nos mapas.',textIndex:0,rec:82,tags:['aventura','mistério']},
{id:'b02',title:'O Trem das Seis',author:'Miguel Arantes',genre:'Ficção científica',pages:3,reads:98,rating:4.7,desc:'Uma viagem ferroviária por lugares que não existem no mapa.',textIndex:1,rec:76,tags:['viagem','fantasia']},
{id:'b03',title:'A Biblioteca Secreta',author:'Clara Nogueira',genre:'Mistério',pages:3,reads:214,rating:4.9,desc:'Uma sala escondida guarda o início de uma história inesperada.',textIndex:2,rec:93,tags:['biblioteca','enigma']},
{id:'b04',title:'Luzes do Farol',author:'Ravi Costa',genre:'Aventura',pages:3,reads:65,rating:4.5,desc:'Sinais misteriosos surgem no horizonte durante uma noite de maré baixa.',textIndex:3,rec:68,tags:['mar','aventura']},
{id:'b05',title:'O Mapa do Céu',author:'Nara Valença',genre:'Ficção científica',pages:3,reads:145,rating:4.8,desc:'Uma nova constelação aponta para um lugar fora do mundo conhecido.',textIndex:4,rec:88,tags:['estrelas','espaço']},
{id:'b06',title:'Cartas para o Outono',author:'Helena Duarte',genre:'Romance',pages:3,reads:118,rating:4.6,desc:'Duas pessoas deixam cartas dentro de livros emprestados.',textIndex:1,rec:73,tags:['cartas','encontros']},
{id:'b07',title:'O Relógio de Areia',author:'Caio Menezes',genre:'Fantasia',pages:3,reads:101,rating:4.4,desc:'Um relojoeiro descobre que cada grão guarda uma lembrança.',textIndex:0,rec:66,tags:['tempo','magia']},
{id:'b08',title:'A Casa da Colina',author:'Beatriz Aragão',genre:'Mistério',pages:3,reads:81,rating:4.3,desc:'Uma casa vazia acende suas janelas todas as noites.',textIndex:2,rec:62,tags:['casa','segredos']},
{id:'b09',title:'Jardim de Palavras',author:'Iara Lemos',genre:'Poesia',pages:3,reads:175,rating:4.9,desc:'Poemas breves para cultivar calma e curiosidade.',textIndex:3,rec:91,tags:['poesia','natureza']},
{id:'b10',title:'A Cidade Submersa',author:'Otávio Lins',genre:'Aventura',pages:3,reads:136,rating:4.6,desc:'Uma equipe procura uma cidade escondida sob as águas.',textIndex:4,rec:79,tags:['exploração','mar']},
{id:'b11',title:'Manual das Pequenas Coragens',author:'Nina Falcão',genre:'Ensaio',pages:3,reads:159,rating:4.8,desc:'Reflexões sobre curiosidade, mudança e coragem cotidiana.',textIndex:1,rec:87,tags:['reflexão','vida']},
{id:'b12',title:'O Último Pássaro Azul',author:'Tomás Reis',genre:'Fantasia',pages:3,reads:72,rating:4.5,desc:'Uma viagem para encontrar uma ave que conhece todos os caminhos.',textIndex:0,rec:71,tags:['natureza','jornada']},
{id:'b13',title:'Arquivo Aurora',author:'Luna Barros',genre:'Ficção científica',pages:3,reads:94,rating:4.6,desc:'Mensagens de uma estação orbital chegam muitos anos atrasadas.',textIndex:4,rec:78,tags:['espaço','futuro']},
{id:'b14',title:'O Retrato sem Rosto',author:'Davi Reis',genre:'Mistério',pages:3,reads:164,rating:4.8,desc:'Um quadro muda um pequeno detalhe a cada madrugada.',textIndex:2,rec:90,tags:['arte','investigação']},
{id:'b15',title:'Maré de Papel',author:'Sofia Alves',genre:'Romance',pages:3,reads:77,rating:4.4,desc:'Um sebo à beira-mar aproxima duas pessoas leitoras.',textIndex:3,rec:69,tags:['livros','mar']},
{id:'b16',title:'A Órbita de Íris',author:'Lara Pires',genre:'Ficção científica',pages:3,reads:89,rating:4.5,desc:'Uma cientista recebe um sinal vindo de um planeta impossível.',textIndex:4,rec:75,tags:['planetas','ciência']},
{id:'b17',title:'Pequeno Atlas das Nuvens',author:'Rosa Vidal',genre:'Poesia',pages:3,reads:112,rating:4.7,desc:'Versos para observar o céu com outros olhos.',textIndex:3,rec:81,tags:['céu','poesia']},
{id:'b18',title:'O Enigma da Rua do Sol',author:'Caio Menezes',genre:'Mistério',pages:3,reads:128,rating:4.7,desc:'Uma pista aparece na vitrine de uma loja fechada há décadas.',textIndex:2,rec:84,tags:['cidade','pistas']},
{id:'b19',title:'A Ponte das Duas Luas',author:'Iara Lemos',genre:'Fantasia',pages:3,reads:55,rating:4.2,desc:'Em duas luas, uma ponte invisível liga reinos distantes.',textIndex:0,rec:54,tags:['reinos','aventura'],unlock:1},
{id:'b20',title:'O Jardim de Cristal',author:'Nina Falcão',genre:'Fantasia',pages:3,reads:42,rating:4.3,desc:'Uma botânica encontra plantas que florescem com lembranças.',textIndex:2,rec:58,tags:['magia','natureza'],unlock:1},
{id:'b21',title:'Protocolo Horizonte',author:'Luna Barros',genre:'Ficção científica',pages:3,reads:38,rating:4.1,desc:'Uma missão espacial precisa escolher entre voltar ou continuar.',textIndex:4,rec:52,tags:['espaço','decisão'],unlock:1},
{id:'b22',title:'O Caso da Página Rasgada',author:'Davi Reis',genre:'Mistério',pages:3,reads:33,rating:4.0,desc:'Uma página desaparecida muda a investigação de um arquivo antigo.',textIndex:2,rec:49,tags:['enigma','arquivo'],unlock:1},
{id:'b23',title:'Canções para Depois da Chuva',author:'Helena Duarte',genre:'Romance',pages:3,reads:29,rating:4.1,desc:'Dois vizinhos começam a conversar por meio de bilhetes e música.',textIndex:3,rec:56,tags:['romance','música'],unlock:1},
{id:'b24',title:'A Biblioteca das Marés',author:'Rosa Vidal',genre:'Poesia',pages:3,reads:25,rating:4.2,desc:'Uma coleção de poemas que só pode ser lida quando a maré baixa.',textIndex:1,rec:61,tags:['poesia','mar'],unlock:1},
{id:'sp01',title:'O Andar que Não Existe',author:'Contos da Meia-Noite',genre:'Suspense',pages:3,reads:0,rating:4.8,desc:'Um elevador abre para um corredor que não aparece na planta do prédio. Conto original de suspense, em formato de amostra.',textIndex:5,rec:90,tags:['suspense','sobrenatural','amostra'],color:'#50334c'},
{id:'sp02',title:'O Arquivo das Horas',author:'Contos da Meia-Noite',genre:'Suspense',pages:3,reads:0,rating:4.7,desc:'Um registro municipal parece escrever acontecimentos antes de eles ocorrerem. Conto original de mistério, em formato de amostra.',textIndex:6,rec:86,tags:['mistério','arquivo','amostra'],color:'#3c4758'},
{id:'sp03',title:'O Último Vagão',author:'Contos da Meia-Noite',genre:'Terror',pages:3,reads:0,rating:4.6,desc:'Uma estação coberta pela neblina, um trem silencioso e um bilhete com um aviso estranho. Conto original, em formato de amostra.',textIndex:7,rec:84,tags:['terror','trem','amostra'],color:'#604033'}
];
const publicDomainBooks=[
{id:'pd-dom-casmurro',title:'Dom Casmurro',author:'Machado de Assis',genre:'Romance',pages:141,reads:0,rating:4.9,rec:98,desc:'Romance clássico sobre as memórias de Bento Santiago e sua relação com Capitu. Texto integral em edição digital de domínio público.',tags:['clássico','literatura brasileira'],pdfFile:'livros/dom-casmurro.pdf',hasPdf:true,color:'#6f3b42',source:'Project Gutenberg #55752'},
{id:'pd-memorias-postumas',title:'Memórias Póstumas de Brás Cubas',author:'Machado de Assis',genre:'Romance',pages:131,reads:0,rating:4.9,rec:96,desc:'Narrado por um autor-defunto, o romance de Machado de Assis observa com ironia a sociedade de seu tempo.',tags:['clássico','realismo'],pdfFile:'livros/memorias-postumas.pdf',hasPdf:true,color:'#5d4a3c',source:'Project Gutenberg #54829'},
{id:'pd-iracema',title:'Iracema',author:'José de Alencar',genre:'Romance',pages:74,reads:0,rating:4.7,rec:88,desc:'Romance indianista de José de Alencar, publicado originalmente em 1865.',tags:['clássico','romance brasileiro'],pdfFile:'livros/iracema.pdf',hasPdf:true,color:'#66754a',source:'Project Gutenberg #67740'},
{id:'pd-guarani-1',title:'O Guarani — Volume I',author:'José de Alencar',genre:'Aventura',pages:146,reads:0,rating:4.8,rec:90,desc:'Primeiro volume do romance de aventura ambientado no Brasil colonial.',tags:['clássico','aventura','volume 1'],pdfFile:'livros/o-guarani-vol-1.pdf',hasPdf:true,color:'#765b3e',source:'Project Gutenberg #67724'},
    {id:'pd-guarani-2',title:'O Guarani — Volume II',author:'José de Alencar',genre:'Aventura',pages:129,reads:0,rating:4.8,rec:89,desc:'Segundo volume de O Guarani, continuação da narrativa de Peri e Cecília.',tags:['clássico','aventura','volume 2'],pdfFile:'livros/o-guarani-vol-2.pdf',hasPdf:true,color:'#526248',source:'Project Gutenberg #67725'},
    {id:'pd-quincas-borba',title:'Quincas Borba',author:'Machado de Assis',genre:'Romance',pages:165,reads:0,rating:4.9,rec:95,desc:'Romance de Machado de Assis sobre Rubião, que herda uma fortuna e entra no mundo da sociedade carioca.',tags:['clássico','realismo','literatura brasileira'],pdfFile:'livros/quincas-borba.pdf',hasPdf:true,color:'#515d63',source:'Project Gutenberg #55682'},
    {id:'pd-o-atheneu',title:'O Atheneu (Crônica de saudades)',author:'Raul Pompéia',genre:'Romance',pages:129,reads:0,rating:4.8,rec:91,desc:'Romance de 1888 que acompanha Sérgio no internato Atheneu, num retrato crítico da sociedade brasileira.',tags:['clássico','romance brasileiro','formação'],pdfFile:'livros/o-atheneu.pdf',hasPdf:true,color:'#76506a',source:'Project Gutenberg #68541'},
    {id:'pd-o-cortico',title:'O Cortiço',author:'Aluísio Azevedo',genre:'Romance',pages:172,reads:0,rating:4.9,rec:97,desc:'Romance naturalista ambientado em um cortiço carioca do século XIX.',tags:['clássico','naturalismo','literatura brasileira'],pdfFile:'livros/o-cortico.pdf',hasPdf:true,color:'#8a503b',source:'Project Gutenberg #69187'},
    {id:'pd-queda-machado',title:'Quéda que as Mulheres Têm para os Tolos',author:'Victor Hénaux · tradução de Machado de Assis',genre:'Ensaio',pages:9,reads:0,rating:4.5,rec:78,desc:'Ensaio satírico em português na tradução atribuída a Machado de Assis, em edição digital do Project Gutenberg.',tags:['ensaio','tradução','Machado de Assis'],pdfFile:'livros/queda-que-as-mulheres-tem.pdf',hasPdf:true,color:'#805b39',source:'Project Gutenberg #59620'}
];
let state, books, activeFilter='Todos', activeReader=null, toastTimer;
const defaultState=()=>({totalLT:0,totalPages:0,completedBooks:[],progress:{},passes:0,favorites:[],streak:0,lastReadDay:null,readDays:{},name:'Leitor(a)',notes:'',customBooks:[],achievements:[],lastMission:null,dailyGoal:10,weeklyGoal:50,bookmarks:{},savedQuotes:[],totalReadSeconds:0,nightPages:0,halloweenPages:0,missionSuccesses:0,badges:[],fontStep:1,highContrast:false,darkMode:false,tourDone:false,nightLibrary:false,climate:'normal',hwMissions:{},weeklyContrib:0,secretBookFound:false,clickedProps:[]});
function load(){try{return {...defaultState(),...JSON.parse(localStorage.getItem(STORE)||'{}')}}catch{return defaultState()}}
function save(){localStorage.setItem(STORE,JSON.stringify(state))}
function safeBooks(){try{const extra=JSON.parse(localStorage.getItem(STORE)||'{}').customBooks||[];return [...starterBooks,...publicDomainBooks,...extra]}catch{return [...starterBooks,...publicDomainBooks]}}
function level(){return Math.floor(state.totalLT/100)+1} function lt(){return state.totalLT%100}
function grantBonusLT(amount){const old=level();state.totalLT+=amount;const current=level();for(let n=old+1;n<=current;n++){if((n-1)%5===0)state.passes++;showToast((n-1)%5===0?`Nível ${n}! Passe de leitura conquistado.`:`Nível ${n}! Missão concluída.`)}save();renderProgress();renderShelves()}
function renderProgress(){const lvl=level(),nextPass=5-(lvl-1)%5;$('#levelNum').textContent=lvl;$('#ltNum').textContent=lt();$('#xpFill').style.width=`${lt()}%`;$('#passNum').textContent=state.passes;$('#pagesRead').textContent=`${state.totalPages} ${state.totalPages===1?'página lida':'páginas lidas'} no total`;$('#nextReward').textContent=nextPass===1?'Passe disponível no próximo nível!':`Mais ${nextPass} níveis para ganhar um passe`;$('#streakNum').textContent=state.streak;$('#avatarInitial')?.remove();$('#profileButton').textContent=(state.name||'L').trim().charAt(0).toUpperCase()||'L';renderAchievements()}
function addLT(amount,bookId,page){const oldLevel=level(),key=bookId;state.progress[key]=state.progress[key]||{pages:[],lastPage:0};if(page&&!state.progress[key].pages.includes(page)){state.progress[key].pages.push(page);state.totalPages++;state.totalLT+=amount;const day=new Date().toLocaleDateString('en-CA');if(state.lastReadDay!==day){const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);state.streak=state.lastReadDay===yesterday.toLocaleDateString('en-CA')?state.streak+1:1;state.lastReadDay=day}state.readDays[day]=(state.readDays[day]||0)+1;if(new Date().getHours()>=20)state.nightPages=(state.nightPages||0)+1;if(document.body.dataset.page==='terror'||document.body.dataset.season==='halloween')state.halloweenPages=(state.halloweenPages||0)+1;save();renderProgress();renderCalendar();renderGoals();renderStats();syncHalloweenBadges();window.dispatchEvent(new CustomEvent('continum:reading-progress',{detail:{bookId:key}}));const newLevel=level();if(newLevel>oldLevel){for(let l=oldLevel+1;l<=newLevel;l++){if((l-1)%5===0){state.passes++;showToast(`Nível ${l}! Você ganhou um passe de leitura ✦`)}else showToast(`Nível ${l}! Continue sua jornada.`)}save();renderProgress();renderShelves()}if(state.totalPages>=1)$('#missionTitle').textContent='Missão em andamento';if(state.totalPages>=3){$('#missionDesc').textContent='A cada 3 páginas novas, um desafio de memória aparece.';$('#missionStatus').textContent='DESBLOQUEADA'}}}
function makeBookCard(b){const isLocked=b.unlock&&state.passes<b.unlock;const fav=state.favorites.includes(b.id);const color=b.color||coverColors[hash(b.id)%coverColors.length];return `<button class="book ${isLocked?'locked':''}" data-book="${esc(b.id)}" data-genre="${esc(b.genre||'Outro')}" style="--cover-color:${color};background:linear-gradient(145deg,${color},${shade(color)})" aria-label="${isLocked?'Livro bloqueado: requer '+b.unlock+' passe(s)':esc(b.title)}"><span class="book-symbol" aria-hidden="true">${bookSymbol(b.genre)}</span><span class="book-title">${esc(b.title)}</span><span class="book-author">${esc(b.author)}${fav?' · ★':''}</span><span class="book-type">${b.pdfFile?'PDF integral':'amostra'}</span>${isLocked?`<span class="lock-shade"><span><b aria-hidden="true">▣</b>${b.unlock} passe${b.unlock>1?'s':''} para desbloquear</span></span>`:''}</button>`}
function renderShelves(){const root=$('#shelfRoot'),query=$('#searchInput').value.trim().toLowerCase();const visible=books.filter(b=>{const matchesFilter=activeFilter==='Todos'||b.genre===activeFilter;const matchesSearch=!query||`${b.title} ${b.author} ${b.genre} ${(b.tags||[]).join(' ')}`.toLowerCase().includes(query);return matchesFilter&&matchesSearch});const unlocked=visible.filter(b=>!b.unlock||state.passes>=b.unlock);const locked=visible.filter(b=>b.unlock&&state.passes<b.unlock);const shelfSpecs=[['📖','Continuar sua jornada',unlocked.filter(b=>(state.progress[b.id]?.pages?.length||0)>0),'Retome um livro que você começou'],['✨','Recomendados para você',unlocked.slice().sort((a,b)=>b.rec-a.rec).slice(0,6),'Seleção da comunidade leitora'],['📚','Estante de descobertas',unlocked.filter(b=>!(state.progress[b.id]?.pages?.length)).slice(0,7),'Novas histórias para explorar'],['🔐','Salão das histórias raras',locked,'Livros especiais · desbloqueie com passes']];root.innerHTML=shelfSpecs.map(([icon,title,items,sub])=>`<section class="shelf-block"><h3 class="shelf-label"><span>${icon}</span>${title}<small>${sub}</small></h3><div class="shelf-row">${items.length?items.map(makeBookCard).join(''):`<div class="empty-state">${title.includes('Continuar')?'Leia algumas páginas para ver seu progresso aqui.':'Nenhum livro nesta seleção.'}</div>`}</div><div class="shelf-wood"></div></section>`).join('');root.querySelectorAll('[data-book]').forEach(el=>el.addEventListener('click',()=>{const book=books.find(x=>x.id===el.dataset.book);if(book.unlock&&state.passes<book.unlock){showToast(`Este livro requer ${book.unlock} passe${book.unlock>1?'s':''}. Complete níveis para ganhar passes.`);return}openBook(book)}));window.dispatchEvent(new CustomEvent('continum:books-changed',{detail:{books}}))}
function renderTerrorShelf(){const root=$('#terrorRoot');if(!root)return;const ids=new Set(['sp01','sp02','sp03','b03','b08','b14','b18','b22']);const picks=books.filter(b=>ids.has(b.id)&&(!b.unlock||state.passes>=b.unlock));$('#terrorCount').textContent=`${picks.length} histórias`;root.innerHTML=picks.length?picks.map(b=>`<article class="terror-book-wrap"><span class="terror-ornament">✧</span>${makeBookCard(b).replace('class="book','class="book terror-book')}<p>${esc(b.genre)} · ${b.pdfFile?'PDF integral':'amostra'}</p></article>`).join(''):'<p class="empty-state terror-empty">As histórias desta estante aparecem conforme você desbloqueia novos livros.</p>';root.querySelectorAll('[data-book]').forEach(el=>el.addEventListener('click',()=>{const book=books.find(x=>x.id===el.dataset.book);if(book.unlock&&state.passes<book.unlock){showToast(`Este livro requer ${book.unlock} passe${book.unlock>1?'s':''}.`);return}openBook(book)}))}
function routePage(){const route=location.hash.slice(1),page=['biblioteca','terror'].includes(route)?route:'inicio',targetId={inicio:'homeView',biblioteca:'libraryView',terror:'terrorView'}[page];document.querySelectorAll('.page-view').forEach(el=>{const show=el.id===targetId;el.hidden=!show;if(show){el.classList.remove('page-enter');requestAnimationFrame(()=>el.classList.add('page-enter'))}});document.body.dataset.page=page;window.dispatchEvent(new CustomEvent('continum:season-changed'));document.querySelectorAll('.main-nav [data-route]').forEach(a=>a.classList.toggle('active',a.dataset.route===page));if(page==='biblioteca')requestAnimationFrame(()=>window.dispatchEvent(new Event('resize')));window.scrollTo({top:0,behavior:'smooth'})}
const halloweenBadges=[
{id:'first-page',icon:'🕯️',name:'Primeira vela',desc:'Leia sua primeira página.',condition:()=>state.totalPages>=1},
{id:'night-reader',icon:'🦉',name:'Coruja da meia-noite',desc:'Leia 5 páginas depois das 20h.',condition:()=>state.nightPages>=5},
{id:'pumpkin-reader',icon:'🎃',name:'Leitor de abóbora',desc:'Leia 5 páginas na estante sombria.',condition:()=>state.halloweenPages>=5},
{id:'crypt-keeper',icon:'🗝️',name:'Guardião da cripta',desc:'Conclua os três contos originais sombrios.',condition:()=>['sp01','sp02','sp03'].every(id=>state.completedBooks.includes(id))},
{id:'memory-oracle',icon:'🔮',name:'Oráculo da memória',desc:'Acerte 3 missões de leitura.',condition:()=>state.missionSuccesses>=3},
{id:'ghost-marathon',icon:'👻',name:'Maratona fantasma',desc:'Leia por 5 dias seguidos.',condition:()=>state.streak>=5},
{id:'page-haunter',icon:'📚',name:'Aparição entre páginas',desc:'Leia 100 páginas no total.',condition:()=>state.totalPages>=100},
{id:'bookmark-keeper',icon:'🔖',name:'Marcador encantado',desc:'Salve 5 marcadores de página.',condition:()=>Object.values(state.bookmarks||{}).flat().length>=5}
];
function syncHalloweenBadges(){state.badges=state.badges||[];const old=state.badges.length;for(const b of halloweenBadges)if(b.condition()&&!state.badges.includes(b.id)){state.badges.push(b.id);showToast(`Distintivo conquistado: ${b.icon} ${b.name}`)}if(state.badges.length!==old)save();renderHalloweenBadges()}
function renderHalloweenBadges(){const root=$('#badgeGrid');if(!root)return;const got=new Set(state.badges||[]);$('#badgeCount').textContent=`${got.size}/${halloweenBadges.length} conquistados`;root.innerHTML=halloweenBadges.map(b=>`<article class="badge-card ${got.has(b.id)?'earned':'locked'}" title="${esc(b.desc)}"><span class="badge-medal">${b.icon}</span><b>${esc(b.name)}</b><small>${esc(got.has(b.id)?'CONQUISTADO':b.desc)}</small></article>`).join('');window.dispatchEvent(new CustomEvent('continum:badges-changed',{detail:{earned:[...got],definitions:halloweenBadges}}))}
function renderGoals(){const today=new Date(),key=today.toLocaleDateString('en-CA'),daily=state.readDays[key]||0;let weekly=0;for(let n=0;n<7;n++){const d=new Date();d.setDate(d.getDate()-n);weekly+=state.readDays[d.toLocaleDateString('en-CA')]||0}const dg=Math.max(1,state.dailyGoal||10),wg=Math.max(1,state.weeklyGoal||50);$('#dailyProgress').textContent=daily;$('#dailyGoalValue').textContent=dg;$('#dailyGoalBar').style.width=`${Math.min(100,daily/dg*100)}%`;$('#dailyGoalHint').textContent=daily>=dg?'Meta diária concluída! Muito bem.':`Faltam ${Math.max(0,dg-daily)} página(s) para sua meta de hoje.`;$('#weeklyProgress').textContent=weekly;$('#weeklyGoalValue').textContent=wg;$('#weeklyGoalBar').style.width=`${Math.min(100,weekly/wg*100)}%`;$('#weeklyGoalHint').textContent=weekly>=wg?'Meta semanal concluída!':`Faltam ${Math.max(0,wg-weekly)} página(s) nesta semana.`}
function renderStats(){let weekly=0,monthly=0;const now=new Date();for(const[k,v]of Object.entries(state.readDays||{})){const d=new Date(k+'T12:00:00'),days=(new Date(now.getFullYear(),now.getMonth(),now.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5;if(days>=0&&days<7)weekly+=v;if(d.getFullYear()===now.getFullYear()&&d.getMonth()===now.getMonth())monthly+=v}const genres={};for(const[id,p]of Object.entries(state.progress||{})){const b=books.find(x=>x.id===id);if(b)genres[b.genre]=(genres[b.genre]||0)+(p.pages||[]).length}const fav=Object.entries(genres).sort((a,b)=>b[1]-a[1])[0]?.[0]||'—';$('#statWeekPages').textContent=weekly;$('#statMonthPages').textContent=monthly;$('#statBooksFinished').textContent=(state.completedBooks||[]).length;$('#statFavGenre').textContent=fav;const minutes=Math.floor((state.totalReadSeconds||0)/60);$('#statReadingTime').textContent=minutes<60?`${minutes} min`:`${Math.floor(minutes/60)}h ${minutes%60}m`;renderSavedQuotes()}
function renderAccessPrefs(){document.body.dataset.fontScale=['small','normal','large'][Math.max(0,Math.min(2,state.fontStep??1))];document.body.classList.toggle('high-contrast',!!state.highContrast);document.body.classList.toggle('dark-mode',!!state.darkMode);$('#contrastToggle').setAttribute('aria-pressed',String(!!state.highContrast));$('#themeToggle').setAttribute('aria-pressed',String(!!state.darkMode))}
function editGoals(){openModal(`<p class="eyebrow">SEUS DESAFIOS</p><h2 id="modalTitle">Ajustar metas de leitura</h2><p>Escolha metas realistas. Elas ficam salvas neste navegador.</p><form id="goalForm"><div class="form-field"><label for="dailyGoalEdit">Páginas por dia</label><input id="dailyGoalEdit" type="number" min="1" max="300" value="${Math.max(1,state.dailyGoal||10)}" required></div><div class="form-field"><label for="weeklyGoalEdit">Páginas por semana</label><input id="weeklyGoalEdit" type="number" min="1" max="2000" value="${Math.max(1,state.weeklyGoal||50)}" required></div><button class="small-button primary" type="submit">Salvar metas</button></form>`);$('#goalForm').onsubmit=e=>{e.preventDefault();state.dailyGoal=Math.max(1,Math.min(300,+$('#dailyGoalEdit').value||10));state.weeklyGoal=Math.max(1,Math.min(2000,+$('#weeklyGoalEdit').value||50));save();closeModal();renderGoals();showToast('Metas de leitura atualizadas.')}}
function bookSymbol(genre){return ({Fantasia:'✧',Mistério:'⌕',Romance:'♡','Ficção científica':'✦',Poesia:'❧',Aventura:'➶',Ensaio:'✎'})[genre]||'✦'}
function hash(s){let h=0;for(const c of s)h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}function shade(hex){const n=parseInt(hex.slice(1),16);const r=Math.max(0,((n>>16)&255)-35),g=Math.max(0,((n>>8)&255)-35),b=Math.max(0,(n&255)-35);return `#${[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('')}`}
function openModal(html,reader=false){const m=$('#modal'),body=$('#modalBody');m.hidden=false;body.innerHTML=html;$('.modal').classList.toggle('reader',reader);$('#modalClose').onclick=closeModal;$('#modalClose').focus()}
function closeModal(){trackReadingTime();stopSpeech(false);if(activeReader?.pdfUrl)URL.revokeObjectURL(activeReader.pdfUrl);activeReader=null;$('#modal').hidden=true;$('#modalBody').innerHTML=''}
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal'))closeModal()});addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden)closeModal();if(activeReader&&e.key==='ArrowRight')nextPage();if(activeReader&&e.key==='ArrowLeft')previousPage()});
function openBook(book,origin){const locked=book.unlock&&state.passes<book.unlock;if(locked)return;if(window.ContinumBookAnim){const color=book.color||coverColors[hash(book.id)%coverColors.length];window.ContinumBookAnim.play({title:book.title,author:book.author,symbol:bookSymbol(book.genre),color,color2:shade(color),rect:origin&&origin.rect,hide:origin&&origin.hide,show:origin&&origin.show,onOpen:()=>openBookModal(book)});return}openBookModal(book)}
function openBookModal(book){const locked=book.unlock&&state.passes<book.unlock;if(locked)return;const fav=state.favorites.includes(book.id);openModal(`<div class="book-detail"><div class="cover-large" style="background:linear-gradient(145deg,${book.color||coverColors[hash(book.id)%coverColors.length]},${shade(book.color||coverColors[hash(book.id)%coverColors.length])})"><span class="book-symbol">${bookSymbol(book.genre)}</span><b>${esc(book.title)}</b><small>${esc(book.author)}</small></div><div><p class="eyebrow">${esc(book.genre)} · ${book.pages||3} páginas</p><h2 id="modalTitle">${esc(book.title)}</h2><p class="meta-line">★ ${book.rating.toFixed(1)} · ${book.rec} recomendações · ${book.reads} leituras</p><p>${esc(book.desc||'Uma história esperando para ser descoberta.')}</p><p class="meta-line">${book.pdfFile?'PDF integral incluído nesta cópia.':'Amostra de catálogo: este título ainda não tem PDF completo incluído.'}</p><div>${(book.tags||[]).map(t=>`<span class="pill" style="color:#796b56;border-color:#ded3c2;margin-right:4px">#${esc(t)}</span>`).join('')}</div><div class="detail-actions"><button class="small-button primary" id="startRead">▶ Começar a ler</button><button class="small-button" id="toggleFav">${fav?'★ Nos favoritos':'☆ Favoritar'}</button></div><p class="meta-line" style="margin-top:14px">LT cresce com páginas novas lidas. Uma missão de memória aparece a cada 3 páginas.</p></div></div>`);$('#startRead').onclick=()=>startReading(book);$('#toggleFav').onclick=()=>{if(fav)state.favorites=state.favorites.filter(x=>x!==book.id);else state.favorites.push(book.id);save();closeModal();renderShelves();showToast(fav?'Removido dos favoritos.':'Adicionado aos favoritos.')}}
async function openPdf(id){if(!('indexedDB'in window))return null;return new Promise(resolve=>{let req=indexedDB.open(PDF_DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('pdfs');req.onerror=()=>resolve(null);req.onsuccess=()=>{const db=req.result,tx=db.transaction('pdfs','readonly'),r=tx.objectStore('pdfs').get(id);r.onsuccess=()=>resolve(r.result||null);r.onerror=()=>resolve(null)}})}
function pageText(book,n){const sample=demoTexts[(book.textIndex||hash(book.id))%demoTexts.length];return sample[(n-1)%sample.length]||`A história de ${book.title} continua a convidar você para observar seus detalhes, personagens e escolhas. Cada página traz uma nova pista para a jornada.`}
async function startReading(book){
  closeModal();const p=state.progress[book.id]||{pages:[],lastPage:0};let pdf=null,pdfUrl=null;
  try{
    if(book.pdfFile){const response=await fetch(book.pdfFile);if(!response.ok)throw new Error(`O arquivo ${book.pdfFile} não foi encontrado (HTTP ${response.status}).`);const blob=await response.blob();if(blob.type!=='application/pdf'&&blob.size<1000)throw new Error('O arquivo recebido não parece ser um PDF válido.');pdfUrl=URL.createObjectURL(blob)}
    else if(book.hasPdf){const savedPdf=await openPdf(book.id);if(!savedPdf)throw new Error('Este livro não tem um PDF salvo neste navegador. Cadastre ou importe o arquivo PDF novamente.');pdfUrl=URL.createObjectURL(savedPdf)}
    if(pdfUrl){if(!window.pdfjsLib)throw new Error('A biblioteca PDF.js não carregou. Extraia a pasta vendor junto com o site e recarregue a página.');pdfjsLib.GlobalWorkerOptions.workerSrc=new URL('vendor/pdf.worker.min.js',document.baseURI).href;pdf=await pdfjsLib.getDocument({url:pdfUrl}).promise;if(!pdf.numPages)throw new Error('O PDF não tem páginas legíveis.')}
  }catch(error){console.error('Não foi possível abrir o PDF do livro.',error);if(pdfUrl)URL.revokeObjectURL(pdfUrl);openModal(`<p class="eyebrow">ARQUIVO DO LIVRO</p><h2 id="modalTitle">Não foi possível abrir este PDF</h2><p>${esc(error.message||'Confira se o ZIP foi extraído inteiro, incluindo as pastas livros e vendor.')}</p><div class="detail-actions"><button class="small-button" id="pdfErrorBack">← Voltar à biblioteca</button></div>`);$('#pdfErrorBack').onclick=()=>{closeModal();renderShelves()};return}
  const count=pdf?.numPages||book.pages||3;activeReader={book,pdf,pdfUrl,count,page:Math.min(Math.max(p.lastPage||1,1),count),texts:[],quizDue:false,quiz:null,visited:new Set(),lastTick:Date.now()};renderReaderPage(true)
}
async function renderReaderPage(first=false){
  const r=activeReader;if(!r)return;trackReadingTime();const page=r.page;let text='';
  if(r.pdf){try{const pdfPage=await r.pdf.getPage(page),content=await pdfPage.getTextContent();text=content.items.map(x=>x.str).join(' ').trim()}catch(error){console.error('Falha ao extrair texto auxiliar do PDF.',error)}}
  if(!text)text=r.pdf?'Página do PDF aberta. Você pode continuar lendo e avançar.':pageText(r.book,page);
  r.currentText=text;
  if(!r.visited.has(page)){r.visited.add(page);r.texts.push(text);if(r.texts.length>12)r.texts.shift();r.book.reads=(r.book.reads||0)+(first?1:0);addLT(10,r.book.id,page);if(r.visited.size>1&&r.visited.size%3===0)r.quizDue=true}
  state.progress[r.book.id].lastPage=page;save();renderShelves();
  const content=r.pdf?'<div class="pdf-page-wrap"><canvas id="pdfPageCanvas" aria-label="Página do livro em PDF"></canvas><p class="pdf-load-error" id="pdfLoadError" hidden>Não foi possível desenhar esta página. Verifique se os arquivos vendor/pdf.min.js e vendor/pdf.worker.min.js foram extraídos junto com o site.</p></div>':`<div class="demo-page">${esc(text)}</div>`;
  openModal(`<div class="reader-head"><div><p class="eyebrow">SUA LEITURA · ${esc(r.book.genre)}${r.pdf?' · PDF COMPLETO':''}</p><h2 id="modalTitle">${esc(r.book.title)}</h2></div><span class="pill" style="color:#916942;border-color:#e3d4bc">${state.totalLT%100} LT</span></div><div class="reader-progress"><i style="width:${Math.min(100,page/r.count*100)}%"></i></div><article class="reader-page" id="readerPage">${content}</article><div class="reader-tools"><button class="small-button" id="bookmarkPage">${(state.bookmarks?.[r.book.id]||[]).includes(page)?'★ Página marcada':'☆ Salvar marcador'}</button><button class="small-button" id="quotePage">❞ Salvar citação</button><div><button class="small-button" id="speakPage">◖ Ouvir esta página</button><button class="small-button" id="stopSpeech">Parar áudio</button></div><div class="bookmark-list" id="bookmarkList">${renderBookmarkButtons(r.book.id)}</div></div><div class="reader-controls"><button class="small-button" id="readerBack">← Biblioteca</button><span class="reader-page-label">Página ${page} de ${r.count} · ${r.visited.size} nesta sessão</span><button class="small-button primary" id="readerNext">${page>=r.count?'Concluir':'Próxima página →'}</button></div><div id="quizHost"></div>`,true);
  $('#readerBack').onclick=()=>{closeModal();renderProgress()};$('#readerNext').onclick=nextPage;$('#bookmarkPage').onclick=()=>toggleBookmark(r.book.id,page);$('#quotePage').onclick=saveCurrentQuote;$('#speakPage').onclick=speakCurrentPage;$('#stopSpeech').onclick=()=>stopSpeech(true);$('#stopSpeech').disabled=!('speechSynthesis'in window);$('#bookmarkList').querySelectorAll('[data-bookmark-page]').forEach(b=>b.onclick=()=>{r.page=Number(b.dataset.bookmarkPage);renderReaderPage()});
  if(r.pdf){try{const pdfPage=await r.pdf.getPage(page),base=pdfPage.getViewport({scale:1}),canvas=$('#pdfPageCanvas'),context=canvas.getContext('2d'),available=Math.max(260,$('#readerPage').clientWidth-50),dpr=Math.min(window.devicePixelRatio||1,2),cssScale=available/base.width,viewport=pdfPage.getViewport({scale:cssScale*dpr});canvas.width=Math.ceil(viewport.width);canvas.height=Math.ceil(viewport.height);canvas.style.width=`${Math.ceil(viewport.width/dpr)}px`;canvas.style.height=`${Math.ceil(viewport.height/dpr)}px`;await pdfPage.render({canvasContext:context,viewport}).promise}catch(error){console.error('Falha ao desenhar página PDF.',error);$('#pdfLoadError').hidden=false}}
  if(r.quizDue)showQuiz()
}
function trackReadingTime(){if(!activeReader)return;const now=Date.now();if(document.hidden){activeReader.lastTick=now;return}const last=activeReader.lastTick||now,elapsed=Math.min(30,Math.max(0,Math.floor((now-last)/1000)));activeReader.lastTick=now;if(elapsed){state.totalReadSeconds=(state.totalReadSeconds||0)+elapsed;save();renderStats()}}
setInterval(()=>trackReadingTime(),10000);
function saveCurrentQuote(){if(!activeReader)return;const r=activeReader,text=(r.currentText||'').trim();if(!text){showToast('Ainda não há texto disponível para salvar.');return}state.savedQuotes=state.savedQuotes||[];const quote={id:`${r.book.id}-${r.page}`,bookId:r.book.id,title:r.book.title,page:r.page,text:text.slice(0,420),savedAt:new Date().toISOString()};state.savedQuotes=state.savedQuotes.filter(q=>q.id!==quote.id);state.savedQuotes.unshift(quote);state.savedQuotes=state.savedQuotes.slice(0,100);save();renderSavedQuotes();showToast('Citação salva no seu caderno.')}
function renderSavedQuotes(){const root=$('#savedQuotes');if(!root)return;const quotes=state.savedQuotes||[];root.innerHTML=quotes.length?quotes.map(q=>`<article class="saved-quote"><blockquote>“${esc(q.text)}”</blockquote><small>${esc(q.title)} · p. ${q.page}</small><button type="button" class="quote-delete" data-quote-id="${esc(q.id)}" aria-label="Remover citação">×</button></article>`).join(''):'<p class="muted">As citações salvas durante a leitura aparecem aqui.</p>';root.querySelectorAll('[data-quote-id]').forEach(b=>b.onclick=()=>{state.savedQuotes=state.savedQuotes.filter(q=>q.id!==b.dataset.quoteId);save();renderSavedQuotes()})}
function renderBookmarkButtons(bookId){const pages=state.bookmarks?.[bookId]||[];return pages.length?`Marcadores: ${pages.map(n=>`<button class="bookmark-chip" data-bookmark-page="${n}" type="button">p. ${n}</button>`).join(' ')}`:'Nenhum marcador salvo.'}
function toggleBookmark(bookId,page){state.bookmarks=state.bookmarks||{};const pages=state.bookmarks[bookId]||[];state.bookmarks[bookId]=pages.includes(page)?pages.filter(x=>x!==page):[...pages,page].sort((a,b)=>a-b);save();syncHalloweenBadges();renderReaderPage();showToast(pages.includes(page)?'Marcador removido.':'Página salva nos marcadores.')}
function stopSpeech(announce=false){if('speechSynthesis'in window){speechSynthesis.cancel();if(announce)showToast('Leitura em voz alta interrompida.')}}
function speakCurrentPage(){if(!activeReader||!('speechSynthesis'in window)){showToast('Seu navegador não oferece leitura em voz alta.');return}speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(activeReader.currentText||'Texto desta página indisponível.');utterance.lang='pt-BR';utterance.rate=1;speechSynthesis.speak(utterance)}
function previousPage(){if(!activeReader||activeReader.page<=1)return;activeReader.page--;renderReaderPage()}
function nextPage(){if(!activeReader)return;if(activeReader.quizDue&&!activeReader.quiz){showToast('Responda à missão para continuar.');return}if(activeReader.page>=activeReader.count){const b=activeReader.book;if(!state.completedBooks.includes(b.id))state.completedBooks.push(b.id);save();syncHalloweenBadges();closeModal();renderProgress();renderShelves();window.dispatchEvent(new CustomEvent('continum:reading-progress',{detail:{bookId:b.id,completed:true}}));renderStats();showToast('Livro concluído! Uma história a mais na sua jornada.');return}activeReader.page++;if(activeReader.pdf)renderReaderPage();else renderReaderPage()}
function wordsForQuiz(text){const stop=new Set(['para','como','mais','esta','esse','pela','pelo','sobre','quando','havia','depois','então','entre','suas','seus','tinha','ainda','muito','também','porque','onde','dentro','junto','outro','outra','cada','antes','livro','página','páginas','história','aquele','aquela','esses','essas','deles','delas','muito','pouco','quase','sempre','nunca','assim','apenas','então']);return [...new Set((text.match(/[A-Za-zÀ-ÿ]{5,}/g)||[]).map(w=>w.toLowerCase()).filter(w=>!stop.has(w))) ]}
function quizSentences(text){return [...new Set(text.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(x=>x.length>=38).map(x=>x.length>104?x.slice(0,101).replace(/\s+\S*$/,'')+'…':x))]}
function showQuiz(){
  const r=activeReader;if(!r)return;
  const prior=r.texts.slice(0,-1).join(' ');
  const sentences=quizSentences(prior);
  const optionsText=prior||r.texts.join(' ');
  const words=wordsForQuiz(optionsText);
  const seed=hash(r.book.id+':q:'+r.page+':'+state.totalPages);
  const types=[];
  if(sentences.length>=1)types.push('fact');
  if(words.length>=3)types.push('word');
  if(sentences.length>=1)types.push('truefalse');
  if(words.length>=4)types.push('missing');
  if(!types.length){r.quizDue=false;r.quiz={ok:true};return}
  const type=types[seed%types.length];
  const norm=x=>x.toLowerCase().replace(/[^a-zà-ÿ0-9 ]/g,'').trim();
  let correct,all,title,desc;
  if(type==='fact'){
    correct=sentences[seed%sentences.length];
    const distractors=[...new Set(demoTexts.flat().map(x=>x.length>104?x.slice(0,101).replace(/\s+\S*$/,'')+'…':x).filter(x=>!prior.toLowerCase().includes(x.toLowerCase())&&norm(x)!==norm(correct)))].slice(0,3);
    all=[correct,...distractors].sort((a,b)=>hash(a+state.totalPages)-hash(b+state.totalPages));
    title='Qual acontecimento aparece nas páginas que você já leu?';
    desc='Escolha o trecho que foi apresentado antes da página atual.';
  }else if(type==='word'){
    correct=words[seed%words.length];
    all=[correct,...words.filter(w=>w!==correct).sort((a,b)=>hash(a+state.totalPages)-hash(b+state.totalPages)).slice(0,3)].sort((a,b)=>hash(a+r.page)-hash(b+r.page));
    title='Qual destas palavras apareceu nas páginas que você leu?';
    desc='Uma pergunta rápida sobre o vocabulário da sua leitura anterior.';
  }else if(type==='truefalse'){
    const real=sentences[seed%sentences.length];
    const fakePool=[...new Set(demoTexts.flat().map(x=>x.length>104?x.slice(0,101).replace(/\s+\S*$/,'')+'…':x).filter(x=>!prior.toLowerCase().includes(x.toLowerCase())))];
    const isTrue=seed%2===0;
    correct=isTrue?'Verdadeiro':'Falso';
    const shown=isTrue?real:(fakePool[seed%Math.max(1,fakePool.length)]||'Um personagem atravessou o oceano em um único dia e encontrou um castelo de cristal.');
    all=['Verdadeiro','Falso'];
    title='Este trecho realmente apareceu na sua leitura?';
    desc=`"${shown}"`;
  }else{
    // missing word style
    const candidates=words.filter(w=>w.length>=5);
    correct=candidates[seed%candidates.length]||words[0];
    const distractors=words.filter(w=>w!==correct).sort((a,b)=>hash(a+'m'+state.totalPages)-hash(b+'m'+state.totalPages)).slice(0,3);
    all=[correct,...distractors].sort((a,b)=>hash(a+r.page+1)-hash(b+r.page+1));
    title='Qual palavra completa melhor o contexto da leitura anterior?';
    desc='Escolha a palavra que faz sentido com o que você já leu neste livro.';
  }
  r.quiz={correct,done:false,selected:null};
  $('#quizHost').innerHTML=`<section class="quiz-card"><p class="eyebrow">MISSÃO DE COMPREENSÃO · ${state.totalPages} PÁGINAS</p><h3>${title}</h3><p>${desc}</p><div class="quiz-options">${all.map(w=>`<button class="quiz-option" data-answer="${esc(w)}">${esc(w)}</button>`).join('')}</div><p id="quizFeedback" aria-live="polite"></p></section>`;
  bindQuizAnswer(r);
}
function bindQuizAnswer(r){
  $('#quizHost').querySelectorAll('[data-answer]').forEach(btn=>{
    btn.onclick=()=>{
      if(r.quiz.done)return;
      // single selection: clear previous selection marks that are not final wrong/correct
      $('#quizHost').querySelectorAll('[data-answer]').forEach(b=>{
        if(!b.classList.contains('correct')&&!b.classList.contains('wrong'))b.classList.remove('selected');
      });
      btn.classList.add('selected');
      const ok=btn.dataset.answer===r.quiz.correct;
      if(!ok){
        btn.classList.add('wrong');
        btn.disabled=true; // prevent re-selecting the same wrong answer
        $('#quizFeedback').textContent='Quase! Tente de novo. Dica: retome os acontecimentos das páginas anteriores.';
        return;
      }
      // correct
      btn.classList.add('correct');
      r.quiz.done=true;
      r.quizDue=false;
      grantBonusLT(5);
      state.missionSuccesses=(state.missionSuccesses||0)+1;
      state.lastMission=new Date().toISOString();
      save();
      renderProgress();renderGoals();renderStats();syncHalloweenBadges();
      $('#quizFeedback').textContent='Resposta certa! +5 LT de missão. Leia a próxima página quando quiser.';
      $('#quizHost').querySelectorAll('button').forEach(b=>b.disabled=true);
      showToast('Missão concluída: +5 LT!');
    };
  });
}
function renderAchievements(){const items=[['📖','Primeira página',state.totalPages>=1,'Leia sua primeira página'],['🔥','Ritmo constante',state.streak>=3,'Leia em 3 dias seguidos'],['🏅','Nível 5',level()>=5,'Alcance o nível 5'],['✦','Passe conquistado',state.passes>=1,'Complete cinco níveis'],['📚','Leitor voraz',state.completedBooks.length>=3,'Conclua três livros']];$('#achievementList').innerHTML=items.map(([i,n,ok,d])=>`<div class="achievement ${ok?'':'locked'}"><span class="achievement-icon">${i}</span><span><b>${n}</b><small>${d}</small></span>${ok?'<span style="margin-left:auto;color:#628057">✓</span>':''}</div>`).join('')}
function holidays(year){const easter=easterDate(year),add=(date,name,icon,season,desc)=>({date,name,icon,season,desc});const arr=[add(new Date(year,0,1),'Confraternização Universal','✨',null,'Um novo ano, uma nova história para começar.'),add(new Date(year,3,21),'Tiradentes','📜',null,'Um dia para lembrar histórias que ajudam a construir o país.'),add(new Date(year,4,1),'Dia do Trabalho','🌿',null,'Uma pausa merecida também cabe entre as páginas.'),add(new Date(year,8,7),'Independência do Brasil','🇧🇷','independencia','Uma data para conhecer histórias do Brasil.'),add(new Date(year,9,12),'Nossa Senhora Aparecida','🌼',null,'Um dia de tradição, afeto e boas leituras.'),add(new Date(year,10,2),'Finados','🕯️',null,'Um momento de memória e histórias que permanecem.'),add(new Date(year,10,15),'Proclamação da República','📚','republica','Uma oportunidade para revisitar a história.'),add(new Date(year,10,20),'Consciência Negra','✊🏾','consciencia-negra','Celebre autoras, autores e narrativas negras.'),add(new Date(year,11,25),'Natal','🎄','natal','Que as histórias tragam aconchego e alegria.'),add(new Date(year,5,24),'Festa Junina','🎏','junina','Bandeirinhas, histórias e um clima de festa junina.'),add(new Date(easter.getFullYear(),easter.getMonth(),easter.getDate()-47),'Carnaval','🎭','carnaval','Cores, música e histórias cheias de movimento.'),add(new Date(easter.getFullYear(),easter.getMonth(),easter.getDate()-2),'Sexta-feira Santa','🕊️',null,'Um dia de pausa e reflexão.'),add(new Date(easter.getFullYear(),easter.getMonth(),easter.getDate()+60),'Corpus Christi','🕊️',null,'Uma data de tradição e contemplação.')];return arr}
function easterDate(Y){const a=Y%19,b=Math.floor(Y/100),c=Y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),month=Math.floor((h+l-7*m+114)/31)-1,day=((h+l-7*m+114)%31)+1;return new Date(Y,month,day)}
function renderDate(){const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());$('#dateLine').textContent=new Intl.DateTimeFormat('pt-BR',{weekday:'long',day:'numeric',month:'long'}).format(now);$('#todayLabel').textContent='SUA JORNADA DE HOJE · '+new Intl.DateTimeFormat('pt-BR',{day:'2-digit',month:'long'}).format(now).toUpperCase();let events=[...holidays(now.getFullYear()),...holidays(now.getFullYear()+1)].map(x=>({...x,delta:Math.round((new Date(x.date.getFullYear(),x.date.getMonth(),x.date.getDate())-today)/864e5)})).filter(x=>x.delta>=0).sort((a,b)=>a.delta-b.delta);let event=events[0];if(event){$('#holidayIcon').textContent=event.icon;$('#holidayTag').textContent=event.delta===0?'É HOJE':event.delta===1?'AMANHÃ':`EM ${event.delta} DIAS`;$('#holidayTitle').textContent=event.delta===0?event.name:`A caminho: ${event.name}`;$('#holidayDesc').textContent=event.desc;document.body.dataset.season=event.season&&event.delta<=14?event.season:''}else{$('#holidayIcon').textContent='☼';$('#holidayTag').textContent='SEU DIA';$('#holidayTitle').textContent='Uma boa hora para ler';$('#holidayDesc').textContent='Sua próxima aventura está esperando na estante.';document.body.dataset.season=''} }
function renderCalendar(){const now=new Date(),days=[];for(let n=6;n>=0;n--){const d=new Date(now);d.setDate(d.getDate()-n);const key=d.toLocaleDateString('en-CA');days.push({d,key})}$('#weekGrid').innerHTML=days.map(({d,key})=>{const count=state.readDays[key]||0,height=count?Math.min(92,24+count*12):8;return `<div class="day-cell ${key===now.toLocaleDateString('en-CA')?'today':''} ${count?'read':''}" title="${count?count+' página(s) lida(s)':'Sem leitura registrada'}"><span class="day-bar" style="--bar-height:${height}%"></span><i>${d.getDate()}</i><small>${new Intl.DateTimeFormat('pt-BR',{weekday:'short'}).format(d).replace('.','')}</small></div>`}).join('');$('#calendarHint').textContent=state.streak?`Você está em uma sequência de ${state.streak} dia${state.streak===1?'':'s'} seguidos de leitura. Continue assim!`:'As barras mostram sua leitura nos últimos sete dias.'}
function showToast(text){const t=$('#toast');t.textContent=text;t.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove('show'),2800)}
function applyNearestHalloween(){const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());let h=new Date(now.getFullYear(),9,31);if(h<today)h=new Date(now.getFullYear()+1,9,31);const delta=Math.round((h-today)/864e5);const others=[...holidays(now.getFullYear()),...holidays(now.getFullYear()+1)].map(x=>new Date(x.date.getFullYear(),x.date.getMonth(),x.date.getDate())).filter(d=>d>=today).sort((a,b)=>a-b);const nextOther=others[0]?Math.round((others[0]-today)/864e5):Infinity;if(delta<=31&&delta<=nextOther){$('#holidayIcon').textContent='🎃';$('#holidayTag').textContent=delta===0?'É HOJE':delta===1?'AMANHÃ':`EM ${delta} DIAS`;$('#holidayTitle').textContent=delta===0?'Halloween chegou!':'Halloween está chegando';$('#holidayDesc').textContent='Uma estante assombrada, histórias para descobrir e uma nova missão à espera.';document.body.dataset.season='halloween';$('#sceneHalloween').hidden=false}}
function updateSeasonSky(){const set={halloween:['🎃','👻','🕸️','🦇','🍂'],republica:['🇧🇷','⭐','📜','💚','💛'],'consciencia-negra':['✊🏿','📚','⭐','✊🏾','✊🏿'],independencia:['🇧🇷','✨','💛','💚','📚'],natal:['❄️','🎄','✨','🎁','🕯️'],junina:['🎏','🌽','🔥','🎉','⭐'],carnaval:['🎭','🎊','✨','🎉','🥁']};const icons=set[document.body.dataset.season]||['✦','📖','✧','🍂','❧'];document.querySelectorAll('.season-sky span').forEach((el,i)=>el.textContent=icons[i%icons.length])}
function render(){renderDate();applyNearestHalloween();updateSeasonSky();renderProgress();renderCalendar();renderGoals();renderStats();renderAccessPrefs();renderShelves();renderTerrorShelf();syncHalloweenBadges();$('#libraryBookCount').textContent=books.length;routePage();window.dispatchEvent(new CustomEvent('continum:season-changed'));$('#notesInput').value=state.notes||'';renderSavedQuotes();$('#missionTitle').textContent=state.totalPages>=3?'Missão de memória disponível':'Sua próxima missão começa ao ler';$('#missionDesc').textContent=state.totalPages>=3?'A cada 3 páginas novas, um desafio de memória aparece.':'Leia um livro para desbloquear perguntas sobre as páginas anteriores.';$('#missionStatus').textContent=state.totalPages>=3?'DESBLOQUEADA':'AGUARDANDO'}
$('#searchInput').addEventListener('input',renderShelves);$('#filters').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;$('#filters').querySelectorAll('.filter').forEach(x=>x.classList.toggle('active',x===b));renderShelves()});$('#profileButton').onclick=()=>{const name=prompt('Como você quer ser chamado(a)?',state.name);if(name?.trim()){state.name=name.trim().slice(0,24);save();renderProgress();showToast(`Olá, ${state.name}!`)}};
$('#notesInput').addEventListener('input',e=>{state.notes=e.target.value;save();$('#notesSaved').textContent='Salvo';setTimeout(()=>$('#notesSaved').textContent='',900)});
$('#openAdd').onclick=()=>{openModal(`<p class="eyebrow">SUA BIBLIOTECA, DO SEU JEITO</p><h2 id="modalTitle">Adicionar livro</h2><p>Cadastre um livro ou escolha um PDF para usar como texto de leitura. Arquivos e progresso ficam neste dispositivo.</p><form id="addForm"><div class="form-grid"><div class="form-field"><label for="newTitle">Título *</label><input id="newTitle" required maxlength="80" placeholder="Nome do livro"></div><div class="form-field"><label for="newAuthor">Autor</label><input id="newAuthor" maxlength="60" placeholder="Nome do autor"></div><div class="form-field"><label for="newGenre">Gênero</label><select id="newGenre"><option>Fantasia</option><option>Mistério</option><option>Romance</option><option>Ficção científica</option><option>Poesia</option><option>Aventura</option><option>Ensaio</option><option>Suspense</option><option>Terror</option></select></div><div class="form-field"><label for="newPages">Páginas (se não houver PDF)</label><input id="newPages" type="number" min="1" max="9999" value="12"></div><div class="form-field full"><label for="newDesc">Descrição</label><textarea id="newDesc" rows="2" placeholder="Sobre o que é este livro?"></textarea></div><div class="form-field full"><label for="newPdf">Arquivo PDF (opcional)</label><input id="newPdf" type="file" accept="application/pdf"></div><div class="form-field full"><button class="small-button primary" type="submit">Adicionar à estante</button></div></div></form>`);$('#addForm').onsubmit=async e=>{e.preventDefault();const f=$('#newPdf').files[0],id='user-'+Date.now(),book={id,title:$('#newTitle').value.trim(),author:$('#newAuthor').value.trim()||'Autor(a) independente',genre:$('#newGenre').value,pages:Math.max(1,Number($('#newPages').value)||12),reads:0,rating:4.5,rec:0,desc:$('#newDesc').value.trim()||'Livro adicionado à sua biblioteca.',tags:['meu livro'],color:coverColors[hash(id)%coverColors.length],textIndex:hash(id)%demoTexts.length};if(f&&f.size>60*1024*1024){showToast('O PDF excede o limite local de 60 MB.');return}if(f){book.hasPdf=true;book.pages=1;try{await storePdf(id,f);if(window.pdfjsLib){pdfjsLib.GlobalWorkerOptions.workerSrc='vendor/pdf.worker.min.js';const pdf=await pdfjsLib.getDocument(URL.createObjectURL(f)).promise;book.pages=pdf.numPages;URL.revokeObjectURL(pdf.loadingTask._transport?.url||'')}}catch(err){console.warn(err)}}state.customBooks.push(book);save();books=safeBooks();closeModal();renderShelves();showToast('Livro adicionado à estante!') }};
function storePdf(id,file){return new Promise((resolve,reject)=>{const req=indexedDB.open(PDF_DB,1);req.onupgradeneeded=()=>req.result.createObjectStore('pdfs');req.onerror=()=>reject(req.error);req.onsuccess=()=>{const db=req.result,tx=db.transaction('pdfs','readwrite');tx.objectStore('pdfs').put(file,id);tx.oncomplete=()=>resolve();tx.onerror=()=>reject(tx.error)}})}
$('#resetButton').onclick=()=>{if(confirm('Quer reiniciar LT, níveis, missões, favoritos e histórico? Seus livros adicionados e notas também serão apagados deste dispositivo.')){localStorage.removeItem(STORE);state=defaultState();books=safeBooks();render();showToast('Progresso reiniciado.')}};
const renderShelvesWithDemo=renderShelves;
renderShelves=function(){renderShelvesWithDemo();const root=$('#shelfRoot');root.querySelector('#publicDomainShelf')?.remove();const classics=books.filter(b=>b.pdfFile);root.insertAdjacentHTML('afterbegin',`<section class="shelf-block pdf-shelf" id="publicDomainShelf"><h3 class="shelf-label"><span>📜</span>Livros completos para ler agora<small>${classics.length} PDFs incluídos · clique em um livro para abrir</small></h3><div class="shelf-row">${classics.map(makeBookCard).join('')}</div><div class="shelf-wood"></div></section>`);root.querySelectorAll('#publicDomainShelf [data-book]').forEach(el=>el.addEventListener('click',()=>{const book=books.find(x=>x.id===el.dataset.book);openBook(book)}))};
$('#pumpkinPortal').onclick=()=>{location.hash='#terror'};window.addEventListener('hashchange',routePage);$('#resetButtonTerror').onclick=()=>$('#resetButton').click();$('#editGoals').onclick=editGoals;$('#fontDown').onclick=()=>{state.fontStep=Math.max(0,(state.fontStep??1)-1);save();renderAccessPrefs()};$('#fontUp').onclick=()=>{state.fontStep=Math.min(2,(state.fontStep??1)+1);save();renderAccessPrefs()};$('#contrastToggle').onclick=()=>{state.highContrast=!state.highContrast;save();renderAccessPrefs()};$('#themeToggle').onclick=()=>{state.darkMode=!state.darkMode;save();renderAccessPrefs()};

state=load();books=safeBooks();addEventListener('pagehide',()=>trackReadingTime());document.addEventListener('visibilitychange',()=>{if(document.hidden)trackReadingTime()});
window.ContinumGame={
  getBooks:()=>books||[],
  getPasses:()=>state?.passes||0,
  getBadges:()=>halloweenBadges.map(b=>({id:b.id,name:b.name,icon:b.icon,earned:(state?.badges||[]).includes(b.id)})),
  openBook,notify:showToast,
  getState:()=>state,
  getQuotes:()=>(state.savedQuotes||[]).slice(0,8),
  isNight:()=>!!state.nightLibrary,
  getClimate:()=>state.climate||'normal',
  onPropClick:(id)=>{
    state.clickedProps=state.clickedProps||[];
    if(!state.clickedProps.includes(id)){state.clickedProps.push(id);save();}
    // Halloween missions progress
    const map={pumpkin:'m_pumpkin',skull:'m_skull',crow:'m_crow',candle:'m_candle',chest:'m_chest',spider:'m_spider'};
    if(map[id]){state.hwMissions=state.hwMissions||{};state.hwMissions[map[id]]=true;save();renderHwMissions();}
    if(id==='secret'){state.secretBookFound=true;save();showToast('📕 Livro secreto encontrado!');}
  },
  grantSecretBook:()=>{state.secretBookFound=true;save();}
};

/* ===== FEATURES: Tour, Share, Weekly, Summary, Halloween missions, Climate, Night ===== */
const TOUR_STEPS=[
  {title:'Bem-vindo ao Salão',text:'Arraste para girar a estante, use a roda do mouse para aproximar e clique numa lombada para ler.'},
  {title:'Controles extras',text:'Use 🛋 para sentar no sofá, 🌙 para o modo noite e 🌫 para climas de leitura (foco / intenso).'},
  {title:'Missões de Halloween',text:'Abra “🎃 Missões” e explore o cenário: clique em abóboras, caveiras, corvos e velas para completar desafios.'},
  {title:'Progresso e código',text:'Gere um código de progresso em “🔗 Código” para compartilhar nível, páginas e badges com um amigo.'},
  {title:'Resumo e desafio',text:'Veja seu resumo ilustrado e acompanhe o desafio semanal de páginas. Boa leitura!'}
];
let tourIndex=0;
function openTour(){tourIndex=0;updateTour();$('#tourOverlay').hidden=false;}
function updateTour(){const s=TOUR_STEPS[tourIndex];$('#tourTitle').textContent=s.title;$('#tourText').textContent=s.text;$('#tourStep').textContent=`${tourIndex+1} / ${TOUR_STEPS.length}`;}
function closeTour(done){$('#tourOverlay').hidden=true;if(done){state.tourDone=true;save();}}

function generateShareCode(){
  const payload={n:state.name,l:Math.floor((state.totalLT||0)/100)+1,p:state.totalPages||0,b:(state.badges||[]).length,s:state.streak||0,lt:state.totalLT||0};
  const raw=btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
  return 'CONT-'+raw;
}
function parseShareCode(code){
  try{const raw=code.replace(/^CONT-/,'').trim();return JSON.parse(decodeURIComponent(escape(atob(raw))));}catch(e){return null;}
}

function openShare(){$('#sharePanel').hidden=false;$('#shareCodeOut').value='';$('#shareImportResult').textContent='';}
function openWeekly(){
  const target=500;
  const fakeGlobal=Math.min(target, 180+Math.floor((state.totalPages||0)*1.7)+(state.weeklyContrib||0));
  $('#weeklyTarget').textContent=target;$('#weeklyTarget2').textContent=target;
  $('#weeklyCurrent').textContent=fakeGlobal;$('#weeklyYours').textContent=state.weeklyContrib||0;
  $('#weeklyBar').style.width=Math.min(100,Math.round(fakeGlobal/target*100))+'%';
  $('#weeklyHint').textContent=fakeGlobal>=target?'Meta da semana atingida! 🎉':'Continue lendo para avançar a barra coletiva.';
  $('#weeklyPanel').hidden=false;
}
function openSummary(){
  const days=state.readDays||{};
  const weekPages=Object.entries(days).slice(-7).reduce((a,[,v])=>a+v,0);
  const monthPages=Object.values(days).reduce((a,v)=>a+v,0);
  $('#summaryTitle').textContent='Resumo da sua jornada';
  $('#summaryBody').innerHTML=`
    <article><b>${state.totalPages||0}</b><span>Páginas totais</span></article>
    <article><b>${Math.floor((state.totalLT||0)/100)+1}</b><span>Nível atual</span></article>
    <article><b>${weekPages}</b><span>Páginas (7 dias)</span></article>
    <article><b>${(state.badges||[]).length}/8</b><span>Badges Halloween</span></article>
    <article><b>${state.missionSuccesses||0}</b><span>Missões concluídas</span></article>
    <article><b>${Math.floor((state.totalReadSeconds||0)/60)} min</b><span>Tempo de leitura</span></article>`;
  $('#summaryPanel').hidden=false;
}

const HW_MISSIONS=[
  {id:'m_pumpkin',icon:'🎃',name:'Encontre 3 abóboras',hint:'Clique nas abóboras do cenário'},
  {id:'m_skull',icon:'💀',name:'Descubra uma caveira',hint:'Procure caveiras perto das estantes'},
  {id:'m_crow',icon:'🐦‍⬛',name:'Observe o corvo',hint:'Clique no corvo no alto da estante'},
  {id:'m_candle',icon:'🕯',name:'Acenda as velas',hint:'Interaja com um cluster de velas'},
  {id:'m_chest',icon:'📦',name:'Abra o baú',hint:'Clique no baú de madeira'},
  {id:'m_spider',icon:'🕷',name:'Encontre a aranha',hint:'Olhe a teia da lâmpada suspensa'}
];
function renderHwMissions(){
  const done=state.hwMissions||{};
  $('#hmList').innerHTML=HW_MISSIONS.map(m=>`<li class="${done[m.id]?'done':''}"><span class="hm-icon">${m.icon}</span><div><b>${m.name}</b><br><span class="muted">${done[m.id]?'Concluída ✓':m.hint}</span></div></li>`).join('');
  const n=HW_MISSIONS.filter(m=>done[m.id]).length;
  if(n>=4 && !state.secretBookFound){$('#hmHint').textContent='Você desbloqueou pistas do livro secreto. Use o botão 📕 Secreto.';}
  else if(n>=6){$('#hmHint').textContent='Todas as missões principais concluídas! Explore o livro secreto.';}
}
function openHwMissions(){renderHwMissions();$('#halloweenMissionsPanel').hidden=false;}

function toggleNightLibrary(){
  state.nightLibrary=!state.nightLibrary;save();
  document.body.classList.toggle('night-library',state.nightLibrary);
  for(const button of document.querySelectorAll('#sceneNightMode,#terrorSceneNightMode')){button.setAttribute('aria-pressed',String(state.nightLibrary));button.title=state.nightLibrary?'Desativar luz ambiente':'Ativar luz ambiente'}
  window.dispatchEvent(new CustomEvent('continum:night-mode',{detail:{on:state.nightLibrary}}));
  showToast(state.nightLibrary?'Luz ambiente reduzida':'Luz ambiente restaurada');
}
function cycleClimate(){
  const aliases={normal:'reading',focus:'reading',intense:'midnight'},order=['reading','dusk','midnight'];
  const current=aliases[state.climate]||state.climate||'reading',i=order.indexOf(current);
  state.climate=order[(i+1)%order.length];save();
  document.body.classList.remove('climate-focus','climate-intense','climate-reading','climate-dusk','climate-midnight');
  document.body.classList.add(`climate-${state.climate}`);
  window.dispatchEvent(new CustomEvent('continum:climate',{detail:{climate:state.climate}}));
  const labels={reading:'Luz de leitura',dusk:'Luz de crepúsculo',midnight:'Luz de meia-noite'};
  for(const button of document.querySelectorAll('#sceneClimate,#terrorLightMode,#terrorSceneClimate')){button.title=labels[state.climate];button.setAttribute('aria-label',labels[state.climate]);button.setAttribute('aria-pressed','true');button.textContent=button.id==='terrorLightMode'?`☾ ${labels[state.climate]}`:button.textContent}
  showToast(labels[state.climate]||'Clima alterado');
}

function bindFeatures(){
  const $=sel=>document.querySelector(sel);
  $('#btnTour')?.addEventListener('click',openTour);
  $('#tourNext')?.addEventListener('click',()=>{if(tourIndex<TOUR_STEPS.length-1){tourIndex++;updateTour();}else closeTour(true);});
  $('#tourSkip')?.addEventListener('click',()=>closeTour(true));
  $('#btnShareCode')?.addEventListener('click',openShare);
  $('#shareClose')?.addEventListener('click',()=>$('#sharePanel').hidden=true);
  $('#shareGenerate')?.addEventListener('click',()=>{$('#shareCodeOut').value=generateShareCode();});
  $('#shareCopy')?.addEventListener('click',()=>{const t=$('#shareCodeOut').value;if(t)navigator.clipboard?.writeText(t).then(()=>showToast('Código copiado!'));});
  $('#shareImport')?.addEventListener('click',()=>{
    const data=parseShareCode($('#shareCodeIn').value||'');
    if(!data){$('#shareImportResult').textContent='Código inválido.';return;}
    $('#shareImportResult').textContent=`Nome: ${data.n||'?'}\nNível: ${data.l}\nPáginas: ${data.p}\nLT: ${data.lt}\nBadges: ${data.b}\nSequência: ${data.s} dias`;
  });
  $('#btnWeekly')?.addEventListener('click',openWeekly);
  $('#weeklyClose')?.addEventListener('click',()=>$('#weeklyPanel').hidden=true);
  $('#btnSummary')?.addEventListener('click',openSummary);
  $('#summaryClose')?.addEventListener('click',()=>$('#summaryPanel').hidden=true);
  $('#btnHalloweenMissions')?.addEventListener('click',openHwMissions);
  $('#hmClose')?.addEventListener('click',()=>$('#halloweenMissionsPanel').hidden=true);
  $('#btnSecretBook')?.addEventListener('click',()=>{
    if(state.secretBookFound||Object.keys(state.hwMissions||{}).length>=3){
      showToast('📕 O livro secreto responde... Abra a estante 3D e procure um volume mais escuro.');
      window.dispatchEvent(new CustomEvent('continum:reveal-secret'));
    } else showToast('Complete mais missões de Halloween para revelar o livro secreto.');
  });
  $('#sceneNightMode')?.addEventListener('click',toggleNightLibrary);
  $('#terrorSceneNightMode')?.addEventListener('click',toggleNightLibrary);
  $('#sceneClimate')?.addEventListener('click',cycleClimate);
  $('#terrorSceneClimate')?.addEventListener('click',cycleClimate);
  window.addEventListener('continum:cycle-climate-request',cycleClimate);
  $('#sceneSitSofa')?.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('continum:sit-sofa')));
  $('#terrorSceneSitSofa')?.addEventListener('click',()=>window.dispatchEvent(new CustomEvent('continum:sit-sofa')));
  // auto tour first visit
  if(!state.tourDone && document.body.dataset.page!=='terror'){
    setTimeout(()=>{if(!state.tourDone)$('#btnTour')?.click();},1200);
  }
  // restore climate/night classes
  if(state.nightLibrary){document.body.classList.add('night-library');for(const nightButton of document.querySelectorAll('#sceneNightMode,#terrorSceneNightMode'))nightButton.setAttribute('aria-pressed','true')}
  const aliases={normal:'reading',focus:'reading',intense:'midnight'},climate=aliases[state.climate]||state.climate||'reading';
  document.body.classList.add(`climate-${climate}`);
  const labels={reading:'Luz de leitura',dusk:'Luz de crepúsculo',midnight:'Luz de meia-noite'};for(const climateButton of document.querySelectorAll('#sceneClimate,#terrorSceneClimate')){climateButton.title=labels[climate]||labels.reading;climateButton.setAttribute('aria-label',labels[climate]||labels.reading)}
  // track weekly contrib on page reads (hook via existing addLT path is complex; approximate)
  window.addEventListener('continum:page-read',()=>{state.weeklyContrib=(state.weeklyContrib||0)+1;save();});
}

// Hook page read lightly: when totalPages increases we already save; weekly uses total
bindFeatures();
render();
})();
