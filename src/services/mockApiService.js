import { mockPonentes, mockSalas, mockConferencias } from '../data/mockData';

// Objeto combinado para mantener compatibilidad
const mockData = {
  ponentes: mockPonentes,
  salas: mockSalas,
  conferencias: mockConferencias
};

// Simulador de delay de red
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Simulador de API para conferencias
export const mockApiService = {
  // ============ PONENTES ============
  getPonentes: async () => {
    await delay();
    return [...mockData.ponentes];
  },

  getPonente: async (id) => {
    await delay();
    const ponente = mockData.ponentes.find(p => p.id === id);
    if (!ponente) throw new Error('Ponente no encontrado');
    return ponente;
  },

  createPonente: async (ponenteData) => {
    await delay();
    const newPonente = {
      id: Math.max(...mockData.ponentes.map(p => p.id), 0) + 1,
      ...ponenteData,
      fechaRegistro: new Date().toISOString().split('T')[0]
    };
    mockData.ponentes.push(newPonente);
    return newPonente;
  },

  updatePonente: async (id, ponenteData) => {
    await delay();
    const index = mockData.ponentes.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Ponente no encontrado');
    
    mockData.ponentes[index] = {
      ...mockData.ponentes[index],
      ...ponenteData,
      id
    };
    return mockData.ponentes[index];
  },

  deletePonente: async (id) => {
    await delay();
    const index = mockData.ponentes.findIndex(p => p.id === id);
    if (index === -1) throw new Error('Ponente no encontrado');
    
    // Verificar si hay conferencias asociadas
    const conferenciasAsociadas = mockData.conferencias.filter(c => c.ponenteId === id);
    if (conferenciasAsociadas.length > 0) {
      throw new Error('No se puede eliminar el ponente porque tiene conferencias asignadas');
    }
    
    mockData.ponentes.splice(index, 1);
    return { message: 'Ponente eliminado correctamente' };
  },

  // ============ SALAS ============
  getSalas: async () => {
    await delay();
    return [...mockData.salas];
  },

  getSala: async (id) => {
    await delay();
    const sala = mockData.salas.find(s => s.id === id);
    if (!sala) throw new Error('Sala no encontrada');
    return sala;
  },

  createSala: async (salaData) => {
    await delay();
    const newSala = {
      id: Math.max(...mockData.salas.map(s => s.id), 0) + 1,
      ...salaData
    };
    mockData.salas.push(newSala);
    return newSala;
  },

  updateSala: async (id, salaData) => {
    await delay();
    const index = mockData.salas.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Sala no encontrada');
    
    mockData.salas[index] = {
      ...mockData.salas[index],
      ...salaData,
      id
    };
    return mockData.salas[index];
  },

  deleteSala: async (id) => {
    await delay();
    const index = mockData.salas.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Sala no encontrada');
    
    // Verificar si hay conferencias asociadas
    const conferenciasAsociadas = mockData.conferencias.filter(c => c.salaId === id);
    if (conferenciasAsociadas.length > 0) {
      throw new Error('No se puede eliminar la sala porque tiene conferencias programadas');
    }
    
    mockData.salas.splice(index, 1);
    return { message: 'Sala eliminada correctamente' };
  },

  // ============ CONFERENCIAS ============
  getConferencias: async () => {
    await delay();
    return [...mockData.conferencias];
  },

  getConferencia: async (id) => {
    await delay();
    const conferencia = mockData.conferencias.find(c => c.id === id);
    if (!conferencia) throw new Error('Conferencia no encontrada');
    return conferencia;
  },

  createConferencia: async (conferenciaData) => {
    await delay();
    
    // Validar que el ponente existe y está disponible
    const ponente = mockData.ponentes.find(p => p.id === parseInt(conferenciaData.ponenteId));
    if (!ponente) throw new Error('Ponente no encontrado');
    if (!ponente.disponible) throw new Error('El ponente seleccionado no está disponible');
    
    // Validar que la sala existe y está disponible
    const sala = mockData.salas.find(s => s.id === parseInt(conferenciaData.salaId));
    if (!sala) throw new Error('Sala no encontrada');
    if (!sala.disponible) throw new Error('La sala seleccionada no está disponible');
    
    // Validar conflictos de horario
    const conflicto = mockData.conferencias.find(c => 
      c.salaId === parseInt(conferenciaData.salaId) &&
      c.fecha === conferenciaData.fecha &&
      c.estado !== 'cancelada' &&
      (
        (conferenciaData.horaInicio >= c.horaInicio && conferenciaData.horaInicio < c.horaFin) ||
        (conferenciaData.horaFin > c.horaInicio && conferenciaData.horaFin <= c.horaFin) ||
        (conferenciaData.horaInicio <= c.horaInicio && conferenciaData.horaFin >= c.horaFin)
      )
    );
    
    if (conflicto) {
      throw new Error('Ya hay una conferencia programada en esa sala a esa hora');
    }
    
    const newConferencia = {
      id: Math.max(...mockData.conferencias.map(c => c.id), 0) + 1,
      ...conferenciaData,
      ponenteId: parseInt(conferenciaData.ponenteId),
      salaId: parseInt(conferenciaData.salaId),
      fechaCreacion: new Date().toISOString().split('T')[0]
    };
    
    mockData.conferencias.push(newConferencia);
    return newConferencia;
  },

  updateConferencia: async (id, conferenciaData) => {
    await delay();
    const index = mockData.conferencias.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Conferencia no encontrada');
    
    // Validaciones similares para update
    if (conferenciaData.ponenteId) {
      const ponente = mockData.ponentes.find(p => p.id === parseInt(conferenciaData.ponenteId));
      if (!ponente) throw new Error('Ponente no encontrado');
      if (!ponente.disponible) throw new Error('El ponente seleccionado no está disponible');
    }
    
    if (conferenciaData.salaId) {
      const sala = mockData.salas.find(s => s.id === parseInt(conferenciaData.salaId));
      if (!sala) throw new Error('Sala no encontrada');
      if (!sala.disponible) throw new Error('La sala seleccionada no está disponible');
      
      // Validar conflictos de horario (excluyendo la conferencia actual)
      const conflicto = mockData.conferencias.find(c => 
        c.id !== id &&
        c.salaId === parseInt(conferenciaData.salaId) &&
        c.fecha === conferenciaData.fecha &&
        c.estado !== 'cancelada' &&
        (
          (conferenciaData.horaInicio >= c.horaInicio && conferenciaData.horaInicio < c.horaFin) ||
          (conferenciaData.horaFin > c.horaInicio && conferenciaData.horaFin <= c.horaFin) ||
          (conferenciaData.horaInicio <= c.horaInicio && conferenciaData.horaFin >= c.horaFin)
        )
      );
      
      if (conflicto) {
        throw new Error('Ya hay una conferencia programada en esa sala a esa hora');
      }
    }
    
    mockData.conferencias[index] = {
      ...mockData.conferencias[index],
      ...conferenciaData,
      id,
      ponenteId: conferenciaData.ponenteId ? parseInt(conferenciaData.ponenteId) : mockData.conferencias[index].ponenteId,
      salaId: conferenciaData.salaId ? parseInt(conferenciaData.salaId) : mockData.conferencias[index].salaId
    };
    return mockData.conferencias[index];
  },

  deleteConferencia: async (id) => {
    await delay();
    const index = mockData.conferencias.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Conferencia no encontrada');
    
    mockData.conferencias.splice(index, 1);
    return { message: 'Conferencia eliminada correctamente' };
  },

  // ============ AUTENTICACIÓN ============
  login: async (email, password) => {
    await delay(800);
    
    const users = [
      { id: 1, email: 'admin@conferencias.edu', password: 'admin123', name: 'Administrador', role: 'admin' },
      { id: 2, email: 'organizador@conferencias.edu', password: 'org123', name: 'Organizador Principal', role: 'organizador' },
      { id: 3, email: 'coordinador@conferencias.edu', password: 'coord123', name: 'Coordinador Académico', role: 'coordinador' }
    ];
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Credenciales inválidas');
    }
    
    const token = `mock-jwt-token-${user.id}-${Date.now()}`;
    const userData = { 
      id: user.id, 
      email: user.email, 
      name: user.name, 
      role: user.role 
    };
    
    return {
      token,
      user: userData
    };
  },

  // ============ ESTADÍSTICAS ============
  getStats: async () => {
    await delay();
    
    const stats = {
      totalPonentes: mockData.ponentes.length,
      ponentesDisponibles: mockData.ponentes.filter(p => p.disponible).length,
      totalSalas: mockData.salas.length,
      salasDisponibles: mockData.salas.filter(s => s.disponible).length,
      totalConferencias: mockData.conferencias.length,
      conferenciasHoy: mockData.conferencias.filter(c => c.fecha === new Date().toISOString().split('T')[0]).length,
      conferenciasEstesMes: mockData.conferencias.filter(c => {
        const fecha = new Date(c.fecha);
        const hoy = new Date();
        return fecha.getMonth() === hoy.getMonth() && fecha.getFullYear() === hoy.getFullYear();
      }).length,
      especialidadesPonentes: [...new Set(mockData.ponentes.map(p => p.especialidad))].length,
      tiposSalas: [...new Set(mockData.salas.map(s => s.tipo))].length,
      categorias: [...new Set(mockData.conferencias.map(c => c.categoria))].length
    };
    
    return stats;
  }
};

export default mockApiService;
