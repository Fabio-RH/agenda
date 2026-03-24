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

    atualizar(req, res) {
        const { id } = req.params;
        const { nomeusuario, emailusuario, usuariosenha } = req.body;

        const sql = `
            UPDATE usuario 
            SET nomeusuario = ?, emailusuario = ?, usuariosenha = ?
            WHERE idusuario = ?
        `;

        conexao.query(sql, [nomeusuario, emailusuario, usuariosenha, id], (erro, resultado) => {
            if (erro) return res.status(500).json(erro);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensagem: "Usuário não encontrado" });
            }

            res.json({ mensagem: "Usuário atualizado com sucesso!" });
        });
    }

    deletar(req, res) {
        const { id } = req.params;

        const sql = `
            DELETE FROM usuario 
            WHERE idusuario = ?
        `;

        conexao.query(sql, [id], (erro, resultado) => {
            if (erro) return res.status(500).json(erro);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensagem: "Usuário não encontrado" });
            }

            res.json({ mensagem: "Usuário deletado com sucesso!" });
        });
    }
}

export default new UsuarioController();