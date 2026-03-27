/**
 * Home Page
 * 
 * Landing page with:
 * - Animated hero section
 * - Services overview
 * - Barbers showcase
 * - 3D preview teaser
 * - Customer reviews
 * - Booking CTA
 */

import React, { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  Scissors, 
  Star, 
  Clock, 
  Award, 
  ArrowRight,
  Play,
  Quote,
  Sparkles
} from 'lucide-react'
import Button from '../components/common/Button'
import ServiceCard from '../components/salon/ServiceCard'
import BarberCard from '../components/salon/BarberCard'
import ScrollReveal, { ScrollRevealGroup } from '../components/animations/ScrollReveal'
import { FloatingDecorations } from '../components/animations/FloatingGlassCards'
import useBookings from '../hooks/useBookings'

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger)

// Customer reviews data
const REVIEWS = [
  {
    id: 1,
    name: 'Alex Thompson',
    rating: 5,
    text: 'Best barbershop experience ever! The attention to detail is incredible.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100',
  },
  {
    id: 2,
    name: 'Michael Chen',
    rating: 5,
    text: 'The 3D preview feature helped me choose the perfect hairstyle. Amazing!',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100',
  },
  {
    id: 3,
    name: 'David Williams',
    rating: 5,
    text: 'Premium service, skilled barbers, and a luxurious atmosphere.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100',
  },
]

// Stats data
const STATS = [
  { value: '10K+', label: 'Happy Clients' },
  { value: '15+', label: 'Expert Barbers' },
  { value: '8', label: 'Years Experience' },
  { value: '4.9', label: 'Average Rating' },
]

/**
 * Home Page Component
 */
const Home = () => {
  const heroRef = useRef(null)
  const navigate = useNavigate()
  const { services, barbers, updateCurrentBooking } = useBookings()

  // Handle booking from service card
  const handleBookService = (service) => {
    updateCurrentBooking({ service })
    navigate('/booking')
  }

  // Handle booking from barber card
  const handleBookBarber = (barber) => {
    updateCurrentBooking({ barber })
    navigate('/booking')
  }

  // GSAP hero animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate hero elements
      gsap.from('.hero-title', {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
      })
      gsap.from('.hero-subtitle', {
        y: 50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out',
      })
      gsap.from('.hero-cta', {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.6,
        ease: 'power3.out',
      })
    }, heroRef)

    return () => ctx.revert()
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Background */}
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url(https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=1920)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark-950/80 via-dark-950/70 to-dark-950" />
        </div>

        {/* Floating decorations */}
        <FloatingDecorations />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-500/10 border border-primary-500/30 mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles size={16} className="text-primary-400" />
            <span className="text-sm text-primary-400">Premium Grooming Experience</span>
          </motion.div>

          <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6">
            Elevate Your
            <span className="block gradient-text">Style</span>
          </h1>

          <p className="hero-subtitle text-xl md:text-2xl text-dark-300 max-w-2xl mx-auto mb-10">
            Experience luxury grooming with expert barbers, cutting-edge techniques, 
            and a 3D hairstyle preview system.
          </p>

          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button variant="primary" size="lg" to="/booking" icon={<Scissors size={20} />}>
              Book Appointment
            </Button>
            <Button variant="ghost" size="lg" to="/hair-preview" icon={<Play size={20} />}>
              Try 3D Preview
            </Button>
          </div>

          {/* Stats */}
          <motion.div 
            className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {STATS.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary-400 mb-1">
                  {stat.value}
                </div>
                <div className="text-dark-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
            <motion.div 
              className="w-1.5 h-1.5 rounded-full bg-primary-500"
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
                Our Services
              </span>
              <h2 className="section-heading mt-2">Premium Grooming Services</h2>
              <p className="section-subheading mx-auto">
                From classic cuts to modern styles, our expert barbers deliver perfection every time.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.slice(0, 6).map((service, index) => (
              <ScrollReveal key={service.id} delay={index * 0.1}>
                <ServiceCard 
                  service={service} 
                  featured={index === 0}
                  onBook={handleBookService}
                />
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="secondary" to="/services" icon={<ArrowRight size={18} />}>
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* 3D Preview Teaser */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-primary-600/5" />
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
                  Revolutionary Feature
                </span>
                <h2 className="section-heading mt-2">
                  3D Hairstyle Preview
                </h2>
                <p className="text-dark-400 mb-6">
                  Not sure which style suits you? Our cutting-edge 3D preview system lets you 
                  visualize different hairstyles before you commit. Rotate, zoom, and explore 
                  various looks in real-time.
                </p>
                <ul className="space-y-3 mb-8">
                  {[
                    'Interactive 3D head model',
                    'Multiple hairstyle options',
                    'AI-powered recommendations',
                    'Real-time visualization',
                  ].map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-dark-300">
                      <div className="w-5 h-5 rounded-full bg-primary-500/20 flex items-center justify-center">
                        <div className="w-2 h-2 rounded-full bg-primary-500" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant="primary" to="/hair-preview" icon={<Sparkles size={18} />}>
                  Try 3D Preview Now
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-dark-800 to-dark-900 overflow-hidden border border-white/10">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      className="w-48 h-48 rounded-full bg-gradient-to-br from-primary-400/20 to-primary-600/20 flex items-center justify-center"
                      animate={{ 
                        scale: [1, 1.1, 1],
                        rotate: [0, 180, 360],
                      }}
                      transition={{ 
                        duration: 20, 
                        repeat: Infinity,
                        ease: 'linear'
                      }}
                    >
                      <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary-500/30 to-primary-600/30" />
                    </motion.div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Link to="/hair-preview">
                      <motion.div
                        className="w-20 h-20 rounded-full bg-primary-500 flex items-center justify-center cursor-pointer shadow-neon-lg"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Play size={32} className="text-dark-950 ml-1" />
                      </motion.div>
                    </Link>
                  </div>
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary-500/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary-600/10 rounded-full blur-2xl" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Barbers Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
                Meet The Team
              </span>
              <h2 className="section-heading mt-2">Expert Barbers</h2>
              <p className="section-subheading mx-auto">
                Our skilled professionals bring years of experience and passion to every cut.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {barbers.map((barber, index) => (
              <ScrollReveal key={barber.id} delay={index * 0.1}>
                <BarberCard 
                  barber={barber}
                  onBook={handleBookBarber}
                  onViewProfile={() => navigate('/barbers')}
                />
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="secondary" to="/barbers" icon={<ArrowRight size={18} />}>
              View All Barbers
            </Button>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary-500/5 to-transparent" />
        
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-primary-500 text-sm font-semibold uppercase tracking-wider">
                Testimonials
              </span>
              <h2 className="section-heading mt-2">What Our Clients Say</h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, index) => (
              <ScrollReveal key={review.id} delay={index * 0.15}>
                <motion.div 
                  className="glass-card p-6 relative"
                  whileHover={{ y: -5 }}
                >
                  <Quote size={32} className="text-primary-500/20 absolute top-4 right-4" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} className="text-primary-500 fill-primary-500" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="text-dark-300 mb-6">"{review.text}"</p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <img 
                      src={review.image} 
                      alt={review.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-medium text-white">{review.name}</h4>
                      <p className="text-sm text-dark-500">Verified Client</p>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <ScrollReveal>
            <div className="glass-card p-12 md:p-16 text-center relative overflow-hidden">
              {/* Background decoration */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-transparent to-primary-600/10" />
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary-500/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-primary-600/20 rounded-full blur-3xl" />

              <div className="relative z-10">
                <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">
                  Ready for a Fresh Look?
                </h2>
                <p className="text-dark-400 text-lg max-w-2xl mx-auto mb-8">
                  Book your appointment today and experience the EliteCuts difference. 
                  Premium service, expert barbers, unforgettable results.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <Button variant="primary" size="lg" to="/booking" icon={<Scissors size={20} />}>
                    Book Now
                  </Button>
                  <Button variant="ghost" size="lg" to="/services">
                    Explore Services
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}

export default Home
