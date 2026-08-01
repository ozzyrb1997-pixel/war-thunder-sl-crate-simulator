# Prompt consolidado - Simulador de Caixas SL

Crie uma aplicacao web local e PWA que simule as caixas sazonais compraveis com Silver Lions do War Thunder. Entregue uma ferramenta funcional, utilizavel na primeira tela, com visual de abertura inspirado na experiencia do jogo e analise estatistica rigorosa. O projeto deve deixar claro que e comunitario, nao oficial, sem conexao com contas e sem apostas com dinheiro real. Nao inclua Electron, instalador ou executavel portable nesta edicao.

## 1. Pesquisa e integridade dos dados

Antes de implementar ou atualizar, pesquise na web usando fontes primarias oficiais da Gaijin/War Thunder e, somente quando as odds oficiais nao existirem, amostras historicas confiaveis da comunidade.

Classifique cada dado em tres niveis visiveis:

- **Oficial/confirmado:** evento, custo da caixa/chave, pool listado, regras especiais, imagens publicas, pais, tipo, rank, BR e status premium do veiculo.
- **Estimado pela comunidade:** probabilidades gerais obtidas de amostras com fonte, data e tamanho informados.
- **Manual/editavel:** peso interno, raridade operacional, valor GJN, conversao GJN/SL e qualquer hipotese do modelo.

Nunca apresente como oficial uma probabilidade que a Gaijin nao publicou. Separe chances especiais oficialmente declaradas, como aproximadamente `0,001%` para certos itens, da chance geral estimada da categoria veiculo.

## 2. Eventos e pools

- Permita selecionar cada caixa sazonal compravel com SL desde o primeiro evento encontrado ate a data atual da pesquisa.
- Nao misture trofeus obtidos somente por missao com caixas que consomem saldo de SL.
- Inclua todos os itens listados, em todas as raridades/categorias: veiculos, camuflagens, decals, decoracoes, icones, molduras, fundos, telas de carregamento, bandeiras/trofeus, boosters, backups, wagers/orders e premios de SL.
- Guarde a pagina-fonte de cada evento/item quando disponivel.
- Crie geradores de dados reproduziveis e revise manualmente o diff depois de cada atualizacao.

## 3. Imagens e fichas de veiculos

- Use, quando permitido e tecnicamente possivel, URLs publicas oficiais do War Thunder/Wiki para a arte real de cada veiculo/item.
- Use arte oficial generica da categoria como fallback quando um item antigo nao tiver imagem individual publica; nunca deixe um premio ganho como bloco vazio sem explicacao.
- Nao extraia nem redistribua arquivos internos do cliente do jogo.
- Para todo veiculo obtido, mostre uma ficha ao passar o mouse ou focar pelo teclado, inspirada no card do War Thunder, com imagem, pais, funcao/tipo, rank, premium/esquadrao/padrao, BR AB/RB/SB, valor GJN configurado, equivalente em SL, link da Wiki e link do Gaijin Market.
- Trate valor GJN como estimativa editavel, nao cotacao ao vivo. O Market varia por oferta/demanda e pode exigir sessao autenticada.
- Diferencie veiculo entregue diretamente na conta de cupom negociavel.

## 4. Visual e experiencia

- Construa o simulador real na primeira tela, nao uma landing page.
- Use paleta saturada com base preta, azul eletrico e ciano, com verde/vermelho para resultado e dourado reservado a raridades altas.
- Crie roleta/reel horizontal realista com itens reais do pool, preenchimento ponderado pelas chances configuradas, desaceleracao, marcador central, premio verdadeiro alinhado ao marcador, sons mecanicos, luzes e estados de raridade. Revele o ultimo drop somente ao terminar a animacao e respeite `prefers-reduced-motion`, sem copiar a interface ou arquivos internos literalmente.
- Use um hangar preto/azul eletrico com um IS-7 sovietico como veiculo de destaque visual e remova referencias visuais ao Oplot-M.
- No grafico de probabilidades, mostre todas as categorias configuradas em uma legenda rolavel e use exatamente a mesma cor para a categoria na legenda e no donut.
- Mantenha separadas e claramente rotuladas duas areas:
  - **Ultimo drop:** item realmente sorteado.
  - **Premio maximo:** item de maior valor equivalente no pool, destacado permanentemente como um jackpot possivel.
- Garanta responsividade, contraste, foco de teclado, ausência de sobreposicoes e texto que caiba nos controles.
- Use icones conhecidos nos botoes. Todo botao deve ter tooltip/descricao, `title` e nome acessivel explicando sua acao.

## 5. Modos simples e avancado

Crie um seletor persistente entre:

- **Modo simples/noob-friendly:** evento, idioma, som, saldo, quantidade, custos, autoaposta, abertura, premio maximo, ultimo drop, resumo e veiculos ganhos.
- **Modo avancado/completo:** tudo do simples mais Monte Carlo, editores, catalogo integral, historico, fontes, importacao/exportacao e audio pessoal.

Os dois modos devem usar o mesmo motor e o mesmo estado. Alternar a visualizacao nunca pode apagar dados, alterar probabilidades ou criar resultados diferentes por causa do modo escolhido.

## 6. Entradas e configuracoes

Permita editar:

- saldo inicial/total em SL;
- custo da caixa;
- custo da chave;
- numero de aberturas manuais;
- numero de sessoes Monte Carlo;
- evento/pool;
- chances por categoria;
- todos os itens/veiculos, pesos, raridade, cupom/direto e valores GJN;
- taxa de conversao GJN para SL equivalente;
- reinvestimento de premios em SL;
- som, reacoes, idioma PT-BR/EN e modo de visualizacao. Use ingles como idioma padrao de instalacoes novas e do reset completo, preservando PT-BR como traducao selecionavel integral.

Inclua dois resets descritos claramente:

- **Restaurar preset:** somente evento/pool/custos selecionados.
- **Padroes do app:** configuracoes, filtros, resultados, historico e audios pessoais completos.

## 7. Autoaposta em lotes de 10

Inclua opcao para informar um saldo total e apostar automaticamente de 10 em 10 caixas ate o saldo nao pagar outra abertura.

- Execute lotes completos de 10 quando possivel.
- Ao final, abra o restante que ainda puder ser pago, mesmo que seja menor que 10.
- Se o reinvestimento de SL estiver ativo, premios em SL retornam ao saldo e podem financiar novos lotes.
- Imponha um limite de seguranca local para impedir loops longos/travamentos e explique quando ele for atingido.
- Inclua botoes de abertura rapida `x1`, `x10`, `x50`, `x100` e `x200`. O ultimo multiplicador acionado deve permanecer destacado visualmente. Quantidades acima de 10 devem ser processadas em lotes automaticos de 10 e consolidadas em uma sessao.

## 8. Motor e resultados

- Simule uma sessao unica.
- Simule muitas sessoes por Monte Carlo.
- Normalize pesos para sorteio se as chances editadas nao totalizarem 100%, mas avise o usuario.
- Mostre historico com tentativa, lote, categoria, item, raridade, gasto, retorno, saldo e cupom/direto.
- Mostre caixas abertas, gasto, retorno SL, retorno GJN, equivalente SL, liquido, veiculos e raros.
- Mostre distribuicao por categoria/item e distribuicao do resultado liquido.
- Calcule chance configurada/simulada de ao menos um veiculo, ao menos um raro e lucro equivalente.
- Deixe explicito que Monte Carlo mede o modelo configurado e nao revela as odds privadas do servidor.

## 9. Audio

- Gere localmente efeitos sinteticos de slot machine, sem depender de arquivos externos.
- Mantenha vozes internas/sintetizadas desativadas. Permita somente clipes pessoais opcionais para prejuizo, item fraco, veiculo valioso e jackpot.
- Permita importar arquivos pessoais de audio para cada idioma/momento e armazene-os somente no IndexedDB do navegador.
- Nao incorpore audios pessoais em JSON ou publicacoes.
- Nao distribua clipes de memes protegidos sem licenca, mesmo que o usuario possa importar legalmente sua propria copia para uso local.
- Inclua controles separados para efeitos e reacoes.

## 10. Persistencia e arquivos

- Salve automaticamente estado e resultados no navegador.
- Exporte/importa configuracoes, pool e resultados em JSON com validacao.
- Exporte historico em CSV.
- Reidrate imagens/fichas oficiais depois de importar um arquivo antigo.
- Nunca exporte os binarios dos audios pessoais.

## 11. Web, PWA e portabilidade

- Adicione manifest, service worker, metadados e botao de instalacao PWA.
- Inclua um botao `Preparar offline` que armazene o shell da PWA e as artes do evento selecionado, informe arquivos salvos/falhos e sirva as imagens preparadas sem conexao.
- Mantenha esta edicao somente web, executavel localmente por Node.js e instalavel pelo navegador como PWA.
- Nao adicione Electron, scripts de empacotamento desktop, instalador ou executavel portable.

## 12. Documentacao e repositorio

Entregue:

- README completo com inicio rapido, modos, dados, eventos, fontes, PWA, estrutura e publicacao;
- guia detalhado e simplificado PT-BR;
- guia detalhado e simplificado EN;
- guia visual passo a passo em ingles, com capturas reais e atualizadas da interface para os fluxos principais;
- metodologia oficial/estimada/manual;
- documentacao de hospedagem Node, PWA, Docker e release de repositorio;
- `AGENTS.md` para manutencao pelo Codex;
- `CONTRIBUTING.md`, `SECURITY.md`, `LICENSE`, `CHANGELOG.md` e CI;
- Dockerfile para plataformas de conteiner;
- prompt consolidado atualizado;
- checklist de validacao e limitacoes.

Inclua os perfis do criador no rodape e na documentacao, identificados sem sugerir afiliacao oficial:

- YouTube: https://www.youtube.com/@OpFor473
- TikTok: https://www.tiktok.com/@opfor197
- GitHub: https://github.com/ozzyrb1997-pixel

## 13. Publicacao web

- Deixe o projeto gerenciavel no Codex e pronto para futura publicacao web.
- Use, quando disponiveis, os plugins Browser para QA visual, Sites para hospedagem, GitHub para repositorio/releases e Figma para handoff visual, sem criar dependencia deles no app em producao.
- Use URL canonica configuravel por ambiente.
- Nao publique automaticamente sem pedido explicito.
- Documente privacidade: localStorage para estado, IndexedDB para audio e requisicoes externas para imagens/fontes.
- Revise direitos de imagens, marcas e audios antes de uma publicacao comercial.

## 14. Planejamento separado para Steam

Nao altere esta aplicacao para Steam. Crie somente um documento de planejamento para uma versao futura separada, em outra branch/repositorio e com identidade propria.

O plano deve cobrir:

- permissao escrita da Gaijin ou substituicao de nomes/artes por conteudo original licenciado;
- remocao de audio nao licenciado;
- nome, icone, EULA, privacidade, suporte e identidade independentes;
- declaracao de conteudo visual pre-gerado por IA, se distribuido/usado na loja;
- descricao clara de que nao existe dinheiro real, deposito, saque ou conta conectada;
- Steam Direct, content survey, revisao de pagina/build, assinatura e branch privada de testes.

Deixe claro que aprovacao da Valve nao substitui permissao da Gaijin e que nenhuma decisao desse plano deve ser aplicada ao projeto atual automaticamente.

## 15. Validacao final

Antes de concluir:

1. Revise todas as solicitacoes acumuladas e procure incompatibilidades.
2. Garanta que simples/avancado, oficial/estimado, drop real/premio maximo, direto/cupom e audio local/publicado nao estejam misturados.
3. Rode lint, build e testes automatizados.
4. Verifique PT-BR/EN, tooltips, reset, x1/x10/x50/x100/x200, autoaposta, Monte Carlo, JSON/CSV, cards, imagens, PWA e responsividade.
5. Entregue um resumo curto com os arquivos, comandos, testes executados, limitacoes de dados e limitacoes de direitos.
