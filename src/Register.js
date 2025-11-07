import React, { useState } from "react";
import { z } from "zod";
import { useNavigate } from "react-router-dom";

const registerScheme = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  mobile: z.string().regex(/^[0-9]{10}$/, "Mobile number must be 10 digits"),
  password: z
    .string()
    .min(3, "Minimum 4 characters")
    .max(6, "Maximum 6 characters")
    .regex(/^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/, "Need a capital letter, number & special symbol"),
});

function RegisterForm() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: "", email: "", mobile: "", password: "" });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = registerScheme.safeParse(formData);
    if (!result.success) {
      const newErrors = {};
      result.error.issues.forEach((err) => (newErrors[err.path[0]] = err.message));
      setErrors(newErrors);
      return;
    }
    setErrors({});
    setMessage("⌛ Saving Data...");

    const BIN_ID = "690c3b5fae596e708f47b59a";
    const MASTER_KEY = "$2a$10$7btF2ueVFkotAMu8pXD2MedNH/zEa7JSJZ0tEk/GuqC3aDj9otX9K";

    try {
      const getRes = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}/latest`, { headers: { "X-Master-Key": MASTER_KEY } });
      let existingData = [];
      if (getRes.ok) {
        const jsonData = await getRes.json();
        existingData = jsonData.record || [];
      }

      const updatedData = [...existingData, formData];
      const putRes = await fetch(`https://api.jsonbin.io/v3/b/${BIN_ID}`, {
        method: "PUT",
        headers: { "Content-type": "application/json", "X-Master-Key": MASTER_KEY },
        body: JSON.stringify(updatedData),
      });

      if (putRes.ok) {
        setMessage("✔️ Registration Successful!");
        setFormData({ name: "", email: "", mobile: "", password: "" });
      } else {
        setMessage("❌ Failed to save data. Check Bin ID or Key.");
      }
    } catch (err) {
      console.error(err);
      setMessage("❗ Network or Permission error while saving data.");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-r from-gray-100 via-gray-50 to-white">
      <div className="bg-white shadow-2xl rounded-3xl p-10 w-96 border border-gray-200 animate-fadeIn">
        <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">📝 Register</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          {["name","email","mobile","password"].map((field) => (
            <div key={field}>
              <input
                type={field === "password" ? "password" : "text"}
                name={field}
                placeholder={`Enter ${field.charAt(0).toUpperCase()+field.slice(1)}`}
                value={formData[field]}
                onChange={handleChange}
                className="w-full border border-gray-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
              />
              {errors[field] && <p className="text-red-500 text-sm mt-1">{errors[field]}</p>}
            </div>
          ))}
          <button type="submit" className="w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition">
            Register
          </button>
        </form>
        <p className="text-gray-600 mt-4 text-center">{message}</p>
        <button
          onClick={() => navigate("/")}
          className="w-full mt-4 bg-blue-500 text-white py-3 rounded-xl font-semibold hover:bg-blue-600 transition"
        >
          🔙 Back to Login
        </button>
      </div>
    </div>
  );
}

export default RegisterForm;
