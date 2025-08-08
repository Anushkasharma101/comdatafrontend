import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (!email || !password) {
      setError("Please enter both email and password.");
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      localStorage.setItem("token", response.data.token);
      setLoading(false);
      navigate("/dashboard");
      alert("Login successful!");
      
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError("Login failed. Please try again.");
      }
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
            Login
          </div>
          <form
            onSubmit={handleSubmit}
            className="flex flex-col w-[90%] h-[90%] gap-3 font-poppins"
          >
            {error && (
              <div className="text-red-600 font-semibold">{error}</div>
            )}
            <label className="font-semibold">Email</label>
            <input
              type="email"
              placeholder="Email"
              className="p-3 rounded border border-gray-400 focus:outline-none"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              required
            />
            <label className="font-semibold">Password</label>
            <input
              type="password"
              placeholder="Password"
              className="p-3 rounded border border-gray-400 focus:outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
              required
            />

            <button
              type="submit"
              className={`w-full h-[10%] flex justify-center items-center mt-2 bg-blue-950 text-white rounded-md font-semibold ${
                loading ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
              }`}
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
          <p className="mt-4">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="text-blue-700 underline cursor-pointer"
              disabled={loading}
            >
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
