'use client'

import { motion } from 'framer-motion'
import { Gamepad2, Zap, Target } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-transparent to-accent-900/20"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 animate-float">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 border-2 border-primary-500/30 rounded-full flex items-center justify-center"
        >
          <Gamepad2 className="h-8 w-8 text-primary-400" />
        </motion.div>
      </div>
      
      <div className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-2 border-accent-500/30 rounded-full flex items-center justify-center"
        >
          <Zap className="h-6 w-6 text-accent-400" />
        </motion.div>
      </div>
      
      <div className="absolute bottom-32 left-1/4 animate-float" style={{ animationDelay: '4s' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-20 h-20 border-2 border-primary-400/20 rounded-full flex items-center justify-center"
        >
          <Target className="h-10 w-10 text-primary-300" />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          {/* Main Title */}
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-gaming font-bold"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400 text-glow">
                Patra Adittia
              </span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-gray-300 font-light"
            >
              Gaming Enthusiast & Digital Creator
            </motion.p>
          </div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <p className="text-lg md:text-xl text-gray-400 leading-relaxed">
              Selamat datang di dunia gaming saya! Seorang passionate gamer yang mencintai 
              strategi dalam Magic Chess dan semangat kompetitif dalam sepak bola virtual.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary text-lg px-8 py-4"
            >
              Jelajahi Portfolio
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-secondary text-lg px-8 py-4"
            >
              Lihat Gameplay
            </motion.button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 max-w-4xl mx-auto"
          >
            <div className="glass-effect rounded-xl p-6">
              <div className="text-3xl font-gaming font-bold text-primary-400 mb-2">500+</div>
              <div className="text-gray-400">Games Played</div>
            </div>
            
            <div className="glass-effect rounded-xl p-6">
              <div className="text-3xl font-gaming font-bold text-accent-400 mb-2">95%</div>
              <div className="text-gray-400">Win Rate</div>
            </div>
            
            <div className="glass-effect rounded-xl p-6">
              <div className="text-3xl font-gaming font-bold text-primary-400 mb-2">2+</div>
              <div className="text-gray-400">Years Experience</div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-white/50 rounded-full mt-2"
          />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero
