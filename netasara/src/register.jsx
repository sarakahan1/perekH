import React from "react";
import { useState } from "react";

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    passwordCheck: "",
  });
  //   let bool = true;
  function handleSubmit() {
    fetch("http://localhost:3000/users", {
      method: "POST",
      body: JSON.stringify({
        name: form.name,
        email: form.email,
        userId: 1,
        password: form.password,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((json) => console.log(json));
  }
  function checkPassword() {
    if (form.password === form.passwordCheck) {
      //   bool = false;
      handleSubmit();
    } else {
      alert("no");
    }
  }
  function handleChange(submit) {
    const { name, value } = submit.target;
    setForm({ ...form, [name]: value });
  }

  return (
    <>
      <form onSubmit={checkPassword}>
        <label for="name">name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
        ></input>
        <label for="email">email</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
        ></input>
        <label for="password">password</label>
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        ></input>
        <label for="passwordCheck">type passsword again</label>
        <input
          type="password"
          name="passwordCheck"
          value={form.passwordCheck}
          onChange={handleChange}
        ></input>
        <button type="submit" /*disabled={bool}*/>Submit</button>
      </form>
    </>
  );
}

export default Register;
