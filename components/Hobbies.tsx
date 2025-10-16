'use client'

import { motion } from 'framer-motion'
import { Gamepad2, Crown, Zap, Target, Users, TrendingUp, Trophy, Award } from 'lucide-react'

const Hobbies = () => {
  const hobbies = [
    {
      icon: Crown,
      title: 'Magic Chess',
      description: 'Permainan strategi yang membutuhkan pemikiran mendalam dan prediksi lawan',
      features: ['Strategic Planning', 'Resource Management', 'Predictive Analysis'],
      color: 'from-purple-500 to-pink-500',
      stats: { games: '200+', winRate: '87%', rank: 'Master' }
    },
    {
      icon: Gamepad2,
      title: 'Sepak Bola Virtual',
      description: 'Simulasi sepak bola yang membutuhkan koordinasi tim dan refleks cepat',
      features: ['Team Coordination', 'Quick Reflexes', 'Tactical Awareness'],
      color: 'from-green-500 to-blue-500',
      stats: { games: '150+', winRate: '92%', rank: 'Champion' }
    },
    {
      icon: Zap,
      title: 'Action Games',
      description: 'Permainan aksi yang menguji kecepatan reaksi dan kemampuan multitasking',
      features: ['Fast Reflexes', 'Multitasking', 'Precision Control'],
      color: 'from-yellow-500 to-orange-500',
      stats: { games: '300+', winRate: '85%', rank: 'Expert' }
    }
  ]

  const achievements = [
    { icon: Trophy, title: 'Tournament Winner', description: 'Juara Magic Chess Regional 2023' },
    { icon: Award, title: 'MVP Player', description: 'Most Valuable Player Football League' },
    { icon: Target, title: 'Achievement Hunter', description: '100% Completion Rate' },
    { icon: Users, title: 'Team Leader', description: 'Leading 5+ Gaming Teams' },
    { icon: TrendingUp, title: 'Rising Star', description: 'Fastest Growing Player' },
    { icon: Zap, title: 'Speed Runner', description: 'Record Holder Speed Run' }
  ]

  return (
    <section id="hobbies" className="py-20 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-0 w-72 h-72 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full filter blur-3xl"></div>
        <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-gradient-to-r from-green-500 to-blue-500 rounded-full filter blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-gaming font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Hobi Gaming
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Eksplorasi berbagai genre permainan dengan dedikasi dan passion yang mendalam
          </p>
        </motion.div>

        {/* Main Hobbies */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {hobbies.map((hobby, index) => (
            <motion.div
              key={hobby.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
              className="glass-effect rounded-2xl p-8 hover:bg-white/10 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`w-16 h-16 bg-gradient-to-r ${hobby.color} rounded-xl flex items-center justify-center mb-6`}>
                <hobby.icon className="h-8 w-8 text-white" />
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-gaming font-bold text-white mb-4">{hobby.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{hobby.description}</p>

              {/* Features */}
              <div className="space-y-2 mb-6">
                {hobby.features.map((feature, featureIndex) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: featureIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-2"
                  >
                    <div className="w-2 h-2 bg-primary-400 rounded-full"></div>
                    <span className="text-sm text-gray-300">{feature}</span>
                  </motion.div>
                ))}
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10">
                <div className="text-center">
                  <div className="text-lg font-gaming font-bold text-primary-400">{hobby.stats.games}</div>
                  <div className="text-xs text-gray-400">Games</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-gaming font-bold text-accent-400">{hobby.stats.winRate}</div>
                  <div className="text-xs text-gray-400">Win Rate</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-gaming font-bold text-white">{hobby.stats.rank}</div>
                  <div className="text-xs text-gray-400">Rank</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Achievements Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h3 className="text-3xl font-gaming font-bold text-white mb-4">Pencapaian & Prestasi</h3>
          <p className="text-gray-400">Bukti dedikasi dan keahlian dalam dunia gaming</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.title}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
              className="glass-effect rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-accent-500 rounded-lg flex items-center justify-center mb-4">
                <achievement.icon className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-lg font-semibold text-white mb-2">{achievement.title}</h4>
              <p className="text-gray-400 text-sm">{achievement.description}</p>
            </motion.div>
          ))}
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
            <h3 className="text-2xl font-gaming font-bold text-white mb-6">Filosofi Gaming</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div>
                <h4 className="text-lg font-semibold text-primary-400 mb-3">Magic Chess</h4>
                <p className="text-gray-400 leading-relaxed">
                  Setiap langkah adalah perhitungan matang. Dalam Magic Chess, saya belajar bahwa 
                  kesabaran dan strategi jangka panjang lebih penting daripada kemenangan cepat.
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-accent-400 mb-3">Sepak Bola Virtual</h4>
                <p className="text-gray-400 leading-relaxed">
                  Koordinasi tim dan komunikasi adalah kunci. Setiap passing, setiap strategi 
                  harus disesuaikan dengan dinamika permainan yang berubah setiap saat.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hobbies
