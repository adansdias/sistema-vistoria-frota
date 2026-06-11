# Sistema de Vistoria de Frota Municipal

Projeto full stack para gestao de vistorias de frota municipal.

## Estrutura

- `frontend`: Next.js 15 App Router, React, Tailwind CSS, Axios, React Hook Form e Context API.
- `backend`: Node.js, Express, MySQL2, JWT, bcrypt, dotenv e cors.
- `database`: scripts SQL para MySQL 8.

## Como iniciar

1. Configure o banco MySQL 8 usando `database/schema.sql`.
2. Copie os arquivos `.env.example` para `.env` em `backend` e `frontend`.
3. Instale dependencias:

```bash
cd backend
npm install

cd ../frontend
npm install
```

4. Crie o usuario inicial:

```bash
cd backend
npm run seed:admin
```

5. Rode os projetos:

```bash
cd backend
npm run dev

cd ../frontend
npm run dev
```

Backend: `http://localhost:3333`

Frontend: `http://localhost:3000`
