/**
 * BarberAvailabilityCalendar Component
 * 
 * Weekly calendar for barber availability with:
 * - Date selection
 * - Time slot selection
 * - Booked slots disabled
 * - Working hours display
 */

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { 
  getWeekDates, 
  getTimeSlots, 
  formatDate, 
  formatTime,
  getDayName,
  isToday,
  isPastDate,
  isPastTimeSlot,
  addDays,
  toDateString
} from '../../utils/dateHelpers'
import useBookings from '../../hooks/useBookings'

/**
 * BarberAvailabilityCalendar Component
 * @param {object} props - Component props
 * @param {object} props.barber - Selected barber
 * @param {string} props.selectedDate - Currently selected date
 * @param {string} props.selectedTime - Currently selected time
 * @param {function} props.onDateSelect - Date selection handler
 * @param {function} props.onTimeSelect - Time selection handler
 */
const BarberAvailabilityCalendar = ({
  barber,
  selectedDate,
  selectedTime,
  onDateSelect,
  onTimeSelect,
}) => {
  const [weekStart, setWeekStart] = useState(new Date())
  const { isSlotAvailable } = useBookings()

  // Get dates for current week view
  const weekDates = useMemo(() => getWeekDates(weekStart), [weekStart])

  // Get time slots based on barber's working hours
  const timeSlots = useMemo(() => {
    if (!barber?.workingHours) {
      return getTimeSlots('09:00', '20:00', 30)
    }
    return getTimeSlots(
      barber.workingHours.start,
      barber.workingHours.end,
      30
    )
  }, [barber])

  // Check if barber works on a specific day
  const isWorkingDay = (date) => {
    if (!barber?.workingDays) return true
    const dayOfWeek = date.getDay()
    return barber.workingDays.includes(dayOfWeek)
  }

  // Navigate weeks
  const goToPreviousWeek = () => {
    setWeekStart(prev => addDays(prev, -7))
  }

  const goToNextWeek = () => {
    setWeekStart(prev => addDays(prev, 7))
  }

  // Check if previous week button should be disabled
  const isPrevWeekDisabled = useMemo(() => {
    const prevWeekEnd = addDays(weekStart, -1)
    return isPastDate(prevWeekEnd)
  }, [weekStart])

  return (
    <div className="space-y-6">
      {/* Week Navigation */}
      <div className="flex items-center justify-between">
        <motion.button
          className="p-2 rounded-lg bg-white/5 text-dark-400 hover:text-white hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={goToPreviousWeek}
          disabled={isPrevWeekDisabled}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronLeft size={20} />
        </motion.button>

        <h3 className="text-lg font-semibold text-white">
          {formatDate(weekDates[0], 'short')} - {formatDate(weekDates[6], 'short')}
        </h3>

        <motion.button
          className="p-2 rounded-lg bg-white/5 text-dark-400 hover:text-white hover:bg-white/10 transition-colors"
          onClick={goToNextWeek}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <ChevronRight size={20} />
        </motion.button>
      </div>

      {/* Date Selection */}
      <div className="grid grid-cols-7 gap-2">
        {weekDates.map((date, index) => {
          const dateStr = toDateString(date)
          const isSelected = selectedDate === dateStr
          const isPast = isPastDate(date)
          const isWorking = isWorkingDay(date)
          const isDisabled = isPast || !isWorking

          return (
            <motion.button
              key={index}
              className={`
                relative p-3 rounded-xl text-center transition-all
                ${isSelected 
                  ? 'bg-primary-500 text-dark-950' 
                  : isDisabled
                    ? 'bg-white/5 text-dark-600 cursor-not-allowed'
                    : 'bg-white/5 text-white hover:bg-white/10'
                }
                ${isToday(date) && !isSelected ? 'ring-2 ring-primary-500/50' : ''}
              `}
              onClick={() => !isDisabled && onDateSelect(dateStr)}
              disabled={isDisabled}
              whileHover={!isDisabled ? { scale: 1.05 } : {}}
              whileTap={!isDisabled ? { scale: 0.95 } : {}}
            >
              <span className="text-xs font-medium block mb-1">
                {getDayName(date, 'short')}
              </span>
              <span className={`text-lg font-bold ${isSelected ? 'text-dark-950' : ''}`}>
                {date.getDate()}
              </span>
              {isToday(date) && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary-500 rounded-full" />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Time Slots */}
      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            key={selectedDate}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-dark-400">
              <Clock size={18} />
              <span className="text-sm">Available time slots</span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
              {timeSlots.map((time, index) => {
                const isSelected = selectedTime === time
                const isPast = isPastTimeSlot(time, selectedDate)
                const isBooked = barber && !isSlotAvailable(barber.id, selectedDate, time)
                const isDisabled = isPast || isBooked

                return (
                  <motion.button
                    key={index}
                    className={`
                      px-3 py-2 rounded-lg text-sm font-medium transition-all
                      ${isSelected 
                        ? 'bg-primary-500 text-dark-950' 
                        : isDisabled
                          ? 'bg-white/5 text-dark-600 cursor-not-allowed line-through'
                          : 'bg-white/5 text-white hover:bg-white/10'
                      }
                    `}
                    onClick={() => !isDisabled && onTimeSelect(time)}
                    disabled={isDisabled}
                    whileHover={!isDisabled ? { scale: 1.05 } : {}}
                    whileTap={!isDisabled ? { scale: 0.95 } : {}}
                  >
                    {formatTime(time)}
                  </motion.button>
                )
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center gap-4 text-xs text-dark-500">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-white/5" />
                <span>Available</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-primary-500" />
                <span>Selected</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded bg-white/5 line-through" />
                <span>Unavailable</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* No date selected message */}
      {!selectedDate && (
        <div className="text-center py-8 text-dark-400">
          <Clock size={32} className="mx-auto mb-3 opacity-50" />
          <p>Select a date to view available time slots</p>
        </div>
      )}
    </div>
  )
}

export default BarberAvailabilityCalendar
