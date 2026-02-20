import React from 'react';
import { motion } from 'framer-motion';
import { ChefHat, Users, Award, Coffee, Star } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: <ChefHat size={32} />, value: "15+", label: "Years of Service" },
    { icon: <Users size={32} />, value: "50k+", label: "Happy Customers" },
    { icon: <Award size={32} />, value: "20+", label: "Awards Won" },
    { icon: <Coffee size={32} />, value: "100+", label: "Dishes Created" }
  ];

  return (
    <div className="bg-bg min-h-screen text-text font-sans">

      {/* Hero Section */}
      <div className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
            alt="Restaurant Interior"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-primary/30 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg"></div>
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto mt-20">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full mb-6 font-bold text-sm shadow-sm"
          >
            <Star className="text-secondary" size={16} fill="currentColor" /> Since 2010
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-md tracking-tight"
          >
            OUR SWEET <span className="text-secondary">STORY</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text font-medium drop-shadow-sm leading-relaxed max-w-2xl mx-auto"
          >
            A journey of flavors, passion, and the pursuit of culinary perfection.
          </motion.p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="flex flex-col md:flex-row items-center gap-16">

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 relative group"
          >
            <div className="absolute inset-0 bg-secondary rounded-[3rem] transform rotate-3 transition-transform group-hover:rotate-6 border-2 border-text shadow-[8px_8px_0px_#4A3B32]"></div>
            <img
              src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80"
              alt="Chef Cooking"
              className="rounded-[3rem] shadow-sm border-4 border-white relative z-10 w-full object-cover h-[500px]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <h2 className="text-4xl md:text-5xl font-black text-text mb-6 leading-tight">Where <span className="text-primary underline decoration-secondary decoration-4 underline-offset-4">Passion</span> Meets Plate</h2>
            <p className="text-text/70 text-lg mb-6 leading-relaxed font-medium">
              Founded by Chef Antonio, Restro started as a small family kitchen with a big dream: to bring people together through the universal language of food. Today, we are proud to be a landmark for food lovers.
            </p>
            <p className="text-text/70 text-lg mb-10 leading-relaxed font-medium">
              We believe in sustainable dining. Every ingredient is sourced from local farmers who share our commitment to quality. When you dine with us, you're not just eating a meal; you're supporting a community.
            </p>

            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white p-6 rounded-[2rem] border-2 border-transparent hover:border-secondary transition-all shadow-sm hover:shadow-md cursor-default">
                  <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center text-secondary-dark mb-3">
                    {stat.icon}
                  </div>
                  <span className="block text-3xl font-black text-text mb-1">{stat.value}</span>
                  <span className="text-text/50 text-sm font-bold uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  )
}
