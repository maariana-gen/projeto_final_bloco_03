import { BrowserRouter, Route, Routes } from "react-router-dom"

import Footer from "./components/footer/Footer"
import Navbar from "./components/navbar/Navbar"

import Home from "./pages/home/Home"
import ListaCategorias from "./components/categorias/listacategorias/ListaCategorias"
import FormularioCategoria from "./components/categorias/formulariocategoria/FormularioCategoria"
import DeletarCategoria from "./components/categorias/deletarcategoria/DeletarCategoria"

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/categorias" element={<ListaCategorias />} />
        <Route path="/cadastrarcategoria" element={<FormularioCategoria />} />
        <Route path="/editarcategoria/:id" element={<FormularioCategoria />} />
        <Route path="/deletarcategoria/:id" element={<DeletarCategoria />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  )
}

export default App