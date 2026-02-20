import React, { useState } from 'react';
import FoodCard from '../components/FoodCard';
import { menuItems, categories } from '../services/data';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, Leaf } from 'lucide-react';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isVegOnly, setIsVegOnly] = useState(false);

  // Filter items based on category and veg status
  const filteredItems = menuItems.filter(item => {
    const categoryMatch = selectedCategory === "all" || item.category === selectedCategory;
    const vegMatch = !isVegOnly || item.isVeg;
    return categoryMatch && vegMatch;
  });

  return (
    <div className="bg-bg min-h-screen pt-32 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block mb-2"
          >
            <span className="bg-secondary/20 text-secondary-dark px-4 py-1.5 rounded-full text-sm font-black tracking-widest uppercase">Delicious Choices</span>
          </motion.div>
          <h1 className="text-4xl md:text-6xl font-black text-text mb-6">Explore Our <span className="text-primary underline decoration-secondary decoration-4 underline-offset-4">Menu</span></h1>
          <p className="text-text/70 max-w-2xl mx-auto text-lg leading-relaxed font-medium">
            From crispy bites to sweet delights, find whatever your heart (and stomach) desires.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 bg-white p-3 md:p-4 rounded-[2rem] shadow-sm border border-secondary/20 relative z-20 w-full overflow-hidden">

          {/* Categories - Horizontal Scroll on Mobile */}
          <div className="flex flex-wrap justify-center gap-2 w-full md:w-auto px-1 md:px-0">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`whitespace-nowrap flex-shrink-0 mb-1 px-4 py-2 md:px-6 md:py-3 rounded-full font-bold transition-all duration-300 text-sm md:text-base border-2 ${selectedCategory === cat.id
                  ? 'bg-secondary text-text border-secondary shadow-[4px_4px_0px_#4A3B32] '
                  : 'bg-transparent text-text/60 border-transparent hover:bg-surface hover:text-text'
                  }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Veg Toggle */}
          <div className="flex items-center gap-4 pl-0 md:pl-6 md:ml-auto w-full md:w-auto border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 justify-between md:justify-start flex-shrink-0">
            <span className={`font-bold flex items-center gap-2 ${isVegOnly ? 'text-green-600' : 'text-text/60'}`}>
              <Leaf size={20} fill={isVegOnly ? "currentColor" : "none"} />
              Veg Only
            </span>
            <button
              onClick={() => setIsVegOnly(!isVegOnly)}
              className={`w-14 h-8 flex items-center rounded-full p-1 duration-300 ease-in-out transition-colors border-2 flex-shrink-0 ${isVegOnly ? 'bg-green-500 border-green-500' : 'bg-gray-200 border-gray-200'}`}
              aria-label="Toggle Veg Only"
            >
              <div
                className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-300 ease-in-out ${isVegOnly ? 'translate-x-6' : ''}`}
              ></div>
            </button>
          </div>
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.length > 0 ? (
              filteredItems.map((dish) => (
                <FoodCard key={dish.id} {...dish} />
              ))
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="col-span-full text-center py-20 bg-surface rounded-[3rem] border-2 border-dashed border-text/10"
              >
                <div className="text-6xl mb-6 grayscale opacity-50">🥗</div>
                <h3 className="text-3xl font-black text-text mb-2">No items found</h3>
                <p className="text-text/60 font-medium">Try adjusting your filters or look for something else!</p>
                <button
                  onClick={() => { setSelectedCategory('all'); setIsVegOnly(false) }}
                  className="mt-6 text-primary font-bold underline hover:text-primary-dark"
                >
                  Clear Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </div>
    </div>
  )
}
