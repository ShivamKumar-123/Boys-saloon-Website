/**
 * Barbers Page
 * 
 * Displays all barbers with:
 * - Barber profile cards
 * - Specialty filtering
 * - Detailed profiles
 */

import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Star, Award, Calendar, X } from 'lucide-react'
import BarberCard from '../components/salon/BarberCard'
import ScrollReveal from '../components/animations/ScrollReveal'
import Button from '../components/common/Button'
import Modal from '../components/common/Modal'
import useBookings from '../hooks/useBookings'

/**
 * Barbers Page Component
 */
const Barbers = () => {
  const navigate = useNavigate()
  const { barbers, updateCurrentBooking } = useBookings()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedBarber, setSelectedBarber] = useState(null)
  const [showProfileModal, setShowProfileModal] = useState(false)

  // Get unique specialties
  const specialties = [...new Set(barbers.map(b => b.specialty))]
  const [selectedSpecialty, setSelectedSpecialty] = useState('all')

  // Filter barbers
  const filteredBarbers = barbers.filter(barber => {
    const matchesSearch = barber.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         barber.specialty.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesSpecialty = selectedSpecialty === 'all' || barber.specialty === selectedSpecialty
    return matchesSearch && matchesSpecialty
  })

  // Handle booking
  const handleBook = (barber) => {
    updateCurrentBooking({ barber })
    navigate('/booking')
  }

  // Handle view profile
  const handleViewProfile = (barber) => {
    setSelectedBarber(barber)
    setShowProfileModal(true)
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
              Meet The Team
            </span>
            <h1 className="section-heading mt-2">Our Expert Barbers</h1>
            <p className="section-subheading mx-auto">
              Skilled professionals dedicated to delivering the perfect cut every time.
            </p>
          </div>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal delay={0.1}>
          <div className="glass-card p-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-dark-400" size={20} />
                <input
                  type="text"
                  placeholder="Search barbers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-glass pl-12 w-full"
                />
              </div>

              {/* Specialty filter */}
              <div className="flex gap-2 flex-wrap">
                <motion.button
                  className={`
                    px-4 py-2 rounded-lg text-sm font-medium transition-colors
                    ${selectedSpecialty === 'all' 
                      ? 'bg-primary-500 text-dark-950' 
                      : 'bg-white/5 text-dark-300 hover:bg-white/10'
                    }
                  `}
                  onClick={() => setSelectedSpecialty('all')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  All
                </motion.button>
                {specialties.map((specialty) => (
                  <motion.button
                    key={specialty}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-colors
                      ${selectedSpecialty === specialty 
                        ? 'bg-primary-500 text-dark-950' 
                        : 'bg-white/5 text-dark-300 hover:bg-white/10'
                      }
                    `}
                    onClick={() => setSelectedSpecialty(specialty)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {specialty}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Barbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredBarbers.map((barber, index) => (
            <ScrollReveal key={barber.id} delay={index * 0.1}>
              <BarberCard 
                barber={barber}
                onBook={handleBook}
                onViewProfile={handleViewProfile}
              />
            </ScrollReveal>
          ))}
        </div>

        {/* Empty state */}
        {filteredBarbers.length === 0 && (
          <div className="text-center py-16">
            <Award size={48} className="mx-auto text-dark-600 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No barbers found</h3>
            <p className="text-dark-400 mb-6">Try adjusting your search or filters</p>
            <Button variant="secondary" onClick={() => { setSearchQuery(''); setSelectedSpecialty('all') }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* Barber Profile Modal */}
      <Modal
        isOpen={showProfileModal}
        onClose={() => setShowProfileModal(false)}
        title="Barber Profile"
        size="lg"
      >
        {selectedBarber && (
          <div className="space-y-6">
            {/* Profile header */}
            <div className="flex items-start gap-6">
              <img 
                src={selectedBarber.image} 
                alt={selectedBarber.name}
                className="w-32 h-32 rounded-xl object-cover"
              />
              <div className="flex-1">
                <h2 className="text-2xl font-bold text-white">{selectedBarber.name}</h2>
                <p className="text-primary-400 font-medium">{selectedBarber.specialty}</p>
                
                <div className="flex items-center gap-4 mt-3">
                  <div className="flex items-center gap-1">
                    <Star size={16} className="text-primary-500 fill-primary-500" />
                    <span className="text-white font-medium">{selectedBarber.rating}</span>
                    <span className="text-dark-400">({selectedBarber.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1 text-dark-400">
                    <Award size={16} />
                    <span>{selectedBarber.experience} years exp.</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">About</h3>
              <p className="text-dark-400">{selectedBarber.bio}</p>
            </div>

            {/* Working hours */}
            <div>
              <h3 className="text-lg font-semibold text-white mb-2">Working Hours</h3>
              <div className="grid grid-cols-2 gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                  const isWorking = selectedBarber.workingDays?.includes(index + 1) || 
                                   (index < 6 && !selectedBarber.workingDays)
                  return (
                    <div 
                      key={day}
                      className={`
                        p-3 rounded-lg text-sm
                        ${isWorking ? 'bg-white/5 text-white' : 'bg-white/5 text-dark-600'}
                      `}
                    >
                      <span className="font-medium">{day}</span>
                      <span className="float-right">
                        {isWorking 
                          ? `${selectedBarber.workingHours?.start || '09:00'} - ${selectedBarber.workingHours?.end || '19:00'}`
                          : 'Off'
                        }
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Book button */}
            <Button 
              variant="primary" 
              fullWidth 
              onClick={() => {
                setShowProfileModal(false)
                handleBook(selectedBarber)
              }}
              icon={<Calendar size={18} />}
            >
              Book with {selectedBarber.name}
            </Button>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Barbers
