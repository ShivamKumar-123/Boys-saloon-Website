/**
 * Booking Page
 * 
 * Multi-step booking flow with:
 * - Service selection
 * - Barber selection
 * - Date/time selection
 * - Confirmation
 */

import React from 'react'
import { motion } from 'framer-motion'
import BookingForm from '../components/salon/BookingForm'
import ScrollReveal from '../components/animations/ScrollReveal'
import { FloatingDecorations } from '../components/animations/FloatingGlassCards'

/**
 * Booking Page Component
 */
const Booking = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      {/* Background decorations */}
      <FloatingDecorations className="opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
              Book Your Visit
            </span>
            <h1 className="section-heading mt-2">Schedule an Appointment</h1>
            <p className="section-subheading mx-auto">
              Choose your service, barber, and preferred time slot.
            </p>
          </div>
        </ScrollReveal>

        {/* Booking Form */}
        <ScrollReveal delay={0.2}>
          <BookingForm />
        </ScrollReveal>
      </div>
    </div>
  )
}

export default Booking
