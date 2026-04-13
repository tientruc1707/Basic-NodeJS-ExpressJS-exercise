import { useNavigate } from "react-router-dom";

function Login({ login }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    login("Truc");
    navigate("/admin");
  };

  return (
    <div>
      <h2>Login Page</h2>
      <button onClick={handleLogin}>Login</button>
    </div>
  );
}

export default Login;
