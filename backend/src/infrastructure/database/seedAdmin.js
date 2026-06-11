import bcrypt from 'bcrypt';
import { pool } from './mysql.js';

const admin = {
  name: 'Administrador',
  email: 'admin@vistoria.local',
  password: 'admin123',
  role: 'admin',
};

async function seedAdmin() {
  const passwordHash = await bcrypt.hash(admin.password, 10);

  await pool.execute(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES (:name, :email, :passwordHash, :role)
     ON DUPLICATE KEY UPDATE
       name = VALUES(name),
       password_hash = VALUES(password_hash),
       role = VALUES(role)`,
    {
      name: admin.name,
      email: admin.email,
      passwordHash,
      role: admin.role,
    },
  );

  console.log(`Admin user ready: ${admin.email} / ${admin.password}`);
  await pool.end();
}

seedAdmin().catch(async (error) => {
  console.error(error);
  await pool.end();
  process.exit(1);
});
