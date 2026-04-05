import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Clock } from 'lucide-react';
import { products } from '../data/products';
import { useState, useEffect } from 'react';

export function Home() {
  const featuredProducts = products.filter(p => p.isBestSeller || p.isNew).slice(0, 4);
  
  // Countdown Timer Logic
  const [timeLeft, setTimeLeft] = useState({
    hours: 24,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 }; // Reset for demo
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1552346154-21d32810baa3?w=1920&q=80" 
            alt="Hero Sneaker" 
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 border border-brand-neon text-brand-neon text-xs font-bold tracking-widest uppercase mb-6 bg-brand-neon/10 backdrop-blur-sm">
              New Drop Available
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tighter uppercase mb-6 leading-none">
              Defy <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Gravity</span>
            </h1>
            <p className="max-w-xl mx-auto text-gray-300 text-lg md:text-xl mb-10">
              The next generation of streetwear is here. Engineered for performance, designed for the streets.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/shop" 
                className="w-full sm:w-auto bg-brand-neon text-black font-bold uppercase tracking-wider py-4 px-8 hover:bg-white transition-colors flex items-center justify-center gap-2"
              >
                Shop Collection <ArrowRight className="w-5 h-5" />
              </Link>
              <Link 
                to="/shop?new=true" 
                className="w-full sm:w-auto bg-transparent border border-white text-white font-bold uppercase tracking-wider py-4 px-8 hover:bg-white hover:text-black transition-colors"
              >
                View Lookbook
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Carousel / Grid */}
      <section className="py-24 bg-brand-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter">Trending Now</h2>
              <p className="text-gray-400 mt-2">The most wanted styles this week.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-brand-neon hover:text-white transition-colors font-bold uppercase tracking-wider text-sm">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div 
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative"
              >
                <Link to={`/product/${product.id}`} className="block">
                  <div className="relative aspect-[4/5] bg-brand-gray overflow-hidden mb-4">
                    {product.isNew && (
                      <span className="absolute top-4 left-4 z-10 bg-white text-black text-xs font-bold uppercase tracking-wider py-1 px-2">
                        New
                      </span>
                    )}
                    <img 
                      src={product.images[0]} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {/* Hover Image */}
                    <img 
                      src={product.images[1]} 
                      alt={`${product.name} alternate`}
                      className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    
                    {/* Quick Add overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <button className="w-full bg-brand-neon text-black font-bold uppercase py-3 text-sm hover:bg-white transition-colors">
                        Quick View
                      </button>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold uppercase tracking-wider mb-1">{product.name}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-brand-neon font-medium">${product.price}</span>
                      {product.originalPrice && (
                        <span className="text-gray-500 line-through text-sm">${product.originalPrice}</span>
                      )}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Limited Drop Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-neon/5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 text-brand-neon font-bold uppercase tracking-widest text-sm mb-4">
                <Clock className="w-4 h-4" /> Limited Drop
              </div>
              <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-6">
                Quantum High <br/>'Obsidian'
              </h2>
              <p className="text-gray-400 text-lg mb-8 max-w-md">
                Only 500 pairs worldwide. Featuring aerospace-grade materials and our proprietary energy-return sole.
              </p>
              
              {/* Timer */}
              <div className="flex gap-4 mb-8">
                <div className="bg-brand-gray p-4 min-w-[80px] text-center border border-white/10">
                  <span className="block text-3xl font-display font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Hours</span>
                </div>
                <div className="bg-brand-gray p-4 min-w-[80px] text-center border border-white/10">
                  <span className="block text-3xl font-display font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Mins</span>
                </div>
                <div className="bg-brand-gray p-4 min-w-[80px] text-center border border-white/10">
                  <span className="block text-3xl font-display font-bold text-brand-neon">{String(timeLeft.seconds).padStart(2, '0')}</span>
                  <span className="text-xs text-gray-500 uppercase tracking-wider">Secs</span>
                </div>
              </div>

              <Link 
                to="/product/4" 
                className="inline-block bg-white text-black font-bold uppercase tracking-wider py-4 px-8 hover:bg-brand-neon transition-colors"
              >
                Notify Me
              </Link>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute inset-0 bg-brand-neon/20 blur-[100px] rounded-full" />
              <img 
                src="https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80" 
                alt="Limited Drop" 
                className="relative z-10 w-full h-auto object-cover neon-shadow"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-16">Don't Just Take Our Word</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Alex M.", role: "Sneakerhead", text: "The comfort level on the Aero X-1 is insane. Best pickup of the year.", rating: 5 },
              { name: "Sarah K.", role: "Athlete", text: "Finally a shoe that looks good on the street and performs in the gym.", rating: 5 },
              { name: "Marcus T.", role: "Collector", text: "Quality materials, flawless stitching. These rival brands twice the price.", rating: 5 }
            ].map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-brand-dark p-8 border border-white/5 text-left"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star key={j} className="w-5 h-5 fill-brand-neon text-brand-neon" />
                  ))}
                </div>
                <p className="text-gray-300 mb-6 text-lg">"{review.text}"</p>
                <div>
                  <p className="font-bold uppercase tracking-wider text-white">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
