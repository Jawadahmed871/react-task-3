import React, { useState } from "react";
import "./Signup.css";

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  // Password conditions
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[!@#$%^&*]/.test(password);
  const hasLength = password.length >= 8;

  return (
    <div className="container">
      <div className="signup-box">
        <h2>Create an account</h2>

        <h4>Email</h4>
        <input type="email" />

        <h4>Create your password</h4>
        <div className="password-field">
          <input
            type={showPassword ? "text" : "password"}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span
            className="eye"
            onClick={() => setShowPassword(!showPassword)}
          >
            👁️
          </span>
        </div>

        {/* Password Rules */}
        <div className="rules">
          <div className={hasLower ? "valid" : ""}>
            • One lowercase letter
          </div>
          <div className={hasUpper ? "valid" : ""}>
            • One uppercase letter
          </div>
          <div className={hasNumber ? "valid" : ""}>
            • One number
          </div>
          <div className={hasSpecial ? "valid" : ""}>
            • One special character
          </div>
          <div className={hasLength ? "valid" : ""}>
            • 8 characters minimum
          </div>
        </div>

        <button>Create Account</button>

        <p className="signin-text">
          Already have an account? <span>Sign In</span>
        </p>
      </div>
    </div>
  );
};

export default Signup;