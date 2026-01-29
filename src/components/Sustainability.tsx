"use client";

import { motion } from "framer-motion";
import { Leaf, Zap, Target, Award } from "lucide-react";

export default function Sustainability() {
  const initiatives = [
    {
      icon: Leaf,
      title: "Carbon Neutrality",
      description:
        "Our goal is to help 10,000+ homes achieve carbon neutrality by 2030 through clean solar energy.",
    },
    {
      icon: Zap,
      title: "Clean Energy Generation",
      description:
        "Every solar installation prevents thousands of tons of CO2 emissions annually.",
    },
    {
      icon: Target,
      title: "Sustainable Growth",
      description:
        "We're committed to sustainable business practices that protect the environment.",
    },
    {
      icon: Award,
      title: "Industry Leadership",
      description:
        "Recognized for our commitment to renewable energy and environmental responsibility.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="sustainability"
      className="py-20 md:py-32 bg-gradient-to-br from-white via-green-50 to-yellow-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-10 right-0 w-80 h-80 bg-green-200 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute bottom-0 left-20 w-96 h-96 bg-yellow-200 rounded-full blur-3xl opacity-40 -z-10" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
            Our <span className="text-gradient">Sustainability</span> Commitment
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Building a better future through clean energy and environmental
            responsibility
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          {/* Text Section */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl font-bold text-gray-900">
              Our Environmental Promise
            </h3>

            {/* Green Earth SVG Illustration */}
            <div className="flex justify-center my-6">
              <svg width="200" height="200" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Earth Circle */}
                <circle cx="100" cy="100" r="80" fill="#10b981" opacity="0.2"/>
                <circle cx="100" cy="100" r="70" fill="#10b981" opacity="0.3"/>
                
                {/* Continents */}
                <path d="M 70 80 Q 75 70, 85 75 T 105 80 Q 110 85, 105 90 T 85 95 Q 75 90, 70 85 Z" fill="#10b981"/>
                <path d="M 95 110 Q 100 105, 110 108 T 120 115 Q 118 120, 110 122 T 95 118 Z" fill="#10b981"/>
                
                {/* Sun rays */}
                <line x1="100" y1="10" x2="100" y2="25" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="145" y1="25" x2="135" y2="35" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="175" y1="55" x2="165" y2="60" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="190" y1="100" x2="175" y2="100" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="175" y1="145" x2="165" y2="140" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="145" y1="175" x2="135" y2="165" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="100" y1="190" x2="100" y2="175" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                <line x1="55" y1="175" x2="65" y2="165" stroke="#fcd34d" strokeWidth="3" strokeLinecap="round"/>
                
                {/* Leaves/nature elements */}
                <path d="M 90 60 Q 85 55, 90 50 Q 95 55, 90 60 Z" fill="#10b981"/>
                <path d="M 110 140 Q 105 135, 110 130 Q 115 135, 110 140 Z" fill="#10b981"/>
              </svg>
            </div>

            <p className="text-gray-600 text-lg leading-relaxed">
              At Ultra Vision, we understand that the future of our planet
              depends on the choices we make today. That's why we're deeply
              committed to providing sustainable energy solutions that reduce
              carbon emissions and protect our environment.
            </p>

            <div className="space-y-4 bg-white p-6 rounded-lg border-2 border-green-100">
              <div>
                <h4 className="font-bold text-gray-900 mb-2">
                  ✓ Clean Energy Source
                </h4>
                <p className="text-gray-600 text-sm">
                  Solar energy produces zero emissions during operation, making
                  it the cleanest renewable energy source available.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">
                  ✓ Reduced Dependence on Fossil Fuels
                </h4>
                <p className="text-gray-600 text-sm">
                  Every solar installation reduces demand for coal, natural gas,
                  and other fossil fuels that damage our climate.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-gray-900 mb-2">
                  ✓ Long-Term Sustainability
                </h4>
                <p className="text-gray-600 text-sm">
                  Solar panels last 25+ years with recyclable materials,
                  ensuring lasting environmental benefits.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            className="space-y-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {[
              { label: "Tons of CO2 Prevented", value: "500,000+" },
              { label: "Homes Powered with Clean Energy", value: "5,000+" },
              { label: "Years of Combined System Operation", value: "50,000+" },
              { label: "MWh of Clean Energy Generated", value: "125,000+" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-600 hover:shadow-lg transition-shadow"
              >
                <p className="text-gray-600 text-sm font-medium mb-2">
                  {stat.label}
                </p>
                <p className="text-3xl font-bold text-gradient">
                  {stat.value}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Initiatives Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {initiatives.map((initiative, index) => {
            const Icon = initiative.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg hover:border-green-300 transition-all border-2 border-transparent"
              >
                <motion.div
                  className="mb-4 inline-block p-4 bg-gradient-subtle rounded-full"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className="text-green-600" size={32} />
                </motion.div>

                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  {initiative.title}
                </h4>

                <p className="text-gray-600 text-sm">
                  {initiative.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call to Action */}
        <motion.div
          className="mt-16 bg-white rounded-2xl p-12 text-center shadow-lg border-2 border-green-200"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-gray-900 mb-4">
            Join the Sustainability Movement
          </h3>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Be part of the solution. Switch to solar energy and make a positive
            impact on our planet.
          </p>
          <a
            href="#contact"
            className="inline-block bg-gradient-solar text-white px-8 py-4 rounded-lg font-bold hover:shadow-xl transition-shadow"
          >
            Start Your Solar Journey Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
