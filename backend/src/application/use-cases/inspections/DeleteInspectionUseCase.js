export class DeleteInspectionUseCase {
  constructor({ inspectionRepository }) {
    this.inspectionRepository = inspectionRepository;
  }

  async execute(id) {
    if (!id) {
      throw new Error('Inspection id is required.');
    }

    await this.inspectionRepository.delete(id);
  }
}
