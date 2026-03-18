import conexao from '../config/database.js';

class UsuarioController {

    listar(req, res) {
        const sql = "SELECT * FROM usuario";

        conexao.query(sql, (erro, resultado) => {
            if (erro) return res.status(500).json(erro);
            res.json(resultado);
        });
    }

    criar(req, res) {
        const { nomeusuario, emailusuario, usuariosenha } = req.body;

        const sql = `
            INSERT INTO usuario (nomeusuario, emailusuario, usuariosenha)
            VALUES (?, ?, ?)
        `;

        conexao.query(sql, [nomeusuario, emailusuario, usuariosenha], (erro) => {
            if (erro) return res.status(500).json(erro);
            res.json({ mensagem: "Usuário criado!" });
        });
    }
}

export default new UsuarioController();