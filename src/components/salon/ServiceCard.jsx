/**
 * ServiceCard Component
 * 
 * Glassmorphism service card with:
 * - 3D hover effect
 * - Service image
 * - Price and duration
 * - Book now action
 */

import React from 'react'
import { motion } from 'framer-motion'
import { Clock, DollarSign, ArrowRight } from 'lucide-react'
import Hover3D from '../animations/Hover3D'
import Button from '../common/Button'

/**
 * ServiceCard Component
 * @param {object} props - Component props
 * @param {object} props.service - Service data
 * @param {function} props.onBook - Book handler
 * @param {boolean} props.featured - Featured card styling
 */
const ServiceCard = ({ service, onBook, featured = false }) => {
  const { id, name, description, duration, price, image } = service

  return (
    <Hover3D intensity={10} scale={1.02}>
      <motion.div
        className={`
          relative overflow-hidden rounded-2xl
          ${featured 
            ? 'glass-card border-primary-500/30' 
            : 'glass-card'
          }
        `}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {/* Featured badge */}
        {featured && (
          <div className="absolute top-4 right-4 z-10">
            <span className="px-3 py-1 text-xs font-semibold bg-primary-500 text-dark-950 rounded-full">
              Popular
            </span>
          </div>
        )}

        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent" />
          
          {/* Price badge */}
          <div className="absolute bottom-4 left-4">
            <span className="px-4 py-2 text-2xl font-bold text-white bg-dark-950/60 backdrop-blur-sm rounded-xl">
              ${price}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 relative z-10">
          <h3 className="text-xl font-semibold text-white mb-2">{name}</h3>
          <p className="text-dark-400 text-sm mb-4 line-clamp-2">{description}</p>

          {/* Meta info */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-2 text-dark-400">
              <Clock size={16} className="text-primary-500" />
              <span className="text-sm">{duration} min</span>
            </div>
            <div className="flex items-center gap-2 text-dark-400">
              <DollarSign size={16} className="text-primary-500" />
              <span className="text-sm">From ${price}</span>
            </div>
          </div>

          {/* Book button */}
          <div className="relative z-20" style={{ transform: 'translateZ(0)' }}>
            <Button
              variant="primary"
              fullWidth
              onClick={(e) => {
                e.stopPropagation()
                onBook && onBook(service)
              }}
              icon={<ArrowRight size={18} />}
            >
              Book Now
            </Button>
          </div>
        </div>

        {/* Decorative glow */}
        {featured && (
          <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl" />
        )}
      </motion.div>
    </Hover3D>
  )
}

/**
 * ServiceCardCompact - Smaller version for lists
 */
export const ServiceCardCompact = ({ service, onSelect, isSelected }) => {
  const { name, duration, price } = service

  return (
    <motion.button
      className={`
        w-full p-4 rounded-xl text-left transition-all
        ${isSelected 
          ? 'bg-primary-500/10 border-2 border-primary-500' 
          : 'glass-card hover:bg-white/10'
        }
      `}
      onClick={() => onSelect && onSelect(service)}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
    >
      <div className="flex items-center justify-between">
        <div>
          <h4 className="font-medium text-white">{name}</h4>
          <p className="text-sm text-dark-400">{duration} minutes</p>
        </div>
        <span className="text-lg font-bold text-primary-400">${price}</span>
      </div>
    </motion.button>
  )
}

ServiceCard.Compact = ServiceCardCompact

export default ServiceCard
