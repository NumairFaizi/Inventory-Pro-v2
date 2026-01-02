import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../common/components/Input';
import Button from '../common/components/Button';
import { useAuth } from '../core/context/AuthContext';
import { useNotification } from '../common/hooks/useNotification';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const { login } = useAuth();
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await login(credentials);
    if (result.success) {
      showNotification("Welcome back!", "success");
      navigate('/');
    } else {
      showNotification(result.message, "danger");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <Input 
        label="Email Address" 
        type="email" 
        required 
        value={credentials.email}
        onChange={(e) => setCredentials({...credentials, email: e.target.value})}
      />
      <Input 
        label="Password" 
        type="password" 
        required 
        value={credentials.password}
        onChange={(e) => setCredentials({...credentials, password: e.target.value})}
      />
      <Button type="submit" className="w-full" size="lg">Sign In</Button>
      <p className="text-center text-sm text-slate-600">
        Don't have an account? <Link to="/register" className="text-blue-600 font-bold">Register</Link>
      </p>
    </form>
  );
};

export default LoginPage;