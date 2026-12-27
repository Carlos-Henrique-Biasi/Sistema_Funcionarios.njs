const { excluirFaturamento, pegar1Faturamento, calcularFaturamentoTotal } = require('../controllers/faturamentoControllers')
const db = require('../data/db')

const faturamentoModel = {
    criarFaturamento: async (valor, motivo, data, empresa_id)=>{
        const query = 'INSERT INTO faturamentos (valor, motivo, dataF, empresa_id) VALUES (? ,?, ?, ?)'

        const [resultado] = await db.promise().query(query, [valor, motivo, data, empresa_id])

        return resultado
    },

    editarFaturamento: async(query, valores)=>{
        const [resultado] = await db.promise().query(query, valores)
        
        return resultado
    },

    excluirFaturamento: async(id, empresa_id)=>{
        const query = 'DELETE FROM faturamentos WHERE id = ? AND empresa_id = ?'

        const [resultado] = await db.promise().query(query,[id, empresa_id])

        return resultado
    },

    pegar1Faturamento: async(empresa_id, id)=>{
        const query = 'SELECT * FROM faturamentos WHERE empresa_id = ? AND id = ?'

        const [resultado] = await db.promise().query(query,[empresa_id, id])

        return resultado
    },

    calcularFaturamentoTotal: async( empresa_id)=>{
        const query = 'SELECT SUM(valor) as total, COUNT(*) as qtd FROM faturamentos WHERE empresa_id = ?'

        const [resultado] = await db.promise().query(query,[ empresa_id])

        return resultado
    }
}

module.exports = faturamentoModel


x: async()=>{
    const query = ''

    const [resultado] = await db.promise().query(query,[])

    return resultado
}