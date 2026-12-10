import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import Cadastrar from './pages/CadastrarPage'
import UserPage from './pages/UserPage'


function App() {
  
  return (
    <>
    <BrowserRouter>
    <Header />
    <main>
      <Routes>
        <Route path='/' element ={<HomePage />}/>
        <Route path='/cadastrar' element ={<Cadastrar />}/>
        <Route path='/clientes' element ={<UserPage />}/>
        <Route path='*' element={<PaginaNaoEncontrada />}/>
      </Routes>
    </main>
    <Footer />
    </BrowserRouter>
    </>
  )
}

export default App
