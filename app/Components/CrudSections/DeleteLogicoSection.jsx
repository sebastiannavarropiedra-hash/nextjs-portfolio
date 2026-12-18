// Este hook marca a una persona como inactiva sin borrar su información.

import React, { useState } from "react";
import { deleteLogico } from "../../services/apiService";

export function useDeleteLogicoSection() {
  // Guardamos el número seleccionado y el estado de la operación.
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Pedimos confirmación porque este cambio afecta quién aparece como activo.
  const handleDelete = async (eventOrId) => {
    const isFormEvent = typeof eventOrId?.preventDefault === "function";
    if (isFormEvent) eventOrId.preventDefault();
    const id = isFormEvent ? userId : eventOrId || userId;
    if (!id) return false;

    if (
      !window.confirm(
        "Are you sure you want to mark this user as inactive(Wont appear on active users list)?"
      )
    )
      return false;

    setLoading(true);
    try {
      const data = await deleteLogico(id);
      setResult(data);
      setUserId("");
      return true;
    } catch (error) {
      console.error(error);
      setResult({ error: error.message || "Failed to delete user logically" });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // El dashboard usa estos valores para controlar la acción y actualizar la lista.
  return { userId, setUserId, loading, result, handleDelete };
}

// El botón y la confirmación se muestran desde Usuariosdashboard.jsx.
export default function DeleteLogicoSection() {
  return null;
}
