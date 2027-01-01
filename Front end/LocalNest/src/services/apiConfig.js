/**
 * Central API configuration.
 * Currently running in UI-only mock mode.
 * When backend APIs are ready, set USE_MOCK_API to false and
 * replace each service's implementation with fetch/axios calls to API_BASE_URL.
 */
export const USE_MOCK_API = true;
export const API_BASE_URL = 'http://localhost:5000/api';
