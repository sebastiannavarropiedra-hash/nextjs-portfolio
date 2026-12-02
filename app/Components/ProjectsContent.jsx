import React from 'react';
import '../Styles/ProjectsContent.css';
import INFO from '../Data/user';

import UsuariosDashboard from './Usuariosdashboard';

// Presenta el nombre del proyecto y carga el panel de usuarios.
function ProjectsContent() {

    return (
        <div className="projects-content dashboard-container container-fluid">
            <h1 className="dashboard-title">{INFO.projects[0].title}</h1>
            <div className="crud-sections-container">
                {/* El panel contiene las tablas y las acciones para cada usuario. */}
                <UsuariosDashboard />
            </div>
        </div>
    );
}

export default ProjectsContent;
