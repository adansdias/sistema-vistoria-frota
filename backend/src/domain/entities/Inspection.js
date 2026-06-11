export class Inspection {
  constructor({
    id,
    vehicleId,
    inspectorId,
    odometer,
    result,
    notes,
    inspectedAt,
    createdAt,
  }) {
    this.id = id;
    this.vehicleId = vehicleId;
    this.inspectorId = inspectorId;
    this.odometer = odometer;
    this.result = result;
    this.notes = notes;
    this.inspectedAt = inspectedAt;
    this.createdAt = createdAt;
  }
}
