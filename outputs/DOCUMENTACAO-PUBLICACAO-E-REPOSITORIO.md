# Documentação de Publicação e Repositório

## Objetivo

Este documento resume como manter, publicar e distribuir o projeto atual. Uma eventual versão Steam deve ser criada separadamente e não altera esta aplicação.

## Requisitos

- Node.js 22.13 ou mais recente;
- npm;
- HTTPS para PWA em um domínio público;
- Docker opcional para hospedagem em contêiner.

## Preparar o repositório

1. Inclua código, `package-lock.json`, README, `docs/`, testes, workflow de CI e os três scripts reproduzíveis `work/*.mjs`.
2. Não publique `node_modules`, `dist`, arquivos temporários de `work`, logs, imagens baixadas para pesquisa ou áudios pessoais dentro do histórico normal do Git.
3. Use versões semânticas (`v0.1.0`, `v0.2.0`).
4. Anexe notas, screenshots e, se necessário, um export estático na página de Release do repositório.
5. Informe a data-limite dos dados e se cada alteração é oficial, estimada ou manual.

## Validar antes de publicar

```bash
npm ci
npm run lint
npm test
```

Teste manualmente os dois idiomas, modos simples/avançado, botões x1/x10/x50/x100/x200, autoaposta do saldo em lotes de 10, reinvestimento, Monte Carlo, reset, JSON, CSV, áudio local e cards de veículos.

## Publicar na web

```bash
npm ci
npm run build
SITE_URL=https://seu-dominio.example npm run start
```

O servidor usa `PORT` ou a porta 3000. Em produção, coloque-o atrás de HTTPS. O projeto contém `.openai/hosting.json`; quando a publicação for solicitada no Codex, ele pode usar o fluxo Sites. Um build local não publica nada automaticamente.

## Docker

```bash
docker build -t sl-crate-simulator .
docker run --rm -p 3000:3000 -e SITE_URL=http://localhost:3000 sl-crate-simulator
```

O contêiner pode ser hospedado em VPS ou serviço compatível. Verifique preços e limites atuais do provedor antes de escolher.

## Escopo da distribuição

Esta edição é somente web/PWA. Ela não contém Electron, instalador ou executável portable. Uma possível edição desktop/Steam deve nascer em outra branch ou repositório e passar por revisão de direitos independente.

## Privacidade e direitos

Configurações/resultados ficam no localStorage; áudios pessoais ficam no IndexedDB. Imagens externas e links de fontes acessam domínios de terceiros. Uma publicação pública deve possuir aviso de privacidade e revisar permissões de imagens, nomes, marcas e sons.

O repositório não redistribui memes protegidos. Importações pessoais não devem entrar em releases. Valores GJN são estimativas editáveis, não cotações ao vivo.

## Planejamento separado para Steam

Não modifique esta versão. Crie outra branch/repositório e passe por um portão jurídico independente:

1. obter autorização escrita da Gaijin ou substituir nomes/artes por identidade original;
2. remover todo áudio não licenciado;
3. criar nome, ícone, política de privacidade, EULA e suporte próprios;
4. declarar conteúdo visual pré-gerado por IA, se ele for distribuído ou usado na loja;
5. deixar explícito que não há aposta com dinheiro real nem integração de conta;
6. pagar o Steam Direct somente depois de resolver direitos e responsabilidade de manutenção;
7. testar numa branch privada da Steam e submeter página/build para análise.

Referências atuais:

- https://partner.steamgames.com/doc/gettingstarted/appfee
- https://partner.steamgames.com/doc/store/review_process
- https://partner.steamgames.com/doc/gettingstarted/contentsurvey
- https://legal.gaijin.net/contentrules

## Perfis do criador

- YouTube: https://www.youtube.com/@OpFor473
- TikTok: https://www.tiktok.com/@opfor197
- GitHub: https://github.com/ozzyrb1997-pixel
