import { Link } from "react-router-dom";
import "../Auth.css";

function Login() {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Welcome Back</h1>
        <p>Login to your account and continue 🚀</p>

        <form className="auth-form">
          <input type="email" placeholder="Enter your email" />
          <input type="password" placeholder="Enter your password" />
          <button type="submit" className="auth-button">Login</button>
        </form>

        <div className="switch-link">
          Don’t have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
