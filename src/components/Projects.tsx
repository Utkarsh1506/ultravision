"use client";

import { motion } from "framer-motion";
import { MapPin, Users } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "Residential Solar Installation",
      location: "Downtown District",
      type: "Residential",
      power: "8.5 kW",
      savings: "$1,200/year",
      image: "Placeholder: Home Solar",
    },
    {
      id: 2,
      title: "Commercial Building Solar Array",
      location: "Business Hub",
      type: "Commercial",
      power: "45 kW",
      savings: "$8,500/year",
      image: "Placeholder: Commercial Solar",
    },
    {
      id: 3,
      title: "Industrial Factory Solar System",
      location: "Industrial Zone",
      type: "Industrial",
      power: "120 kW",
      savings: "$28,000/year",
      image: "Placeholder: Industrial Solar",
    },
    {
      id: 4,
      title: "School Solar Installation",
      location: "Education District",
      type: "Institutional",
      power: "25 kW",
      savings: "$4,500/year",
      image: "Placeholder: School Solar",
    },
    {
      id: 5,
      title: "Hospital Emergency Power",
      location: "Medical Center",
      type: "Healthcare",
      power: "35 kW",
      savings: "$6,200/year",
      image: "Placeholder: Hospital Solar",
    },
    {
      id: 6,
      title: "Agricultural Farm System",
      location: "Rural Area",
      type: "Agricultural",
      power: "55 kW",
      savings: "$9,800/year",
      image: "Placeholder: Farm Solar",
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
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
    hover: {
      y: -8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section
      id="projects"
      className="py-20 md:py-32 bg-gradient-to-br from-white via-green-50 to-yellow-50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-green-200 rounded-full blur-3xl opacity-40 -z-10" />
      <div className="absolute top-20 left-0 w-80 h-80 bg-yellow-200 rounded-full blur-3xl opacity-40 -z-10" />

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
            Our <span className="text-gradient">Completed Projects</span>
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            🏆 Showcase of successful solar installations across residential,
            commercial, and industrial sectors
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover="hover"
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all border border-gray-100"
            >
              {/* Image Container */}
              <div className="relative h-48 bg-gradient-solar overflow-hidden">
                <motion.div
                  className="absolute inset-0 bg-gradient-solar opacity-20 group-hover:opacity-40 transition-opacity"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <p className="text-white/60 font-medium text-sm">
                    {project.image}
                  </p>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  {project.title}
                </h3>

                {/* Type Badge */}
                <div className="inline-block">
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {project.type}
                  </span>
                </div>

                {/* Project Details */}
                <div className="space-y-2 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-2 text-gray-600">
                    <MapPin size={16} className="text-green-600" />
                    <span className="text-sm">{project.location}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-gray-500 font-medium">
                        POWER CAPACITY
                      </p>
                      <p className="text-lg font-bold text-gray-900">
                        {project.power}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 font-medium">
                        ANNUAL SAVINGS
                      </p>
                      <p className="text-lg font-bold text-gradient">
                        {project.savings}
                      </p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <motion.a
                  href="#contact"
                  className="block text-center bg-green-600 text-white py-2 rounded-lg font-bold hover:bg-green-700 transition-colors"
                  whileHover={{ scale: 1.02 }}
                >
                  View Details
                </motion.a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-gray-600 mb-6 text-lg">
            Ready to start your solar journey?
          </p>
          <a
            href="#contact"
            className="inline-block bg-gradient-solar text-white px-8 py-4 rounded-lg font-bold hover:shadow-xl transition-shadow"
          >
            Get Your Free Solar Assessment
          </a>
        </motion.div>
      </div>
    </section>
  );
}
