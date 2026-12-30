"use client";
import { Chrome, Mail, PhoneCall, Clock, Send } from "lucide-react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import { motion } from "framer-motion";
import { useState } from "react";

const contactInfo = [
  {
    icon: <PhoneCall size={24} />,
    title: "Phone",
    details: ["+91-9999-207-909"],
    href: "tel:+91-9999-207-909",
  },
  {
    icon: <Mail size={24} />,
    title: "Email",
    details: ["info@itks.in"],
    href: "mailto:info@itks.in",
  },
  {
    icon: <Chrome size={24} />,
    title: "Website",
    details: ["www.itks.in"],
    href: "https://www.itks.in",
  },
];

const workingHours = [
  { day: "Monday - Friday", hours: "9:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "10:00 AM - 4:00 PM" },
  { day: "Sunday", hours: "Closed" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [mailStatus, setMailStatus] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // No form backend yet: hand the enquiry to the visitor's own email app
    // instead of pretending it was sent. Fields are kept, not cleared.
    const subjectLabels: Record<string, string> = {
      "interior-design": "Interior Design",
      architecture: "Architecture",
      "project-management": "Project Management",
      contracting: "Contracting",
      consultation: "General Consultation",
      other: "Other",
    };
    const subject = `Website enquiry: ${subjectLabels[formData.subject] || formData.subject}`;
    const body = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.phone ? `Phone: ${formData.phone}` : null,
      "",
      formData.message,
    ]
      .filter(Boolean)
      .join("\n");
    setMailStatus(
      "Your email app should now open with this message addressed to info@itks.in — please press send there to complete your enquiry. If nothing opens, email us directly at info@itks.in or call +91-9999-207-909."
    );
    window.location.href = `mailto:info@itks.in?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
              Get In Touch
            </h1>
            <p className="text-xl text-gray-600 dark:text-zinc-400 leading-relaxed">
              Have a project in mind? We'd love to hear from you. Let's discuss how we can bring your vision to life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-zinc-900">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 max-w-5xl mx-auto">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={info.href}
                  target={info.href.startsWith("http") ? "_blank" : "_self"}
                  className="block bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700 rounded-xl p-6 hover:shadow-lg dark:hover:shadow-none hover:border-gray-300 dark:hover:border-zinc-600 transition-all duration-300 group"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-gray-100 dark:bg-zinc-900 text-gray-700 dark:text-zinc-300 group-hover:bg-gray-900 dark:group-hover:bg-white group-hover:text-white dark:group-hover:text-black transition-all duration-300">
                      {info.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-500 dark:text-zinc-500 mb-1">
                        {info.title}
                      </h3>
                      {info.details.map((detail, idx) => (
                        <p
                          key={idx}
                          className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-gray-700 dark:group-hover:text-zinc-200 transition-colors truncate"
                        >
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Contact Form and Info Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-2"
            >
              <div className="bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700 rounded-2xl p-8 shadow-sm dark:shadow-none">
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Send Us a Message</h2>
                <p className="text-gray-600 dark:text-zinc-400 mb-6">
                  This form opens your email app with your message addressed to{" "}
                  <a href="mailto:info@itks.in" className="inline-flex min-h-[44px] items-center underline text-gray-900 dark:text-white">info@itks.in</a>
                  {" "}— or call us on{" "}
                  <a href="tel:+919999207909" className="inline-flex min-h-[44px] items-center underline text-gray-900 dark:text-white">+91-9999-207-909</a>.
                </p>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-gray-700 dark:text-zinc-300 mb-2 font-medium">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-gray-500 dark:focus:border-zinc-500 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-gray-700 dark:text-zinc-300 mb-2 font-medium">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-gray-500 dark:focus:border-zinc-500 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" className="block text-gray-700 dark:text-zinc-300 mb-2 font-medium">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-gray-500 dark:focus:border-zinc-500 transition-colors"
                        placeholder="+91 1234567890"
                      />
                    </div>
                    <div>
                      <label htmlFor="subject" className="block text-gray-700 dark:text-zinc-300 mb-2 font-medium">
                        Subject *
                      </label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-gray-500 dark:focus:border-zinc-500 transition-colors"
                      >
                        <option value="">Select a subject</option>
                        <option value="interior-design">Interior Design</option>
                        <option value="architecture">Architecture</option>
                        <option value="project-management">Project Management</option>
                        <option value="contracting">Contracting</option>
                        <option value="consultation">General Consultation</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-gray-700 dark:text-zinc-300 mb-2 font-medium">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-white dark:bg-zinc-900 border border-gray-300 dark:border-zinc-700 rounded-lg text-gray-900 dark:text-white focus:outline-none focus:border-gray-500 dark:focus:border-zinc-500 transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-black font-semibold rounded-lg hover:bg-gray-800 dark:hover:bg-zinc-200 transition-all duration-300 flex items-center justify-center gap-2 group"
                  >
                    Send Message via Email
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                  {mailStatus && (
                    <p role="status" className="text-sm text-gray-700 dark:text-zinc-300">
                      {mailStatus}
                    </p>
                  )}
                </form>
              </div>
            </motion.div>

            {/* Working Hours */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700 rounded-2xl p-8 shadow-sm dark:shadow-none">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-6 h-6 text-gray-900 dark:text-white" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Working Hours</h3>
                </div>
                <div className="space-y-4">
                  {workingHours.map((schedule, index) => (
                    <div key={index} className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-zinc-700 last:border-0">
                      <span className="text-gray-700 dark:text-zinc-300 font-medium">{schedule.day}</span>
                      <span className="text-gray-600 dark:text-zinc-400">{schedule.hours}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white dark:bg-zinc-800/50 border border-gray-200 dark:border-zinc-700 rounded-2xl p-8 shadow-sm dark:shadow-none">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Quick Response</h3>
                <p className="text-gray-600 dark:text-zinc-400 leading-relaxed mb-4">
                  We typically respond to all inquiries within 24 hours during business days.
                </p>
                <p className="text-gray-600 dark:text-zinc-400 leading-relaxed">
                  For urgent matters, please call us directly at{" "}
                  <a href="tel:+91-9999-207-909" className="inline-flex min-h-[44px] items-center text-gray-900 dark:text-white hover:text-gray-700 dark:hover:text-zinc-300 transition-colors">
                    +91-9999-207-909
                  </a>
                </p>
              </div>
            </motion.div>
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
              Visit Our Office
            </h2>
            <p className="text-xl text-gray-600 dark:text-zinc-400 mb-8">
              Schedule a consultation at our office to discuss your project in detail
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/projects/"
                className="px-8 py-4 border-2 border-gray-900 dark:border-white text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
              >
                View Our Work
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
