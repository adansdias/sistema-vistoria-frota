import dotenv from 'dotenv';

dotenv.config();

export const env = {
  app: {
    port: Number(process.env.APP_PORT || 3333),
    origin: process.env.APP_ORIGIN || 'http://localhost:3000',
  },
  db: {
    host: process.env.DB_HOST || 'localhost',
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'vistoria_frota',
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'change_me',
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
  },
};
