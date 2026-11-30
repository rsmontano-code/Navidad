import "./Historia.css"
function Historia(){
    return(
        <div className="cartilla">
        <div>
                <div className="card" style={{ width: '18rem' }}>
            <img src="./16.jpg" className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">Santa Claus</h5>
                <p className="card-text">Nació en el siglo III a partir de Nicolás de Mira, un obispo generoso de la actual Turquía. Su historia se mezcló con mitos nórdicos (como el dios Odín) y la tradición neerlandesa de Sinterklaas. Al llegar a América, escritores e ilustradores del siglo XIX le dieron su trineo, sus renos y su aspecto alegre.</p>
                    <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal">
                    Dato Curioso
                    </button>
                    <div className="modal fade" id="exampleModal" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel">Sabias que...</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            Es un mito que Coca-Cola inventara su traje rojo y blanco; ese aspecto ya era popular antes de que la marca lo usara en su publicidad.
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                        </div>
                    </div>
                    </div>
            </div>
            </div>
        </div>

        <div>
            <div className="card" style={{ width: '18rem' }}>
            <img src="./15.png" className="card-img-top" alt="..."/>
            <div className="card-body">
                <h5 className="card-title">Galletas de jengibre</h5>
                <p className="card-text">La raíz llegó a Europa desde China por la Ruta de la Seda y los monjes medievales empezaron a hornearla en panes especiados. Las famosas casitas surgieron en Alemania en el siglo XVI y se dispararon en popularidad gracias al cuento Hansel y Gretel de los hermanos Grimm.</p>
                    <button type="button" className="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModal1">
                    Dato Curioso
                    </button>
                    <div className="modal fade" id="exampleModal1" tabindex="-1" aria-labelledby="exampleModalLabel1" aria-hidden="true">
                    <div className="modal-dialog">
                        <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title fs-5" id="exampleModalLabel1">Sabias que...</h1>
                            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>
                        <div className="modal-body">
                            Se atribuye a la reina Isabel I de Inglaterra la invención de los muñecos de jengibre; mandaba hornear galletas con la apariencia exacta de sus invitados ilustres para agasajarlos en sus banquetes.
                        </div>
                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Cerrar</button>
                        </div>
                        </div>
                    </div>
                    </div>
            </div>
            </div>
        </div>
        </div>
    );
}
export default Historia;