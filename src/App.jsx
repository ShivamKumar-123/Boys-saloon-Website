/**
 * App Component
 * 
 * Root component that sets up:
 * - Context providers (Auth, Booking, Admin)
 * - Route configuration
 * - Layout wrapper
 * - Page transitions
 */

import React from 'react'
import { useLocation } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import { BookingProvider } from './context/BookingContext'
import { AdminProvider } from './context/AdminContext'
import { ThemeProvider } from './context/ThemeContext'
import AppRoutes from './routes/AppRoutes'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import PageTransition from './components/animations/PageTransition'

/**
 * Layout wrapper that conditionally shows Navbar/Footer
 * (hidden on admin pages)
 */
const AppLayout = ({ children }) => {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <div className="min-h-screen bg-dark-950 flex flex-col">
      {/* Navigation bar - hidden on admin pages */}
      {!isAdminRoute && <Navbar />}
      
      {/* Main content area with page transitions */}
      <main className="flex-1">
        <PageTransition>
          {children}
        </PageTransition>
      </main>
      
      {/* Footer - hidden on admin pages */}
      {!isAdminRoute && <Footer />}
    </div>
  )
}

function App() {
  return (
    // Wrap entire app with context providers
    <ThemeProvider>
      <AuthProvider>
        <BookingProvider>
          <AdminProvider>
            <AppLayout>
              <AppRoutes />
            </AppLayout>
          </AdminProvider>
        </BookingProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
