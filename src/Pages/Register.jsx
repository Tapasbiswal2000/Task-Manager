import { useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "../Context/AuthContext";

const Register = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    if (register(username, password)) navigate("/login");
  };

  return (
    <div className="auth-card">
      <h2>Register</h2>
      <form onSubmit={handleRegister} className="form-row">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn btn-success">Register</button>
      </form>
    </div>
  );
};

export default Register;

