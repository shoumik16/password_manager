
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api"
});


// Set JWT token
export function setToken(token) {

  if (token) {

    API.defaults.headers.common.Authorization =
      `Bearer ${token}`;

  } else {

    delete API.defaults.headers.common.Authorization;

  }

}


// Register user
export const registerUser = async (data) => {

  const response = await API.post(
    "/auth/register",
    data
  );

  return response.data;

};


// Login user
export const loginUser = async (data) => {

  const response = await API.post(
    "/auth/login",
    data
  );

  return response.data;

};


// Get encrypted vault
export const getVault = async () => {

  const response = await API.get("/vault");

  return response.data;

};


// Save encrypted vault
export const saveVault = async (data) => {

  console.log("saveVault API called");
  console.log("Vault data:", data);

  try {

    const response = await API.put(
      "/vault",
      data
    );

    console.log("Vault API response:", response.data);

    return response.data;

  } catch (error) {

    console.error(
      "Vault API error:",
      error.response?.data || error.message
    );

    throw error;

  }

};


// Admin dashboard
export const getAdminDashboard = async () => {

  const response = await API.get(
    "/admin/dashboard"
  );

  return response.data;

};


// Admin users
export const getAdminUsers = async () => {

  const response = await API.get(
    "/admin/users"
  );

  return response.data;

};


// Delete admin user
export const deleteAdminUser = async (id) => {

  const response = await API.delete(
    `/admin/users/${id}`
  );

  return response.data;

};
