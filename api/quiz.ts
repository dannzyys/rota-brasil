import { createQuizHandler } from '../server/quiz-api.ts';
import { blobStore } from '../server/leaderboard.ts';

export default createQuizHandler(blobStore(process.env.VERCEL_ENV ?? 'preview'));
