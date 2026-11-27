import React, { useState, useEffect } from 'react';
import { usuarioService } from '../services/usuarioService';

export default function UserProfile() {
  const [perfil, setPerfil] = useState(null);
  const [nombre, setNombre] = useState('');
  const [editando, setEditando] = useState(false);
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  useEffect(() => {
    let activo = true;
    usuarioService
      .obtenerPerfil()
      .then((data) => {
        if (!activo) return;
        setPerfil(data || {});
        setNombre(data?.nombre || '');
      })
      .catch(() => {
        if (activo) setError('Error al cargar la información del usuario.');
      })
      .finally(() => {
        if (activo) setCargando(false);
      });
    return () => {
      activo = false;
    };
  }, []);

  const handleGuardar = async (e) => {
    e.preventDefault();
    if (guardando) return;
    try {
      setGuardando(true);
      setMensajeExito('');
      const actualizado = await usuarioService.actualizarPerfil({ nombre });
      setPerfil(actualizado);
      setEditando(false);
      setMensajeExito('Datos actualizados correctamente.');
    } catch {
      setError('No se pudo actualizar el perfil.');
    } finally {
      setGuardando(false);
    }
  };

  if (cargando) return <p>Cargando perfil...</p>;
  if (error) return <div role="alert">{error}</div>;

  return (
    <div className="card p-4 shadow-sm border-0">
      <h2 className="fw-bold mb-3">Perfil de Usuario</h2>
      {mensajeExito && <div className="alert alert-success">{mensajeExito}</div>}
      <p><strong>Correo:</strong> {perfil?.correo || 'Sin correo'}</p>
      <p><strong>Rol:</strong> {perfil?.rol || 'CLIENTE'}</p>

      {editando ? (
        <form onSubmit={handleGuardar}>
          <div className="mb-3">
            <label htmlFor="nombre-perfil" className="form-label">Nombre</label>
            <input
              id="nombre-perfil"
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
            />
          </div>
          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-danger w-auto" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar'}
            </button>
            <button type="button" className="btn btn-secondary w-auto" onClick={() => setEditando(false)}>
              Cancelar
            </button>
          </div>
        </form>
      ) : (
        <>
          <p><strong>Nombre:</strong> {perfil?.nombre || 'Usuario'}</p>
          <button type="button" className="btn btn-dark w-auto" onClick={() => setEditando(true)}>
            Editar
          </button>
        </>
      )}
    </div>
  );
}
