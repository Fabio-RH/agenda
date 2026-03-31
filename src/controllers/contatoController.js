import conexao from '../config/database.js';

class ContatoController {

    listar(req, res) {
        const sql = "SELECT * FROM contato";

        conexao.query(sql, (erro, resultado) => {
            if (erro) return res.status(500).json(erro);
            res.json(resultado);
        });
    }

    criar(req, res) {
        const { 
            nomecontato, 
            telefonecontato, 
            emailcontato, 
            enderecocontato, 
            usuario_idusuario 
        } = req.body;

        const sql = `
            INSERT INTO contato 
            (nomecontato, telefonecontato, emailcontato, enderecocontato, usuario_idusuario)
            VALUES (?, ?, ?, ?, ?)
        `;

        conexao.query(
            sql, 
            [nomecontato, telefonecontato, emailcontato, enderecocontato, usuario_idusuario], 
            (erro) => {
                if (erro) return res.status(500).json(erro);
                res.json({ mensagem: "Contato criado!" });
            }
        );
    }

    atualizar(req, res) {
        const { id } = req.params;

        const { 
            nomecontato, 
            telefonecontato, 
            emailcontato, 
            enderecocontato, 
            usuario_idusuario 
        } = req.body;

        const sql = `
            UPDATE contato 
            SET 
                nomecontato = ?, 
                telefonecontato = ?, 
                emailcontato = ?, 
                enderecocontato = ?, 
                usuario_idusuario = ?
            WHERE idcontato = ?
        `;

        conexao.query(
            sql, 
            [nomecontato, telefonecontato, emailcontato, enderecocontato, usuario_idusuario, id], 
            (erro, resultado) => {

                if (erro) return res.status(500).json(erro);

                if (resultado.affectedRows === 0) {
                    return res.status(404).json({ mensagem: "Contato não encontrado" });
                }

                res.json({ mensagem: "Contato atualizado com sucesso!" });
            }
        );
    }

    deletar(req, res) {
        const { id } = req.params;

        const sql = `
            DELETE FROM contato 
            WHERE idcontato = ?
        `;

        conexao.query(sql, [id], (erro, resultado) => {
            if (erro) return res.status(500).json(erro);

            if (resultado.affectedRows === 0) {
                return res.status(404).json({ mensagem: "Contato não encontrado" });
            }

            res.json({ mensagem: "Contato deletado com sucesso!" });
        });
    }
}

export default new ContatoController();