import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { getStoredUsers, saveStoredUsers } from "../data/authUsers";
import { authSuccess, authError, clearAuthError } from "../redux/action";
import '../style/Auth.css'


const Register = () => {

  const [name, setName] = useState("");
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
    const exists = users.some(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (exists) {
      dispatch(authError("Email is already registered."));
      return;
    }

    const newUser = {
      id: String(Date.now()),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: "user",
    };

    saveStoredUsers([...users, newUser]);

    const safeUser = { ...newUser };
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
          Join <span className="auth-highlight">the Stack</span>
        </h2>

        {error && <p className="auth-error">{error}</p>}

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-field">
            <label htmlFor="register-name">Name</label>
            <input
              id="register-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-email">Email</label>
            <input
              id="register-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="auth-field">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="auth-btn auth-btn--pink">
            Create Account
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
