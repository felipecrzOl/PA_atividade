import { useState } from "react"
import "./CadastrarPage.css"
import api from '../../services/api'


export default function Cadastrar(){
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [telefone, setTelefone] = useState('')
    const [mensagem, setMensagem] = useState('')
    const [erro, setErro] = useState('')
    
    async function cadastrarCliente(event) {
        //Evita que a página seja recarregada quando mudar os dados.
        event.preventDefault()
        setMensagem('')
        setErro('')

        // O código abaixo pode dar erro.
        // O try é para tentar.
        // O catch é para capturar o erro e mostrar uma mensagem.
        // Mais organizada para o úsuario.
        try{
            await api.post('/usuarios', {nome,email,telefone})
            setNome('')
            setEmail('')
            setTelefone('')
            setMensagem('Usuário cadastrado com sucesso!')
        } catch (error) {
            console.log('Erro ao cadastrar usuário: ', error)
            setErro('Não foi possível cadastrar no momento.')
        }
    }
    
    // Formulário HTML.
    return (
        <>
        <h1>Cadastrar Cliente</h1>
        <p>Preencha os campos abaixo:</p>

        <form onSubmit={cadastrarCliente}>
        <label htmlFor="nome">Nome completo</label>
        <input type="text" id="nome" onChange={event => setNome (event.target.value)}
        placeholder="Ex.: Ana Silva"
        required
        value={nome}
        />
        
        <label htmlFor="email">email completo</label>
        <input type="text" id="email" onChange={event => setEmail (event.target.value)}
        placeholder="Ex.: anasilva@gmail.com"
        required
        value={email}
        />
        
        <label htmlFor="telefone">Telefone completo</label>
        <input type="text" id="telefone" onChange={event => setTelefone(event.target.value)}
        placeholder="Ex.: 71 98723131"
        required
        value={telefone}
        />
        </form>
        </>
    )
}