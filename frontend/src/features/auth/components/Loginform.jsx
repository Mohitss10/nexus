
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import api from "../../../services/api";
import { useAuth } from "../../../context/AuthContext";

function LoginForm() {
  const navigate = useNavigate();
  const location = useLocation();

  const { setUser } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await api.post("/auth/login", formData);

      const { token, user } = response.data;

      // Save authentication token
      localStorage.setItem("nexus_token", token);

      // Get user details if login response doesn't include them
      if (user) {
        setUser(user);
      } else {
        const userResponse = await api.get("/auth/me");
        setUser(userResponse.data.user || userResponse.data);
      }

      // Return to requested page or Dashboard
      const redirectPath =
        location.state?.from?.pathname || "/dashboard";

      navigate(redirectPath, { replace: true });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Login failed. Please try again."
      );

      localStorage.removeItem("nexus_token");
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      {error && (
        <p className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-3">
          {error}
        </p>
      )}

      <div>
        <label className="block text-sm mb-2">Email address</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          required
          className="w-full bg-[#1b1b27] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
      </div>

      <div>
        <div className="flex justify-between mb-2">
          <label className="text-sm">Password</label>

          <button
            type="button"
            onClick={() => navigate("/forgot-password")}
            className="text-xs text-violet-400 hover:text-violet-300"
          >
            Forgot password?
          </button>
        </div>

        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          required
          className="w-full bg-[#1b1b27] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg py-3 text-sm font-semibold transition"
      >
        {loading ? "Signing in..." : "Sign In"}
      </button>

    </form>
  );
}

export default LoginForm;
