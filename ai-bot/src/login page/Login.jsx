
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import './login.css';

const Login = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const submit = async (data) => {
    try {
      const url = "http://localhost:1000/api/log";

      const rest = {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data)
      };

      const respo = await fetch(url, rest);
      const res = await respo.json();

      console.log(res);

      if (respo.status === 400 || respo.status === 404) {
        alert(res.message);
        return reset();
      }

      if (respo.ok) {

        await localStorage.setItem("Token", res.Token);
        console.log(res.Token)
        navigate('/sidebar');
      }

    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <div className="login-page">

      <nav className="login-navbar">
        <div className="login-logo" onClick={() => navigate('/')}>
          <span>✦</span>Deep <span>Search</span>
        </div>

        <button className="back-home" onClick={() => navigate('/')}>
          ← Back to Home
        </button>
      </nav>

      <div className="login-container">

        <div className="login-decoration">
          <div className="login-glow"></div>
          <div className="login-decoration-content">
            <span className="login-tag">✦ INTELLIGENCE REDEFINED</span>

            <h1>
              Your knowledge.
              <br />
              <span>One intelligent</span>
              <br />
              conversation.
            </h1>

            <p>
              Access your documents, discover insights, and
              get intelligent answers powered by AI.
            </p>

            <div className="login-feature">
              <span>✦</span> AI-powered document intelligence
            </div>

            <div className="login-feature">
              <span>◈</span> Context-aware semantic search
            </div>

            <div className="login-feature">
              <span>✓</span> Answers grounded in your documents
            </div>
          </div>
        </div>

        <div className="login-form-wrapper">

          <form className="login-form" onSubmit={handleSubmit(submit)}>

            <div className="form-icon">✦</div>

            <span className="form-eyebrow">WELCOME BACK</span>

            <h2>Sign in to Deep Search</h2>

            <p className="form-description">
              Continue your journey with intelligent knowledge discovery.
            </p>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register('email', {
                  required: "Please enter email"
                })}
              />
              {errors.email && (
                <small className="error-message">{errors.email.message}</small>
              )}
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register('password', {
                  required: "Please enter password"
                })}
              />
              {errors.password && (
                <small className="error-message">{errors.password.message}</small>
              )}
            </div>

            <div className="forgot-password">
              <a href="/forgot-password">Forgot Password?</a>
            </div>

            <button type="submit" className="login-submit">
              Sign In <span>→</span>
            </button>

            <div className="register-link">
              Don't have an account?
              <button
                type="button"
                onClick={() => navigate('/regi')}
              >
                Create Account
              </button>
            </div>

          </form>
        </div>

      </div>

      <footer className="login-footer">
        © 2026 DeepSearch. Built for smarter knowledge discovery.
      </footer>

    </div>
  );
};

export default Login;
