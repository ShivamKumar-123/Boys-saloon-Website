/**
 * Hair Preview Page
 * 
 * 3D hairstyle preview with:
 * - Interactive 3D viewer
 * - Style selector
 * - AI recommendations
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Scissors } from 'lucide-react'
import HairStyle3DViewer from '../components/preview/HairStyle3DViewer'
import HairStyleSelector from '../components/preview/HairStyleSelector'
import ScrollReveal from '../components/animations/ScrollReveal'
import Button from '../components/common/Button'

/**
 * Hair Preview Page Component
 */
const HairPreview = () => {
  const [selectedStyle, setSelectedStyle] = useState('fade')

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
              Interactive Preview
            </span>
            <h1 className="section-heading mt-2">3D Hairstyle Preview</h1>
            <p className="section-subheading mx-auto">
              Visualize different hairstyles before your appointment. Rotate, zoom, and explore.
            </p>
          </div>
        </ScrollReveal>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* 3D Viewer */}
          <ScrollReveal direction="left">
            <div className="glass-card p-4">
              <HairStyle3DViewer 
                selectedStyle={selectedStyle}
                onStyleChange={setSelectedStyle}
              />
            </div>
          </ScrollReveal>

          {/* Style Selector */}
          <ScrollReveal direction="right">
            <div className="glass-card p-6">
              <HairStyleSelector
                selectedStyle={selectedStyle}
                onStyleSelect={setSelectedStyle}
              />
            </div>
          </ScrollReveal>
        </div>

        {/* CTA */}
        <ScrollReveal>
          <div className="mt-12 text-center">
            <div className="glass-card p-8 inline-block">
              <h3 className="text-xl font-semibold text-white mb-2">
                Found your perfect style?
              </h3>
              <p className="text-dark-400 mb-4">
                Book an appointment with one of our expert barbers
              </p>
              <Button variant="primary" to="/booking" icon={<Scissors size={18} />}>
                Book Appointment
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  )
}

export default HairPreview
