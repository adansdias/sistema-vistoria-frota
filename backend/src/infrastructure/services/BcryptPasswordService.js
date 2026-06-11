import bcrypt from 'bcrypt';

export class BcryptPasswordService {
  compare(password, hash) {
    return bcrypt.compare(password, hash);
  }
}
