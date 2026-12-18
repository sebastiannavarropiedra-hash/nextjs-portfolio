// Este hook vuelve a activar a una persona que antes se había desactivado.

import React, { useState } from "react";
import { reactivarUsuario } from "../../services/apiService";

export function useReactivateUserSection() {
  // Guardamos el número de la persona y el estado de la solicitud.
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Pedimos confirmación antes de volver a incluirla entre los usuarios activos.
  const handleReactivate = async (eventOrId) => {
    const isFormEvent = typeof eventOrId?.preventDefault === "function";
    if (isFormEvent) eventOrId.preventDefault();
    const id = isFormEvent ? userId : eventOrId || userId;
    if (!id) return false;

    if (!window.confirm("Are you sure you want to reactivate this user?"))
      return false;

    setLoading(true);
    try {
      const data = await reactivarUsuario(id);
      setResult(data);
      setUserId("");
      return true;
    } catch (error) {
      console.error(error);
      setResult({ error: error.message || "Failed to reactivate user" });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // El dashboard utiliza estos valores para completar la acción.
  return {
    loading,
    result,
    userId,
    setUserId,
    handleReactivate,
  };
}

// El botón que inicia la reactivación está en Usuariosdashboard.jsx.
export default function ReactivateUserSection() {
  return null;
}
