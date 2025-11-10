import React, { useState } from "react";
import Home from "./home";

function Login() {
  const [form, setForm] = useState({
    name: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault(); // prevent page reload
    setError("");
    setSuccess("");

    try {
      // Fetch all users from the same API you used in registration
      const response = await fetch("http://localhost:3000/users");
      const users = await response.json();

      // Find the user that matches the name
      const user = users.find(
        (u) => u.name === form.name && u.password === form.password
      );

      if (user) {
        setSuccess("Login successful");
        console.log("User logged in:", user);
        // You could redirect or store user info here
        // e.g., localStorage.setItem("user", JSON.stringify(user));
      } else {
        setError("Invalid name or password.");
      }
    } catch (err) {
      console.error("Error during login:", err);
      setError("Server error — please try again later.");
    }
  }
  //23
  return (
    <div>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">name</label>
        <input
          type="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit">Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </div>
  );
}

export default Login;
