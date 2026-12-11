import './style.css'
import paginaNaoEncontrada from '../../assets/pagina-nao-encontrada.jpg'
import { Link } from 'react-router-dom'

export default function PaginaNaoEncontrada() {
  return (
    <section className="pagina-nao-encontrada">
      <div className="erro-conteudo">
        <span className="erro-codigo">404</span>
        <h1>Página não encontrada</h1>
        <p>A página que você tentou acessar não existe ou foi movida.</p>
        <Link to='/'>Voltar para a página inicial</Link>
      </div>

      <img
        className="erro-imagem"
        src={paginaNaoEncontrada}
        alt="Ilustração de página não encontrada"
      />
    </section>
  )
}