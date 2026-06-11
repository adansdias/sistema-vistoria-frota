import { container } from '../../../infrastructure/container.js';

export function authMiddleware(request, response, next) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    return response.status(401).json({ message: 'Missing authorization header.' });
  }

  const [, token] = authHeader.split(' ');

  try {
    const payload = container.tokenService.verify(token);
    request.user = {
      id: Number(payload.sub),
      role: payload.role,
    };

    return next();
  } catch {
    return response.status(401).json({ message: 'Invalid token.' });
  }
}
