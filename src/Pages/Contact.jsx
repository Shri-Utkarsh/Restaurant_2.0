import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle, Sparkles } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: <MapPin size={24} />, title: "Visit Us", details: "123 Culinary Avenue, Foodie City", sub: "FC 90210" },
    { icon: <Phone size={24} />, title: "Call Us", details: "+1 (555) 123-4567", sub: "Mon-Sun, 9am - 11pm" },
    { icon: <Mail size={24} />, title: "Email Us", details: "hello@restroapp.com", sub: "We reply within 24hrs" }
  ];

  return (
    <div className="bg-bg min-h-screen pt-32 pb-12 text-text font-sans">
      <div className="max-w-7xl mx-auto px-4">

        <div className="text-center mb-16">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="inline-flex items-center gap-2 bg-secondary/20 text-secondary-dark px-4 py-1.5 rounded-full text-sm font-black uppercase tracking-widest mb-4"
          >
            <Sparkles size={16} /> Contact
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black text-text mb-4"
          >
            Get in <span className="text-primary underline decoration-secondary decoration-4 underline-offset-4">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-text/70 text-lg max-w-2xl mx-auto font-medium"
          >
            Have a question or want to make a reservation? We'd love to hear from you.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-6 md:p-8 rounded-[2rem] border-2 border-transparent hover:border-secondary transition-all group shadow-sm hover:shadow-lg flex items-center md:flex-col md:text-center text-left gap-6 md:gap-0"
            >
              <div className="w-16 h-16 bg-secondary/20 rounded-2xl flex-shrink-0 flex items-center justify-center text-secondary-dark md:mx-auto md:mb-6 group-hover:scale-110 transition-transform rotate-3 group-hover:rotate-6">
                {info.icon}
              </div>
              <div>
                <h3 className="text-xl font-black text-text mb-1 md:mb-2">{info.title}</h3>
                <p className="text-text/80 font-bold">{info.details}</p>
                <p className="text-text/50 text-sm mt-1 font-medium">{info.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 h-[500px] bg-primary rounded-[3rem] overflow-hidden border-4 border-white shadow-lg relative"
          >
            {/* Simulated Map Visual */}
            <div className="absolute inset-0 opacity-40 bg-[url('https://upload.wikimedia.org/wikipedia/commons/e/ec/World_map_blank_without_borders.svg')] bg-cover bg-center mix-blend-overlay"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-white px-6 py-4 rounded-2xl shadow-xl flex items-center gap-3 animate-bounce">
                <MapPin className="text-accent" size={32} fill="currentColor" />
                <div>
                  <span className="block font-black text-text text-lg leading-none">We are here</span>
                  <span className="text-xs font-bold text-text/50">Come say hi!</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="lg:w-1/2 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl border-2 border-gray-100"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-20">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6 border-4 border-green-200">
                  <CheckCircle size={48} />
                </div>
                <h3 className="text-3xl font-black text-text mb-2">Message Sent!</h3>
                <p className="text-text/60 mb-8 font-medium text-lg">We'll get back to you as soon as possible.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="text-primary font-bold underline hover:text-primary-dark transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h2 className="text-3xl font-black text-text mb-8">Send Message</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-text/60 text-sm font-bold mb-2 uppercase tracking-wide">Your Name</label>
                    <input
                      type="text"
                      required
                      className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-3 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-text/60 text-sm font-bold mb-2 uppercase tracking-wide">Email Address</label>
                    <input
                      type="email"
                      required
                      className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-3 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium"
                      placeholder="Enter your email"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-text/60 text-sm font-bold mb-2 uppercase tracking-wide">Subject</label>
                  <select className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-3 text-text focus:outline-none transition-colors font-medium cursor-pointer">
                    <option>General Inquiry</option>
                    <option>Reservation</option>
                    <option>Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-text/60 text-sm font-bold mb-2 uppercase tracking-wide">Message</label>
                  <textarea
                    required
                    rows="5"
                    className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-3 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium resize-none"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-black text-lg shadow-[4px_4px_0px_#4A3B32] border-2 border-text hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#4A3B32] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all flex items-center justify-center gap-2"
                >
                  <Send size={20} /> Send Message
                </button>
              </form>
            )}
          </motion.div>

        </div>
      </div>
    </div>
  )
}
