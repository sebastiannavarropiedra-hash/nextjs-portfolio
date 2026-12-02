import React from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ContactContent from '../Components/ContactContent';
import '../Styles/Contact.css';
import ParticlesBackground from '../Components/ParticlesBackground';

// Combina el formulario de contacto con la navegación y el pie de página.
function Contact() {
    return (
        <>
            <div className='ContactContainer'>
                <ParticlesBackground />

                <Navbar active="Contact" />

                {/* El formulario y las redes se mantienen juntos en este componente. */}
                <div className="ContactContent">
                    <ContactContent />
                </div>

                <Footer />

            </div>

        </>
    );
}

export default Contact;
