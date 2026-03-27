/**
 * BookingForm Component
 * 
 * Multi-step booking form with:
 * - Service selection
 * - Barber selection
 * - Date/time selection
 * - Confirmation step
 */

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Scissors, 
  User, 
  Calendar, 
  CheckCircle, 
  ChevronLeft, 
  ChevronRight,
  Clock,
  DollarSign
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useBookings from '../../hooks/useBookings'
import useAuth from '../../hooks/useAuth'
import { ServiceCardCompact } from './ServiceCard'
import { BarberCardCompact, BarberCardMini } from './BarberCard'
import BarberAvailabilityCalendar from './BarberAvailabilityCalendar'
import Button from '../common/Button'
import { formatDate, formatTime } from '../../utils/dateHelpers'

// Booking steps
const STEPS = [
  { id: 1, title: 'Service', icon: Scissors },
  { id: 2, title: 'Barber', icon: User },
  { id: 3, title: 'Schedule', icon: Calendar },
  { id: 4, title: 'Confirm', icon: CheckCircle },
]

/**
 * BookingForm Component
 */
const BookingForm = () => {
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const { 
    services, 
    barbers, 
    currentBooking, 
    updateCurrentBooking, 
    createBooking,
    resetCurrentBooking 
  } = useBookings()

  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Step navigation
  const goToNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const goToPreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1)
    }
  }

  // Check if current step is complete
  const isStepComplete = (step) => {
    switch (step) {
      case 1: return !!currentBooking.service
      case 2: return !!currentBooking.barber
      case 3: return !!currentBooking.date && !!currentBooking.time
      default: return false
    }
  }

  // Handle booking submission
  const handleSubmit = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/booking' } })
      return
    }

    setIsSubmitting(true)
    
    const bookingData = {
      userId: user.id,
      userName: user.name,
      serviceId: currentBooking.service.id,
      serviceName: currentBooking.service.name,
      servicePrice: currentBooking.service.price,
      barberId: currentBooking.barber.id,
      barberName: currentBooking.barber.name,
      date: currentBooking.date,
      time: currentBooking.time,
    }

    const result = createBooking(bookingData)
    
    setIsSubmitting(false)

    if (result.success) {
      navigate('/my-bookings', { state: { newBooking: result.booking } })
    }
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Progress Steps */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          {STEPS.map((step, index) => (
            <React.Fragment key={step.id}>
              {/* Step indicator */}
              <motion.div
                className={`
                  flex flex-col items-center
                  ${currentStep >= step.id ? 'text-primary-400' : 'text-dark-500'}
                `}
                animate={{
                  scale: currentStep === step.id ? 1.1 : 1,
                }}
              >
                <div
                  className={`
                    w-12 h-12 rounded-full flex items-center justify-center mb-2
                    transition-colors duration-300
                    ${currentStep > step.id 
                      ? 'bg-primary-500 text-dark-950' 
                      : currentStep === step.id
                        ? 'bg-primary-500/20 border-2 border-primary-500 text-primary-400'
                        : 'bg-white/5 text-dark-500'
                    }
                  `}
                >
                  {currentStep > step.id ? (
                    <CheckCircle size={20} />
                  ) : (
                    <step.icon size={20} />
                  )}
                </div>
                <span className="text-xs font-medium hidden sm:block">{step.title}</span>
              </motion.div>

              {/* Connector line */}
              {index < STEPS.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 bg-white/10 relative">
                  <motion.div
                    className="absolute inset-y-0 left-0 bg-primary-500"
                    initial={{ width: '0%' }}
                    animate={{ 
                      width: currentStep > step.id ? '100%' : '0%' 
                    }}
                    transition={{ duration: 0.3 }}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="glass-card p-6 md:p-8">
        <AnimatePresence mode="wait">
          {/* Step 1: Service Selection */}
          {currentStep === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Select a Service</h2>
              <div className="space-y-3">
                {services.map((service) => (
                  <ServiceCardCompact
                    key={service.id}
                    service={service}
                    isSelected={currentBooking.service?.id === service.id}
                    onSelect={(s) => updateCurrentBooking({ service: s })}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Barber Selection */}
          {currentStep === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Choose Your Barber</h2>
              <div className="space-y-3">
                {barbers.map((barber) => (
                  <BarberCardCompact
                    key={barber.id}
                    barber={barber}
                    isSelected={currentBooking.barber?.id === barber.id}
                    onSelect={(b) => updateCurrentBooking({ barber: b })}
                  />
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 3: Date/Time Selection */}
          {currentStep === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <h2 className="text-2xl font-bold text-white mb-6">Pick a Date & Time</h2>
              <BarberAvailabilityCalendar
                barber={currentBooking.barber}
                selectedDate={currentBooking.date}
                selectedTime={currentBooking.time}
                onDateSelect={(date) => updateCurrentBooking({ date, time: null })}
                onTimeSelect={(time) => updateCurrentBooking({ time })}
              />
            </motion.div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Confirm Your Booking</h2>
              
              {/* Booking Summary */}
              <div className="space-y-4">
                {/* Service */}
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3 mb-2">
                    <Scissors size={18} className="text-primary-500" />
                    <span className="text-sm text-dark-400">Service</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">
                      {currentBooking.service?.name}
                    </span>
                    <span className="text-primary-400 font-bold">
                      ${currentBooking.service?.price}
                    </span>
                  </div>
                </div>

                {/* Barber */}
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3 mb-2">
                    <User size={18} className="text-primary-500" />
                    <span className="text-sm text-dark-400">Barber</span>
                  </div>
                  {currentBooking.barber && (
                    <BarberCardMini barber={currentBooking.barber} />
                  )}
                </div>

                {/* Date & Time */}
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar size={18} className="text-primary-500" />
                    <span className="text-sm text-dark-400">Date & Time</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-white">
                      {currentBooking.date && formatDate(currentBooking.date, 'long')}
                    </span>
                    <span className="text-primary-400 font-bold">
                      {currentBooking.time && formatTime(currentBooking.time)}
                    </span>
                  </div>
                </div>

                {/* Duration */}
                <div className="p-4 rounded-xl bg-white/5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Clock size={18} className="text-primary-500" />
                      <span className="text-dark-400">Duration</span>
                    </div>
                    <span className="text-white">
                      {currentBooking.service?.duration} minutes
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="p-4 rounded-xl bg-primary-500/10 border border-primary-500/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <DollarSign size={18} className="text-primary-500" />
                      <span className="font-semibold text-white">Total</span>
                    </div>
                    <span className="text-2xl font-bold text-primary-400">
                      ${currentBooking.service?.price}
                    </span>
                  </div>
                </div>
              </div>

              {/* Auth notice */}
              {!isAuthenticated && (
                <div className="p-4 rounded-xl bg-yellow-500/10 border border-yellow-500/30">
                  <p className="text-yellow-400 text-sm">
                    You'll need to sign in to complete your booking.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
          <Button
            variant="ghost"
            onClick={goToPreviousStep}
            disabled={currentStep === 1}
            icon={<ChevronLeft size={18} />}
          >
            Back
          </Button>

          {currentStep < 4 ? (
            <Button
              variant="primary"
              onClick={goToNextStep}
              disabled={!isStepComplete(currentStep)}
              icon={<ChevronRight size={18} />}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              onClick={handleSubmit}
              loading={isSubmitting}
              icon={<CheckCircle size={18} />}
            >
              {isAuthenticated ? 'Confirm Booking' : 'Sign In & Book'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default BookingForm
