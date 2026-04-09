import { prisma } from '../database/prisma-client.js';
import type { User, UserCreate, userRepository } from '../interfaces/user.interface.js';

export class UserRepositoryPrisma implements userRepository {
  async create(data: UserCreate): Promise<User> {
    const result = await prisma.usuario.create({
      data: {
        nomeusuario: data.name,
        emailusuario: data.email,
        usuariosenha: '', // Será preenchido no usecase
      },
    });

    return {
      id: result.idusuario.toString(),
      name: result.nomeusuario,
      email: result.emailusuario,
      createdAt: result.data_criacao || undefined,
      updatedAt: result.data_atualizacao || undefined,
    };
  }

  async findbyEmail(email: string): Promise<User | null> {
    const result = await prisma.usuario.findUnique({
      where: {
        emailusuario: email,
      },
    });

    if (!result) {
      return null;
    }

    return {
      id: result.idusuario.toString(),
      name: result.nomeusuario,
      email: result.emailusuario,
      createdAt: result.data_criacao || undefined,
      updatedAt: result.data_atualizacao || undefined,
    };
  }
}
