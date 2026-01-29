"use client";

import { motion } from "framer-motion";
import { Globe, DollarSign, TrendingDown } from "lucide-react";

export default function WhySolarEnergy() {
  const benefits = [
    {
      icon: Globe,
      title: "Environmental Benefits",
      description:
        "Reduce your carbon footprint and help combat climate change by switching to clean, renewable energy.",
      color: "bg-green-100",
      iconColor: "text-green-600",
    },
    {
      icon: DollarSign,
      title: "Cost Savings",
      description:
        "Save up to 80% on your electricity bills and enjoy long-term financial returns on your investment.",
      color: "bg-yellow-100",
      iconColor: "text-yellow-600",
    },
    {
      icon: TrendingDown,
      title: "Long-Term Sustainability",
      description:
        "Solar panels last 25+ years with minimal maintenance, providing reliable energy for decades.",
      color: "bg-blue-100",
      iconColor: "text-blue-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  };

  return (
    <section
      id="why-solar"
      className="py-20 md:py-32 bg-gradient-to-br from-green-50 via-white to-yellow-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute top-20 right-0 w-80 h-80 bg-yellow-200 rounded-full blur-3xl opacity-40 -z-10" />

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
            Why Choose <span className="text-gradient">Solar Energy</span>?
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Discover the compelling reasons to switch to renewable energy today
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow"
              >
                {/* Icon Container */}
                <motion.div
                  className={`${benefit.color} w-16 h-16 rounded-full flex items-center justify-center mb-6`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <Icon className={`${benefit.iconColor}`} size={32} />
                </motion.div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {benefit.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>

                {/* Stats Line */}
                <motion.div
                  className="mt-6 h-1 bg-gradient-solar rounded-full"
                  initial={{ width: 0 }}
                  whileInView={{ width: "100%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          className="mt-20 bg-white rounded-2xl p-12 border-2 border-green-100"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <motion.div
                className="text-5xl font-bold text-gradient mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                80%
              </motion.div>
              <p className="text-gray-600 font-medium">Average Energy Savings</p>
            </div>
            <div>
              <motion.div
                className="text-5xl font-bold text-gradient mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                25+
              </motion.div>
              <p className="text-gray-600 font-medium">Year System Lifespan</p>
            </div>
            <div>
              <motion.div
                className="text-5xl font-bold text-gradient mb-2"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                50T
              </motion.div>
              <p className="text-gray-600 font-medium">Carbon Saved Annually</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
