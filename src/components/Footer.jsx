import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone, Sparkles } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-text pt-20 pb-8 text-bg/70 font-sans rounded-t-[50px] relative overflow-hidden mt-12">
      {/* Decorative */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-secondary via-primary to-accent" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand & Description */}
          <div>
            <Link to="/" className="flex items-center gap-2 mb-6 group">
              <Sparkles className="text-secondary w-8 h-8" />
              <span className="text-3xl font-black text-white tracking-tight">
                Rollin<span className="text-secondary">.</span>
              </span>
            </Link>
            <p className="leading-relaxed mb-8 font-medium">
              Baking happiness daily. We believe in the power of good food and great company.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-secondary hover:text-text transition-all transform hover:-translate-y-1"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:ml-12">
            <h3 className="text-white font-black text-xl mb-6">Explore</h3>
            <ul className="space-y-4">
              {[
                { name: 'Home', path: '/' },
                { name: 'Menu', path: '/menu' },
                { name: 'Our Story', path: '/about' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="hover:text-secondary transition-colors font-bold inline-block hover:translate-x-1 duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-black text-xl mb-6">Visit Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="bg-secondary/20 p-2 rounded-lg text-secondary"><MapPin size={20} /></div>
                <span>123 Baker Street,<br />Sweet Treats, ST 90210</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-secondary/20 p-2 rounded-lg text-secondary"><Phone size={20} /></div>
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-4">
                <div className="bg-secondary/20 p-2 rounded-lg text-secondary"><Mail size={20} /></div>
                <span>hello@rollin.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-black text-xl mb-6">Get Updates</h3>
            <p className="mb-6 text-sm font-medium">Join our mailing list for sweet deals.</p>
            <div className="relative">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full bg-white/10 border-2 border-transparent rounded-2xl py-4 pl-5 pr-14 focus:outline-none focus:border-secondary focus:bg-white/20 transition-all text-white placeholder:text-white/30 font-bold"
              />
              <button className="absolute right-2 top-2 bottom-2 w-10 bg-secondary text-text rounded-xl flex items-center justify-center hover:scale-105 active:scale-95 transition-all shadow-lg">
                <ArrowRightIcon />
              </button>
            </div>
          </div>

        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-sm font-bold opacity-60">
          <p>© {currentYear} Rollin. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

const ArrowRightIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
