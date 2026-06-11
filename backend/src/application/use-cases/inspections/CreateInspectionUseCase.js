export class CreateInspectionUseCase {
  constructor({ inspectionRepository }) {
    this.inspectionRepository = inspectionRepository;
  }

  async execute(data) {
    if (!data.vehicleId || !data.inspectorId || !data.result) {
      throw new Error('Vehicle, inspector and result are required.');
    }

    return this.inspectionRepository.create(data);
  }
}
