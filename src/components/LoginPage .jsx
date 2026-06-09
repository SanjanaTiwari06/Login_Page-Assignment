/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */

import { useState } from "react";
import emailjs from "@emailjs/browser";
import SignupPage from "./SignUpPage";
import ForgotPass from "./ForgotPass";


const getPasswordErrors = (pass) => {
  const missing = [];
  if (pass.length === 0) return [];
  if (pass.length < 8) missing.push("At least 8 characters");
  if (!/[A-Z]/.test(pass)) missing.push("At least 1 uppercase letter (A-Z)");
  if (!/[0-9]/.test(pass)) missing.push("At least 1 number (0-9)");
  if (!/[!@#$%^&*]/.test(pass)) missing.push("At least 1 special character (!@#$%^&*)");
  return missing;
};

export { getPasswordErrors };


function Login({ onGoSignup, onGoForgot }) {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email address";
    }
    if (!password.trim()) newErrors.password = "Password is required";

    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setSuccess(true);
  };

  return (
    <div className="card shadow p-4" style={{ width: "400px", borderRadius: "16px" }}>
      <h4 className="text-center fw-bold mb-1">Welcome Back 👋</h4>
      <p className="text-center text-muted mb-4" style={{ fontSize: "14px" }}>
        Login to your account
      </p>

      {success && (
        <div className="alert alert-success py-2 text-center" role="alert">
          Welcome, {name}! Login Successful!
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label fw-semibold">Full Name</label>
          <input
            type="text"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            placeholder="Sanjana Tiwari"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors({}); }}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="mb-3">
          <label className="form-label fw-semibold">Email Address</label>
          <input
            type="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setErrors({}); }}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="mb-2">
          <label className="form-label fw-semibold">Password</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors({}); }}
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? " Hide" : "👁 Show"}
            </button>
          </div>
          {errors.password && (
            <div className="text-danger mt-1" style={{ fontSize: "13px" }}>
              {errors.password}
            </div>
          )}

          {password.length > 0 && (
            <ul className="mt-2 mb-0 ps-3" style={{ fontSize: "12px" }}>
              {[
                { rule: password.length >= 8, text: "At least 8 characters" },
                { rule: /[A-Z]/.test(password), text: "At least 1 uppercase letter (A-Z)" },
                { rule: /[0-9]/.test(password), text: "At least 1 number (0-9)" },
                { rule: /[!@#$%^&*]/.test(password), text: "At least 1 special character (!@#$%^&*)" },
              ].map((item, i) => (
                <li key={i} style={{ color: item.rule ? "green" : "red" }}>
                  {item.rule ? "✔" : "✘"} {item.text}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="text-end mb-3">
          <button
            type="button"
            className="btn btn-link p-0 text-decoration-none"
            style={{ fontSize: "13px" }}
            onClick={onGoForgot}
          >
            Forgot Password?
          </button>
        </div>

        <button type="submit" className="btn btn-primary w-100 fw-semibold py-2">
          Login
        </button>
      </form>

      <hr className="my-3" />
      <p className="text-center mb-0" style={{ fontSize: "14px" }}>
        Don't have an account?{" "}
        <button className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={onGoSignup}>
          Sign Up
        </button>
      </p>
    </div>
  );
}


export default function LoginPage() {
  const [page, setPage] = useState("login");
  const [resetEmail, setResetEmail] = useState("");

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
      />
      <div
        className="d-flex justify-content-center align-items-center vh-100"
        style={{ background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" }}
      >
        {page === "login" && (
          <Login onGoSignup={() => setPage("signup")} onGoForgot={() => setPage("forgot")} />
        )}
        {page === "signup" && (
          <SignupPage onGoLogin={() => setPage("login")} />
        )}
        {page === "forgot" && (
          <ForgotPass
            onGoLogin={() => setPage("login")}
            resetEmail={resetEmail}
            setResetEmail={setResetEmail}
          />
        )}
      </div>
    </>
  );
}