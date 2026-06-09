import { useState } from "react";


const getPasswordErrors = (pass) => {
  const missing = [];
  if (pass.length === 0) return [];
  if (pass.length < 8) missing.push("At least 8 characters");
  if (!/[A-Z]/.test(pass)) missing.push("At least 1 uppercase letter (A-Z)");
  if (!/[0-9]/.test(pass)) missing.push("At least 1 number (0-9)");
  if (!/[!@#$%^&*]/.test(pass)) missing.push("At least 1 special character (!@#$%^&*)");
  return missing;
};


export default function SignupPage({ onGoLogin }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const passwordMissing = getPasswordErrors(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!email.includes("@")) newErrors.email = "Enter a valid email address";
    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (passwordMissing.length > 0) {
      newErrors.password = "Password does not meet requirements";
    }
    if (!confirm.trim()) {
      newErrors.confirm = "Please confirm your password";
    } else if (password !== confirm) {
      newErrors.confirm = "Passwords do not match";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length === 0) setSuccess(true);
  };

  if (success) {
    return (
      <div className="card shadow p-4 text-center" style={{ width: "400px", borderRadius: "16px" }}>
        <div style={{ fontSize: "48px" }}>🎉</div>
        <h5 className="fw-bold mt-2">Account Created!</h5>
        <p className="text-muted" style={{ fontSize: "14px" }}>
          Your account has been successfully created.
        </p>
        <button className="btn btn-primary w-100 fw-semibold" onClick={onGoLogin}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="card shadow p-4" style={{ width: "400px", borderRadius: "16px" }}>
      <h4 className="text-center fw-bold mb-1">Create Account ✨</h4>
      <p className="text-center text-muted mb-4" style={{ fontSize: "14px" }}>
        Sign up to get started
      </p>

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
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors({}); }}
            />
            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? "🙈 Hide" : "👁 Show"}
            </button>
            {errors.password && <div className="invalid-feedback">{errors.password}</div>}
          </div>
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

        <div className="mb-3 mt-2">
          <label className="form-label fw-semibold">Confirm Password</label>
          <div className="input-group">
            <input
              type={showConfirm ? "text" : "password"}
              className={`form-control ${errors.confirm ? "is-invalid" : ""}`}
              placeholder="Re-enter your password"
              value={confirm}
              onChange={(e) => { setConfirm(e.target.value); setErrors({}); }}
            />
            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowConfirm(!showConfirm)}>
              {showConfirm ? "🙈 Hide" : "👁 Show"}
            </button>
            {errors.confirm && <div className="invalid-feedback">{errors.confirm}</div>}
          </div>
        </div>

        <button type="submit" className="btn btn-success w-100 fw-semibold py-2">
          Create Account
        </button>
      </form>

      <hr className="my-3" />
      <p className="text-center mb-0" style={{ fontSize: "14px" }}>
        Already have an account?{" "}
        <button className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={onGoLogin}>
          Login
        </button>
      </p>
    </div>
  );
}
