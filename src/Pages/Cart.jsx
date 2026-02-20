import React from 'react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Cart() {
  const { cartItems, updateQuantity, removeFromCart, getCartTotal } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center py-20 px-4 text-center font-sans">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-surface rounded-full flex items-center justify-center mb-6 shadow-sm border border-secondary/20"
        >
          <ShoppingCart size={48} className="text-secondary" />
        </motion.div>
        <h2 className="text-3xl font-black text-text mb-2">Your Cart is Empty</h2>
        <p className="text-text/60 mb-8 max-w-sm font-medium">Looks like you haven't added anything yet. Start your culinary journey now.</p>
        <Link
          to="/menu"
          className="bg-secondary text-text px-8 py-3 rounded-full font-black shadow-lg shadow-secondary/20 hover:shadow-xl hover:shadow-secondary/30 hover:-translate-y-1 transition-all duration-300 border-2 border-text"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-bg min-h-screen pt-32 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl md:text-5xl font-black text-text mb-8 border-l-8 border-secondary pl-6">Your Cart</h1>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Cart Items List */}
          <div className="lg:w-2/3 space-y-4">
            {cartItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                className="bg-white rounded-[2rem] p-4 flex flex-row gap-4 items-center border-2 border-transparent hover:border-secondary transition-colors shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                {/* Image */}
                <div className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-2xl overflow-hidden shadow-inner bg-surface">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info */}
                <div className="flex-grow min-w-0">
                  <h3 className="font-bold text-lg md:text-xl text-text mb-1 truncate">{item.title}</h3>
                  <p className="text-text/50 text-xs md:text-sm mb-2 font-medium uppercase tracking-wide">{item.category}</p>
                  <p className="font-black text-primary-dark text-lg md:text-xl">₹{item.price}</p>
                </div>

                {/* Controls */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <div className="flex items-center bg-surface rounded-full border border-text/10 p-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center text-text hover:bg-white rounded-full transition-colors font-bold"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="w-6 md:w-8 flex justify-center text-sm font-black text-text">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-7 h-7 md:w-8 md:h-8 flex items-center justify-center text-text hover:bg-white rounded-full transition-colors font-bold"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-accent text-xs md:text-sm hover:text-red-600 flex items-center gap-1 transition-colors font-bold px-2 py-1"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Checkout Summary */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-[2.5rem] p-8 sticky top-32 border-2 border-text/5 shadow-xl shadow-secondary/5">
              <h2 className="text-2xl font-black text-text mb-6">Order Summary</h2>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-text/60 font-medium">
                  <span>Subtotal</span>
                  <span className="text-text font-bold">₹{getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-text/60 font-medium">
                  <span>Delivery Fee</span>
                  <span className="text-text font-bold">₹2.00</span>
                </div>
                <div className="border-t-2 border-dashed border-text/10 pt-4 flex justify-between font-black text-2xl text-text mt-4">
                  <span>Total</span>
                  <span className="text-primary-dark">₹{(getCartTotal() + 2).toFixed(2)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="w-full bg-secondary text-text flex items-center justify-center gap-2 py-4 rounded-full font-black text-lg shadow-[4px_4px_0px_#4A3B32] border-2 border-text hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#4A3B32] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all"
              >
                Proceed to Checkout <ArrowRight size={20} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
