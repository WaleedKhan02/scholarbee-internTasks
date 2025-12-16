import React from 'react';
import './App.css'; 


export default function Register() {
  return (
    <div className="auth-wrapper">
      <div className="auth-container">
        <h2>Create Account</h2>

        <form>
          
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter your username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              // TODO: Add value={formData.email}
              // TODO: Add onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              // TODO: Add value={formData.password}
              // TODO: Add onChange={handleChange}
            />
          </div>

          <button type="button" className="submit-btn">Register</button>
        </form>
      </div>
    </div>
  );
}