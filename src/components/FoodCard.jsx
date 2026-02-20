import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Plus, Check, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

const FoodCard = ({ id, title, price, desc, image }) => {
  const { addToCart } = useCart();
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart({ id, title, price, image });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gray-100 group"
    >
      <Link to={`/foodDetails/${id}`} className="block h-56 overflow-hidden relative m-3 rounded-[24px]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur text-text font-black px-4 py-1.5 rounded-full text-sm shadow-sm">
          ₹{price}
        </div>
      </Link>

      <div className="px-5 pb-5 pt-2 flex flex-col flex-grow relative">
        <Link to={`/foodDetails/${id}`} className="block">
          <h3 className="text-xl font-bold text-text mb-1 group-hover:text-primary-dark transition-colors line-clamp-1">{title}</h3>
        </Link>
        <div className="flex gap-1 mb-3">
          {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-1.5 h-1.5 rounded-full bg-secondary" />)}
        </div>

        <p className="text-text/60 text-sm mb-6 line-clamp-2 flex-grow font-medium">
          {desc}
        </p>

        <button
          onClick={handleAddToCart}
          disabled={isAdded}
          className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${isAdded
            ? 'bg-green-500 text-white shadow-green-200'
            : 'bg-secondary text-text hover:bg-secondary-dark shadow-secondary/30 hover:shadow-secondary/50 hover:scale-105 active:scale-95'
            }`}
        >
          {isAdded ? (
            <>
              <Check size={20} /> Added
            </>
          ) : (
            <>
              <ShoppingCart size={20} /> Add to Cart
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default FoodCard;