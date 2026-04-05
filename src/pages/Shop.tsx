import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { products } from '../data/products';

export function Shop() {
  const [activeCategory, setActiveCategory] = useState('All');
  const categories = ['All', 'Men', 'Women', 'Unisex'];

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-24 pb-24 min-h-screen">
      {/* Header */}
      <div className="bg-brand-gray py-12 mb-12 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-4">
            The Collection
          </h1>
          <p className="text-gray-400 max-w-2xl">
            Explore our full range of premium footwear. From limited drops to everyday essentials.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters (Desktop) */}
          <div className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-32 space-y-8">
              <div>
                <h3 className="text-lg font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                  <Filter className="w-5 h-5" /> Filters
                </h3>
                
                <div className="space-y-6">
                  {/* Category */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">Category</h4>
                    <div className="space-y-2">
                      {categories.map(cat => (
                        <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                          <div className={`w-4 h-4 border flex items-center justify-center transition-colors ${activeCategory === cat ? 'border-brand-neon bg-brand-neon' : 'border-gray-600 group-hover:border-white'}`}>
                            {activeCategory === cat && <div className="w-2 h-2 bg-black" />}
                          </div>
                          <span className={`text-sm transition-colors ${activeCategory === cat ? 'text-white' : 'text-gray-400 group-hover:text-white'}`} onClick={() => setActiveCategory(cat)}>
                            {cat}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Size */}
                  <div>
                    <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">Size (US)</h4>
                    <div className="grid grid-cols-3 gap-2">
                      {[7, 8, 9, 10, 11, 12].map(size => (
                        <button key={size} className="border border-white/10 py-2 text-sm text-gray-400 hover:border-brand-neon hover:text-brand-neon transition-colors">
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Toggle & Sort */}
            <div className="flex items-center justify-between mb-8 lg:mb-12">
              <button className="lg:hidden flex items-center gap-2 text-sm font-bold uppercase tracking-wider border border-white/10 px-4 py-2">
                <SlidersHorizontal className="w-4 h-4" /> Filters
              </button>
              
              <div className="flex items-center gap-4 ml-auto">
                <span className="text-sm text-gray-500 hidden sm:inline">{filteredProducts.length} Results</span>
                <select className="bg-transparent border border-white/10 text-white text-sm uppercase tracking-wider px-4 py-2 focus:outline-none focus:border-brand-neon">
                  <option value="featured" className="bg-brand-dark">Featured</option>
                  <option value="newest" className="bg-brand-dark">Newest</option>
                  <option value="price-low" className="bg-brand-dark">Price: Low to High</option>
                  <option value="price-high" className="bg-brand-dark">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div 
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative"
                >
                  <Link to={`/product/${product.id}`} className="block">
                    <div className="relative aspect-[4/5] bg-brand-gray overflow-hidden mb-4">
                      {product.isNew && (
                        <span className="absolute top-4 left-4 z-10 bg-white text-black text-xs font-bold uppercase tracking-wider py-1 px-2">
                          New
                        </span>
                      )}
                      {product.stock === 0 && (
                        <span className="absolute top-4 right-4 z-10 bg-red-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-2">
                          Sold Out
                        </span>
                      )}
                      <img 
                        src={product.images[0]} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <img 
                        src={product.images[1]} 
                        alt={`${product.name} alternate`}
                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                      
                      <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <button className="w-full bg-brand-neon text-black font-bold uppercase py-3 text-sm hover:bg-white transition-colors">
                          View Details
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
        </div>
      </div>
    </div>
  );
}
