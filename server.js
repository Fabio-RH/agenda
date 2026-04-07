import Fastify from 'fastify';
import fastifyJwt from '@fastify/jwt';
import usuarioRoutes from './src/routes/usuarioRoutes.js';
import contatoRoutes from './src/routes/contatoRoutes.js';

const fastify = Fastify({
  logger: true // Habilita logs
});

// Configura o JWT
fastify.register(fastifyJwt, {
  secret: process.env.JWT_SECRET
});

// Registra as rotas
fastify.register(usuarioRoutes, { prefix: '/api' });
fastify.register(contatoRoutes, { prefix: '/api' });

// Inicia o servidor
const start = async () => {
  try {
    await fastify.listen({ port: 3000 });
    fastify.log.info(`Servidor rodando em ${fastify.server.address().port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
