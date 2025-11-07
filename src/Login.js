import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const BIN_ID = "690c3b5fae596e708f47b59a";
const MASTER_KEY = "$2a$10$7btF2ueVFkotAMu8pXD2MedNH/zEa7JSJZ0tEk/GuqC3aDj9otX9K";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, {
        method: "GET",
        headers: { "X-Master-Key": MASTER_KEY, "Content-Type": "application/json" },
      });

      if (!response.ok) throw new Error("Failed to fetch user data");

      const data = await response.json();
      const users = Array.isArray(data.record) ? data.record : [];
      const matchedUser = users.find((u) => u.email === email && u.password === password);

      if (matchedUser) {
        alert("✅ Login Successful!");
        navigate("/users");
      } else {
        alert("❌ Invalid Email or Password!");
      }
    } catch (error) {
      console.error("Login Error:", error);
      alert("⚠️ Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-100 via-gray-50 to-white">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-96 border border-gray-200 animate-fadeIn">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-900">BookFinder Login</h1>
        <form onSubmit={handleLogin} className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold hover:bg-blue-700 transition disabled:bg-gray-400"
          >
            {loading ? "Checking..." : "Login"}
          </button>
          <button
            type="button"
            onClick={() => navigate("/register")}
            className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition"
          >
            Go to Register
          </button>
        </form>
      </div>
    </div>
  );
}

export default LoginForm;
