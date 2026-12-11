# Empurrãozinho 1.2 — Matemática em aventura

Aplicativo PWA de estudo individual para o 6º ano. Inclui quatro capítulos (13 a 16), 26 missões, 107 conceitos, atividades progressivas, avaliações e vídeos locais.

## Executar

Requer Node.js 20 ou superior. `npm start` inicia a aplicação em `http://localhost:3000`. `npm test` executa os testes automatizados. Não é necessário instalar dependências.

## Publicação

Hospede o conteúdo integral de `public/` em uma hospedagem estática HTTPS, preservando todos os subdiretórios, ou publique a pasta `public` com GitHub Pages via Actions. Os vídeos MP4, as legendas, as fontes e as imagens devem acompanhar o código. O pacote ZIP contém todos esses arquivos. Não publique o ZIP sozinho como substituto da aplicação.

## Conta e progresso

O cadastro e o login utilizam Supabase Auth por e-mail e senha. Se a confirmação de e-mail estiver habilitada no projeto, o aluno deve confirmar e voltar ao aplicativo para entrar. A configuração existente de e-mails e redirecionamentos é compartilhada com outros aplicativos e não foi alterada. Antes de disponibilizar a estudantes, valide o fluxo real de cadastro, confirmação e login em dois aparelhos. Em computadores compartilhados, saia da conta após estudar.

O arquivo `public/data/cloud.js` usa somente a chave pública do projeto. A tabela `public.empurraozinho_progress` é exclusiva do aplicativo e tem RLS por `auth.uid()`, com políticas para leitura, escrita e exclusão de dados próprios. O SQL em `supabase/empurraozinho_progress.sql` já foi aplicado ao projeto existente; não execute novamente nele. O progresso é armazenado localmente por conta, sincronizado automaticamente e reconciliado em caso de alterações concorrentes. O primeiro login requer internet. A sincronização offline depende de uma sessão já salva e da conexão posterior. Em Ajustes, é possível migrar o progresso local de versões antigas, após confirmar que pertence à conta.

## Alterações 1.2

- Embaralhamento estável de alternativas por questão/tentativa, preservando os índices canônicos e os históricos.
- Avaliações com cobertura mais equilibrada; revisão de modelos de probabilidade; indicadores de desempenho recente separados do XP histórico.
- Treino adaptativo, quatro minijogos, relatório imprimível, melhorias de acessibilidade e ajustes responsivos.
- Cadastro obrigatório, cache local isolado por conta, sincronização automática com controle de revisão e opção manual de sincronização.

## Validação e limitações

18 testes automatizados passaram, incluindo reconciliação de tentativas, XP, rascunhos e distribuição das avaliações. O banco remoto confirmou RLS ativada, quatro políticas e nenhuma permissão anônima de leitura. O ambiente de execução bloqueou a navegação do Chromium; a experiência visual e a autenticação ponta a ponta em aparelhos reais ainda precisam de validação. Não foi alterada a configuração geral do projeto Supabase. A publicação integral depende do upload dos arquivos de mídia e código para o repositório.
