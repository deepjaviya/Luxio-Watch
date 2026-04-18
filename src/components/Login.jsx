import React, { useState } from 'react';
import "../styles/Login.css";
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';

function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const handleChange = e => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setError('All fields are required.');
      return;
    }

    console.log('User logged in:', formData);
    setError('');
    // navigate('/dashboard');
  };


  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };


  const handleFacebookLogin = () => {
    console.log("Facebook login clicked");
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit">Login</button>

        <div className="social-login">
          <p>Or continue with</p>
          <button type="button" className="google-btn" onClick={handleGoogleLogin}>
            <FcGoogle size={20} />
            Continue with Google
          </button>
          <button type="button" className="facebook-btn" onClick={handleFacebookLogin}>
            <FaFacebook size={20} color="#1877F2" />
            Continue with Facebook
          </button>
        </div>

        <p className="redirect">
          Don’t have an account?{' '}
          <span onClick={() => navigate('/register')}>Register</span>
        </p>
      </form>
    </div>
  );
}

export default Login;
