import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const Salas = () => {
  const [salas, setSalas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSala, setEditingSala] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTipo, setFilterTipo] = useState('');
  const [filterDisponible, setFilterDisponible] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    codigo: '',
    ubicacion: '',
    capacidad: '',
    tipo: '',
    equipamiento: '',
    disponible: true,
    precio_por_hora: 0,
    caracteristicas: {},
    descripcion: '',
    foto_url: '',
    contacto_responsable: ''
  });

  useEffect(() => {
    loadSalas();
  }, []);

  const loadSalas = async () => {
    setLoading(true);
    try {
      const response = await apiService.getAll('salas');
      setSalas(response.data || response.salas || response);
    } catch (error) {
      console.error('Error al cargar salas:', error);
      setSalas([]);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Convertir equipamiento de array a string si es necesario
      const equipamientoString = Array.isArray(formData.equipamiento) 
        ? formData.equipamiento.join(', ') 
        : formData.equipamiento;

      const dataToSubmit = {
        ...formData,
        capacidad: parseInt(formData.capacidad),
        precio_por_hora: parseFloat(formData.precio_por_hora) || 0,
        equipamiento: equipamientoString,
        caracteristicas: typeof formData.caracteristicas === 'string' 
          ? JSON.parse(formData.caracteristicas || '{}') 
          : formData.caracteristicas
      };
      
      if (editingSala) {
        await apiService.update('salas', editingSala.id, dataToSubmit);
        alert('✅ Sala actualizada exitosamente');
      } else {
        await apiService.create('salas', dataToSubmit);
        alert('✅ Sala creada exitosamente');
      }
      loadSalas();
      resetForm();
    } catch (error) {
      console.error('Error al guardar sala:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Error desconocido';
      alert('❌ Error al guardar sala: ' + errorMessage);
    }
  };

  const handleEdit = (sala) => {
    setEditingSala(sala);
    setFormData({
      nombre: sala.nombre,
      codigo: sala.codigo,
      ubicacion: sala.ubicacion,
      capacidad: sala.capacidad.toString(),
      tipo: sala.tipo,
      equipamiento: sala.equipamiento || '',
      disponible: sala.disponible,
      precio_por_hora: sala.precio_por_hora || 0,
      caracteristicas: sala.caracteristicas || {},
      descripcion: sala.descripcion || '',
      foto_url: sala.foto_url || '',
      contacto_responsable: sala.contacto_responsable || ''
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta sala?')) {
      try {
        await apiService.delete('salas', id);
        alert('✅ Sala eliminada exitosamente');
        loadSalas();
      } catch (error) {
        console.error('Error completo:', error);
        console.error('Response data:', error.response?.data);
        
        // Extraer el mensaje del servidor
        let errorMessage = 'Error desconocido';
        
        if (error.response?.data?.error) {
          errorMessage = error.response.data.error;
        } else if (error.response?.data?.message) {
          errorMessage = error.response.data.message;
        } else if (error.message) {
          errorMessage = error.message;
        }
        
        if (error.response?.status === 400) {
          alert(`⚠️ No se puede eliminar:\n\n${errorMessage}\n\nEsto es normal si la sala tiene conferencias asociadas.`);
        } else {
          alert(`❌ Error al eliminar sala:\n\n${errorMessage}`);
        }
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      codigo: '',
      ubicacion: '',
      capacidad: '',
      tipo: '',
      equipamiento: '',
      disponible: true,
      precio_por_hora: 0,
      caracteristicas: {},
      descripcion: '',
      foto_url: '',
      contacto_responsable: ''
    });
    setEditingSala(null);
    setShowModal(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const tipos = [...new Set(salas.map(s => s.tipo))];
  
  const filteredSalas = salas.filter(sala => {
    const matchesSearch = sala.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sala.ubicacion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTipo = !filterTipo || sala.tipo === filterTipo;
    const matchesDisponible = filterDisponible === '' || 
                            (filterDisponible === 'true' ? sala.disponible : !sala.disponible);
    return matchesSearch && matchesTipo && matchesDisponible;
  });

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold">
            <i className="bi bi-building text-primary me-2"></i>
            Gestión de Salas
          </h2>
          <p className="text-muted">Administra los espacios y auditorios para tus eventos</p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Nueva Sala
        </button>
      </div>

      {/* Filtros */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-4">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar salas..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterTipo}
                onChange={(e) => setFilterTipo(e.target.value)}
              >
                <option value="">Todos los tipos</option>
                {tipos.map(tipo => (
                  <option key={tipo} value={tipo}>
                    {tipo}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterDisponible}
                onChange={(e) => setFilterDisponible(e.target.value)}
              >
                <option value="">Todas las salas</option>
                <option value="true">Disponibles</option>
                <option value="false">No disponibles</option>
              </select>
            </div>
            <div className="col-md-2">
              <div className="text-muted">
                Total: {filteredSalas.length} salas
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Salas */}
      <div className="row g-4">
        {filteredSalas.map(sala => (
          <div key={sala.id} className="col-lg-6 col-xl-4">
            <div className="card h-100 shadow-sm border-0 conference-card">
              <div className="card-body p-4">
                <div className="d-flex align-items-start justify-content-between mb-3">
                  <div className="flex-grow-1">
                    <h5 className="card-title fw-bold mb-1">{sala.nombre}</h5>
                    <p className="text-muted mb-0">
                      <i className="bi bi-geo-alt me-1"></i>
                      {sala.ubicacion}
                    </p>
                  </div>
                  <span className={`badge ${sala.disponible ? 'bg-success' : 'bg-secondary'}`}>
                    {sala.disponible ? 'Disponible' : 'Ocupada'}
                  </span>
                </div>
                
                <div className="row g-2 mb-3">
                  <div className="col-6">
                    <div className="bg-light rounded p-2 text-center">
                      <div className="text-primary fw-bold">{sala.capacidad}</div>
                      <small className="text-muted">Capacidad</small>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="bg-light rounded p-2 text-center">
                      <div className="text-primary fw-bold">{sala.tipo}</div>
                      <small className="text-muted">Tipo</small>
                    </div>
                  </div>
                </div>
                
                <div className="mb-3">
                  <small className="text-muted d-block mb-2">Equipamiento:</small>
                  <div className="d-flex flex-wrap gap-1">
                    {(() => {
                      const equipos = sala.equipamiento ? sala.equipamiento.split(', ') : [];
                      return (
                        <>
                          {equipos.slice(0, 3).map((equipo, index) => (
                            <span key={index} className="badge bg-primary bg-opacity-10 text-primary">
                              {equipo.trim()}
                            </span>
                          ))}
                          {equipos.length > 3 && (
                            <span className="badge bg-secondary">
                              +{equipos.length - 3} más
                            </span>
                          )}
                          {equipos.length === 0 && (
                            <span className="badge bg-light text-muted">Sin equipamiento</span>
                          )}
                        </>
                      );
                    })()}
                  </div>
                </div>
                
                {sala.descripcion && (
                  <p className="card-text text-muted small">
                    {sala.descripcion.length > 100 
                      ? sala.descripcion.substring(0, 100) + '...' 
                      : sala.descripcion}
                  </p>
                )}
                
                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-outline-primary btn-sm flex-grow-1"
                    onClick={() => handleEdit(sala)}
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Editar
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(sala.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredSalas.length === 0 && (
        <div className="text-center py-5">
          <div className="text-muted">
            <i className="bi bi-building" style={{ fontSize: '3rem' }}></i>
            <h5 className="mt-3">No se encontraron salas</h5>
            <p>Intenta ajustar los filtros de búsqueda</p>
          </div>
        </div>
      )}

      {/* Modal para agregar/editar sala */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="bi bi-building me-2"></i>
                    {editingSala ? 'Editar Sala' : 'Nueva Sala'}
                  </h5>
                  <button type="button" className="btn-close" onClick={resetForm}></button>
                </div>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="nombre" className="form-label">Nombre de la Sala *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="nombre"
                        name="nombre"
                        value={formData.nombre}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="codigo" className="form-label">Código *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="codigo"
                        name="codigo"
                        value={formData.codigo}
                        onChange={handleChange}
                        placeholder="Ej: AUD-001"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="ubicacion" className="form-label">Ubicación *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="ubicacion"
                        name="ubicacion"
                        value={formData.ubicacion}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="capacidad" className="form-label">Capacidad *</label>
                      <input
                        type="number"
                        className="form-control"
                        id="capacidad"
                        name="capacidad"
                        value={formData.capacidad}
                        onChange={handleChange}
                        min="1"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="tipo" className="form-label">Tipo de Sala *</label>
                      <select
                        className="form-select"
                        id="tipo"
                        name="tipo"
                        value={formData.tipo}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Seleccionar tipo</option>
                        <option value="Auditorio">Auditorio</option>
                        <option value="Sala de conferencias">Sala de conferencias</option>
                        <option value="Laboratorio">Laboratorio</option>
                        <option value="Salón">Salón</option>
                        <option value="Aula virtual">Aula virtual</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="precio_por_hora" className="form-label">Precio por Hora</label>
                      <input
                        type="number"
                        className="form-control"
                        id="precio_por_hora"
                        name="precio_por_hora"
                        value={formData.precio_por_hora}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="equipamiento" className="form-label">Equipamiento</label>
                      <input
                        type="text"
                        className="form-control"
                        id="equipamiento"
                        name="equipamiento"
                        value={formData.equipamiento}
                        onChange={handleChange}
                        placeholder="Ej: Proyector 4K, Sistema de sonido, Micrófono"
                      />
                      <div className="form-text">Separa cada elemento con coma</div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="contacto_responsable" className="form-label">Contacto Responsable</label>
                      <input
                        type="text"
                        className="form-control"
                        id="contacto_responsable"
                        name="contacto_responsable"
                        value={formData.contacto_responsable}
                        onChange={handleChange}
                        placeholder="Nombre - ext. 1234"
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="foto_url" className="form-label">URL de Foto</label>
                      <input
                        type="url"
                        className="form-control"
                        id="foto_url"
                        name="foto_url"
                        value={formData.foto_url}
                        onChange={handleChange}
                        placeholder="https://..."
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="descripcion" className="form-label">Descripción</label>
                      <textarea
                        className="form-control"
                        id="descripcion"
                        name="descripcion"
                        rows="3"
                        value={formData.descripcion}
                        onChange={handleChange}
                        placeholder="Información adicional sobre la sala..."
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="disponible"
                          name="disponible"
                          checked={formData.disponible}
                          onChange={handleChange}
                        />
                        <label className="form-check-label" htmlFor="disponible">
                          Sala disponible
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="modal-footer">
                  <button type="button" className="btn btn-secondary" onClick={resetForm}>
                    Cancelar
                  </button>
                  <button type="submit" className="btn btn-primary">
                    <i className="bi bi-check-circle me-2"></i>
                    {editingSala ? 'Actualizar' : 'Crear'} Sala
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Salas;
