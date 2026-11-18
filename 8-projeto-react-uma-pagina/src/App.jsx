import './App.css'
import Footer from './components/Footer'
import Header from './components/Header'
import HomePage from './pages/Homepage'

function App() {
  return (
    // fragment
    // O fragment é um recurso que permite por muitos outros comandos. Sem ele o camando retornará apenas um elemento
    <>
    <Header />
    <main>
      <HomePage />
    </main>
      <Footer />
    </>
  )
}

export default App
