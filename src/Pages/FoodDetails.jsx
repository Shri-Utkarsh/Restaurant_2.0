import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { menuItems } from '../services/data';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, ShoppingCart, Check, Minus, Plus, Flame } from 'lucide-react';

export default function FoodDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const food = menuItems.find(item => item.id === parseInt(id));

  if (!food) {
    return (
      <div className="min-h-screen bg-secondary flex flex-col items-center justify-center py-20 text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Item Not Found</h2>
        <Link to="/menu" className="text-primary hover:underline">Back to Menu</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(food, quantity);
    setIsAdded(true);
    setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => q > 1 ? q - 1 : 1);

  return (
    <div className="bg-bg min-h-screen pt-32 pb-12 text-text font-sans">
      <div className="max-w-6xl mx-auto px-4">

        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-text/60 hover:text-secondary transition group font-bold"
        >
          <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Back
        </button>

        <div className="flex flex-col md:flex-row gap-12">

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-1/2 relative"
          >
            <div className="w-full h-[350px] md:h-[500px] rounded-[3rem] overflow-hidden shadow-[8px_8px_0px_rgba(255,213,79,1)] border-4 border-text bg-white">
              <img
                src={food.image}
                alt={food.title}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay badge */}
            <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full border border-text/10 flex items-center gap-2 text-secondary-dark font-black shadow-sm">
              <Flame size={18} fill="currentColor" /> Popular
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="md:w-1/2 flex flex-col justify-center"
          >
            <div className="flex justify-between items-start mb-2">
              <h1 className="text-4xl md:text-5xl font-black text-text leading-tight">{food.title}</h1>
            </div>

            <div className="text-3xl font-black text-primary-dark mb-6">₹{food.price}</div>

            <div className="flex items-center gap-3 mb-8 flex-wrap">
              <span className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full border-2 ${food.isVeg ? 'bg-green-100 text-green-700 border-green-200' : 'bg-red-100 text-red-700 border-red-200'}`}>
                {food.isVeg ? 'Vegetarian' : 'Non-Veg'}
              </span>
              <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-white text-text border-2 border-text/10">
                {food.category}
              </span>
              <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full bg-white text-text border-2 border-text/10 flex items-center gap-1">
                <Clock size={12} /> 20-30 min
              </span>
            </div>

            <p className="text-text/80 text-lg mb-8 leading-relaxed font-medium">
              {food.desc}
            </p>

            {/* Ingredients */}
            {food.ingredients && (
              <div className="mb-10">
                <h3 className="font-black text-text mb-4 text-sm uppercase tracking-widest opacity-60">Ingredients</h3>
                <div className="flex flex-wrap gap-2">
                  {food.ingredients.map((ing, index) => (
                    <span key={index} className="bg-surface text-text font-bold px-4 py-2 rounded-xl text-sm border-2 border-transparent hover:border-secondary transition-colors cursor-default">
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Add to Cart Controls */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mt-auto">
              <div className="flex items-center justify-between sm:justify-start bg-white rounded-2xl border-2 border-text/10 p-2 shadow-sm">
                <button
                  onClick={decrementQty}
                  className="w-12 h-12 flex items-center justify-center text-xl font-black text-text/60 hover:text-text hover:bg-surface rounded-xl transition-colors"
                >
                  <Minus size={20} />
                </button>
                <div className="w-12 h-12 flex items-center justify-center font-black text-xl text-text">{quantity}</div>
                <button
                  onClick={incrementQty}
                  className="w-12 h-12 flex items-center justify-center text-xl font-black text-text/60 hover:text-text hover:bg-surface rounded-xl transition-colors"
                >
                  <Plus size={20} />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isAdded}
                className={`flex-1 py-4 px-8 rounded-2xl font-black text-lg shadow-[4px_4px_0px_#4A3B32] border-2 border-text flex items-center justify-center gap-2 transition-all duration-300 hover:-translate-y-1 hover:-translate-x-1 hover:shadow-[2px_2px_0px_#4A3B32] active:shadow-none active:translate-x-1 active:translate-y-1 ${isAdded
                  ? 'bg-green-500 text-white'
                  : 'bg-secondary text-text'
                  }`}
              >
                {isAdded ? (
                  <>
                    <Check size={20} /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={20} /> Add to Cart
                  </>
                )}
              </button>
            </div>

          </motion.div>
        </div>
      </div>
    </div>
  )
}
