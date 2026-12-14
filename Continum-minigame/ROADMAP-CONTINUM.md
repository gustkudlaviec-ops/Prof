# Roadmap de evolução visual e de gamificação — Continum

**Versão:** 1.0  
**Produto:** Continum — plataforma de leitura gamificada  
**Objetivo:** evoluir a biblioteca digital para uma experiência visual, tátil e progressiva, sem prejudicar a leitura nem transformar a interface em um jogo desconectado do livro.

---

## 1. Visão do produto

O Continum deve fazer o usuário sentir que sua biblioteca está viva. Cada livro lido altera visualmente o espaço, cada conquista ganha um lugar no salão e cada ação de leitura gera uma recompensa compreensível.

A evolução será guiada por quatro princípios:

1. **Leitura em primeiro lugar:** nenhuma animação ou elemento decorativo deve dificultar abrir, ler ou retomar um livro.
2. **Progresso visível:** LT, níveis, sequência, páginas e livros concluídos devem aparecer no ambiente, não apenas em painéis numéricos.
3. **Atmosfera com controle:** iluminação, sons e eventos sazonais devem ser opcionais, acessíveis e fáceis de desligar.
4. **Recompensa com significado:** desbloqueios devem ampliar a biblioteca, a personalização ou a expressão do usuário, e não apenas produzir números.

---

## 2. Estratégia de priorização

### Alta prioridade
Recursos que melhoram a compreensão da estante, reforçam o progresso e corrigem a sensação de objetos estáticos ou genéricos.

### Média prioridade
Recursos de atmosfera, personalização e interação que aumentam o tempo de permanência sem serem necessários para o fluxo principal.

### Experimental
Recursos sociais, sonoros ou narrativos que precisam de observação de uso antes de receberem uma implementação maior.

### Ordem recomendada

1. Fundamentos de estado e consistência visual.
2. Livros vivos e feedback de leitura.
3. Estante personalizável e mural de conquistas.
4. Atmosfera e mascote.
5. Compartilhamento e recursos sociais.
6. Eventos sazonais e expansão contínua.

---

# Fase 0 — Fundação visual e técnica

**Prioridade:** crítica  
**Objetivo:** preparar a base para que as fases seguintes compartilhem estados, materiais e regras consistentes.

## Entregas

- Definir um modelo único de estado de leitura por livro:
  - páginas totais;
  - páginas lidas;
  - percentual de progresso;
  - status: não iniciado, em leitura, concluído ou bloqueado;
  - data do último acesso;
  - sequência de leitura relacionada;
  - gênero e paleta visual.
- Criar tokens visuais para a biblioteca 3D:
  - madeira;
  - papel;
  - couro;
  - metal;
  - plantas;
  - iluminação quente;
  - iluminação noturna;
  - decoração sazonal.
- Padronizar âncoras 3D para evitar objetos flutuando:
  - piso;
  - parede;
  - prateleira;
  - tampo de mesa;
  - moldura;
  - suporte de lâmpada.
- Criar uma camada de configuração para intensidade de animações, partículas, sombras, sons e modo de desempenho reduzido.
- Garantir que alterações visuais sejam atualizadas quando o progresso do livro mudar, sem recarregar toda a cena.

## Critérios de conclusão

- Um livro possui uma única fonte de verdade para progresso e status.
- Todo objeto decorativo da estante possui uma âncora explícita.
- O modo de baixo desempenho desativa sombras e partículas pesadas sem quebrar a cena.
- A cena continua utilizável em telas menores e com WebGL limitado.

## Dependências

Nenhuma. Esta fase deve vir antes das interações mais avançadas.

---

# Fase 1 — Livros vivos e feedback imediato

**Prioridade:** alta  
**Objetivo:** transformar os livros em objetos reconhecíveis, com respostas visuais ao estado de leitura.

## Entregas

### 1.1 Espessura proporcional

- A espessura da lombada deve refletir o número de páginas.
- O tamanho deve respeitar limites mínimos e máximos para manter a composição da estante.
- Livros muito grandes devem ocupar mais espaço ou receber uma sinalização de edição especial.

### 1.2 Inclinação ao passar o mouse

- Ao passar o mouse ou tocar em um livro, ele deve:
  - avançar levemente na prateleira;
  - inclinar alguns graus;
  - receber um brilho discreto;
  - mostrar título e percentual de leitura em uma dica acessível.
- A animação deve retornar suavemente ao estado original.
- No celular, a mesma resposta deve ocorrer no toque, sem exigir hover.

### 1.3 Marcador de leitura

- Livros em andamento recebem uma fita visível na lombada ou na parte inferior da prateleira.
- O tamanho aparente do marcador pode refletir o percentual de progresso.
- Um livro concluído substitui o marcador por um selo dourado.

### 1.4 Poeira e tempo parado

- Livros não iniciados podem acumular uma camada visual leve de poeira.
- A poeira deve ser progressiva e limitada, nunca esconder o título.
- Ao abrir um livro empoeirado, uma pequena animação de partículas pode aparecer.
- O recurso deve ser desligável por acessibilidade e desempenho.

### 1.5 Capas por gênero

- Clássicos: couro, filetes dourados e ornamentos discretos.
- Fantasia: runas, brilho frio e detalhes coloridos.
- Terror: couro escuro, névoa e detalhes envelhecidos.
- Romance: papel texturizado, tons quentes e moldura suave.
- Ensaio e poesia: composição mais limpa, com tipografia em destaque.

## Critérios de conclusão

- O usuário consegue distinguir visualmente um livro não iniciado, em andamento e concluído.
- O hover/toque não desloca permanentemente os livros nem cria interseções.
- O progresso exibido na estante coincide com o progresso do leitor de PDF.
- Todas as animações possuem duração curta e não bloqueiam o clique para abrir o livro.

## Métricas sugeridas

- Taxa de abertura de livros a partir da estante.
- Percentual de usuários que retomam um livro em andamento.
- Erros ou cliques falhos na seleção de lombadas.

---

# Fase 2 — Estante personalizável e mural de conquistas

**Prioridade:** alta  
**Objetivo:** fazer a biblioteca refletir as escolhas e a história de cada leitor.

## Entregas

### 2.1 Organização da estante

- Permitir arrastar livros para reordenar dentro de uma prateleira.
- Permitir criar prateleiras nomeadas, por exemplo:
  - Favoritos;
  - Para o fim de semana;
  - Em andamento;
  - Leituras de terror;
  - Quero reler.
- Permitir escolher entre variações de madeira e metal.
- Mostrar uma confirmação visual após salvar a organização.
- Oferecer restauração para a organização automática.

### 2.2 Livros bloqueados

- Livros bloqueados por passe aparecem presos por corrente e cadeado.
- O cadeado deve informar o requisito de desbloqueio.
- Ao desbloquear:
  - corrente se rompe com uma animação curta;
  - o livro recebe uma iluminação de destaque;
  - o usuário recebe uma mensagem clara de recompensa.
- Não usar a corrente para esconder título, autor ou requisito.

### 2.3 Mural de conquistas

- Transformar badges em quadros, medalhões e pequenos troféus na parede.
- Conquistas recentes recebem uma animação de instalação.
- Cada item possui estado bloqueado, disponível e conquistado.
- O mural aumenta gradualmente, mas deve manter uma composição organizada.
- Criar uma visão resumida para quem prefere consultar as conquistas em formato de lista.

### 2.4 Cartão de leitura

- Criar uma composição compartilhável com:
  - nome do perfil;
  - nível;
  - LT;
  - livros concluídos;
  - sequência atual;
  - gênero mais lido;
  - uma conquista em destaque.
- Permitir copiar o cartão ou baixar uma imagem.
- Nunca incluir conteúdo privado, notas pessoais ou texto integral de livros.

## Critérios de conclusão

- A organização da estante persiste após atualizar a página.
- O mural representa o mesmo conjunto de conquistas exibido no perfil.
- O cartão não expõe dados sensíveis e funciona em formato vertical para celular.
- A estante continua legível mesmo com muitas conquistas desbloqueadas.

---

# Fase 3 — Atmosfera, iluminação e foco

**Prioridade:** média  
**Objetivo:** criar uma biblioteca aconchegante e responsiva ao contexto sem comprometer acessibilidade.

## Entregas

### 3.1 Modo vela/lanterna

- No modo noturno, uma luz suave acompanha o cursor ou o ponto de toque.
- A luz deve revelar lombadas sem deixar o restante completamente ilegível.
- O usuário pode escolher:
  - luz quente;
  - luz fria;
  - vela;
  - lanterna.
- A intensidade deve ser ajustável ou desligável.

### 3.2 Iluminação por horário

- Manhã: luz clara e baixa saturação.
- Entardecer: luz âmbar e sombras longas.
- Noite: tons azulados, lâmpada quente e contraste maior.
- A troca automática deve respeitar o fuso do dispositivo.
- Deve existir uma opção manual para fixar um tema.

### 3.3 Transições do leitor

- Substituir a troca seca de páginas por uma transição com curvatura e sombra moderadas.
- Disponibilizar uma alternativa sem animação para reduzir movimento.
- A transição não deve alterar a navegação por teclado nem a leitura de PDFs.

### 3.4 Sons opcionais

Adicionar, desligados por padrão:

- páginas virando;
- chuva na janela;
- lareira;
- madeira rangendo ao abrir um livro;
- ambiente de biblioteca.

Controles obrigatórios:

- volume geral;
- volume por categoria;
- pausa rápida;
- preferência persistida no dispositivo;
- respeito ao modo silencioso do sistema.

## Critérios de conclusão

- O modo noturno mantém contraste suficiente para localizar controles.
- O usuário pode desligar toda animação e todo som.
- A troca automática de horário não altera a legibilidade do texto.
- Os sons não são reproduzidos automaticamente sem uma ação do usuário quando o navegador bloquear autoplay.

---

# Fase 4 — Mascote e narrativa do salão

**Prioridade:** média  
**Objetivo:** criar vínculo emocional com o ambiente sem transformar o mascote em distração constante.

## Entregas

### 4.1 Mascote da biblioteca

Escolher uma espécie principal, preferencialmente gato ou coruja, para manter consistência visual.

Estados mínimos:

- dormindo quando o usuário fica inativo;
- observando quando o cursor se aproxima;
- comemorando ao subir de nível;
- reagindo ao abrir um livro de terror;
- escondendo-se durante uma transição sazonal;
- indicando um livro em andamento quando solicitado.

### 4.2 Personalidade e microtextos

- Mensagens curtas, acolhedoras e literárias.
- Nunca interromper o leitor durante uma página.
- Limitar notificações repetitivas.
- Permitir ocultar o mascote.

### 4.3 Missões narrativas

Criar missões que conectem ação e cenário:

- ilumine três livros esquecidos;
- conclua uma leitura para instalar um novo quadro;
- abra um livro de gênero diferente;
- visite a estante sombria durante o evento de Halloween.

## Critérios de conclusão

- O mascote não cobre livros, controles ou texto.
- Todas as reações podem ser ignoradas ou desativadas.
- As missões narrativas atualizam o progresso sem depender de cliques frágeis em elementos 3D.

---

# Fase 5 — Social, compartilhamento e retenção

**Prioridade:** média/experimental  
**Objetivo:** permitir que o usuário expresse sua jornada e crie motivos saudáveis para retornar.

## Entregas

### 5.1 Cartão compartilhável avançado

- Variações por tema: clássico, sombrio, minimalista e sazonal.
- Prévia antes de exportar.
- Código de compartilhamento conectado ao cartão.
- Link ou código deve mostrar apenas um resumo público autorizado.

### 5.2 Clubes de leitura

- Criar clubes por livro, gênero ou desafio.
- Mostrar meta coletiva e contribuição individual.
- Permitir comentários curtos e moderados.
- Não misturar progresso privado com ranking público sem consentimento.

### 5.3 Guildas ou círculos de leitores

- Grupos pequenos com identidade visual própria.
- Emblema e mural coletivo.
- Missões colaborativas, como concluir determinado número de páginas.
- Recompensas cosméticas para a sala, sem penalizar quem lê em ritmo diferente.

### 5.4 Sequências e retorno

- Lembretes suaves para retomar a leitura.
- Recompensa por voltar após uma pausa, evitando punições excessivas.
- Resumo de onde o usuário parou.
- Destaque para a próxima ação mais simples: “ler cinco páginas”, “retomar livro” ou “ver conquista”.

## Critérios de conclusão

- O usuário escolhe o que é público.
- Existe mecanismo para denunciar ou ocultar conteúdo social inadequado.
- A progressão não cria pressão excessiva nem pune pausas longas.
- O cartão compartilhado é compreensível para quem ainda não conhece o Continum.

---

# Fase 6 — Eventos sazonais e conteúdo contínuo

**Prioridade:** experimental  
**Objetivo:** manter a biblioteca renovada através de campanhas temporárias que reutilizam a mesma infraestrutura.

## Entregas

- Sistema de temas sazonais configurável:
  - Halloween;
  - Natal;
  - Festa Junina;
  - Carnaval;
  - aniversário do Continum.
- Cada evento pode alterar:
  - iluminação;
  - quadros;
  - partículas;
  - molduras dos livros;
  - mascote;
  - missões;
  - recompensas cosméticas.
- Criar uma agenda de eventos no produto.
- Permitir que o usuário veja o que muda antes de ativar o tema.
- Manter o conteúdo base acessível depois do encerramento do evento, quando houver impacto em progresso ou coleção.

## Critérios de conclusão

- Um evento novo pode ser configurado sem reescrever a cena inteira.
- O encerramento do evento não apaga conquistas ou itens já obtidos.
- A cena retorna a um estado visual estável ao trocar de tema.
- O tema sazonal não reduz a clareza dos controles principais.

---

## 3. Sequenciamento sugerido

### Release 1 — Biblioteca viva

Inclui Fases 0 e 1:

- estado unificado de leitura;
- livros com espessura variável;
- hover/toque;
- marcador;
- selo de concluído;
- primeiras capas por gênero;
- correção de âncoras e objetos flutuantes.

### Release 2 — Biblioteca do usuário

Inclui Fase 2:

- organização de prateleiras;
- correntes e cadeados;
- mural de conquistas;
- cartão de leitura inicial.

### Release 3 — Salão imersivo

Inclui Fases 3 e 4:

- modo vela;
- horário real;
- sons opcionais;
- transições de página;
- mascote;
- missões narrativas.

### Release 4 — Continum social

Inclui Fase 5:

- cartão avançado;
- clubes;
- guildas;
- desafios coletivos;
- retorno personalizado.

### Release 5 — Conteúdo contínuo

Inclui Fase 6:

- eventos configuráveis;
- campanhas sazonais;
- recompensas cosméticas;
- calendário de atividades.

---

## 4. Backlog inicial priorizado

| Ordem | Item | Impacto | Esforço | Fase |
|---:|---|---|---|---:|
| 1 | Unificar estado de progresso do livro | Muito alto | Médio | 0 |
| 2 | Corrigir âncoras e objetos flutuantes | Muito alto | Médio | 0 |
| 3 | Espessura proporcional às páginas | Alto | Baixo | 1 |
| 4 | Livro inclinado no hover/toque | Alto | Baixo | 1 |
| 5 | Marcador e selo de concluído | Alto | Médio | 1 |
| 6 | Capas visuais por gênero | Alto | Médio | 1 |
| 7 | Estante reordenável | Alto | Alto | 2 |
| 8 | Mural de conquistas 3D | Alto | Médio | 2 |
| 9 | Cartão compartilhável | Médio/alto | Médio | 2/5 |
| 10 | Modo vela/lanterna | Médio | Médio | 3 |
| 11 | Iluminação por horário | Médio | Baixo | 3 |
| 12 | Sons ambientes opcionais | Médio | Médio | 3 |
| 13 | Mascote reativo | Médio | Alto | 4 |
| 14 | Missões narrativas | Médio | Médio | 4 |
| 15 | Clubes de leitura | Alto | Alto | 5 |
| 16 | Guildas e desafios coletivos | Alto | Alto | 5 |
| 17 | Eventos sazonais configuráveis | Médio/alto | Alto | 6 |

---

## 5. Indicadores de sucesso

### Engajamento de leitura

- Aumento na taxa de retorno a livros em andamento.
- Aumento de livros iniciados e concluídos.
- Maior número de sessões de leitura por usuário.
- Maior quantidade de páginas lidas por sessão, sem queda de conclusão.

### Uso da estante 3D

- Cliques em livros a partir da cena 3D.
- Uso de zoom, rotação e filtros.
- Interações com conquistas e objetos decorativos.
- Percentual de usuários que personalizam ao menos uma prateleira.

### Qualidade da experiência

- Redução de cliques que não selecionam o objeto esperado.
- Redução de relatos de objetos flutuando, atravessando ou ficando atrás da estante.
- Tempo de carregamento da cena.
- Taxa de erros WebGL e falhas de carregamento do PDF.

### Acessibilidade e controle

- Uso do modo sem animações.
- Uso do modo de alto contraste.
- Uso do controle de som.
- Compatibilidade com teclado e telas menores.

---

## 6. Riscos e cuidados

### Excesso de estímulos

Uma biblioteca muito animada pode afastar quem quer apenas ler. Todas as microinterações devem ser curtas, discretas e desligáveis.

### Complexidade da cena 3D

Mais objetos, sombras e partículas aumentam o custo de renderização. Cada nova fase deve incluir uma versão simplificada para dispositivos fracos.

### Gamificação punitiva

Sequências quebradas, rankings e bloqueios não devem transformar a leitura em obrigação. Priorizar recompensas cosméticas e incentivos positivos.

### Persistência de estado

A estante visual e o leitor de PDF precisam usar o mesmo estado. Divergências entre “concluído” no leitor e “não lido” na cena reduzem a confiança no produto.

### Conteúdo social

Clubes e guildas exigem regras de privacidade, moderação e controle de exposição. O compartilhamento deve ser opt-in.

### Eventos temporários

Eventos sazonais não podem apagar progresso, esconder livros essenciais ou tornar impossível acessar recursos permanentes.

---

## 7. Definição de pronto para cada entrega

Uma funcionalidade só deve ser considerada pronta quando:

- funciona na cena 3D e na interface 2D correspondente;
- mantém o estado após atualizar a página;
- não cria objetos flutuantes, atravessados ou inacessíveis;
- funciona com mouse, toque e teclado quando aplicável;
- possui alternativa de acessibilidade para animação, som ou contraste;
- apresenta mensagens de erro compreensíveis;
- não bloqueia a abertura ou leitura de um livro;
- passa por validação em desktop e celular;
- possui uma forma clara de desligar ou desfazer a mudança quando necessário.

---

## 8. Resultado esperado ao final do roadmap

Ao final das fases, o Continum terá uma biblioteca que:

- visualiza o progresso de cada leitura;
- transforma livros concluídos em troféus permanentes;
- permite organizar e personalizar o salão;
- usa iluminação, som e clima para apoiar foco e atmosfera;
- cria conexão emocional através de um mascote;
- torna conquistas e missões visíveis no espaço;
- permite compartilhar a jornada com segurança;
- oferece clubes, guildas e campanhas sazonais sem perder o foco principal: ler.

A evolução recomendada é incremental. Primeiro, tornar o que já existe mais claro, consistente e tátil; depois, adicionar atmosfera; por fim, ampliar a camada social. Dessa forma, cada fase entrega valor isolado e prepara a próxima sem exigir uma reconstrução total do produto.
