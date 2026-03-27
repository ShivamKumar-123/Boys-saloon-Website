/**
 * Admin Layout Component
 * 
 * Layout wrapper for admin pages with:
 * - Admin sidebar navigation
 * - Header with admin info
 * - Main content area
 */

import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  LayoutDashboard, 
  Scissors, 
  Users, 
  Calendar, 
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Home
} from 'lucide-react'
import useAdmin from '../../hooks/useAdmin'

// Admin navigation items
const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { path: '/admin/services', label: 'Services', icon: Scissors },
  { path: '/admin/barbers', label: 'Barbers', icon: Users },
  { path: '/admin/bookings', label: 'Bookings', icon: Calendar },
]

/**
 * Admin Layout Component
 */
const AdminLayout = ({ children }) => {
  const location = useLocation()
  const navigate = useNavigate()
  const { admin, adminLogout } = useAdmin()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Handle logout
  const handleLogout = () => {
    adminLogout()
    navigate('/admin/login')
  }

  // Check if nav item is active
  const isActive = (item) => {
    if (item.exact) {
      return location.pathname === item.path
    }
    return location.pathname.startsWith(item.path)
  }

  return (
    <div className="min-h-screen bg-dark-950 flex">
      {/* Mobile sidebar backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-dark-950/80 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`
          fixed lg:static inset-y-0 left-0 z-50
          w-64 bg-dark-900 border-r border-white/10
          flex flex-col
          transform lg:transform-none transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <Link to="/admin" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <Scissors className="w-5 h-5 text-dark-950" />
            </div>
            <div>
              <span className="text-lg font-bold text-white">EliteCuts</span>
              <span className="block text-xs text-primary-400">Admin Panel</span>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
            >
              <motion.div
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl
                  transition-colors
                  ${isActive(item)
                    ? 'bg-primary-500/10 text-primary-400 border border-primary-500/30'
                    : 'text-dark-400 hover:bg-white/5 hover:text-white'
                  }
                `}
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.98 }}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
                {isActive(item) && (
                  <ChevronRight size={16} className="ml-auto" />
                )}
              </motion.div>
            </Link>
          ))}
        </nav>

        {/* Admin info & logout */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-4 px-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <span className="text-sm font-bold text-dark-950">A</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{admin?.name}</p>
              <p className="text-xs text-dark-500 truncate">{admin?.email}</p>
            </div>
          </div>
          <motion.button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-colors"
            onClick={handleLogout}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
          >
            <LogOut size={20} />
            <span className="font-medium">Logout</span>
          </motion.button>
        </div>
      </motion.aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-dark-950/80 backdrop-blur-xl border-b border-white/10">
          <div className="flex items-center justify-between px-6 py-4">
            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 text-white hover:bg-white/10 rounded-lg"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Page title */}
            <h1 className="text-xl font-semibold text-white hidden lg:block">
              {NAV_ITEMS.find(item => isActive(item))?.label || 'Admin'}
            </h1>

            {/* Back to site */}
            <Link
              to="/"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-dark-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <Home size={18} />
              <span className="hidden sm:inline">Back to Website</span>
            </Link>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default AdminLayout
