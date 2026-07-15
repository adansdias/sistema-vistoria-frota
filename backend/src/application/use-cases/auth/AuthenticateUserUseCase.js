export class AuthenticateUserUseCase {
  constructor({ userRepository, passwordService, tokenService }) {
    this.userRepository = userRepository;
    this.passwordService = passwordService;
    this.tokenService = tokenService;
  }

  async execute({ email, password }) {
    const user = await this.userRepository.findByEmail(email);

    if (!user) {
      throw new Error('Invalid credentials.');
    }

    const passwordMatches = await this.passwordService.compare(password, user.passwordHash);

    if (!passwordMatches) {
      throw new Error('Invalid credentials.');
    }

    const token = this.tokenService.sign({
      sub: user.id,
      role: user.role,
    });

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }
}
