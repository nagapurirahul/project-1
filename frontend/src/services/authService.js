import API from "./api";

// Login user
export const loginUser = async (email, password) => {
  const res = await API.post("/auth/login", { email, password });
  return res.data;
};

// Register user
export const registerUser = async (name, email, password, role) => {
  const res = await API.post("/auth/register", { name, email, password, role });
  return res.data;
};

// Get current user info
export const getCurrentUser = async () => {
  const res = await API.get("/auth/me");
  return res.data;
};
