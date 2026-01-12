import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:8080/Redpluse/users/login",
        { email, password }
      );

      
      localStorage.setItem("user", JSON.stringify(res.data));

     if(res.data.role === "admin"){
      navigate("/adminDashboard");
     }
        else if(res.data.role === "helper"){
          navigate("/helperDashboard");
        }       
        else{
          navigate("/patientDashboard");
        }   

    } catch (err) {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="form-box">
      <form onSubmit={handleLogin}>

        <div className="username">
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="password">
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit">Login</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Login;
