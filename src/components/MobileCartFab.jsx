import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';

const MobileCartFab = () => {
    const { getCartCount } = useCart();
    const count = getCartCount();

    return (
        <AnimatePresence>
            {count > 0 && (
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="fixed bottom-6 right-6 z-50 md:hidden"
                >
                    <Link
                        to="/cart"
                        className="bg-secondary text-text w-16 h-16 rounded-full flex items-center justify-center shadow-[4px_4px_0px_#3A2E2C] border-2 border-text relative active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all"
                    >
                        <ShoppingBag size={28} />
                        <span className="absolute -top-1 -right-1 bg-accent text-white text-xs font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white shadow-sm">
                            {count}
                        </span>
                    </Link>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default MobileCartFab;
