import { User } from '../../domain/entities/User.js';

export class MySQLUserRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async findByEmail(email) {
    const [rows] = await this.pool.execute('SELECT * FROM users WHERE email = :email LIMIT 1', {
      email,
    });

    return rows[0] ? this.toDomain(rows[0]) : null;
  }

  async findById(id) {
    const [rows] = await this.pool.execute('SELECT * FROM users WHERE id = :id LIMIT 1', { id });

    return rows[0] ? this.toDomain(rows[0]) : null;
  }

  toDomain(row) {
    return new User({
      id: row.id,
      name: row.name,
      email: row.email,
      passwordHash: row.password_hash,
      role: row.role,
      createdAt: row.created_at,
    });
  }
}
