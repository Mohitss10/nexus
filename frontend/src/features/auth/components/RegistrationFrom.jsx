
import { useState } from "react";
import api from "../../../services/api";

function RegisterForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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
    setSuccess("");

    try {
      await api.post("/auth/register", formData);

      setSuccess("Account created successfully! Please sign in.");

      setFormData({
        name: "",
        email: "",
        password: "",
      });

    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Registration failed. Please try again."
      );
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

      {success && (
        <p className="text-sm text-green-400 bg-green-500/10 border border-green-500/20 rounded-lg p-3">
          {success}
        </p>
      )}

      <div>
        <label className="block text-sm mb-2">Full name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          required
          className="w-full bg-[#1b1b27] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
      </div>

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
        <label className="block text-sm mb-2">Password</label>
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a password"
          minLength={8}
          required
          className="w-full bg-[#1b1b27] border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-violet-500"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-violet-600 hover:bg-violet-500 disabled:opacity-60 disabled:cursor-not-allowed rounded-lg py-3 text-sm font-semibold transition"
      >
        {loading ? "Creating account..." : "Create Account"}
      </button>

    </form>
  );
}

export default RegisterForm;
