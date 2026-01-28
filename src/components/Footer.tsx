"use client";

import { motion } from "framer-motion";
import { Leaf, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Company",
      links: ["About Us", "Our Services", "Projects", "Contact"],
    },
    {
      title: "Services",
      links: [
        "Solar Installation",
        "Maintenance",
        "Energy Consulting",
        "Commercial Solutions",
      ],
    },
    {
      title: "Resources",
      links: ["Blog", "FAQ", "Guides", "Sustainability Report"],
    },
    {
      title: "Legal",
      links: ["Privacy Policy", "Terms of Service", "Licenses", "Certifications"],
    },
  ];

  const socialLinks = [
    { icon: Facebook, label: "Facebook" },
    { icon: Twitter, label: "Twitter" },
    { icon: Linkedin, label: "LinkedIn" },
    { icon: Instagram, label: "Instagram" },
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
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4 },
    },
  };

  return (
    <footer className="bg-gray-900 text-white relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-900/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-yellow-900/20 rounded-full blur-3xl -z-10" />

      {/* Main Footer Content */}
      <div className="container-custom py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Section */}
          <motion.div
            className="lg:col-span-1 space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-solar flex items-center justify-center">
                <Leaf className="text-white" size={24} />
              </div>
              <span className="text-xl font-bold">Ultra Vision</span>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed">
              Leading the renewable energy revolution with professional solar
              solutions for a sustainable future.
            </p>

            <div className="space-y-2">
              <p className="text-sm font-semibold text-yellow-400">
                Follow Us:
              </p>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={index}
                      href="#"
                      className="text-gray-400 hover:text-yellow-400 transition-colors"
                      whileHover={{ scale: 1.2, rotate: 5 }}
                      aria-label={social.label}
                    >
                      <Icon size={20} />
                    </motion.a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Footer Links */}
          <motion.div
            className="lg:col-span-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section, sectionIndex) => (
                <motion.div key={sectionIndex} variants={itemVariants}>
                  <h3 className="font-bold text-white mb-4">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <a
                          href="#"
                          className="text-gray-400 hover:text-yellow-400 transition-colors text-sm"
                        >
                          {link}
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-8" />

        {/* Bottom Section */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-center gap-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-sm">
              © {currentYear} Ultra Vision. All rights reserved. | Building a
              sustainable future together.
            </p>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-end">
            <div className="text-center">
              <p className="text-xs text-gray-500">CERTIFIED</p>
              <p className="text-sm font-bold text-yellow-400">ISO 9001</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-gray-500">ACCREDITED</p>
              <p className="text-sm font-bold text-yellow-400">
                Solar Energy International
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Accent */}
      <div className="h-1 bg-gradient-solar" />
    </footer>
  );
}
