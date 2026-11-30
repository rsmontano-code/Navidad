import {useState} from "react";
import "./Estados.css"
function Estados(){
    const [galletas,setGalletas]=useState(0);
    const agrearGalletas=()=>{
        setGalletas(galletas+1)
    }
    return(
        <div>
            <h1>Galletas navideñas horneadas: {galletas}</h1>
            <button onClick={agrearGalletas}><h5>Hornear galleta</h5></button>
            <br />
            <br />
            <img src="./14.jpg" alt="" />
        </div>
    );
}
export default Estados;