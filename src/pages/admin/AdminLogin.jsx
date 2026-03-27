/**
 * Admin Login Page
 * 
 * Admin authentication page with credentials display.
 */

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, LogIn, Shield, Scissors, Home } from 'lucide-react'
import Input from '../../components/common/Input'
import Button from '../../components/common/Button'
import useAdmin from '../../hooks/useAdmin'

/**
 * Admin Login Page Component
 */
const AdminLogin = () => {
  const navigate = useNavigate()
  const { adminLogin, adminCredentials } = useAdmin()
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.email || !formData.password) {
      setError('Please fill in all fields')
      return
    }
    
    setIsLoading(true)
    
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const result = adminLogin(formData.email, formData.password)
    setIsLoading(false)
    
    if (result.success) {
      navigate('/admin')
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="min-h-screen bg-dark-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            className="inline-flex items-center gap-3 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-neon">
              <Scissors className="w-7 h-7 text-dark-950" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
          >
            <h1 className="text-3xl font-bold text-white mb-2">Admin Panel</h1>
            <p className="text-dark-400">Sign in to manage EliteCuts</p>
          </motion.div>
        </div>

        {/* Login Form */}
        <motion.div 
          className="glass-card p-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-6 p-3 rounded-lg bg-primary-500/10 border border-primary-500/30">
            <Shield size={20} className="text-primary-400" />
            <span className="text-sm text-primary-400">Admin Access Only</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <Input
              label="Admin Email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              icon={<Mail size={18} />}
            />

            {/* Password */}
            <Input
              label="Password"
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              icon={<Lock size={18} />}
            />

            {/* Error message */}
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
              Sign In to Admin
            </Button>
          </form>
        </motion.div>

        {/* Credentials hint */}
        <motion.div
          className="mt-6 p-4 rounded-xl bg-white/5 border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <p className="text-sm text-dark-400 text-center mb-3">
            <span className="text-primary-400 font-medium">Demo Credentials:</span>
          </p>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between p-2 rounded bg-white/5">
              <span className="text-dark-500">Email:</span>
              <code className="text-primary-400">{adminCredentials.email}</code>
            </div>
            <div className="flex justify-between p-2 rounded bg-white/5">
              <span className="text-dark-500">Password:</span>
              <code className="text-primary-400">{adminCredentials.password}</code>
            </div>
          </div>
        </motion.div>

        {/* Back to site */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-dark-400 hover:text-white hover:bg-white/10 transition-colors"
          >
            <Home size={18} />
            Back to Website
          </Link>
        </motion.div>
      </div>
    </div>
  )
}

export default AdminLogin
