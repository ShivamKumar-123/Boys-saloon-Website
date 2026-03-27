/**
 * Admin Bookings Page
 * 
 * View and manage all bookings with:
 * - List all bookings
 * - Filter by status
 * - Search functionality
 * - Cancel bookings
 */

import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { 
  Search,
  Calendar,
  Clock,
  User,
  Scissors,
  CheckCircle,
  XCircle,
  AlertCircle,
  Filter
} from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import DataTable from '../../components/admin/DataTable'
import Button from '../../components/common/Button'
import Modal from '../../components/common/Modal'
import useBookings from '../../hooks/useBookings'
import { formatDate, formatTime } from '../../utils/dateHelpers'

// Status options
const STATUS_OPTIONS = [
  { value: 'all', label: 'All Bookings' },
  { value: 'confirmed', label: 'Confirmed' },
  { value: 'pending', label: 'Pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
]

/**
 * Admin Bookings Page Component
 */
const AdminBookings = () => {
  const { bookings, confirmBooking, cancelBooking } = useBookings()
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [cancelConfirm, setCancelConfirm] = useState(null)
  const [confirmModal, setConfirmModal] = useState(null)

  // Filter bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter(booking => {
      const matchesSearch = 
        booking.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.serviceName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.barberName?.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesStatus = statusFilter === 'all' || booking.status === statusFilter

      return matchesSearch && matchesStatus
    }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [bookings, searchQuery, statusFilter])

  // Handle confirm booking
  const handleConfirm = () => {
    if (confirmModal) {
      confirmBooking(confirmModal.id)
      setConfirmModal(null)
    }
  }

  // Handle cancel booking
  const handleCancel = () => {
    if (cancelConfirm) {
      cancelBooking(cancelConfirm.id)
      setCancelConfirm(null)
    }
  }

  // Status badge styles
  const getStatusStyle = (status) => {
    const styles = {
      confirmed: 'bg-green-500/20 text-green-400 border-green-500/30',
      pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
      completed: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
    }
    return styles[status] || styles.pending
  }

  const getStatusIcon = (status) => {
    const icons = {
      confirmed: CheckCircle,
      pending: AlertCircle,
      completed: CheckCircle,
      cancelled: XCircle,
    }
    return icons[status] || AlertCircle
  }

  // Table columns
  const columns = [
    {
      header: 'Booking ID',
      render: (row) => (
        <span className="text-dark-400 font-mono text-xs">
          #{row.id.toString().slice(-8)}
        </span>
      ),
    },
    {
      header: 'Customer',
      render: (row) => (
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary-500/20 flex items-center justify-center">
            <User size={14} className="text-primary-400" />
          </div>
          <span className="text-white font-medium">{row.userName}</span>
        </div>
      ),
    },
    {
      header: 'Service',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Scissors size={14} className="text-dark-500" />
          <span className="text-dark-300">{row.serviceName}</span>
        </div>
      ),
    },
    {
      header: 'Barber',
      render: (row) => (
        <span className="text-dark-300">{row.barberName}</span>
      ),
    },
    {
      header: 'Date & Time',
      render: (row) => (
        <div className="text-sm">
          <div className="flex items-center gap-2 text-white">
            <Calendar size={14} className="text-primary-500" />
            {formatDate(row.date, 'short')}
          </div>
          <div className="flex items-center gap-2 text-dark-400 mt-1">
            <Clock size={14} />
            {formatTime(row.time)}
          </div>
        </div>
      ),
    },
    {
      header: 'Amount',
      render: (row) => (
        <span className="text-primary-400 font-semibold">${row.servicePrice}</span>
      ),
    },
    {
      header: 'Status',
      render: (row) => {
        const StatusIcon = getStatusIcon(row.status)
        return (
          <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusStyle(row.status)}`}>
            <StatusIcon size={12} />
            {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
          </span>
        )
      },
    },
    {
      header: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          {row.status === 'pending' && (
            <motion.button
              className="px-3 py-1 rounded-lg bg-green-500/10 text-green-400 text-sm hover:bg-green-500/20"
              onClick={(e) => {
                e.stopPropagation()
                setConfirmModal(row)
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Confirm
            </motion.button>
          )}
          {(row.status === 'confirmed' || row.status === 'pending') && (
            <motion.button
              className="px-3 py-1 rounded-lg bg-red-500/10 text-red-400 text-sm hover:bg-red-500/20"
              onClick={(e) => {
                e.stopPropagation()
                setCancelConfirm(row)
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Cancel
            </motion.button>
          )}
        </div>
      ),
    },
  ]

  // Stats
  const stats = useMemo(() => ({
    total: bookings.length,
    confirmed: bookings.filter(b => b.status === 'confirmed').length,
    pending: bookings.filter(b => b.status === 'pending').length,
    cancelled: bookings.filter(b => b.status === 'cancelled').length,
  }), [bookings])

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-white">All Bookings</h1>
          <p className="text-dark-400">View and manage customer appointments</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass-card p-4">
            <p className="text-dark-400 text-sm">Total</p>
            <p className="text-2xl font-bold text-white">{stats.total}</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-dark-400 text-sm">Confirmed</p>
            <p className="text-2xl font-bold text-green-400">{stats.confirmed}</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-dark-400 text-sm">Pending</p>
            <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
          </div>
          <div className="glass-card p-4">
            <p className="text-dark-400 text-sm">Cancelled</p>
            <p className="text-2xl font-bold text-red-400">{stats.cancelled}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" size={20} />
            <input
              type="text"
              placeholder="Search by customer, service, or barber..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-glass pl-12 w-full"
            />
          </div>

          {/* Status filter */}
          <div className="flex gap-2 flex-wrap">
            {STATUS_OPTIONS.map((option) => (
              <motion.button
                key={option.value}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  statusFilter === option.value
                    ? 'bg-primary-500 text-dark-950'
                    : 'bg-white/5 text-dark-300 hover:bg-white/10'
                }`}
                onClick={() => setStatusFilter(option.value)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {option.label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Bookings Table */}
        <DataTable
          columns={columns}
          data={filteredBookings}
          emptyMessage="No bookings found"
        />
      </div>

      {/* Confirm Booking Modal */}
      <Modal
        isOpen={!!confirmModal}
        onClose={() => setConfirmModal(null)}
        title="Confirm Booking"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={32} className="text-green-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Confirm this booking?
          </h3>
          <p className="text-dark-400 mb-2">
            {confirmModal?.userName}'s appointment for {confirmModal?.serviceName}
          </p>
          <p className="text-dark-500 text-sm mb-6">
            {confirmModal && formatDate(confirmModal.date, 'long')} at {confirmModal && formatTime(confirmModal.time)}
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" fullWidth onClick={() => setConfirmModal(null)}>
              Cancel
            </Button>
            <Button variant="primary" fullWidth onClick={handleConfirm}>
              Confirm Booking
            </Button>
          </div>
        </div>
      </Modal>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={!!cancelConfirm}
        onClose={() => setCancelConfirm(null)}
        title="Cancel Booking"
        size="sm"
      >
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-500/20 flex items-center justify-center mx-auto mb-4">
            <XCircle size={32} className="text-red-400" />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">
            Cancel this booking?
          </h3>
          <p className="text-dark-400 mb-2">
            {cancelConfirm?.userName}'s appointment for {cancelConfirm?.serviceName}
          </p>
          <p className="text-dark-500 text-sm mb-6">
            {cancelConfirm && formatDate(cancelConfirm.date, 'long')} at {cancelConfirm && formatTime(cancelConfirm.time)}
          </p>
          <div className="flex gap-3">
            <Button variant="ghost" fullWidth onClick={() => setCancelConfirm(null)}>
              Keep Booking
            </Button>
            <Button variant="danger" fullWidth onClick={handleCancel}>
              Cancel Booking
            </Button>
          </div>
        </div>
      </Modal>
    </AdminLayout>
  )
}

export default AdminBookings
