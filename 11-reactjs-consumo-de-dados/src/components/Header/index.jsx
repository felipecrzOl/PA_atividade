import { Link, NavLink } from "react-router-dom"
import "./Header.css"

export default function Header(){
    return(
        <>
        <header>
        <Link to="/">Gestãp SENAI</Link>

        <nav>
            <NavLink to="/cadastrar">Cadastrar</NavLink>
            <NavLink tp ="/clientes">Clientes</NavLink>
        </nav>
        </header>
        </>
    )
}