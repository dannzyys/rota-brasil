# Rota Brasil

Quiz em TypeScript com 123 perguntas sobre o Brasil, incluindo 60 de geografia. Monte rodadas de 8, 12, 16 ou 20 perguntas sobre geografia, viagem e cultura ou uma mistura dos temas. As fotos e explicações aparecem após cada resposta.

## Rodar e testar

Use Node.js 24.

```sh
npm ci
npm run dev
npm test
npm run build
```

No nível Adaptável, a rodada começa no Fácil e muda de nível após dois acertos ou dois erros seguidos. Também dá para escolher um nível fixo. Cada acerto vale 100, 150 ou 200 pontos conforme a dificuldade. A partir do segundo acerto seguido, o jogador ganha mais 25 pontos por acerto.

O placar global soma os pontos das rodadas concluídas por jogador. O apelido aparece no ranking quando o jogador participa do placar. Um identificador guardado no navegador reúne as rodadas da mesma pessoa. O recorde local é separado por tema, dificuldade e quantidade de perguntas.

## Publicação

O build estático fica em `dist/` e a API em `api/quiz.ts`. Na Vercel, use o preset Vite e conecte um Vercel Blob privado via OIDC. A API calcula a pontuação das rodadas assinadas e evita somar novamente a mesma partida. Produção e prévias guardam seus placares em caminhos separados. No servidor local do Vite, o placar funciona em memória até reiniciar o processo.

As licenças e autorias das imagens estão em `public/creditos.html`.
