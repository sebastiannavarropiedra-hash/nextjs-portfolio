// Este hook prepara los datos y envía al backend la solicitud para crear un usuario.

import React, { useState } from "react";
import { crearUsuario } from "../../services/apiService";

export function usePostUsuariosSection() {
  // Los valores empiezan vacíos y se actualizan mientras se completa el formulario.
  const [formData, setFormData] = useState({
    Nombre_Usuario: "",
    Credencial_Espacial: "",
    ID_Perfil: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Guarda en el estado el valor del campo que acaba de cambiar.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Envía el formulario y lo limpia cuando el backend confirma la creación.
  const handleSubmit = async (eventOrData) => {
    const isFormEvent = typeof eventOrData?.preventDefault === "function";
    if (isFormEvent) eventOrData.preventDefault();
    const userData = isFormEvent ? formData : eventOrData || formData;
    setLoading(true);
    try {
      const data = await crearUsuario(userData);
      setResult(data);
      setFormData({
        Nombre_Usuario: "",
        Credencial_Espacial: "",
        ID_Perfil: "",
      });
      return data;
    } catch (error) {
      console.error(error);
      setResult({ error: error.message || "Failed to create user" });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Compartimos estado y funciones para que el dashboard controle la ventana.
  return {
    loading,
    result,
    formData,
    setFormData,
    handleChange,
    handleSubmit,
  };
}
// El formulario visible está en el dashboard, que reutiliza este hook.
export default function PostUsuariosSection() {
  return null;
}
