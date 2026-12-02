import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import '../Styles/Projects.css';
import ProjectsContent from '../Components/ProjectsContent';
import ParticlesBackground from '../Components/ParticlesBackground';


// Arma la página que contiene el panel para administrar usuarios.
function Projects() {
    return (
        <>
            <div className='ProjectsContainer'>
                <ParticlesBackground />

                {/* La barra marca Projects como la sección actual. */}
                <Navbar active="Projects" />

                {/* El panel concentra las herramientas para trabajar con usuarios. */}
                <div className="ProjectsContent">
                    <ProjectsContent />
                </div>

                <Footer />

            </div>
        </>
    );
}

export default Projects;
