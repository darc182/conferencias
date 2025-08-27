/**
 * Utilidades para formateo de fechas y horas
 */

// Formatear fecha en formato local español
export const formatDate = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Formatear fecha en formato corto
export const formatDateShort = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
};

// Formatear fecha con día de la semana
export const formatDateWithDay = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Formatear hora en formato 24h
export const formatTime = (timeString) => {
  if (!timeString) return '';
  
  // Si ya es una hora válida (HH:mm), devolverla tal como está
  if (/^\d{2}:\d{2}$/.test(timeString)) {
    return timeString;
  }
  
  // Si es una fecha completa, extraer la hora
  const date = new Date(timeString);
  return date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  });
};

// Obtener fecha actual en formato YYYY-MM-DD
export const getCurrentDate = () => {
  return new Date().toISOString().split('T')[0];
};

// Obtener hora actual en formato HH:mm
export const getCurrentTime = () => {
  const now = new Date();
  return now.toTimeString().slice(0, 5);
};

// Verificar si una fecha es hoy
export const isToday = (dateString) => {
  if (!dateString) return false;
  
  const date = new Date(dateString);
  const today = new Date();
  
  return date.toDateString() === today.toDateString();
};

// Verificar si una fecha es en el futuro
export const isFuture = (dateString) => {
  if (!dateString) return false;
  
  const date = new Date(dateString);
  const now = new Date();
  
  return date > now;
};

// Verificar si una fecha es en el pasado
export const isPast = (dateString) => {
  if (!dateString) return false;
  
  const date = new Date(dateString);
  const now = new Date();
  
  return date < now;
};

// Calcular diferencia en días entre dos fechas
export const daysDifference = (date1String, date2String) => {
  if (!date1String || !date2String) return 0;
  
  const date1 = new Date(date1String);
  const date2 = new Date(date2String);
  const diffTime = Math.abs(date2 - date1);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  return diffDays;
};

// Agregar días a una fecha
export const addDays = (dateString, days) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  
  return date.toISOString().split('T')[0];
};

// Obtener el primer día del mes
export const getFirstDayOfMonth = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  date.setDate(1);
  
  return date.toISOString().split('T')[0];
};

// Obtener el último día del mes
export const getLastDayOfMonth = (dateString) => {
  if (!dateString) return '';
  
  const date = new Date(dateString);
  date.setMonth(date.getMonth() + 1, 0);
  
  return date.toISOString().split('T')[0];
};

// Validar formato de fecha
export const isValidDate = (dateString) => {
  if (!dateString) return false;
  
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

// Validar formato de hora
export const isValidTime = (timeString) => {
  if (!timeString) return false;
  
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  return timeRegex.test(timeString);
};

// Convertir duración en minutos a formato legible
export const formatDuration = (minutes) => {
  if (!minutes || minutes < 0) return '';
  
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  
  if (hours === 0) {
    return `${mins} min`;
  } else if (mins === 0) {
    return `${hours} h`;
  } else {
    return `${hours} h ${mins} min`;
  }
};

// Calcular duración entre dos horas
export const calculateDuration = (startTime, endTime) => {
  if (!startTime || !endTime) return 0;
  
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);
  
  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;
  
  return endMinutes - startMinutes;
};
