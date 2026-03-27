/**
 * BarberCard Component
 * 
 * Glassmorphism barber profile card with:
 * - Profile image
 * - Rating and reviews
 * - Specialty and experience
 * - Book appointment action
 */

import React from 'react'
import { motion } from 'framer-motion'
import { Star, Award, Calendar, ChevronRight } from 'lucide-react'
import Hover3D from '../animations/Hover3D'
import Button from '../common/Button'

/**
 * BarberCard Component
 * @param {object} props - Component props
 * @param {object} props.barber - Barber data
 * @param {function} props.onBook - Book handler
 * @param {function} props.onViewProfile - View profile handler
 */
const BarberCard = ({ barber, onBook, onViewProfile }) => {
  const { id, name, specialty, experience, rating, reviews, image, bio } = barber

  return (
    <Hover3D intensity={8} scale={1.02}>
      <motion.div
        className="glass-card overflow-hidden rounded-2xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Image section */}
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/30 to-transparent" />
          
          {/* Rating badge */}
          <div className="absolute top-4 right-4">
            <div className="flex items-center gap-1 px-3 py-1.5 bg-dark-950/60 backdrop-blur-sm rounded-full">
              <Star size={14} className="text-primary-500 fill-primary-500" />
              <span className="text-sm font-semibold text-white">{rating}</span>
            </div>
          </div>

          {/* Name overlay */}
          <div className="absolute bottom-4 left-4 right-4">
            <h3 className="text-2xl font-bold text-white mb-1">{name}</h3>
            <p className="text-primary-400 font-medium">{specialty}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 relative z-10">
          {/* Stats */}
          <div className="flex items-center gap-6 mb-4">
            <div className="flex items-center gap-2">
              <Award size={18} className="text-primary-500" />
              <span className="text-dark-300 text-sm">{experience} years exp.</span>
            </div>
            <div className="flex items-center gap-2">
              <Star size={18} className="text-primary-500" />
              <span className="text-dark-300 text-sm">{reviews} reviews</span>
            </div>
          </div>

          {/* Bio */}
          <p className="text-dark-400 text-sm mb-6 line-clamp-2">{bio}</p>

          {/* Actions */}
          <div className="flex gap-3 relative z-20" style={{ transform: 'translateZ(0)' }}>
            <Button
              variant="primary"
              className="flex-1"
              onClick={(e) => {
                e.stopPropagation()
                onBook && onBook(barber)
              }}
              icon={<Calendar size={18} />}
            >
              Book
            </Button>
            <Button
              variant="ghost"
              onClick={(e) => {
                e.stopPropagation()
                onViewProfile && onViewProfile(barber)
              }}
              icon={<ChevronRight size={18} />}
            >
              Profile
            </Button>
          </div>
        </div>
      </motion.div>
    </Hover3D>
  )
}

/**
 * BarberCardCompact - Smaller version for selection lists
 */
export const BarberCardCompact = ({ barber, onSelect, isSelected }) => {
  const { name, specialty, rating, image } = barber

  return (
    <motion.button
      className={`
        w-full p-4 rounded-xl text-left transition-all flex items-center gap-4
        ${isSelected 
          ? 'bg-primary-500/10 border-2 border-primary-500' 
          : 'glass-card hover:bg-white/10'
        }
      `}
      onClick={() => onSelect && onSelect(barber)}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      {/* Avatar */}
      <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 border-2 border-white/10">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-white truncate">{name}</h4>
        <p className="text-sm text-dark-400 truncate">{specialty}</p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-1 flex-shrink-0">
        <Star size={14} className="text-primary-500 fill-primary-500" />
        <span className="text-sm font-medium text-white">{rating}</span>
      </div>
    </motion.button>
  )
}

/**
 * BarberCardMini - Minimal version for booking summary
 */
export const BarberCardMini = ({ barber }) => {
  const { name, specialty, image } = barber

  return (
    <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5">
      <div className="w-10 h-10 rounded-full overflow-hidden">
        <img src={image} alt={name} className="w-full h-full object-cover" />
      </div>
      <div>
        <h4 className="font-medium text-white text-sm">{name}</h4>
        <p className="text-xs text-dark-400">{specialty}</p>
      </div>
    </div>
  )
}

BarberCard.Compact = BarberCardCompact
BarberCard.Mini = BarberCardMini

export default BarberCard
