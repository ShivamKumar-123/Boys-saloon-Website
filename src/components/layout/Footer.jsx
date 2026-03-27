/**
 * Footer Component
 * 
 * Luxury footer with:
 * - Brand info
 * - Quick links
 * - Contact information
 * - Social media links
 * - Newsletter signup
 */

import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { 
  Scissors, 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Instagram,
  Facebook,
  Twitter,
  Youtube
} from 'lucide-react'
import Button from '../common/Button'
import Input from '../common/Input'

// Footer links
const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'Services' },
  { path: '/barbers', label: 'Our Barbers' },
  { path: '/hair-preview', label: '3D Preview' },
  { path: '/booking', label: 'Book Appointment' },
]

const serviceLinks = [
  { label: 'Classic Haircut' },
  { label: 'Beard Styling' },
  { label: 'Hair Coloring' },
  { label: 'Premium Grooming' },
  { label: 'Fade Haircut' },
]

const socialLinks = [
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Youtube, href: '#', label: 'Youtube' },
]

/**
 * Footer Component
 */
const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-dark-950 border-t border-white/10">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-900/50 to-transparent pointer-events-none" />

      <div className="relative container mx-auto px-4 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-3 mb-6">
              <motion.div
                className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center shadow-neon"
                whileHover={{ scale: 1.1 }}
              >
                <Scissors className="w-6 h-6 text-dark-950" />
              </motion.div>
              <span className="text-2xl font-display font-bold text-white">
                Elite<span className="text-primary-500">Cuts</span>
              </span>
            </Link>
            <p className="text-dark-400 mb-6 leading-relaxed">
              Experience premium grooming services with our expert barbers. 
              Where tradition meets modern style.
            </p>
            {/* Social Links */}
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-dark-400 hover:text-primary-400 hover:border-primary-500/50 transition-colors"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-dark-400 hover:text-primary-400 transition-colors inline-flex items-center gap-2 group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500/50 group-hover:bg-primary-500 transition-colors" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Our Services</h3>
            <ul className="space-y-3">
              {serviceLinks.map((service, index) => (
                <li key={index}>
                  <span className="text-dark-400 inline-flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-500/50" />
                    {service.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-dark-400">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span>123 Luxury Avenue, Suite 100<br />New York, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-dark-400">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-dark-400">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <span>info@elitecuts.com</span>
              </li>
              <li className="flex items-start gap-3 text-dark-400">
                <Clock className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span>Mon - Sat: 9AM - 8PM<br />Sunday: 10AM - 6PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="glass-card p-8 mb-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-dark-400">
                Get exclusive offers, grooming tips, and updates delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-glass min-w-[280px]"
              />
              <Button variant="primary">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 border-t border-white/10">
          <p className="text-dark-500 text-sm">
            © {currentYear} EliteCuts. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <a href="#" className="text-dark-500 hover:text-primary-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-dark-500 hover:text-primary-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-dark-500 hover:text-primary-400 transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
