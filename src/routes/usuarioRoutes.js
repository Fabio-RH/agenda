import { listarUsuarios, criarUsuario, login } from '../controllers/usuarioController.js';

export default async function usuarioRoutes(fastify, options) {
  fastify.get('/usuarios', listarUsuarios);
  fastify.post('/usuarios', criarUsuario);
  fastify.post('/login', login);
}
