import { Route, Routes } from "react-router-dom";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Home from "./Pages/home/Home";
import Login from "./Pages/login/Login";
import ListaProdutos from "./Pages/listaProdutos/ListaProdutos";
import AdmProdutos from "./Pages/admProdutos/AdmProdutos";
import DetProduto from "./Pages/detProduto/DetProduto";


export default function App() {
  return (
    <>
     <Header/>
              <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/produtos" element={<ListaProdutos/>}/>
                <Route path="/admprodutos" element={<AdmProdutos/>}/>
                <Route path="/detalheProduto/:id" element={<DetProduto/>}/>
                <Route path="/login" element={<Login/>}/>
                <Route path="*" 
                element={
                    <div>
                        <img className="container-notfound" src="" alt="Imagem de não encontrado"/>
                    </div>
                }/>
              </Routes>
     <Footer/>
    </>
  )
}
