"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function About() {
  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  const benefits = [
    "Trusted by thousands of homeowners and businesses",
    "Expert installation and maintenance support",
    "Commitment to long-term sustainability",
    "Cutting-edge solar technology",
  ];

  return (
    <section
      id="about"
      className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-yellow-50 to-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute -right-32 top-32 w-64 h-64 bg-green-200 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute -left-32 bottom-32 w-64 h-64 bg-yellow-200 rounded-full blur-3xl opacity-40 -z-10" />

      <div className="container-custom">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2,
              },
            },
          }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center"
        >
          {/* Image Section */}
          <motion.div variants={fadeInVariants} className="relative h-96 md:h-[500px]">
            <div className="absolute inset-0 bg-gradient-solar rounded-3xl opacity-10" />
            <div className="absolute inset-0 bg-white rounded-3xl shadow-2xl p-8 flex flex-col justify-center items-center border-4 border-green-200">
              <div className="text-center space-y-6">
                {/* Solar Panel SVG Icon */}
                <div className="flex justify-center mb-6">
                  <svg width="140" height="140" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="10" y="20" width="100" height="80" fill="#fcd34d" stroke="#10b981" strokeWidth="3" rx="4"/>
                    <line x1="60" y1="20" x2="60" y2="100" stroke="#10b981" strokeWidth="2"/>
                    <line x1="10" y1="60" x2="110" y2="60" stroke="#10b981" strokeWidth="2"/>
                    <circle cx="35" cy="40" r="3" fill="#10b981"/>
                    <circle cx="85" cy="40" r="3" fill="#10b981"/>
                    <circle cx="35" cy="80" r="3" fill="#10b981"/>
                    <circle cx="85" cy="80" r="3" fill="#10b981"/>
                    <path d="M 60 10 L 65 20 L 55 20 Z" fill="#fbbf24"/>
                  </svg>
                </div>
                <div className="text-7xl md:text-8xl font-bold text-gradient">10+</div>
                <p className="text-2xl font-semibold text-gray-800">Years of Excellence</p>
                <p className="text-gray-600 text-lg px-4">
                  Delivering reliable solar solutions across the region
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div variants={fadeInVariants} className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                About Ultra Vision
              </h2>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                Ultra Vision is a leading renewable energy company dedicated to
                transforming how businesses and homeowners power their lives.
                With over a decade of experience, we've installed solar systems
                that have saved thousands of families and businesses millions in
                energy costs.
              </p>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900">
                Our Commitment
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                We believe in sustainable energy solutions that benefit both our
                clients and the planet. Our mission is to make solar energy
                accessible, affordable, and reliable for everyone.
              </p>
            </div>

            {/* Benefits List */}
            <div className="space-y-4 pt-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  className="flex gap-3 items-start group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" size={26} />
                  <span className="text-gray-700 font-medium text-lg">{benefit}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="pt-6"
            >
              <a
                href="#contact"
                className="inline-block bg-gradient-to-r from-yellow-400 via-orange-500 to-green-500 text-white px-10 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all shadow-lg hover:from-yellow-500 hover:via-orange-600 hover:to-green-600"
              >
                💡 Learn More About Us
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
