import React from 'react';
import './App.css';

export default function Login() {
  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <h2>Welcome Back</h2>
        
        <form>
          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              type="email"
              name="email"
              id="login-email"
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              type="password"
              name="password"
              id="login-password"
              placeholder="Enter your password"
            />
          </div>

          <button type="button" className="submit-btn">Login</button>
        </form>
      </div>
    </div>
  );
}