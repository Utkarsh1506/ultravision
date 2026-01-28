// Configuration file for Ultra Vision website
// Update this file to customize site-wide settings

export const siteConfig = {
  // Company Information
  company: {
    name: "Ultra Vision",
    tagline: "Powering the Future with Clean Solar Energy",
    mission: "Professional solar panel installation and renewable energy solutions",
    phone: "+91 99252 09033",
    email: "jainkarthik91@gmail.com",
    address: "AT & PO, RUDARDI, DAR, SABAR KANTHA, GUJARAT - 383110",
  },

  // Navigation
  navigation: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Services", href: "#services" },
    { name: "Sustainability", href: "#sustainability" },
    { name: "Sustainability", href: "#sustainability" },
    { name: "Contact", href: "#contact" },
  ],

  // Hero Section
  hero: {
    headline: "Powering the Future with Clean Solar Energy",
    subheading:
      "Ultra Vision is your trusted partner for professional solar panel installation and renewable energy solutions. Transform your energy with sustainable, cost-effective solar power.",
    primaryCTA: "Get a Solar Quote",
    secondaryCTA: "Our Services",
    stats: [
      { label: "Years", value: "10+", description: "Industry Experience" },
      { label: "Installations", value: "5000+", description: "Installations" },
      { label: "Satisfaction", value: "99%", description: "Client Satisfaction" },
    ],
  },

  // About Section
  about: {
    title: "About Ultra Vision",
    description:
      "Ultra Vision is a leading renewable energy company dedicated to transforming how businesses and homeowners power their lives. With over a decade of experience, we've installed solar systems that have saved thousands of families and businesses millions in energy costs.",
    commitment:
      "We believe in sustainable energy solutions that benefit both our clients and the planet. Our mission is to make solar energy accessible, affordable, and reliable for everyone.",
    benefits: [
      "Trusted by thousands of homeowners and businesses",
      "Expert installation and maintenance support",
      "Commitment to long-term sustainability",
      "Cutting-edge solar technology",
    ],
  },

  // Services
  services: [
    {
      title: "Solar Panel Installation",
      description:
        "Professional installation of high-efficiency solar panels for your home or business",
    },
    {
      title: "Rooftop Solar Solutions",
      description:
        "Customized rooftop solar systems designed for maximum efficiency and durability",
    },
    {
      title: "Commercial & Industrial Solar",
      description:
        "Large-scale solar projects for businesses, factories, and commercial facilities",
    },
    {
      title: "Maintenance & Support",
      description:
        "Ongoing maintenance and technical support to ensure optimal system performance",
    },
    {
      title: "Energy Consulting",
      description:
        "Expert consultation to analyze your energy needs and recommend solutions",
    },
    {
      title: "Green Energy Audit",
      description:
        "Comprehensive energy audit to identify savings opportunities and sustainability",
    },
  ],

  // Why Solar Energy
  whySolar: {
    benefits: [
      {
        title: "Environmental Benefits",
        description:
          "Reduce your carbon footprint and help combat climate change by switching to clean, renewable energy.",
      },
      {
        title: "Cost Savings",
        description:
          "Save up to 80% on your electricity bills and enjoy long-term financial returns on your investment.",
      },
      {
        title: "Long-Term Sustainability",
        description:
          "Solar panels last 25+ years with minimal maintenance, providing reliable energy for decades.",
      },
    ],
    stats: [
      { value: "80%", label: "Average Energy Savings" },
      { value: "25+", label: "Year System Lifespan" },
      { value: "50T", label: "Carbon Saved Annually" },
    ],
  },

  // Projects
  projects: [
    {
      title: "Residential Solar Installation",
      location: "Downtown District",
      type: "Residential",
      power: "8.5 kW",
      savings: "$1,200/year",
    },
    {
      title: "Commercial Building Solar Array",
      location: "Business Hub",
      type: "Commercial",
      power: "45 kW",
      savings: "$8,500/year",
    },
    {
      title: "Industrial Factory Solar System",
      location: "Industrial Zone",
      type: "Industrial",
      power: "120 kW",
      savings: "$28,000/year",
    },
    {
      title: "School Solar Installation",
      location: "Education District",
      type: "Institutional",
      power: "25 kW",
      savings: "$4,500/year",
    },
    {
      title: "Hospital Emergency Power",
      location: "Medical Center",
      type: "Healthcare",
      power: "35 kW",
      savings: "$6,200/year",
    },
    {
      title: "Agricultural Farm System",
      location: "Rural Area",
      type: "Agricultural",
      power: "55 kW",
      savings: "$9,800/year",
    },
  ],

  // Sustainability
  sustainability: {
    promise:
      "At Ultra Vision, we understand that the future of our planet depends on the choices we make today. That's why we're deeply committed to providing sustainable energy solutions that reduce carbon emissions and protect our environment.",
    initiatives: [
      {
        title: "Carbon Neutrality",
        description:
          "Our goal is to help 10,000+ homes achieve carbon neutrality by 2030 through clean solar energy.",
      },
      {
        title: "Clean Energy Generation",
        description:
          "Every solar installation prevents thousands of tons of CO2 emissions annually.",
      },
      {
        title: "Sustainable Growth",
        description:
          "We're committed to sustainable business practices that protect the environment.",
      },
      {
        title: "Industry Leadership",
        description:
          "Recognized for our commitment to renewable energy and environmental responsibility.",
      },
    ],
    stats: [
      { label: "Tons of CO2 Prevented", value: "500,000+" },
      { label: "Homes Powered with Clean Energy", value: "5,000+" },
      { label: "Years of Combined System Operation", value: "50,000+" },
      { label: "MWh of Clean Energy Generated", value: "125,000+" },
    ],
  },

  // Contact
  contact: {
    title: "Let's Build a Sustainable Future",
    subtitle: "Contact us today for a free solar assessment and quote",
    contactInfo: [
      {
        title: "Phone",
        value: "(555) 123-4567",
        description: "Available Monday-Friday, 9AM-6PM",
      },
      {
        title: "Email",
        value: "info@ultravision.com",
        description: "We'll respond within 24 hours",
      },
      {
        title: "Office",
        value: "123 Solar Avenue, Green City",
        description: "Visit us for a consultation",
      },
    ],
    formPlaceholders: {
      name: "Your name",
      email: "your@email.com",
      phone: "(555) 123-4567",
      message: "Tell us about your energy needs...",
    },
  },

  // Footer
  footer: {
    tagline: "Building a sustainable future together.",
    socialLinks: [
      { name: "Facebook", href: "#" },
      { name: "Twitter", href: "#" },
      { name: "LinkedIn", href: "#" },
      { name: "Instagram", href: "#" },
    ],
    sections: [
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
    ],
    certifications: [
      { name: "ISO 9001", label: "CERTIFIED" },
      { name: "Solar Energy International", label: "ACCREDITED" },
    ],
  },

  // Colors
  colors: {
    solarYellow: "#fcd34d",
    cleanGreen: "#10b981",
    accentBlue: "#3b82f6",
    white: "#ffffff",
    textDark: "#1f2937",
    textLight: "#6b7280",
  },

  // SEO
  seo: {
    title: "Ultra Vision | Solar Energy Solutions",
    description:
      "Professional solar panel installation and renewable energy solutions for residential and commercial projects.",
    keywords:
      "solar panels, renewable energy, solar installation, sustainable energy",
  },
};

export default siteConfig;
