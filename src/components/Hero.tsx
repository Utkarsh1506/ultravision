"use client";

import { motion } from "framer-motion";
import { Sun, Leaf, TrendingUp } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      id="home"
      className="pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-yellow-50 via-white to-green-50 relative overflow-hidden min-h-screen flex items-center"
    >
      {/* Background decorative elements */}
      <div className="absolute top-10 right-0 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute -bottom-10 left-0 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-200 rounded-full blur-3xl opacity-30 -z-10" />

      <div className="container-custom w-full">
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Text Content */}
          <motion.div variants={itemVariants} className="space-y-8">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 leading-tight">
              Powering the Future with
              <span className="text-gradient block mt-2">Clean Solar Energy</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-xl leading-relaxed">
              Ultra Vision is your trusted partner for professional solar panel
              installation and renewable energy solutions. Transform your energy
              with sustainable, cost-effective solar power.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6">
              <a
                href="#contact"
                className="bg-gradient-to-r from-yellow-400 via-orange-500 to-green-500 text-white px-10 py-5 rounded-2xl font-bold hover:shadow-2xl transition-all hover:scale-110 text-center text-lg shadow-xl hover:from-yellow-500 hover:via-orange-600 hover:to-green-600"
              >
                🌞 Get a Solar Quote
              </a>
              <a
                href="#services"
                className="border-3 border-green-600 bg-white text-green-600 px-10 py-5 rounded-2xl font-bold hover:bg-gradient-to-r hover:from-green-500 hover:to-green-600 hover:text-white transition-all text-center text-lg hover:shadow-xl shadow-md"
              >
                🔋 Our Services
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t-2 border-gray-200 mt-8">
              <div className="flex gap-3 items-start">
                <Sun className="text-yellow-500 mt-1 flex-shrink-0" size={28} />
                <div>
                  <p className="font-bold text-gray-900 text-lg">10+ Years</p>
                  <p className="text-sm text-gray-600">Industry Experience</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Leaf className="text-green-600 mt-1 flex-shrink-0" size={28} />
                <div>
                  <p className="font-bold text-gray-900 text-lg">5000+</p>
                  <p className="text-sm text-gray-600">Installations</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <TrendingUp
                  className="text-blue-500 mt-1 flex-shrink-0"
                  size={28}
                />
                <div>
                  <p className="font-bold text-gray-900 text-lg">99%</p>
                  <p className="text-sm text-gray-600">Client Satisfaction</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Visual Section */}
          <motion.div variants={itemVariants} className="relative">
            <div className="relative h-96 md:h-full min-h-[500px]">
              {/* Animated Sun */}
              <motion.div
                className="absolute top-10 right-10 w-24 h-24 bg-gradient-to-br from-yellow-300 via-yellow-400 to-orange-500 rounded-full shadow-2xl"
                animate={{
                  scale: [1, 1.1, 1],
                  boxShadow: [
                    "0 0 40px rgba(251, 191, 36, 0.5)",
                    "0 0 60px rgba(251, 191, 36, 0.8)",
                    "0 0 40px rgba(251, 191, 36, 0.5)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="absolute inset-0 flex items-center justify-center text-4xl">
                  ☀️
                </div>
              </motion.div>

              {/* Animated Green Circles */}
              <motion.div
                className="absolute bottom-10 left-10 w-20 h-20 bg-gradient-to-br from-green-400 to-green-600 rounded-full opacity-40"
                animate={{
                  y: [0, -15, 0],
                  scale: [1, 1.2, 1],
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />

              {/* Enhanced Solar Panel Grid */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Main Solar Panel */}
                  <div className="w-80 h-80 bg-gradient-to-br from-slate-700 to-slate-900 rounded-2xl shadow-2xl p-6 border-4 border-yellow-400">
                    <div className="grid grid-cols-3 gap-3 h-full">
                      {[...Array(9)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="bg-gradient-to-br from-blue-900 via-blue-800 to-slate-800 rounded-lg relative overflow-hidden border border-blue-700"
                          animate={{
                            boxShadow: [
                              "inset 0 0 20px rgba(59, 130, 246, 0.3)",
                              "inset 0 0 30px rgba(59, 130, 246, 0.6)",
                              "inset 0 0 20px rgba(59, 130, 246, 0.3)",
                            ],
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            delay: i * 0.1,
                          }}
                        >
                          {/* Grid lines for realistic solar cell look */}
                          <div className="absolute inset-0 grid grid-cols-2 gap-px">
                            <div className="bg-blue-400 opacity-10"></div>
                            <div className="bg-blue-400 opacity-10"></div>
                            <div className="bg-blue-400 opacity-10"></div>
                            <div className="bg-blue-400 opacity-10"></div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                  
                  {/* Energy Flow Particles */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={`particle-${i}`}
                      className="absolute top-0 left-1/2 w-3 h-3 bg-yellow-400 rounded-full"
                      animate={{
                        y: [0, -100],
                        opacity: [1, 0],
                        scale: [1, 0.5],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: i * 0.7,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
