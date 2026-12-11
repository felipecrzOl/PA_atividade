import { useState } from 'react'
import './CadastrarPage.css'
import api from '../../services/api'

export default function CadastrarPage() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function cadastrarCliente(event) {
    // Evita que a página seja recarregada quando mudar os dados.
    event.preventDefault()
    setMensagem('')
    setErro('')
    setEnviando(true)

    try {
      await api.post('/clientes', { nome, email, telefone })
      setNome('')
      setEmail('')
      setTelefone('')
      setMensagem('Usuário cadastrado com sucesso!')
    } catch (error) {
      console.log('Erro ao cadastrar usuário: ', error)
      setErro('Não foi possível cadastrar no momento.')
    } finally {
      setEnviando(false)
    }
  }

  // Formulário HTML.
  return (
    <section className="cadastrar-page">
      <header className="page-heading">
        <span className="page-eyebrow">Novo registro</span>
        <h1>Cadastrar cliente</h1>
        <p>Preencha os campos abaixo para adicionar um cliente.</p>
      </header>

      <form className="cadastro-form" onSubmit={cadastrarCliente}>
        <div className="campo-form">
          <label htmlFor="nome">Nome completo</label>
          <input
            type="text"
            id='nome'
            onChange={event => setNome(event.target.value)}
            placeholder='Ex.: Ana Silva'
            required
            value={nome}
          />
        </div>

        <div className="campo-form">
          <label htmlFor="email">E-mail</label>
          <input
            type="email"
            id='email'
            onChange={event => setEmail(event.target.value)}
            placeholder='Ex.: ana@email.com'
            required
            value={email}
          />
        </div>

        <div className="campo-form">
          <label htmlFor="telefone">Telefone</label>
          <input
            type="tel"
            id='telefone'
            onChange={event => setTelefone(event.target.value)}
            placeholder='Ex.: 71 98946-4547'
            required
            value={telefone}
          />
        </div>

        <button type='submit' disabled={enviando}>
          {enviando ? 'Cadastrando...' : 'Cadastrar cliente'}
        </button>
        {mensagem && <p className="form-message success" role="status">{mensagem}</p>}
        {erro && <p className="form-message error" role="alert">{erro}</p>}
      </form>
    </section>
  )
}