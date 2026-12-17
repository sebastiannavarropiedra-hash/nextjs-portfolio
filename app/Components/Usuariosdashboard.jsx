"use client";

import React, { useState, useEffect } from "react";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import INFO from '../Data/user';
import { useTestApi } from "./CrudSections/TestSection";
import { useGetUsuariosSection } from "./CrudSections/GetUsuariosSection";
import { useGetUsuarioByIdSection } from "./CrudSections/GetUsuarioByIdSection";
import { usePostUsuariosSection } from "./CrudSections/PostUsuariosSection";
import { usePutUpdateSection } from "./CrudSections/PutUpdateSection";
import { useDeleteLogicoSection } from "./CrudSections/DeleteLogicoSection";
import { useDeleteFisicoSection } from "./CrudSections/DeleteFisicoSection";
import { useReactivateUserSection } from "./CrudSections/ReactivateUserSection";
import '../Styles/Usuariosdashboard.css';

// Junta las herramientas y los datos usados para administrar usuarios.
function UsuariosDashboard() {
    // Estos hooks reúnen las llamadas al backend para cada acción.
    const { testResult, loading: loadingTest, handleTest } = useTestApi();
    const { usuarios = [], setUsuarios, loading: loadingGetUsuarios, handleGetUsuarios, error: errorGetUsuarios, fetchData: fetchUsuarios } = useGetUsuariosSection();
    const { userId, setUserId, usuario = [], loading: loadingGetUsuarioById, error: errorGetUsuarioById, handleSearch } = useGetUsuarioByIdSection();
    const { loading: loadingPost, handleSubmit: handleSubmitPost } = usePostUsuariosSection();
    const { loading: loadingPut, handleSubmit: handleSubmitPut } = usePutUpdateSection();
    const { userId: userIdDeleteLogico, setUserId: setUserIdDeleteLogico, handleDelete: handleDeleteLogico } = useDeleteLogicoSection();
    const { userId: userIdDeleteFisico, setUserId: setUserIdDeleteFisico, handleDelete: handleDeleteFisico } = useDeleteFisicoSection();
    const { result: resultReactivate, error: errorReactivate, handleReactivate: handleReactivateUser } = useReactivateUserSection();

    // Guardamos qué pestaña y qué usuarios están seleccionados.
    const [activeTab, setActiveTab] = useState('active'); // 'active' | 'inactive'
    const [query, setQuery] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);

    // Estos valores controlan la ventana para crear o editar un usuario.
    const [showForm, setShowForm] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({ Nombre_Usuario: '', Credencial_Espacial: '', ID_Perfil: '' });
    const [editingId, setEditingId] = useState(null);
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [isFormOpen, setIsFormOpen] = useState(false);

    // Resumen y listas separadas para mostrar usuarios activos e inactivos.
    const total = (usuarios || []).length;
    const active = (usuarios || []).filter((u) => u.Estado).length;
    const inactive = total - active;


    const sortByUserId = (firstUser, secondUser) => (
        Number(firstUser.ID_Usuario) - Number(secondUser.ID_Usuario)
    );
    const activeUsers = usuarios
        .filter((usuario) => usuario.Estado)
        .sort(sortByUserId);
    const inactiveUsers = usuarios
        .filter((usuario) => !usuario.Estado)
        .sort(sortByUserId);
    // Mostramos un máximo de 50 filas por página para mantener la tabla manejable.
    const usersPerPage = 50;
    const [activePage, setActivePage] = useState(1);
    const [inactivePage, setInactivePage] = useState(1);
    const activePageCount = Math.max(1, Math.ceil(activeUsers.length / usersPerPage));
    const inactivePageCount = Math.max(1, Math.ceil(inactiveUsers.length / usersPerPage));
    const currentActivePage = Math.min(activePage, activePageCount);
    const currentInactivePage = Math.min(inactivePage, inactivePageCount);
    const visibleActiveUsers = activeUsers.slice(
        (currentActivePage - 1) * usersPerPage,
        currentActivePage * usersPerPage
    );
    const visibleInactiveUsers = inactiveUsers.slice(
        (currentInactivePage - 1) * usersPerPage,
        currentInactivePage * usersPerPage
    );
    // Al crear, limpiamos el formulario para no reutilizar datos anteriores.
    const openCreateForm = () => {
        setSelectedUsers([]);
        setFormData({ Nombre_Usuario: "", Credencial_Espacial: "", ID_Perfil: "" });
        setIsFormOpen(true);
    };
    // Para editar o borrar pedimos que primero se seleccione exactamente una fila.
    const handleUpdateClick = () => {
        if (selectedUsers.length !== 1) {
            alert("Please select exactly one user to update.");
            return;
        }

        const selectedUser = usuarios.find(
            (user) => user.ID_Usuario === selectedUsers[0]
        );

        if (selectedUser) {
            openEditForm(selectedUser);
        }
    };

    // Copiamos a la ventana los datos de la fila que se quiere editar.
    const openEditForm = (user) => {
        setSelectedUsers([user.ID_Usuario]);
        setFormData({
            ID_Usuario: user.ID_Usuario,
            Nombre_Usuario: user.Nombre_Usuario,
            Credencial_Espacial: user.Credencial_Espacial,
            ID_Perfil: user.ID_Perfil,
        });
        setIsFormOpen(true);
    };

    // El atributo "name" de cada campo indica qué dato debe actualizarse.
    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));
    };

    // Guardamos el nuevo usuario o aplicamos los cambios al usuario seleccionado.
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        try {
            if (selectedUsers && selectedUsers.length > 0) {
                await handleSubmitPut(formData);
            } else {
                await handleSubmitPost(formData);
            }
            setIsFormOpen(false);
            setSelectedUsers([]);
            try {
                await fetchUsuarios();
            } catch {
                alert("User saved, but the user list could not be refreshed.");
            }
        } catch (err) {
            console.error(err);
            alert(err.message || "Failed to save user");
        }
    };





    // Las acciones revisan la selección, llaman al hook y luego recargan la lista.
    const handleDeactivateClick = async () => {
        if (selectedUsers.length !== 1) {
            alert("Please select exactly one user to deactivate.");
            return;
        }

        const selectedUser = usuarios.find(
            (user) => user.ID_Usuario === selectedUsers[0]
        );

        if (selectedUser) {
            try {
                const completed = await handleDeleteLogico(selectedUser.ID_Usuario);
                if (!completed) return;
                setSelectedUsers([]);
            } catch (error) {
                console.error(error);
                alert(error.message || "Failed to deactivate user");
                return;
            }
            try {
                await fetchUsuarios();
            } catch {
                alert("User deactivated, but the user list could not be refreshed.");
            }
        }
    };

    const handleReactivateClick = async () => {
        if (selectedUsers.length !== 1) {
            alert("Please select exactly one user to reactivate.");
            return;
        }

        const selectedUser = usuarios.find(
            (user) => user.ID_Usuario === selectedUsers[0]
        );

        if (selectedUser) {
            try {
                const completed = await handleReactivateUser(selectedUser.ID_Usuario);
                if (!completed) return;
                setSelectedUsers([]);
            } catch (error) {
                console.error(error);
                alert(error.message || "Failed to reactivate user");
                return;
            }
            try {
                await fetchUsuarios();
            } catch {
                alert("User reactivated, but the user list could not be refreshed.");
            }
        }
    };

    const handleDeleteClick = async () => {
        if (selectedUsers.length !== 1) {
            alert("Please select exactly one user to delete.");
            return;
        }

        const selectedUser = usuarios.find(
            (user) => user.ID_Usuario === selectedUsers[0]
        );

        if (selectedUser) {
            try {
                const completed = await handleDeleteFisico(selectedUser.ID_Usuario);
                if (!completed) return;
                setSelectedUsers([]);
            } catch (error) {
                console.error(error);
                alert(error.message || "Failed to delete user");
                return;
            }
            try {
                await fetchUsuarios();
            } catch {
                alert("User deleted, but the user list could not be refreshed.");
            }
        }
    };

    // Al abrir el panel, pedimos los usuarios para llenar las tablas.
    useEffect(() => { fetchUsuarios().catch(() => { }); }, []);

    const handleRefreshUsuarios = () => {
        fetchUsuarios().catch(() => { });
    };

    // Revisamos si el backend está disponible y repetimos la comprobación cada minuto.
    useEffect(() => {
        handleTest();

        const interval = setInterval(() => {
            handleTest();
        }, 60 * 1000);

        // Al salir de la página, detenemos el temporizador.
        return () => clearInterval(interval);
    }, [handleTest]);

    // Después de buscar un usuario, lo mostramos en la lista del dashboard.
    useEffect(() => {
        if (usuario) {
            setUsuarios([usuario]);
        }
    }, [usuario]);




    // Desde aquí se dibujan el estado del backend, el buscador y las tablas.
    return (
        <>
            <div className="usuarios-main">
                <div>
                    {loadingTest ? (
                        <span>Checking status...</span>
                    ) : testResult ? (
                        <span>Base is online <i className="fa-solid fa-circle-dot"></i></span>
                    ) : (
                        <span>Base is offline <i className="fa-solid fa-spinner"></i></span>
                    )}
                </div>
                <div className="usuarios-dashboard">
                    <div className="dashboard-header">
                        <header className="navbar navbar-dark sticky-top bg-dark flex-nowrap shadow">

                            <a className="navbar-brand">
                                <i className="fa-solid fa-person-circle-plus" ></i>
                            </a>

                            <form
                                onSubmit={handleSearch}
                                className="d-flex w-100 "
                            >
                                <input id="SearchForm"
                                    className="form-control form-control-dark"
                                    type="number"
                                    placeholder="Enter User ID"
                                    value={userId}
                                    onChange={(e) => setUserId(e.target.value)}
                                    required
                                    aria-label="Search user by ID"
                                />

                                <button
                                    type="submit"
                                    disabled={loadingGetUsuarioById}
                                    className="btn btn-outline-light ms-2"
                                >
                                    {loadingGetUsuarioById ? "Searching..." : "Search"}
                                </button>


                            </form>
                           


                            <button
                                className={`navbar-toggler d-md-none${sidebarOpen ? "" : " collapsed"}`}
                                type="button"
                                aria-controls="sidebarMenu"
                                aria-expanded={sidebarOpen}
                                aria-label="Toggle navigation"
                                onClick={() => setSidebarOpen((open) => !open)}
                            >
                                <span className="navbar-toggler-icon"></span>
                            </button>

                        </header>
                    </div>

                    <div className="dashboard-content row m-0 ">
                        {/* La misma ventana sirve para crear un usuario o editar el seleccionado. */}
                        {isFormOpen && (
                            <div
                                className="modal fade show d-block"
                                tabIndex="-1"
                                role="dialog"
                                aria-modal="true"
                            >
                                <div className="modal-dialog modal-dialog-centered">
                                    <div className="modal-content">

                                        {/* El título cambia según la acción que se esté realizando. */}
                                        <div className="modal-header">
                                            <h5 className="modal-title">
                                                {selectedUsers && selectedUsers.length > 0
                                                    ? "Editar Usuario"
                                                    : "Crear Usuario"}
                                            </h5>

                                            <button
                                                type="button"
                                                className="btn-close"
                                                onClick={() => setIsFormOpen(false)}
                                                aria-label="Close"
                                            ></button>
                                        </div>

                                        {/* Los campos guardan el nombre, la credencial y el perfil. */}
                                        <div className="modal-body">
                                            <form onSubmit={handleFormSubmit}>

                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="Nombre_Usuario"
                                                        className="form-label"
                                                    >
                                                        Nombre Usuario
                                                    </label>

                                                    <input
                                                        id="Nombre_Usuario"
                                                        name="Nombre_Usuario"
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Nombre Usuario"
                                                        value={formData.Nombre_Usuario || ""}
                                                        onChange={handleFormChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="Credencial_Espacial"
                                                        className="form-label"
                                                    >
                                                        Credencial Espacial
                                                    </label>

                                                    <input
                                                        id="Credencial_Espacial"
                                                        name="Credencial_Espacial"
                                                        type="text"
                                                        className="form-control"
                                                        placeholder="Credencial Espacial"
                                                        value={formData.Credencial_Espacial || ""}
                                                        onChange={handleFormChange}
                                                        required
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <label
                                                        htmlFor="ID_Perfil"
                                                        className="form-label"
                                                    >
                                                        ID Perfil
                                                    </label>

                                                    <input
                                                        id="ID_Perfil"
                                                        name="ID_Perfil"
                                                        type="number"
                                                        className="form-control"
                                                        placeholder="ID Perfil"
                                                        value={formData.ID_Perfil || ""}
                                                        onChange={handleFormChange}
                                                        required
                                                    />
                                                </div>

                                                {/* Estos botones guardan los cambios o cierran la ventana. */}
                                                <div className="modal-footer px-0 pb-0">
                                                    <button
                                                        type="button"
                                                        className="btn btn-secondary"
                                                        onClick={() => setIsFormOpen(false)}
                                                    >
                                                        Cancelar
                                                    </button>

                                                    <button
                                                        type="submit"
                                                        className="btn btn-primary"
                                                        disabled={loadingPost || loadingPut}
                                                    >
                                                        {loadingPost || loadingPut
                                                            ? "Saving..."
                                                            : selectedUsers && selectedUsers.length > 0
                                                                ? "Guardar"
                                                                : "Crear"}
                                                    </button>
                                                </div>

                                            </form>
                                        </div>

                                    </div>
                                </div>
                            </div>
                        )}




                        {/* El menú lateral reúne las acciones disponibles para la fila seleccionada. */}
                        <div className={`dashboard-sidebar col-lg-2 col-md-2 p-0 collapse d-md-block${sidebarOpen ? " show" : ""}`} id="sidebarMenu">
                            <div className="d-flex flex-column   bg-dark h-100 " >


                                <ul className="nav nav-pills flex-column align-items-center  ">
                                    <li>
                                        <button className="nav-link text-white" onClick={() => { openCreateForm(); setSidebarOpen(false); }}>
                                            Create <i className="fa-solid fa-plus"></i>
                                        </button>
                                    </li>

                                    <li>
                                        <button className="nav-link text-white" onClick={() => { handleUpdateClick(); setSidebarOpen(false); }}>
                                            Update <i className="fa-solid fa-pen"></i>
                                        </button>
                                    </li>

                                    <li>
                                        <button className="nav-link text-white" onClick={() => { handleDeactivateClick(); setSidebarOpen(false); }}>
                                            Deactivate <i className="fa-solid fa-ban"></i>
                                        </button>
                                    </li>

                                    <li>
                                        <button className="nav-link text-white" onClick={() => { handleReactivateClick(); setSidebarOpen(false); }}>
                                            Reactivate <i className="fa-solid fa-rotate-right"></i>
                                        </button>
                                    </li>

                                    <li>
                                        <button className="nav-link text-white" onClick={() => { handleDeleteClick(); setSidebarOpen(false); }}>
                                            Delete <i className="fa-solid fa-trash"></i>
                                        </button>
                                    </li>


                                </ul>


                            </div>
                        </div>


                        {/* Las pestañas separan las tablas de usuarios activos e inactivos. */}

                        <div className="dashboard-table col p-0 bg-dark">
                            <Tabs
                                id='usuarios-main2'
                                className='Dashboard-tabs '
                                defaultActiveKey="TablaActiva"
                            >
                                <Tab eventKey="TablaActiva" title="Usuarios activos">
                                    <div className="dashboard-table">
                                        <div className="stats align-items-center d-flex justify-content-between p-2">
                                            <button onClick={handleRefreshUsuarios} disabled={loadingGetUsuarios} className="crud-btn">
                                                {loadingGetUsuarios ? "Loading..." : "Refresh Users"}
                                            </button>

                                            <div className="stat-card">Total: {total}</div>
                                            <div className="stat-card">Activos: {active}</div>
                                            <div className="stat-card">Inactivos: {inactive}</div>
                                        </div>

                                        {errorGetUsuarios && <p className="error-message">{errorGetUsuarios}</p>}

                                        {activeUsers.length > 0 && (
                                            <div className="table-container">
                                                <table className="users-table">
                                                    <thead>
                                                        <tr>
                                                            <th>ID usuario</th>
                                                            <th>Nombre</th>
                                                            <th>ID Perfil</th>
                                                            <th>Credencial</th>
                                                            <th>Estado</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="users-table-body">
                                                        {visibleActiveUsers.map((usuario) => (
                                                            <tr key={usuario.ID_Usuario}>
                                                                {/* La casilla permite elegir la fila para editar o cambiar su estado. */}
                                                                <td>
                                                                    <input
                                                                        className="form-check-input"
                                                                        type="checkbox"
                                                                        checked={selectedUsers.includes(usuario.ID_Usuario)}
                                                                        onChange={() => {
                                                                            setSelectedUsers((current) =>
                                                                                current.includes(usuario.ID_Usuario)
                                                                                    ? current.filter((id) => id !== usuario.ID_Usuario)
                                                                                    : [...current, usuario.ID_Usuario]
                                                                            );
                                                                        }}
                                                                        aria-label={`Select user ${usuario.ID_Usuario}`}
                                                                    /> {usuario.ID_Usuario}
                                                                </td>
                                                                <td>{usuario.Nombre_Usuario}</td>
                                                                <td>{usuario.ID_Perfil}</td>
                                                                <td>{usuario.Credencial_Espacial}</td>
                                                                <td>{usuario.Estado ? "Activo" : "Inactivo"}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                        <div className="pagination-controls">
                                            <button
                                                type="button"
                                                className="crud-btn"
                                                disabled={currentActivePage === 1}
                                                onClick={() => setActivePage((page) => page - 1)}
                                            >
                                                Anterior
                                            </button>
                                            <span>Página {currentActivePage} de {activePageCount}</span>
                                            <button
                                                type="button"
                                                className="crud-btn"
                                                disabled={currentActivePage === activePageCount}
                                                onClick={() => setActivePage((page) => page + 1)}
                                            >
                                                Siguiente
                                            </button>
                                        </div>
                                    </div>
                                </Tab>
                                <Tab eventKey="TablaInactiva" title="Usuarios inactivos">
                                    <div className="dashboard-table col p-0 bg-dark">
                                        <div className="stats align-items-center d-flex justify-content-between p-2">
                                            <button onClick={handleRefreshUsuarios} disabled={loadingGetUsuarios} className="crud-btn">
                                                {loadingGetUsuarios ? "Loading..." : "Refresh Users"}
                                            </button>

                                            <div className="stat-card">Total: {total}</div>
                                            <div className="stat-card">Activos: {active}</div>
                                            <div className="stat-card">Inactivos: {inactive}</div>
                                        </div>

                                        {errorGetUsuarios && <p className="error-message">{errorGetUsuarios}</p>}

                                        {inactiveUsers.length > 0 && (
                                            <div className="table-container">
                                                <table className="users-table">
                                                    <thead>
                                                        <tr>
                                                            <th>ID usuario</th>
                                                            <th>Nombre</th>
                                                            <th>ID Perfil</th>
                                                            <th>Credencial</th>
                                                            <th>Estado</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody className="users-table-body">
                                                        {visibleInactiveUsers.map((usuario) => (
                                                            <tr key={usuario.ID_Usuario}>
                                                                {/* Esta casilla permite seleccionar la fila. */}
                                                                <td>
                                                                    <input
                                                                        className="form-check-input"
                                                                        type="checkbox"
                                                                        checked={selectedUsers.includes(usuario.ID_Usuario)}
                                                                        onChange={() => {
                                                                            setSelectedUsers((current) =>
                                                                                current.includes(usuario.ID_Usuario)
                                                                                    ? current.filter((id) => id !== usuario.ID_Usuario)
                                                                                    : [...current, usuario.ID_Usuario]
                                                                            );
                                                                        }}
                                                                        aria-label={`Select user ${usuario.ID_Usuario}`}
                                                                    /> {usuario.ID_Usuario}
                                                                </td>
                                                                <td>{usuario.Nombre_Usuario}</td>
                                                                <td>{usuario.ID_Perfil}</td>
                                                                <td>{usuario.Credencial_Espacial}</td>
                                                                <td>{usuario.Estado ? "Activo" : "Inactivo"}</td>
                                                            </tr>
                                                        ))}
                                                    </tbody>
                                                </table>
                                            </div>
                                        )}
                                        <div className="pagination-controls">
                                            <button
                                                type="button"
                                                className="crud-btn"
                                                disabled={currentInactivePage === 1}
                                                onClick={() => setInactivePage((page) => page - 1)}
                                            >
                                                Anterior
                                            </button>
                                            <span>Página {currentInactivePage} de {inactivePageCount}</span>
                                            <button
                                                type="button"
                                                className="crud-btn"
                                                disabled={currentInactivePage === inactivePageCount}
                                                onClick={() => setInactivePage((page) => page + 1)}
                                            >
                                                Siguiente
                                            </button>
                                        </div>
                                    </div>
                                </Tab>
                            </Tabs>
                        </div>
                    </div>


                </div>
            </div >




        </>
    );
}

export default UsuariosDashboard;
