export const logout = () => {
  localStorage.removeItem("token");
  window.location.href = "/login";
};

export const isLoggedIn = () => {
  return !!localStorage.getItem("token");
};

// Optional: decode JWT to check expiry (client-side safety)
export const isTokenExpired = (token) => {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    const exp = payload.exp * 1000; // convert to ms
    return Date.now() > exp;
  } catch {
    return true;
  }
};
