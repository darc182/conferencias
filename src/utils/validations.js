/**
 * Utilidades de validación para formularios
 */

// Validar email
export const validateEmail = (email) => {
  if (!email) return { isValid: false, message: 'El email es requerido' };
  
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, message: 'El formato del email no es válido' };
  }
  
  return { isValid: true, message: '' };
};

// Validar teléfono
export const validatePhone = (phone) => {
  if (!phone) return { isValid: true, message: '' }; // Opcional
  
  const phoneRegex = /^[\+]?[0-9\s\-\(\)]{9,}$/;
  if (!phoneRegex.test(phone)) {
    return { isValid: false, message: 'El formato del teléfono no es válido' };
  }
  
  return { isValid: true, message: '' };
};

// Validar contraseña
export const validatePassword = (password) => {
  if (!password) return { isValid: false, message: 'La contraseña es requerida' };
  
  if (password.length < 6) {
    return { isValid: false, message: 'La contraseña debe tener al menos 6 caracteres' };
  }
  
  return { isValid: true, message: '' };
};

// Validar nombre (solo letras y espacios)
export const validateName = (name, fieldName = 'El nombre') => {
  if (!name) return { isValid: false, message: `${fieldName} es requerido` };
  
  if (name.trim().length < 2) {
    return { isValid: false, message: `${fieldName} debe tener al menos 2 caracteres` };
  }
  
  const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
  if (!nameRegex.test(name)) {
    return { isValid: false, message: `${fieldName} solo puede contener letras y espacios` };
  }
  
  return { isValid: true, message: '' };
};

// Validar capacidad numérica
export const validateCapacity = (capacity, min = 1, max = 10000) => {
  if (!capacity) return { isValid: false, message: 'La capacidad es requerida' };
  
  const numCapacity = parseInt(capacity);
  if (isNaN(numCapacity)) {
    return { isValid: false, message: 'La capacidad debe ser un número' };
  }
  
  if (numCapacity < min) {
    return { isValid: false, message: `La capacidad mínima es ${min}` };
  }
  
  if (numCapacity > max) {
    return { isValid: false, message: `La capacidad máxima es ${max}` };
  }
  
  return { isValid: true, message: '' };
};

// Validar fecha
export const validateDate = (date, fieldName = 'La fecha') => {
  if (!date) return { isValid: false, message: `${fieldName} es requerida` };
  
  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) {
    return { isValid: false, message: `${fieldName} no es válida` };
  }
  
  return { isValid: true, message: '' };
};

// Validar fecha futura
export const validateFutureDate = (date, fieldName = 'La fecha') => {
  const dateValidation = validateDate(date, fieldName);
  if (!dateValidation.isValid) return dateValidation;
  
  const dateObj = new Date(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  if (dateObj < today) {
    return { isValid: false, message: `${fieldName} debe ser hoy o en el futuro` };
  }
  
  return { isValid: true, message: '' };
};

// Validar hora
export const validateTime = (time, fieldName = 'La hora') => {
  if (!time) return { isValid: false, message: `${fieldName} es requerida` };
  
  const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
  if (!timeRegex.test(time)) {
    return { isValid: false, message: `${fieldName} debe estar en formato HH:mm` };
  }
  
  return { isValid: true, message: '' };
};

// Validar que hora fin sea posterior a hora inicio
export const validateTimeRange = (startTime, endTime) => {
  const startValidation = validateTime(startTime, 'La hora de inicio');
  if (!startValidation.isValid) return startValidation;
  
  const endValidation = validateTime(endTime, 'La hora de fin');
  if (!endValidation.isValid) return endValidation;
  
  const [startHour, startMin] = startTime.split(':').map(Number);
  const [endHour, endMin] = endTime.split(':').map(Number);
  
  const startMinutes = startHour * 60 + startMin;
  const endMinutes = endHour * 60 + endMin;
  
  if (endMinutes <= startMinutes) {
    return { isValid: false, message: 'La hora de fin debe ser posterior a la hora de inicio' };
  }
  
  return { isValid: true, message: '' };
};

// Validar URL
export const validateUrl = (url, fieldName = 'La URL') => {
  if (!url) return { isValid: true, message: '' }; // Opcional
  
  try {
    new URL(url);
    return { isValid: true, message: '' };
  } catch {
    return { isValid: false, message: `${fieldName} no tiene un formato válido` };
  }
};

// Validar longitud de texto
export const validateTextLength = (text, min = 0, max = 500, fieldName = 'El texto') => {
  if (!text && min > 0) {
    return { isValid: false, message: `${fieldName} es requerido` };
  }
  
  if (text && text.length < min) {
    return { isValid: false, message: `${fieldName} debe tener al menos ${min} caracteres` };
  }
  
  if (text && text.length > max) {
    return { isValid: false, message: `${fieldName} no puede tener más de ${max} caracteres` };
  }
  
  return { isValid: true, message: '' };
};

// Validar selección requerida
export const validateRequired = (value, fieldName = 'Este campo') => {
  if (!value || (typeof value === 'string' && !value.trim())) {
    return { isValid: false, message: `${fieldName} es requerido` };
  }
  
  return { isValid: true, message: '' };
};

// Validar que al menos una opción esté seleccionada en array
export const validateArrayNotEmpty = (array, fieldName = 'Debe seleccionar al menos una opción') => {
  if (!array || !Array.isArray(array) || array.length === 0) {
    return { isValid: false, message: fieldName };
  }
  
  return { isValid: true, message: '' };
};

// Función general para validar un formulario completo
export const validateForm = (data, validationRules) => {
  const errors = {};
  let isValid = true;
  
  for (const [field, rules] of Object.entries(validationRules)) {
    for (const rule of rules) {
      const result = rule(data[field]);
      if (!result.isValid) {
        errors[field] = result.message;
        isValid = false;
        break; // Solo mostrar el primer error por campo
      }
    }
  }
  
  return { isValid, errors };
};

// Reglas de validación predefinidas para entidades de conferencias
export const ponentesValidationRules = {
  nombre: [(value) => validateName(value, 'El nombre')],
  apellido: [(value) => validateName(value, 'El apellido')],
  email: [(value) => validateEmail(value)],
  telefono: [(value) => validatePhone(value)],
  institucion: [(value) => validateRequired(value, 'La institución')],
  especialidad: [(value) => validateRequired(value, 'La especialidad')],
  biografia: [(value) => validateTextLength(value, 0, 1000, 'La biografía')]
};

export const salasValidationRules = {
  nombre: [(value) => validateRequired(value, 'El nombre de la sala')],
  ubicacion: [(value) => validateRequired(value, 'La ubicación')],
  capacidad: [(value) => validateCapacity(value, 1, 10000)],
  tipo: [(value) => validateRequired(value, 'El tipo de sala')],
  descripcion: [(value) => validateTextLength(value, 0, 500, 'La descripción')]
};

export const conferenciasValidationRules = {
  titulo: [(value) => validateRequired(value, 'El título')],
  descripcion: [(value) => validateTextLength(value, 10, 2000, 'La descripción')],
  fecha: [(value) => validateFutureDate(value)],
  horaInicio: [(value) => validateTime(value, 'La hora de inicio')],
  horaFin: [(value) => validateTime(value, 'La hora de fin')],
  ponenteId: [(value) => validateRequired(value, 'El ponente')],
  salaId: [(value) => validateRequired(value, 'La sala')],
  categoria: [(value) => validateRequired(value, 'La categoría')]
};
