import { prisma } from '../database/prisma-client.js';
import type { Contact, ContactCreate, ContactCreateData, ContactRepository } from '../interfaces/contact.interface.js';

export class ContactRepositoryPrisma implements ContactRepository {
  async create(data: ContactCreateData): Promise<Contact> {
    const result = await prisma.contato.create({
      data: {
        nomecontato: data.name,
        emailcontato: data.email,
        telefonecontato: data.phone,
        enderecocontato: data.address,
        usuario_idusuario: parseInt(data.userId),
      },
    });

    return {
      id: result.idcontato.toString(),
      name: result.nomecontato,
      email: result.emailcontato || '',
      phone: result.telefonecontato || '',
      address: result.enderecocontato || undefined,
      userId: result.usuario_idusuario.toString(),
      createdAt: result.data_criacao || undefined,
      updatedAt: result.data_atualizacao || undefined,
    };
  }

  async findByEmailOrPhone(email: string, phone: string): Promise<Contact | null> {
    const result = await prisma.contato.findFirst({
      where: {
        OR: [{ emailcontato: email }, { telefonecontato: phone }],
      },
    });

    if (!result) {
      return null;
    }

    return {
      id: result.idcontato.toString(),
      name: result.nomecontato,
      email: result.emailcontato || '',
      phone: result.telefonecontato || '',
      address: result.enderecocontato || undefined,
      userId: result.usuario_idusuario.toString(),
      createdAt: result.data_criacao || undefined,
      updatedAt: result.data_atualizacao || undefined,
    };
  }

  async findAllContacts(userId: string): Promise<Contact[]> {
    const result = await prisma.contato.findMany({
      where: {
        usuario_idusuario: parseInt(userId),
      },
    });

    return result.map((contact) => ({
      id: contact.idcontato.toString(),
      name: contact.nomecontato,
      email: contact.emailcontato || '',
      phone: contact.telefonecontato || '',
      address: contact.enderecocontato || undefined,
      userId: contact.usuario_idusuario.toString(),
      createdAt: contact.data_criacao || undefined,
      updatedAt: contact.data_atualizacao || undefined,
    }));
  }

  async updateContact({ id, name, email, phone, address }: Contact): Promise<Contact> {
    const result = await prisma.contato.update({
      where: { idcontato: parseInt(id) },
      data: {
        nomecontato: name,
        emailcontato: email,
        telefonecontato: phone,
        enderecocontato: address,
      },
    });

    return {
      id: result.idcontato.toString(),
      name: result.nomecontato,
      email: result.emailcontato || '',
      phone: result.telefonecontato || '',
      address: result.enderecocontato || undefined,
      userId: result.usuario_idusuario.toString(),
      createdAt: result.data_criacao || undefined,
      updatedAt: result.data_atualizacao || undefined,
    };
  }

  async delete(id: string): Promise<boolean> {
    const result = await prisma.contato.delete({
      where: { idcontato: parseInt(id) },
    });

    return result ? true : false;
  }
}
