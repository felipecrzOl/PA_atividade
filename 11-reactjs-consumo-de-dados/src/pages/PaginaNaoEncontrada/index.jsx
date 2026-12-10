import "./style.css"
import { Link } from "react-router-dom"
import "../../assets/paginaNaoEncontrada"
export default function PaginaNaoEncontrada(){
    return(
        <section className="pagina-nao-encontrada">
            <h1>404</h1>
            <img src={PaginaNaoEncontrada} alt="Página não encontrada" />
            <Link to='/'>Voltar para a página inicial</Link>
        </section>
    )
}