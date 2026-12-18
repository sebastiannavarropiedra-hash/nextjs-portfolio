// Este hook borra un registro de forma permanente; a diferencia de desactivarlo, no se puede recuperar.

import React, { useState } from "react";
import { deleteFisico } from "../../services/apiService";

export function useDeleteFisicoSection() {
  // Guardamos el número seleccionado y el estado de la operación.
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  // Antes de borrar, pedimos confirmación para evitar una acción accidental.
  const handleDelete = async (eventOrId) => {
    const isFormEvent = typeof eventOrId?.preventDefault === "function";
    if (isFormEvent) eventOrId.preventDefault();
    const id = isFormEvent ? userId : eventOrId || userId;
    if (!id) return false;

    if (
      !window.confirm(
        "WARNING: This will permanently delete the user from the database. you could lose your job"
      )
    ) {
      return false;
    }

    setLoading(true);
    try {
      const data = await deleteFisico(id);
      setResult(data);
      setUserId("");
      return true;
    } catch (error) {
      console.error(error);
      setResult({
        error: error.message || "Failed to delete user permanently",
      });
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // El dashboard recibe el estado y la función que realiza el borrado.
  return { userId, setUserId, loading, result, handleDelete };
}

// La acción visible está en Usuariosdashboard.jsx.
export default function DeleteFisicoSection() {
  return null;
}
