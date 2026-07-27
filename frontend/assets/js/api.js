// API Client Module
const API = {
  events: {
    getAll: (params) => apiRequest(`/events?${new URLSearchParams(params)}`),
    getBySlug: (slug) => apiRequest(`/events/${slug}`),
    getFeatured: () => apiRequest('/events/featured'),
  },
  registrations: {
    submit: (data) => apiRequest('/registrations', { method: 'POST', body: JSON.stringify(data) }),
    getMyRegistrations: () => apiRequest('/registrations/me'),
    getById: (id) => apiRequest(`/registrations/${id}`),
  },
  announcements: {
    getAll: () => apiRequest('/announcements'),
  },
  gallery: {
    getAll: () => apiRequest('/gallery'),
    getAlbum: (id) => apiRequest(`/gallery/${id}`),
  },
  winners: {
    getAll: (params) => apiRequest(`/winners?${new URLSearchParams(params)}`),
  },
  certificates: {
    verify: (regId) => apiRequest(`/certificates/verify/${regId}`),
    download: (regId) => apiRequest(`/certificates/download/${regId}`),
  },
  faqs: {
    getAll: (params) => apiRequest(`/faqs?${new URLSearchParams(params)}`),
  },
  contact: {
    submit: (data) => apiRequest('/contact', { method: 'POST', body: JSON.stringify(data) }),
  },
  cms: {
    getPage: (page) => apiRequest(`/cms/${page}`),
  },
  settings: {
    get: () => apiRequest('/settings'),
  },
  auth: {
    login: (credentials) => apiRequest('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
    register: (data) => apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    logout: () => apiRequest('/auth/logout', { method: 'POST' }),
    forgotPassword: (email) => apiRequest('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    resetPassword: (token, password) => apiRequest('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, password }) }),
    refreshToken: () => apiRequest('/auth/refresh-token', { method: 'POST' }),
  },
  admin: {
    dashboard: () => apiRequest('/admin/dashboard'),
    events: {
      getAll: (params) => apiRequest(`/admin/events?${new URLSearchParams(params)}`),
      create: (data) => apiRequest('/admin/events', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => apiRequest(`/admin/events/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => apiRequest(`/admin/events/${id}`, { method: 'DELETE' }),
    },
    registrations: {
      getAll: (params) => apiRequest(`/admin/registrations?${new URLSearchParams(params)}`),
      updateStatus: (id, status) => apiRequest(`/admin/registrations/${id}/status`, { method: 'PUT', body: JSON.stringify({ status }) }),
      export: (params) => apiRequest(`/admin/registrations/export?${new URLSearchParams(params)}`),
    },
    users: {
      getAll: () => apiRequest('/admin/users'),
      updateRole: (id, role) => apiRequest(`/admin/users/${id}/role`, { method: 'PUT', body: JSON.stringify({ role }) }),
    },
    analytics: {
      getSummary: () => apiRequest('/admin/analytics/summary'),
      getChartData: (type, range) => apiRequest(`/admin/analytics/chart?type=${type}&range=${range}`),
    },
    cms: {
      getPage: (page) => apiRequest(`/admin/cms/${page}`),
      updateSection: (page, sectionId, data) => apiRequest(`/admin/cms/${page}/sections/${sectionId}`, { method: 'PUT', body: JSON.stringify(data) }),
      reorderSections: (page, order) => apiRequest(`/admin/cms/${page}/sections/reorder`, { method: 'POST', body: JSON.stringify({ order }) }),
    },
    media: {
      getAll: () => apiRequest('/admin/media'),
      upload: (file) => {
        const formData = new FormData();
        formData.append('file', file);
        return apiRequest('/admin/media/upload', {
          method: 'POST',
          body: formData,
          headers: { 'Content-Type': undefined } // let browser set it with boundary
        });
      },
      delete: (id) => apiRequest(`/admin/media/${id}`, { method: 'DELETE' }),
    },
    announcements: {
      getAll: () => apiRequest('/admin/announcements'),
      create: (data) => apiRequest('/admin/announcements', { method: 'POST', body: JSON.stringify(data) }),
      update: (id, data) => apiRequest(`/admin/announcements/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
      delete: (id) => apiRequest(`/admin/announcements/${id}`, { method: 'DELETE' }),
    },
    certificates: {
      generate: (registrationId) => apiRequest(`/admin/certificates/generate/${registrationId}`, { method: 'POST' }),
      getAll: (params) => apiRequest(`/admin/certificates?${new URLSearchParams(params)}`),
    },
    gallery: {
      createAlbum: (data) => apiRequest('/admin/gallery/albums', { method: 'POST', body: JSON.stringify(data) }),
      addImage: (albumId, data) => apiRequest(`/admin/gallery/albums/${albumId}/images`, { method: 'POST', body: JSON.stringify(data) }),
      delete: (id) => apiRequest(`/admin/gallery/${id}`, { method: 'DELETE' }),
    },
    activityLogs: {
      getAll: (params) => apiRequest(`/admin/activity-logs?${new URLSearchParams(params)}`),
      restore: (logId) => apiRequest(`/admin/activity-logs/${logId}/restore`, { method: 'POST' }),
    },
    settings: {
      get: () => apiRequest('/admin/settings'),
      update: (data) => apiRequest('/admin/settings', { method: 'PUT', body: JSON.stringify(data) }),
    },
  },
};
