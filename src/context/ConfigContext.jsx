import { createContext, useContext, useState } from 'react';

const ConfigContext = createContext();

export const useConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useConfig debe ser usado dentro de un ConfigProvider');
  }
  return context;
};

export const ConfigProvider = ({ children }) => {
  const [config, setConfig] = useState({
    // Configuración de la aplicación
    appName: 'Sistema de Conferencias',
    version: '1.0.0',
    
    // Configuración de API
    apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
    useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true' || true,
    
    // Configuración de la interfaz
    theme: 'light',
    primaryColor: '#FF6B35',
    secondaryColor: '#F7931E',
    
    // Configuración de funcionalidades
    features: {
      exportData: true,
      notifications: true,
      analytics: true,
      multiLanguage: false
    },
    
    // Configuración de paginación
    pagination: {
      defaultPageSize: 10,
      pageSizeOptions: [10, 25, 50, 100]
    },
    
    // Configuración de formato
    dateFormat: 'DD/MM/YYYY',
    timeFormat: 'HH:mm',
    currency: 'EUR',
    
    // Configuración específica de conferencias
    conference: {
      maxDurationHours: 8,
      minDurationMinutes: 30,
      defaultCapacity: 100,
      advanceBookingDays: 365,
      categories: [
        'Tecnología',
        'Ciencias',
        'Medicina',
        'Educación',
        'Negocios',
        'Arte y Cultura',
        'Ingeniería',
        'Investigación'
      ]
    }
  });

  const updateConfig = (newConfig) => {
    setConfig(prevConfig => ({
      ...prevConfig,
      ...newConfig
    }));
  };

  const resetConfig = () => {
    setConfig({
      appName: 'Sistema de Conferencias',
      version: '1.0.0',
      apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
      useMockApi: import.meta.env.VITE_USE_MOCK_API === 'true' || true,
      theme: 'light',
      primaryColor: '#FF6B35',
      secondaryColor: '#F7931E',
      features: {
        exportData: true,
        notifications: true,
        analytics: true,
        multiLanguage: false
      },
      pagination: {
        defaultPageSize: 10,
        pageSizeOptions: [10, 25, 50, 100]
      },
      dateFormat: 'DD/MM/YYYY',
      timeFormat: 'HH:mm',
      currency: 'EUR',
      conference: {
        maxDurationHours: 8,
        minDurationMinutes: 30,
        defaultCapacity: 100,
        advanceBookingDays: 365,
        categories: [
          'Tecnología',
          'Ciencias',
          'Medicina',
          'Educación',
          'Negocios',
          'Arte y Cultura',
          'Ingeniería',
          'Investigación'
        ]
      }
    });
  };

  const value = {
    config,
    updateConfig,
    resetConfig
  };

  return (
    <ConfigContext.Provider value={value}>
      {children}
    </ConfigContext.Provider>
  );
};
