import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getStoredUsers } from "../data/authUsers";
import { authSuccess, authError, clearAuthError } from "../redux/action";
import '../style/Auth.css'



const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    const dispatch = useDispatch();
    const navigate = useNavigate();
    const error = useSelector((state) => state.authError);

    useEffect(() => {
        dispatch(clearAuthError());
    }, [dispatch]);


    const handleSubmit = (e) => {
        e.preventDefault();

        const users = getStoredUsers();
        const match = users.find(
        (u) =>
            u.email.toLowerCase() === email.trim().toLowerCase() &&
            u.password === password
        );

        if (!match) {
        dispatch(authError("Invalid email or password."));
        return;
        }

        const safeUser = { ...match };
        delete safeUser.password;

        localStorage.setItem("auth_user", JSON.stringify(safeUser));
        dispatch(authSuccess(safeUser));
        navigate("/");
    };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <span className="auth-badge">DEV.STACK // 2026</span>
        <h2 className="auth-title">
          Welcome <span className="auth-highlight">Back</span>
        </h2>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="password123"
              required
            />
          </div>

          <button type="submit" className="auth-btn auth-btn--cyan">
            Sign In
          </button>
        </form>

        <p className="auth-footer">
          Don&apos;t have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
