"use client";
import { Navigation } from "../components/nav";
import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Residential", "Commercial", "Hospitality", "Renovation", "Entertainment", "Healthcare"];

const projects = [
  // Residential
  {
    title: "Orris Infrastructure - Tower 3P-1001",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Premium residential interior design for Orris Infrastructure",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  },
  {
    title: "Orris Infrastructure - 3P-1102",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Luxury apartment interior at Orris Infrastructure",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  },
  {
    title: "Orris Infrastructure - 4E-2001",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Contemporary residential interior design at Orris Infrastructure",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
  },
  {
    title: "Orris Infrastructure - 4B-9001",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Modern living space design at Orris Infrastructure",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
  },
  {
    title: "Orris Infrastructure - 4C-3001",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Elegant apartment interior at Orris Infrastructure",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
  },
  {
    title: "Orris Infrastructure - 3K-901",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Sophisticated residential design at Orris Infrastructure",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  },
  {
    title: "Palam Vihar",
    category: "Residential",
    location: "Gurgaon, India",
    year: "",
    description: "Residential interior design project in Palam Vihar",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
  },
  // Commercial
  {
    title: "Bentex Office",
    category: "Commercial",
    location: "Gurgaon, India",
    year: "",
    description: "Corporate office interior design for Bentex",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
  },
  {
    title: "Rozana Mart",
    category: "Commercial",
    location: "India",
    year: "",
    description: "Commercial retail mart interior design for Rozana",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
  },
  {
    title: "Godrej GCRG Office",
    category: "Commercial",
    location: "India",
    year: "",
    description: "Office interior design for Godrej GCRG",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
  },
  {
    title: "Book Shop",
    category: "Commercial",
    location: "India",
    year: "",
    description: "Retail book shop interior design",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
  },
  // Hospitality
  {
    title: "Neemrana Hotel",
    category: "Hospitality",
    location: "India",
    year: "",
    description: "Hotel interior design for Neemrana",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
  },
  {
    title: "Cafe",
    category: "Hospitality",
    location: "India",
    year: "",
    description: "Cafe interior design and fit-out",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
  },
  // Renovation
  {
    title: "Zythos Loft Bar and Brew",
    category: "Renovation",
    location: "India",
    year: "",
    description: "Complete renovation of Zythos Loft Bar and Brew",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80",
  },
  // Entertainment
  {
    title: "Blast - Sec 83 Entertainland Mall",
    category: "Entertainment",
    location: "Gurgaon, India",
    year: "",
    description: "Entertainment zone interior at Sector 83 Entertainland Mall",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&q=80",
  },
  {
    title: "Blast (JMD) - Sec 67",
    category: "Entertainment",
    location: "Gurgaon, India",
    year: "",
    description: "Entertainment venue interior design at JMD, Sector 67",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&q=80",
  },
  // Healthcare
  {
    title: "Apollo Hospital - Sector 28",
    category: "Healthcare",
    location: "Gurgaon, India",
    year: "",
    description: "Institutional building interior design for Apollo Hospital, Sector 28",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1200&q=80",
  },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-white dark:bg-black min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-gray-50 to-white dark:from-black dark:to-zinc-900">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6">
              Our Projects
            </h1>
            <p className="text-xl text-gray-600 dark:text-zinc-400 leading-relaxed">
              Explore our portfolio of exceptional designs and successful project deliveries across residential, commercial, and hospitality sectors
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 px-6 bg-white dark:bg-zinc-900 sticky top-0 z-40 backdrop-blur-lg bg-white/80 dark:bg-zinc-900/80 border-b border-gray-200 dark:border-zinc-800">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                aria-pressed={selectedCategory === category}
                className={`min-h-[44px] px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-gray-900 dark:bg-white text-white dark:text-black"
                    : "bg-gray-100 dark:bg-white/10 text-gray-700 dark:text-white hover:bg-gray-200 dark:hover:bg-white/20"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-zinc-900">
        <div className="container mx-auto">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 hover:border-gray-300 dark:hover:border-zinc-500 transition-all duration-500 shadow-sm dark:shadow-none"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent dark:from-zinc-900 dark:via-zinc-900/50" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 dark:bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-gray-900 dark:text-black">
                    {project.category}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-gray-700 dark:group-hover:text-zinc-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-zinc-400 text-sm mb-3">
                    {project.location} • {project.year}
                  </p>
                  <p className="text-gray-700 dark:text-zinc-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-600 dark:text-zinc-400 text-xl">No projects found in this category</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50 dark:from-zinc-900 dark:to-black">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { number: "500+", label: "Projects Completed" },
              { number: "50+", label: "Ongoing Projects" },
              { number: "15+", label: "Years of Excellence" },
              { number: "98%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 dark:text-zinc-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-white dark:bg-black">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl text-gray-600 dark:text-zinc-400 mb-8">
              Let's discuss your project and bring your vision to life
            </p>
            <a
              href="/contact/"
              className="inline-block px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-zinc-200 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

