import { useState, useEffect } from 'react';
import { mockApiService } from '../services/mockApiService';

const Ponentes = () => {
  const [ponentes, setPonentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingPonente, setEditingPonente] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEspecialidad, setFilterEspecialidad] = useState('');
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    email: '',
    telefono: '',
    institucion: '',
    especialidad: '',
    biografia: '',
    disponible: true
  });

  useEffect(() => {
    loadPonentes();
  }, []);

  const loadPonentes = async () => {
    setLoading(true);
    try {
      const data = await mockApiService.getPonentes();
      setPonentes(data);
    } catch (error) {
      console.error('Error al cargar ponentes:', error);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPonente) {
        await mockApiService.updatePonente(editingPonente.id, formData);
      } else {
        await mockApiService.createPonente(formData);
      }
      loadPonentes();
      resetForm();
    } catch (error) {
      console.error('Error al guardar ponente:', error);
    }
  };

  const handleEdit = (ponente) => {
    setEditingPonente(ponente);
    setFormData(ponente);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar este ponente?')) {
      try {
        await mockApiService.deletePonente(id);
        loadPonentes();
      } catch (error) {
        console.error('Error al eliminar ponente:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nombre: '',
      apellido: '',
      email: '',
      telefono: '',
      institucion: '',
      especialidad: '',
      biografia: '',
      disponible: true
    });
    setEditingPonente(null);
    setShowModal(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const especialidades = [...new Set(ponentes.map(p => p.especialidad))];
  
  const filteredPonentes = ponentes.filter(ponente => {
    const matchesSearch = ponente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ponente.apellido.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ponente.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ponente.institucion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEspecialidad = !filterEspecialidad || ponente.especialidad === filterEspecialidad;
    return matchesSearch && matchesEspecialidad;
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
            <i className="bi bi-person-badge text-primary me-2"></i>
            Gestión de Ponentes
          </h2>
          <p className="text-muted">Administra los expertos y conferencistas de tus eventos</p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Nuevo Ponente
        </button>
      </div>

      {/* Filtros */}
      <div className="card shadow-sm mb-4">
        <div className="card-body">
          <div className="row g-3">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Buscar ponentes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-4">
              <select
                className="form-select"
                value={filterEspecialidad}
                onChange={(e) => setFilterEspecialidad(e.target.value)}
              >
                <option value="">Todas las especialidades</option>
                {especialidades.map(especialidad => (
                  <option key={especialidad} value={especialidad}>
                    {especialidad}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <div className="text-muted">
                Total: {filteredPonentes.length} ponentes
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Ponentes */}
      <div className="row g-4">
        {filteredPonentes.map(ponente => (
          <div key={ponente.id} className="col-lg-6 col-xl-4">
            <div className="card h-100 shadow-sm border-0 conference-card">
              <div className="card-body p-4">
                <div className="d-flex align-items-start mb-3">
                  <div className="avatar-circle me-3">
                    {ponente.nombre.charAt(0)}{ponente.apellido.charAt(0)}
                  </div>
                  <div className="flex-grow-1">
                    <h5 className="card-title fw-bold mb-1">
                      {ponente.nombre} {ponente.apellido}
                    </h5>
                    <p className="text-muted mb-0">{ponente.institucion}</p>
                  </div>
                  <span className={`badge ${ponente.disponible ? 'bg-success' : 'bg-secondary'}`}>
                    {ponente.disponible ? 'Disponible' : 'No disponible'}
                  </span>
                </div>
                
                <div className="mb-3">
                  <span className="badge bg-primary bg-opacity-10 text-primary">
                    <i className="bi bi-star me-1"></i>
                    {ponente.especialidad}
                  </span>
                </div>
                
                <div className="mb-3">
                  <p className="text-muted small mb-2">
                    <i className="bi bi-envelope me-2"></i>
                    {ponente.email}
                  </p>
                  <p className="text-muted small mb-0">
                    <i className="bi bi-telephone me-2"></i>
                    {ponente.telefono}
                  </p>
                </div>
                
                <p className="card-text text-muted small">
                  {ponente.biografia.length > 120 
                    ? ponente.biografia.substring(0, 120) + '...' 
                    : ponente.biografia}
                </p>
                
                <div className="d-flex gap-2 mt-3">
                  <button
                    className="btn btn-outline-primary btn-sm flex-grow-1"
                    onClick={() => handleEdit(ponente)}
                  >
                    <i className="bi bi-pencil me-1"></i>
                    Editar
                  </button>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDelete(ponente.id)}
                  >
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPonentes.length === 0 && (
        <div className="text-center py-5">
          <div className="text-muted">
            <i className="bi bi-person-badge" style={{ fontSize: '3rem' }}></i>
            <h5 className="mt-3">No se encontraron ponentes</h5>
            <p>Intenta ajustar los filtros de búsqueda</p>
          </div>
        </div>
      )}

      {/* Modal para agregar/editar ponente */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="bi bi-person-badge me-2"></i>
                    {editingPonente ? 'Editar Ponente' : 'Nuevo Ponente'}
                  </h5>
                  <button type="button" className="btn-close" onClick={resetForm}></button>
                </div>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor="nombre" className="form-label">Nombre *</label>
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
                      <label htmlFor="apellido" className="form-label">Apellido *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="apellido"
                        name="apellido"
                        value={formData.apellido}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="email" className="form-label">Email *</label>
                      <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="telefono" className="form-label">Teléfono</label>
                      <input
                        type="text"
                        className="form-control"
                        id="telefono"
                        name="telefono"
                        value={formData.telefono}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="institucion" className="form-label">Institución *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="institucion"
                        name="institucion"
                        value={formData.institucion}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="especialidad" className="form-label">Especialidad *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="especialidad"
                        name="especialidad"
                        value={formData.especialidad}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="biografia" className="form-label">Biografía</label>
                      <textarea
                        className="form-control"
                        id="biografia"
                        name="biografia"
                        rows="4"
                        value={formData.biografia}
                        onChange={handleChange}
                        placeholder="Breve descripción profesional del ponente..."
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
                          Ponente disponible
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
                    {editingPonente ? 'Actualizar' : 'Crear'} Ponente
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

export default Ponentes;
