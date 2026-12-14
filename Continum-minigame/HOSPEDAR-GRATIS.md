# Como publicar o Continum gratuitamente e compartilhar a URL

**Verificado em 20/10/2026.** Esta cópia é um site estático HTML/CSS/JavaScript, então pode ser servida em uma URL pública por Cloudflare Pages ou Render Static Sites sem deixar seu computador ligado.

## Recomendação: Cloudflare Pages

O fluxo abaixo publica a cópia extraída do ZIP em um endereço `*.pages.dev`. O Cloudflare Pages oferece deploy via GitHub; repositórios públicos e privados são aceitos. A documentação informa, no plano gratuito, até 500 builds por mês, 20.000 arquivos por site e 25 MiB por arquivo. Os nove PDFs deste pacote ficam junto com o site.

### 1. Subir a cópia ao GitHub

1. Baixe e extraia o ZIP. Abra a pasta `Continum-minigame` no VS Code.
2. No GitHub, crie **um repositório novo** para esta versão (por exemplo, `continum-publicado`). Usar um repositório separado evita substituir sem querer o código associado ao site antigo no Render.
3. No VS Code, abra **Source Control/Controle do Código-Fonte** (ícone de ramificação). Escolha **Initialize Repository/Inicializar Repositório**, depois **Stage All/Preparar Tudo**.
4. Escreva a mensagem `Publica Continum atualizado`, selecione **Commit** e então **Publish Branch/Publicar Ramificação**. Entre na sua conta GitHub quando o VS Code pedir. Escolha a visibilidade do repositório; deixar privado evita expor o código-fonte, mas não torna privada a página publicada.
5. No GitHub, abra o repositório e confirme que `index.html`, `style.css`, `app.js`, `library3d.js`, `terror3d.js` e as pastas `livros/` e `vendor/` aparecem na raiz. Não envie o ZIP como único arquivo.

### 2. Conectar GitHub e fazer deploy

1. Crie/acesse sua conta em [Cloudflare](https://dash.cloudflare.com/).
2. No painel, abra **Workers & Pages → Create application → Pages → Connect to Git** e autorize o acesso ao repositório que acabou de publicar.
3. Selecione `continum-publicado` (ou o nome escolhido) e clique em **Begin setup**.
4. Configure a branch de produção como `main`. Como o Continum não precisa de um framework ou etapa de compilação, use **Build command: `exit 0`** e **Build output directory: `.`** (a pasta raiz do repositório, onde está o `index.html`).
5. Clique em **Save and Deploy**. Ao concluir, o painel mostrará a URL `https://<nome-do-projeto>.pages.dev`.
6. Abra essa URL no seu computador e envie **a mesma URL** ao seu amigo. Depois, qualquer commit na branch `main` gera novo deploy automaticamente.

Se a página mostrar 404, verifique se `index.html` está diretamente na raiz publicada — e não uma pasta acima/abaixo do diretório de saída.

## Alternativa: Render Static Site

O Render também oferece **Static Sites** sem custo, com CDN e deploy automático do Git. No painel do Render escolha **New → Static Site**, conecte o repositório e deixe o diretório de publicação apontar para a pasta que contém `index.html`; não é necessário iniciar `iniciar_continum.py` no servidor estático. A cota gratuita compartilhada do Render inclui limites mensais de transferência e de minutos de build, que podem suspender novos deploys ou serviços se forem excedidos.

Atenção: o serviço antigo `continum-rhtl.onrender.com` pode ser do tipo **Web Service**, não Static Site. Um Web Service gratuito do Render entra em suspensão após 15 minutos sem tráfego e pode levar cerca de um minuto para voltar; dados gravados no disco local desse serviço também se perdem ao reiniciar, dormir ou fazer deploy. Confira **Dashboard → serviço → Settings** antes de substituir o código. Criar um Static Site separado reduz o risco para o endereço atual.

## O que compartilhar — e o que não fica compartilhado ainda

A URL hospedada funciona em outros computadores, mesmo com o seu desligado. Porém, no código atual, o progresso, nome, metas, distintivos, notas, marcadores, citações e livros importados são guardados **no próprio navegador/dispositivo**. Portanto, seu amigo verá a mesma página, mas terá progresso separado do seu. A hospedagem gratuita, por si só, não cria contas, sincronização ou um clube de leitura.

Para ativar as ideias **1 (conta e sincronização)** e **8 (clubes com metas e comentários)**, falta conectar e configurar uma base de dados com autenticação. Duas opções gratuitas consultadas:

| Serviço | Cota gratuita relevante | Observação |
| --- | --- | --- |
| **Supabase** | 500 MB de banco, 50 mil usuários ativos por mês e 5 GB de tráfego de saída; até dois projetos ativos no plano Free | Projeto Free pode pausar depois de uma semana de inatividade; o plano Free não inclui backups automáticos. É a opção que recomendo para este app por oferecer Postgres, login e regras por linha (RLS). |
| **Firebase Spark** | Authentication: até 50 mil usuários ativos/mês para os demais métodos de login; Firestore: 1 GiB, 50 mil leituras/dia e 20 mil gravações/dia; hospedagem Spark: 10 GB armazenados e 360 MB/dia de transferência | Os limites são diários e podem mudar; o Spark não exige método de pagamento. Para clubes, as regras do Firestore precisam conferir a identidade e a associação ao grupo. |

As cotas são para começar/testar e podem ser alteradas pelos provedores. Confira as páginas oficiais antes de cadastrar usuários reais. A opção Supabase é apenas uma recomendação; não há projeto, chave ou conexão configurados neste ZIP.

### Segurança necessária antes de publicar login ou clube

- Ative autenticação e regras de acesso **por usuário**: cada pessoa só pode ver/alterar seu próprio perfil, progresso, notas, marcadores e citações.
- Nos grupos, somente membros autorizados podem ler ou escrever comentários do clube. Não use regra “qualquer pessoa pode ler e gravar”.
- Com Supabase, habilite RLS em toda tabela exposta, conceda apenas permissões necessárias e teste políticas `SELECT/INSERT/UPDATE/DELETE`. O `service_role` ignora RLS: **nunca** o coloque no JavaScript do navegador, no ZIP ou no GitHub. A chave publicável/anon é destinada ao cliente, mas só é segura com autenticação e políticas RLS corretas.
- No Firebase, publique regras Firestore que validem `request.auth` e o `userId`/grupo em cada caminho, e teste-as no simulador. Uma regra `allow read, write: if true` expõe o banco inteiro.
- Não guarde senhas de usuários em `localStorage`; a autenticação deve ser feita pelo provedor. Não inclua chaves administrativas, tokens de deploy ou segredos em arquivos públicos.
- O navegador do amigo não recebe seu progresso automaticamente só por usar a URL. Isso só ocorre depois de existir uma conta e de os dados terem sido gravados no banco online.

## Referências oficiais

1. [Cloudflare Pages: integração Git](https://developers.cloudflare.com/pages/get-started/git-integration/) — GitHub/GitLab e deploy automático.
2. [Cloudflare Pages: HTML estático](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/) — comando e pasta de saída para site sem framework.
3. [Cloudflare Pages: limites do plano gratuito](https://developers.cloudflare.com/pages/platform/limits/) — builds, arquivos e tamanho máximo por arquivo.
4. [Render: deploy gratuito](https://render.com/docs/free) e [preços](https://render.com/pricing) — serviços estáticos e limitações de Web Services gratuitos.
5. [Supabase: preços e cotas](https://supabase.com/pricing) e [Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security).
6. [Firebase: preços](https://firebase.google.com/pricing) e [regras de segurança do Firestore](https://firebase.google.com/docs/firestore/security/get-started).
