import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-brand-gray pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="text-2xl font-display font-bold tracking-tighter flex items-center gap-2">
              <span className="text-brand-neon">AERO</span>KICKS
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Premium streetwear and performance sneakers for the modern urban explorer. Elevate your step.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-brand-neon transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-neon transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-neon transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-brand-neon transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-wider mb-6">Shop</h4>
            <ul className="space-y-4">
              <li><Link to="/shop" className="text-gray-400 hover:text-white transition-colors text-sm">All Sneakers</Link></li>
              <li><Link to="/shop?category=Men" className="text-gray-400 hover:text-white transition-colors text-sm">Men's</Link></li>
              <li><Link to="/shop?category=Women" className="text-gray-400 hover:text-white transition-colors text-sm">Women's</Link></li>
              <li><Link to="/shop?new=true" className="text-gray-400 hover:text-white transition-colors text-sm">New Arrivals</Link></li>
              <li><Link to="/shop?sale=true" className="text-gray-400 hover:text-white transition-colors text-sm">Sale</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-4">
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact Us</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">FAQs</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Size Guide</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Track Order</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-display font-bold uppercase tracking-wider mb-6">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-brand-dark border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors w-full"
              />
              <button 
                type="submit"
                className="bg-brand-neon text-black font-bold uppercase tracking-wider py-3 px-4 hover:bg-white transition-colors w-full"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-8 border-y border-white/10 mb-8">
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <ShieldCheck className="w-6 h-6 text-brand-neon" />
            <span className="text-sm font-medium uppercase tracking-wider">100% Authentic</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <Truck className="w-6 h-6 text-brand-neon" />
            <span className="text-sm font-medium uppercase tracking-wider">Express Worldwide</span>
          </div>
          <div className="flex items-center justify-center gap-3 text-gray-300">
            <RotateCcw className="w-6 h-6 text-brand-neon" />
            <span className="text-sm font-medium uppercase tracking-wider">30-Day Returns</span>
          </div>
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-500 text-xs">
          <p>&copy; {new Date().getFullYear()} AEROKICKS. All rights reserved.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
