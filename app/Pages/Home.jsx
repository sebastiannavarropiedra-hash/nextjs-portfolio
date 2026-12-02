import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import HomeContent from '../Components/HomeContent';
import '../Styles/Home.css';
import ParticlesBackground from '../Components/ParticlesBackground';

// Junta el fondo, la navegación, el contenido principal y el pie de página.
function Home() {



    return (

        <>
            <div className='HomeContainer'>

                <ParticlesBackground />
                <Navbar active="Home" />
                
                {/* El contenido de bienvenida vive en su propio componente. */}
                <div className="HomeContent">
                    <HomeContent />
                </div>

                <Footer />

            </div>
        </>
    );
}

export default Home;
