import React, { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import Button from "./ui/Button";
import Input from "./ui/Input";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const success = await login(email, password);
    if (!success) {
      setError("Invalid credentials");
      return;
    }
    navigate("/dashboard");
  };

  const testAccounts = [
    "admin@acme.test",
    "user@acme.test",
    "admin@globex.test",
    "user@globex.test",
  ];

  return (
    <div className="max-w-md mx-auto mt-12 p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-4">Login</h2>
      {error && <div className="text-red-600 mb-4">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          label="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <div className="flex items-center justify-between">
          <Link to="/register" className="text-sm text-gray-600">
            Create account
          </Link>
          <Button type="submit">Login</Button>
        </div>
      </form>

      <div className="mt-6">
        <h3 className="font-medium mb-2">Test Accounts (password: password)</h3>
        <div className="flex flex-wrap gap-2">
          {testAccounts.map((a) => (
            <button
              key={a}
              onClick={() => setEmail(a)}
              className="px-3 py-1 border rounded-md text-sm bg-gray-50 hover:bg-gray-100"
            >
              {a}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Login;
