import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import App from './App'
import Arvore from './page/Arvore'
import Historia from './page/Historia'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <nav className="nav">
        <Link to="/">Início</Link>
        <Link to="/arvore">Árvore Genealógica</Link>
        <Link to="/historia">História de Pompílio e Lourdes</Link>
      </nav>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/arvore" element={<Arvore />} />
        <Route path="/historia" element={<Historia />} />
      </Routes>
      <footer className="wrap"><p>Família Alves - Ebenézer. Pesquisa genealógica em andamento, fato separado de inferência.</p></footer>
    </BrowserRouter>
  </React.StrictMode>
)
