import axios from "axios";

const API_BASE = "http://localhost:8000";

const handleResponse = async (request) => {
  try {
    const res = await request;
    return res.data;
  } catch (err) {
    const msg =
      err.response?.data?.detail || err.response?.data?.message || err.message;

    throw new Error(msg);
  }
};

export const login = (email, password) =>
  handleResponse(axios.post(`${API_BASE}/auth/login`, { email, password }));

export const signup = (email, password, confirmPassword) =>
  handleResponse(
    axios.post(`${API_BASE}/auth/signup`, {
      email,
      password,
      confirmPassword,
    })
  );

export const forgotPassword = (email) =>
  handleResponse(axios.post(`${API_BASE}/auth/forgot-password`, { email }));

export const googleLoginRedirect = () => {
  window.location.href = `${API_BASE}/auth/google`;
};

export const getApiKey = (token) =>
  handleResponse(
    axios.get(`${API_BASE}/user/api-key`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  ).then((res) => res.apiKey);

export const regenerateApiKey = (token) =>
  handleResponse(
    axios.post(
      `${API_BASE}/user/api-key/regenerate`,
      {},
      { headers: { Authorization: `Bearer ${token}` } }
    )
  ).then((res) => res.apiKey);

export const getUsage = (token) =>
  handleResponse(
    axios.get(`${API_BASE}/user/usage`, {
      headers: { Authorization: `Bearer ${token}` },
    })
  );
