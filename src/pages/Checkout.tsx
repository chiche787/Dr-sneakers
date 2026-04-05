import { useStore } from '../store/useStore';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

export function Checkout() {
  const { cart, cartTotal } = useStore();
  const total = cartTotal();
  const shipping = total > 200 ? 0 : 15;
  const finalTotal = total + shipping;

  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-display font-bold uppercase tracking-tighter mb-4">Your Cart is Empty</h1>
        <p className="text-gray-400 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Discover our latest drops.</p>
        <Link to="/shop" className="bg-brand-neon text-black font-bold uppercase tracking-wider py-4 px-8 hover:bg-white transition-colors">
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 min-h-screen bg-brand-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-12">Checkout</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Form Section */}
          <div className="lg:col-span-7 space-y-10">
            
            {/* Express Checkout */}
            <div className="bg-brand-gray p-6 border border-white/5">
              <h2 className="text-sm font-bold uppercase tracking-wider mb-4 text-center text-gray-400">Express Checkout</h2>
              <div className="flex gap-4">
                <button className="flex-1 bg-white text-black py-3 font-bold rounded-sm hover:bg-gray-200 transition-colors">
                  Apple Pay
                </button>
                <button className="flex-1 bg-black border border-white/20 text-white py-3 font-bold rounded-sm hover:bg-gray-900 transition-colors">
                  Google Pay
                </button>
              </div>
              
              <div className="relative flex items-center py-6">
                <div className="flex-grow border-t border-white/10"></div>
                <span className="flex-shrink-0 mx-4 text-gray-500 text-sm uppercase tracking-wider">Or pay with card</span>
                <div className="flex-grow border-t border-white/10"></div>
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-xl font-display font-bold uppercase tracking-wider mb-6">Contact Information</h2>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"
              />
            </div>

            {/* Shipping Info */}
            <div>
              <h2 className="text-xl font-display font-bold uppercase tracking-wider mb-6">Shipping Address</h2>
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="First Name" 
                  className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Last Name" 
                  className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Address" 
                  className="col-span-2 w-full bg-brand-gray border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="City" 
                  className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"
                />
                <input 
                  type="text" 
                  placeholder="Postal Code" 
                  className="w-full bg-brand-gray border border-white/10 text-white px-4 py-3 focus:outline-none focus:border-brand-neon transition-colors"
                />
              </div>
            </div>

            <button className="w-full bg-brand-neon text-black font-bold uppercase tracking-wider py-4 hover:bg-white transition-colors flex items-center justify-center gap-2">
              <Lock className="w-4 h-4" /> Continue to Payment
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-5">
            <div className="bg-brand-gray p-8 border border-white/5 sticky top-32">
              <h2 className="text-xl font-display font-bold uppercase tracking-wider mb-6">Order Summary</h2>
              
              <div className="space-y-6 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={item.cartId} className="flex gap-4">
                    <div className="w-20 h-20 bg-brand-dark shrink-0">
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold uppercase tracking-wider text-sm">{item.name}</h3>
                      <p className="text-gray-400 text-xs mt-1">Size: {item.selectedSize} | Color: <span className="inline-block w-2 h-2 rounded-full ml-1" style={{backgroundColor: item.selectedColor}}></span></p>
                      <div className="flex justify-between items-center mt-2">
                        <span className="text-sm text-gray-400">Qty: {item.quantity}</span>
                        <span className="font-bold text-brand-neon">${item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Subtotal</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Shipping</span>
                  <span className="font-bold">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="border-t border-white/10 pt-4 flex justify-between items-end">
                  <span className="text-lg font-bold uppercase tracking-wider">Total</span>
                  <span className="text-3xl font-display font-bold text-brand-neon">${finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Upsell */}
              <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="text-sm font-bold uppercase tracking-wider mb-4">Frequently Bought Together</h4>
                <div className="flex items-center justify-between bg-brand-dark p-4 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gray-800"></div>
                    <div>
                      <p className="text-sm font-bold">Premium Shoe Cleaner</p>
                      <p className="text-brand-neon text-sm">$25.00</p>
                    </div>
                  </div>
                  <button className="text-xs font-bold uppercase tracking-wider border border-white/20 px-3 py-1 hover:border-brand-neon hover:text-brand-neon transition-colors">
                    Add
                  </button>
                </div>
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-gray-500 text-xs">
                <ShieldCheck className="w-4 h-4" /> Secure SSL Encrypted Checkout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
