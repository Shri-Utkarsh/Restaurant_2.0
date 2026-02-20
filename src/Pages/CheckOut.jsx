import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, Truck, CheckCircle, ArrowLeft } from 'lucide-react';

export default function CheckOut() {
  const { cartItems, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    phone: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate Payment API call
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-bg flex flex-col items-center justify-center text-center px-4 font-sans">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center text-primary-dark mb-6"
        >
          <CheckCircle size={48} />
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-black text-text mb-4"
        >
          Order Placed Successfully!
        </motion.h1>
        <p className="text-text/70 mb-8 max-w-md text-lg">
          Thank you for ordering, <span className="font-bold text-primary-dark">{formData.name}</span>. Your food will be delivered to <span className="font-bold text-primary-dark">{formData.address}</span> shortly.
        </p>
        <button
          onClick={() => navigate('/')}
          className="bg-secondary text-text px-10 py-4 rounded-full font-black shadow-lg hover:scale-105 transition-all duration-300 border-2 border-text"
        >
          Back to Home
        </button>
      </div>
    );
  }

  if (cartItems.length === 0) {
    navigate('/menu');
    return null;
  }

  return (
    <div className="bg-bg min-h-screen pt-32 pb-12 font-sans">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={() => navigate(-1)} className="text-text/50 hover:text-text transition p-2 bg-white rounded-full shadow-sm">
            <ArrowLeft size={24} />
          </button>
          <h1 className="text-3xl md:text-4xl font-black text-text">Checkout</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* Checkout Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-2/3 bg-white p-6 md:p-10 rounded-[2.5rem] shadow-sm border-2 border-transparent hover:border-secondary transition-all"
          >
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gray-100">
              <Truck className="text-primary-dark" size={28} />
              <h2 className="text-2xl font-bold text-text">Delivery Details</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-text/70 text-sm font-bold mb-2 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    required
                    className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium"
                    placeholder="John Doe"
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-text/70 text-sm font-bold mb-2 uppercase tracking-wide">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium"
                    placeholder="+1 234 567 890"
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div>
                <label className="block text-text/70 text-sm font-bold mb-2 uppercase tracking-wide">Email Address</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium"
                  placeholder="john@example.com"
                  onChange={handleInputChange}
                />
              </div>

              <div>
                <label className="block text-text/70 text-sm font-bold mb-2 uppercase tracking-wide">Delivery Address</label>
                <textarea
                  name="address"
                  required
                  rows="3"
                  className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium resize-none"
                  placeholder="123 Food Street, Apt 4B"
                  onChange={handleInputChange}
                ></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-text/70 text-sm font-bold mb-2 uppercase tracking-wide">City</label>
                  <input
                    type="text"
                    name="city"
                    required
                    className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl px-4 py-4 text-text focus:outline-none transition-colors placeholder:text-gray-400 font-medium"
                    placeholder="New York"
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-text/70 text-sm font-bold mb-2 uppercase tracking-wide">Payment Method</label>
                  <div className="relative">
                    <CreditCard className="absolute top-4 left-4 text-gray-500" size={20} />
                    <select className="w-full bg-surface border-2 border-transparent focus:border-primary rounded-xl pl-12 pr-4 py-4 text-text focus:outline-none transition-colors appearance-none font-medium cursor-pointer">
                      <option>Cash on Delivery</option>
                      <option>Credit Card (Mock)</option>
                    </select>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full mt-6 bg-secondary text-text py-5 rounded-2xl font-black text-xl shadow-[4px_4px_0px_#4A3B32] border-2 border-text hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_#4A3B32] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] transition-all flex justify-center items-center ${isProcessing ? 'opacity-75 cursor-not-allowed' : ''}`}
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 border-4 border-text border-t-transparent rounded-full animate-spin"></div>
                    Processing...
                  </div>
                ) : (
                  `Place Order • ₹${(getCartTotal() + 2).toFixed(2)}`
                )}
              </button>
            </form>
          </motion.div>

          {/* Order Snapshot */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:w-1/3"
          >
            <div className="bg-white p-8 rounded-[2.5rem] sticky top-32 border-2 border-text/5 shadow-xl shadow-secondary/5">
              <h3 className="font-black text-xl text-text mb-6">Your Order ({cartItems.length} items)</h3>
              <div className="max-h-80 overflow-y-auto space-y-4 pr-2 mb-6 scrollbar-width-thin">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center bg-surface p-3 rounded-2xl">
                    <img src={item.image} alt="" className="w-14 h-14 rounded-xl object-cover shadow-sm" />
                    <div className="flex-1">
                      <p className="text-base font-bold text-text">{item.title}</p>
                      <p className="text-xs text-text/60 font-medium">Qty: {item.quantity}</p>
                    </div>
                    <div className="text-base font-black text-primary-dark">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t-2 border-dashed border-text/10 pt-6 space-y-3">
                <div className="flex justify-between text-sm text-text/60 font-medium">
                  <span>Subtotal</span>
                  <span className="text-text font-bold">₹{getCartTotal().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-text/60 font-medium">
                  <span>Delivery</span>
                  <span className="text-text font-bold">₹2.00</span>
                </div>
                <div className="flex justify-between text-xl font-black text-text pt-4 border-t border-text/5 mt-2">
                  <span>Total</span>
                  <span className="text-primary-dark">₹{(getCartTotal() + 2).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  )
}
