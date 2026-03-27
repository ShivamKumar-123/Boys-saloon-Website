/**
 * HairStyleSelector Component
 * 
 * Hairstyle selection panel with:
 * - Style thumbnails
 * - AI recommendation system
 * - Face shape / hair type inputs
 */

import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, ChevronRight, Check } from 'lucide-react'
import Button from '../common/Button'
import { HAIRSTYLES } from './HairStyle3DViewer'

// Hairstyle images (using placeholder gradients)
const STYLE_PREVIEWS = {
  fade: 'linear-gradient(135deg, #1a1a1a 0%, #333 100%)',
  undercut: 'linear-gradient(135deg, #2a2a2a 0%, #1a1a1a 100%)',
  buzzcut: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
  pompadour: 'linear-gradient(135deg, #333 0%, #1a1a1a 100%)',
  texturedcrop: 'linear-gradient(135deg, #252525 0%, #1a1a1a 100%)',
}

// Face shapes for AI recommendation
const FACE_SHAPES = [
  { id: 'oval', label: 'Oval', icon: '🥚' },
  { id: 'round', label: 'Round', icon: '🔵' },
  { id: 'square', label: 'Square', icon: '🟦' },
  { id: 'oblong', label: 'Oblong', icon: '📏' },
  { id: 'heart', label: 'Heart', icon: '💜' },
]

// Hair types
const HAIR_TYPES = [
  { id: 'straight', label: 'Straight', icon: '➖' },
  { id: 'wavy', label: 'Wavy', icon: '〰️' },
  { id: 'curly', label: 'Curly', icon: '🌀' },
  { id: 'coily', label: 'Coily', icon: '➰' },
]

// Hair lengths
const HAIR_LENGTHS = [
  { id: 'short', label: 'Short' },
  { id: 'medium', label: 'Medium' },
  { id: 'long', label: 'Long' },
]

// AI Recommendation rules (simplified)
const getRecommendation = (faceShape, hairType, hairLength) => {
  const recommendations = {
    oval: {
      straight: { short: 'fade', medium: 'texturedcrop', long: 'pompadour' },
      wavy: { short: 'buzzcut', medium: 'texturedcrop', long: 'undercut' },
      curly: { short: 'fade', medium: 'texturedcrop', long: 'undercut' },
      coily: { short: 'buzzcut', medium: 'fade', long: 'texturedcrop' },
    },
    round: {
      straight: { short: 'fade', medium: 'pompadour', long: 'pompadour' },
      wavy: { short: 'fade', medium: 'texturedcrop', long: 'pompadour' },
      curly: { short: 'fade', medium: 'undercut', long: 'pompadour' },
      coily: { short: 'fade', medium: 'fade', long: 'undercut' },
    },
    square: {
      straight: { short: 'buzzcut', medium: 'texturedcrop', long: 'undercut' },
      wavy: { short: 'fade', medium: 'texturedcrop', long: 'undercut' },
      curly: { short: 'buzzcut', medium: 'fade', long: 'texturedcrop' },
      coily: { short: 'buzzcut', medium: 'fade', long: 'fade' },
    },
    oblong: {
      straight: { short: 'buzzcut', medium: 'fade', long: 'texturedcrop' },
      wavy: { short: 'fade', medium: 'texturedcrop', long: 'texturedcrop' },
      curly: { short: 'fade', medium: 'texturedcrop', long: 'undercut' },
      coily: { short: 'buzzcut', medium: 'fade', long: 'texturedcrop' },
    },
    heart: {
      straight: { short: 'fade', medium: 'texturedcrop', long: 'pompadour' },
      wavy: { short: 'fade', medium: 'undercut', long: 'pompadour' },
      curly: { short: 'fade', medium: 'texturedcrop', long: 'undercut' },
      coily: { short: 'buzzcut', medium: 'fade', long: 'texturedcrop' },
    },
  }

  return recommendations[faceShape]?.[hairType]?.[hairLength] || 'fade'
}

/**
 * HairStyleSelector Component
 */
const HairStyleSelector = ({ 
  selectedStyle, 
  onStyleSelect,
  className = '' 
}) => {
  const [showAI, setShowAI] = useState(false)
  const [faceShape, setFaceShape] = useState(null)
  const [hairType, setHairType] = useState(null)
  const [hairLength, setHairLength] = useState(null)
  const [recommendation, setRecommendation] = useState(null)

  // Get AI recommendation
  const handleGetRecommendation = () => {
    if (faceShape && hairType && hairLength) {
      const rec = getRecommendation(faceShape, hairType, hairLength)
      setRecommendation(rec)
      onStyleSelect(rec)
    }
  }

  // Reset AI form
  const resetAI = () => {
    setFaceShape(null)
    setHairType(null)
    setHairLength(null)
    setRecommendation(null)
  }

  const canGetRecommendation = faceShape && hairType && hairLength

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Style Grid */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">Choose a Style</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {Object.entries(HAIRSTYLES).map(([key, style]) => (
            <motion.button
              key={key}
              className={`
                relative p-4 rounded-xl text-left transition-all
                ${selectedStyle === key 
                  ? 'bg-primary-500/10 border-2 border-primary-500' 
                  : 'glass-card hover:bg-white/10'
                }
              `}
              onClick={() => onStyleSelect(key)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {/* Style preview */}
              <div 
                className="w-full aspect-square rounded-lg mb-3"
                style={{ background: STYLE_PREVIEWS[key] }}
              />
              
              {/* Style name */}
              <span className="text-sm font-medium text-white block truncate">
                {style.name}
              </span>

              {/* Selected indicator */}
              {selectedStyle === key && (
                <motion.div
                  className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                >
                  <Check size={14} className="text-dark-950" />
                </motion.div>
              )}

              {/* Recommendation badge */}
              {recommendation === key && (
                <div className="absolute -top-2 -left-2 px-2 py-1 bg-primary-500 text-dark-950 text-xs font-bold rounded-full flex items-center gap-1">
                  <Sparkles size={12} />
                  AI Pick
                </div>
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* AI Recommendation Section */}
      <div className="glass-card p-4">
        <button
          className="w-full flex items-center justify-between"
          onClick={() => setShowAI(!showAI)}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <Sparkles size={20} className="text-dark-950" />
            </div>
            <div className="text-left">
              <h4 className="font-medium text-white">AI Style Recommendation</h4>
              <p className="text-xs text-dark-400">Get personalized suggestions</p>
            </div>
          </div>
          <motion.div
            animate={{ rotate: showAI ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight size={20} className="text-dark-400" />
          </motion.div>
        </button>

        <AnimatePresence>
          {showAI && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-white/10 space-y-4">
                {/* Face Shape */}
                <div>
                  <label className="text-sm text-dark-400 mb-2 block">Face Shape</label>
                  <div className="flex flex-wrap gap-2">
                    {FACE_SHAPES.map((shape) => (
                      <motion.button
                        key={shape.id}
                        className={`
                          px-3 py-2 rounded-lg text-sm flex items-center gap-2
                          ${faceShape === shape.id 
                            ? 'bg-primary-500 text-dark-950' 
                            : 'bg-white/5 text-white hover:bg-white/10'
                          }
                        `}
                        onClick={() => setFaceShape(shape.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>{shape.icon}</span>
                        <span>{shape.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Hair Type */}
                <div>
                  <label className="text-sm text-dark-400 mb-2 block">Hair Type</label>
                  <div className="flex flex-wrap gap-2">
                    {HAIR_TYPES.map((type) => (
                      <motion.button
                        key={type.id}
                        className={`
                          px-3 py-2 rounded-lg text-sm flex items-center gap-2
                          ${hairType === type.id 
                            ? 'bg-primary-500 text-dark-950' 
                            : 'bg-white/5 text-white hover:bg-white/10'
                          }
                        `}
                        onClick={() => setHairType(type.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <span>{type.icon}</span>
                        <span>{type.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Hair Length */}
                <div>
                  <label className="text-sm text-dark-400 mb-2 block">Preferred Length</label>
                  <div className="flex flex-wrap gap-2">
                    {HAIR_LENGTHS.map((length) => (
                      <motion.button
                        key={length.id}
                        className={`
                          px-4 py-2 rounded-lg text-sm
                          ${hairLength === length.id 
                            ? 'bg-primary-500 text-dark-950' 
                            : 'bg-white/5 text-white hover:bg-white/10'
                          }
                        `}
                        onClick={() => setHairLength(length.id)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {length.label}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Get Recommendation Button */}
                <div className="flex gap-3 pt-2">
                  <Button
                    variant="primary"
                    onClick={handleGetRecommendation}
                    disabled={!canGetRecommendation}
                    icon={<Sparkles size={18} />}
                    className="flex-1"
                  >
                    Get Recommendation
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={resetAI}
                  >
                    Reset
                  </Button>
                </div>

                {/* Recommendation Result */}
                {recommendation && (
                  <motion.div
                    className="p-4 rounded-xl bg-primary-500/10 border border-primary-500/30"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles size={16} className="text-primary-400" />
                      <span className="text-sm text-primary-400 font-medium">AI Recommendation</span>
                    </div>
                    <p className="text-white font-semibold text-lg">
                      {HAIRSTYLES[recommendation]?.name}
                    </p>
                    <p className="text-dark-400 text-sm mt-1">
                      Based on your {faceShape} face shape, {hairType} hair, and preference for {hairLength} length.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default HairStyleSelector
