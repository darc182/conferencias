import { useState, useEffect } from 'react';
import { apiService } from '../services/api';

const Conferencias = () => {
  const handleDelete = async (id) => {
    if (window.confirm('¿Está seguro de eliminar esta conferencia?')) {
      try {
        await apiService.delete('conferencias', id);
        alert('✅ Conferencia eliminada exitosamente');
        loadData();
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
          alert(`⚠️ No se puede eliminar:\n\n${errorMessage}\n\nEsto es normal si la conferencia tiene registros de asistentes.`);
        } else {
          alert(`❌ Error al eliminar conferencia:\n\n${errorMessage}`);
        }
      }
    }
  };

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
    codigo_evento: '',
    ponente_id: '',
    sala_id: '',
    fecha: '',
    hora_inicio: '',
    hora_fin: '',
    duracion: 0,
    descripcion: '',
    categoria: '',
    tipo: 'Presencial',
    estado: 'Programada',
    asistentes_esperados: 0,
    precio_entrada: 0,
    idioma: 'Español',
    nivel: 'Intermedio',
    etiquetas: '',
    materiales_necesarios: '',
    certificacion_disponible: false,
    horas_certificacion: 0,
    organizador: '',
    requisitos_tecnicos: []
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [conferenciasResponse, ponentesResponse, salasResponse] = await Promise.all([
        apiService.getAll('conferencias'),
        apiService.getAll('ponentes'),
        apiService.getAll('salas')
      ]);
      
      setConferencias(conferenciasResponse.data || conferenciasResponse.conferencias || conferenciasResponse);
      setPonentes(ponentesResponse.data || ponentesResponse.ponentes || ponentesResponse);
      setSalas(salasResponse.data || salasResponse.salas || salasResponse);
    } catch (error) {
      console.error('Error al cargar datos:', error);
      setConferencias([]);
      setPonentes([]);
      setSalas([]);
    }
    setLoading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Calcular duración en minutos
      const inicio = new Date(`1970-01-01T${formData.hora_inicio}`);
      const fin = new Date(`1970-01-01T${formData.hora_fin}`);
      const duracionMinutos = (fin - inicio) / (1000 * 60);

      const dataToSubmit = {
        ...formData,
        duracion: duracionMinutos,
        asistentes_esperados: parseInt(formData.asistentes_esperados) || 0,
        precio_entrada: parseFloat(formData.precio_entrada) || 0,
        horas_certificacion: parseFloat(formData.horas_certificacion) || 0,
        requisitos_tecnicos: formData.requisitos_tecnicos
      };
      
      if (editingConferencia) {
        await apiService.update('conferencias', editingConferencia.id, dataToSubmit);
        alert('✅ Conferencia actualizada exitosamente');
      } else {
        await apiService.create('conferencias', dataToSubmit);
        alert('✅ Conferencia creada exitosamente');
      }
      loadData();
      resetForm();
    } catch (error) {
      console.error('Error al guardar conferencia:', error);
      const errorMessage = error.response?.data?.message || error.message || 'Error desconocido';
      alert('❌ Error al guardar conferencia: ' + errorMessage);
    }
  };

  const handleEdit = (conferencia) => {
    setEditingConferencia(conferencia);
    setFormData({
      titulo: conferencia.titulo,
      codigo_evento: conferencia.codigo_evento,
      ponente_id: conferencia.ponente_id,
      sala_id: conferencia.sala_id,
      fecha: conferencia.fecha,
      hora_inicio: conferencia.hora_inicio,
      hora_fin: conferencia.hora_fin,
      duracion: conferencia.duracion || 0,
      descripcion: conferencia.descripcion || '',
      categoria: conferencia.categoria,
      tipo: conferencia.tipo || 'Presencial',
      estado: conferencia.estado || 'Programada',
      asistentes_esperados: conferencia.asistentes_esperados || 0,
      precio_entrada: conferencia.precio_entrada || 0,
      idioma: conferencia.idioma || 'Español',
      nivel: conferencia.nivel || 'Intermedio',
      etiquetas: conferencia.etiquetas || '',
      materiales_necesarios: conferencia.materiales_necesarios || '',
      certificacion_disponible: conferencia.certificacion_disponible || false,
      horas_certificacion: conferencia.horas_certificacion || 0,
      organizador: conferencia.organizador || '',
      requisitos_tecnicos: conferencia.requisitos_tecnicos || []
    });
    setShowModal(true);
  };

  const resetForm = () => {
    setFormData({
      titulo: '',
      codigo_evento: '',
      ponente_id: '',
      sala_id: '',
      fecha: '',
      hora_inicio: '',
      hora_fin: '',
      duracion: 0,
      descripcion: '',
      categoria: '',
      tipo: 'Presencial',
      estado: 'Programada',
      asistentes_esperados: 0,
      precio_entrada: 0,
      idioma: 'Español',
      nivel: 'Intermedio',
      etiquetas: '',
      materiales_necesarios: '',
      certificacion_disponible: false,
      horas_certificacion: 0,
      organizador: '',
      requisitos_tecnicos: []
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
    const newRequisitos = formData.requisitos_tecnicos.includes(requisito)
      ? formData.requisitos_tecnicos.filter(r => r !== requisito)
      : [...formData.requisitos_tecnicos, requisito];
    
    setFormData({
      ...formData,
      requisitos_tecnicos: newRequisitos
    });
  };

  const requisitosTecnicos = [
    'Proyector 4K',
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
      'Programada': 'primary',
      'Confirmada': 'info',
      'En curso': 'success',
      'Completada': 'secondary',
      'Cancelada': 'danger'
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
                <option value="Programada">Programada</option>
                <option value="Confirmada">Confirmada</option>
                <option value="En curso">En curso</option>
                <option value="Completada">Completada</option>
                <option value="Cancelada">Cancelada</option>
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
          const ponente = getPonente(conferencia.ponente_id);
          const sala = getSala(conferencia.sala_id);
          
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
                      {conferencia.estado}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <p className="text-muted small mb-2">
                      <i className="bi bi-calendar3 me-2"></i>
                      {formatDate(conferencia.fecha)}
                    </p>
                    <p className="text-muted small mb-2">
                      <i className="bi bi-clock me-2"></i>
                      {conferencia.hora_inicio} - {conferencia.hora_fin}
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
                  
                  {(conferencia.requisitos_tecnicos && conferencia.requisitos_tecnicos.length > 0) && (
                    <div className="mb-3">
                      <small className="text-muted d-block mb-1">Requisitos técnicos:</small>
                      <div className="d-flex flex-wrap gap-1">
                        {conferencia.requisitos_tecnicos.slice(0, 2).map(requisito => (
                          <span key={requisito} className="badge bg-secondary bg-opacity-25 text-secondary">
                            {requisito}
                          </span>
                        ))}
                        {conferencia.requisitos_tecnicos.length > 2 && (
                          <span className="badge bg-secondary">
                            +{conferencia.requisitos_tecnicos.length - 2}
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
                      <label htmlFor="codigo_evento" className="form-label">Código del Evento *</label>
                      <input
                        type="text"
                        className="form-control"
                        id="codigo_evento"
                        name="codigo_evento"
                        value={formData.codigo_evento}
                        onChange={handleChange}
                        placeholder="CONF-2025-001"
                        required
                      />
                    </div>
                    <div className="col-md-6">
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
                    <div className="col-md-6">
                      <label htmlFor="organizador" className="form-label">Organizador</label>
                      <input
                        type="text"
                        className="form-control"
                        id="organizador"
                        name="organizador"
                        value={formData.organizador}
                        onChange={handleChange}
                        placeholder="Departamento o institución"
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
                      <label htmlFor="hora_inicio" className="form-label">Hora de Inicio *</label>
                      <input
                        type="time"
                        className="form-control"
                        id="hora_inicio"
                        name="hora_inicio"
                        value={formData.hora_inicio}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="hora_fin" className="form-label">Hora de Fin *</label>
                      <input
                        type="time"
                        className="form-control"
                        id="hora_fin"
                        name="hora_fin"
                        value={formData.hora_fin}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="ponente_id" className="form-label">Ponente *</label>
                      <select
                        className="form-select"
                        id="ponente_id"
                        name="ponente_id"
                        value={formData.ponente_id}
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
                      <label htmlFor="sala_id" className="form-label">Sala *</label>
                      <select
                        className="form-select"
                        id="sala_id"
                        name="sala_id"
                        value={formData.sala_id}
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
                    <div className="col-md-4">
                      <label htmlFor="tipo" className="form-label">Tipo</label>
                      <select
                        className="form-select"
                        id="tipo"
                        name="tipo"
                        value={formData.tipo}
                        onChange={handleChange}
                      >
                        <option value="Presencial">Presencial</option>
                        <option value="Virtual">Virtual</option>
                        <option value="Híbrido">Híbrido</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="estado" className="form-label">Estado</label>
                      <select
                        className="form-select"
                        id="estado"
                        name="estado"
                        value={formData.estado}
                        onChange={handleChange}
                      >
                        <option value="Programada">Programada</option>
                        <option value="Confirmada">Confirmada</option>
                        <option value="En curso">En curso</option>
                        <option value="Completada">Completada</option>
                        <option value="Cancelada">Cancelada</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="nivel" className="form-label">Nivel</label>
                      <select
                        className="form-select"
                        id="nivel"
                        name="nivel"
                        value={formData.nivel}
                        onChange={handleChange}
                      >
                        <option value="Básico">Básico</option>
                        <option value="Intermedio">Intermedio</option>
                        <option value="Avanzado">Avanzado</option>
                      </select>
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="asistentes_esperados" className="form-label">Asistentes Esperados</label>
                      <input
                        type="number"
                        className="form-control"
                        id="asistentes_esperados"
                        name="asistentes_esperados"
                        value={formData.asistentes_esperados}
                        onChange={handleChange}
                        min="0"
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="precio_entrada" className="form-label">Precio de Entrada</label>
                      <input
                        type="number"
                        className="form-control"
                        id="precio_entrada"
                        name="precio_entrada"
                        value={formData.precio_entrada}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div className="col-md-4">
                      <label htmlFor="idioma" className="form-label">Idioma</label>
                      <input
                        type="text"
                        className="form-control"
                        id="idioma"
                        name="idioma"
                        value={formData.idioma}
                        onChange={handleChange}
                        placeholder="Español"
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="etiquetas" className="form-label">Etiquetas</label>
                      <input
                        type="text"
                        className="form-control"
                        id="etiquetas"
                        name="etiquetas"
                        value={formData.etiquetas}
                        onChange={handleChange}
                        placeholder="IA, Tecnología, Educación"
                      />
                      <div className="form-text">Separa las etiquetas con comas</div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="materiales_necesarios" className="form-label">Materiales Necesarios</label>
                      <input
                        type="text"
                        className="form-control"
                        id="materiales_necesarios"
                        name="materiales_necesarios"
                        value={formData.materiales_necesarios}
                        onChange={handleChange}
                        placeholder="Laptop, Cuaderno"
                      />
                    </div>
                    <div className="col-md-6">
                      <div className="form-check mt-4">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id="certificacion_disponible"
                          name="certificacion_disponible"
                          checked={formData.certificacion_disponible}
                          onChange={(e) => setFormData({...formData, certificacion_disponible: e.target.checked})}
                        />
                        <label className="form-check-label" htmlFor="certificacion_disponible">
                          Certificación disponible
                        </label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label htmlFor="horas_certificacion" className="form-label">Horas de Certificación</label>
                      <input
                        type="number"
                        className="form-control"
                        id="horas_certificacion"
                        name="horas_certificacion"
                        value={formData.horas_certificacion}
                        onChange={handleChange}
                        min="0"
                        step="0.5"
                        disabled={!formData.certificacion_disponible}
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
                                checked={formData.requisitos_tecnicos.includes(requisito)}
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
