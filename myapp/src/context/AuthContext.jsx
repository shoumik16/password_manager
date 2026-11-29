import {
  createContext,
  useContext,
  useState
} from "react";

import {
  loginUser,
  registerUser,
  setToken
} from "../services/api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const [token, setAuthToken] = useState(null);

  // Registration
  const register = async (data) => {
    return await registerUser(data);
  };

  // Login
  const login = async (data) => {
    const result = await loginUser(data);

    setAuthToken(result.token);

    setToken(result.token);

    setUser(result.user);

    return result;
  };

  // Logout
  const logout = () => {
    setAuthToken(null);

    setToken(null);

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        register,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}