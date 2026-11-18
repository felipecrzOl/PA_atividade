import './style.css'

export default function Footer() {
    return (
        <footer>
            <p>
                &copy; {new Date().getFullYear()} - Todos os direitos reservados. Desenvolvido por Denis Oliveira
            </p>
            <p>SENAI - BA</p>
        </footer>
    )
}