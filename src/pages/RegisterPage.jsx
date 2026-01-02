import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import AuthLayout from '../layouts/AuthLayout';
import Input from '../common/components/Input';
import Button from '../common/components/Button';
import { API } from '../core/api';
import { useNotification } from '../common/hooks/useNotification';
import { UserPlus, Mail, Lock, User } from 'lucide-react';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const { showNotification } = useNotification();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 1. Basic Validation
    if (formData.password !== formData.confirmPassword) {
      return showNotification("Passwords do not match!", "danger");
    }

    setIsLoading(true);
    try {
      // 2. Call local SQLite via IPC
      const result = await API.auth.register({
        name: formData.name,
        email: formData.email,
        password: formData.password
      });

      if (result.success) {
        showNotification("Account created! Please login.", "success");
        navigate('/login');
      } else {
        showNotification(result.message || "Registration failed", "danger");
      }
    } catch (err) {
      showNotification("Database connection error", "danger");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input 
          label="Full Name" 
          name="name"
          placeholder="Enter your name"
          icon={<User size={18} />}
          value={formData.name}
          onChange={handleChange}
          required 
        />
        
        <Input 
          label="Email Address" 
          name="email"
          type="email"
          placeholder="admin@store.com"
          icon={<Mail size={18} />}
          value={formData.email}
          onChange={handleChange}
          required 
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input 
            label="Password" 
            name="password"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={18} />}
            value={formData.password}
            onChange={handleChange}
            required 
          />
          <Input 
            label="Confirm Password" 
            name="confirmPassword"
            type="password"
            placeholder="••••••••"
            icon={<Lock size={18} />}
            value={formData.confirmPassword}
            onChange={handleChange}
            required 
          />
        </div>

        <div className="pt-2">
          <Button 
            type="submit" 
            className="w-full" 
            variant="primary" 
            isLoading={isLoading}
            icon={<UserPlus size={18} />}
          >
            Create Account
          </Button>
        </div>

        <div className="text-center mt-4 text-sm text-slate-500">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-600 font-bold hover:underline">
            Sign In
          </Link>
        </div>
      </form>
    </AuthLayout>
  );
};

export default RegisterPage;