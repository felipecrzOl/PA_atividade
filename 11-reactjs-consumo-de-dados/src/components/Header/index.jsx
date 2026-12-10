import { Link, NavLink } from "react-router-dom"
import "./Header.css"

export default function Header(){
    return(
        <>
        <header>
        <Link to="/">Gestão SENAI</Link>

        <nav>
            <NavLink to="/cadastrar">cadastrar</NavLink>
            <NavLink to ="/clientes">clientes</NavLink>
        </nav>
        </header>
        </>
    )
}