'use client'

import { motion } from 'framer-motion'
import { User, Award, Trophy, Brain } from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Brain,
      title: 'Strategic Thinking',
      description: 'Kemampuan analisis mendalam dalam setiap permainan strategi'
    },
    {
      icon: Trophy,
      title: 'Competitive Spirit',
      description: 'Semangat kompetitif yang tinggi untuk mencapai kemenangan'
    },
    {
      icon: Award,
      title: 'Achievement Hunter',
      description: 'Selalu mengejar pencapaian dan milestone baru'
    },
    {
      icon: User,
      title: 'Team Player',
      description: 'Kemampuan kolaborasi yang baik dalam tim gaming'
    }
  ]

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-accent-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-gaming font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Tentang Saya
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Seorang gaming enthusiast yang berdedikasi dengan passion mendalam 
            dalam dunia digital gaming
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="glass-effect rounded-2xl p-8">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center">
                  <User className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-gaming font-bold text-white">Patra Adittia</h3>
                  <p className="text-primary-400">Gaming Enthusiast</p>
                </div>
              </div>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                Sebagai seorang passionate gamer, saya telah mengembangkan keahlian dalam berbagai genre permainan, 
                dengan fokus khusus pada strategi gaming dan kompetisi olahraga virtual. Pengalaman saya mencakup 
                Magic Chess dengan pendekatan taktis yang mendalam, serta sepak bola virtual yang membutuhkan 
                koordinasi tim yang sempurna.
              </p>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="glass-effect rounded-lg p-4 text-center">
                  <div className="text-2xl font-gaming font-bold text-primary-400">Magic Chess</div>
                  <div className="text-sm text-gray-400">Specialist</div>
                </div>
                <div className="glass-effect rounded-lg p-4 text-center">
                  <div className="text-2xl font-gaming font-bold text-accent-400">Football</div>
                  <div className="text-sm text-gray-400">Pro Player</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05 }}
                className="glass-effect rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Gaming Philosophy */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="glass-effect rounded-2xl p-8 max-w-4xl mx-auto">
            <blockquote className="text-xl md:text-2xl text-gray-300 italic mb-6">
              "Gaming bukan hanya tentang menang atau kalah, tapi tentang strategi, 
              kolaborasi, dan terus belajar untuk menjadi lebih baik setiap harinya."
            </blockquote>
            <cite className="text-primary-400 font-semibold">- Patra Adittia</cite>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
