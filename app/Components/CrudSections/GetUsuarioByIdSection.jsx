// Este hook busca una persona por su número y guarda el resultado o el error.

import React, { useState } from 'react';
import { getUsuarioById } from '../../services/apiService';

export function useGetUsuarioByIdSection() {
  // El formulario comparte el número buscado y el resultado con el dashboard.
  const [userId, setUserId] = useState('');
  const [usuario, setUsuario] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);



  // Buscamos solo cuando la persona envía el formulario.
  const handleSearch = async (e) => {

        e.preventDefault();

        if (!userId) return null;

        setLoading(true);
        setError(null);

        try {

            const data = await getUsuarioById(userId);

            // La API puede devolver una lista o un solo objeto; tomamos el primer caso.
            const usuarioEncontrado =
                Array.isArray(data.datos)
                    ? data.datos[0]
                    : data.datos || data;

            setUsuario(usuarioEncontrado || null);

            if (!usuarioEncontrado) {
                setError("Usuario no encontrado");
                return null;
            }

            return usuarioEncontrado;

        } catch (err) {

            console.error(err);

            setError("Failed to fetch user");
            setUsuario(null);

            return null;

        } finally {

            setLoading(false);

        }
    };

  // El componente usa estos valores para mostrar la búsqueda y su resultado.
  return { userId, setUserId, usuario, loading, error, handleSearch };
}
// La interfaz de búsqueda está en Usuariosdashboard.jsx.
export default function GetUsuarioByIdSection() {
  return null;
}
