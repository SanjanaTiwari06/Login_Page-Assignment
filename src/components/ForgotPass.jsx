
import { useState } from "react";
import emailjs from "@emailjs/browser";

const getPasswordErrors = (pass) => {
  const missing = [];
  if (pass.length === 0) return [];
  if (pass.length < 8) missing.push("At least 8 characters");
  if (!/[A-Z]/.test(pass)) missing.push("At least 1 uppercase letter (A-Z)");
  if (!/[0-9]/.test(pass)) missing.push("At least 1 number (0-9)");
  if (!/[!@#$%^&*]/.test(pass)) missing.push("At least 1 special character (!@#$%^&*)");
  return missing;
};


function ForgotStep1({ onNext, onGoLogin }) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) { setError("Email is required"); return; }
    if (!email.includes("@")) { setError("Enter a valid email address"); return; }

    setLoading(true);

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    emailjs
      .send(
        "service_7q2hdl7",
        "template_lhrgxwm",
        {
          user_email: email,
          otp: otp,
        },
        "Qsh5R9sjHOz2HewtZ"
      )
      .then(() => {
        setLoading(false);
        // OTP ko next step mein pass karo taaki verify ho sake
        onNext(email, otp);
      })
      .catch((error) => {
        console.error("Email Error:", error);
        setLoading(false);
        setError("Failed to send OTP. Please try again.");
      });
  };

  return (
    <div className="card shadow p-4" style={{ width: "400px", borderRadius: "16px" }}>
      <div className="d-flex justify-content-center gap-2 mb-4">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`rounded-pill ${s === 1 ? "bg-primary" : "bg-secondary bg-opacity-25"}`}
            style={{ width: s === 1 ? "32px" : "10px", height: "10px" }}
          />
        ))}
      </div>

      <h4 className="text-center fw-bold mb-1">Forgot Password? 🔑</h4>
      <p className="text-center text-muted mb-4" style={{ fontSize: "14px" }}>
        Enter your email and we'll send you an OTP
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label fw-semibold">Email Address</label>
          <input
            type="email"
            className={`form-control ${error ? "is-invalid" : ""}`}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setError(""); }}
          />
          {error && <div className="invalid-feedback">{error}</div>}
        </div>

        <button
          type="submit"
          className="btn btn-primary w-100 fw-semibold py-2"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="spinner-border spinner-border-sm me-2" role="status" />
              Sending OTP...
            </>
          ) : (
            "Send OTP"
          )}
        </button>
      </form>

      <hr className="my-3" />
      <p className="text-center mb-0" style={{ fontSize: "14px" }}>
        Remember your password?{" "}
        <button className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={onGoLogin}>
          Back to Login
        </button>
      </p>
    </div>
  );
}


function ForgotStep2({ email, generatedOtp, onNext, onBack, onResend }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");

  const handleChange = (i, val) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...otp];
    next[i] = val;
    setOtp(next);
    if (val && i < 5) document.getElementById(`otp-${i + 1}`)?.focus();
  };

  const handleKeyDown = (i, e) => {
    if (e.key === "Backspace" && !otp[i] && i > 0)
      document.getElementById(`otp-${i - 1}`)?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");

    if (enteredOtp.length < 6) {
      setError("Please enter the complete 6-digit OTP");
      return;
    }

    
    if (enteredOtp !== generatedOtp) {
      setError("Invalid OTP. Please check and try again.");
      return;
    }

    setError("");
    onNext();
  };

  const handleResend = () => {
    setOtp(["", "", "", "", "", ""]);
    setError("");
    onResend(); // Step 1 pe wapas jaake nayi OTP generate ho
  };

  return (
    <div className="card shadow p-4" style={{ width: "400px", borderRadius: "16px" }}>
      <div className="d-flex justify-content-center gap-2 mb-4">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className={`rounded-pill ${s <= 2 ? "bg-primary" : "bg-secondary bg-opacity-25"}`}
            style={{ width: s === 2 ? "32px" : "10px", height: "10px" }}
          />
        ))}
      </div>

      <h4 className="text-center fw-bold mb-1">Verify OTP 📩</h4>
      <p className="text-center text-muted mb-4" style={{ fontSize: "14px" }}>
        We sent a 6-digit code to <strong>{email}</strong>
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="d-flex justify-content-center gap-2 mb-3">
          {otp.map((val, i) => (
            <input
              key={i}
              id={`otp-${i}`}
              type="text"
              maxLength={1}
              className="form-control text-center fw-bold fs-5"
              style={{ width: "48px", height: "52px", borderRadius: "10px" }}
              value={val}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
            />
          ))}
        </div>

        {error && (
          <div className="alert alert-danger py-2 text-center" style={{ fontSize: "13px" }}>
            {error}
          </div>
        )}

        <button type="submit" className="btn btn-primary w-100 fw-semibold py-2">
          Verify OTP
        </button>
      </form>

      <hr className="my-3" />
      <p className="text-center mb-0" style={{ fontSize: "14px" }}>
        Didn't receive OTP?{" "}
        <button className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={handleResend}>
          Resend
        </button>
        {" · "}
        <button className="btn btn-link p-0 text-decoration-none fw-semibold" onClick={onBack}>
          Change Email
        </button>
      </p>
    </div>
  );
}


function ForgotStep3({ onGoLogin }) {
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const passwordMissing = getPasswordErrors(password);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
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
        <div style={{ fontSize: "48px" }}>✅</div>
        <h5 className="fw-bold mt-2">Password Reset Successful!</h5>
        <p className="text-muted" style={{ fontSize: "14px" }}>
          Your password has been updated. You can now login.
        </p>
        <button className="btn btn-primary w-100 fw-semibold" onClick={onGoLogin}>
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="card shadow p-4" style={{ width: "400px", borderRadius: "16px" }}>
      <div className="d-flex justify-content-center gap-2 mb-4">
        {[1, 2, 3].map((s) => (
          <div
            key={s}
            className="rounded-pill bg-primary"
            style={{ width: s === 3 ? "32px" : "10px", height: "10px" }}
          />
        ))}
      </div>

      <h4 className="text-center fw-bold mb-1">New Password 🔒</h4>
      <p className="text-center text-muted mb-4" style={{ fontSize: "14px" }}>
        Set a new strong password for your account
      </p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-2">
          <label className="form-label fw-semibold">New Password</label>
          <div className="input-group">
            <input
              type={showPass ? "text" : "password"}
              className={`form-control ${errors.password ? "is-invalid" : ""}`}
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setErrors({}); }}
            />
            <button type="button" className="btn btn-outline-secondary" onClick={() => setShowPass(!showPass)}>
              {showPass ? "🙈 Hide" : "👁 Show"}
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
          <label className="form-label fw-semibold">Confirm New Password</label>
          <div className="input-group">
            <input
              type={showConfirm ? "text" : "password"}
              className={`form-control ${errors.confirm ? "is-invalid" : ""}`}
              placeholder="Re-enter new password"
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
          Reset Password
        </button>
      </form>
    </div>
  );
}


export default function ForgotPassword({ onGoLogin }) {
  const [step, setStep] = useState(1);
  const [resetEmail, setResetEmail] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const handleStep1Next = (email, otp) => {
    setResetEmail(email);
    setGeneratedOtp(otp);
    setStep(2);
  };

  const handleResend = () => {
  
    setStep(1);
  };

  return (
    <>
      {step === 1 && (
        <ForgotStep1
          onNext={handleStep1Next}
          onGoLogin={onGoLogin}
        />
      )}
      {step === 2 && (
        <ForgotStep2
          email={resetEmail}
          generatedOtp={generatedOtp}
          onNext={() => setStep(3)}
          onBack={() => setStep(1)}
          onResend={handleResend}
        />
      )}
      {step === 3 && (
        <ForgotStep3 onGoLogin={onGoLogin} />
      )}
    </>
  );
}
