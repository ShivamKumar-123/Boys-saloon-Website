/**
 * Services Page
 * 
 * Displays all available services with:
 * - Service cards grid
 * - Filtering options
 * - Pricing information
 */

import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Filter, Scissors } from 'lucide-react'
import ServiceCard from '../components/salon/ServiceCard'
import ScrollReveal from '../components/animations/ScrollReveal'
import Button from '../components/common/Button'
import useBookings from '../hooks/useBookings'

/**
 * Services Page Component
 */
const Services = () => {
  const navigate = useNavigate()
  const { services, updateCurrentBooking } = useBookings()
  const [searchQuery, setSearchQuery] = useState('')
  const [priceFilter, setPriceFilter] = useState('all')

  // Filter services
  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase())
    
    let matchesPrice = true
    if (priceFilter === 'budget') matchesPrice = service.price <= 30
    else if (priceFilter === 'mid') matchesPrice = service.price > 30 && service.price <= 50
    else if (priceFilter === 'premium') matchesPrice = service.price > 50

    return matchesSearch && matchesPrice
  })

  // Handle booking
  const handleBook = (service) => {
    updateCurrentBooking({ service })
    navigate('/booking')
  }

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
              What We Offer
            </span>
            <h1 className="section-heading mt-2">Our Services</h1>
            <p className="section-subheading mx-auto">
              From classic cuts to modern styles, we offer a full range of premium grooming services.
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
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="input-glass pl-12 w-full"
                />
              </div>

              {/* Price filter */}
              <div className="flex gap-2">
                {[
                  { value: 'all', label: 'All Prices' },
                  { value: 'budget', label: 'Under $30' },
                  { value: 'mid', label: '$30-$50' },
                  { value: 'premium', label: '$50+' },
                ].map((filter) => (
                  <motion.button
                    key={filter.value}
                    className={`
                      px-4 py-2 rounded-lg text-sm font-medium transition-colors
                      ${priceFilter === filter.value 
                        ? 'bg-primary-500 text-dark-950' 
                        : 'bg-white/5 text-dark-300 hover:bg-white/10'
                      }
                    `}
                    onClick={() => setPriceFilter(filter.value)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {filter.label}
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.1}>
                <ServiceCard 
                  service={service}
                  onBook={handleBook}
                  featured={index === 0}
                />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <Scissors size={48} className="mx-auto text-dark-600 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No services found</h3>
            <p className="text-dark-400 mb-6">Try adjusting your search or filters</p>
            <Button variant="secondary" onClick={() => { setSearchQuery(''); setPriceFilter('all') }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* CTA */}
        <ScrollReveal>
          <div className="mt-16 text-center">
            <div className="glass-card p-8 inline-block">
              <h3 className="text-xl font-semibold text-white mb-2">
                Not sure which service to choose?
              </h3>
              <p className="text-dark-400 mb-4">
                Try our 3D preview to visualize different styles
              </p>
              <Button variant="primary" to="/hair-preview">
                Try 3D Preview
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}

export default Services
