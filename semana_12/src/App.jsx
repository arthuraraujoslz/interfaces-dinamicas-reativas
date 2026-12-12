import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Detalhes from './pages/Detalhes.jsx'
import Home from './pages/Home.jsx'
import Listagem from './pages/Listagem.jsx'
import PaginaNaoEncontrada from './pages/PaginaNaoEncontrada.jsx'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="listagem" element={<Listagem />} />
          <Route path="item/:id" element={<Detalhes />} />
          <Route path="*" element={<PaginaNaoEncontrada />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
