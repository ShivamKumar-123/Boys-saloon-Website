/**
 * My Bookings Page
 * 
 * User's booking history with:
 * - Upcoming bookings
 * - Past bookings
 * - Booking cancellation
 */

import React, { useState, useMemo } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Calendar, 
  Clock, 
  User, 
  Scissors, 
  CheckCircle, 
  XCircle,
  AlertCircle,
  Plus
} from 'lucide-react'
import ScrollReveal from '../components/animations/ScrollReveal'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import useAuth from '../hooks/useAuth'
import useBookings from '../hooks/useBookings'
import { formatDate, formatTime, isPastDate } from '../utils/dateHelpers'
import { BOOKING_STATUS } from '../context/BookingContext'

// Status badge component
const StatusBadge = ({ status }) => {
  const styles = {
    [BOOKING_STATUS.CONFIRMED]: 'bg-green-500/20 text-green-400 border-green-500/30',
    [BOOKING_STATUS.PENDING]: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    [BOOKING_STATUS.COMPLETED]: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    [BOOKING_STATUS.CANCELLED]: 'bg-red-500/20 text-red-400 border-red-500/30',
  }

  const icons = {
    [BOOKING_STATUS.CONFIRMED]: CheckCircle,
    [BOOKING_STATUS.PENDING]: AlertCircle,
    [BOOKING_STATUS.COMPLETED]: CheckCircle,
    [BOOKING_STATUS.CANCELLED]: XCircle,
  }

  const Icon = icons[status] || AlertCircle

  return (
    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${styles[status]}`}>
      <Icon size={12} />
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  )
}

/**
 * My Bookings Page Component
 */
const MyBookings = () => {
  const location = useLocation()
  const { user, isAuthenticated } = useAuth()
  const { getUserBookings, cancelBooking } = useBookings()
  const [activeTab, setActiveTab] = useState('upcoming')
  const [cancelModalOpen, setCancelModalOpen] = useState(false)
  const [selectedBooking, setSelectedBooking] = useState(null)

  // Get user's bookings
  const userBookings = useMemo(() => {
    if (!user) return []
    return getUserBookings(user.id)
  }, [user, getUserBookings])

  // Separate upcoming and past bookings
  const { upcomingBookings, pastBookings } = useMemo(() => {
    const upcoming = []
    const past = []

    userBookings.forEach(booking => {
      if (booking.status === BOOKING_STATUS.CANCELLED) {
        past.push(booking)
      } else if (isPastDate(booking.date)) {
        past.push({ ...booking, status: BOOKING_STATUS.COMPLETED })
      } else {
        upcoming.push(booking)
      }
    })

    // Sort by date
    upcoming.sort((a, b) => new Date(a.date) - new Date(b.date))
    past.sort((a, b) => new Date(b.date) - new Date(a.date))

    return { upcomingBookings: upcoming, pastBookings: past }
  }, [userBookings])

  // Handle cancel booking
  const handleCancelBooking = () => {
    if (selectedBooking) {
      cancelBooking(selectedBooking.id)
      setCancelModalOpen(false)
      setSelectedBooking(null)
    }
  }

  // Show new booking notification
  const newBooking = location.state?.newBooking

  // Not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
        <div className="text-center">
          <Calendar size={64} className="mx-auto text-dark-600 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Sign in to view bookings</h2>
          <p className="text-dark-400 mb-6">You need to be logged in to see your appointments</p>
          <Button variant="primary" to="/login">Sign In</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
            <div>
              <h1 className="section-heading">My Bookings</h1>
              <p className="text-dark-400">Manage your appointments</p>
            </div>
            <Button variant="primary" to="/booking" icon={<Plus size={18} />} className="mt-4 md:mt-0">
              New Booking
            </Button>
          </div>
        </ScrollReveal>

        {/* New booking notification */}
        <AnimatePresence>
          {newBooking && (
            <motion.div
              className="glass-card p-4 mb-6 border-green-500/30 bg-green-500/10"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex items-center gap-3">
                <CheckCircle className="text-green-400" size={24} />
                <div>
                  <h3 className="font-medium text-white">Booking Confirmed!</h3>
                  <p className="text-sm text-dark-400">
                    Your appointment for {newBooking.serviceName} on {formatDate(newBooking.date, 'long')} at {formatTime(newBooking.time)} has been confirmed.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex gap-2 mb-6">
            <motion.button
              className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                activeTab === 'upcoming' 
                  ? 'bg-primary-500 text-dark-950' 
                  : 'bg-white/5 text-dark-300 hover:bg-white/10'
              }`}
              onClick={() => setActiveTab('upcoming')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Upcoming ({upcomingBookings.length})
            </motion.button>
            <motion.button
              className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                activeTab === 'past' 
                  ? 'bg-primary-500 text-dark-950' 
                  : 'bg-white/5 text-dark-300 hover:bg-white/10'
              }`}
              onClick={() => setActiveTab('past')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Past ({pastBookings.length})
            </motion.button>
          </div>
        </ScrollReveal>

        {/* Bookings List */}
        <div className="space-y-4">
          {(activeTab === 'upcoming' ? upcomingBookings : pastBookings).map((booking, index) => (
            <ScrollReveal key={booking.id} delay={index * 0.05}>
              <motion.div 
                className="glass-card p-6"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  {/* Booking info */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-semibold text-white">{booking.serviceName}</h3>
                      <StatusBadge status={booking.status} />
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-dark-400">
                        <Calendar size={16} className="text-primary-500" />
                        <span>{formatDate(booking.date, 'long')}</span>
                      </div>
                      <div className="flex items-center gap-2 text-dark-400">
                        <Clock size={16} className="text-primary-500" />
                        <span>{formatTime(booking.time)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-dark-400">
                        <User size={16} className="text-primary-500" />
                        <span>{booking.barberName}</span>
                      </div>
                      <div className="flex items-center gap-2 text-dark-400">
                        <Scissors size={16} className="text-primary-500" />
                        <span>${booking.servicePrice}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  {activeTab === 'upcoming' && booking.status !== BOOKING_STATUS.CANCELLED && (
                    <div className="flex gap-2">
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => {
                          setSelectedBooking(booking)
                          setCancelModalOpen(true)
                        }}
                      >
                        Cancel
                      </Button>
                    </div>
                  )}
                </div>
              </motion.div>
            </ScrollReveal>
          ))}

          {/* Empty state */}
          {(activeTab === 'upcoming' ? upcomingBookings : pastBookings).length === 0 && (
            <div className="text-center py-16">
              <Calendar size={48} className="mx-auto text-dark-600 mb-4" />
              <h3 className="text-xl font-semibold text-white mb-2">
                {activeTab === 'upcoming' ? 'No upcoming bookings' : 'No past bookings'}
              </h3>
              <p className="text-dark-400 mb-6">
                {activeTab === 'upcoming' 
                  ? 'Book an appointment to get started' 
                  : 'Your booking history will appear here'
                }
              </p>
              {activeTab === 'upcoming' && (
                <Button variant="primary" to="/booking">Book Now</Button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={cancelModalOpen}
        onClose={() => setCancelModalOpen(false)}
        title="Cancel Booking"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <XCircle size={32} className="text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Cancel this appointment?
          </h3>
          <p className="text-dark-400 mb-6">
            This action cannot be undone. You'll need to book a new appointment.
          </p>
          <div className="flex gap-3">
            <Button
              variant="ghost"
              fullWidth
              onClick={() => setCancelModalOpen(false)}
            >
              Keep Booking
            </Button>
            <Button
              variant="danger"
              fullWidth
              onClick={handleCancelBooking}
            >
              Yes, Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

export default MyBookings
