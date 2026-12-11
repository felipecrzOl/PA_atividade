import { Link, NavLink } from "react-router-dom"
import "./Header.css"

export default function Header(){
    return(
        <header className="site-header">
            <Link className="brand" to="/" aria-label="Ir para a página inicial">
                <span className="brand-mark">S</span>
                <span>
                    <strong>Gestão</strong>
                    <small>SENAI</small>
                </span>
            </Link>

            <nav className="main-nav" aria-label="Navegação principal">
                <NavLink to="/cadastrar">Cadastrar</NavLink>
                <NavLink to="/clientes">Clientes</NavLink>
            </nav>
        </header>
    )
}