import { useEffect, useState } from "react";

import {
  getAdminDashboard,
  getAdminUsers,
  deleteAdminUser
} from "../services/api.js";

export default function AdminDashboard() {

  const [stats, setStats] = useState(null);

  const [users, setUsers] = useState([]);

  const [message, setMessage] = useState("");

  const loadData = async () => {
    try {

      const dashboard =
        await getAdminDashboard();

      const userList =
        await getAdminUsers();

      setStats(dashboard);
      setUsers(userList);

    } catch (error) {
      setMessage("Unable to load admin dashboard"+ error.message);
    }
  };

  useEffect(() => {

  const fetchData = async () => {
    await loadData();
  };

  fetchData();

}, []);
  

  const handleDelete = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {

      await deleteAdminUser(id);

      setMessage("User deleted successfully");

      loadData();

    } catch (error) {
      setMessage("Unable to delete user" + error.message);
    }
  };

  if (!stats) {
    return <p>Loading dashboard...</p>;
  }

  return (
    <div>

      <h1>Admin Dashboard</h1>

      <h3>Total Users: {stats.totalUsers}</h3>

      <h3>Total Vaults: {stats.totalVaults}</h3>

      <h2>Registered Users</h2>

      {users.map((user) => (

        <div key={user._id}>

          <p>{user.name}</p>

          <p>{user.email}</p>

          <button
            onClick={() => handleDelete(user._id)}
          >
            Delete User
          </button>

        </div>

      ))}

      <p>{message}</p>

    </div>
  );
}