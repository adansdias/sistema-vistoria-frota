export class ListInspectionsUseCase {
  constructor({ inspectionRepository }) {
    this.inspectionRepository = inspectionRepository;
  }

  async execute() {
    return this.inspectionRepository.findAll();
  }
}
