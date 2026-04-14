import type { User, UserCreate, userRepository } from '../interfaces/user.interface.js';

export class UserUseCase {
  private userRepository: userRepository;

  constructor(userRepository: userRepository) {
    this.userRepository = userRepository;
  }

  async create(data: UserCreate): Promise<User> {
    const usuarioExistente = await this.userRepository.findbyEmail(data.email);
    if (usuarioExistente) {
      throw new Error('User already exists');
    }

    const usuario = await this.userRepository.create({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    return usuario;
  }
}
