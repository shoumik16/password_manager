
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import {
  AuthProvider,
  useAuth
} from "./context/AuthContext";

import Register from "./pages/Register";
import Login from "./pages/Login";
import VaultEntry from "./pages/VaultEntry";
import AdminDashboard from "./pages/AdminDashboard";

import ProtectedRoute from "./components/ProtectedRoute";
import "./utils/testCrypto";

function AppRoutes() {

  const { user } = useAuth();

  return (
    <Routes>

      {/* Registration */}
      <Route
        path="/register"
        element={
          user
            ? <Navigate to="/vault" replace />
            : <Register />
        }
      />

      {/* Login */}
      <Route
        path="/login"
        element={
          user
            ? <Navigate
                to={user.role === "admin" ? "/admin" : "/vault"}
                replace
              />
            : <Login />
        }
      />

      {/* Vault entry */}
      <Route
        path="/vault"
        element={
          <ProtectedRoute>
            <VaultEntry />
          </ProtectedRoute>
        }
      />

      {/* Admin dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Homepage */}
      <Route
        path="/"
        element={
          <Navigate
            to={
              user
                ? user.role === "admin"
                  ? "/admin"
                  : "/vault"
                : "/login"
            }
            replace
          />
        }
      />

      {/* Unknown routes */}
      <Route
        path="*"
        element={
          <Navigate
            to={
              user
                ? user.role === "admin"
                  ? "/admin"
                  : "/vault"
                : "/login"
            }
            replace
          />
        }
      />

    </Routes>
  );
}


export default function App() {

  return (
    <BrowserRouter>

      <AuthProvider>

        <AppRoutes />

      </AuthProvider>

    </BrowserRouter>
  );
}
