/**
 * Utilidades generales para la aplicación
 */

// Capitalizar primera letra de cada palabra
export const capitalizeWords = (str) => {
  if (!str) return '';
  return str.replace(/\b\w/g, (char) => char.toUpperCase());
};

// Capitalizar solo la primera letra
export const capitalizeFirst = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Truncar texto con ellipsis
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

// Generar ID único
export const generateUniqueId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Limpiar espacios extras de un string
export const cleanWhitespace = (str) => {
  if (!str) return '';
  return str.replace(/\s+/g, ' ').trim();
};

// Remover acentos de un string
export const removeAccents = (str) => {
  if (!str) return '';
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
};

// Búsqueda fuzzy simple
export const fuzzySearch = (searchTerm, text) => {
  if (!searchTerm || !text) return false;
  
  const search = removeAccents(searchTerm.toLowerCase());
  const target = removeAccents(text.toLowerCase());
  
  return target.includes(search);
};

// Filtrar array por múltiples propiedades
export const filterByMultipleProperties = (array, searchTerm, properties) => {
  if (!searchTerm) return array;
  
  return array.filter(item => 
    properties.some(prop => 
      fuzzySearch(searchTerm, item[prop]?.toString() || '')
    )
  );
};

// Ordenar array por propiedad
export const sortByProperty = (array, property, direction = 'asc') => {
  return [...array].sort((a, b) => {
    const aValue = a[property];
    const bValue = b[property];
    
    if (aValue < bValue) return direction === 'asc' ? -1 : 1;
    if (aValue > bValue) return direction === 'asc' ? 1 : -1;
    return 0;
  });
};

// Agrupar array por propiedad
export const groupBy = (array, property) => {
  return array.reduce((groups, item) => {
    const key = item[property];
    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(item);
    return groups;
  }, {});
};

// Obtener valores únicos de una propiedad en un array
export const getUniqueValues = (array, property) => {
  return [...new Set(array.map(item => item[property]).filter(Boolean))];
};

// Formatear número con separadores de miles
export const formatNumber = (number) => {
  if (number == null) return '';
  return new Intl.NumberFormat('es-ES').format(number);
};

// Formatear moneda
export const formatCurrency = (amount, currency = 'EUR') => {
  if (amount == null) return '';
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// Formatear porcentaje
export const formatPercentage = (value, decimals = 1) => {
  if (value == null) return '';
  return `${(value * 100).toFixed(decimals)}%`;
};

// Convertir bytes a formato legible
export const formatBytes = (bytes, decimals = 2) => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
};

// Debounce function
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func.apply(null, args), delay);
  };
};

// Throttle function
export const throttle = (func, delay) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func.apply(null, args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, delay);
    }
  };
};

// Copiar texto al portapapeles
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback para navegadores más antiguos
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    return true;
  }
};

// Detectar si es dispositivo móvil
export const isMobile = () => {
  return window.innerWidth <= 768 || /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// Scroll suave a elemento
export const scrollToElement = (elementId, offset = 0) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.offsetTop - offset;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
};

// Generar color aleatorio
export const generateRandomColor = () => {
  return '#' + Math.floor(Math.random()*16777215).toString(16);
};

// Obtener contraste de color (claro u oscuro)
export const getContrastColor = (hexColor) => {
  const r = parseInt(hexColor.substr(1,2),16);
  const g = parseInt(hexColor.substr(3,2),16);
  const b = parseInt(hexColor.substr(5,2),16);
  const yiq = ((r*299)+(g*587)+(b*114))/1000;
  return (yiq >= 128) ? 'black' : 'white';
};

// Validar si es URL válida
export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

// Obtener extensión de archivo
export const getFileExtension = (filename) => {
  return filename.slice((filename.lastIndexOf(".") - 1 >>> 0) + 2);
};

// Convertir objeto a parámetros de URL
export const objectToParams = (obj) => {
  return new URLSearchParams(obj).toString();
};

// Convertir parámetros de URL a objeto
export const paramsToObject = (params) => {
  return Object.fromEntries(new URLSearchParams(params));
};

// Esperar un tiempo determinado
export const sleep = (ms) => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

// Crear avatar con iniciales
export const createInitialsAvatar = (name, size = 40, backgroundColor = '#FF6B35') => {
  if (!name) return null;
  
  const words = name.trim().split(' ');
  const initials = words.length >= 2 
    ? words[0][0] + words[words.length - 1][0]
    : words[0][0] + (words[0][1] || '');
    
  return {
    initials: initials.toUpperCase(),
    style: {
      width: size,
      height: size,
      backgroundColor,
      color: getContrastColor(backgroundColor),
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      fontSize: size * 0.4
    }
  };
};

// Obtener el saludo según la hora del día
export const getGreeting = () => {
  const hour = new Date().getHours();
  
  if (hour >= 6 && hour < 12) return 'Buenos días';
  if (hour >= 12 && hour < 18) return 'Buenas tardes';
  return 'Buenas noches';
};

// Generar contraseña aleatoria
export const generateRandomPassword = (length = 8) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
};
