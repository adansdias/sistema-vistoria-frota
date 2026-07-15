export class Vehicle {
  constructor({ id, plate, brand, model, year, department, status, createdAt }) {
    this.id = id;
    this.plate = plate;
    this.brand = brand;
    this.model = model;
    this.year = year;
    this.department = department;
    this.status = status;
    this.createdAt = createdAt;
  }
}
