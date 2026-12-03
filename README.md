# Rota Brasil

Quiz em TypeScript com 60 perguntas sobre o Brasil, incluindo 36 de geografia. Cada rodada tem oito perguntas. A imagem e a explicação aparecem depois da resposta.

## Rodar e testar

Use Node.js 24.

```sh
npm ci
npm run dev
npm test
npm run build
```

O Teste geral tem quatro perguntas de geografia e quatro de natureza, cultura e destinos. O modo Só geografia passa por capitais e estados, fronteiras, rios e relevo, e regiões e biomas.

O jogo começa no Fácil e pode passar pelo Médio e pelo Desafio. Dois acertos seguidos sobem um nível e dois erros seguidos baixam um nível. O navegador guarda o recorde por modo e até 24 perguntas recentes, usadas para reduzir repetições.

O build estático fica em `dist/`. Para hospedar na Vercel a partir do Git, importe a raiz do projeto com o preset Vite. As licenças e autorias das imagens estão em `public/creditos.html`.
