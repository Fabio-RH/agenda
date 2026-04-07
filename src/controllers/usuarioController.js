import prisma from '../config/prisma.js';
import bcrypt from 'bcrypt';

export const listarUsuarios = async (request, reply) => {
  try {
    const usuarios = await prisma.usuario.findMany({
      select: { idusuario: true, nomeusuario: true, emailusuario: true } // Nunca retorne a senha
    });
    return reply.send(usuarios);
  } catch (error) {
    return reply.status(500).send({ error: 'Erro ao listar usuários.' });
  }
};

export const criarUsuario = async (request, reply) => {
  const { nomeusuario, emailusuario, usuariosenha } = request.body;

  if (!usuariosenha) {
    return reply.status(400).send({ error: 'A senha é obrigatória.' });
  }

  try {
    const hashedPassword = await bcrypt.hash(usuariosenha, 10);

    const usuario = await prisma.usuario.create({
      data: {
        nomeusuario,
        emailusuario,
        usuariosenha: hashedPassword,
      },
    });

    const token = await reply.jwtSign({ id: usuario.idusuario, email: usuario.emailusuario });
    return reply.status(201).send({ token });

  } catch (error) {
    if (error.code === 'P2002') { // Erro de violação de constraint única
      return reply.status(409).send({ error: 'E-mail já cadastrado.' });
    }
    return reply.status(500).send({ error: 'Erro ao criar usuário.' });
  }
};

export const login = async (request, reply) => {
    const { emailusuario, usuariosenha } = request.body;
    try {
        const usuario = await prisma.usuario.findUnique({ where: { emailusuario }});
        if (!usuario) {
            return reply.status(404).send({ error: "Usuário ou senha inválidos." });
        }

        const senhaValida = await bcrypt.compare(usuariosenha, usuario.usuariosenha);
        if (!senhaValida) {
            return reply.status(401).send({ error: "Usuário ou senha inválidos." });
        }

        const token = await reply.jwtSign({ id: usuario.idusuario, email: usuario.emailusuario });
        return reply.send({ token });
    } catch (error) {
        return reply.status(500).send({ error: 'Erro interno ao tentar fazer login.' });
    }
};
