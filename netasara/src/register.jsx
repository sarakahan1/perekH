import React from "react";
import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
  });
  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  fetch("http://localhost:3000/users", {
    method: "POST",
    body: JSON.stringify({
      name: form.name,
      email: form.email,
      userId: 1,
    }),
    headers: {
      "Content-type": "application/json; charset=UTF-8",
    },
  })
    .then((response) => response.json())
    .then((json) => console.log(json));

  return (
    <>
      <form>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        ></input>

        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        ></input>
      </form>
    </>
  );
}

export default Register;
