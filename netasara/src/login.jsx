import React from "react";
import { useState } from "react";

function Login() {
  const [nameLogin, setnameLogin] = useState("sara");
  // const [passwordLogin, setpasswordLogin] = useState("");

  const user = fetch(`http://localhost:3000/users?name=${nameLogin}`);
  console.log(user);
}

// http://localhost:3000/users?name=neta
export default Login;
