import { useState } from 'react';
import { updateUsuario } from '../../services/apiService';

// Este hook guarda los cambios del formulario y los envía para actualizar un usuario.
export function usePutUpdateSection() {
  // Estos valores se rellenan con los datos del usuario seleccionado.
  const [formData, setFormData] = useState({
    ID_Usuario: '',
    Nombre_Usuario: '',
    Credencial_Espacial: '',
    ID_Perfil: '',
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Actualiza únicamente el campo que la persona está editando.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Envía los cambios y conserva la respuesta para que la interfaz pueda mostrarla.
  const handleSubmit = async (eventOrData) => {
    const isFormEvent = typeof eventOrData?.preventDefault === 'function';
    if (isFormEvent) eventOrData.preventDefault();
    const userData = isFormEvent ? formData : eventOrData || formData;
    setLoading(true);

    try {
      const data = await updateUsuario(userData);
      setResult(data);
      return data;
    } catch (error) {
      console.error(error);
      setResult({ error: error.message || "Failed to update user" });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // El dashboard recibe todo lo necesario para mostrar y enviar el formulario.
  return { formData, setFormData, loading, result, handleChange, handleSubmit };
}
