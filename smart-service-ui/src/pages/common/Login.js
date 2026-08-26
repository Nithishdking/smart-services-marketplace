import React, { useState } from "react";
import axios from "axios";
import { Route, useNavigate } from "react-router-dom";
import Register from "./Register";

function Login() {
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const navigate = useNavigate();
<Route path="/register" element={<Register />} />
const handleLogin = async () => {
try {
const response = await axios.post(
"http://localhost:5247/api/auth/login",
{ email, password }
);


  const token = response.data.token;

  // 🔥 Store token
  localStorage.setItem("token", token);

  window.dispatchEvent(new Event("authChanged"));
  // 🔥 Decode JWT to get role
  const payload = JSON.parse(atob(token.split(".")[1]));

  const role =
    payload[
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    ];

  const userId =
    payload[
        "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"
    ];

  // 🔥 Store role (correct key)
  localStorage.setItem("role", role);
  localStorage.setItem("userId", userId);

  if (role === "Admin") {

      navigate("/admin-dashboard");

  }
  else if (role === "Provider") {

      navigate("/provider-dashboard");

  }
  else {

      navigate("/home");

  }


  } catch (error) {
    console.log(error);
    alert("Login Failed");
  }


  };

return ( <div className="container d-flex justify-content-center align-items-center vh-100">
<div className="card p-4 shadow" style={{ width: "350px" }}> <h3 className="text-center mb-3">Login</h3>

    <input
      type="email"
      className="form-control mb-3"
      placeholder="Enter Email"
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="password"
      className="form-control mb-3"
      placeholder="Enter Password"
      onChange={(e) => setPassword(e.target.value)}
    />

    <button className="btn btn-primary w-100" onClick={handleLogin}>
      Login
    </button>

    <p className="mt-3 text-center">
      Don't have an account?{" "}
      <span style={{color: "blue", cursor: "pointer"}} onClick={()=> navigate("/register")}>
        Click Here
      </span>
    </p>

  </div>
</div>

);
}

export default Login;
