import { Inspection } from '../../domain/entities/Inspection.js';

export class MySQLInspectionRepository {
  constructor(pool) {
    this.pool = pool;
  }

  async findAll() {
    const [rows] = await this.pool.execute(
      `SELECT inspections.*, vehicles.plate AS vehicle_plate, users.name AS inspector_name
       FROM inspections
       INNER JOIN vehicles ON vehicles.id = inspections.vehicle_id
       INNER JOIN users ON users.id = inspections.inspector_id
       ORDER BY inspections.inspected_at DESC`,
    );

    return rows;
  }

  async create(data) {
    const [result] = await this.pool.execute(
      `INSERT INTO inspections (vehicle_id, inspector_id, odometer, result, notes, inspected_at)
       VALUES (:vehicleId, :inspectorId, :odometer, :result, :notes, :inspectedAt)`,
      {
        vehicleId: data.vehicleId,
        inspectorId: data.inspectorId,
        odometer: data.odometer || null,
        result: data.result,
        notes: data.notes || null,
        inspectedAt: data.inspectedAt || new Date(),
      },
    );

    return new Inspection({
      id: result.insertId,
      ...data,
      inspectedAt: data.inspectedAt || new Date(),
    });
  }

  async update(id, data) {
    await this.pool.execute(
      `UPDATE inspections
       SET vehicle_id = :vehicleId,
           odometer = :odometer,
           result = :result,
           notes = :notes,
           inspected_at = :inspectedAt
       WHERE id = :id`,
      {
        id,
        vehicleId: data.vehicleId,
        odometer: data.odometer || null,
        result: data.result,
        notes: data.notes || null,
        inspectedAt: data.inspectedAt || new Date(),
      },
    );

    return new Inspection({
      id,
      ...data,
      inspectedAt: data.inspectedAt || new Date(),
    });
  }

  async delete(id) {
    await this.pool.execute('DELETE FROM inspections WHERE id = :id', { id });
  }
}
