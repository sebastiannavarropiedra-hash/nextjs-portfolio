// Aquí se guarda la lógica para traer la lista de usuarios y volver a cargarla.

import React, { useCallback, useEffect, useState } from "react";
import { getUsuarios } from "../../services/apiService";

export function useGetUsuariosSection() {
  // Datos y avisos que la pantalla usa mientras espera la respuesta.
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // También se puede llamar esta función desde el botón "Refresh Users".
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getUsuarios();
      const users = Array.isArray(data?.datos) ? data.datos : [];
      setUsuarios(users);
      setError(null);
      return users;
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to fetch users");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  // La primera vez que aparece el panel, pedimos la lista automáticamente.
  useEffect(() => {
    const loadUsers = async () => {
      // Initial loading is already active; update it after this request settles.
      try {
        const data = await getUsuarios();
        const users = Array.isArray(data?.datos) ? data.datos : [];
        setUsuarios(users);
        setError(null);
      } catch (err) {
        console.error(err);
        setError(err.message || "Failed to fetch users");
      } finally {
        setLoading(false);
      }
    };

    void loadUsers();
  }, []);

  // Compartimos los datos y sus controles con el dashboard.
  return { usuarios, loading, error, fetchData, setUsuarios };
}

// El dashboard contiene la tabla; aquí exportamos el hook que la alimenta.
export default function GetUsuariosSection() {
  return null;
}
