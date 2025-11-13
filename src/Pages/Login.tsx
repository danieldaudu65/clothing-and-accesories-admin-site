import React, { useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import { apiRequest } from "../utils/apiRequest";
import { logo2 } from "../assets";

interface FormData {
  username: string;
  email: string;
  password: string;
}

const Signup: React.FC = () => {
  const [state, setState] = useState<"Login to Account" | "Create a Cart Account">(
    "Login to Account"
  );
  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Handle Signup
  const handleSignup = async () => {
    if (!formData.username || !formData.email || !formData.password) {
      toast.error("Please fill in all fields!");
      return;
    }

    setLoading(true);
    const { success, data } = await apiRequest("/admin_auth/signup", {
      method: "POST",
      body: formData,
      showSuccess: true,
    });
    setLoading(false);

    if (success) {
      toast.success("Account created successfully!");
      setState("Login to Account");
      setFormData({ username: "", email: "", password: "" });
    }
  };

  // ✅ Handle Login
  const handleLogin = async () => {
    if (!formData.email || !formData.password) {
      toast.error("Email and password are required!");
      return;
    }

    setLoading(true);
    const { success, data } = await apiRequest("/admin_auth/login", {
      method: "POST",
      body: formData,
      showSuccess: true,
    });
    setLoading(false);

    if (success) {
      localStorage.setItem("auth-token", data.token);
      toast.success("Login successful!");
      navigate("/home");
    }
    else {
      toast.error("Invalid email or password!");
    }
  };

  return (
    <div className="flex flex-col  min-h-screen bg-gray-50 text-center px-6">
      <span className="text-3xl font-extrabold text-indigo-600 mb-4 cursor-pointer">
        <img src={logo2} alt="logo" className="w-42 mx-auto" />
      </span>

      <div className="bg-white rounded-2xl px-8 py-10 w-full max-w-sm">
        <h3 className="text-2xl font-bold mb-2 text-gray-800">{state}</h3>
        <p className="text-sm text-gray-500 mb-6">
          Please enter your details to get started with Cart
        </p>

        <div className="flex flex-col gap-4">
          {state === "Create a Cart Account" && (
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Full Name"
              className="border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
            />
          )}

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="border border-gray-300 rounded-lg p-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />

          <button
            type="button"
            onClick={state === "Create a Cart Account" ? handleSignup : handleLogin}
            disabled={loading}
            className={`w-full font-semibold py-2 rounded-lg transition ${loading
                ? "bg-indigo-400 cursor-not-allowed"
                : "bg-indigo-600 hover:bg-indigo-700 text-white"
              }`}
          >
            {loading
              ? state === "Create a Cart Account"
                ? "Creating Account..."
                : "Logging in..."
              : state === "Create a Cart Account"
                ? "Sign Up"
                : "Log In"}
          </button>
        </div>

        <div className="mt-6 text-sm text-gray-600">
          {state === "Create a Cart Account" ? (
            <p>
              Already have an account?{" "}
              <span
                onClick={() => setState("Login to Account")}
                className="text-indigo-600 cursor-pointer hover:underline"
              >
                Login here
              </span>
            </p>
          ) : (
            <p>
              Create an account?{" "}
              <span
                onClick={() => setState("Create a Cart Account")}
                className="text-indigo-600 cursor-pointer hover:underline"
              >
                Click here
              </span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Signup;
