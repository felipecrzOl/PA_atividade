import { useEffect, useState } from 'react'
import './style.css'
import api from '../../services/api'

export default function UserPage() {
  const [usuarios, setUsuarios] = useState([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState('')

  useEffect(() => {
    async function carregarDados() {
      try {
        const response = await api.get('/clientes')
        setUsuarios(response.data)
      } catch (error) {
        console.log('Erro ao buscar dados dos usuários', error)
        setErro('Não foi possível carregar os clientes.')
      } finally {
        setCarregando(false)
      }
    }
    carregarDados()
  }, [])

  return (
    <section className="usuarios-page">
      <header className="page-heading">
        <span className="page-eyebrow">Base de dados</span>
        <h1>Usuários cadastrados</h1>
        <p>Consulte os usuários cadastrados no sistema.</p>
      </header>

      {carregando && <p className="estado-lista" role="status">Carregando clientes...</p>}
      {erro && <p className="estado-lista erro" role="alert">{erro}</p>}
      {!carregando && !erro && usuarios.length === 0 && (
        <p className="estado-lista">Nenhum cliente cadastrado ainda.</p>
      )}

      {!carregando && !erro && usuarios.length > 0 && (
        <ul className="usuarios-lista">
          {usuarios.map((usuario, index) => (
            <li className="usuario-card" key={usuario.id ?? usuario.email ?? index}>
              <div className="usuario-avatar" aria-hidden="true">
                {usuario.nome?.trim().charAt(0).toUpperCase() || '?'}
              </div>
              <div className="usuario-info">
                <strong>{usuario.nome}</strong>
                <span>{usuario.email}</span>
                <span>{usuario.telefone}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )

}