import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import { ThemeProvider } from './contexts/ThemeContext.jsx'
import Contato from './pages/Contato.jsx'
import Home from './pages/Home.jsx'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada.jsx'
import Projetos from './pages/Projetos.jsx'

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="projetos" element={<Projetos />} />
            <Route path="contato" element={<Contato />} />
            <Route path="*" element={<PaginaNaoEncontrada />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  )
}

export default App
