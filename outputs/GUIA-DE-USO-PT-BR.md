# Guia de Uso - Simulador de Caixas SL

Este guia ensina desde a primeira abertura até as funções avançadas. A ferramenta é um simulador local: ela não acessa sua conta, não gasta Silver Lions reais e não prevê resultados do servidor do War Thunder.

## 1. Abrir a versão web

Esta edição é somente web/PWA. Para executar o projeto localmente, instale Node.js 22.13 ou superior e, na pasta do projeto, rode:

```bash
npm ci
npm run dev
```

Abra `http://localhost:3000`. Para usar como aplicativo, clique em **Instalar** na barra de controles. Se o navegador não mostrar a janela, abra o menu do Chrome/Edge e escolha **Instalar este site como aplicativo**. Não existe instalador ou executável portable nesta edição.

### Preparar para uso sem internet

1. Conectado à internet, selecione o evento que deseja usar.
2. Clique em **Preparar offline**.
3. Aguarde a mensagem informar quantos arquivos foram salvos.
4. Repita para cada evento cujas artes você queira consultar offline.

O motor, os pools e as configurações já fazem parte da aplicação. O preparo adicional baixa as artes oficiais externas do evento atual. Alguns servidores podem recusar o armazenamento de uma imagem; o app informa essas falhas e mantém o fallback da categoria quando possível.

## 2. Começo rápido em dois minutos

1. No topo, selecione **Visualização: Simples**.
2. Escolha o idioma **PT-BR** ou **EN**.
3. Escolha uma temporada/caixa no seletor **Evento**.
4. Informe o **Saldo inicial** em SL.
5. Escolha `x1`, `x10`, `x50`, `x100` ou `x200` no console, ou informe um número personalizado em **Aberturas**.
6. Clique no multiplicador desejado ou em **Simular sessão**.
7. Veja o item sorteado na roleta, o resumo financeiro e os veículos obtidos.

Passe o mouse sobre qualquer botão para ler uma descrição curta do que ele faz.

## 3. Modo simples e modo avançado

Os dois modos usam o mesmo motor de sorteio e os mesmos dados salvos.

### Simples

Mostra somente o necessário para jogar com o simulador:

- evento;
- saldo e número de aberturas;
- custos;
- modo automático em lotes de 10;
- roleta e último resultado;
- prêmio máximo possível do pool;
- resumo de gasto, retorno e veículos.

### Avançado

Acrescenta:

- Monte Carlo com muitas sessões;
- probabilidades e valores editáveis;
- catálogo completo de itens;
- histórico abertura por abertura;
- importação/exportação;
- fontes e gerenciador de áudios pessoais.

Você pode alternar entre os modos sem perder configurações ou resultados.

## 4. Selecionar um evento

O seletor contém 17 caixas sazonais compráveis com SL, de 2022 até 1º de agosto de 2026. Ao trocar de evento, o aplicativo carrega:

- custo de caixa e chave;
- lista oficial disponível de recompensas;
- regras especiais publicadas;
- modelo inicial de probabilidades estimadas;
- veículos e valores GJN configurados.

Troféus obtidos apenas por missão não entram na lista, pois não consomem o saldo simulado.

## 5. Saldo, custo e quantidade

**Saldo inicial:** total de Silver Lions disponível para a sessão.

**Custo da caixa:** preço de uma caixa.

**Custo da chave:** custo adicional por abertura, se houver.

**Custo por abertura:** caixa + chave.

**Aberturas:** quantidade usada numa sessão manual.

**Abertura rápida:** os botões `x1`, `x10`, `x50`, `x100` e `x200` abrem exatamente aquela quantidade. O botão usado por último permanece azul para indicar a seleção. Valores acima de 10 são processados automaticamente em lotes de 10 e aparecem como uma única sessão consolidada.

Se o saldo não pagar todas as aberturas pedidas, a sessão para quando não puder pagar a próxima.

## 6. Apostar automaticamente de 10 em 10

Ative **Auto-apostar saldo inteiro em lotes de 10 caixas**.

O simulador fará blocos de 10 aberturas enquanto houver saldo. Quando restar dinheiro para menos de 10, ele abre a quantidade restante que ainda puder ser paga. A sessão termina quando o saldo não paga outra abertura.

Se **Manter recompensas em SL no saldo** estiver ligado, prêmios em SL retornam ao saldo e podem permitir novas rodadas. Por isso, a quantidade final de aberturas pode ser maior que `saldo inicial / custo`.

Existe um limite de segurança local para impedir que uma combinação de reinvestimento e muitos prêmios trave o navegador.

## 7. Entender a abertura visual

### Último drop

É o item realmente sorteado na abertura mais recente. A roleta é preenchida com itens reais do pool conforme os pesos configurados, desacelera e alinha esse prêmio ao marcador central antes de revelá-lo. Raridades têm cores próprias e resultados raros ou valiosos recebem uma animação especial.

No painel **Probabilidades**, a lista rolável inclui todas as categorias. Cada marcador usa exatamente a mesma cor da fatia correspondente no gráfico circular.

### Prêmio máximo

É o item de maior valor equivalente no pool selecionado. Ele fica destacado permanentemente ao lado da roleta para mostrar o melhor prêmio possível daquela caixa.

O prêmio máximo não significa que ele foi sorteado. O resultado real sempre é o **Último drop**.

## 8. Fichas dos veículos

Quando um veículo for obtido, passe o mouse sobre o card ou navegue até ele pelo teclado. A ficha mostra:

- imagem oficial da Wiki;
- país e tipo do veículo;
- rank;
- status premium, de esquadrão ou padrão;
- BR nos modos Arcade, Realista e Simulador;
- valor GJN configurado;
- equivalente em SL;
- link da Wiki e link do Gaijin Market.

Os dados fixos vêm das listas oficiais da Wiki. O valor GJN é uma estimativa editável, não uma cotação ao vivo. Um veículo recebido diretamente na conta pode não ser negociável e, nesse caso, não deve ser tratado como cupom de mercado.

## 9. Ler o resumo da sessão

**Caixas abertas:** número concluído.

**Gasto total:** custo de todas as aberturas.

**Retorno em SL:** SL recebido diretamente.

**Retorno em GJN:** soma dos valores configurados para itens negociáveis.

**Retorno equivalente:** converte GJN para SL usando a taxa configurada e soma ao retorno em SL.

**Resultado líquido:** retorno equivalente menos o gasto.

**Veículos/raros:** quantidade obtida na sessão.

Esses números servem para comparar cenários. GJN e SL não são livremente equivalentes no jogo real.

## 10. Monte Carlo

No modo avançado, informe o número de sessões e clique em **Executar Monte Carlo**.

O aplicativo repete o cenário muitas vezes e mostra:

- resultado médio e mediano;
- faixas de lucro/prejuízo;
- distribuição dos resultados;
- chance simulada de obter ao menos um veículo;
- chance simulada de obter ao menos um veículo raro;
- chance de lucro equivalente.

Monte Carlo mede o modelo configurado. Ele não descobre sozinho as probabilidades secretas do jogo.

## 11. Editar probabilidades e pools

No modo avançado, use as abas:

**Probabilidades:** chance de cada categoria e retorno em SL.

**Veículos e GJN:** peso relativo, valor, raridade e possibilidade de cupom.

**Itens:** catálogo integral da temporada, raridade, peso, valor e URL de arte.

**Áudio:** reações pessoais por idioma e tipo de resultado.

**Fontes:** páginas oficiais e amostras comunitárias usadas.

Dados confirmados, estimados e manuais aparecem com identificações diferentes. Caso as chances não totalizem 100%, o motor as normaliza para o sorteio, mas você deve revisar a configuração antes de interpretar resultados.

## 12. Sons e reações

**Som:** liga/desliga os efeitos sintetizados da roleta.

**Reações de áudio:** vem desativada por padrão e controla somente clipes pessoais importados. As vozes sintetizadas internas foram bloqueadas.

Na aba **Áudio**, escolha arquivos para quatro momentos:

- prejuízo;
- item fraco;
- veículo valioso;
- jackpot.

Os arquivos importados ficam somente no IndexedDB deste navegador/perfil. Eles não são enviados a servidor, incorporados ao JSON ou adicionados às versões publicadas. Use apenas arquivos que você tenha direito de usar, especialmente antes de publicar o app.

## 13. Salvar, transferir e exportar

**Exportar JSON:** salva evento, configurações, pool editado e resultados.

**Importar JSON:** restaura um arquivo exportado anteriormente.

**Exportar CSV:** cria uma planilha com o histórico da última sessão única.

O aplicativo também salva automaticamente o estado no navegador local. Áudios pessoais não fazem parte do JSON.

## 14. Resetar corretamente

**Restaurar preset:** restaura apenas o evento/pool atualmente selecionado.

**Padrões do app:** apaga personalizações, resultados, histórico e áudios pessoais do simulador e volta ao evento/configuração inicial.

Para remover apenas os áudios de uma categoria sem resetar o restante, abra a aba **Áudio** e use **Limpar** naquele grupo.

## 15. Solução de problemas

### Uma imagem não aparece

As artes usam URLs externas oficiais. Verifique a internet. Se a URL antiga não existir mais, use o modo avançado para informar outra URL ou mantenha a arte genérica da categoria.

### O botão Instalar não abre uma janela

O app pode já estar instalado, o navegador pode não oferecer PWA naquele contexto ou a página pode não estar em HTTPS. Use o menu de instalação do Chrome/Edge. Em `localhost`, a instalação normalmente é permitida.

### A sessão automática abriu mais caixas que o esperado

Verifique se o reinvestimento de prêmios em SL está ativo. Esses prêmios aumentam o saldo durante a sessão.

### O preço de mercado parece antigo

Edite o valor GJN. O mercado muda por oferta/demanda e o app não usa uma cotação autenticada ao vivo.

## 16. Avisos importantes

- Projeto comunitário não oficial e sem afiliação com a Gaijin Entertainment.
- Não há aposta com dinheiro real, depósito, saque ou integração com contas.
- Probabilidades não publicadas são estimativas, não confirmação oficial.
- Resultados passados e simulações não garantem drops futuros.
- Imagens, nomes e marcas de terceiros permanecem sujeitos aos direitos de seus titulares.

## 17. Perfis do criador

- YouTube: https://www.youtube.com/@OpFor473
- TikTok: https://www.tiktok.com/@opfor197
- GitHub: https://github.com/ozzyrb1997-pixel
