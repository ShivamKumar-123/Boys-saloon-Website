/**
 * Login Page
 * 
 * User authentication with:
 * - Email/password login
 * - Form validation
 * - Redirect after login
 */

import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, LogIn, Scissors } from 'lucide-react'
import Input from '../components/common/Input'
import Button from '../components/common/Button'
import ScrollReveal from '../components/animations/ScrollReveal'
import useAuth from '../hooks/useAuth'

/**
 * Login Page Component
 */
const Login = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { login, error, clearError } = useAuth()
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  // Get redirect path
  const from = location.state?.from || '/'

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
    if (error) clearError()
  }

  // Validate form
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format'
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required'
    }
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) return
    
    setIsLoading(true)
    const result = await login(formData.email, formData.password)
    setIsLoading(false)
    
    if (result.success) {
      navigate(from, { replace: true })
    }
  }

  return (
    <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <ScrollReveal>
            {/* Logo */}
            <div className="text-center mb-8">
              <Link to="/" className="inline-flex items-center gap-3 mb-6">
                <motion.div
                  className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-neon"
                  whileHover={{ scale: 1.1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <Scissors className="w-6 h-6 text-dark-950" />
                </motion.div>
                <span className="text-2xl font-display font-bold text-white">
                  Elite<span className="text-primary-500">Cuts</span>
                </span>
              </Link>
              <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
              <p className="text-dark-400">Sign in to your account</p>
            </div>

            {/* Login Form */}
            <motion.div 
              className="glass-card p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <Input
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  error={errors.email}
                  icon={<Mail size={18} />}
                />

                {/* Password */}
                <Input
                  label="Password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  icon={<Lock size={18} />}
                />

                {/* Auth error */}
                {error && (
                  <motion.div
                    className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {error}
                  </motion.div>
                )}

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  fullWidth
                  loading={isLoading}
                  icon={<LogIn size={18} />}
                >
                  Sign In
                </Button>
              </form>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-white/10" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-dark-900 text-dark-500">or</span>
                </div>
              </div>

              {/* Register link */}
              <p className="text-center text-dark-400">
                Don't have an account?{' '}
                <Link 
                  to="/register" 
                  className="text-primary-400 hover:text-primary-300 font-medium"
                >
                  Sign up
                </Link>
              </p>
            </motion.div>

            {/* Demo credentials */}
            <motion.div
              className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <p className="text-sm text-dark-400 text-center">
                <span className="text-primary-400 font-medium">Demo:</span> Register a new account to test the booking system
              </p>
            </motion.div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

export default Login
