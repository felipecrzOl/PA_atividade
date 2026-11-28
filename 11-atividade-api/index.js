const express = require('express')
const cors = require('cors')
const {Sequelize, DataTypes} = require('sequelize')

const sequelize = new Sequelize('biblioteca', 'root', "",{
host:'localhost',
dialect:'mysql'
})

const Cliente = sequelize.define('livros',{
    titulo:{ type: DataTypes.STRING, allowNull: false},
    autor:{type: DataTypes.STRING, allownull: false},
    num_pag:{type: DataTypes.MEDIUMINT, allowNull: false},
    preco:{type: DataTypes.FLOAT, allowNull: false}
})

const api = express()
api.use(cors())
api.use(express.json())
const port = 3132

api.post('livros', async (req,res) => {
    try{
        const{titulo,autor,num_pag,preco} = req.body

        await livro.create({titulo,autor,num_pag,preco})

        res.status(201).json({mensagem: 'Sucesso ao cadastrar o livro!'})
    } catch(erro) {
        res.status(400).json({mensagem:'Erro ao cadastrar o livro.'})
    }
})

api.get('/livros', async (req,res)=>{
    try{
        const todosOsLivros = await livros.findAll()
        res.json(todosOsLivros)
    }catch(erro){
        res.status(500)({mensagem:"Erro ao buscar livro."})
    }
})

sequelize.sync().then(() =>{
    api.listen(port, () =>{
        console.log(`Servidor rodando em http://localhost:${port}`)
        console.log(`Banco de dados conectado!`)
    })
}).catch(() =>{
    console.log('Erro ao concetar ao banco de dados.')
    console.log('Encontre o erro: abaixo: \n')
})