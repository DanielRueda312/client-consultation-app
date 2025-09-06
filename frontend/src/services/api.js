import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para manejar errores de red
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        message: 'Tiempo de espera agotado. Intenta nuevamente.',
        status: 408
      });
    }
    if (!error.response) {
      return Promise.reject({
        message: 'Error de conexión. Verifica que el servidor esté ejecutándose.',
        status: 0
      });
    }
    return Promise.reject(error.response.data);
  }
);

export const clientService = {
  // Consultar cliente por documento
  getClient: async (documentType, documentNumber) => {
    try {
      const response = await api.get('/client', {
        params: {
          document_type: documentType,
          document_number: documentNumber
        }
      });
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Error desconocido',
        status: error.status || 500
      };
    }
  },

  // Verificar salud del servidor
  healthCheck: async () => {
    try {
      const response = await api.get('/health');
      return {
        success: true,
        data: response.data
      };
    } catch (error) {
      return {
        success: false,
        error: error.message || 'Servidor no disponible'
      };
    }
  }
};

export default api;




