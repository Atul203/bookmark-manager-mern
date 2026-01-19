import React, { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      await API.post("/auth/register", {
         username: name,
         email,
         password
      });


      alert("Registered Successfully!");

      navigate("/");

    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div>
      <h2>Register</h2>

      <form onSubmit={handleRegister}>
        <input onChange={(e) => setName(e.target.value)} placeholder="Name" />
        <input onChange={(e) => setEmail(e.target.value)} placeholder="Email" />
        <input onChange={(e) => setPassword(e.target.value)} placeholder="Password" />

        <button>Register</button>
      </form>
    </div>
  );
};

export default Register;
