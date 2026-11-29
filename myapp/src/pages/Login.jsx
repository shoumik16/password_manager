

import { useState } from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";


export default function Login() {

  const { login } = useAuth();

  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);


  const handleSubmit = async (e) => {

    e.preventDefault();

    setMessage("");

    setLoading(true);

    try {

      const result = await login({
        email,
        password
      });

      if (result.user.role === "admin") {

        navigate("/admin", {
          replace: true
        });

      } else {

        // VaultEntry checks whether the vault exists
        navigate("/vault", {
          replace: true
        });

      }

    } catch (error) {

      setMessage(
        error.response?.data?.message ||
        "Login failed. Please check your email and password."
      );

    } finally {

      setLoading(false);

    }

  };


  return (

    <div>

      <h2>Login</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          required
        />

        <input
          type="password"
          placeholder="Account password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          required
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

      <p>{message}</p>

      <p>
        Don't have an account?{" "}

        <Link to="/register">
          Register here
        </Link>
      </p>

    </div>

  );

}
