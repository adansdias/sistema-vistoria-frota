import jwt from 'jsonwebtoken';
import { env } from '../../shared/config/env.js';

export class JwtTokenService {
  sign(payload) {
    return jwt.sign(payload, env.jwt.secret, {
      expiresIn: env.jwt.expiresIn,
    });
  }

  verify(token) {
    return jwt.verify(token, env.jwt.secret);
  }
}
