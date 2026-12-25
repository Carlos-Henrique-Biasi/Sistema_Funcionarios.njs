const db = require('../data/db')

const empresaModel = {
    cadastrarEmpresa: async (nome_empresa, email, senha)=>{
        const query = 'INSERT INTO empresas (nome_empresa, email, senha) VALUE(?,?,?)'

        const [resultado] = await db.promise().query(query, [nome_empresa, email, senha])

        return resultado
    },

    buscarContaPorEmail: async (email)=>{
        const query = 'SELECT * FROM empresas WHERE email = ?'

        const [resultado] = await db.promise().query(query, [email])

        return resultado
    }
}

module.exports = empresaModel