import mysql from 'mysql';

const conexao = mysql.createConnection({
    host: '127.0.0.1',
    port: 3306,
    user: 'root',
    password: '',
    database: 'agendacontatos'
});

conexao.connect((erro) => {
    if (erro) {
        console.error('Erro ao conectar ao banco:', erro);
    } else {
        console.log('Conectado ao MySQL!');
    }
});

export default conexao;