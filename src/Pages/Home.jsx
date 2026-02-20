import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import FoodCard from '../components/FoodCard';
import { menuItems } from '../services/data';
import heroBg from '../assets/hero_bg.png';
import { motion } from 'framer-motion';
import { Clock, Leaf, ChefHat, ArrowRight, Star } from 'lucide-react';

const Home = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = menuItems.filter(item => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Burgers') return item.title.toLowerCase().includes('burger');
    if (activeCategory === 'Drinks') return item.category === 'drinks';
    if (activeCategory === 'Sides') return item.category === 'starters';
    return true;
  });

  const popularDishes = filteredItems.slice(0, 4);

  return (
    <div className="font-sans overflow-hidden bg-bg">

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[auto] md:min-h-[90vh] bg-primary rounded-b-[40px] md:rounded-b-[80px] flex items-center pt-28 pb-16 md:py-20 overflow-hidden shadow-xl z-10">

        {/* Decorative Background Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 md:w-32 md:h-32 border-[8px] md:border-[12px] border-secondary/50 rounded-full blur-sm animate-spin-slow opacity-60 pointer-events-none" />
        <div className="absolute bottom-20 right-10 w-40 h-40 md:w-64 md:h-64 bg-secondary/30 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[120px] md:text-[400px] font-black text-white/10 select-none -z-10 tracking-tighter pointer-events-none">
          YUM
        </div>

        <div className="max-w-7xl mx-auto px-4 w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center relative z-20">

          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 md:order-1 text-center md:text-left flex flex-col items-center md:items-start"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring" }}
              className="inline-flex items-center gap-2 bg-text text-white px-3 py-1.5 md:px-4 md:py-1.5 rounded-full font-bold text-xs md:text-sm mb-4 md:mb-6 rotate-[-2deg] shadow-md"
            >
              <Star size={14} className="text-secondary" fill="currentColor" />
              <span>Rated 4.9/5 by Foodies</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-text mb-4 md:mb-6 leading-[1.1] md:leading-[0.95] tracking-tight drop-shadow-sm">
              WITH ENOUGH <br />
              <span className="text-white relative inline-block">
                FLAVOR
                <svg className="absolute -bottom-1 md:-bottom-2 left-0 w-full h-3 md:h-4 text-secondary" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="6" fill="none" />
                </svg>
              </span>, <br />
              ANYTHING <br />
              IS GOOD!
            </h1>

            <p className="text-text/80 text-base md:text-xl font-medium mb-8 md:mb-10 max-w-sm md:max-w-md mx-auto md:mx-0 leading-relaxed">
              Our master plan to freshen up your daily cravings with artisan recipes and 100% love.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 w-full">
              <Link to="/menu" className="w-full sm:w-auto">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-secondary text-text text-lg md:text-xl font-black px-8 py-4 md:px-10 md:py-5 rounded-full shadow-[4px_4px_0px_#4A3B32] md:shadow-[6px_6px_0px_#4A3B32] hover:shadow-[2px_2px_0px_#4A3B32] hover:translate-x-[2px] hover:translate-y-[2px] transition-all border-2 border-text w-full sm:w-auto"
                >
                  ORDER NOW
                </motion.button>
              </Link>

              <div className="flex items-center gap-2 mt-2 sm:mt-0">
                <div className="flex -space-x-3 md:-space-x-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 md:w-12 md:h-12 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?img=${i + 10}`} alt="User" />
                    </div>
                  ))}
                </div>
                <div className="text-xs md:text-sm font-bold text-text/80">
                  <span className="block font-black text-text">5k+</span> Happy Eaters
                </div>
              </div>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative order-1 md:order-2 h-[260px] sm:h-[350px] md:h-[500px] w-full max-w-[500px] mx-auto"
          >
            <div className="relative z-10 rounded-[2rem] md:rounded-[3rem] overflow-hidden border-4 border-text rotate-3 shadow-[8px_8px_0px_rgba(255,213,79,1)] md:shadow-[15px_15px_0px_rgba(255,213,79,1)] bg-white h-full w-full">
              <img
                src={heroBg}
                alt="Delicious Food"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-3 right-3 md:bottom-6 md:right-6 bg-white/90 backdrop-blur-sm p-2 md:p-4 rounded-xl md:rounded-2xl border-2 border-text flex flex-col items-center shadow-sm">
                <span className="text-[10px] md:text-xs font-bold uppercase tracking-wider text-text/60">Daily Special</span>
                <span className="text-xl md:text-3xl font-black text-primary-dark">$16</span>
              </div>
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-4 -right-1 md:-top-10 md:-right-4 bg-accent text-white p-3 md:p-6 rounded-full border-4 border-white shadow-xl z-20 flex flex-col items-center justify-center rotate-12"
            >
              <span className="text-lg md:text-3xl font-black">20%</span>
              <span className="text-[10px] md:text-sm font-bold uppercase">OFF</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* --- MARQUEE --- */}
      <div className="bg-secondary py-4 mt-10 md:py-6 overflow-hidden transform -rotate-1 origin-top-left scale-105 border-y-4 border-text">
        <div className="whitespace-nowrap flex animate-marquee-right">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-xl md:text-2xl font-black text-text mx-4 md:mx-8 uppercase flex items-center gap-4">
              FRESH FROM THE KITCHEN <Star fill="black" className="w-5 h-5 md:w-6 md:h-6" />
            </span>
          ))}
        </div>
      </div>


      {/* --- FEATURES SECTION --- */}
      <section className="py-16 md:py-24 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-primary font-black uppercase tracking-widest text-xs md:text-sm bg-primary/10 px-4 py-2 rounded-full">Why Choose Us?</span>
            <h2 className="text-3xl md:text-5xl font-black text-text mt-6 mb-4 leading-tight">YOUR ONLY DOSE <br /> OF DELIGHT</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {[
              { icon: <Clock size={32} />, title: 'Fast Delivery', desc: 'Faster than you can set the table.' },
              { icon: <Leaf size={32} />, title: 'Fresh Ingredients', desc: 'Sourced daily, because you deserve the best.' },
              { icon: <ChefHat size={32} />, title: 'Master Chefs', desc: 'Crafted by artists, not just cooks.' }
            ].map((feature, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -5 }}
                className="p-8 md:p-10 rounded-[2rem] md:rounded-[3rem] bg-white border-2 border-transparent hover:border-text shadow-sm hover:shadow-[8px_8px_0px_#4A3B32] transition-all duration-300"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 bg-surface rounded-full flex items-center justify-center text-primary-dark mb-6 text-3xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-text">{feature.title}</h3>
                <p className="text-text/60 font-medium leading-relaxed text-sm md:text-base">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Popular DISHES  --- */}
      <section className="py-16 md:py-24 bg-surface rounded-[30px] md:rounded-[50px] mx-2 md:mx-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-10 md:mb-12 gap-6 text-center md:text-left">
            <div>
              <h2 className="text-3xl md:text-6xl font-black text-text mb-4">PRODUCT WE COOK <br /> HERE DAILY</h2>
            </div>
            {/* Category Pills - Scrollable on mobile */}
            <div className="flex flex-wrap justify-center gap-2 md:gap-3">
              {['All', 'Burgers', 'Drinks', 'Sides'].map((cat, i) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full font-bold border-2 border-text transition-all text-sm md:text-base ${activeCategory === cat ? 'bg-text text-white' : 'bg-transparent text-text hover:bg-white'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {popularDishes.map((dish) => (
              <FoodCard key={dish.id} {...dish} />
            ))}
          </div>

          <div className="text-center mt-12 md:mt-16">
            <Link to="/menu" className="inline-block bg-secondary text-text text-base md:text-lg font-black px-10 py-4 rounded-full shadow-lg hover:shadow-xl transition-transform transform hover:-translate-y-1">
              See All Menu
            </Link>
          </div>
        </div>
      </section>

      {/* --- Fun Banner --- */}
      <section className="py-16 md:py-24 bg-bg text-center">
        <div className="max-w-4xl mx-auto mx-4 md:mx-auto bg-text rounded-[2rem] md:rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden transform md:rotate-1">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-6xl font-black mb-4 md:mb-6">HUNGRY YET?</h2>
            <p className="text-lg md:text-xl text-white/80 mb-8 md:mb-10 max-w-lg mx-auto">Don't wait! Our chefs are ready to make your day special.</p>
            <Link to="/menu" className="bg-secondary text-text px-8 py-3 md:px-10 md:py-4 rounded-full font-black text-base md:text-lg hover:scale-105 transition-transform inline-block">
              ORDER NOW
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;