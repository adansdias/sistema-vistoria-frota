import { container } from '../../../infrastructure/container.js';

export class InspectionController {
  async index(_request, response) {
    const inspections = await container.listInspectionsUseCase.execute();
    return response.json(inspections);
  }

  async store(request, response) {
    try {
      const inspection = await container.createInspectionUseCase.execute({
        ...request.body,
        inspectorId: request.user.id,
      });
      return response.status(201).json(inspection);
    } catch (error) {
      return response.status(400).json({ message: error.message });
    }
  }

  async update(request, response) {
    try {
      const inspection = await container.updateInspectionUseCase.execute(
        Number(request.params.id),
        request.body,
      );
      return response.json(inspection);
    } catch (error) {
      return response.status(400).json({ message: error.message });
    }
  }

  async delete(request, response) {
    try {
      await container.deleteInspectionUseCase.execute(Number(request.params.id));
      return response.status(204).send();
    } catch (error) {
      return response.status(400).json({ message: error.message });
    }
  }
}
