import { criarContato, listarContatos, atualizarContato, deletarContato } from '../controllers/contatoController.js';

export default async function contatoRoutes(fastify, options) {
    // Adiciona um "hook" que será executado para todas as rotas deste arquivo
    fastify.addHook('onRequest', async (request, reply) => {
        try {
            await request.jwtVerify();
        } catch (err) {
            reply.send(err);
        }
    });

  fastify.post('/contatos', criarContato);
  fastify.get('/contatos', listarContatos);
  fastify.put('/contatos/:id', atualizarContato);
  fastify.delete('/contatos/:id', deletarContato);
}
