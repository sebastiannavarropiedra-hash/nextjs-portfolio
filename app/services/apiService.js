// Aquí reunimos las llamadas al backend para que los componentes las puedan reutilizar.
const API_BASE_URL = "/api/backend";

// Incluimos las cookies porque ahí viaja la sesión de la persona que inició sesión.
const apiFetch = (url, options = {}) =>
  fetch(url, {
    ...options,
    credentials: "include",
  });

// Convierte la respuesta en datos y avisa cuando el servidor devuelve un error.
const readResponse = async (response) => {
  const data = await response.json().catch(() => null);

  if (!response.ok || data?.error) {
    throw new Error(
      data?.error || data?.message || `Request failed (${response.status})`
    );
  }

  return data;
};

// Comprueba si el backend está disponible.
export const testApi = async () => {
  const response = await apiFetch(`${API_BASE_URL}/test`);
  return readResponse(response);
};

// Envía los datos de una persona nueva.
export const crearUsuario = async (userData) => {
  const response = await apiFetch(`${API_BASE_URL}/usuarios`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return readResponse(response);
};

// Pide la lista de personas guardadas.
export const getUsuarios = async () => {
  const response = await apiFetch(`${API_BASE_URL}/usuarios`);
  return readResponse(response);
};

// Busca una persona usando su número de usuario.
export const getUsuarioById = async (id) => {
  const response = await apiFetch(`${API_BASE_URL}/usuarios/${id}`);
  return readResponse(response);
};

// Envía al backend los datos actualizados de una persona.
export const updateUsuario = async (userData) => {
  const response = await apiFetch(`${API_BASE_URL}/update`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  return readResponse(response);
};

// Desactiva el registro sin borrar sus datos.
export const deleteLogico = async (id) => {
  const response = await apiFetch(`${API_BASE_URL}/usuarios/logico/${id}`, {
    method: "DELETE",
  });
  return readResponse(response);
};

// Vuelve a activar un registro que estaba inactivo.
export const reactivarUsuario = async (id) => {
  const response = await apiFetch(`${API_BASE_URL}/usuarios/reactivar/${id}`, {
    method: "PUT",
  });
  return readResponse(response);
};

// Borra el registro de forma permanente; esta acción no se puede deshacer.
export const deleteFisico = async (id) => {
  const response = await apiFetch(`${API_BASE_URL}/usuarios/fisico/${id}`, {
    method: "DELETE",
  });
  return readResponse(response);
};

export async function sendEmail(emailData) {
  const response = await apiFetch(`${API_BASE_URL}/sendemail`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(emailData),
  });

  // Devolvemos también el estado HTTP para que el formulario explique el resultado.
  const json = await response.json().catch(() => null);
  return { ok: response.ok, status: response.status, body: json };
}

// Inicia sesión; el navegador recibe la cookie de sesión desde la ruta de Next.js.
export const login = async (email, password) => {
  const response = await apiFetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  return readResponse(response);
};

// Comprueba si la cookie actual corresponde a una sesión válida.
export const getSession = async () => {
  const response = await apiFetch(`${API_BASE_URL}/auth/session`);

  if (response.status === 401) {
    return { authenticated: false, user: null };
  }

  return readResponse(response);
};

// Cierra la sesión en el backend y pide que se elimine la cookie.
export const logout = async () => {
  const response = await apiFetch(`${API_BASE_URL}/auth/logout`, {
    method: "POST",
  });
  return readResponse(response);
};
