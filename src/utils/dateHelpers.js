/**
 * Date Helpers
 * 
 * Utility functions for date manipulation and formatting.
 * Used for booking calendar, availability, and scheduling.
 */

/**
 * Format date to display string
 * @param {Date|string} date - Date to format
 * @param {string} format - Format type: 'short', 'long', 'time', 'full'
 * @returns {string} Formatted date string
 */
export const formatDate = (date, format = 'short') => {
  const d = new Date(date)
  
  const options = {
    short: { month: 'short', day: 'numeric' },
    long: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
    time: { hour: 'numeric', minute: '2-digit', hour12: true },
    full: { weekday: 'short', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true },
  }
  
  return d.toLocaleDateString('en-US', options[format] || options.short)
}

/**
 * Format time string (e.g., "14:00" to "2:00 PM")
 * @param {string} time24 - Time in 24-hour format
 * @returns {string} Time in 12-hour format
 */
export const formatTime = (time24) => {
  const [hours, minutes] = time24.split(':').map(Number)
  const period = hours >= 12 ? 'PM' : 'AM'
  const hours12 = hours % 12 || 12
  return `${hours12}:${minutes.toString().padStart(2, '0')} ${period}`
}

/**
 * Get array of dates for a week starting from given date
 * @param {Date} startDate - Start date of the week
 * @returns {Date[]} Array of 7 dates
 */
export const getWeekDates = (startDate = new Date()) => {
  const dates = []
  const start = new Date(startDate)
  start.setHours(0, 0, 0, 0)
  
  // Get Monday of the current week
  const day = start.getDay()
  const diff = start.getDate() - day + (day === 0 ? -6 : 1)
  start.setDate(diff)
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(start)
    date.setDate(start.getDate() + i)
    dates.push(date)
  }
  
  return dates
}

/**
 * Get available time slots for a day
 * @param {string} openTime - Opening time (24h format)
 * @param {string} closeTime - Closing time (24h format)
 * @param {number} intervalMinutes - Slot interval in minutes
 * @returns {string[]} Array of time slots
 */
export const getTimeSlots = (openTime = '09:00', closeTime = '20:00', intervalMinutes = 30) => {
  const slots = []
  const [openHour, openMin] = openTime.split(':').map(Number)
  const [closeHour, closeMin] = closeTime.split(':').map(Number)
  
  let currentHour = openHour
  let currentMin = openMin
  
  while (currentHour < closeHour || (currentHour === closeHour && currentMin < closeMin)) {
    const timeString = `${currentHour.toString().padStart(2, '0')}:${currentMin.toString().padStart(2, '0')}`
    slots.push(timeString)
    
    currentMin += intervalMinutes
    if (currentMin >= 60) {
      currentHour += Math.floor(currentMin / 60)
      currentMin = currentMin % 60
    }
  }
  
  return slots
}

/**
 * Check if a date is today
 * @param {Date|string} date - Date to check
 * @returns {boolean}
 */
export const isToday = (date) => {
  const d = new Date(date)
  const today = new Date()
  return d.toDateString() === today.toDateString()
}

/**
 * Check if a date is in the past
 * @param {Date|string} date - Date to check
 * @returns {boolean}
 */
export const isPastDate = (date) => {
  const d = new Date(date)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return d < today
}

/**
 * Check if a time slot is in the past for today
 * @param {string} time - Time in 24h format
 * @param {Date|string} date - Date to check
 * @returns {boolean}
 */
export const isPastTimeSlot = (time, date) => {
  if (!isToday(date)) return false
  
  const [hours, minutes] = time.split(':').map(Number)
  const now = new Date()
  const slotTime = new Date()
  slotTime.setHours(hours, minutes, 0, 0)
  
  return slotTime <= now
}

/**
 * Get day name from date
 * @param {Date|string} date - Date
 * @param {string} format - 'short' or 'long'
 * @returns {string} Day name
 */
export const getDayName = (date, format = 'short') => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { weekday: format })
}

/**
 * Get month name from date
 * @param {Date|string} date - Date
 * @param {string} format - 'short' or 'long'
 * @returns {string} Month name
 */
export const getMonthName = (date, format = 'short') => {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { month: format })
}

/**
 * Add days to a date
 * @param {Date} date - Base date
 * @param {number} days - Number of days to add
 * @returns {Date} New date
 */
export const addDays = (date, days) => {
  const result = new Date(date)
  result.setDate(result.getDate() + days)
  return result
}

/**
 * Get date string in YYYY-MM-DD format
 * @param {Date} date - Date to format
 * @returns {string} Formatted date string
 */
export const toDateString = (date) => {
  const d = new Date(date)
  return d.toISOString().split('T')[0]
}

/**
 * Parse date string to Date object
 * @param {string} dateString - Date string in YYYY-MM-DD format
 * @returns {Date} Date object
 */
export const parseDate = (dateString) => {
  return new Date(dateString + 'T00:00:00')
}
