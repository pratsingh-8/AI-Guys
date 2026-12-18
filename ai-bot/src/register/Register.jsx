
import React from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import './register.css';

const Register = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();

  const submit = async (data) => {
    try {
      const url = "http://localhost:1000/api/reg";

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        alert(result.message || "Registration failed");
        return;
      }

      alert(result.message || "Registration successful!");
      reset();
      navigate('/login');

    } catch (err) {
      console.log(err.message);
      alert("Unable to connect to server");
    }
  };

  return (
    <div className="register-page">

      <nav className="register-navbar">
        <div className="register-logo" onClick={() => navigate('/')}>
          <span>✦</span> Deep<span>Search</span>
        </div>

        <button
          className="register-back"
          onClick={() => navigate('/')}
        >
          ← Back to Home
        </button>
      </nav>

      <main className="register-main">

        <div className="register-left">
          <span className="register-tag">
            ✦ START YOUR JOURNEY
          </span>

          <h1>
            Turn your
            <br />
            documents into
            <br />
            <span>intelligence.</span>
          </h1>

          <p>
            Create your account and experience a smarter
            way to explore, understand and interact with
            your documents using AI.
          </p>

          <div className="register-benefits">
            <div><span>✓</span> Your personal AI knowledge assistant</div>
            <div><span>✓</span> Intelligent document search</div>
            <div><span>✓</span> Context-based AI responses</div>
          </div>
        </div>

        <div className="register-form-wrapper">

          <form
            className="register-form"
            onSubmit={handleSubmit(submit)}
          >

            <div className="register-icon">✦</div>

            <span className="register-eyebrow">
              CREATE ACCOUNT
            </span>

            <h2>Join DeepSearch</h2>

            <p className="register-description">
              Enter your details to get started.
            </p>

            <div className="register-group">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                {...register('name', {
                  required: "Please enter your name",
                  minLength: {
                    value: 2,
                    message: "Name must contain at least 2 characters"
                  }
                })}
              />
              {errors.name && (
                <small>{errors.name.message}</small>
              )}
            </div>

            <div className="register-group">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register('email', {
                  required: "Please enter your email"
                })}
              />
              {errors.email && (
                <small>{errors.email.message}</small>
              )}
            </div>

            <div className="register-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Create a password"
                {...register('password', {
                  required: "Please create a password",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters"
                  }
                })}
              />
              {errors.password && (
                <small>{errors.password.message}</small>
              )}
            </div>

            <button type="submit" className="register-submit">
              Create Account <span>→</span>
            </button>

            <div className="register-login-link">
              Already have an account?
              <button
                type="button"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
            </div>

          </form>
        </div>

      </main>

      <footer className="register-footer">
        © 2026 DeepSearch. Built for smarter knowledge discovery.
      </footer>

    </div>
  );
};

export default Register;
