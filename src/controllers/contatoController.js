import prisma from '../config/prisma.js';

export const criarContato = async (request, reply) => {
  try {
    const contato = await prisma.contato.create({
      data: { ...request.body, usuario_idusuario: request.user.id },
    });
    return reply.status(201).send(contato);
  } catch (err) {
    return reply.status(400).send({ error: err.message });
  }
};

export const listarContatos = async (request, reply) => {
  const contatos = await prisma.contato.findMany({
    where: { usuario_idusuario: request.user.id },
  });
  return reply.send(contatos);
};

export const atualizarContato = async (request, reply) => {
  const { id } = request.params;
  const [updated] = await prisma.contato.updateMany({
    where: { idcontato: parseInt(id), usuario_idusuario: request.user.id },
    data: request.body,
  });

  if (updated === 0) {
    return reply.status(404).send({ error: 'Contato não encontrado ou não pertence ao usuário.' });
  }
  return reply.send({ message: 'Atualizado com sucesso' });
};

export const deletarContato = async (request, reply) => {
  const { id } = request.params;
  const deleted = await prisma.contato.deleteMany({
    where: { idcontato: parseInt(id), usuario_idusuario: request.user.id },
  });

   if (deleted.count === 0) {
    return reply.status(404).send({ error: 'Contato não encontrado ou não pertence ao usuário.' });
  }
  return reply.code(204).send(); // 204 No Content é mais apropriado para delete
};
