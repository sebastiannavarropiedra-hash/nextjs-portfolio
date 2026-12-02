// Este hook comprueba si el frontend puede comunicarse con el backend.

import React, { useCallback, useState } from 'react';
import { testApi } from '../../services/apiService';

export function useTestApi() {
  // Guardamos la respuesta para que la pantalla pueda mostrar el estado.
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);

  // Esta función consulta la API y siempre termina quitando el estado de carga.
  const handleTest = useCallback(async () => {
    setLoading(true);
    try {
      const data = await testApi();
      setTestResult(data);
      return data;
    } catch (error) {
      console.error(error);
      const errObj = { error: 'Failed to connect', details: error?.message };
      setTestResult(errObj);
      throw errObj;
    } finally {
      setLoading(false);
    }
  }, []);

  return { testResult, loading, handleTest };
}

// La lógica se usa desde el dashboard; este componente vacío se conserva por compatibilidad.
export default function TestSection() {
  return null;
}
