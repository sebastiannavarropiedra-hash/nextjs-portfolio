import React from 'react';
import '../Styles/Particles.css';

// Calcula tamaños variados para que las burbujas no se vean todas iguales.
const particleOffsets = Array.from({ length: 22 }, (_, index) => ((index * 7) % 16) + 2);

// Dibuja el fondo decorativo que comparten varias páginas.
function ParticlesBackground() {
  return (
    <div className="particlesContainer ">
      <div className="bubbles">
        {/* Cada número controla el tamaño de una burbuja en el CSS. */}
        {particleOffsets.map((size, i) => (
          <span key={i} style={{ '--i': size }}></span>
        ))}
      </div>
    </div>
  );
}

export default ParticlesBackground;
