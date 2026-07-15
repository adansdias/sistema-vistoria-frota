import { env } from './shared/config/env.js';
import { createApp } from './interfaces/http/app.js';

const app = createApp();

app.listen(env.app.port, () => {
  console.log(`API running on port ${env.app.port}`);
});
