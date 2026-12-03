# Rota Brasil

Quiz em TypeScript sobre destinos, natureza, cultura e geografia do Brasil. Cada rodada tem oito perguntas. A foto e a explicação aparecem depois da resposta.

## Rodar e testar

Use Node.js 24.

```sh
npm ci
npm run dev
npm test
npm run build
```

A rota clássica tem quatro perguntas regulares e quatro difíceis. O modo desafio inclui oito difíceis. Os recordes são salvos no navegador, por modo.

O build estático fica em `dist/`. Para hospedar na Vercel a partir do Git, importe a raiz do projeto com o preset Vite. As licenças e autorias das imagens estão em `public/creditos.html`.
