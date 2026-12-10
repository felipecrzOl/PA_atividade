import { useEffect, useState } from "react"
import "./style.css"
import api from '../../services/api'
export default function UserPage(){
    // Criando uma lista para carregar os dados do banco de dados
    const [usuarios, setUsuarios] = useState([])

    useEffect(() => {
        async function carregarDados() {
            try{
                const response = await api.get('/clientes')
                setUsuarios(response.data)
            } catch (error){
                console.log('Erro ao buscar dados dos usuários', error)
            }
        }
        carregarDados()
    }, [])

    return(
        <div>
            <h1>Usuários cadastrados</h1>
            <p>Consulte os usuários cadastrados no sistema.</p>
        <ul>
            {usuarios.map(usuario => (
                <li key={usuario.email}>
                    <div>
                        
                    {usuario.nome}
                    {usuario.email}
                    {usuario.telefone}
                    </div>
                </li>
            ))}
        </ul>
        </div>
    )
}