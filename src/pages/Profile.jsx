/**
 * Profile Page
 * 
 * User profile management with:
 * - Profile information
 * - Edit profile
 * - Account settings
 */

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Edit2, 
  Save, 
  X,
  LogOut,
  Shield
} from 'lucide-react'
import ScrollReveal from '../components/animations/ScrollReveal'
import Button from '../components/common/Button'
import Input from '../components/common/Input'
import useAuth from '../hooks/useAuth'
import useBookings from '../hooks/useBookings'

/**
 * Profile Page Component
 */
const Profile = () => {
  const navigate = useNavigate()
  const { user, isAuthenticated, updateProfile, logout } = useAuth()
  const { getUserBookings } = useBookings()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  })

  // Get user stats
  const userBookings = user ? getUserBookings(user.id) : []
  const completedBookings = userBookings.filter(b => b.status === 'completed').length
  const upcomingBookings = userBookings.filter(b => b.status === 'confirmed').length

  // Handle form change
  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  // Handle save
  const handleSave = () => {
    updateProfile(formData)
    setIsEditing(false)
  }

  // Handle cancel
  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
    })
    setIsEditing(false)
  }

  // Handle logout
  const handleLogout = () => {
    logout()
    navigate('/')
  }

  // Not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <User size={64} className="mx-auto text-dark-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Sign in to view profile</h2>
          <p className="text-dark-400 mb-6">You need to be logged in to see your profile</p>
          <Button variant="primary" to="/login">Sign In</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <h1 className="section-heading">My Profile</h1>
            <p className="text-dark-400">Manage your account settings</p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Profile Card */}
          <ScrollReveal direction="left">
            <div className="glass-card p-6 text-center">
              {/* Avatar */}
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-dark-950">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>

              <h2 className="text-xl font-semibold text-white mb-1">{user?.name}</h2>
              <p className="text-dark-400 text-sm mb-6">{user?.email}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="text-2xl font-bold text-primary-400">{completedBookings}</div>
                  <div className="text-xs text-dark-400">Completed</div>
                </div>
                <div className="p-3 rounded-xl bg-white/5">
                  <div className="text-2xl font-bold text-primary-400">{upcomingBookings}</div>
                  <div className="text-xs text-dark-400">Upcoming</div>
                </div>
              </div>

              {/* Member since */}
              <div className="text-sm text-dark-500">
                Member since {new Date(user?.createdAt).toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </div>
            </div>
          </ScrollReveal>

          {/* Profile Details */}
          <ScrollReveal direction="right" className="md:col-span-2">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-white">Profile Information</h3>
                {!isEditing ? (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    icon={<Edit2 size={16} />}
                  >
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCancel}
                      icon={<X size={16} />}
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleSave}
                      icon={<Save size={16} />}
                    >
                      Save
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  {isEditing ? (
                    <Input
                      label="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      icon={<User size={18} />}
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                      <User size={20} className="text-primary-500" />
                      <div>
                        <div className="text-xs text-dark-500">Full Name</div>
                        <div className="text-white">{user?.name}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Email */}
                <div>
                  {isEditing ? (
                    <Input
                      label="Email Address"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      icon={<Mail size={18} />}
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                      <Mail size={20} className="text-primary-500" />
                      <div>
                        <div className="text-xs text-dark-500">Email Address</div>
                        <div className="text-white">{user?.email}</div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Phone */}
                <div>
                  {isEditing ? (
                    <Input
                      label="Phone Number"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      icon={<Phone size={18} />}
                    />
                  ) : (
                    <div className="flex items-center gap-3 p-4 rounded-xl bg-white/5">
                      <Phone size={20} className="text-primary-500" />
                      <div>
                        <div className="text-xs text-dark-500">Phone Number</div>
                        <div className="text-white">{user?.phone || 'Not provided'}</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="glass-card p-6 mt-6">
              <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-4">
                <Link to="/my-bookings">
                  <motion.div
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Calendar size={24} className="text-primary-500 mb-2" />
                    <div className="font-medium text-white">My Bookings</div>
                    <div className="text-xs text-dark-400">View appointments</div>
                  </motion.div>
                </Link>
                <Link to="/booking">
                  <motion.div
                    className="p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Calendar size={24} className="text-primary-500 mb-2" />
                    <div className="font-medium text-white">New Booking</div>
                    <div className="text-xs text-dark-400">Schedule appointment</div>
                  </motion.div>
                </Link>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="glass-card p-6 mt-6 border-red-500/20">
              <h3 className="text-lg font-semibold text-white mb-4">Account</h3>
              <Button
                variant="danger"
                onClick={handleLogout}
                icon={<LogOut size={18} />}
              >
                Sign Out
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  )
}

export default Profile
