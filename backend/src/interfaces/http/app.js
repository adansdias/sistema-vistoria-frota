import cors from 'cors';
import express from 'express';
import { env } from '../../shared/config/env.js';
import { routes } from './routes/index.js';

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: env.app.origin,
      credentials: true,
    }),
  );
  app.use(express.json());
  app.use('/api', routes);

  app.get('/health', (_request, response) => {
    response.json({ status: 'ok' });
  });

  return app;
}
