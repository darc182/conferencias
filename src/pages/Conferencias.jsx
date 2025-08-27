import { useState, useEffect } from 'react';
import { mockApiService } from '../services/mockApiService';

const Conferencias = () => {
  const [conferencias, setConferencias] = useState([]);
  const [ponentes, setPonentes] = useState([]);
  const [salas, setSalas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingConferencia, setEditingConferencia] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEstado, setFilterEstado] = useState('');
  const [filterCategoria, setFilterCategoria] = useState('');
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    fecha: '',
    horaInicio: '',
    horaFin: '',
    ponenteId: '',
    salaId: '',
    categoria: '',
    estado: 'programada',
    capacidadMaxima: '',
    requisitosTecnicos: []
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [conferenciasData, ponentesData, salasData] = await Promise.all([
        mockApiService.getConferencias(),
        mockApiService.getPonentes(),
        mockApiService.getSalas()
      ]);
      setConferencias(conferenciasData);
      setPonentes(ponentesData);
      setSalas(salasData);
    } catch (error) {
      console.error('Error al cargar datos:', error);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const dataToSubmit = {
        ...formData,
        capacidadMaxima: parseInt(formData.capacidadMaxima) || 0
      };
      
      if (editingConferencia) {
        await mockApiService.updateConferencia(editingConferencia.id, dataToSubmit);
      } else {
        await mockApiService.createConferencia(dataToSubmit);
      }
      loadData();
      resetForm();
    } catch (error) {
      console.error('Error al guardar conferencia:', error);
    }
  };

  const handleEdit = (conferencia) => {
    setEditingConferencia(conferencia);
    setFormData({
      ...conferencia,
      capacidadMaxima: conferencia.capacidadMaxima.toString()
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta conferencia?')) {
      try {
        await mockApiService.deleteConferencia(id);
        loadData();
      } catch (error) {
        console.error('Error al eliminar conferencia:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      descripcion: '',
      fecha: '',
      horaInicio: '',
      horaFin: '',
      ponenteId: '',
      salaId: '',
      categoria: '',
      estado: 'programada',
      capacidadMaxima: '',
      requisitosTecnicos: []
    });
    setEditingConferencia(null);
    setShowModal(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleRequisitoTecnicoChange = (requisito) => {
    const newRequisitos = formData.requisitosTecnicos.includes(requisito)
      ? formData.requisitosTecnicos.filter(r => r !== requisito)
      : [...formData.requisitosTecnicos, requisito];
    
    setFormData({
      ...formData,
      requisitosTecnicos: newRequisitos
    });
  };

  const requisitosTecnicos = [
    'Proyector',
    'Sistema de audio',
    'Micrófono inalámbrico',
    'Conexión a internet',
    'Grabación de video',
    'Transmisión en vivo',
    'Iluminación especial',
    'Traducción simultánea'
  ];

  const getPonente = (ponenteId) => ponentes.find(p => p.id === ponenteId);
  const getSala = (salaId) => salas.find(s => s.id === salaId);
  
  const categorias = [...new Set(conferencias.map(c => c.categoria))];
  
  const filteredConferencias = conferencias.filter(conferencia => {
    const matchesSearch = conferencia.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         conferencia.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesEstado = !filterEstado || conferencia.estado === filterEstado;
    const matchesCategoria = !filterCategoria || conferencia.categoria === filterCategoria;
    return matchesSearch && matchesEstado && matchesCategoria;
  });

  const getEstadoColor = (estado) => {
    const colores = {
      'programada': 'primary',
      'en-curso': 'success',
      'finalizada': 'secondary',
      'cancelada': 'danger'
    };
    return colores[estado] || 'secondary';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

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
            <i className="bi bi-calendar-event text-primary me-2"></i>
            Gestión de Conferencias
          </h2>
          <p className="text-muted">Organiza y administra tus eventos académicos</p>
        </div>
        <button
          className="btn btn-primary btn-lg"
          onClick={() => setShowModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Nueva Conferencia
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
                  placeholder="Buscar conferencias..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterEstado}
                onChange={(e) => setFilterEstado(e.target.value)}
              >
                <option value="">Todos los estados</option>
                <option value="programada">Programada</option>
                <option value="en-curso">En curso</option>
                <option value="finalizada">Finalizada</option>
                <option value="cancelada">Cancelada</option>
              </select>
            </div>
            <div className="col-md-3">
              <select
                className="form-select"
                value={filterCategoria}
                onChange={(e) => setFilterCategoria(e.target.value)}
              >
                <option value="">Todas las categorías</option>
                {categorias.map(categoria => (
                  <option key={categoria} value={categoria}>
                    {categoria}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-2">
              <div className="text-muted">
                Total: {filteredConferencias.length} conferencias
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lista de Conferencias */}
      <div className="row g-4">
        {filteredConferencias.map(conferencia => {
          const ponente = getPonente(conferencia.ponenteId);
          const sala = getSala(conferencia.salaId);
          
          return (
            <div key={conferencia.id} className="col-lg-6 col-xl-4">
              <div className="card h-100 shadow-sm border-0 conference-card">
                <div className="card-body p-4">
                  <div className="d-flex align-items-start justify-content-between mb-3">
                    <div className="flex-grow-1">
                      <h5 className="card-title fw-bold mb-2">{conferencia.titulo}</h5>
                      <span className="badge bg-primary bg-opacity-10 text-primary mb-2">
                        {conferencia.categoria}
                      </span>
                    </div>
                    <span className={`badge bg-${getEstadoColor(conferencia.estado)}`}>
                      {conferencia.estado.replace('-', ' ')}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-muted small mb-2">
                      <i className="bi bi-calendar3 me-2"></i>
                      {formatDate(conferencia.fecha)}
                    </p>
                    <p className="text-muted small mb-2">
                      <i className="bi bi-clock me-2"></i>
                      {conferencia.horaInicio} - {conferencia.horaFin}
                    </p>
                    {ponente && (
                      <p className="text-muted small mb-2">
                        <i className="bi bi-person me-2"></i>
                        {ponente.nombre} {ponente.apellido}
                      </p>
                    )}
                    {sala && (
                      <p className="text-muted small mb-0">
                        <i className="bi bi-geo-alt me-2"></i>
                        {sala.nombre}
                      </p>
                    )}
                  </div>
                  
                  <p className="card-text text-muted small">
                    {conferencia.descripcion && conferencia.descripcion.length > 120 
                      ? conferencia.descripcion.substring(0, 120) + '...' 
                      : conferencia.descripcion || 'Sin descripción disponible'}
                  </p>
                  
                  {(conferencia.requisitosTecnicos && conferencia.requisitosTecnicos.length > 0) && (
                    <div className="mb-3">
                      <small className="text-muted d-block mb-1">Requisitos técnicos:</small>
                      <div className="d-flex flex-wrap gap-1">
                        {conferencia.requisitosTecnicos.slice(0, 2).map(requisito => (
                          <span key={requisito} className="badge bg-secondary bg-opacity-25 text-secondary">
                            {requisito}
                          </span>
                        ))}
                        {conferencia.requisitosTecnicos.length > 2 && (
                          <span className="badge bg-secondary">
                            +{conferencia.requisitosTecnicos.length - 2}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  
                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-outline-primary btn-sm flex-grow-1"
                      onClick={() => handleEdit(conferencia)}
                    >
                      <i className="bi bi-pencil me-1"></i>
                      Editar
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(conferencia.id)}
                    >
                      <i className="bi bi-trash"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredConferencias.length === 0 && (
        <div className="text-center py-5">
          <div className="text-muted">
            <i className="bi bi-calendar-event" style={{ fontSize: '3rem' }}></i>
            <h5 className="mt-3">No se encontraron conferencias</h5>
            <p>Intenta ajustar los filtros de búsqueda</p>
          </div>
        </div>
      )}

      {/* Modal para agregar/editar conferencia */}
      {showModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-xl">
            <div className="modal-content">
              <form onSubmit={handleSubmit}>
                <div className="modal-header">
                  <h5 className="modal-title">
                    <i className="bi bi-calendar-event me-2"></i>
                    {editingConferencia ? 'Editar Conferencia' : 'Nueva Conferencia'}
                  </h5>
                  <button type="button" className="btn-close" onClick={resetForm}></button>
                </div>
                <div className="modal-body">
                  <div className="row g-3">
                    <div className="col-md-8">
                      <label htmlFor="titulo" className="form-label">Título de la Conferencia *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="titulo"
                        name="titulo"
                        value={formData.titulo}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="categoria" className="form-label">Categoría *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="categoria"
                        name="categoria"
                        value={formData.categoria}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor="descripcion" className="form-label">Descripción *</label>
                      <textarea
                        className="form-control"
                        id="descripcion"
                        name="descripcion"
                        rows="4"
                        value={formData.descripcion}
                        onChange={handleChange}
                        required
                      ></textarea>
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="fecha" className="form-label">Fecha *</label>
                      <input
                        type="date"
                        className="form-control"
                        id="fecha"
                        name="fecha"
                        value={formData.fecha}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="horaInicio" className="form-label">Hora de Inicio *</label>
                      <input
                        type="time"
                        className="form-control"
                        id="horaInicio"
                        name="horaInicio"
                        value={formData.horaInicio}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="horaFin" className="form-label">Hora de Fin *</label>
                      <input
                        type="time"
                        className="form-control"
                        id="horaFin"
                        name="horaFin"
                        value={formData.horaFin}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="ponenteId" className="form-label">Ponente *</label>
                      <select
                        className="form-select"
                        id="ponenteId"
                        name="ponenteId"
                        value={formData.ponenteId}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Seleccionar ponente</option>
                        {ponentes.filter(p => p.disponible).map(ponente => (
                          <option key={ponente.id} value={ponente.id}>
                            {ponente.nombre} {ponente.apellido} - {ponente.especialidad}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="salaId" className="form-label">Sala *</label>
                      <select
                        className="form-select"
                        id="salaId"
                        name="salaId"
                        value={formData.salaId}
                        onChange={handleChange}
                        required
                      >
                        <option value="">Seleccionar sala</option>
                        {salas.filter(s => s.disponible).map(sala => (
                          <option key={sala.id} value={sala.id}>
                            {sala.nombre} - {sala.ubicacion} (Cap: {sala.capacidad})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="estado" className="form-label">Estado</label>
                      <select
                        className="form-select"
                        id="estado"
                        name="estado"
                        value={formData.estado}
                        onChange={handleChange}
                      >
                        <option value="programada">Programada</option>
                        <option value="en-curso">En curso</option>
                        <option value="finalizada">Finalizada</option>
                        <option value="cancelada">Cancelada</option>
                      </select>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="capacidadMaxima" className="form-label">Capacidad Máxima</label>
                      <input
                        type="number"
                        className="form-control"
                        id="capacidadMaxima"
                        name="capacidadMaxima"
                        value={formData.capacidadMaxima}
                        onChange={handleChange}
                        min="1"
                      />
                    </div>
                    <div className="col-12">
                      <label className="form-label">Requisitos Técnicos</label>
                      <div className="row g-2">
                        {requisitosTecnicos.map(requisito => (
                          <div key={requisito} className="col-md-6">
                            <div className="form-check">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id={requisito}
                                checked={formData.requisitosTecnicos.includes(requisito)}
                                onChange={() => handleRequisitoTecnicoChange(requisito)}
                              />
                              <label className="form-check-label" htmlFor={requisito}>
                                {requisito}
                              </label>
                            </div>
                          </div>
                        ))}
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
                    {editingConferencia ? 'Actualizar' : 'Crear'} Conferencia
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

export default Conferencias;
