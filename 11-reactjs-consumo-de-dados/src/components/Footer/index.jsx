import "./Footer.css"

export default function Footer(){
    const anoAtual = new Date().getFullYear()

    return(
        <>
        <footer className="site-footer">
        <p>&copy; {anoAtual} <strong>SENAI Bahia</strong></p>
        <p>Gestão de clientes</p>
        </footer>
        </>
    )
}