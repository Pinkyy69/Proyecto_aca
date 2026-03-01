import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Interceptor para agregar el token a todas las peticiones
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores de respuesta
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginEndpoint = error.config?.url?.includes('/auth/login');
    const isRegisterEndpoint = error.config?.url?.includes('/auth/register');
    
    console.log('[API INTERCEPTOR] Error recibido:', {
      status: error.response?.status,
      url: error.config?.url,
      isLoginEndpoint,
      isRegisterEndpoint
    });
    
    // Solo redirigir a login si es un 401 Y NO es el endpoint de login
    if (error.response?.status === 401 && !isLoginEndpoint && !isRegisterEndpoint) {
      console.log('[API INTERCEPTOR] Redirigiendo a login por token expirado');
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    } else if (error.response?.status === 401) {
      console.log('[API INTERCEPTOR] Error 401 en login/register - NO redirigiendo');
    }
    
    return Promise.reject(error);
  }
);

// Servicios de Autenticación
export const authService = {
  login: async (email, password) => {
    const response = await api.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (userData) => {
    const response = await api.post('/auth/register', userData);
    return response.data;
  },

  getProfile: async () => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  verifyToken: async () => {
    const response = await api.get('/auth/verify');
    return response.data;
  }
};

// Servicios de Pacientes
export const patientService = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await api.get(`/patients?${params}`);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get(`/patients/${id}`);
    return response.data;
  },

  create: async (patientData) => {
    const response = await api.post('/patients', patientData);
    return response.data;
  },

  update: async (id, patientData) => {
    const response = await api.put(`/patients/${id}`, patientData);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete(`/patients/${id}`);
    return response.data;
  },

  getStats: async () => {
    const response = await api.get('/patients/stats');
    return response.data;
  }
};

// Servicios de Exámenes
export const examService = {
  getAll: async () => {
    const response = await api.get('/exams');
    return response.data;
  },

  create: async (examData) => {
    const response = await api.post('/exams', examData);
    return response.data;
  }
};

// Servicios de Empresas
export const companyService = {
  getAll: async () => {
    const response = await api.get('/companies');
    return response.data;
  },

  create: async (companyData) => {
    const response = await api.post('/companies', companyData);
    return response.data;
  }
};

export default api;
