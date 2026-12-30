const { listarFaturamento } = require('../controllers/faturamentoControllers')
const { listarFuncionarios } = require('../controllers/funcionariosControllers')
const db = require('../data/db')

const funcionarioModel = {
    pegar1Funcionario: async(id, empresa_id)=>{
        const query = 'SELECT * FROM funcionarios WHERE id = ? AND empresa_id = ?'

        const [resultado] = await db.promise().query(query,[id, empresa_id])

        return resultado
    },

    listarFuncionarios: async(empresa_id)=>{
        const query = 'SELECT * FROM funcionarios WHERE empresa_id = ?'

        const [resultado] = await db.promise().query(query,[empresa_id])

        return resultado
    },

    calcularFolhaPagamento: async(empresa_id)=>{
        const query = 'SELECT SUM(salario) as total, COUNT(*) as qtd FROM funcionarios WHERE empresa_id = ?'

        const [resultado] = await db.promise().query(query,[])

        return resultado
    },

    criarFuncionario: async(nome, salario, empresa_id)=>{
        const query = 'INSERT INTO funcionarios (nome, salario, empresa_id) VALUES (? ,?, ?)'

        const [resultado] = await db.promise().query(query,[nome, salario, empresa_id])

        return resultado
    },

    atualizarFuncionario: async(query, valores)=>{
        const [resultado] = await db.promise().query(query, valores)

        return resultado
    },

    deletarFuncionario: async(id, empresa_id)=>{
        const query = 'DELETE FROM funcionarios WHERE id = ? AND empresa_id = ?'

        const [resultado] = await db.promise().query(query,[id, empresa_id])

        return resultado
    }
}

module.exports = funcionarioModel