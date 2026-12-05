import { defineConfig } from 'vite';
import { createQuizHandler } from './server/quiz-api.ts';
import { memoryStore } from './server/leaderboard.ts';

export default defineConfig({
  plugins: [{
    name: 'rota-brasil-local-api',
    configureServer(server) {
      const handler = createQuizHandler(memoryStore());
      server.middlewares.use('/api/quiz', (request, response) => { void handler(request, response); });
    },
  }],
});
