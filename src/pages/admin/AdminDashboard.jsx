/**
 * Admin Dashboard Page
 * 
 * Main admin dashboard with:
 * - Statistics overview
 * - Recent bookings
 * - Quick actions
 */

import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Scissors, 
  Users, 
  Calendar, 
  DollarSign,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight
} from 'lucide-react'
import AdminLayout from '../../components/admin/AdminLayout'
import StatsCard from '../../components/admin/StatsCard'
import DataTable from '../../components/admin/DataTable'
import Button from '../../components/common/Button'
import useAdmin from '../../hooks/useAdmin'
import useBookings from '../../hooks/useBookings'
import { formatDate, formatTime } from '../../utils/dateHelpers'

/**
 * Admin Dashboard Page Component
 */
const AdminDashboard = () => {
  const { services, barbers } = useAdmin()
  const { bookings } = useBookings()

  // Calculate statistics
  const stats = useMemo(() => {
    const totalBookings = bookings.length
    const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length
    const totalRevenue = bookings
      .filter(b => b.status !== 'cancelled')
      .reduce((sum, b) => sum + (b.servicePrice || 0), 0)
    const activeServices = services.filter(s => s.active).length
    const activeBarbers = barbers.filter(b => b.active).length

    return {
      totalBookings,
      confirmedBookings,
      totalRevenue,
      activeServices,
      activeBarbers,
    }
  }, [bookings, services, barbers])

  // Recent bookings (last 5)
  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 5)
  }, [bookings])

  // Booking table columns
  const bookingColumns = [
    {
      header: 'Customer',
      accessor: 'userName',
      render: (row) => (
        <span className="text-white font-medium">{row.userName}</span>
      ),
    },
    {
      header: 'Service',
      accessor: 'serviceName',
      render: (row) => (
        <span className="text-dark-300">{row.serviceName}</span>
      ),
    },
    {
      header: 'Barber',
      accessor: 'barberName',
      render: (row) => (
        <span className="text-dark-300">{row.barberName}</span>
      ),
    },
    {
      header: 'Date & Time',
      render: (row) => (
        <span className="text-dark-400">
          {formatDate(row.date, 'short')} at {formatTime(row.time)}
        </span>
      ),
    },
    {
      header: 'Status',
      render: (row) => {
        const statusStyles = {
          confirmed: 'bg-green-500/20 text-green-400',
          pending: 'bg-yellow-500/20 text-yellow-400',
          cancelled: 'bg-red-500/20 text-red-400',
          completed: 'bg-blue-500/20 text-blue-400',
        }
        return (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusStyles[row.status]}`}>
            {row.status}
          </span>
        )
      },
    },
    {
      header: 'Amount',
      render: (row) => (
        <span className="text-primary-400 font-medium">${row.servicePrice}</span>
      ),
    },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Welcome message */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-2">Welcome back, Admin!</h1>
          <p className="text-dark-400">Here's what's happening with your barbershop today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard
            title="Total Bookings"
            value={stats.totalBookings}
            icon={Calendar}
            trend="up"
            trendValue="+12% this week"
            color="primary"
          />
          <StatsCard
            title="Total Revenue"
            value={`$${stats.totalRevenue}`}
            icon={DollarSign}
            trend="up"
            trendValue="+8% this month"
            color="green"
          />
          <StatsCard
            title="Active Services"
            value={stats.activeServices}
            icon={Scissors}
            color="blue"
          />
          <StatsCard
            title="Active Barbers"
            value={stats.activeBarbers}
            icon={Users}
            color="purple"
          />
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/admin/services">
            <motion.div
              className="glass-card p-6 hover:bg-white/10 transition-colors cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Scissors size={24} className="text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Manage Services</h3>
                    <p className="text-sm text-dark-400">{services.length} services</p>
                  </div>
                </div>
                <ArrowRight size={20} className="text-dark-500" />
              </div>
            </motion.div>
          </Link>

          <Link to="/admin/barbers">
            <motion.div
              className="glass-card p-6 hover:bg-white/10 transition-colors cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                    <Users size={24} className="text-purple-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">Manage Barbers</h3>
                    <p className="text-sm text-dark-400">{barbers.length} barbers</p>
                  </div>
                </div>
                <ArrowRight size={20} className="text-dark-500" />
              </div>
            </motion.div>
          </Link>

          <Link to="/admin/bookings">
            <motion.div
              className="glass-card p-6 hover:bg-white/10 transition-colors cursor-pointer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                    <Calendar size={24} className="text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">View Bookings</h3>
                    <p className="text-sm text-dark-400">{stats.confirmedBookings} confirmed</p>
                  </div>
                </div>
                <ArrowRight size={20} className="text-dark-500" />
              </div>
            </motion.div>
          </Link>
        </div>

        {/* Recent Bookings */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-white">Recent Bookings</h2>
            <Button variant="ghost" size="sm" to="/admin/bookings">
              View All
            </Button>
          </div>
          <DataTable
            columns={bookingColumns}
            data={recentBookings}
            emptyMessage="No bookings yet"
          />
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminDashboard
