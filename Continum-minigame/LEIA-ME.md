# Continum — minigame de leitura

Esta pasta é uma cópia **editável e independente** do site Continum. Ela não altera automaticamente o endereço público no Render nem o repositório do GitHub; para publicar, siga o [guia de hospedagem gratuita](HOSPEDAR-GRATIS.md).

## Como abrir no VS Code

1. Baixe e extraia o ZIP desta versão. Não abra os arquivos dentro do ZIP.
2. No VS Code, use **Arquivo → Abrir Pasta…** e selecione a pasta `Continum-minigame` extraída.
3. Escolha **Terminal → Novo Terminal**.
4. Execute:

   ```bash
   python3 iniciar_continum.py
   ```

5. Abra `http://127.0.0.1:8000/` se o navegador não abrir automaticamente. Mantenha o terminal aberto enquanto usa o site; encerre com **Ctrl+C**.

Se estiver no Windows, tente `py iniciar_continum.py` ou `python iniciar_continum.py`. Se a porta 8000 estiver ocupada, no Linux/macOS use `PORT=8001 python3 iniciar_continum.py`; no PowerShell use `$env:PORT=8001; py iniciar_continum.py` e depois acesse `http://127.0.0.1:8001/`.

**Use o servidor local; não abra `index.html` com duplo clique.** O servidor permite que o leitor carregue os PDFs e o worker do PDF.js.

## Recursos desta cópia

- **Biblioteca em página separada**, com três estantes 3D, livros clicáveis, giro e zoom, nove livros completos em PDF e arquivos locais do Three.js e PDF.js.
- **Animação de abertura do livro:** ao clicar em qualquer livro (estantes 2D, biblioteca 3D, estante sombria ou listas), ele sai do lugar, vai para a frente em 1 segundo, o fundo escurece e a capa abre devagar antes do painel do livro aparecer. Clique na tela ou aperte Esc para pular. Os tempos ficam no topo de `book-animation.js`.
- **Estante sombria 3D independente**, acessada pela abóbora na página inicial, com livros de suspense/terror em lombadas clicáveis e um painel de oito medalhões tridimensionais que acendem conforme as conquistas temáticas de Halloween. Uma lista de livros logo abaixo também funciona caso o navegador não ofereça WebGL.
- **Progresso do jogo:** cada página nova dá 10 LT; a cada 100 LT sobe um nível; os passes liberam livros especiais nos marcos de cinco níveis.
- **Metas diárias e semanais configuráveis**, com barra de progresso e resumo do que falta para completar.
- **Missões periódicas de compreensão:** quando há texto legível, a pergunta apresenta um acontecimento retirado das páginas anteriores do livro e pede que o leitor o reconheça. Os distratores não são trechos daquelas páginas. PDFs digitalizados sem texto selecionável podem limitar a pergunta.
- **Marcadores de página e retomada:** avance/volte no leitor, salve páginas favoritas como marcadores e retorne a elas durante a sessão; a última página de cada livro fica registrada para retomar a leitura.
- **Citações salvas:** o botão do leitor guarda o texto extraído da página atual no caderno da página inicial; é possível remover citações. Em PDF, a citação corresponde ao texto extraído pelo PDF.js, não é uma seleção visual de um trecho.
- **Estatísticas:** páginas lidas nos últimos sete dias e no mês, livros concluídos, gênero mais lido e tempo de leitura acumulado.
- **Oito distintivos de Halloween:** leitura inicial, leitura noturna, estante sombria, conclusão dos contos, missões, sequência, páginas lidas e marcadores. O progresso dos distintivos é local.
- **Calendário sazonal:** além de Halloween, o cenário recebe ícones, cores e adornos 3D para Natal, Festa Junina e Carnaval quando essas datas forem as próximas no calendário.
- **Acessibilidade:** controles de tamanho geral do texto, alto contraste, modo noturno e leitura em voz alta da página aberta (dependente do suporte de voz do navegador).
- **Outros recursos:** calendário semanal, favoritos, recomendações do catálogo, pesquisa, filtros, notas e cadastro local de PDFs.

## Dados e sincronização

Esta versão salva nome, progresso, metas, favoritos, marcadores, citações e distintivos no `localStorage` do navegador e mantém PDFs importados no IndexedDB. **Isso não cria contas nem sincroniza dados entre computadores.** Se você e seu amigo abrirem a mesma página pública, ambos veem o site, mas cada navegador tem progresso próprio.

Contas/sincronização (ideia 1) e clubes compartilhados com metas e comentários (ideia 8) ainda precisam de um backend real e de uma escolha de provedor. O arquivo [HOSPEDAR-GRATIS.md](HOSPEDAR-GRATIS.md) compara opções sem custo e explica as regras de segurança necessárias. Não há login nem clube compartilhado funcionando nesta versão; não use nomes ou notas privados como se estivessem em uma conta protegida.

## Arquivos principais

- `index.html`: conteúdo, navegação e estrutura das páginas.
- `style.css`: visual, temas, gráficos, responsividade e acessibilidade.
- `app.js`: LT, estado local, metas, missões, marcadores, citações, estatísticas e badges.
- `library3d.js`: biblioteca 3D principal.
- `terror3d.js`: estante 3D temática e medalhões de Halloween.
- `livros/`: nove PDFs incluídos; fontes e créditos estão em `fontes/` e `CREDITOS-PDFS.md`.
- `vendor/`: dependências Three.js e PDF.js com os respectivos arquivos de licença.

## Fontes dos livros

Os textos integrais foram obtidos das páginas oficiais do Project Gutenberg listadas em [CREDITOS-PDFS.md](CREDITOS-PDFS.md). Os PDFs foram montados a partir dos arquivos de texto UTF-8 para serem pesquisáveis e lidos no site; não são digitalizações de uma edição impressa específica e podem ter paginação diferente.
