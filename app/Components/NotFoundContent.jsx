import React from "react";
import "../Styles/NotFoundContent.css";

// Mensaje sencillo para cuando se visita una dirección que no existe.
function NotFoundContent() {
    return (
        <div className="NotFoundContent">
            <h1>404 - Página no encontrada</h1>
            <p>La página que estás buscando no existe.</p>
        </div>
    );
}

export default NotFoundContent;