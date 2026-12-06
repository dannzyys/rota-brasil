<p align="center"><img src="public/rota-logo.png" alt="Logo do Rota Brasil" width="88"></p>

<h1 align="center">Rota Brasil</h1>

<p align="center">Um quiz para testar seus conhecimentos sobre geografia, lugares e cultura brasileira.</p>

<p align="center"><a href="https://rota-brasil-quiz.vercel.app/"><strong>Jogar agora</strong></a> · <a href="#rodar-localmente">Rodar localmente</a> · <a href="#como-contribuir">Contribuir</a></p>

![Tela inicial do Rota Brasil com fotografia de Fernando de Noronha](imagens/inicio.jpg)

## A experiência

Escolha um apelido, um tema, a dificuldade e o tamanho da rodada. O banco tem **123 perguntas**, sendo **60 de geografia**, e sorteia perguntas a cada partida. As rodadas têm 8, 12, 16 ou 20 perguntas.

![Configuração da rodada com tema, dificuldade e quantidade de perguntas](imagens/escolhas.jpg)

Cada pergunta começa com quatro alternativas. A foto ou o mapa e uma explicação aparecem depois da resposta. Você pode jogar no Fácil, Médio, Difícil ou deixar o nível mudar conforme sua sequência de acertos e erros.

![Pergunta respondida com foto e explicação da resposta](imagens/pergunta.jpg)

No final, uma animação revela os acertos e os pontos. Quem escolhe participar do placar global soma os pontos das rodadas concluídas. Cada acerto vale 100, 150 ou 200 pontos conforme o nível, com bônus de 25 pontos a partir do segundo acerto seguido.

![Resultado da rodada com acertos e pontuação](imagens/resultado.jpg)

![Placar global do Rota Brasil](imagens/placar.jpg)

<details>
<summary>Ver a versão para celular</summary>

![Tela do quiz em um celular](imagens/celular.jpg)

</details>

## Rodar localmente

Requer Node.js 24.

```sh
npm ci
npm run dev
```

Abra o endereço mostrado pelo Vite. Para verificar o projeto:

```sh
npm test
npm run build
```

## Como funciona

O app usa **TypeScript e Vite**. As perguntas ficam em `src/quiz-bank.ts`; a lógica de rodada e pontuação fica em `src/game.ts` e `src/session.ts`. A API em `api/quiz.ts` valida a partida concluída antes de atualizar o placar.

Na Vercel, o placar usa um **Vercel Blob privado via OIDC**. No servidor local do Vite, ele fica em memória e reinicia junto com o processo. O recorde pessoal é salvo no navegador, separado por tema, nível e quantidade de perguntas.

## Como contribuir

Encontrou um erro em uma pergunta ou tem uma ideia para o jogo? Abra uma issue. Para enviar código, faça um fork, rode `npm test` e `npm run build` e abra um pull request com uma descrição clara da mudança.

## Licenças e créditos

O **código** está sob a [licença MIT](LICENSE). As fotografias e o mapa mantêm as licenças de seus autores; consulte os [créditos das imagens](public/creditos.html) antes de reutilizá-los. As capturas de tela mostram o jogo em funcionamento e podem incluir essas imagens de terceiros.