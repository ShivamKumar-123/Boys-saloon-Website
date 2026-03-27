/**
 * Themes Page
 * 
 * Theme selection page with:
 * - Visual theme previews
 * - Live theme switching
 * - Persistent selection
 */

import React from 'react'
import { motion } from 'framer-motion'
import { Check, Palette, Sparkles } from 'lucide-react'
import ScrollReveal from '../components/animations/ScrollReveal'
import useTheme from '../hooks/useTheme'

/**
 * Theme Card Component
 */
const ThemeCard = ({ theme, isActive, onSelect }) => {
  return (
    <motion.div
      className={`
        relative glass-card p-6 cursor-pointer overflow-hidden
        ${isActive ? 'ring-2 ring-offset-2 ring-offset-dark-950' : ''}
      `}
      style={{ 
        ringColor: isActive ? theme.primary : 'transparent',
      }}
      onClick={() => onSelect(theme.id)}
      whileHover={{ scale: 1.02, y: -4 }}
      whileTap={{ scale: 0.98 }}
    >
      {/* Active indicator */}
      {isActive && (
        <motion.div
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center"
          style={{ backgroundColor: theme.primary }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        >
          <Check size={16} className="text-dark-950" />
        </motion.div>
      )}

      {/* Color preview */}
      <div 
        className={`w-full h-24 rounded-xl mb-4 bg-gradient-to-br ${theme.preview}`}
        style={{
          boxShadow: `0 8px 32px ${theme.primary}40`,
        }}
      />

      {/* Theme info */}
      <h3 className="text-lg font-semibold text-white mb-1">{theme.name}</h3>
      <p className="text-sm text-dark-400">{theme.description}</p>

      {/* Color swatches */}
      <div className="flex gap-2 mt-4">
        <div 
          className="w-8 h-8 rounded-full border-2 border-white/20"
          style={{ backgroundColor: theme.primaryLight }}
          title="Light"
        />
        <div 
          className="w-8 h-8 rounded-full border-2 border-white/20"
          style={{ backgroundColor: theme.primary }}
          title="Primary"
        />
        <div 
          className="w-8 h-8 rounded-full border-2 border-white/20"
          style={{ backgroundColor: theme.primaryDark }}
          title="Dark"
        />
      </div>
    </motion.div>
  )
}

/**
 * Themes Page Component
 */
const Themes = () => {
  const { currentTheme, themes, changeTheme, theme } = useTheme()

  // Convert themes object to array
  const themeList = Object.values(themes)

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
              style={{ backgroundColor: `${theme.primary}20` }}
            >
              <Palette size={18} style={{ color: theme.primary }} />
              <span style={{ color: theme.primary }} className="text-sm font-medium">
                Personalization
              </span>
            </div>
            <h1 className="section-heading">Choose Your Theme</h1>
            <p className="section-subheading mx-auto">
              Customize the look and feel of EliteCuts to match your style
            </p>
          </div>
        </ScrollReveal>

        {/* Current Theme Preview */}
        <ScrollReveal delay={0.1}>
          <div className="glass-card p-8 mb-12">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div 
                className={`w-32 h-32 rounded-2xl bg-gradient-to-br ${theme.preview} flex items-center justify-center`}
                style={{ boxShadow: `0 12px 40px ${theme.primary}50` }}
              >
                <Sparkles size={48} className="text-white" />
              </div>
              <div className="text-center md:text-left">
                <p className="text-dark-400 text-sm mb-1">Current Theme</p>
                <h2 className="text-2xl font-bold text-white mb-2">{theme.name}</h2>
                <p className="text-dark-400">{theme.description}</p>
                
                {/* Preview buttons */}
                <div className="flex flex-wrap gap-3 mt-4 justify-center md:justify-start">
                  <button
                    className="px-6 py-2 rounded-xl font-medium text-dark-950 transition-all"
                    style={{ 
                      backgroundColor: theme.primary,
                      boxShadow: `0 4px 20px ${theme.primary}50`
                    }}
                  >
                    Primary Button
                  </button>
                  <button
                    className="px-6 py-2 rounded-xl font-medium border transition-all"
                    style={{ 
                      borderColor: `${theme.primary}50`,
                      color: theme.primary
                    }}
                  >
                    Secondary Button
                  </button>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Theme Grid */}
        <ScrollReveal delay={0.2}>
          <h3 className="text-xl font-semibold text-white mb-6">Available Themes</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {themeList.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <ThemeCard
                  theme={t}
                  isActive={currentTheme === t.id}
                  onSelect={changeTheme}
                />
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        {/* Info */}
        <ScrollReveal delay={0.3}>
          <div className="mt-12 text-center">
            <p className="text-dark-500 text-sm">
              Your theme preference is saved automatically and will persist across sessions.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}

export default Themes
