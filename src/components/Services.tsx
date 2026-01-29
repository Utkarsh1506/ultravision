"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Home,
  Building2,
  Wrench,
  BarChart3,
  Leaf,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Zap,
      title: "Solar Panel Installation",
      description:
        "Professional installation of high-efficiency solar panels for your home or business",
    },
    {
      icon: Home,
      title: "Rooftop Solar Solutions",
      description:
        "Customized rooftop solar systems designed for maximum efficiency and durability",
    },
    {
      icon: Building2,
      title: "Commercial & Industrial Solar",
      description:
        "Large-scale solar projects for businesses, factories, and commercial facilities",
    },
    {
      icon: Wrench,
      title: "Maintenance & Support",
      description:
        "Ongoing maintenance and technical support to ensure optimal system performance",
    },
    {
      icon: BarChart3,
      title: "Energy Consulting",
      description:
        "Expert consultation to analyze your energy needs and recommend solutions",
    },
    {
      icon: Leaf,
      title: "Green Energy Audit",
      description:
        "Comprehensive energy audit to identify savings opportunities and sustainability",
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
    hover: {
      y: -10,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section
      id="services"
      className="py-20 md:py-32 bg-gradient-to-br from-white via-yellow-50 to-green-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-yellow-200 rounded-full blur-3xl opacity-30 -z-10" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-green-200 rounded-full blur-3xl opacity-30 -z-10" />
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-yellow-100 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          className="text-center mb-16 space-y-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Our Services
          </h2>
          
          {/* House with Solar Panels Illustration */}
          <div className="flex justify-center my-8">
            <svg width="180" height="140" viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* House */}
              <rect x="40" y="60" width="100" height="70" fill="#e5e7eb" stroke="#1f2937" strokeWidth="2"/>
              <polygon points="90,20 30,60 150,60" fill="#3b82f6" stroke="#1f2937" strokeWidth="2"/>
              
              {/* Windows */}
              <rect x="55" y="75" width="20" height="20" fill="#dbeafe" stroke="#1f2937" strokeWidth="1"/>
              <rect x="105" y="75" width="20" height="20" fill="#dbeafe" stroke="#1f2937" strokeWidth="1"/>
              <line x1="65" y1="75" x2="65" y2="95" stroke="#1f2937" strokeWidth="1"/>
              <line x1="55" y1="85" x2="75" y2="85" stroke="#1f2937" strokeWidth="1"/>
              <line x1="115" y1="75" x2="115" y2="95" stroke="#1f2937" strokeWidth="1"/>
              <line x1="105" y1="85" x2="125" y2="85" stroke="#1f2937" strokeWidth="1"/>
              
              {/* Door */}
              <rect x="80" y="100" width="20" height="30" fill="#8b5cf6" stroke="#1f2937" strokeWidth="1"/>
              <circle cx="95" cy="115" r="1.5" fill="#1f2937"/>
              
              {/* Solar Panels on Roof */}
              <rect x="50" y="35" width="80" height="30" fill="#fcd34d" stroke="#10b981" strokeWidth="2" rx="2"/>
              <line x1="50" y1="50" x2="130" y2="50" stroke="#10b981" strokeWidth="1"/>
              <line x1="70" y1="35" x2="70" y2="65" stroke="#10b981" strokeWidth="1"/>
              <line x1="90" y1="35" x2="90" y2="65" stroke="#10b981" strokeWidth="1"/>
              <line x1="110" y1="35" x2="110" y2="65" stroke="#10b981" strokeWidth="1"/>
              
              {/* Sun */}
              <circle cx="150" cy="30" r="12" fill="#fbbf24"/>
              <line x1="150" y1="15" x2="150" y2="10" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
              <line x1="165" y1="30" x2="170" y2="30" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
              <line x1="161" y1="18" x2="165" y2="14" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
              <line x1="161" y1="42" x2="165" y2="46" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solar and renewable energy solutions tailored to your
            needs
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover="hover"
                className="group bg-white border-2 border-gray-100 rounded-xl p-8 hover:border-green-300 hover:shadow-xl transition-all cursor-pointer"
              >
                {/* Icon */}
                <motion.div className="mb-6 inline-block p-4 bg-gradient-subtle rounded-lg group-hover:bg-gradient-solar transition-all">
                  <Icon className="text-green-600 group-hover:text-white transition-colors" size={32} />
                </motion.div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>

                {/* CTA Arrow */}
                <div className="mt-6 inline-flex items-center text-green-600 font-bold group-hover:gap-2 transition-all">
                  <span>Learn more</span>
                  <span className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
