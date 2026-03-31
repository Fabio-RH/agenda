import express from 'express';
import usuarioRoutes from './routes/usuarioRoutes.js';
import contatoRoutes from './routes/contatoRoutes.js';

const app = express();

app.use(express.json());
app.use(usuarioRoutes);
app.use(contatoRoutes);

export default app;