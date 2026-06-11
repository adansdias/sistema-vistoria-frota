import { container } from '../../../infrastructure/container.js';

export class AuthController {
  async login(request, response) {
    try {
      const result = await container.authenticateUserUseCase.execute(request.body);
      return response.json(result);
    } catch (error) {
      return response.status(401).json({ message: error.message });
    }
  }

  async me(request, response) {
    try {
      const user = await container.getCurrentUserUseCase.execute(request.user.id);
      return response.json(user);
    } catch (error) {
      return response.status(404).json({ message: error.message });
    }
  }
}
