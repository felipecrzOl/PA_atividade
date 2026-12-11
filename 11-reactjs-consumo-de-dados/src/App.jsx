import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import CadastrarPage from './pages/CadastrarPage'
import UserPage from './pages/UserPage'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada'


function App() {  
  
  return (
    <BrowserRouter>
    <div className="app-shell">
      <Header />
      <main className="app-main">
      <Routes>
        <Route path='/' element ={<HomePage />}/>
        <Route path='/cadastrar' element ={<CadastrarPage />}/>
        <Route path='/clientes' element ={<UserPage />}/>
        <Route path='*' element={<PaginaNaoEncontrada />}/>
      </Routes>
      </main>
      <Footer />
    </div>
    </BrowserRouter>
  )
}

export default App
