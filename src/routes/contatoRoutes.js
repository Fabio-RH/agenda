import express from 'express';
import ContatoController from '../controllers/contatoController.js';
import auth from '../middlewares/authMiddleware.js';

const router = express.Router();

router.post('/contatos', ContatoController.criar);
router.get('/contatos', auth, ContatoController.listar);
router.put('/contatos/:id', auth, ContatoController.atualizar);
router.delete('/contatos/:id', auth, ContatoController.deletar);

export default router;