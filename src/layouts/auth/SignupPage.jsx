import React, { useState } from "react";
import axios from "axios";

const SignupPage = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "", 
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    if (!form.name || !form.email || !form.password || !form.role) {
      setError("Please fill all fields.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/register",
        {
          name: form.name,
          email: form.email,
          password: form.password,
          role: form.role === "admin" ? "Admin" : "Viewer", 
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      setSuccess("Registration successful! You can now login.",response);
      setForm({ name: "", email: "", password: "", role: "" }); 
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Registration failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full h-full bg-gray-300 flex justify-center items-center">
      <div className="w-[90%] h-[80%] bg-white rounded-md p-5 flex gap-2">
        <div className="w-[30%] h-full">
          <img
            src="/Assets/loginimg.svg"
            alt="loginimg"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-[70%] h-full flex justify-center flex-col items-center p-4">
          <div className="font-poppins text-3xl w-full h-[10%] flex items-center justify-center">
            Register
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col w-[90%] h-[90%] gap-3 font-poppins"
          >
            {error && (
              <div className="text-red-600 font-semibold">{error}</div>
            )}
            {success && (
              <div className="text-green-600 font-semibold">{success}</div>
            )}

            <label className="font-semibold">Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              className="p-3 rounded border border-gray-400 focus:outline-none"
              value={form.name}
              onChange={handleChange}
              required
              disabled={loading}
            />

            <label className="font-semibold">Email</label>
            <input
              type="email"
              name="email"
              placeholder="Email"
              className="p-3 rounded border border-gray-400 focus:outline-none"
              value={form.email}
              onChange={handleChange}
              required
              disabled={loading}
            />

            <label className="font-semibold">Password</label>
            <input
              type="password"
              name="password"
              placeholder="Password"
              className="p-3 rounded border border-gray-400 focus:outline-none"
              value={form.password}
              onChange={handleChange}
              required
              disabled={loading}
            />

            <label className="font-semibold">Role</label>
            <select
              name="role"
              className="p-3 rounded border border-gray-400 focus:outline-none"
              value={form.role}
              onChange={handleChange}
              required
              disabled={loading}
            >
              <option value="" disabled>
                Select Role
              </option>
              {/* Map roles to match your backend. 'Admin' and 'Viewer' or 'User' */}
              <option value="user">Viewer</option>
              <option value="admin">Admin</option>
            </select>

            <button
              type="submit"
              className={`w-full h-[10%] mt-4 bg-blue-950 text-white rounded-md font-semibold ${
                loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
              disabled={loading}
            >
              {loading ? "Registering..." : "Register"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
