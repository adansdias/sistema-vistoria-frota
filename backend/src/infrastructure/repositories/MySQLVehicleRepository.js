import { Vehicle } from '../../domain/entities/Vehicle.js';

export class MySQLVehicleRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async findAll() {
    const [rows] = await this.pool.execute(
      'SELECT * FROM vehicles ORDER BY created_at DESC',
    );

    return rows.map((row) => this.toDomain(row));
  }

  async create(data) {
    const [result] = await this.pool.execute(
      `INSERT INTO vehicles (plate, brand, model, year, department, status)
       VALUES (:plate, :brand, :model, :year, :department, :status)`,
      {
        plate: data.plate,
        brand: data.brand,
        model: data.model,
        year: data.year || null,
        department: data.department || null,
        status: data.status || 'active',
      },
    );

    return {
      id: result.insertId,
      ...data,
      status: data.status || 'active',
    };
  }

  async update(id, data) {
    await this.pool.execute(
      `UPDATE vehicles
       SET plate = :plate,
           brand = :brand,
           model = :model,
           year = :year,
           department = :department,
           status = :status
       WHERE id = :id`,
      {
        id,
        plate: data.plate,
        brand: data.brand,
        model: data.model,
        year: data.year || null,
        department: data.department || null,
        status: data.status || 'active',
      },
    );

    return {
      id,
      ...data,
      status: data.status || 'active',
    };
  }

  async delete(id) {
    await this.pool.execute('DELETE FROM vehicles WHERE id = :id', { id });
  }

  toDomain(row) {
    return new Vehicle({
      id: row.id,
      plate: row.plate,
      brand: row.brand,
      model: row.model,
      year: row.year,
      department: row.department,
      status: row.status,
      createdAt: row.created_at,
    });
  }
}
