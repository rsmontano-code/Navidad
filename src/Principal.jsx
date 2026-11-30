import {BrowserRouter, Route,Routes,Link} from "react-router-dom";
import "./Principal.css";
import Cardilla from "./Cardilla.jsx";
import Carrusel from "./Carrusel.jsx";
import Imagenes from "./Imagenes.jsx";
import Estados from "./Estados.jsx";
import RedesSociales from "./Redes.jsx";
import Historia from "./Historia.jsx";
function Pag0(){
    return(
        <div>
            <Cardilla tit="Santa" desc="Papá Noel, ​ conocido también como Santa Claus, ​ Viejito Pascuero, ​ Colacho, ​ San Nicolás​ o simplemente Santa, es un personaje legendario​ originario del cristianismo occidental, conocido por repartir regalos a niños durante las noches de Nochebuena y Navidad." img="./1.jpg"/>
            <Cardilla tit="Arbol de Navidad" desc="Un árbol de Navidad pequeño es una versión compacta y decorativa del tradicional árbol navideño, pensada para aportar ambiente festivo en espacios reducidos, escritorios, mesas o estanterías sin ocupar mucho lugar." img="./4.jpg"/>
        </div>
    );
}
function Pag1(){
    return(
        <div>
            <Carrusel/>
        </div>
    );
}
function Pag2(){
    return(
        <div>
            <Imagenes/>
        </div>
    );
}
function Pag3(){
    return(
        <div>
            <Estados/>
        </div>
    );
}
function Pag4(){
    return(
        <div>
            <Historia/>
        </div>
    );
}
function Principal(){
    return(
        <div className="padre">
            <div className="c1">
                <h1>Navidad</h1>
            </div>
            <div className="c2">
                <ul>
                    <li><Link to="/">Bienvenida</Link></li>
                    <li><Link to="/PAG1">Bootstrap</Link></li>
                    <li><Link to="/PAG2">Imagenes</Link></li>
                    <li><Link to="/PAG3">Estados</Link></li>
                    <li><Link to="/PAG4">Historia</Link></li>
                </ul>
            </div>
            <div className="c3">
                <Routes>
                    <Route path="/" element={<Pag0/>}/>
                    <Route path="/PAG1" element={<Pag1/>}/>
                    <Route path="/PAG2" element={<Pag2/>}/>
                    <Route path="/PAG3" element={<Pag3/>}/>
                    <Route path="/PAG4" element={<Pag4/>}/>
                    <Route path="*" element={<h1>No encontrado</h1>}/>
                </Routes>
            </div>
            <div className="c4">
                <RedesSociales/>
            </div>
            <div className="c5">
                <h3>Raquel Sonia Montaño Berdeja</h3>
            </div>
        </div>
    );
}
export default Principal;