/**
 * App Routes
 * 
 * Defines all application routes with:
 * - Public routes
 * - Protected routes
 * - Admin routes
 * - Route configuration
 */

import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import useAuth from '../hooks/useAuth'
import useAdmin from '../hooks/useAdmin'
import LoadingSpinner from '../components/common/LoadingSpinner'

// Page imports
import Home from '../pages/Home'
import Services from '../pages/Services'
import Barbers from '../pages/Barbers'
import HairPreview from '../pages/HairPreview'
import Themes from '../pages/Themes'
import Booking from '../pages/Booking'
import MyBookings from '../pages/MyBookings'
import Profile from '../pages/Profile'
import Login from '../pages/Login'
import Register from '../pages/Register'

// Admin page imports
import AdminLogin from '../pages/admin/AdminLogin'
import AdminDashboard from '../pages/admin/AdminDashboard'
import AdminServices from '../pages/admin/AdminServices'
import AdminBarbers from '../pages/admin/AdminBarbers'
import AdminBookings from '../pages/admin/AdminBookings'

/**
 * Protected Route Wrapper
 * Redirects to login if not authenticated
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <LoadingSpinner variant="scissors" size="lg" text="Loading..." />
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

/**
 * Guest Route Wrapper
 * Redirects to home if already authenticated
 */
const GuestRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <LoadingSpinner variant="scissors" size="lg" text="Loading..." />
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return children
}

/**
 * Admin Route Wrapper
 * Redirects to admin login if not authenticated as admin
 */
const AdminRoute = ({ children }) => {
  const { isAdmin, loading } = useAdmin()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <LoadingSpinner variant="scissors" size="lg" text="Loading Admin..." />
      </div>
    )
  }

  if (!isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}

/**
 * Admin Guest Route Wrapper
 * Redirects to admin dashboard if already authenticated as admin
 */
const AdminGuestRoute = ({ children }) => {
  const { isAdmin, loading } = useAdmin()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <LoadingSpinner variant="scissors" size="lg" text="Loading..." />
      </div>
    )
  }

  if (isAdmin) {
    return <Navigate to="/admin" replace />
  }

  return children
}

/**
 * App Routes Component
 */
const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/services" element={<Services />} />
      <Route path="/barbers" element={<Barbers />} />
      <Route path="/hair-preview" element={<HairPreview />} />
      <Route path="/themes" element={<Themes />} />
      <Route path="/booking" element={<Booking />} />

      {/* Protected Routes */}
      <Route 
        path="/my-bookings" 
        element={
          <ProtectedRoute>
            <MyBookings />
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } 
      />

      {/* Guest Routes (redirect if logged in) */}
      <Route 
        path="/login" 
        element={
          <GuestRoute>
            <Login />
          </GuestRoute>
        } 
      />
      <Route 
        path="/register" 
        element={
          <GuestRoute>
            <Register />
          </GuestRoute>
        } 
      />

      {/* Admin Routes */}
      <Route 
        path="/admin/login" 
        element={
          <AdminGuestRoute>
            <AdminLogin />
          </AdminGuestRoute>
        } 
      />
      <Route 
        path="/admin" 
        element={
          <AdminRoute>
            <AdminDashboard />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/services" 
        element={
          <AdminRoute>
            <AdminServices />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/barbers" 
        element={
          <AdminRoute>
            <AdminBarbers />
          </AdminRoute>
        } 
      />
      <Route 
        path="/admin/bookings" 
        element={
          <AdminRoute>
            <AdminBookings />
          </AdminRoute>
        } 
      />

      {/* 404 - Redirect to home */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default AppRoutes
